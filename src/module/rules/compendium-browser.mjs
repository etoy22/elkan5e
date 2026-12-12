/**
 * Source slug dnd5e derives from the "Elkan 5e" source book on every Elkan document.
 */
const ELKAN_SOURCE_SLUG = "elkan-5e";

/**
 * Pre-selects the Elkan 5e source filter in the dnd5e Compendium Browser.
 *
 * dnd5e builds the source filter after results load, on first render and on every tab change
 * (tab changes also clear the other filters). After that build, the Elkan source is set to
 * "include", which fires dnd5e's own change handling, so the GM can untick it like any filter.
 * Browsers opened with a locked source filter (such as dnd5e's own pickers) are left alone.
 */
export function compendiumBrowser() {
	if (!game.settings.get("elkan5e", "compendiumElkanSource")) return;
	const CompendiumBrowser = globalThis.dnd5e?.applications?.CompendiumBrowser;
	if (!CompendiumBrowser?.prototype?._renderSourceFilters) {
		console.warn(
			"Elkan 5e | Compendium Browser source filter not found, skipping Elkan default",
		);
		return;
	}
	console.log("Elkan 5e  |  Initializing Compendium Browser Elkan source");

	const wrapper = async function (wrapped, ...args) {
		const result = await wrapped(...args);
		try {
			selectElkanSource(this);
		} catch (error) {
			console.error(
				"Elkan 5e | Error selecting the Elkan source filter:",
				error,
			);
		}
		return result;
	};

	if (game.modules.get("lib-wrapper")?.active && globalThis.libWrapper) {
		globalThis.libWrapper.register(
			"elkan5e",
			"dnd5e.applications.CompendiumBrowser.prototype._renderSourceFilters",
			wrapper,
			"WRAPPER",
		);
	} else {
		const original = CompendiumBrowser.prototype._renderSourceFilters;
		CompendiumBrowser.prototype._renderSourceFilters = function (...args) {
			return wrapper.call(this, original.bind(this), ...args);
		};
	}
}

/**
 * Sets the Elkan source filter to "include" in a rendered Compendium Browser.
 *
 * @param {object} app  The Compendium Browser application.
 */
function selectElkanSource(app) {
	if (app.options?.filters?.locked?.additional?.source !== undefined) return;
	const input = app.element?.querySelector(
		`filter-state[name="additional.source.${ELKAN_SOURCE_SLUG}"]`,
	);
	if (!input || input.disabled || input.value) return;
	// Setting the value fires a change event, which dnd5e stores as a filter and re-renders.
	input.value = 1;
}
