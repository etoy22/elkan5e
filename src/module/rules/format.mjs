/**
 * Rule journal page types added by Elkan 5e, keyed by the value stored in a rule page's `system.type`.
 * The label is the header of the page's hover tooltip; dnd5e localizes it during i18nInit.
 * Pages that match a dnd5e type (ability, skill, damage, spellSchool, spellComponent, areaOfEffect,
 * condition, creatureType) use that type instead.
 * @type {Record<string, RuleTypeConfiguration>}
 */
const RULE_TYPES = {
	weaponProperty: { label: "elkan5e.ruleTypes.weaponProperty" },
	hazard: { label: "elkan5e.ruleTypes.hazard" },
	environment: { label: "elkan5e.ruleTypes.environment" },
};

/**
 * Activity activation types added by Elkan 5e. Rest activations use dnd5e's own shortRest and longRest.
 * @type {Record<string, ActivityActivationTypeConfiguration>}
 */
const ACTIVATION_TYPES = {
	once: {
		label: "elkan5e.activation.once",
		group: "DND5E.ACTIVATION.Category.Standard",
	},
	nocost: {
		label: "elkan5e.activation.nocost",
	},
};

/**
 * Loot types added by Elkan 5e. dnd5e has no spell component type; its "material" is for crafting.
 * @type {Record<string, {label: string}>}
 */
const LOOT_TYPES = {
	spellComponents: { label: "elkan5e.lootTypes.spellComponents" },
};

/**
 * Class feature subtypes added by Elkan 5e, alongside dnd5e's own.
 * The rogue's Sneak Attack dialog finds precision attacks by the "precision" subtype.
 * @type {Record<string, string>}
 */
const CLASS_FEATURE_SUBTYPES = {
	precision: "elkan5e.featureTypes.class.precision",
	wild: "elkan5e.featureTypes.class.wild",
};

/**
 * Feat subtypes added by Elkan 5e, alongside dnd5e's General, Origin, Fighting Style and Epic Boon.
 * @type {Record<string, string>}
 */
const FEAT_SUBTYPES = {
	manuevers: "elkan5e.featureTypes.feat.manuevers",
	class: "elkan5e.featureTypes.feat.class",
	ancestry: "elkan5e.featureTypes.feat.ancestry",
};

/**
 * Feature type for subclass features, which dnd5e files under Class Features.
 * @type {SubtypeTypeConfiguration}
 */
const SUBCLASS_FEATURE_TYPE = {
	label: "elkan5e.featureTypes.subclass.label",
	subtypes: {
		channelDivinity: "elkan5e.featureTypes.subclass.channelDivinity",
		fightingStyle: "DND5E.Feature.Class.FightingStyle",
		huntersPrey: "elkan5e.featureTypes.subclass.huntersPrey",
		ki: "elkan5e.featureTypes.subclass.ki",
	},
};

/**
 * Special Traits checkboxes added by Elkan 5e, stored as flags.dnd5e.<key> on the actor.
 * The push, Undead Fortitude and second turn code read these flags.
 * @type {Record<string, CharacterFlagConfiguration>}
 */
const CHARACTER_FLAGS = {
	unpushable: {
		name: "elkan5e.traits.unpushable.name",
		hint: "elkan5e.traits.unpushable.hint",
		section: "elkan5e.traits.section",
		type: Boolean,
	},
	undeadFortitude: {
		name: "elkan5e.traits.undeadFortitude.name",
		hint: "elkan5e.traits.undeadFortitude.hint",
		section: "elkan5e.traits.section",
		type: Boolean,
	},
	secondTurn: {
		name: "elkan5e.traits.secondTurn.name",
		hint: "elkan5e.traits.secondTurn.hint",
		section: "elkan5e.traits.section",
		type: Number,
	},
};

/**
 * Registers Elkan 5e's types, subtypes and Special Traits with dnd5e.
 * Must run during init: dnd5e localizes every label above during i18nInit.
 */
export function formatting() {
	const config = CONFIG.DND5E;

	Object.assign(config.ruleTypes, RULE_TYPES);

	Object.assign(config.activityActivationTypes, ACTIVATION_TYPES);

	Object.assign(config.lootTypes, LOOT_TYPES);

	Object.assign(config.featureTypes.class.subtypes, CLASS_FEATURE_SUBTYPES);
	Object.assign(config.featureTypes.feat.subtypes, FEAT_SUBTYPES);
	config.featureTypes.subclass = foundry.utils.deepClone(SUBCLASS_FEATURE_TYPE);
	// dnd5e only localizes subtypes of its own feature types.
	dnd5e.utils.preLocalize("featureTypes.subclass.subtypes", { sort: true });

	Object.assign(config.characterFlags, CHARACTER_FLAGS);
}
