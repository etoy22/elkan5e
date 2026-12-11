/**
 * Elkan 5e classes grant an Ability Score Improvement and a separate feat at the same level,
 * so their ASI can't be swapped for a feat (which would give two feats).
 * Wraps dnd5e's `allowFeat` getter on the ASI advancement: Elkan classes never allow the swap,
 * every other class keeps dnd5e's behavior.
 */
export function asiWithoutFeat() {
	const AsiAdvancement = CONFIG.DND5E.advancementTypes.AbilityScoreImprovement?.documentClass;
	const allowFeat =
		AsiAdvancement && Object.getOwnPropertyDescriptor(AsiAdvancement.prototype, "allowFeat");
	if (!allowFeat?.get) {
		console.warn(
			"Elkan 5e | dnd5e's ASI advancement has no allowFeat getter; Elkan classes may offer a feat in place of their ASI.",
		);
		return;
	}

	Object.defineProperty(AsiAdvancement.prototype, "allowFeat", {
		configurable: true,
		get() {
			const isElkanClass =
				this.item.type === "class" && this.item.system.source?.book === "Elkan 5e";
			return isElkanClass ? false : allowFeat.get.call(this);
		},
	});
}
