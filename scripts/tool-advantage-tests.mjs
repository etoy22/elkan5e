import { test } from "node:test";
import assert from "node:assert/strict";

const { registerToolAdvantage } = await import("../src/module/rules/tools.mjs");

const prof = (multiplier) => ({
	multiplier,
	hasProficiency: multiplier > 0,
	flat: Math.floor(3 * multiplier),
	term: String(Math.floor(3 * multiplier)),
});

test("tool proficiency gives advantage instead of the proficiency bonus", (t) => {
	const previous = {
		Hooks: globalThis.Hooks,
		CONFIG: globalThis.CONFIG,
		dnd5e: globalThis.dnd5e,
	};
	const isNumeric = Number.isNumeric;
	t.after(() => {
		Object.assign(globalThis, previous);
		Number.isNumeric = isNumeric;
	});
	Number.isNumeric = (n) => !Number.isNaN(Number(n));

	class Model {
		prepareTools() {
			for (const tool of Object.values(this.tools)) tool.total = 2 + tool.prof.flat;
		}
	}
	const modes = {};
	let build;
	globalThis.CONFIG = { Actor: { dataModels: { character: Model } } };
	globalThis.Hooks = {
		on(event, handler) {
			if (event === "dnd5e.postBuildToolRollConfig") build = handler;
		},
	};
	globalThis.dnd5e = {
		dataModels: {
			fields: {
				AdvantageModeField: {
					setMode: (_model, path, value) => {
						modes[path] = value;
					},
				},
			},
		},
	};
	registerToolAdvantage();

	const system = new Model();
	system.tools = {
		thief: { prof: prof(1) },
		smith: { prof: prof(0.5) },
		cook: { prof: prof(0) },
	};
	system.skills = { prf: { prof: prof(2) }, ath: { prof: prof(0) } };
	system.prepareTools();
	assert.deepEqual(modes, { "tools.thief.roll.mode": 1 });
	assert.equal(system.tools.thief.total, 2);
	assert.equal(system.tools.smith.total, 3);

	const roll = (tool, skill) => {
		const config = { parts: ["@mod", "@prof"], data: { mod: 2, prof: "3" } };
		build({ subject: { system }, tool, skill }, config, 0);
		return config;
	};
	assert.deepEqual(roll("thief").parts, ["@mod"]);
	assert.deepEqual(roll("thief", "ath").parts, ["@mod"]);
	assert.deepEqual(roll("smith").parts, ["@mod", "@prof"]);
	assert.deepEqual(roll("thief", "prf").parts, ["@mod", "@prof"]);
	assert.equal(roll("thief", "prf").data.prof, "6");
});
