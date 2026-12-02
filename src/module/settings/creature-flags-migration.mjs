const MODULE_ID = "elkan5e";
const DialogV2 = foundry.applications.api.DialogV2;

/**
 * Creature features whose compendium effect sets a flag the module's automation reads. Copies
 * made before the flag was added don't have it.
 */
const FLAG_FEATURES = [
	{
		identifier: "legendary",
		key: "flags.dnd5e.secondTurn",
		uuid: "Compendium.elkan5e.elkan5e-creature-features.Item.AAm5cgnc9p3RCzne",
		label: "elkan5e.creatureFlagsMigration.secondTurn",
	},
	{
		identifier: "undead-fortitude",
		key: "flags.elkan5e.undeadFortitude",
		uuid: "Compendium.elkan5e.elkan5e-creature-features.Item.DygqTzxXM2TguVHq",
		label: "elkan5e.creatureFlagsMigration.undeadFortitude",
	},
];

/**
 * Whether an item already has an effect that sets the given key.
 *
 * @param {Item5e} item - Item to check.
 * @param {string} key - Effect change key.
 * @returns {boolean}
 */
function hasChange(item, key) {
	return item.effects.some((effect) =>
		(effect._source.system?.changes ?? []).some((change) => change.key === key),
	);
}

/**
 * Items in the world (sidebar items, actors, and unlinked tokens) that have the feature but are
 * missing its flag.
 *
 * @param {object} feature - Entry of FLAG_FEATURES.
 * @returns {Item5e[]}
 */
function findOutdated(feature) {
	const actors = [
		...game.actors,
		...[...game.scenes].flatMap((s) =>
			s.tokens.filter((t) => !t.actorLink && t.actor).map((t) => t.actor),
		),
	];
	return [...game.items, ...actors.flatMap((actor) => [...actor.items])].filter(
		(item) => item.system?.identifier === feature.identifier && !hasChange(item, feature.key),
	);
}

/**
 * Adds the feature's flag to an item: appended to the item's effect of the same name, or the
 * compendium effect is copied onto the item if it has none.
 *
 * @param {Item5e} item - Item to update.
 * @param {ActiveEffect5e} source - Effect on the compendium feature that sets the flag.
 * @param {string} key - Effect change key.
 * @returns {Promise<void>}
 */
async function addFlag(item, source, key) {
	const change = source._source.system.changes.find((c) => c.key === key);
	const effect = item.effects.find((e) => e.name === source.name && e.transfer);
	if (effect) {
		const changes = [...(effect._source.system?.changes ?? []), change];
		await effect.update({ "system.changes": changes });
		return;
	}
	const data = source.toObject();
	delete data._id;
	data.origin = item.uuid;
	await item.createEmbeddedDocuments("ActiveEffect", [data]);
}

/**
 * One-time migration for creatures made before the Legendary and Undead Fortitude features set
 * their flags. Asks the GM which features to update, then adds the flag to every outdated copy.
 * Skipping also counts as done; closing the dialog asks again next time. Runs on the active GM.
 *
 * @returns {Promise<void>}
 */
export async function migrateCreatureFlags() {
	if (!game.user?.isGM || game.users.activeGM?.id !== game.user.id) return;
	if (game.settings.get(MODULE_ID, "creatureFlagsMigration")) return;

	const found = FLAG_FEATURES.map((feature) => ({
		feature,
		items: findOutdated(feature),
	})).filter((f) => f.items.length);
	if (!found.length) {
		await game.settings.set(MODULE_ID, "creatureFlagsMigration", true);
		return;
	}

	const options = found
		.map(
			({ feature, items }) => `
			<label class="checkbox">
				<input type="checkbox" name="${feature.identifier}" checked>
				${game.i18n.format(feature.label, { count: items.length })}
			</label>`,
		)
		.join("");
	const choice = await DialogV2.wait({
		window: { title: game.i18n.localize("elkan5e.creatureFlagsMigration.title") },
		content: `<p>${game.i18n.localize("elkan5e.creatureFlagsMigration.content")}</p>${options}`,
		buttons: [
			{
				action: "apply",
				label: game.i18n.localize("elkan5e.creatureFlagsMigration.apply"),
				default: true,
				callback: (_event, button) =>
					found
						.filter(({ feature }) => button.form.elements[feature.identifier]?.checked)
						.map(({ feature }) => feature.identifier),
			},
			{ action: "skip", label: game.i18n.localize("elkan5e.creatureFlagsMigration.skip") },
		],
		rejectClose: false,
	});
	if (choice === null || choice === undefined) return;

	if (Array.isArray(choice)) {
		for (const { feature, items } of found) {
			if (!choice.includes(feature.identifier)) continue;
			const source = (await fromUuid(feature.uuid))?.effects.find((e) =>
				(e._source.system?.changes ?? []).some((c) => c.key === feature.key),
			);
			if (!source) {
				console.warn(`Elkan 5e | No compendium effect found for ${feature.key}`);
				continue;
			}
			for (const item of items) {
				try {
					await addFlag(item, source, feature.key);
				} catch (error) {
					console.warn("Elkan 5e | Could not add", feature.key, "to", item.uuid, error);
				}
			}
			console.log(`Elkan 5e | Added ${feature.key} to ${items.length} item(s)`);
		}
	}
	await game.settings.set(MODULE_ID, "creatureFlagsMigration", true);
}
