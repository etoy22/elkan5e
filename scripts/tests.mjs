import "./condition-damage-tests.mjs";
import "./encounter-tests.mjs";
import "./match-items-tests.mjs";
import "./skill-critical-tests.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildPayload, releaseToFoundry } from "../.github/workflows/scripts/release-foundry.js";
import { uniqueEntryPaths } from "./packs.mjs";
import { updateModuleJson } from "../.github/workflows/scripts/update-module.js";
import { getZipIncludes } from "../.github/workflows/scripts/get-zip-includes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const packsRoot = resolve(__dirname, "../packs/_source");

const baseEnv = Object.freeze({
	FOUNDRY_API_TOKEN: "token-123",
	GITHUB_REPOSITORY: "etoy22/elkan5e",
	VERSION: "v1.2.3",
	MINIMUM: "14",
	VERIFIED: "14.1",
	MAXIMUM: "14.2",
});

function createConsoleMock() {
	return {
		logCalls: [],
		log(...args) {
			this.logCalls.push(args.join(" "));
		},
	};
}

function walkJsonFiles(dir) {
	const out = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const entryPath = join(dir, entry.name);
		if (entry.isDirectory()) out.push(...walkJsonFiles(entryPath));
		else if (extname(entry.name) === ".json") out.push(entryPath);
	}
	return out;
}

function formatJsonParseError(filePath, err) {
	const message = err && err.message ? err.message : String(err);
	let details = `PARSE ERROR: ${filePath}\n${message}`;

	try {
		const content = readFileSync(filePath, "utf8");
		const match = /position (\d+)|line (\d+) column (\d+)/i.exec(message);
		if (match?.[1]) {
			const pos = Number(match[1]);
			const start = Math.max(0, pos - 80);
			const end = Math.min(content.length, pos + 80);
			details += `\n\n--- context ---\n${content.slice(start, end)}\n--- end ---`;
		} else if (match?.[2]) {
			const lineNumber = Number(match[2]);
			const lines = content.split(/\r?\n/);
			const start = Math.max(0, lineNumber - 3);
			const end = Math.min(lines.length, lineNumber + 2);
			const excerpt = lines
				.slice(start, end)
				.map((line, idx) => {
					const n = String(start + idx + 1).padStart(4, " ");
					return `${n}: ${line}`;
				})
				.join("\n");
			details += `\n\n--- context ---\n${excerpt}\n--- end ---`;
		} else {
			details += `\n\n--- file start ---\n${content.slice(0, 400)}\n--- end ---`;
		}
	} catch (readErr) {
		void readErr;
	}

	return details;
}

test("buildPayload includes repository links and compatibility", () => {
	const payload = buildPayload({
		repo: baseEnv.GITHUB_REPOSITORY,
		version: baseEnv.VERSION,
		minimum: baseEnv.MINIMUM,
		verified: baseEnv.VERIFIED,
		maximum: baseEnv.MAXIMUM,
	});

	assert.equal(payload.id, "elkan5e");
	assert.equal(payload.release.version, baseEnv.VERSION);
	assert.equal(
		payload.release.manifest,
		`https://github.com/${baseEnv.GITHUB_REPOSITORY}/releases/download/${baseEnv.VERSION}/module.json`,
	);
	assert.equal(
		payload.release.download,
		`https://github.com/${baseEnv.GITHUB_REPOSITORY}/releases/download/${baseEnv.VERSION}/module.zip`,
	);
	assert.equal(
		payload.release.notes,
		`https://github.com/${baseEnv.GITHUB_REPOSITORY}/releases/tag/${baseEnv.VERSION}`,
	);
	assert.deepEqual(payload.release.compatibility, {
		minimum: baseEnv.MINIMUM,
		verified: baseEnv.VERIFIED,
		maximum: baseEnv.MAXIMUM,
	});
});

test("releaseToFoundry does not call the API when test mode is enabled", async () => {
	let fetchCalled = false;
	const consoleMock = createConsoleMock();
	const result = await releaseToFoundry({
		env: {
			...baseEnv,
			TEST: "true",
		},
		fetchImpl: async () => {
			fetchCalled = true;
		},
		consoleImpl: consoleMock,
	});

	assert.equal(fetchCalled, false);
	assert.equal(result.skipped, true);
	assert.deepEqual(
		result.payload,
		buildPayload({
			repo: baseEnv.GITHUB_REPOSITORY,
			version: baseEnv.VERSION,
			minimum: baseEnv.MINIMUM,
			verified: baseEnv.VERIFIED,
			maximum: baseEnv.MAXIMUM,
		}),
	);
	assert.ok(consoleMock.logCalls.includes("Test mode enabled - skipping Foundry API request."));
});

test("updateModuleJson synchronises manifest and download URLs with the version", () => {
	const initialModule = {
		version: "v0.9.9",
		compatibility: { minimum: "12", verified: "12.5" },
		url: "https://github.com/etoy22/elkan5e",
		manifest: "https://github.com/etoy22/elkan5e/releases/download/v0.9.9/module.json",
		download: "https://github.com/etoy22/elkan5e/releases/download/v0.9.9/module.zip",
		flags: { dnd5e: {}, hotReload: { extensions: ["css"], paths: ["styles"] } },
	};

	let written;
	updateModuleJson(
		"v1.2.3",
		{ minimum: "13", verified: "13.347", maximum: "13.348" },
		{
			readFileSync: () => JSON.stringify(initialModule),
			writeFileSync: (_, data) => {
				written = JSON.parse(data);
			},
		},
	);

	assert.equal(written.version, "v1.2.3");
	assert.equal(written.compatibility.minimum, "13");
	assert.equal(written.compatibility.verified, "13.347");
	assert.equal(written.compatibility.maximum, "13.348");
	assert.equal(
		written.manifest,
		"https://github.com/etoy22/elkan5e/releases/latest/download/module.json",
	);
	assert.equal(
		written.download,
		"https://github.com/etoy22/elkan5e/releases/download/v1.2.3/module.zip",
	);
	assert.equal(written.flags.hotReload, undefined);
	assert.deepEqual(written.flags.dnd5e, {});
});

test("getZipIncludes ships only what the manifest references plus extras", () => {
	const includes = getZipIncludes(
		{
			esmodules: ["src/elkan5e.mjs"],
			styles: ["styles/elkan5e.css"],
			languages: [{ path: "lang/en.json" }],
			packs: [{ path: "packs/elkan5e-class" }, { path: "packs/elkan5e-spells" }],
		},
		["icons/", "README.md"],
	);
	assert.deepEqual(includes, [
		"module.json",
		"src/",
		"styles/",
		"lang/en.json",
		"packs/elkan5e-class",
		"packs/elkan5e-spells",
		"icons/",
		"README.md",
	]);
	assert.ok(!includes.some((p) => p.includes("_source")));
});

test("pack source JSON files parse cleanly", () => {
	const files = walkJsonFiles(packsRoot);
	const errors = [];

	for (const filePath of files) {
		try {
			const content = readFileSync(filePath, "utf8");
			JSON.parse(content);
		} catch (err) {
			errors.push(formatJsonParseError(filePath, err));
		}
	}

	assert.equal(errors.length, 0, errors.join("\n\n"));
});

test("Brawler upgrades the existing unarmed strike", () => {
	const brawler = JSON.parse(
		readFileSync(join(packsRoot, "elkan5e-feats", "level-1-feats", "brawler.json"), "utf8"),
	);
	const modification = Object.values(brawler.system.advancement).find(
		(advancement) => advancement.type === "ModifyItem",
	);
	assert.ok(modification);

	const unarmedStrike = modification.configuration.changes.find((change) =>
		change.identifiers.includes("weapon:unarmed-strike"),
	);
	assert.ok(unarmedStrike);

	const effect = brawler.effects.find((entry) => entry._id === unarmedStrike._id);
	assert.ok(effect);
	assert.deepEqual(
		effect.system.changes
			.filter((change) => change.key === "system.damage.base.denomination")
			.map(({ type, value }) => ({ type, value })),
		[{ type: "upgrade", value: 6 }],
	);
	assert.deepEqual(
		Object.values(brawler.system.activities).map((activity) => activity.name),
		["Improvised Attack"],
	);
});

test("class saving-throw grants are not preselected", () => {
	const classPackRoot = join(packsRoot, "elkan5e-class");
	const classFiles = walkJsonFiles(classPackRoot).filter(
		(filePath) => dirname(dirname(filePath)) === classPackRoot,
	);
	const classItems = classFiles
		.map((filePath) => JSON.parse(readFileSync(filePath, "utf8")))
		.filter((item) => item.type === "class");

	for (const classItem of classItems) {
		const savingThrows = Object.values(classItem.system.advancement).find(
			(advancement) =>
				advancement.type === "Trait" &&
				advancement.level === 1 &&
				advancement.configuration.grants.some((grant) => grant.startsWith("saves:")),
		);
		assert.ok(savingThrows, `${classItem.name} should grant saving throws`);
		assert.deepEqual(
			savingThrows.value.chosen,
			[],
			`${classItem.name} saves should apply initially`,
		);
	}
});

test("class and subclass spell lists are registered in the manifest", () => {
	const manifest = JSON.parse(readFileSync(resolve(__dirname, "../module.json"), "utf8"));
	const registered = new Set(manifest.flags.dnd5e.spellLists);
	const identifiers = new Set(
		walkJsonFiles(join(packsRoot, "elkan5e-class"))
			.map((filePath) => JSON.parse(readFileSync(filePath, "utf8")))
			.filter((item) => ["class", "subclass"].includes(item.type))
			.map((item) => `${item.type}:${item.system.identifier}`),
	);

	const pages = new Map();
	for (const filePath of walkJsonFiles(join(packsRoot, "elkan5e-rules/spell-lists"))) {
		const entry = JSON.parse(readFileSync(filePath, "utf8"));
		for (const page of entry.pages ?? []) {
			if (page.type !== "spells") continue;
			const uuid = `Compendium.elkan5e.elkan5e-rules.JournalEntry.${entry._id}.JournalEntryPage.${page._id}`;
			pages.set(uuid, page);
		}
	}

	for (const uuid of registered)
		assert.ok(pages.has(uuid), `${uuid} should be a spell list page`);
	for (const [uuid, page] of pages) {
		const key = `${page.system.type}:${page.system.identifier}`;
		if (identifiers.has(key))
			assert.ok(registered.has(uuid), `${page.name} (${key}) should be registered`);
	}
});

test("pack entries that share a name and folder unpack to different files", () => {
	const dir = "wild-surge";
	const paths = uniqueEntryPaths([
		{ id: "a", name: "Lucky", identifier: "wild-surge-lucky", dir },
		{ id: "b", name: "Charmed", identifier: "charmed-day", dir },
		{ id: "c", name: "Charmed", identifier: "charmed-minute", dir },
		{ id: "d", name: "Goaded", dir },
		{ id: "e", name: "Goaded", dir },
		{ id: "f", name: "Goaded", dir: "conditions" },
	]);
	assert.equal(paths.get("a"), join(dir, "lucky.json"));
	assert.equal(paths.get("b"), join(dir, "charmed-day.json"));
	assert.equal(paths.get("c"), join(dir, "charmed-minute.json"));
	assert.equal(paths.get("d"), join(dir, "goaded-d.json"));
	assert.equal(paths.get("e"), join(dir, "goaded-e.json"));
	assert.equal(paths.get("f"), join("conditions", "goaded.json"));
});

test("Elkan compendium links in pack sources point at entries that exist", () => {
	// Records of where a copy came from, not links anything opens.
	const ignored = new Set(["origin", "sourceId", "dnd5e", "added"]);
	const ids = new Map();
	const links = [];
	const visit = (value, pack, file) => {
		if (typeof value === "string") {
			for (const [, target, uuid] of value.matchAll(
				/Compendium\.elkan5e\.([\w-]+)\.([\w.]+)/g,
			))
				links.push({ target, uuid, file });
		} else if (value && typeof value === "object") {
			if (typeof value._id === "string") ids.get(pack).add(value._id);
			for (const [key, child] of Object.entries(value))
				if (!ignored.has(key)) visit(child, pack, file);
		}
	};
	for (const { name: pack } of readdirSync(packsRoot, { withFileTypes: true })) {
		ids.set(pack, new Set());
		for (const file of walkJsonFiles(join(packsRoot, pack)))
			visit(JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")), pack, file);
	}
	const broken = links
		.filter(({ target, uuid }) =>
			uuid.split(".").some((part, i) => i % 2 === 1 && !ids.get(target)?.has(part)),
		)
		.map(({ target, uuid, file }) => `${target}.${uuid} in ${file}`);
	assert.deepEqual([...new Set(broken)], []);
});

test("Embedded items and effects in pack sources are keyed to the document holding them", () => {
	// A wrong key packs the entry under another document, so the actor or item loses it.
	const wrong = [];
	const check = (entries, prefix, file, visit) => {
		for (const entry of entries ?? []) {
			// Some packs reference embedded documents by id only.
			if (!entry || typeof entry !== "object") continue;
			if (entry._key !== `${prefix}.${entry._id}`) wrong.push(`${entry._key} in ${file}`);
			visit?.(entry);
		}
	};
	for (const file of walkJsonFiles(packsRoot)) {
		const doc = JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
		if (doc._key === `!items!${doc._id}`) check(doc.effects, `!items.effects!${doc._id}`, file);
		if (doc._key !== `!actors!${doc._id}`) continue;
		check(doc.items, `!actors.items!${doc._id}`, file, (item) =>
			check(item.effects, `!actors.items.effects!${doc._id}.${item._id}`, file),
		);
	}
	assert.deepEqual(wrong, []);
});

test("Spells only list materials that their description lists", () => {
	const mismatched = [];
	for (const filePath of walkJsonFiles(join(packsRoot, "elkan5e-spells"))) {
		const { name, type, system } = JSON.parse(readFileSync(filePath, "utf8"));
		if (type !== "spell") continue;
		const described = /<strong>\s*(?:Optional )?Materials?:/i.test(
			system.description?.value ?? "",
		);
		if (Boolean(system.materials?.value) !== described) mismatched.push(name);
	}
	assert.deepEqual(
		mismatched,
		[],
		"Free components belong in the flavor text, not in the materials",
	);
});
