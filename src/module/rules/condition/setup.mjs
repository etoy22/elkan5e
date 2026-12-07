import {
	CONDITION_DEFS,
	CONDITION_TYPE_REMOVE,
	FILENAME_OVERRIDE,
	IMAGE_EXCLUSIONS,
	REMOVABLE_CONDITION_KEYS,
	STATUS_DEFS,
	STATUS_EFFECT_REMOVE,
	STATUS_ICON_FOLDER,
	STATUS_ICON_KEYS,
} from "./data.mjs";

/**
 * Applies img For rule behavior.
 *
 * @param {*} key - Key.
 * @param {*} originalPath - Original Path.
 * @param {*} folder - Folder.
 * @returns Operation result.
 */
function imgFor(key, originalPath, folder = "conditions") {
	// normalize once
	const k = String(key ?? "").trim();

	// Always force icons for advantage / disadvantage
	if (k === "advantage") return "icons/svg/upgrade.svg";
	if (k === "disadvantage") return "icons/svg/downgrade.svg";

	// exclusions should also be checked in normalized form
	const lower = k.toLowerCase();
	if (IMAGE_EXCLUSIONS.has(lower)) return originalPath;

	// allow override lookup by exact key OR lowercase key
	const filename = FILENAME_OVERRIDE[k] ?? FILENAME_OVERRIDE[lower] ?? `${lower}.svg`;

	return `modules/elkan5e/icons/${folder}/${filename}`;
}

/**
 * Applies status Icon Path rule behavior.
 *
 * @param {*} key - Key.
 * @returns Operation result.
 */
function statusIconPath(key) {
	return `modules/elkan5e/icons/${STATUS_ICON_FOLDER}/${key}.svg`;
}

/**
 * Applies normalize Status Effect Entry rule behavior.
 *
 * @param {*} key - Key.
 * @param {*} existingStatus - Existing Status.
 * @returns Operation result.
 */
function normalizeStatusEffectEntry(key, existingStatus) {
	if (!existingStatus) return { id: key };
	if (typeof existingStatus === "string") return { id: key, img: existingStatus };
	const normalized = { ...existingStatus };
	if (!normalized.id) normalized.id = key;
	return normalized;
}

/**
 * Applies get Status Effect Entry rule behavior.
 *
 * @param {*} key - Key.
 * @returns Operation result.
 */
function getStatusEffectEntry(key) {
	const list = CONFIG.DND5E.statusEffects;
	if (Array.isArray(list)) {
		return list.find((entry) => {
			if (typeof entry === "string") return entry === key;
			const entryKey = entry?.key ?? entry?.id ?? entry?.statusId ?? entry?.name;
			return entryKey === key;
		});
	}
	return list?.[key];
}

/**
 * Applies set Status Effect Entry rule behavior.
 *
 * @param {*} key - Key.
 * @param {*} data - Data object used for processing.
 * @returns Operation result.
 */
function setStatusEffectEntry(key, data) {
	const list = CONFIG.DND5E.statusEffects;
	if (Array.isArray(list)) {
		const index = list.findIndex((entry) => {
			if (typeof entry === "string") return entry === key;
			const entryKey = entry?.key ?? entry?.id ?? entry?.statusId ?? entry?.name;
			return entryKey === key;
		});
		if (index === -1) list.push(data);
		else list[index] = data;
		return;
	}
	list[key] = data;
}

/**
 * Applies remove Status Effect Entry rule behavior.
 *
 * @param {*} key - Key.
 */
function removeStatusEffectEntry(key) {
	const list = CONFIG.DND5E.statusEffects;
	if (Array.isArray(list)) {
		for (let i = list.length - 1; i >= 0; i -= 1) {
			const entry = list[i];
			if (typeof entry === "string") {
				if (entry === key) list.splice(i, 1);
				continue;
			}
			const entryKey = entry?.key ?? entry?.id ?? entry?.statusId ?? entry?.name;
			if (entryKey === key) list.splice(i, 1);
		}
		return;
	}
	delete list?.[key];
}

/**
 * Applies apply Status Icons rule behavior.
 *
 */
function applyStatusIcons() {
	for (const key of STATUS_ICON_KEYS) {
		const icon = statusIconPath(key);
		const conditionType = CONFIG.DND5E.conditionTypes?.[key];
		if (conditionType) conditionType.img = icon;
		const existingStatus = getStatusEffectEntry(key);
		if (!existingStatus) continue;
		const normalized = normalizeStatusEffectEntry(key, existingStatus);
		setStatusEffectEntry(key, {
			...normalized,
			img: icon,
		});
	}
}

/**
 * Applies merge Changes rule behavior.
 *
 * @param {*} existing - Existing.
 * @param {*} incoming - Incoming.
 * @returns Operation result.
 */
function mergeChanges(existing = [], incoming = []) {
	const sig = (c) => `${c.key}|${c.type}|${c.value}`;
	const map = new Map();
	for (const c of existing || []) map.set(sig(c), c);
	for (const c of incoming || []) map.set(sig(c), c);
	return [...map.values()];
}

/**
 * Applies merge Flags rule behavior.
 *
 * @param {*} a - A.
 * @param {*} b - B.
 * @returns Operation result.
 */
function mergeFlags(a = {}, b = {}) {
	const out = foundry.utils.duplicate(a);
	return foundry.utils.mergeObject(out, b, {
		inplace: true,
		recursive: true,
		insertKeys: true,
		overwrite: true,
	});
}

/**
 * Applies mirror Status Effect rule behavior.
 *
 * @param {*} key - Key.
 * @param {*} def - Def.
 * @param {*} ct - Ct.
 */
function mirrorStatusEffect(key, def, ct) {
	if (!ct.statusOnly && !def.mirrorStatusEffect) return;
	const existingStatus = getStatusEffectEntry(key);
	const normalized = normalizeStatusEffectEntry(key, existingStatus);
	setStatusEffectEntry(key, {
		...normalized,
		...ct,
	});
}

/**
 * Applies apply Condition Def rule behavior.
 *
 * @param {*} def - Def.
 * @param {*} options2 - Options object.
 * @returns Operation result.
 */
function applyConditionDef(def, { statusOnly: forcedStatusOnly } = {}) {
	const key = def.id;
	const statusOnly = forcedStatusOnly ?? def.statusOnly ?? Boolean(def.pseudo);
	const registerConditionType = !statusOnly;
	const ct = registerConditionType ? (CONFIG.DND5E.conditionTypes[key] ??= {}) : {};
	ct.name = game.i18n.localize(`elkan5e.conditions.${key}`);

	// Only use explicit references; a condition id is not a journal page id.
	if (def.reference) ct.reference = def.reference;
	if (def.icon) {
		ct.img = def.icon;
	} else if (def.image !== false) {
		ct.img = imgFor(key, ct.img);
	}
	if (def.changes?.length) ct.changes = mergeChanges(ct.changes, def.changes);
	if (def.flags) ct.flags = mergeFlags(ct.flags, def.flags);
	if (Array.isArray(def.statuses) && def.statuses.length) {
		ct.statuses = foundry.utils.duplicate(def.statuses);
	}
	// Pass through any extra definition fields (e.g., id, special) unless explicitly handled above.
	const passthrough = { ...def };
	delete passthrough.icon;
	delete passthrough.image;
	delete passthrough.reference;
	delete passthrough.changes;
	delete passthrough.flags;
	delete passthrough.statuses;
	delete passthrough.exclusiveGroup;
	delete passthrough.coverBonus;
	delete passthrough.pseudo;
	delete passthrough.statusOnly;
	delete passthrough.mirrorStatusEffect;
	foundry.utils.mergeObject(ct, passthrough, {
		inplace: true,
		recursive: true,
		insertKeys: true,
		overwrite: true,
	});

	if (def.pseudo != null) ct.pseudo = def.pseudo;
	if (statusOnly) ct.statusOnly = true;

	if (def.exclusiveGroup != null) ct.exclusiveGroup = def.exclusiveGroup;
	if (def.coverBonus != null) ct.coverBonus = def.coverBonus;

	if (!registerConditionType) {
		if (CONFIG.DND5E.conditionTypes?.[key]) {
			delete CONFIG.DND5E.conditionTypes[key];
		}
	}

	return ct;
}

/**
 * Applies ensure Midi Invisible Vision Rule rule behavior.
 *
 * @returns Operation result.
 */
function ensureMidiInvisibleVisionRule() {
	const midiModule = game.modules.get("midi-qol");
	if (!midiModule?.active) return;

	const applyRule = (cfg) => {
		if (!cfg?.optionalRules) return false;
		if (cfg.optionalRules.invisAdvantage === "vision") return false;
		cfg.optionalRules.invisAdvantage = "vision";
		return true;
	};

	let updated = false;

	const midiConfig = globalThis.MidiQOL?.currentConfigSettings;
	if (midiConfig) updated = applyRule(midiConfig) || updated;

	let storedConfig;
	if (game.user?.isGM && typeof game.settings?.get === "function") {
		try {
			storedConfig = foundry.utils.duplicate(game.settings.get("midi-qol", "ConfigSettings"));
			if (storedConfig) updated = applyRule(storedConfig) || updated;
		} catch (err) {
			console.warn("Elkan 5e | Failed to read midi-qol ConfigSettings", err);
		}
	}

	if (!updated) return;

	if (storedConfig && game.user?.isGM && typeof game.settings?.set === "function") {
		game.settings
			.set("midi-qol", "ConfigSettings", storedConfig)
			.catch((err) =>
				console.warn("Elkan 5e | Failed to persist midi invisibility override", err),
			);
	}
}

const HAZARD_EXHAUSTION_FLAG = "hazardExhaustionContribution";
const HAZARD_STATUS_IDS = ["dehydration", "malnutrition"];
const SUFFOCATION_STATES_FLAG = "suffocationStates";

/**
 * Checks whether a status entry matches a requested status id.
 *
 * @param {*} entry - Status entry.
 * @param {*} statusId - Status id.
 * @returns {boolean} Match result.
 */
function statusMatches(entry, statusId) {
	if (entry == null) return false;
	const target = String(statusId ?? "").toLowerCase();
	if (!target) return false;
	if (typeof entry === "string") return entry.toLowerCase() === target;
	if (typeof entry === "object") {
		const id = entry.id ?? entry.statusId ?? entry.name;
		return String(id ?? "").toLowerCase() === target;
	}
	return false;
}

/**
 * Checks whether an effect carries a status id.
 *
 * @param {*} effect - Active effect.
 * @param {*} statusId - Status id.
 * @returns {boolean} Match result.
 */
function effectHasStatus(effect, statusId) {
	if (statusMatches(effect?.flags?.core?.statusId, statusId)) return true;

	const statuses = effect?.statuses;
	if (typeof statuses?.has === "function") {
		if (statuses.has(statusId)) return true;
		for (const entry of statuses.values()) {
			if (statusMatches(entry, statusId)) return true;
		}
	}
	if (Array.isArray(statuses)) {
		return statuses.some((entry) => statusMatches(entry, statusId));
	}
	return false;
}

/**
 * Counts active hazard statuses for an actor (0-2).
 *
 * @param {*} actor - Actor.
 * @returns {number} Number of active hazard statuses.
 */
function getActorHazardCount(actor) {
	if (!actor?.effects) return 0;

	let count = 0;
	for (const statusId of HAZARD_STATUS_IDS) {
		const found = [...actor.effects].some(
			(effect) => !effect.disabled && effectHasStatus(effect, statusId),
		);
		if (found) count += 1;
	}
	return count;
}

/**
 * Syncs hazard-based exhaustion contribution by delta-tracking actor flag state.
 *
 * @param {*} actor - Actor.
 * @returns {Promise<void>} Completion.
 */
async function syncHazardExhaustion(actor) {
	// Only the active GM, so multiple connected GMs don't each apply the exhaustion delta.
	if (!game.users.activeGM?.isSelf || !actor) return;

	const nextContribution = getActorHazardCount(actor);
	const priorContribution = Math.max(
		0,
		Number((await actor.getFlag("elkan5e", HAZARD_EXHAUSTION_FLAG)) ?? 0),
	);
	const delta = nextContribution - priorContribution;

	if (delta) {
		const current = Number(actor.system?.attributes?.exhaustion ?? 0);
		const target = Math.clamp(current + delta, 0, 6);
		if (target !== current) {
			await actor.update({ "system.attributes.exhaustion": target });
		}
	}

	if (nextContribution !== priorContribution) {
		await actor.setFlag("elkan5e", HAZARD_EXHAUSTION_FLAG, nextContribution);
	}

	await clearSuffocationExhaustion(actor);
}

/**
 * Once a creature stops suffocating, removes the exhaustion the Suffocation OverTime macro
 * recorded in the suffocationStates flag.
 *
 * @param {*} actor - Actor.
 * @returns {Promise<void>} Completion.
 */
async function clearSuffocationExhaustion(actor) {
	const states = actor.getFlag("elkan5e", SUFFOCATION_STATES_FLAG);
	if (!states) return;
	const stillSuffocating = [...actor.effects].some(
		(effect) => !effect.disabled && effectHasStatus(effect, "suffocation"),
	);
	if (stillSuffocating) return;

	const current = Number(actor.system?.attributes?.exhaustion ?? 0);
	// A cure may already have removed some of these levels; never take away more than remain.
	const gained = Math.min(Math.max(0, Number(states.exhaustion ?? 0)), current);
	// The new exhaustion and the cleared record are saved together, so a retry can't subtract
	// the same levels twice.
	const update = {
		[`flags.elkan5e.${SUFFOCATION_STATES_FLAG}`]: new foundry.data.operators.ForcedDeletion(),
	};
	if (gained) update["system.attributes.exhaustion"] = Math.clamp(current - gained, 0, 6);
	await actor.update(update);
}

/**
 * Keeps the suffocation exhaustion record no higher than the actor's exhaustion. When a cure
 * (such as Power Cure or a long rest) removes levels, the record shrinks with it, so ending
 * suffocation later doesn't also remove levels gained from something else.
 * Hook: updateActor.
 *
 * @param {Actor} actor - Updated actor.
 * @param {object} changes - Update data.
 * @returns {Promise<void>} Completion.
 */
export async function capSuffocationExhaustion(actor, changes) {
	if (!game.users.activeGM?.isSelf) return;
	if (foundry.utils.getProperty(changes, "system.attributes.exhaustion") === undefined) return;
	const states = actor.getFlag("elkan5e", SUFFOCATION_STATES_FLAG);
	const recorded = Math.max(0, Number(states?.exhaustion ?? 0));
	const current = Math.max(0, Number(actor.system?.attributes?.exhaustion ?? 0));
	if (recorded <= current) return;
	await actor.setFlag("elkan5e", SUFFOCATION_STATES_FLAG, { ...states, exhaustion: current });
}

/**
 * Hook handler for active effect lifecycle to keep hazard exhaustion in sync.
 *
 * @param {*} effect - Active effect.
 * @returns {Promise<void>} Completion.
 */
export async function handleHazardExhaustion(effect) {
	const actor = effect?.parent;
	if (!actor || actor.documentName !== "Actor") return;
	await syncHazardExhaustion(actor);
}

/**
 * Performs a one-time sync for all actors on ready.
 *
 * @returns {Promise<void>} Completion.
 */
async function syncAllHazardExhaustion() {
	if (!game.users.activeGM?.isSelf) return;

	const actorMap = new Map();
	for (const actor of game.actors?.contents ?? []) {
		actorMap.set(actor.uuid, actor);
	}
	for (const token of canvas?.tokens?.placeables ?? []) {
		const actor = token?.actor;
		if (actor) actorMap.set(actor.uuid, actor);
	}

	for (const actor of actorMap.values()) {
		await syncHazardExhaustion(actor);
	}
}

/**
 * Applies conditions rule behavior.
 *
 */
export function conditions() {
	const conditionsSetting = game.settings.get("elkan5e", "conditionsSettings");

	// Remove extras (a|d)
	const removeExtras = conditionsSetting === "a" || conditionsSetting === "d";
	const applyElkan = conditionsSetting === "a" || conditionsSetting === "b";

	if (removeExtras) {
		for (const key of CONDITION_TYPE_REMOVE) delete CONFIG.DND5E.conditionTypes[key];
		for (const key of STATUS_EFFECT_REMOVE) removeStatusEffectEntry(key);
	}

	// Augment/tweak (a|b)
	if (applyElkan) {
		// Adjust exhaustion
		if (CONFIG.DND5E.conditionTypes.exhaustion) {
			CONFIG.DND5E.conditionTypes.exhaustion.pseudo = false;
			CONFIG.DND5E.conditionTypes.exhaustion.reduction = { rolls: 2, speed: 5 };
			CONFIG.DND5E.conditionTypes.exhaustion.changes = [
				{ key: "system.bonuses.spell.dc", type: "add", value: "-2" },
			];
		}

		// Undo some core effects you override with midi flags
		const effects = CONFIG.DND5E.conditionEffects;
		if (effects) {
			effects.abilityCheckDisadvantage?.delete?.("exhaustion-1");
			effects.halfMovement?.delete?.("exhaustion-2");
			effects.abilitySaveDisadvantage?.delete?.("exhaustion-3");
			effects.halfHealth?.delete?.("exhaustion-4");
			effects.noMovement?.delete?.("exhaustion-5");
			effects.attackDisadvantage?.delete?.("blinded");
			effects.dexteritySaveDisadvantage?.delete?.("blinded");
			effects.halfMovement?.delete?.("blinded");
			effects.dexteritySaveDisadvantage?.delete?.("deafened");
			// Prone's own changes set every speed but walking and crawling to 0.
			effects.crawl?.delete?.("prone");
			// Elkan only changes initiative for Surprised (a -20 penalty set in its changes).
			effects.initiativeAdvantage?.delete?.("invisible");
			effects.initiativeDisadvantage?.delete?.("incapacitated");
			effects.initiativeDisadvantage?.delete?.("surprised");
		}
	}

	for (const def of CONDITION_DEFS) {
		const key = def.id;
		if (removeExtras && REMOVABLE_CONDITION_KEYS.has(key)) continue;
		const ct = applyConditionDef(def);
		mirrorStatusEffect(key, def, ct);
	}
	for (const def of STATUS_DEFS) {
		const key = def.id;
		const ct = applyConditionDef(def, { statusOnly: true });
		mirrorStatusEffect(key, def, ct);
	}
	applyStatusIcons();
}

/**
 * Applies conditions Ready rule behavior.
 *
 */
export function conditionsReady() {
	for (const def of CONDITION_DEFS) {
		const key = def.id;
		const ct = applyConditionDef(def);

		// Mirror into statusEffects for backwards compat
		mirrorStatusEffect(key, def, ct);
	}
	for (const def of STATUS_DEFS) {
		const key = def.id;
		const ct = applyConditionDef(def);
		mirrorStatusEffect(key, def, ct);
	}
	applyStatusIcons();

	ensureMidiInvisibleVisionRule();
	void syncAllHazardExhaustion().catch((error) =>
		console.error("Elkan 5e | Failed to sync hazard exhaustion", error),
	);
}
