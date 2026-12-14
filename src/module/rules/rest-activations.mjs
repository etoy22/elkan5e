/**
 * Adds a "Use on Short Rest" or "Use on Long Rest" section to dnd5e's rest dialogs listing every
 * activity on the actor whose activation type is dnd5e's matching rest activation
 * ("End of a Short Rest" or "End of a Long Rest"), letting the player opt in to using them
 * as part of the rest. Elkan 5e has no rest activation types of its own.
 */

const FLAG_NAME = "restActivations";

/**
 * dnd5e's activation type for each rest type in CONFIG.DND5E.restTypes.
 * @type {Record<string, string>}
 */
const REST_ACTIVATION_TYPES = {
	short: "shortRest",
	long: "longRest",
};

/* -------------------------------------------- */

/**
 * Collects the actor's self-targeted activities that it can use at the end of the given rest.
 * @param {Actor5e} actor - Actor taking the rest.
 * @param {string} restType - dnd5e rest type, "short" or "long".
 * @returns {{activity: Activity, item: Item5e, hasUses: boolean, uses: {value: number, max: number}|null}[]}
 */
function getRestActivities(actor, restType) {
	const activationType = REST_ACTIVATION_TYPES[restType];
	if (!activationType) return [];

	const results = [];
	for (const item of actor.items) {
		for (const activity of item.system?.activities ?? []) {
			if (
				activity.activation?.type === activationType &&
				activity.canUse &&
				activity.target?.affects?.type === "self"
			) {
				const uses = getActivityUses(activity);
				results.push({ activity, item, hasUses: uses ? uses.value > 0 : true, uses });
			}
		}
	}
	return results;
}

/* -------------------------------------------- */

/**
 * Determines the limited-use pool spent by an activity, checking either its
 * own uses or, if it consumes the parent item's uses, the item's pool.
 * @param {Activity} activity
 * @returns {{value: number, max: number}|null} Null if the activity isn't limited-use.
 */
function getActivityUses(activity) {
	if (activity.uses?.max) return { value: activity.uses.value, max: activity.uses.max };

	// Some activities also grant uses to other items (e.g. Rumination feeding
	// Rage); only a target with an empty/self "target" spends the item's own charge.
	const consumesOwnItemUses = activity.consumption?.targets?.some(
		(target) => target.type === "itemUses" && !target.target,
	);
	if (consumesOwnItemUses && activity.item.system.uses?.max) {
		return { value: activity.item.system.uses.value, max: activity.item.system.uses.max };
	}

	return null;
}

/* -------------------------------------------- */

/**
 * Hook callback for "renderShortRestDialog" and "renderLongRestDialog". Injects a checkbox per
 * activity usable at the end of that rest so the player can choose to trigger it as part of the rest.
 *
 * @param {Application} app - The rest dialog; `app.config.type` is the rest type.
 * @param {HTMLElement|jQuery} html - The dialog's rendered element.
 */
export function onRenderRestDialog(app, html) {
	try {
		const actor = app.actor;
		const restType = app.config?.type;
		if (!actor || !restType) return;

		const activities = getRestActivities(actor, restType);
		if (!activities.length) return;

		const root = html instanceof HTMLElement ? html : html[0];
		if (!root) return;

		const form = root.querySelector("form") ?? root;
		if (form.querySelector("[data-elkan5e-rest-activations]")) return;

		const fieldset = document.createElement("fieldset");
		fieldset.dataset.elkan5eRestActivations = "true";

		const legend = document.createElement("legend");
		legend.textContent = game.i18n.localize(`elkan5e.restActivations.legend.${restType}`);
		fieldset.appendChild(legend);

		for (const { activity, item, hasUses, uses } of activities) {
			const formGroup = document.createElement("div");
			formGroup.className = "form-group";

			const label = document.createElement("label");
			label.textContent = item.name;
			formGroup.appendChild(label);

			const formFields = document.createElement("div");
			formFields.className = "form-fields";
			const input = document.createElement("input");
			input.type = "checkbox";
			input.name = `flags.elkan5e.${FLAG_NAME}.${activity.id}`;
			input.disabled = !hasUses;
			formFields.appendChild(input);
			formGroup.appendChild(formFields);

			if (uses) {
				const hint = document.createElement("p");
				hint.className = "hint";
				hint.textContent = hasUses
					? game.i18n.format("elkan5e.restActivations.available", {
							count: uses.value,
						})
					: game.i18n.localize("elkan5e.restActivations.unavailable");
				formGroup.appendChild(hint);
			}

			fieldset.appendChild(formGroup);
		}

		const footer = form.querySelector(".form-footer, button[type='submit']");
		if (footer) {
			form.insertBefore(fieldset, footer.closest(".form-footer") ?? footer);
		} else {
			form.appendChild(fieldset);
		}
	} catch (error) {
		console.error("Elkan 5e | Error adding rest activation checkboxes:", error);
	}
}

/* -------------------------------------------- */

/**
 * Called from dnd5e.restCompleted. Triggers any rest activities the
 * player checked in the Short Rest or Long Rest dialog.
 *
 * @param {Actor5e} actor - Actor that finished the rest.
 * @param {object} _result
 * @param {object} config - RestConfiguration; carries the rest type and the dialog's form data.
 * @returns {Promise<void>}
 */
export async function onRestActivationsCompleted(actor, _result, config) {
	const selections = config?.flags?.elkan5e?.[FLAG_NAME];
	if (!selections) return;

	const activities = getRestActivities(actor, config.type);
	for (const { activity, hasUses } of activities) {
		if (!selections[activity.id] || !hasUses) continue;

		try {
			// Skip the usage configuration dialog so uses/consumption are spent immediately.
			await activity.use({}, { configure: false });
		} catch (error) {
			console.error(`Elkan 5e | Error using rest activity ${activity.name}:`, error);
		}
	}
}
