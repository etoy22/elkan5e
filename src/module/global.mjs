import { SIZE_ORDER, hasSpecialTrait } from "./shared/helpers.mjs";

export { hasPushResist, isPushBlocked } from "./shared/helpers.mjs";

/**
 * Get a skill total or fallback modifier for a skill key.
 *
 * @param {*} actor - Actor document to process.
 * @param {*} key - Skill key.
 * @returns {number} Numeric skill total.
 */
export const getSkillTotal = (actor, key) =>
	Number(actor?.system?.skills?.[key]?.total ?? actor?.system?.skills?.[key]?.mod ?? 0);

/**
 * Choose the defender's better skill between Athletics and Acrobatics.
 *
 * @param {*} actor - Actor document to process.
 * @returns {"ath"|"acr"} Best defender skill key.
 */
export const chooseDefenderSkill = (actor) => {
	const ath = getSkillTotal(actor, "ath");
	const acr = getSkillTotal(actor, "acr");
	return acr > ath ? "acr" : "ath";
};

/**
 * Whether an actor has Powerful Build (or Huge Frame, which sets the same flag).
 *
 * @param {*} actor - Actor document to process.
 * @returns {boolean} True if the actor counts one size larger.
 */
const hasPowerfulBuild = (actor) =>
	Boolean(actor?.flags?.dnd5e?.powerfulBuild) ||
	hasSpecialTrait(actor, "powerful build") ||
	Boolean(
		actor?.items?.some((i) => ["powerful-build", "huge-frame"].includes(i.system?.identifier)),
	);

/**
 * Get size index for an actor, applying Powerful Build / Huge Frame.
 *
 * Powerful Build counts one size larger for grappling and for what you can push.
 * Huge Frame counts one size larger for grappling only (a Large creature that pushes as Large).
 *
 * @param {*} actor - Actor document to process.
 * @param {"grapple"|"push"|"base"} [use="grapple"] - What the size is used for.
 * @returns {number} Effective size index.
 */
export const sizeIndex = (actor, use = "grapple") => {
	const size = actor?.system?.traits?.size ?? "med";
	const idx = SIZE_ORDER.indexOf(size);
	const base = idx === -1 ? SIZE_ORDER.indexOf("med") : idx;
	if (use === "base" || !hasPowerfulBuild(actor)) return base;
	const hugeFrame = actor?.items?.some((i) => i.system?.identifier === "huge-frame");
	if (use === "push" && hugeFrame) return base;
	return Math.min(base + 1, SIZE_ORDER.length - 1);
};
