import fs from "fs";
import { pathToFileURL } from "url";

function buildReleaseAssetUrl(currentUrl, version, filename, fallbackBase) {
	if (!version) throw new Error("VERSION argument is required");

	const downloadSegment = "/releases/download/";
	if (currentUrl && currentUrl.includes(downloadSegment)) {
		const [prefix] = currentUrl.split(downloadSegment, 1);
		return `${prefix}${downloadSegment}${version}/${filename}`;
	}

	if (fallbackBase) {
		const base = fallbackBase.endsWith("/") ? fallbackBase.slice(0, -1) : fallbackBase;
		return `${base}/releases/download/${version}/${filename}`;
	}

	return currentUrl;
}

/**
 * The manifest points at whatever the newest full release is, so installs made from the
 * GitHub manifest URL see updates. Prereleases are never marked latest, so they stay opt-in.
 */
function buildLatestManifestUrl(currentUrl, fallbackBase) {
	const releasesSegment = "/releases/";
	let base;
	if (currentUrl && currentUrl.includes(releasesSegment)) {
		[base] = currentUrl.split(releasesSegment, 1);
	} else if (fallbackBase) {
		base = fallbackBase.endsWith("/") ? fallbackBase.slice(0, -1) : fallbackBase;
	} else {
		return currentUrl;
	}
	return `${base}/releases/latest/download/module.json`;
}

export function updateModuleJson(
	version,
	compatibility,
	{
		filePath = "module.json",
		readFileSync = fs.readFileSync,
		writeFileSync = fs.writeFileSync,
	} = {},
) {
	const moduleJson = JSON.parse(readFileSync(filePath, "utf8"));

	moduleJson.version = version;

	if (!moduleJson.compatibility) moduleJson.compatibility = {};
	moduleJson.compatibility.minimum = compatibility.minimum;
	moduleJson.compatibility.verified = compatibility.verified;
	if (compatibility.maximum) {
		moduleJson.compatibility.maximum = compatibility.maximum;
	} else {
		delete moduleJson.compatibility.maximum;
	}

	const repoUrl = moduleJson.url;
	moduleJson.manifest = buildLatestManifestUrl(moduleJson.manifest, repoUrl);
	moduleJson.download = buildReleaseAssetUrl(moduleJson.download, version, "module.zip", repoUrl);

	// Hot reload is a development aid only
	if (moduleJson.flags?.hotReload) delete moduleJson.flags.hotReload;

	writeFileSync(filePath, JSON.stringify(moduleJson, null, 2), "utf8");
	return moduleJson;
}

function main() {
	const version = process.argv[2];
	const compatibility = {
		minimum: process.argv[3],
		verified: process.argv[4],
		maximum: process.argv[5],
	};

	if (!version) {
		throw new Error("VERSION argument is required");
	}

	updateModuleJson(version, compatibility);
	console.log(`Updated module.json with version ${version} and compatibility.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
	main();
}
