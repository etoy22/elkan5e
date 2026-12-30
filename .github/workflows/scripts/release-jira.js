import { pathToFileURL } from "url";

const toParts = (name) => {
	const match = /^v?(\d+(?:\.\d+)+)$/i.exec(name.trim());
	return match ? match[1].split(".").map(Number) : null;
};

export function compareVersions(a, b) {
	const [left, right] = [toParts(a), toParts(b)];
	for (let i = 0; i < Math.max(left.length, right.length); i++) {
		const diff = (left[i] ?? 0) - (right[i] ?? 0);
		if (diff) return diff;
	}
	return 0;
}

/**
 * The lowest open Jira version above the one being released, or undefined when there is none.
 */
export function findNextVersion(versions, version) {
	return versions
		.filter((v) => !v.released && !v.archived && toParts(v.name))
		.filter((v) => compareVersions(v.name, version) > 0)
		.sort((a, b) => compareVersions(a.name, b.name))[0];
}

/**
 * Mark the Jira version with the same name as the GitHub release as released, creating it if
 * needed. Unfinished tickets move to the next open version.
 */
export async function releaseToJira({
	env = process.env,
	fetchImpl = globalThis.fetch,
	consoleImpl = console,
	now = new Date(),
} = {}) {
	const { JIRA_USER_EMAIL: email, JIRA_API_TOKEN: token, JIRA_PROJECT_KEY: project } = env;
	const version = env.VERSION;
	const baseUrl = env.JIRA_BASE_URL?.replace(/\/+$/, "");

	if (!email || !token) {
		consoleImpl.log(
			"::warning::JIRA_USER_EMAIL or JIRA_API_TOKEN secret is not configured; skipping the Jira release.",
		);
		return { skipped: true };
	}
	if (!baseUrl) throw new Error("JIRA_BASE_URL not set");
	if (!project) throw new Error("JIRA_PROJECT_KEY not set");
	if (!version) throw new Error("VERSION not set");
	if (!toParts(version)) throw new Error(`VERSION "${version}" is not a version number`);

	const request = async (method, path, body) => {
		const response = await fetchImpl(`${baseUrl}/rest/api/3/${path}`, {
			method,
			headers: {
				Authorization: `Basic ${Buffer.from(`${email}:${token}`).toString("base64")}`,
				Accept: "application/json",
				"Content-Type": "application/json",
			},
			...(body ? { body: JSON.stringify(body) } : {}),
		});
		const text = await response.text();
		if (!response.ok) {
			throw new Error(`Jira ${method} ${path} failed: ${response.status} ${text}`);
		}
		return text ? JSON.parse(text) : {};
	};

	const { id: projectId } = await request("GET", `project/${project}`);
	const versions = await request("GET", `project/${project}/versions`);

	let target = versions.find((v) => v.name.toLowerCase() === version.toLowerCase());
	if (target?.released) {
		consoleImpl.log(`${version} is already released in Jira.`);
		return { alreadyReleased: true };
	}
	if (!target) {
		target = await request("POST", "version", { name: version, projectId: Number(projectId) });
		consoleImpl.log(`Created ${version} in Jira.`);
	}

	const next = findNextVersion(versions, version);
	const { issuesUnresolvedCount: unresolved } = await request(
		"GET",
		`version/${target.id}/unresolvedIssueCount`,
	);
	if (unresolved && !next) {
		consoleImpl.log(
			`::warning::${unresolved} unfinished ticket(s) stay on ${version}, since Jira has no later open version.`,
		);
	}

	await request("PUT", `version/${target.id}`, {
		released: true,
		// en-CA formats as YYYY-MM-DD
		releaseDate: now.toLocaleDateString("en-CA", { timeZone: "America/New_York" }),
		...(unresolved && next ? { moveUnfixedIssuesTo: next.self } : {}),
	});

	const moved = unresolved && next ? unresolved : 0;
	consoleImpl.log(`Released ${version} in Jira.`);
	if (moved) consoleImpl.log(`Moved ${moved} unfinished ticket(s) to ${next.name}.`);
	return { released: true, moved };
}

async function main() {
	try {
		await releaseToJira();
	} catch (error) {
		console.error(`::error::Jira release failed: ${error.message}`);
		process.exit(1);
	}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	void main();
}
