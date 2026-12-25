import {
	deathHazeEnterRage,
	rage,
	relentlessRage,
	wildBlood,
	onBloodragerRenderAdvancementManager,
	preBloodragerCreateItem,
	onBloodragerCreateItem,
	updateBloodragerOnLevelup,
	handleBloodragerDelete,
} from "./module/classes/barbarian.mjs";
import { swarmDamage } from "./module/creatures/swarm.mjs";
import { undeadFortitude } from "./module/creatures/undead.mjs";
import {
	healingOverflow,
	infusedHealer,
	shadowRefuge,
	holyStrike,
} from "./module/classes/cleric.mjs";
import { archDruid, lurkingFogDarkness, shiftingSandsTurnEnd } from "./module/classes/druid.mjs";
import { improvedCriticalDamage, secondWind } from "./module/classes/fighter.mjs";
import {
	elementalAttunement,
	onCombatTurnChange,
	stillnessOfMind,
	stillnessOfMindTurnStart,
} from "./module/classes/monk.mjs";
import {
	cleansingTouch,
	strickeningGaze,
	strickeningGazePrompt,
} from "./module/classes/paladin.mjs";
import {
	assassinsReflexesEnd,
	assassinsReflexesStart,
	finishingBlow,
	slicingBlow,
	sneakAttack,
} from "./module/classes/rogue.mjs";
import {
	carefulSpell,
	delayedDuration,
	delayedItem,
	delayedSurgeUse,
	elementalInfusion,
	markSavantFeatureUsed,
	savantSpellReminder,
	wildSurge,
} from "./module/classes/sorcerer.mjs";
import {
	initWarlockSpellSlot,
	migrateWarlockSpellMethod,
	powerOfLoveAndFearApply,
	powerOfLoveAndFearPrompt,
	repellingBlast,
} from "./module/classes/warlock.mjs";
import {
	markForDeath,
	markOfAffliction,
	markOfThorns,
	moveMarkForDeath,
	preciseHunterAdvantage,
	predatorsInstinct,
} from "./module/classes/ranger.mjs";
import {
	lifeDrainGraveguard,
	necromanticSurge,
	overchannelOnDamageRoll,
	overchannelOnLongRest,
	soulConduit,
	spectralEmpowerment,
} from "./module/classes/wizard.mjs";
import {
	relentlessEndurance,
	undeadNature,
	marksmanCover,
	marksmanLongRange,
} from "./module/feats.mjs";
import { sailorVigilance } from "./module/origin/background.mjs";
import { armor } from "./module/rules/armor.mjs";
import { speed } from "./module/rules/speed.mjs";
import {
	capSuffocationExhaustion,
	conditions,
	conditionsReady,
	handleHazardExhaustion,
} from "./module/rules/condition/setup.mjs";
import { applyConditionDamage } from "./module/rules/condition/damage.mjs";
import {
	darknessAttackDisadvantage,
	refreshSeeThroughDarkness,
	registerSeeThroughDarkness,
} from "./module/rules/condition/vision.mjs";
import {
	applyGrappleToActor,
	grapple,
	handleDeadGrapplePrompt,
	handleGrapplerMove,
	handlePushedEffect,
} from "./module/rules/condition/grapple.mjs";
import {
	handleBurningCreate,
	handleBurningDelete,
	quenchBurning,
} from "./module/rules/condition/burning.mjs";
import { push } from "./module/rules/condition/push.mjs";
import {
	clearEnvironmentRegion,
	registerEnvironmentRegions,
} from "./module/rules/environment-regions.mjs";
import {
	applyActorModifyItemRiders,
	applyModifyItemRiders,
	backfillModifyItemRiders,
	removeModifyItemRiders,
} from "./module/shared/modify-item-riders.mjs";
import { wildSurgeEffectEnded } from "./module/shared/wild-surge.mjs";
import { formatting } from "./module/rules/format.mjs";
import { asiWithoutFeat } from "./module/rules/ability-score-improvement.mjs";
import { language } from "./module/rules/language.mjs";
import {
	registerMidiFallback,
	registerMidiFallbackDamageHook,
} from "./module/rules/midi-fallback.mjs";
import { refs } from "./module/rules/references.mjs";
import { scroll } from "./module/rules/scroll.mjs";
import { compendiumBrowser } from "./module/rules/compendium-browser.mjs";
// Creature Level automation (encounters) is disabled for now.
import { /* encounters, */ removeSecondTurn, syncSecondTurn } from "./module/rules/encounters.mjs";
import { migrateCreatureFlags } from "./module/settings/creature-flags-migration.mjs";
import { skills } from "./module/rules/skills.mjs";
import { tools, updateToolTypes } from "./module/rules/tools.mjs";
import { weapons } from "./module/rules/weapon.mjs";
import {
	onPreRestCompleted,
	onRestCompleted,
	onPreUpdateActorDeathSaves,
} from "./module/rules/death-saves.mjs";
import {
	onRenderRestDialog,
	onRestActivationsCompleted,
} from "./module/rules/rest-activations.mjs";
import { startDialog } from "./module/settings/dialog.mjs";
import { gameSettingRegister, gameSettingsMigrate } from "./module/settings/game-settings.mjs";
import {
	enforceExcludedTargets,
	deleteRegionLights,
	handleDeleteMeasuredTemplate,
	handleUpdateMeasuredTemplate,
	registerDaeSpecials,
	registerElkan5eSocket,
	syncRegionLightExtras,
} from "./module/shared/helpers.mjs";
import * as Cantrip from "./module/spells/cantrip.mjs";
import * as Level1 from "./module/spells/level-1.mjs";
import * as Level2 from "./module/spells/level-2.mjs";
import * as Level3 from "./module/spells/level-3.mjs";
import * as Level4 from "./module/spells/level-4.mjs";
import * as Level5 from "./module/spells/level-5.mjs";
import * as Level6 from "./module/spells/level-6.mjs";
import * as Level7 from "./module/spells/level-7.mjs";
import * as Level8 from "./module/spells/level-8.mjs";
import * as Level9 from "./module/spells/level-9.mjs";

const Spells = {
	...Cantrip,
	...Level1,
	...Level2,
	...Level3,
	...Level4,
	...Level5,
	...Level6,
	...Level7,
	...Level8,
	...Level9,
};

/**
 * Registers Hooks.
 *
 */
function registerHooks() {
	// Must come before the other preRollDamage handlers below.
	registerMidiFallbackDamageHook();

	Hooks.once("socketlib.ready", () => {
		try {
			registerElkan5eSocket({ applyGrapple: applyGrappleToActor });
		} catch (error) {
			console.error("Elkan 5e | Error registering socketlib socket:", error);
		}
	});

	Hooks.once("init", async () => {
		try {
			console.log("Elkan 5e | Initializing Elkan 5e");
			await gameSettingRegister();
			initWarlockSpellSlot();
			registerSeeThroughDarkness();

			conditions();
			registerEnvironmentRegions();
			tools();
			weapons();
			armor();
			language();
			formatting();
			asiWithoutFeat();
			scroll();
			compendiumBrowser();
			// encounters(); // Creature Level automation disabled for now.
			skills();
			refs();
			speed();
			registerMidiFallback();

			Hooks.on("renderAdvancementManager", async (app, ..._rest) => {
				try {
					await onBloodragerRenderAdvancementManager(app);
				} catch (error) {
					console.error(
						"Elkan 5e | Error in renderAdvancementManager Bloodrager hook:",
						error,
					);
				}
			});

			Hooks.on("preCreateItem", (item, data, options, userId) => {
				try {
					return preBloodragerCreateItem(item, data, options, userId);
				} catch (error) {
					console.error("Elkan 5e | Error in preCreateItem Bloodrager hook:", error);
				}
			});

			Hooks.on("createItem", async (item, options, userId) => {
				try {
					await onBloodragerCreateItem(item, options, userId);
				} catch (error) {
					console.error("Elkan 5e | Error in createItem Bloodrager hook:", error);
				}
			});

			// Registers custom DAE effect fields for push resistance.
			Hooks.on("dae.modifySpecials", registerDaeSpecials);

			// Lets players opt in to using rest-triggered features from the Short Rest and Long Rest dialogs.
			for (const hook of ["renderShortRestDialog", "renderLongRestDialog"]) {
				Hooks.on(hook, (app, html) => {
					try {
						onRenderRestDialog(app, html);
					} catch (error) {
						console.error(`Elkan 5e | Error in ${hook} hook:`, error);
					}
				});
			}
		} catch (error) {
			console.error("Elkan 5e  |  Initialization Error:", error);
		}
	});

	Hooks.once("ready", () => {
		void (async () => {
			try {
				await gameSettingsMigrate();
				conditionsReady();
				updateToolTypes();
				// Not awaited: the welcome dialog resolves only when the user closes it, and the
				// remaining startup work shouldn't wait on that.
				startDialog().catch((error) =>
					console.error("Elkan 5e | Welcome dialog error:", error),
				);
				await backfillModifyItemRiders();
				await migrateWarlockSpellMethod();
				await migrateCreatureFlags();

				// Registers custom DAE auto-fields so they appear in the DAE field picker.
				globalThis.DAE?.addAutoFields?.([
					"flags.dnd5e.secondTurn",
					"flags.elkan5e.marksman",
					"flags.elkan5e.pushResist",
					"flags.elkan5e.swarm",
					"flags.elkan5e.undeadFortitude",
					"flags.elkan5e.undeadFortitudeDCModifier",
				]);
			} catch (error) {
				console.error("Elkan 5e | Ready Hook Error:", error);
			}
		})();
	});

	Hooks.on("dnd5e.preRollHitDie", (config) => {
		try {
			undeadNature(config);
		} catch (error) {
			console.error("Elkan 5e | Error in preRollHitDie hook:", error);
		}
	});

	Hooks.on("dnd5e.postUseActivity", (activity, usageConfig) => {
		try {
			wildSurge(activity, usageConfig);
		} catch (error) {
			console.error("Elkan 5e | Error in postUseActivity hook:", error);
		}
		try {
			delayedSurgeUse(activity);
		} catch (error) {
			console.error("Elkan 5e | Error in Delayed Wild Surge postUseActivity hook:", error);
		}
		try {
			wildBlood(activity, usageConfig);
		} catch (error) {
			console.error("Elkan 5e | Error in Wild Blood postUseActivity hook:", error);
		}
		try {
			soulConduit(activity, usageConfig);
		} catch (error) {
			console.error("Elkan 5e | Error in Soul Conduit postUseActivity hook:", error);
		}
		try {
			shadowRefuge(activity, usageConfig);
		} catch (error) {
			console.error("Elkan 5e | Error in Shadow Refuge postUseActivity hook:", error);
		}
		cleansingTouch(activity, usageConfig).catch((error) => {
			console.error("Elkan 5e | Error in Cleansing Touch postUseActivity hook:", error);
		});
		strickeningGaze(activity, usageConfig).catch((error) => {
			console.error("Elkan 5e | Error in Strickening Gaze postUseActivity hook:", error);
		});
		stillnessOfMind(activity).catch((error) => {
			console.error("Elkan 5e | Error in Stillness of Mind postUseActivity hook:", error);
		});
		moveMarkForDeath(activity).catch((error) => {
			console.error("Elkan 5e | Error in Mark for Death postUseActivity hook:", error);
		});
		markSavantFeatureUsed(activity).catch((error) => {
			console.error("Elkan 5e | Error in savant feature postUseActivity hook:", error);
		});
		Level1.shadowStrikeReturn(activity).catch((error) => {
			console.error("Elkan 5e | Error in Shadow Strike postUseActivity hook:", error);
		});
		Level1.shadowStrikeAdvantage(activity).catch((error) => {
			console.error("Elkan 5e | Error in Shadow Strike advantage hook:", error);
		});
	});

	Hooks.on("dnd5e.preTeleport", (activity, config) => {
		try {
			return Level1.shadowStrikePreReturn(activity, config);
		} catch (error) {
			console.error("Elkan 5e | Error in Shadow Strike preTeleport hook:", error);
		}
	});

	Hooks.on("dnd5e.teleport", (activity, plans) => {
		try {
			Level1.shadowStrikeRecordOrigin(activity, plans);
		} catch (error) {
			console.error("Elkan 5e | Error in Shadow Strike teleport hook:", error);
		}
	});

	Hooks.on("midi-qol.targetingComplete", async (workflow) => {
		try {
			await carefulSpell(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Careful Spell targetingComplete hook:", error);
		}

		try {
			await powerOfLoveAndFearPrompt(workflow);
		} catch (error) {
			console.error(
				"Elkan 5e | Error in Power of Love and Fear targetingComplete hook:",
				error,
			);
		}

		try {
			await necromanticSurge(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Necromantic Surge targetingComplete hook:", error);
		}

		try {
			await Level4.blight(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Blight targetingComplete hook:", error);
		}
	});

	Hooks.on("midi-qol.preTargetDamageApplication", (token, { workflow, damageItem } = {}) => {
		try {
			applyConditionDamage(workflow, damageItem, token?.actor);
		} catch (error) {
			console.error("Elkan 5e | Error applying weakened/siphoned damage:", error);
		}
	});

	Hooks.on("midi-qol.preTargetSave", (target, workflow, saveDetails) => {
		try {
			Level2.shatter(target, workflow, saveDetails);
		} catch (error) {
			console.error("Elkan 5e | Error in Shatter preTargetSave hook:", error);
		}
		try {
			Level3.spectralLance(target, workflow, saveDetails);
		} catch (error) {
			console.error("Elkan 5e | Error in Spectral Lance preTargetSave hook:", error);
		}
		try {
			Level6.sunbeam(target, workflow, saveDetails);
			Level6.disintegrate(target, workflow, saveDetails);
		} catch (error) {
			console.error("Elkan 5e | Error in level 6 spell preTargetSave hook:", error);
		}
		try {
			Level4.blightPlantDisadvantage(target, workflow, saveDetails);
		} catch (error) {
			console.error("Elkan 5e | Error in Blight preTargetSave hook:", error);
		}
		try {
			Level1.ensnaringVineSize(target, workflow, saveDetails);
		} catch (error) {
			console.error("Elkan 5e | Error in Ensnaring Vine preTargetSave hook:", error);
		}
	});

	Hooks.on("createChatMessage", async (message, options, userId) => {
		try {
			await sailorVigilance(message, userId);
		} catch (error) {
			console.error("Elkan 5e | Error in Sailor's Vigilance createChatMessage hook:", error);
		}
	});

	Hooks.on("dnd5e.preRollDamage", (rollConfig) => {
		try {
			improvedCriticalDamage(rollConfig);
		} catch (error) {
			console.error("Elkan 5e | Error in Improved Critical preRollDamage hook:", error);
		}
	});

	Hooks.on("dnd5e.preRollDamage", async (rollConfig) => {
		try {
			await overchannelOnDamageRoll(rollConfig);
		} catch (error) {
			console.error("Elkan 5e | Error in Overchannel preRollDamage hook:", error);
		}
	});

	Hooks.on("midi-qol.preAttackRoll", async (workflow) => {
		try {
			await Spells.sanctuary(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Sanctuary hook:", error);
		}
		try {
			marksmanLongRange(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Marksman long range hook:", error);
		}
	});

	Hooks.on("dnd5e.preRollAttack", (config) => {
		try {
			marksmanCover(config);
		} catch (error) {
			console.error("Elkan 5e | Error in Marksman cover hook:", error);
		}
	});

	Hooks.on("midi-qol.preDamageRoll", async (workflow, activity, config, dialog) => {
		try {
			await Spells.prismaticBolt(workflow, activity, config, dialog);
		} catch (error) {
			console.error("Elkan 5e | Error in Prismatic Bolt hook:", error);
		}

		try {
			await elementalInfusion(workflow, activity, config, dialog);
		} catch (error) {
			console.error("Elkan 5e | Error in Elemental Infusion hook:", error);
		}
	});

	// Fires after midi-qol's own checkAttackAdvantage() resets and recomputes
	// the attack roll modifier tracker, so our disadvantage isn't wiped out.
	Hooks.on("midi-qol.preAttackRollConfig", async (workflow) => {
		try {
			await darknessAttackDisadvantage(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in darknessAttackDisadvantage hook:", error);
		}

		try {
			await preciseHunterAdvantage(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in preciseHunterAdvantage hook:", error);
		}
	});

	Hooks.on("midi-qol.AttackRollComplete", async (workflow) => {
		try {
			await Spells.mirrorImage(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Mirror Image hook:", error);
		}
	});

	Hooks.on("midi-qol.RollComplete", async (workflow) => {
		try {
			// Infused Healer's own item macro only runs when the feature itself is used.
			if (workflow?.actor?.items.some((i) => i.system?.identifier === "infused-healer")) {
				await infusedHealer(workflow);
			}
		} catch (error) {
			console.error("Elkan 5e | Error in Infused Healer hook:", error);
		}

		try {
			await markOfAffliction(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Mark of Affliction hook:", error);
		}

		try {
			await markOfThorns(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Mark of Thorns hook:", error);
		}
		try {
			await Spells.fireShield(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Fire Shield hook:", error);
		}

		try {
			await Level4.blightMaximizePlantDamage(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Blight RollComplete hook:", error);
		}

		try {
			await Level1.gentleCurrent(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Gentle Current RollComplete hook:", error);
		}

		try {
			await Level7.painReflection(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Pain Reflection RollComplete hook:", error);
		}

		try {
			await finishingBlow(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Finishing Blow RollComplete hook:", error);
		}

		try {
			savantSpellReminder(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in savant spell reminder RollComplete hook:", error);
		}

		try {
			await powerOfLoveAndFearApply(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Power of Love and Fear RollComplete hook:", error);
		}

		try {
			await strickeningGazePrompt(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in Strickening Gaze RollComplete hook:", error);
		}
	});

	Hooks.on("dnd5e.preRollInitiative", (actor) => {
		try {
			archDruid(actor);
		} catch (error) {
			console.error("Elkan 5e | Error in preRollInitiative hook:", error);
		}
	});

	Hooks.on("deleteActiveEffect", async (effect, options, userId) => {
		try {
			if (userId === game.user.id) await removeModifyItemRiders(effect);
		} catch (error) {
			console.error("Elkan 5e | Error removing Modify Item rider activities:", error);
		}

		try {
			await delayedDuration(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteActiveEffect hook:", error);
		}

		try {
			await wildSurgeEffectEnded(effect, userId);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteActiveEffect Wild Surge hook:", error);
		}

		try {
			await handleHazardExhaustion(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteActiveEffect hazard exhaustion hook:", error);
		}

		try {
			await handleBurningDelete(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteActiveEffect burning hook:", error);
		}

		try {
			await Promise.resolve(Spells.goodberryDeleteActive(effect));
		} catch (error) {
			console.error("Elkan 5e | Error cleaning goodberry effect:", error);
		}

		try {
			refreshSeeThroughDarkness(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteActiveEffect vision hook:", error);
		}
	});

	Hooks.on("deleteItem", async (item, options, userId) => {
		try {
			await delayedItem(item);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteItem hook:", error);
		}

		try {
			await Promise.resolve(Spells.goodberryDeleteItem(item));
		} catch (error) {
			console.error("Elkan 5e | Error cleaning goodberry item:", error);
		}

		try {
			await handleBloodragerDelete(item, options, userId);
		} catch (error) {
			console.error("Elkan 5e | Error in Bloodrager delete cleanup hook:", error);
		}
	});

	Hooks.on("midi-qol.preSavesComplete", (workflow) => {
		try {
			enforceExcludedTargets(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in excluded targets preSavesComplete hook:", error);
		}
	});

	Hooks.on("midi-qol.preWaitForSaves", (workflow) => {
		try {
			enforceExcludedTargets(workflow);
		} catch (error) {
			console.error("Elkan 5e | Error in excluded targets preWaitForSaves hook:", error);
		}
	});

	Hooks.on("dnd5e.advancementManagerComplete", async (manager) => {
		try {
			await applyActorModifyItemRiders(manager?.actor);
		} catch (error) {
			console.error("Elkan 5e | Error adding Modify Item rider activities:", error);
		}
	});

	Hooks.on("createActiveEffect", async (effect, options, userId) => {
		try {
			await deathHazeEnterRage(effect, userId);
		} catch (error) {
			console.error("Elkan 5e | Error in Death Haze hook:", error);
		}

		try {
			if (userId === game.user.id) await applyModifyItemRiders(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in Modify Item rider hook:", error);
		}

		try {
			await handlePushedEffect(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in createActiveEffect pushed hook:", error);
		}

		try {
			await handleHazardExhaustion(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in createActiveEffect hazard exhaustion hook:", error);
		}

		try {
			await handleBurningCreate(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in createActiveEffect burning hook:", error);
		}

		try {
			await Spells.spiritLinkPair(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in Spirit Link pairing hook:", error);
		}

		try {
			refreshSeeThroughDarkness(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in createActiveEffect vision hook:", error);
		}
	});

	Hooks.on("updateActiveEffect", async (effect, changes) => {
		try {
			await handlePushedEffect(effect, changes);
		} catch (error) {
			console.error("Elkan 5e | Error in updateActiveEffect pushed hook:", error);
		}

		try {
			await handleHazardExhaustion(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in updateActiveEffect hazard exhaustion hook:", error);
		}

		try {
			refreshSeeThroughDarkness(effect);
		} catch (error) {
			console.error("Elkan 5e | Error in updateActiveEffect vision hook:", error);
		}
	});

	// Halves single-target damage and doubles area damage against swarms.
	Hooks.on("dnd5e.calculateDamage", (actor, damages, options) => {
		try {
			swarmDamage(actor, damages, options);
		} catch (error) {
			console.error("Elkan 5e | Error in swarmDamage hook:", error);
		}
	});

	// Both handlers are async, so their results can't cancel the damage here; they run
	// independently and restore HP themselves after the save resolves.
	Hooks.on("dnd5e.preApplyDamage", (actor, amount, updates, options) => {
		undeadFortitude(actor, amount, updates, options).catch((error) => {
			console.error("Elkan 5e | Error in undeadFortitude hook:", error);
		});

		relentlessRage(actor, amount, updates, options).catch((error) => {
			console.error("Elkan 5e | Error in relentlessRage hook:", error);
		});
	});

	Hooks.on("dnd5e.damageActor", async (actor, changes, update, userId) => {
		try {
			await relentlessEndurance(actor, changes, update, userId);
		} catch (error) {
			console.error("Elkan 5e | Error in relentlessEndurance hook:", error);
		}

		try {
			await Level4.deathWard(actor, changes, update, userId);
		} catch (error) {
			console.error("Elkan 5e | Error in deathWard hook:", error);
		}

		try {
			await Level7.curseOfDoom(actor);
		} catch (error) {
			console.error("Elkan 5e | Error in Curse of Doom damageActor hook:", error);
		}
	});

	Hooks.on("preUpdateActor", async (actor, changes, options) => {
		try {
			onPreUpdateActorDeathSaves(actor, changes, options);
		} catch (error) {
			console.error("Elkan 5e | Error in preUpdateActor death save hook:", error);
		}

		try {
			await Spells.spiritLinkUpdate(actor, changes, options);
		} catch (error) {
			console.error("Elkan 5e | Error in Spirit Link update hook:", error);
		}
	});

	Hooks.on("dnd5e.preRestCompleted", (actor, result) => {
		try {
			onPreRestCompleted(actor, result);
		} catch (error) {
			console.error("Elkan 5e | Error in preRestCompleted death save hook:", error);
		}
	});

	Hooks.on("dnd5e.restCompleted", async (actor, result, config) => {
		try {
			await onRestCompleted(actor, result);
		} catch (error) {
			console.error("Elkan 5e | Error in restCompleted death save hook:", error);
		}

		try {
			await onRestActivationsCompleted(actor, result, config);
		} catch (error) {
			console.error("Elkan 5e | Error in restCompleted rest activation hook:", error);
		}

		try {
			await overchannelOnLongRest(actor, result);
		} catch (error) {
			console.error("Elkan 5e | Error in Overchannel long rest reset hook:", error);
		}
	});

	Hooks.on("updateActor", async (actor, changes) => {
		try {
			await handleDeadGrapplePrompt(actor);
		} catch (error) {
			console.error("Elkan 5e | Error in dead grapple prompt hook:", error);
		}

		try {
			await updateBloodragerOnLevelup(actor, changes);
		} catch (error) {
			console.error("Elkan 5e | Error in Bloodrager level-up spell pool hook:", error);
		}

		try {
			await capSuffocationExhaustion(actor, changes);
		} catch (error) {
			console.error("Elkan 5e | Error in suffocation exhaustion hook:", error);
		}
	});

	Hooks.on("updateToken", async (tokenDoc, changes) => {
		try {
			await handleGrapplerMove(tokenDoc, changes);
		} catch (error) {
			console.error("Elkan 5e | Error in updateToken grapple hook:", error);
		}
	});

	Hooks.on("combatStart", (combat) => {
		assassinsReflexesStart(combat).catch((error) => {
			console.error("Elkan 5e | Error in Assassin's Reflexes combatStart hook:", error);
		});
	});

	Hooks.on("updateCombat", (combat, changes) => {
		assassinsReflexesEnd(combat, changes).catch((error) => {
			console.error("Elkan 5e | Error in Assassin's Reflexes updateCombat hook:", error);
		});
	});

	Hooks.on("createCombatant", (combatant) => {
		syncSecondTurn(combatant).catch((error) => {
			console.error("Elkan 5e | Error in Second Turn createCombatant hook:", error);
		});
	});

	Hooks.on("updateCombatant", (combatant, changes) => {
		syncSecondTurn(combatant, changes).catch((error) => {
			console.error("Elkan 5e | Error in Second Turn updateCombatant hook:", error);
		});
	});

	Hooks.on("deleteCombatant", (combatant) => {
		removeSecondTurn(combatant).catch((error) => {
			console.error("Elkan 5e | Error in Second Turn deleteCombatant hook:", error);
		});
	});

	Hooks.on("combatTurnChange", (combat, prior) => {
		try {
			onCombatTurnChange(combat, prior);
		} catch (error) {
			console.error("Elkan 5e | Error in combatTurnChange hook:", error);
		}

		stillnessOfMindTurnStart(combat).catch((error) => {
			console.error("Elkan 5e | Error in Stillness of Mind combatTurnChange hook:", error);
		});

		Level1.sanctuarySuccessCache.clear();

		Level3.blinkReturnTurnStart(combat).catch((error) => {
			console.error("Elkan 5e | Error in Blink combatTurnChange hook:", error);
		});

		shiftingSandsTurnEnd(combat, prior).catch((error) => {
			console.error("Elkan 5e | Error in Shifting Sands combatTurnChange hook:", error);
		});
	});

	Hooks.on("updateMeasuredTemplate", async (template) => {
		try {
			await handleUpdateMeasuredTemplate(template);
		} catch (error) {
			console.error("Elkan 5e | Error in updateMeasuredTemplate hook:", error);
		}
	});

	Hooks.on("deleteMeasuredTemplate", async (template) => {
		try {
			await handleDeleteMeasuredTemplate(template);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteMeasuredTemplate hook:", error);
		}
	});

	Hooks.on("deleteRegion", async (region) => {
		try {
			await deleteRegionLights(region);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteRegion light cleanup hook:", error);
		}
		try {
			await clearEnvironmentRegion(region);
		} catch (error) {
			console.error("Elkan 5e | Error in deleteRegion environment cleanup hook:", error);
		}
	});

	Hooks.on("createRegionBehavior", async (behavior) => {
		try {
			await syncRegionLightExtras(behavior);
		} catch (error) {
			console.error("Elkan 5e | Error in createRegionBehavior light sync hook:", error);
		}
	});

	Hooks.on("updateRegionBehavior", async (behavior) => {
		try {
			await syncRegionLightExtras(behavior);
		} catch (error) {
			console.error("Elkan 5e | Error in updateRegionBehavior light sync hook:", error);
		}
	});

	globalThis.elkan5e = {
		macros: {
			spells: Spells,
			features: {
				grapple,
				push,
				rage,
				lurkingFogDarkness,
				necromanticSurge,
				infusedHealer,
				healingOverflow,
				secondWind,
				slicingBlow,
				elementalAttunement,
				markForDeath,
				markOfAffliction,
				markOfThorns,
				predatorsInstinct,
				repellingBlast,
				sneakAttack,
				quenchBurning,
			},
			feats: {
				holyStrike,
			},
			monsterFeatures: {
				lifeDrain: lifeDrainGraveguard,
				lifeDrainGraveguard,
				spectralEmpowerment,
			},
		},
	};
}

registerHooks();
