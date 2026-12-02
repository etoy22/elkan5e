/**
 * Applies formating rule behavior.
 *
 */
export function formating() {
	ruleType();
	activation();
	mats();
	subFeatures();
	asiWithoutFeat();
	traits();
	registerCustomEffectFields();
	sheets();
}

/*
 * Adds different rule types to Foundry
 */
/**
 * Applies rule Type rule behavior.
 *
 */
export function ruleType() {
	CONFIG.DND5E.ruleTypes.weaponProperty = {
		label: "Weapon Property",
	};
	CONFIG.DND5E.ruleTypes.hazard = {
		label: "Hazards",
	};
	CONFIG.DND5E.ruleTypes.environment = {
		label: "Environments",
	};
}

/*
 * Adds new activation types that are used in Elkan 5e
 */
/**
 * Applies activation rule behavior.
 *
 */
export function activation() {
	const ACTIVATION_TYPES = {
		once: "Once Per Turn",
		shortrest: "During a Short Rest",
		longrest: "During a Long Rest",
		nocost: "No Action Cost",
	};

	const ACTIVITY_ACTIVATION_TYPES = {
		once: {
			label: "Once Per Turn",
			group: "DND5E.ACTIVATION.Category.Standard",
		},
		shortrest: {
			label: "During a Short Rest",
			group: "DND5E.ACTIVATION.Category.Time",
			scalar: true,
		},
		longrest: {
			label: "During a Long Rest",
			group: "DND5E.ACTIVATION.Category.Time",
			scalar: true,
		},
		nocost: {
			label: "No Action Cost",
		},
	};

	Object.assign(CONFIG.DND5E.abilityActivationTypes, ACTIVATION_TYPES);
	Object.assign(CONFIG.DND5E.staticAbilityActivationTypes, ACTIVATION_TYPES);

	// For the new version
	Object.assign(CONFIG.DND5E.activityActivationTypes, ACTIVITY_ACTIVATION_TYPES);
}

/*
 * Adds spell Components to a type of Loot Types
 */
/**
 * Applies mats rule behavior.
 *
 */
export function mats() {
	CONFIG.DND5E.lootTypes.spellComponents = {
		label: "Spell Components",
	};
}

/*
 * Adds Manuevers as a subtype of classes
 */
/**
 * Applies sub Features rule behavior.
 *
 */
export function subFeatures() {
	CONFIG.DND5E.featureTypes.class.subtypes.precision = "Precision Attack";
	CONFIG.DND5E.featureTypes.class.subtypes.wild = "Wild Shape";

	CONFIG.DND5E.featureTypes.subclass = {
		label: "Subclass Feature",
		subtypes: {
			channelDivinity: "Channel Divinity",
			improvedfightingStyle: "Improved Fighting Style",
			huntersPrey: "Hunter's Prey",
			ki: "Ki Ability",
		},
	};

	CONFIG.DND5E.featureTypes.feat = {
		label: "Feat",
		subtypes: {
			manuevers: "Manuevers",
		},
	};
}

/*
 * Elkan 5e classes grant an Ability Score Improvement and a separate feat at the same level,
 * so their ASI can't be swapped for a feat (which would give two feats).
 */
/**
 * Prevents Elkan class Ability Score Improvements from being exchanged for a feat.
 *
 */
export function asiWithoutFeat() {
	const AsiAdvancement = CONFIG.DND5E.advancementTypes.AbilityScoreImprovement?.documentClass;
	const allowFeat =
		AsiAdvancement && Object.getOwnPropertyDescriptor(AsiAdvancement.prototype, "allowFeat");
	if (!allowFeat?.get) return;

	Object.defineProperty(AsiAdvancement.prototype, "allowFeat", {
		configurable: true,
		get() {
			const isElkanClass =
				this.item.type === "class" && this.item.system.source?.book === "Elkan 5e";
			return isElkanClass ? false : allowFeat.get.call(this);
		},
	});
}

/**
 * Applies traits rule behavior.
 *
 */
export function traits() {
	CONFIG.DND5E.characterFlags ??= {};
	if (!CONFIG.DND5E.characterFlags.unpushable) {
		CONFIG.DND5E.characterFlags.unpushable = {
			name: "elkan5e.traits.unpushable.name",
			hint: "elkan5e.traits.unpushable.hint",
			section: game.i18n.localize("elkan5e.traits.section"),
			type: Boolean,
		};
	}
	if (!CONFIG.DND5E.characterFlags.undeadFortitude) {
		CONFIG.DND5E.characterFlags.undeadFortitude = {
			name: "elkan5e.traits.undeadFortitude.name",
			hint: "elkan5e.traits.undeadFortitude.hint",
			section: game.i18n.localize("elkan5e.traits.section"),
			type: Boolean,
		};
	}
	if (!CONFIG.DND5E.characterFlags.secondTurn) {
		CONFIG.DND5E.characterFlags.secondTurn = {
			name: "elkan5e.traits.secondTurn.name",
			hint: "elkan5e.traits.secondTurn.hint",
			section: game.i18n.localize("elkan5e.traits.section"),
			type: Number,
		};
	}
}

/**
 * Registers push resistance and fire damage modification fields with DAE when available.
 *
 */
function registerCustomEffectFields() {
	Hooks.on("dae.modifySpecials", (_actorType, specials) => {
		const BooleanField = foundry.data.fields.BooleanField;
		const StringField = foundry.data.fields.StringField;
		specials["flags.elkan5e.pushResist"] = [
			new BooleanField({
				label: game.i18n.localize("elkan5e.push.effects.pushResist"),
				hint: game.i18n.localize("elkan5e.push.effects.pushResistDescription"),
			}),
			"custom",
		];
		specials["system.traits.dm.amount.fire"] = [
			new StringField({
				label: game.i18n.localize("elkan5e.burning.effects.fireDamageTaken"),
				hint: game.i18n.localize("elkan5e.burning.effects.fireDamageTakenDescription"),
			}),
			"custom",
		];
	});

	Hooks.once("ready", () => {
		globalThis.DAE?.addAutoFields?.([
			"flags.elkan5e.pushResist",
			"system.traits.dm.amount.fire",
		]);
	});
}

/**
 * Applies sheets rule behavior.
 *
 */
export function sheets() {
	CONFIG.DND5E.sourcePacks.BACKGROUNDS = "elkan5e.elkan5e-ancestry-background";
	CONFIG.DND5E.sourcePacks.CLASSES = "elkan5e.elkan5e-class";
	CONFIG.DND5E.sourcePacks.RACES = "elkan5e.elkan5e-ancestry-background";

	// Below breaks everything
	// CONFIG.DND5E.sourcePacks.ITEMS = "elkan5e.elkan5e-equipment";
}
