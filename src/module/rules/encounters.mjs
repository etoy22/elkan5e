const MODULE_ID = "elkan5e";

/**
 * XP granted by a creature of each Elkan creature level (index = CL 0–30), from the
 * Elkan Creature Level table in the Building Combat Encounters rules journal.
 */
export const CREATURE_LEVEL_XP = Object.freeze([
	10, 50, 100, 150, 250, 500, 600, 750, 900, 1100, 1200, 1600, 2000, 2200, 2500, 2800, 3200, 3900,
	4200, 4900, 5700, 7200, 9000, 10500, 13000, 15000, 18000, 21000, 24000, 27000, 30000,
]);

/**
 * How many standard monsters a creature counts as, keyed by the identifier of its
 * template feature (Elite / Legendary in the Creature Features compendium).
 */
export const MONSTER_COUNT_BY_TEMPLATE = Object.freeze({ elite: 2, legendary: 5 });

/**
 * XP for one standard creature of the given creature level. The CL is read from the
 * NPC's challenge rating field. Fractional values (leftover 5e CRs like 1/2) round up;
 * anything above CL 30 uses the CL 30 value.
 *
 * @param {number|null} cl - Creature level.
 * @returns {number|null} XP granted, or null when the creature has no level.
 */
export function creatureLevelXP(cl) {
	if (cl === null || cl === undefined || !Number.isFinite(Number(cl))) return null;
	const level = Number(cl);
	const xp = CREATURE_LEVEL_XP;
	if (level <= 0) return xp[0];
	return xp[Math.min(Math.ceil(level), xp.length - 1)];
}

/**
 * Number of standard monsters an actor counts as for XP and encounter difficulty:
 * 2 for Elite, 5 for Legendary, otherwise 1.
 *
 * @param {object} actor - Actor document (anything with an `items` collection).
 * @returns {number} Monster count.
 */
export function monsterCount(actor) {
	let count = 1;
	for (const item of actor?.items ?? []) {
		const n = MONSTER_COUNT_BY_TEMPLATE[item?.system?.identifier];
		if (n > count) count = n;
	}
	return count;
}

/**
 * Per-character XP thresholds for each party level (index = party level 0–20), in the
 * dnd5e `[low, moderate, high]` form. One monster of the party's level per character is
 * the recommended (moderate) encounter; one of a level lower each is low; the high value
 * (one monster a level higher each) only sets the end of the encounter sheet's XP bar.
 *
 * @returns {number[][]} Thresholds table.
 */
export function encounterDifficultyThresholds() {
	const xp = CREATURE_LEVEL_XP;
	return Array.from({ length: 21 }, (_, level) =>
		level === 0 ? [0, 0, 0] : [xp[level - 1], xp[level], xp[level + 1]],
	);
}

/**
 * dnd5e strings that name challenge rating, mapped to the Elkan strings that replace them
 * with creature level.
 */
export const CREATURE_LEVEL_LABELS = Object.freeze({
	"DND5E.AbbreviationCR": "abbr",
	"DND5E.ChallengeRating": "label",
	"DND5E.CRLabel": "format",
	"DND5E.ADVANCEMENT.ScaleValue.Type.CR.Label": "label",
	"DND5E.ADVANCEMENT.ScaleValue.Type.CR.Hint": "scaleHint",
	"DND5E.ADVANCEMENT.ScaleValue.Type.CR.FIELDS.value.label": "abbr",
	"DND5E.SUMMON.FIELDS.profiles.element.cr.label": "label",
	"DND5E.SUMMON.FIELDS.profiles.element.cr.abbr": "abbr",
	"DND5E.SUMMON.FIELDS.profiles.element.cr.hint": "summonHint",
	"DND5E.SUMMON.FIELDS.summon.mode.CR": "summonMode",
	"DND5E.SUMMON.Profile.ChallengeRatingLabel": "maxLabel",
	"DND5E.TRANSFORM.FIELDS.profiles.element.cr.label": "label",
	"DND5E.TRANSFORM.FIELDS.profiles.element.cr.abbr": "abbr",
	"DND5E.TRANSFORM.FIELDS.profiles.element.cr.hint": "transformHint",
	"DND5E.TRANSFORM.FIELDS.transform.mode.CR": "transformMode",
	"DND5E.TRANSFORM.Profile.ChallengeRatingLabel": "maxLabel",
});

/**
 * Replaces the dnd5e challenge rating labels with creature level ones in the loaded
 * translations.
 */
function applyCreatureLevelLabels() {
	const i18n = game.i18n;
	for (const [key, elkanKey] of Object.entries(CREATURE_LEVEL_LABELS)) {
		const id = `elkan5e.encounterBuilding.labels.${elkanKey}`;
		if (!i18n.has(id)) continue;
		foundry.utils.setProperty(i18n.translations, key, i18n.localize(id));
	}
}

/**
 * Relabels challenge rating as creature level. Runs right after translations load, before
 * Foundry pre-localizes data model field labels (which happens before the i18nInit hook).
 */
function relabelChallengeRating() {
	const i18n = game.i18n;
	const setLanguage = i18n.setLanguage;
	i18n.setLanguage = async function (...args) {
		const result = await setLanguage.apply(this, args);
		try {
			applyCreatureLevelLabels();
		} catch (e) {
			console.warn("Elkan 5e | Failed to relabel challenge rating:", e);
		}
		return result;
	};
}

/**
 * Applies the Elkan encounter building rules to dnd5e when the setting is on: NPC XP comes
 * from the Elkan creature level table (doubled for Elite, ×5 for Legendary), the
 * Encounter actor's difficulty rating uses Elkan thresholds, and challenge rating is
 * labelled creature level.
 */
export function encounters() {
	if (!game.settings.get(MODULE_ID, "encounterBuilding")) return;
	console.log("Elkan 5e  |  Initializing Encounter Building");

	relabelChallengeRating();

	try {
		CONFIG.DND5E.CR_EXP_LEVELS = [...CREATURE_LEVEL_XP];
		CONFIG.DND5E.ENCOUNTER_DIFFICULTY = encounterDifficultyThresholds();
	} catch (e) {
		console.warn("Elkan 5e | Failed to set encounter building tables:", e);
	}

	// dnd5e derives NPC XP (and the stat block XP line) from Actor5e#getCRExp.
	try {
		const wrapper = function (_wrapped, cr) {
			const xp = creatureLevelXP(cr);
			return xp === null ? null : xp * monsterCount(this);
		};
		if (game.modules.get("lib-wrapper")?.active && globalThis.libWrapper) {
			globalThis.libWrapper.register(
				MODULE_ID,
				"CONFIG.Actor.documentClass.prototype.getCRExp",
				wrapper,
				"MIXED",
			);
		} else {
			const Actor5e = CONFIG.Actor.documentClass;
			const getCRExp = Actor5e.prototype.getCRExp;
			Actor5e.prototype.getCRExp = function (...args) {
				return wrapper.call(this, getCRExp.bind(this), ...args);
			};
		}
	} catch (e) {
		console.warn("Elkan 5e | Failed to patch creature XP:", e);
	}
}

const SECOND_TURN_FLAG = "secondTurn";

/**
 * Initiative of a creature's second turn: its rolled initiative minus the offset, or plus the
 * offset if that would be negative (Legendary creatures use an offset of 10).
 *
 * @param {number} initiative - The creature's rolled initiative.
 * @param {number} offset - Initiative offset of the second turn.
 * @returns {number} Initiative of the second turn.
 */
export function secondTurnInitiative(initiative, offset) {
	const lower = initiative - offset;
	return lower < 0 ? initiative + offset : lower;
}

/**
 * Second turn offset of an actor, from the Second Turn special trait
 * (flags.dnd5e.secondTurn, set by the Legendary feature) or flags.elkan5e.secondTurn.
 *
 * @param {Actor5e} actor - Actor to check.
 * @returns {number} The offset, or 0 when the actor has no second turn.
 */
function secondTurnOffset(actor) {
	const value = Number(actor?.flags?.dnd5e?.secondTurn ?? actor?.flags?.elkan5e?.secondTurn);
	return Number.isFinite(value) && value > 0 ? value : 0;
}

/**
 * Finds the second turn combatant created for a combatant.
 *
 * @param {Combatant} combatant - The creature's main combatant.
 * @returns {Combatant|undefined} Its second turn combatant.
 */
function findSecondTurn(combatant) {
	return combatant.parent?.combatants.find(
		(c) => c.getFlag(MODULE_ID, SECOND_TURN_FLAG) === combatant.id,
	);
}

/**
 * Keeps a creature's second turn in step with its main combatant: creates it once initiative is
 * rolled, moves it when initiative changes, removes it when initiative is cleared, and mirrors
 * the hidden and defeated states. A second turn whose own initiative is changed is put back.
 * Runs on the active GM.
 *
 * @param {Combatant} combatant - Combatant that was created or updated.
 * @param {object} [changes] - Changes to the combatant (omitted on creation).
 * @returns {Promise<void>}
 */
export async function syncSecondTurn(combatant, changes) {
	if (!game.users.activeGM?.isSelf || !combatant?.parent) return;
	const has = (key) => !changes || foundry.utils.hasProperty(changes, key);

	const mainId = combatant.getFlag(MODULE_ID, SECOND_TURN_FLAG);
	if (mainId) {
		const main = combatant.parent.combatants.get(mainId);
		if (!main || main.initiative === null || !has("initiative")) return;
		const initiative = secondTurnInitiative(main.initiative, secondTurnOffset(main.actor));
		if (combatant.initiative !== initiative) await combatant.update({ initiative });
		return;
	}

	// Extra turns from other features (Assassin's Reflexes) never get a second turn of their own.
	if (combatant.getFlag(MODULE_ID, "assassinsReflexes")) return;
	if (!has("initiative") && !has("hidden") && !has("defeated")) return;
	const existing = findSecondTurn(combatant);
	const offset = secondTurnOffset(combatant.actor);
	if (combatant.initiative === null || !offset) {
		if (existing) await existing.delete();
		return;
	}

	const data = {
		initiative: secondTurnInitiative(combatant.initiative, offset),
		hidden: combatant.hidden,
		defeated: combatant.defeated,
	};
	if (existing) {
		const updates = Object.fromEntries(
			Object.entries(data).filter(([key, value]) => existing[key] !== value),
		);
		if (Object.keys(updates).length) await existing.update(updates);
		return;
	}
	await combatant.parent.createEmbeddedDocuments("Combatant", [
		{
			...data,
			tokenId: combatant.tokenId,
			sceneId: combatant.sceneId,
			actorId: combatant.actorId,
			name: game.i18n.format("elkan5e.traits.secondTurn.turnName", { name: combatant.name }),
			flags: { [MODULE_ID]: { [SECOND_TURN_FLAG]: combatant.id } },
		},
	]);
}

/**
 * Keeps a creature's two turns together when one is removed: deleting the main combatant
 * removes its second turn, and deleting the second turn removes the main combatant. Runs on
 * the active GM.
 *
 * @param {Combatant} combatant - Combatant that was deleted.
 * @returns {Promise<void>}
 */
export async function removeSecondTurn(combatant) {
	if (!game.users.activeGM?.isSelf) return;
	const combat = combatant?.parent;
	if (!combat || !game.combats.has(combat.id)) return;
	const mainId = combatant.getFlag(MODULE_ID, SECOND_TURN_FLAG);
	const linked = mainId ? combat.combatants.get(mainId) : findSecondTurn(combatant);
	// Both turns may be deleted together; skip one that is already gone.
	if (linked && combat.combatants.has(linked.id)) {
		await combat.deleteEmbeddedDocuments("Combatant", [linked.id]);
	}
}
