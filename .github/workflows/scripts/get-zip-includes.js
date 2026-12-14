import fs from "fs";
import { pathToFileURL } from "url";

/**
 * Files and folders shipped in module.zip that the manifest does not reference directly.
 */
export const EXTRA_INCLUDES = [
	"icons/",
	"images/",
	"README.md",
	"LICENSE",
	"LICENSE-CONTENT.md",
	"ATTRIBUTIONS.md",
	"CHANGELOG.md",
];

/**
 * Top-level folder of a path ("src/elkan5e.mjs" -> "src/"), or the path itself when it has none.
 */
function topLevel(path) {
	const [first, ...rest] = path.replace(/^\.?\//, "").split("/");
	return rest.length ? `${first}/` : first;
}

/**
 * Build the list of paths to zip from the manifest, so only what Foundry loads is shipped.
 * Script and style entries ship their whole top-level folder, since they import siblings.
 */
export function getZipIncludes(moduleJson, extras = EXTRA_INCLUDES) {
	const paths = [
		"module.json",
		...(moduleJson.esmodules ?? []).map(topLevel),
		...(moduleJson.scripts ?? []).map(topLevel),
		...(moduleJson.styles ?? []).map(topLevel),
		...(moduleJson.languages ?? []).map((l) => l.path),
		...(moduleJson.packs ?? []).map((p) => p.path),
		...extras,
	];
	return [...new Set(paths)];
}

function main() {
	const moduleJson = JSON.parse(fs.readFileSync("module.json", "utf8"));
	const includes = getZipIncludes(moduleJson);
	const missing = includes.filter((p) => !fs.existsSync(p));
	if (missing.length) throw new Error(`Paths to zip do not exist: ${missing.join(", ")}`);
	console.log(includes.join("\n"));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	main();
}
