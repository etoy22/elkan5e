import { test } from "node:test";
import assert from "node:assert/strict";
import {
	compareVersions,
	findNextVersion,
	releaseToJira,
} from "../.github/workflows/scripts/release-jira.js";

const BASE = "https://example.atlassian.net";
const env = {
	JIRA_BASE_URL: `${BASE}/`,
	JIRA_PROJECT_KEY: "EE",
	JIRA_USER_EMAIL: "a@example.com",
	JIRA_API_TOKEN: "token",
	VERSION: "v14.6.3",
};
const consoleImpl = { log() {} };
const version = (id, name, extra = {}) => ({
	id,
	name,
	released: false,
	archived: false,
	self: `${BASE}/version/${id}`,
	...extra,
});

function fakeJira(versions, unresolved = 0) {
	const calls = [];
	const fetchImpl = async (url, { method, body }) => {
		const path = url.replace(`${BASE}/rest/api/3/`, "");
		calls.push({ method, path, body: body && JSON.parse(body) });
		let data = {};
		if (path === "project/EE") data = { id: "10007" };
		else if (path === "project/EE/versions") data = versions;
		else if (path.endsWith("unresolvedIssueCount"))
			data = { issuesUnresolvedCount: unresolved };
		else if (method === "POST") data = version("99", "new");
		return { ok: true, status: 200, text: async () => JSON.stringify(data) };
	};
	return { calls, fetchImpl, writes: () => calls.filter((c) => c.method !== "GET") };
}

test("compareVersions orders numerically and handles extra parts", () => {
	assert.ok(compareVersions("v14.6.10", "v14.6.9") > 0);
	assert.ok(compareVersions("v14.6.0.1", "v14.6.0") > 0);
	assert.equal(compareVersions("v14.6", "14.6.0"), 0);
});

test("findNextVersion skips released, archived, older and non-numeric versions", () => {
	const versions = [
		version("1", "Magical Description Change"),
		version("2", "v14.6.10"),
		version("3", "v14.6.4", { archived: true }),
		version("4", "v14.6.5", { released: true }),
		version("5", "v14.6.9"),
		version("6", "v14.6.2"),
	];
	assert.equal(findNextVersion(versions, "v14.6.3").name, "v14.6.9");
});

test("releaseToJira releases the version and moves unfinished tickets", async () => {
	const jira = fakeJira([version("1", "v14.6.3"), version("2", "v14.6.4")], 3);
	// 03:00 UTC is still the previous day in New York
	const now = new Date("2027-01-10T03:00:00Z");
	const result = await releaseToJira({ env, fetchImpl: jira.fetchImpl, consoleImpl, now });
	assert.deepEqual(result, { released: true, moved: 3 });
	assert.deepEqual(jira.writes(), [
		{
			method: "PUT",
			path: "version/1",
			body: {
				released: true,
				releaseDate: "2027-01-09",
				moveUnfixedIssuesTo: `${BASE}/version/2`,
			},
		},
	]);
});

test("releaseToJira creates a missing version", async () => {
	const jira = fakeJira([]);
	await releaseToJira({ env, fetchImpl: jira.fetchImpl, consoleImpl });
	const [created, updated] = jira.writes();
	assert.deepEqual(created.body, { name: "v14.6.3", projectId: 10007 });
	assert.equal(updated.path, "version/99");
	assert.equal("moveUnfixedIssuesTo" in updated.body, false);
});

test("releaseToJira changes nothing when already released or without secrets", async () => {
	const jira = fakeJira([version("1", "v14.6.3", { released: true })]);
	await releaseToJira({ env, fetchImpl: jira.fetchImpl, consoleImpl });
	assert.equal(jira.writes().length, 0);

	const none = fakeJira([]);
	const result = await releaseToJira({
		env: { ...env, JIRA_API_TOKEN: "" },
		fetchImpl: none.fetchImpl,
		consoleImpl,
	});
	assert.deepEqual(result, { skipped: true });
	assert.equal(none.calls.length, 0);
});

test("releaseToJira reports Jira errors", async () => {
	const fetchImpl = async () => ({ ok: false, status: 401, text: async () => "Unauthorized" });
	await assert.rejects(releaseToJira({ env, fetchImpl, consoleImpl }), /401/);
});
