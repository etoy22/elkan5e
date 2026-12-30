/**
 * Changes Foundry's tools to fit that of Elkan 5e. This is the only
 * one that we had to do a full replacement
 */
const TOOLS_TO_REMOVE_SRD = [
	"sculpt",
	"tailor",
	"game",
	"brass",
	"keyboard",
	"percussion",
	"string",
	"wind",
	"vocal",
	"fashion",
];
const TOOLS_TO_REMOVE = [
	"brewer",
	"carpenter",
	"card",
	"cartographer",
	"chess",
	"cobbler",
	"dice",
	"glassblower",
	"potter",
	"weaver",
	"tailor",
	"bagpipes",
	"flute",
	"drum",
	"dulcimer",
	"horn",
	"lute",
	"lyre",
	"panflute",
	"shawm",
	"viol",
];

const TOOLS = {
	alchemist: {
		ability: "int",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.5TRgfcXqzHRvcYql",
	},
	brass: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.wYJIoj2Cc6paR1l5",
	},
	keyboard: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.dYeakzaHyN4ajpdX",
	},
	percussion: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.Ty9cLS7SN5YAiiES",
	},
	string: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.kxrPi9bBrsNf7LGW",
	},
	wind: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.XPuBMG9JIyJuqRbT",
	},
	vocal: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.9KOZArOUMbYym1PI",
	},
	bagpipes: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.bltntEoiFJvXR939",
	},
	brewer: {
		ability: "wis",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.sETCxXco4DFwc95F",
	},
	calligrapher: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.PSBsNmH0WWBmwTMY",
	},
	cook: {
		ability: "wis",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.oUY4OJSPtFBSuMJ5",
	},
	disg: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.ArsBY1Z7YMKYCWp5",
	},
	drum: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.VLTPhQqTAOk2LPHW",
	},
	dulcimer: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.v72QLYutEG6w5ZRI",
	},
	fashion: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.tRhjq67DVUwHu63D",
	},
	flute: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.uDJgqlZsYrqLrNEX",
	},
	forg: {
		ability: "int",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.dFa31G5pfZ3FGcjk",
	},
	game: {
		ability: "int",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.xC669rfIiGBpAALC",
	},
	herb: {
		ability: "wis",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.LQiHNDl73EtsWxj1",
	},
	horn: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.PgP06DVVwXZNPMOW",
	},
	jeweler: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.0xX2toS9DTCJapez",
	},
	leatherworker: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.SMTANmxywrhJQVmr",
	},
	lute: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.yQy1cBGK6P3eD4GZ",
	},
	lyre: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.BrCG6C5mCLPahCml",
	},
	mason: {
		ability: "wis",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.daNXsoFk7oYAeDRt",
	},
	navg: {
		ability: "int",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.lExi8Y6jXHBv8vd2",
	},
	painter: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.qZe6ua1j3TtX3QGv",
	},
	panflute: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.VC36HOskyNfD6DXV",
	},
	pois: {
		ability: "int",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.PGHsgtscRcDrKt6j",
	},
	sculpt: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.6x1yyzDnWGRNRwJD",
	},
	shawm: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.ZN6lVBJAeNqt4EE9",
	},
	smith: {
		ability: "str",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.aFpNp019JYV5bcgI",
	},
	tailor: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.C3PHE8sJKlVZs9bH",
	},
	thief: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.LMnHshpVe3ciVIwF",
	},
	tinker: {
		ability: "int",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.2Yeb51C04CmAhbsv",
	},
	viol: {
		ability: "cha",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.rrNz3sZQQdb8ygRW",
	},
	woodcarver: {
		ability: "dex",
		id: "Compendium.elkan5e.elkan5e-equipment.Item.FDsEsGSSPWhqwjlE",
	},
};

const SRD_TOOL_TYPES = {
	alchemist: "art",
	bagpipes: "music",
	brass: "music",
	brewer: "art",
	calligrapher: "art",
	carpenter: "art",
	cartographer: "art",
	cobbler: "art",
	cook: "art",
	fashion: "art",
	glassblower: "art",
	game: "game",
	jeweler: "art",
	keyboard: "music",
	leatherworker: "art",
	mason: "art",
	painter: "art",
	potter: "art",
	sculpt: "art",
	smith: "art",
	tailor: "art",
	tinker: "art",
	weaver: "art",
	wind: "music",
	vocal: "music",
	woodcarver: "art",
	dice: "game",
	dragonchess: "game",
	card: "game",
	threedragonante: "game",
	percussion: "music",
	string: "music",
	drum: "music",
	dulcimer: "music",
	flute: "music",
	lute: "music",
	lyre: "music",
	horn: "music",
	panflute: "music",
	shawm: "music",
	viol: "music",
	disg: "art",
	forg: "art",
	herb: "art",
	navg: "art",
	pois: "art",
	thief: "art",
};

const ELKAN_TOOL_TYPES = {
	disg: "art",
	painter: "art",
	sculpt: "art",
	brass: "music",
	keyboard: "music",
	percussion: "music",
	string: "music",
	wind: "music",
	vocal: "music",

	// Craft
	alchemist: "craft",
	calligrapher: "craft",
	cook: "craft",
	fashion: "craft",
	herb: "craft",
	jeweler: "craft",
	leatherworker: "craft",
	mason: "craft",
	pois: "craft",
	smith: "craft",
	tinker: "craft",
	woodcarver: "craft",

	// Other Tools: no type, so a crafting tool choice doesn't offer them
	forg: "",
	game: "",
	navg: "",
	thief: "",
};

function getToolType(key, toolSetting) {
	switch (toolSetting) {
		case 2:
			return SRD_TOOL_TYPES[key];
		case 0:
			return ELKAN_TOOL_TYPES[key];
		default:
			return "";
	}
}

export function getEffectiveToolSetting() {
	const setting = game.settings.get("elkan5e", "tool");
	const migrationPending =
		!game.settings.get("elkan5e", "toolsMigration") &&
		(() => {
			const oldValue = game.settings.storage
				?.get("world")
				?._source?.find((entry) => entry.key === "elkan5e.tools")?.value;
			return (
				oldValue === true ||
				oldValue === "true" ||
				oldValue === false ||
				oldValue === "false"
			);
		})();
	if (migrationPending) {
		const oldValue = game.settings.storage
			?.get("world")
			?._source?.find((entry) => entry.key === "elkan5e.tools")?.value;
		return oldValue === false || oldValue === "false" ? 2 : 0;
	}
	return setting === 1 ? 0 : setting;
}

/**
 * Registers tool definitions and adjusts tool and proficiency categories for the tool setting.
 * Existing default abilities are retained when the Elkan definition does not replace them.
 */
export function tools() {
	const TOOL_SETTING = getEffectiveToolSetting();

	console.log("Elkan 5e  |  Initializing Tools");

	// ------------------------------
	// REGISTER TOOLS AND UPDATE TYPE VALUES
	// ------------------------------
	// Merge so tools dnd5e already defines keep their default ability.
	for (const [key, value] of Object.entries(TOOLS)) {
		CONFIG.DND5E.tools[key] = { ...CONFIG.DND5E.tools[key], ...value };
	}

	// ------------------------------
	// APPLY CONFIG CHANGES BY SETTING
	// ------------------------------
	if (TOOL_SETTING === 0) {
		// Elkan Tools
		CONFIG.DND5E.toolTypes.craft = "Crafting Tools";
		CONFIG.DND5E.toolProficiencies.craft = "Crafting Tools";
		delete CONFIG.DND5E.toolTypes.game;
		delete CONFIG.DND5E.toolProficiencies.game;
		for (const tool of TOOLS_TO_REMOVE) delete CONFIG.DND5E.tools[tool];
		registerToolAdvantage();
	}

	if (TOOL_SETTING === 2) {
		// SRD Tools
		for (const tool of TOOLS_TO_REMOVE_SRD) delete CONFIG.DND5E.tools[tool];
	}
}

/**
 * Makes tool proficiency give advantage on tool checks instead of adding the proficiency bonus.
 * Advantage is set while the actor is prepared, in the field dnd5e and Midi-QOL both read, so it
 * combines with other advantage and disadvantage. Checks without proficiency are unchanged.
 */
export function registerToolAdvantage() {
	for (const type of ["character", "npc"]) {
		const model = CONFIG.Actor.dataModels[type];
		const prepareTools = model?.prototype?.prepareTools;
		if (!prepareTools) continue;
		model.prototype.prepareTools = function (...args) {
			const result = prepareTools.apply(this, args);
			for (const [key, tool] of Object.entries(this.tools ?? {})) {
				if (!isToolProficient(tool)) continue;
				dnd5e.dataModels.fields.AdvantageModeField.setMode(
					this,
					`tools.${key}.roll.mode`,
					1,
				);
				if (Number.isNumeric(tool.prof.term)) tool.total -= tool.prof.flat;
			}
			return result;
		};
	}

	Hooks.on("dnd5e.postBuildToolRollConfig", (process, config) => {
		const { tools, skills } = process.subject?.system ?? {};
		if (!isToolProficient(tools?.[process.tool])) return;

		// A check that also uses a skill keeps that skill's own proficiency bonus.
		const skillProf = skills?.[process.skill]?.prof;
		if (skillProf?.hasProficiency) config.data.prof = skillProf.term;
		else config.parts = config.parts.filter((part) => part !== "@prof");
	});
}

/**
 * Whether prepared tool data has at least full proficiency (Jack of All Trades doesn't count).
 *
 * @param {object} tool - Prepared tool data from an actor.
 * @returns {boolean} True when proficient.
 */
function isToolProficient(tool) {
	return (tool?.prof?.multiplier ?? 0) >= 1;
}

export async function updateToolTypes() {
	const TOOL_SETTING = getEffectiveToolSetting();

	console.log("Elkan 5e | Starting updateToolTypes()");

	if (!TOOLS || Object.keys(TOOLS).length === 0) {
		console.warn("Elkan 5e | TOOLS object is empty or undefined!");
		return;
	}

	for (const [key, value] of Object.entries(TOOLS)) {
		const uuid = value.id;

		if (!uuid) {
			console.warn(`Elkan 5e | No UUID defined for ${key}`);
			continue;
		}

		let item;
		try {
			item = await fromUuid(uuid);
		} catch (err) {
			console.error(`Elkan 5e | romUuid() threw an error for ${key}`, err);
			continue;
		}

		if (!item) {
			console.warn(`Elkan 5e | Could not find item for ${key} (${uuid})`);
			continue;
		}

		const desiredType = getToolType(key, TOOL_SETTING);
		// Tools that aren't part of this tool set (e.g. SRD instruments under Elkan tools) are left as they are.
		if (desiredType === undefined) continue;
		const currentType = foundry.utils.getProperty(item, "system.type.value") ?? "";

		if (currentType !== desiredType) {
			try {
				await item.update({ "system.type.value": desiredType });
			} catch (err) {
				console.error(`Elkan 5e | Failed to update ${item.name}`, err);
			}
		}
	}
}
