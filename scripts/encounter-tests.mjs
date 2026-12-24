import { test } from "node:test";
import assert from "node:assert/strict";

import {
	creatureLevelXP,
	monsterCount,
	encounterDifficultyThresholds,
	secondTurnInitiative,
} from "../src/module/rules/encounters.mjs";

test("a second turn is 10 lower, or 10 higher if that would be negative", () => {
	assert.equal(secondTurnInitiative(15, 10), 5);
	assert.equal(secondTurnInitiative(10, 10), 0);
	assert.equal(secondTurnInitiative(9, 10), 19);
	assert.equal(secondTurnInitiative(-2, 10), 8);
	assert.equal(secondTurnInitiative(12, 5), 7);
});

test("creature level XP follows the Elkan table", () => {
	assert.equal(creatureLevelXP(null), null);
	assert.equal(creatureLevelXP(0), 10);
	assert.equal(creatureLevelXP(1), 50);
	assert.equal(creatureLevelXP(5), 500);
	assert.equal(creatureLevelXP(20), 5700);
	assert.equal(creatureLevelXP(30), 30000);
	assert.equal(creatureLevelXP(34), 30000);
	assert.equal(creatureLevelXP(0.125), 50);
	assert.equal(creatureLevelXP(0.5), 50);
});

test("elite and legendary creatures count as multiple monsters", () => {
	const actor = (...ids) => ({ items: ids.map((identifier) => ({ system: { identifier } })) });
	assert.equal(monsterCount(actor()), 1);
	assert.equal(monsterCount(actor("bite", "elite")), 2);
	assert.equal(monsterCount(actor("legendary")), 5);
});

test("one same-level monster per character is a moderate encounter", () => {
	const table = encounterDifficultyThresholds();
	assert.equal(table.length, 21);
	assert.deepEqual(table[0], [0, 0, 0]);
	assert.deepEqual(table[1], [10, 50, 100]);
	assert.deepEqual(table[5], [250, 500, 600]);
	assert.deepEqual(table[20], [4900, 5700, 7200]);
});
