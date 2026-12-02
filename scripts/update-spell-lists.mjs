import fs from "node:fs";
import path from "node:path";
import { loadJson, randomId, saveJson, walkJsonFiles } from "./lib/json.mjs";

const SPELLS_ROOT = "packs/_source/elkan5e-spells";
const SPELL_LISTS = "packs/_source/elkan5e-rules/spell-lists";
const SPELLS_BY_CLASS_PATH = `${SPELL_LISTS}/spells-by-class.json`;
const SPELLS_BY_SCHOOL_PATH = `${SPELL_LISTS}/spells-by-school-of-magic.json`;
const SPELLS_BY_SUBCLASS_PATH = `${SPELL_LISTS}/spells-by-subclass.json`;
const SUBCLASS_ROOT = "packs/_source/elkan5e-class";
const CLASS_SPECIFIC_DIR = path.join(SPELLS_ROOT, "spells-class-specific-versions");
const SPELL_LEVEL_DIRS = [
	["cantrip", 0],
	...Array.from({ length: 9 }, (_, i) => [`level-${i + 1}`, i + 1]),
];

const SCHOOLS = {
	abj: { page: "Abjuration Spells", wizard: "Abjurer" },
	con: { page: "Conjuration Spells", wizard: "Conjurer" },
	div: { page: "Divination Spells", wizard: "Diviner" },
	enc: { page: "Enchantment Spells", wizard: "Enchanter" },
	evo: { page: "Evocation Spells", wizard: "Evoker" },
	ill: { page: "Illusion Spells", wizard: "Illusionist" },
	nec: { page: "Necromancy Spells", wizard: "Necromancer" },
	trs: { page: "Transmutation Spells", wizard: "Transmuter" },
};

/** Subclasses whose pages are built from class or school lists, not from their advancements. */
const GENERATED_SUBCLASSES = new Set([
	...Object.values(SCHOOLS).map((s) => s.wizard),
	...["Spellsword", "Mystic Trickster"].flatMap((sub) =>
		["Bard", "Cleric", "Druid", "Sorcerer", "Warlock", "Wizard"].map((c) => `${sub} (${c})`),
	),
]);

const slug = (name) => name.toLowerCase().replace(/\s+/g, "-");
const spellUuid = (id) => `Compendium.elkan5e.elkan5e-spells.Item.${id}`;
const uuidToId = (uuid) => uuid.split(".").at(-1);

/** Every spell in the level folders, warning when a spell sits in the wrong level folder. */
function loadSpells() {
	const spells = [];
	for (const [dir, dirLevel] of SPELL_LEVEL_DIRS) {
		const dirPath = path.join(SPELLS_ROOT, dir);
		if (!fs.existsSync(dirPath)) continue;
		for (const file of fs.readdirSync(dirPath)) {
			if (!file.endsWith(".json")) continue;
			const spell = loadJson(path.join(dirPath, file));
			if (!spell?._id) continue;
			const level = Number(spell.system?.level);
			const valid = Number.isInteger(level) && level >= 0 && level <= 9;
			if (valid && level !== dirLevel) {
				console.warn(
					`Spell directory mismatch for "${spell.name ?? spell._id}": expected ${level ? `level-${level}` : "cantrip"}, found ${dir}`,
				);
			}
			spells.push({ spell, level: valid ? level : dirLevel });
		}
	}
	return spells;
}

/** Spell UUIDs on each "spells" page of a journal, keyed by lowercase page name. */
function pageSpellMap(journal) {
	const map = new Map();
	for (const page of journal.pages || []) {
		if (page.type === "spells") map.set(page.name.toLowerCase(), page.system.spells || []);
	}
	return map;
}

/** Find a spell list page by name, creating it when missing. */
function ensurePage(journal, name, { identifier = slug(name), type = "subclass" } = {}) {
	let page = journal.pages.find((p) => p.name === name && p.type === "spells");
	if (!page) {
		const id = randomId();
		page = {
			name,
			type: "spells",
			system: {
				type,
				grouping: "level",
				description: { value: "" },
				spells: [],
				unlinkedSpells: [],
				identifier,
			},
			title: { show: true, level: 1 },
			image: {},
			text: { format: 1 },
			video: { controls: true, volume: 0.5 },
			src: null,
			flags: { "monks-enhanced-journal": { appendix: false } },
			_id: id,
			_key: `!journal.pages!${journal._id}.${id}`,
		};
		journal.pages.push(page);
	}
	if (!page._key) page._key = `!journal.pages!${journal._id}.${page._id}`;
	return page;
}

/** School pages: every spell of that school, minus class-specific versions. */
function updateSchools(schoolJournal, spells, excluded) {
	const lists = Object.fromEntries(Object.keys(SCHOOLS).map((k) => [k, []]));
	for (const { spell } of spells) {
		const uuid = spellUuid(spell._id);
		if (lists[spell.system?.school] && !excluded.has(uuid))
			lists[spell.system.school].push(uuid);
	}
	for (const [code, { page }] of Object.entries(SCHOOLS)) {
		ensurePage(schoolJournal, page, { type: "other" }).system.spells = lists[code];
	}
}

/** Spellsword and Mystic Trickster pages: their class's spells up to 5th level. */
function updateHalfCasterPages(subclassJournal, classSpells, levels) {
	for (const page of subclassJournal.pages || []) {
		if (page.type !== "spells") continue;
		const match = page.name.match(/^(Spellsword|Mystic Trickster) \(([^)]+)\)/);
		const spells = match && classSpells.get(match[2].toLowerCase());
		if (!spells) continue;
		page.system.spells = spells.filter((uuid) => (levels.get(uuidToId(uuid)) ?? 99) <= 5);
	}
}

/** Wizard school subclass pages: that school's spells that aren't already wizard spells. */
function updateWizardSchools(subclassJournal, classSpells, schoolSpells, excluded) {
	const wizardSpells = new Set(classSpells.get("wizard") || []);
	for (const { page, wizard } of Object.values(SCHOOLS)) {
		const spells = (schoolSpells.get(page.toLowerCase()) || []).filter(
			(uuid) => !wizardSpells.has(uuid) && !excluded.has(uuid),
		);
		ensurePage(subclassJournal, wizard, { identifier: wizard.toLowerCase() }).system.spells =
			spells;
	}
}

/** Other subclass pages: the spells their advancements grant. */
function updateGrantedSubclassPages(subclassJournal) {
	for (const file of walkJsonFiles(SUBCLASS_ROOT)) {
		if (path.basename(file) === "_folder.json") continue;
		const data = loadJson(file);
		if (data.type !== "subclass" || GENERATED_SUBCLASSES.has(data.name)) continue;
		const spells = new Set();
		for (const adv of Object.values(data.system?.advancement ?? {})) {
			for (const item of adv.configuration?.items || []) {
				if (typeof item?.uuid === "string" && item.uuid.includes("elkan5e-spells")) {
					spells.add(item.uuid);
				}
			}
		}
		if (spells.size === 0) continue;
		const identifier = data.system?.identifier || slug(data.name);
		ensurePage(subclassJournal, data.name, { identifier }).system.spells = [...spells];
	}
}

function run() {
	const spells = loadSpells();
	const levels = new Map(spells.map(({ spell, level }) => [spell._id, level]));
	const excluded = new Set(
		fs.existsSync(CLASS_SPECIFIC_DIR)
			? walkJsonFiles(CLASS_SPECIFIC_DIR)
					.map((file) => loadJson(file)._id)
					.filter(Boolean)
					.map(spellUuid)
			: [],
	);
	const classSpells = pageSpellMap(loadJson(SPELLS_BY_CLASS_PATH));
	const schoolJournal = loadJson(SPELLS_BY_SCHOOL_PATH);
	const subclassJournal = loadJson(SPELLS_BY_SUBCLASS_PATH);

	// Refresh the school pages first: the wizard school subclasses are built from them.
	updateSchools(schoolJournal, spells, excluded);
	updateHalfCasterPages(subclassJournal, classSpells, levels);
	updateWizardSchools(subclassJournal, classSpells, pageSpellMap(schoolJournal), excluded);
	updateGrantedSubclassPages(subclassJournal);

	saveJson(SPELLS_BY_SUBCLASS_PATH, subclassJournal);
	saveJson(SPELLS_BY_SCHOOL_PATH, schoolJournal);
	console.log("Spell lists updated: subclass and school spell pages refreshed.");
}

run();
