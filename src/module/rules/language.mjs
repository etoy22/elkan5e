/**
 * Applies language rule behavior.
 *
 * Moves dnd5e's existing language entries into Elkan's groups instead of
 * deleting and redefining them, so their dnd5e localization keys are kept.
 */
export function language() {
	if (!game.settings.get("elkan5e", "languageSystem")) return;

	console.log("Elkan 5e  |  Initializing Languages");

	const languages = CONFIG.DND5E?.languages;
	if (!languages?.standard?.children || !languages?.exotic?.children) {
		console.warn("Elkan 5e | CONFIG.DND5E.languages not properly initialized");
		return;
	}

	const standard = languages.standard.children;
	const exotic = languages.exotic.children;

	/**
	 * Remove a language from whichever dnd5e group holds it and return its entry.
	 * @param {string} key       Language key.
	 * @param {*} fallback       Entry to use if dnd5e doesn't define it.
	 * @returns {*}
	 */
	const take = (key, fallback) => {
		for (const group of [standard, exotic, languages]) {
			if (key in group) {
				const entry = group[key];
				delete group[key];
				return entry;
			}
		}
		return fallback;
	};

	const group = (label, entries) => ({
		label,
		selectable: false,
		children: Object.fromEntries(
			Object.entries(entries).map(([key, fallback]) => [key, take(key, fallback)]),
		),
	});

	// Undercommon is a standard language. Elkan keeps its own "under" key so existing
	// actors keep their language.
	take("undercommon");
	standard.under = "DND5E.Language.Language.Undercommon";

	const rare = group("DND5E.Language.Category.Rare", {
		draconic: "Draconic",
		giant: "Giant",
		gnomish: "Gnomish",
		orc: "Orc",
		cant: "Thieves' Cant",
	});

	const magic = group("Magical Languages", {
		abyssal: "Abyssal",
		celestial: "Celestial",
		deep: "Deep Speech",
		druidic: "Druidic",
		infernal: "Infernal",
		primordial: {
			label: "Primordial",
			children: { aquan: "Aquan", auran: "Auran", ignan: "Ignan", terran: "Terran" },
		},
		sylvan: "Sylvan",
	});

	const other = group("Other Languages", {
		aarakocra: "Aarakocra",
		gith: "Gith",
		gnoll: "Gnoll",
	});

	// Anything left in exotic (added by dnd5e or another module) moves to "Other".
	Object.assign(other.children, exotic);
	delete languages.exotic;

	Object.assign(languages, { rare, magic, other });

	// dnd5e localizes CONFIG during i18nInit, after this runs in init.
	const preLocalize = globalThis.dnd5e?.utils?.preLocalize;
	if (preLocalize) {
		for (const key of ["rare", "magic", "other"]) {
			preLocalize(`languages.${key}.children`, { key: "label", sort: true });
		}
		preLocalize("languages.magic.children.primordial.children", { sort: true });
	}
}
