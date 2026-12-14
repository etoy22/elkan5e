import fs from "node:fs";
import path from "node:path";
import { loadJson, walkJsonFiles } from "./packs.mjs";

/*
 * Report-only check: lists creature features whose description no longer matches the
 * Creature Features compendium. Nothing is written to the packs.
 *
 * Matching follows scripts/sync-features.mjs (identifier first, then name, same excluded
 * names), so "creatures" rows are exactly what the next `npm run unpack` would overwrite.
 * Summoned creatures without a base creature are never synced, so their rows are only a
 * prompt to review: a different description there can be intentional.
 */

const FEATURE_ROOT = "packs/_source/elkan5e-creature-features";
const CREATURE_ROOT = "packs/_source/elkan5e-creatures";
const SUMMONED_ROOT = "packs/_source/elkan5e-summoned-creatures";
// Keep in step with EXCLUDED_NAMES in scripts/sync-features.mjs.
const EXCLUDED_NAMES = new Set([
	"Shapechanger",
	"Multiattack",
	"Slam",
	"Claws",
	"Charge",
]);
const REPORT_PATH = "scripts/logs/feature-drift-report.log";

function buildFeatureIndex() {
	const byKey = new Map();
	for (const file of walkJsonFiles(FEATURE_ROOT)) {
		const feature = loadJson(file);
		if (!feature?.system?.description) continue;
		const entry = {
			name: feature.name,
			description: feature.system.description,
		};
		if (feature.system.identifier)
			byKey.set(feature.system.identifier, entry);
		if (feature.name) byKey.set(feature.name, entry);
	}
	return byKey;
}

function findFeature(index, item) {
	if (!item?.system || EXCLUDED_NAMES.has(item.name)) return null;
	for (const key of [item.system.identifier, item.name]) {
		if (key && index.has(key)) return index.get(key);
	}
	return null;
}

const plain = (html) =>
	String(html ?? "")
		.replace(/<[^>]+>/g, " ")
		.replace(/\s+/g, " ")
		.trim();

function collectDrift(index, root, label, isSynced) {
	const rows = [];
	for (const file of walkJsonFiles(root)) {
		const actor = loadJson(file);
		for (const item of actor?.items ?? []) {
			const feature = findFeature(index, item);
			if (!feature) continue;
			if (
				JSON.stringify(item.system.description) ===
				JSON.stringify(feature.description)
			)
				continue;
			rows.push({
				pack: label,
				actor: actor.name,
				file: path.relative(root, file),
				item: item.name,
				synced: isSynced(file),
				current: plain(item.system.description?.value),
				compendium: plain(feature.description?.value),
			});
		}
	}
	return rows;
}

function checkFeatureDrift() {
	const index = buildFeatureIndex();
	const baseNames = new Set(
		walkJsonFiles(CREATURE_ROOT).map((f) =>
			path.basename(f, ".json").toLowerCase(),
		),
	);
	const rows = [
		...collectDrift(index, CREATURE_ROOT, "creatures", () => true),
		...collectDrift(index, SUMMONED_ROOT, "summoned", (f) =>
			baseNames.has(path.basename(f, ".json").toLowerCase()),
		),
	];

	const overwritten = rows.filter((r) => r.synced);
	const review = rows.filter((r) => !r.synced);
	const lines = [`Feature drift report ${new Date().toISOString()}`];
	const section = (title, list) => {
		lines.push("", `${title}: ${list.length}`);
		for (const r of list) {
			lines.push(`- [${r.pack}] ${r.actor} (${r.file}) :: ${r.item}`);
			lines.push(`    creature:   ${r.current}`);
			lines.push(`    compendium: ${r.compendium}`);
		}
	};
	section(
		"Overwritten by the next `npm run unpack` (copy the change to the compendium first if it should stay)",
		overwritten,
	);
	section("Not synced, review only (may differ on purpose)", review);

	fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
	fs.writeFileSync(REPORT_PATH, lines.join("\n") + "\n", "utf8");
	console.log(
		`Feature drift: ${overwritten.length} would be overwritten on unpack, ${review.length} to review. Report: ${REPORT_PATH}`,
	);
}

checkFeatureDrift();
