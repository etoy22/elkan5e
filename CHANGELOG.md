# Changelog

# v14.6.3

## Bug Fixes

- These potions now last as long as they say:
    - 1 minute: Potion of Freedom of Movement, Potion of Invulnerability, and Potion of Protection.
    - 10 minutes: Potion of Bless and Potion of Growth.
    - 1 hour: Philter of Love, and Potions of Bear's Endurance, Bull's Strength, Cat's Grace, Eagle's Splendor, Fox's Cunning, Heroism, Owl's Wisdom, Protection from Poison, Tongues, Toxic Strength, and Water Walk.
    - 8 hours: Oil of Slipperiness, and Potions of Barkskin, Death Ward, Mage Armor, and Nondetection.
    - 24 hours: Potion of Mind Blank.
- Potion of Diminution and Potion of Shrinking last 2.5 hours, the average of their 1d4 hours, instead of 1.
- Potion of Protection from Poison casts _[Protection from Poison](https://elkan5e.com/spells/protection-from-poison/)_ instead of _[Barkskin](https://elkan5e.com/spells/barkskin/)_.
- The effects of _[Barkskin](https://elkan5e.com/spells/barkskin/)_ and _[Protection from Evil and Good](https://elkan5e.com/spells/protection-from-evil-and-good/)_ last 8 hours and 10 minutes, as the spells do, instead of 1 hour.
- Spells no longer list D&D material components that Elkan 5e doesn't use, such as "a pinch of colorful sand" for _[Color Spray](https://elkan5e.com/spells/color-spray/)_. Spells only list materials that have a gold cost or a special requirement, such as _[Town Portal](https://elkan5e.com/spells/town-portal/)_. This also applies to the spells of creatures.
- The materials on the spell sheet now match the description for _[Break Enchantment](https://elkan5e.com/spells/break-enchantment/)_, _[Chromatic Orb](https://elkan5e.com/spells/chromatic-orb/)_, _[Circle of Death](https://elkan5e.com/spells/circle-of-death/)_, _[Contingency](https://elkan5e.com/spells/contingency/)_, _[Explosive Runes](https://elkan5e.com/spells/explosive-runes/)_, _[Holy Aura](https://elkan5e.com/spells/holy-aura/)_, _[Nondetection](https://elkan5e.com/spells/nondetection/)_, and _[Private Sanctum](https://elkan5e.com/spells/private-sanctum/)_.
- The Crawl speed shows as "Crawl" instead of `elkan5e.movement.crawl`.
- _[Guiding Bolt](https://elkan5e.com/spells/guiding-bolt/)_ is a ranged attack instead of melee, and _[Blades](https://elkan5e.com/spells/blades/)_ is a melee attack instead of ranged.
- The Giant Spitting Spider's and Lobber's Spit Acid are ranged attacks instead of melee.

## Classes

- Each class's "summary of changes" link goes to elkan5e.com's [Summary of Changes](https://elkan5e.com/changes/) page.

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Can choose Insight as a skill.
- Bloodrager: the level 6 features say Wild Blood is only for the Wild Magic bloodline, in addition to Savage Spellcasting.
- Swarmhost: Whirling Form has a reach of 15 ft. instead of 10.

**[Bard](https://www.elkan5e.com/bard)**

- Is proficient in Wisdom saves instead of Dexterity, and in scimitars.
- The spells known count matches elkan5e.com from level 10 on, ending at 18 instead of 22. Magical Secrets spells don't count toward it.
- Jester: Vicious Mockery deals 3d10 damage at level 11, 3d12 at level 15, and 4d12 at level 17. Its dice were missing at levels 11 and 17, and it had one die too many at levels 15 and 16.

**[Cleric](https://www.elkan5e.com/cleric)**

- Deceiver: Last Laugh has 3 uses per long rest instead of 1.

**[Druid](https://www.elkan5e.com/druid)**

- Can choose Stealth as a skill, and is proficient in all simple weapons instead of only some.
- Howling Storm no longer halves speed or gives disadvantage on melee attacks.

**[Fighter](https://www.elkan5e.com/fighter)**

- Can choose Engineering as a skill. The option was broken.
- The class table shows Indomitable as 2d10 at level 13, and no longer lists a third use at level 17.
- Champion: Improved Critical says it only works with weapon attacks.

**[Monk](https://www.elkan5e.com/monk)**

- Can choose Medicine and Perception as skills.
- No longer gets an artisan's tool or musical instrument proficiency, or two sets of Artist's Tools, at level 1. Multiclassing into monk gives one type of artist's tools.
- Purity of Mind replaces Purity of Body, and is gained at level 18 instead of 17. You are immune to being charmed, confused, frightened, and goaded instead of diseased and poisoned, and are still immune to poison damage.
- Stunning Strike's description says Constitution save instead of Strength.
- Elementalist: False Life (3 Ki) gives 1d8 + 15 temporary hit points instead of 1d4 + 15.
- Shadowdancer: Hijack Shadow lasts 10 minutes instead of 1 hour. Darkness (Shadow Casting) has somatic components instead of verbal, and a clearer description.

**[Paladin](https://www.elkan5e.com/paladin)**

- Sapping Smite deals 2d8 damage instead of 2d6.
- Divine Strikes says it works with all weapon attacks, not only melee.
- Lay on Hands lists its points, and no longer says it takes an action. It's a bonus action.
- Inquisitor: the level 6 expertise can only be in Deception, Insight, Intimidation, Investigation, Perception, or Persuasion. The class table lists the bonus skill and expertise.

**[Ranger](https://www.elkan5e.com/ranger)**

- Can choose Medicine as a skill, and learns a language of your choice at level 1.
- Tireless gives 4d6 temporary hit points instead of 4d8.
- Unrelenting Focus says it only works with weapon attacks.
- Beastmaster: Raise Companion takes 1 minute instead of an action.
- Spellbreaker is reworked to match elkan5e.com:
    - Magic Shackles triggers when you damage a creature marked with Mark for Death, instead of using a bonus action and 3 uses per short rest. It has a range of 120 ft. instead of 60 and uses a Constitution save instead of Dexterity. It deals 1d6 force damage, or 1d12 from level 11, even on a success. On a failure, the target's speed is halved and it is siphoned.
    - Rend Magic triggers when a creature fails its save against Magic Shackles, once per short rest. The target is blinded, loses concentration, and can't concentrate or teleport while shackled. It no longer deals damage or silences.
    - Cleanse Magic can end spells of a higher level than you can cast, with a Wisdom check against a DC of 10 + the spell's level. A 20 always succeeds.

**[Rogue](https://www.elkan5e.com/rogue)**

- Is proficient in scimitars.
- Mystic Trickster: Vicious Wound lasts 8 hours instead of 1. The spellcasting table shows 2 1st level spell slots at level 3 instead of 3.
- Thief: Second Story Work no longer gives a swimming speed.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Is proficient in clubs and light hammers, and no longer in light crossbows.
- Careful Spell says the chosen creatures take no damage.
- Air Savant: Volatile Current says it deals bludgeoning or electric damage, whichever the original spell dealt.

**[Warlock](https://www.elkan5e.com/warlock)**

- Restore Familiar takes 1 minute instead of an action.
- Radiant Servant: the class table lists Searing Blast at level 3.

**[Wizard](https://www.elkan5e.com/wizard)**

- Is proficient in clubs and light hammers, and no longer in light crossbows.

## Creatures

- Every creature now has a habitat.
- The Crowd, Lizard, and Lobber Pod have hit dice, and the hit dice of the Kobold Shaman, Ogre Mage, and Ogre Mauler match their hit points.
- The Dire Wolf's Bite has its full description, and its Dire Transformation lets it Bite as a bonus action instead of using a Multiattack it doesn't have.
- The Bullywug Hunter no longer has Multiattack.
- The Giant Owl is a Beast instead of a Celestial.
- The graveguards have the proficiencies listed on elkan5e.com: the Cadaverous Graveguard is proficient in Athletics, and the Skeletal Graveguard in Wisdom saves. Their weapons and armor are marked as proficient. The Cadaverous and Skeletal Graveguards have a new Proficiencies feature that lists their armor and weapon proficiencies, since the sheet has no place for them.
- The Cadaverous Graveguard matches elkan5e.com: it wears Scale Mail (AC 14) instead of Chain Mail (AC 16), and its speed is 30 ft. instead of 20.
- Fixed a typo in the summoned Air Elemental's habitat.
- Added the Ice Mephit (CR 4), Ice Mite (CR 2), and Stirge (CR 3).
- Bullywugs
    - Each has a loot container with its spears, and the Champion's and Hunter's armor.
    - The Champion's and Hunter's spears deal 1d4 extra poison damage.
    - The Champion is proficient in Dexterity saves, and the Hunter in Strength saves.
- The Badger has Keen Smell.
- The Baboon is proficient in Dexterity saves, the Brown Bear in Strength saves, and the Rat in Stealth.
- The Cat's Claws are now a Bite.
- The Cyanoslime's Slimy Pseudopod uses a Strength save to avoid being grappled, instead of a Constitution save, and always deals its 3d6 acid damage on a hit.
- The Giant Spitting Spider's Spit Acid has a range of 60 ft. instead of 30/60 ft., and the Lobber's description says 30 ft. instead of 5.
- These descriptions now match what is rolled: the Dire Badger's Claws (1d4), the Thunder Bug Elder's Electrified Shell (1d6), and the DC of Trample for the Elephant (19), Warhorse (15), and Warhorse Skeleton (15). The Malakai Crawler's Flailing Limbs has an attack button.
- The Smoke Mite's Smoke Touch has a new icon.
- The summoned Skeletal Graveguard no longer starts with its Shortbow equipped.

## Equipment

- These magic staves deal 1d8 base damage instead of 1d6: Quarterstaff of the Acrobat, Staff of Charming, Staff of Fire, Staff of Frost, Staff of Healing, Staff of Power, Staff of Swarming Insects, Staff of the Magi, Staff of the Woodlands, and Staff of Thunder and Lightning.
- Staff of the Python now has base damage for its attack. It's a two-handed quarterstaff with a reach of 10 ft. that deals 1d8 bludgeoning damage.
- The Cripple's Crutch is a two-handed quarterstaff with a reach of 10 ft. that deals 1d8 damage, instead of a versatile 1d6/1d8 weapon. It keeps its -2 penalty.
- Adamantine, Cold Iron, and Silver Darts cost 2 pounds of their material per set of 20, as the Weapons page says, instead of 1. A set of Adamantine Darts is 201 gold instead of 101, and Cold Iron and Silver Darts are 101 gold instead of 51.
- Adamantine, Cold Iron, and Silver Pikes have the Heavy property, like the regular Pike. An Adamantine Pike is 210 gold instead of 110, and Cold Iron and Silver Pikes are 110 gold instead of 60.
- Adamantine, Cold Iron, and Silver Greatclubs now have their material's property.
- Quarterstaffs deal 1d8 damage instead of 1d6, including the Adamantine, Cold Iron, Silver, and +1 to +3 versions.
- These firearms have the Concussive property: Musket, Musket +1 to +3, Pistol, Pistol +2, and Pistol +3.
- Leather Armor +2 costs 2,160 gold instead of 2,020.

## Rules References

- The Summary of Changes journal now links to elkan5e.com's [Summary of Changes](https://elkan5e.com/changes/) page instead of repeating it. The Ability Scores and Changelog pages are still in the journal.
- The Combat journal matches elkan5e.com's [Combat](https://elkan5e.com/combat/) page, and its pages are in the same order.
    - Added The Order of Combat, Cover, Movement, Mounts, and Alternative Attack Options.
    - Dual Wielding says your off-hand weapon must be Light.
    - Falling deals 1d10 bludgeoning damage per 10 ft., and you can use your reaction to reduce it if you're trained in Acrobatics.
    - The Damage Types list shows the right descriptions for Piercing and Poison.
    - Fixed typos and repeated sentences.
- These rules in the Movement, Conditions, and Appendix journals also match the Combat page:
    - Grappled: a grappled creature escapes by replacing one of its weapon attacks, instead of making a check at the end of each of its turns.
    - Dropping prone uses 5 ft. of movement instead of none.
    - Squeezing depends on the space each size needs, and no longer gives disadvantage on Dexterity saves.
    - Moving Through Creatures: you squeeze to share a willing creature's space.
    - Mounts are either trained or untrained, and you no longer get a reaction to land on your feet when your mount falls prone.
    - Flying: being knocked prone no longer makes a creature fall.
    - Added Burrowing and Hovering.
- The Building Combat Encounters journal matches the current wording of elkan5e.com's [Combat Encounters](https://elkan5e.com/combat-encounters/) page, and its two broken links to the Creatures compendium are now plain text.
- The Tools page in the rules journal matches elkan5e.com's Tools page. The tools offered by the Tools List setting haven't changed.
    - It says tool proficiencies give advantage on related checks, instead of adding your proficiency bonus, and lists each tool's actions and what it can craft.
    - Added the general crafting rules: the time, materials, and cost of crafting, and the level needed for +1 to +3 weapons and armor.
    - Added the Fashion Kit, which replaces Tailor's Tools, and removed Brewer's Tools.
    - Disguise Kit is now under Artist's Tools, and Navigation Tools and Thieves' Tools are under Other Tools, replacing the Exploration Tools section.
    - Vehicles are land, air, and water. Proficiency gives advantage on checks to control simple vehicles, and lets you control complex ones.
- The Ranger and Rogue descriptions list the tools you can choose as the site does: any two tools or vehicles for the Ranger, and Thieves' Tools and any one tool for the Rogue.
- The Weapons page has updated entries for:
    - Battleaxe: costs 12 gold instead of 10.
    - Lance: has the Heavy property.
    - Pike: costs 10 gold instead of 100, and has the Two-Handed property.
    - Pistol: has the Light property.
    - Sickle: has the Finesse property, so its damage can use Strength or Dexterity.
- The Armor page has updated entries for:
    - Padded Armor: weighs 10 lbs. instead of 8, and costs 10 gold instead of 5.
    - Leather Armor: weighs 13 lbs. instead of 10, and costs 45 gold instead of 40.
    - Half Plate Armor: fixed a typo in its weight.
    - Chain Mail: requires 12 Strength instead of 13, and costs 100 gold instead of 75.
    - Splint Armor: requires 14 Strength instead of 15.
    - Plate Armor: requires 14 Strength instead of 15, and costs 1200 gold instead of 1500.
- These rules had two different answers in the rules journals, and now only have the one on elkan5e.com:
    - Food and Water: the Appendix shows the Malnutrition and Dehydration rules instead of its own.
    - Extreme Heat: the save's DC goes up by 5 per prior hour, not by 1 per previous check.
    - Frigid Water: saves start after a number of minutes equal to your Constitution score, and cold resistance automatically succeeds instead of giving advantage.
    - High Altitude: each hour of travel counts as 2 hours, with no Constitution save.
    - Stabilizing a Character: the DC 10 Medicine check goes up by 5 per failed death save and down by 5 per success.
- Fixed typos in the Extreme Heat and Malnutrition rules.
- The Conditions journal matches elkan5e.com and the module's automation:
    - Blinded: creatures no longer get advantage on Dexterity saves against a blinded creature's spells and abilities.
    - Confused: the second result of the table is 4-6 instead of 3-5.
    - Deafened: a deafened creature has disadvantage on Dexterity saves and skill checks.
    - Unconscious: no longer says the creature automatically fails Strength and Dexterity saves and checks to avoid being grappled.
- The Languages journal has the right description for Sign Language, which showed Halfling's, and an introduction to rare languages.
- Character Creation says small shields give +1 AC and large shields +2, and lists goblins and hobgoblins with elves for Keen Sight.
- The links to the summary of changes in the Armor and Weapons journals, Fighting Styles, and Wild Shape go to elkan5e.com.

## Spells

- _[Prismatic Bolt](https://elkan5e.com/spells/prismatic-bolt/)_'s Upcasting text says above 2nd level instead of above 1st, since it's a 2nd level spell.
- The Crystal Ball spell component is now called Crystal Orb, matching elkan5e.com, and _[Scrying](https://elkan5e.com/spells/scrying/)_ uses the new name. The Crystal Ball magic items keep their names.
- _[Symbol](https://elkan5e.com/spells/symbol/)_ requires 1 pound of pure diamond dust worth 500 gold, instead of 1,000 gold of mercury, phosphorus, and powdered diamond and opal, matching elkan5e.com.
- Removed Guards and Wards.
- Spell lists
    - Cleric: added _[Insect Plague](https://elkan5e.com/spells/insect-plague/)_.
    - Druid: added _[Ensnaring Vine](https://elkan5e.com/spells/ensnaring-vine/)_.
    - Sorcerer: removed _[Befuddlement](https://elkan5e.com/spells/befuddlement/)_ and _[Wall of Force](https://elkan5e.com/spells/wall-of-force/)_.
    - Warlock: removed _[Wall of Force](https://elkan5e.com/spells/wall-of-force/)_.
    - Wizard: added _[Time Stop](https://elkan5e.com/spells/time-stop/)_, which is no longer on the Transmuter's list.
    - The Spellsword and Mystic Trickster lists have the same Insect Plague, Ensnaring Vine, and Wall of Force changes.
- Casting time
    - An action instead of 1 minute: _[Conjure Celestial](https://elkan5e.com/spells/conjure-celestial/)_, _[Conjure Elemental](https://elkan5e.com/spells/conjure-elemental/)_, _[Contingency](https://elkan5e.com/spells/contingency/)_, _[Find the Path](https://elkan5e.com/spells/find-the-path/)_, _[Heroes' Feast](https://elkan5e.com/spells/heroes-feast/)_, _[Planar Ally](https://elkan5e.com/spells/planar-ally/)_, _[Regenerate](https://elkan5e.com/spells/regenerate/)_, and _[Sending](https://elkan5e.com/spells/sending/)_.
    - 1 minute instead of 10: _[Clairvoyance](https://elkan5e.com/spells/clairvoyance/)_.
    - 1 minute instead of an action: _[Transport via Plants](https://elkan5e.com/spells/transport-via-plants/)_.
- Range
    - _[Arcane Sword](https://elkan5e.com/spells/arcane-sword/)_: 90 ft. instead of 60.
    - _[Barkskin](https://elkan5e.com/spells/barkskin/)_: 30 ft. instead of touch.
    - _[Blade Barrier](https://elkan5e.com/spells/blade-barrier/)_: 60 ft. instead of 90.
    - _[Calm Emotions](https://elkan5e.com/spells/calm-emotions/)_: 30 ft. instead of 60.
    - _[Daylight](https://elkan5e.com/spells/daylight/)_: 120 ft. instead of 60.
    - _[Fabricate](https://elkan5e.com/spells/fabricate/)_: 20 ft. instead of 120.
    - _[Mage Armor](https://elkan5e.com/spells/mage-armor/)_: self instead of touch.
    - _[Wrath of the Reaper](https://elkan5e.com/spells/wrath-of-the-reaper/)_: 60 ft. instead of touch.
- Duration
    - _[Fog Cloud](https://elkan5e.com/spells/fog-cloud/)_: 1 hour instead of 1 minute, including the Kobold Shaman's.
    - _[Goodberry](https://elkan5e.com/spells/goodberry/)_: 1 hour instead of instantaneous.
    - _[Nondetection](https://elkan5e.com/spells/nondetection/)_: 24 hours instead of 8.
    - _[Transport via Plants](https://elkan5e.com/spells/transport-via-plants/)_: 1 hour instead of 1 round. It ends early if the plant moves.
- Components
    - Somatic instead of verbal: _[Darkness](https://elkan5e.com/spells/darkness/)_ and _[Message](https://elkan5e.com/spells/message/)_.
    - Somatic only: _[Minor Illusion](https://elkan5e.com/spells/minor-illusion/)_ and _[Zone of Truth](https://elkan5e.com/spells/zone-of-truth/)_.
    - Verbal only: _[Calm Emotions](https://elkan5e.com/spells/calm-emotions/)_.
    - Verbal and somatic, with no materials: _[Dragon Breath](https://elkan5e.com/spells/dragon-breath/)_, _[Gust of Wind](https://elkan5e.com/spells/gust-of-wind/)_, and _[Lashing Wind](https://elkan5e.com/spells/lashing-wind/)_.
    - Verbal, somatic, and material: _[Prismatic Spray](https://elkan5e.com/spells/prismatic-spray/)_ and _[Tongues](https://elkan5e.com/spells/tongues/)_.
- _[Chromatic Orb](https://elkan5e.com/spells/chromatic-orb/)_ can no longer deal force damage, and its upcasting text lists necrotic instead of poison.
- _[Mage Hand](https://elkan5e.com/spells/mage-hand/)_ vanishes if it moves more than 90 ft. from you.
- _[Prismatic Bolt](https://elkan5e.com/spells/prismatic-bolt/)_'s white or rainbow result adds 10 damage instead of 5.
- _[Spirit Guardians](https://elkan5e.com/spells/spirit-guardians/)_ takes an action to use again on later turns.
- _[Town Portal](https://elkan5e.com/spells/town-portal/)_ uses a pound of water instead of half a pound, and consumes it.
- _[Tsunami](https://elkan5e.com/spells/tsunami/)_'s description is shorter and clearer. A creature that succeeds on the Athletics check can move at its swimming speed or half its walking speed.
- _[Unseen Servant](https://elkan5e.com/spells/unseen-servant/)_ moves up to 30 ft. instead of 15, and the summoned servant has 10 Dexterity instead of 2.
- _[Wind Walk](https://elkan5e.com/spells/wind-walk/)_ targets up to 12 creatures instead of 11.
- _[Spook](https://elkan5e.com/spells/spook/)_ no longer has an upcasting line, since it's a cantrip. This includes the Bandit Hedge-Mage's.
- Clearer or corrected descriptions for _[Antipathy/Sympathy](https://elkan5e.com/spells/antipathy-sympathy/)_, _[Calm Emotions](https://elkan5e.com/spells/calm-emotions/)_, _[Darkvision](https://elkan5e.com/spells/darkvision/)_, _[Explosive Shot](https://elkan5e.com/spells/explosive-shot/)_, _[Lapidate](https://elkan5e.com/spells/lapidate/)_, and _[Transport via Plants](https://elkan5e.com/spells/transport-via-plants/)_.

# v14.6.2

## Bug Fixes

- Grappling shows the Grappled condition on the target again, and works when a player grapples a creature they don't own. That needs socketlib and a GM online.
- In DAE's effect editor, a new Fire Damage Taken change now works without changing its mode.
- The Ancestry Feature option in a feature's Feature Type drop-down shows its name again instead of raw text.
- Worlds using the 2014 rules no longer show "Race" in place of "Ancestry", or call Elkan's Rare Languages "Exotic Languages".
- Update Items matches a re-created advancement by name again, so your choices on it carry over.
- Links that showed as raw text or led nowhere now work:
    - "Heavily obscured" on the Octopus, _[Wall of Ice](https://www.elkan5e.com/spells/wall-of-ice)_, and the Vision rules' Darkness.
    - Thieves' Tools on Smithing Tools, and grappled on the Malakai Hound.
    - Javelin of Lightning and Trident of Fish Command list their Returning property by name instead of a broken "Retain" link.
    - The Cursed and Diseased effects' descriptions.
    - Crawling in Being Prone, and Mounts and Vehicles in Travel Pace.
- The Spells by Class lists no longer include removed spells, and the Druid and Sorcerer lists now include _[Befuddlement](https://www.elkan5e.com/spells/befuddlement)_, which replaced Feeblemind.
- Movement now appears in the Rules compendium's table of contents, between Languages and Skills.
- The Compendium Browser's filters now find the Cunning Action and Fire Absorption creature features, under Monster Features.

## Ancestry

- Dragonborn Breath Weapon uses the Draconic sorcerer's doubled breath weapon dice when they're higher.
- New Glide feature: when you fall at least 10 ft., you can use your Reaction to glide, moving up to your speed in any direction except up and taking no falling damage.
- Water Genasi Speed is now called Swimming Speed, so other ancestries can use it.

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Rage](https://www.elkan5e.com/barbarian#rage)'s damage bonus now applies when you throw a melee weapon, as the feature says.
- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - Origin spells are filled in correctly again.

**[Bard](https://www.elkan5e.com/bard)**

- [Cacophony](https://www.elkan5e.com/classes/bard/cacophony)
    - Echolocation's blindsight and Perception advantage stop working while you're deafened.
- [Warchanter](https://www.elkan5e.com/classes/bard/warchanter)
    - [Warchant](https://www.elkan5e.com/classes/bard/warchanter#warchanter-warchant) can now target you as well as an ally.
    - Warchant and Herald of Glory now add your Bardic Inspiration die to weapon attack rolls, and the Warchant Damage Dice to weapon damage rolls. These bonuses never applied before.
    - Warchant Damage Dice is 2d12 at level 15 instead of 1d12, keeping the two dice it gains at level 10.

**[Cleric](https://www.elkan5e.com/cleric)**

- New level 2 feature, Guidance: as a Bonus Action, up to 6 creatures within 120 ft. add 1d4 to their skill checks for 1 round, 3/Long Rest.
- [Deceiver](https://www.elkan5e.com/classes/cleric/deceiver)
    - Shroud of Darkness no longer grants temporary hit points.
    - The level 6 Expertise choice now gives expertise in Deception or Stealth instead of only proficiency.
- [Lifebinder](https://www.elkan5e.com/classes/cleric/lifebinder)
    - [Blessed Healing](https://www.elkan5e.com/classes/cleric/lifebinder#lifebinder-blessed-healing) adds its extra healing through the feature's own effect.

**[Druid](https://www.elkan5e.com/druid)**

- [Chthonic](https://www.elkan5e.com/classes/druid/chthonic)
    - Aspect of the Underworld is a Subclass Feature instead of a Supernatural Gift.
    - Echoes in the Dark's Wisdom save now uses your spell save DC.
- [Shepherd](https://www.elkan5e.com/classes/druid/shepherd)
    - Stampede is a Subclass Feature instead of a Supernatural Gift.
- [Shifter](https://www.elkan5e.com/classes/druid/shifter)
    - Wild Shapeshifting keeps your own hit points, your languages, and your spells, and offers elementals as well as beasts.
    - Wild Shapeshifting grants Durable Form's temporary hit points (5 + your druid level) from level 10.
- [Wild Shape](https://www.elkan5e.com/druid#wild-shape)
    - Lesser Shifting keeps your own hit points, and only offers beasts without a flying speed.
    - Shifting Sands now says its area is an Emanation (Self) instead of a Radius, since it's centered on you.

**[Fighter](https://www.elkan5e.com/fighter)**

- The Fighter's copies of these combat maneuvers now match the feats:
    - Dazing Blow (Fighter) is now Ringing Blow (Fighter).
    - Ringing Blow, Bull Rush, and Opportunistic Strike are level 4 maneuvers instead of level 8.
    - Opportunistic Strike is Once Per Turn and makes one opportunity attack without spending your Reaction, instead of any number each round.
- [Bulwark](https://www.elkan5e.com/classes/fighter/bulwark)
    - Defender's Charge lets you move up to your full speed instead of half.
    - Iron Wall lets you have attacks against the allies you protect target you instead, replacing half cover and taking half of their damage.
    - Iron Wall lasts until the ally moves more than 5 ft. from you, instead of ending at the end of your next turn.
- [Champion](https://www.elkan5e.com/classes/fighter/champion)
    - Fighting Style: Martial Arts and Improved Martial Arts are now options for its Fighting Style choices.

**[Monk](https://www.elkan5e.com/monk)**

- Martial Arts is now called Monk's Focus, and Unarmored Defense is now Focused Defense.
- [Monk's Focus](https://www.elkan5e.com/monk#monks-focus) gives you a Focus Die (d6, rising to d8 at level 5, d10 at level 11, and d12 at level 17), which replaces the Martial Arts die.
- [Monk's Focus](https://www.elkan5e.com/monk#monks-focus) has a new Focus Weapon option, which turns a proficient weapon without the heavy property, or an unarmed strike, into a weapon that uses your Focus Die and can use Dexterity instead of Strength.
- [Focused Defense](https://www.elkan5e.com/monk#focused-defense) is now 10 + your Strength or Dexterity modifier (whichever is higher) + your Wisdom modifier.
- [Focused Defense](https://www.elkan5e.com/monk#focused-defense) now works while you hold a shield, as the feature says.
- [Focused Defense](https://www.elkan5e.com/monk#focused-defense) notes that other Armor Class bonuses, such as _[Shield of Faith](https://www.elkan5e.com/spells/shield-of-faith)_, still apply.
- [Flurry of Blows](https://www.elkan5e.com/monk#flurry-of-blows) needs the Attack action that turn and makes one melee Focus Weapon attack (two from level 11), instead of unarmed strikes.
- [Deflect Attack](https://www.elkan5e.com/monk#deflect-attack) uses your Focus Die and lets you attack with a Focus Weapon instead of an unarmed strike.
- [Ki-Empowered Strikes](https://www.elkan5e.com/monk#ki-empowered-strikes) makes Focus Weapon attacks count as magical and cold iron, instead of magical, adamantine, cold iron, and silver.
- [Resilience in Motion](https://www.elkan5e.com/monk#resilience-in-motion) now uses your Reaction instead of having no action cost, and it also works on death saving throws.
- The Monk's Fighting Style choice notes that the Defense style rarely suits monks, since monks aren't proficient with armor.
- [Elementalist](https://www.elkan5e.com/classes/monk/elementalist)
    - [Elemental Thrust](https://www.elkan5e.com/classes/monk/elementalist#elementalist-elemental-thrust) is one attack that uses the higher of your Dexterity or Wisdom modifier.
    - [Elemental Thrust](https://www.elkan5e.com/classes/monk/elementalist#elementalist-elemental-thrust) counts as a Focus Weapon attack, and its ranged version reaches 30 ft. instead of 60 ft.
    - [Elemental Thrust](https://www.elkan5e.com/classes/monk/elementalist#elementalist-elemental-thrust) with Air Attunement deals electric damage instead of sonic.
- [Windwalker](https://www.elkan5e.com/classes/monk/windwalker)
    - Twin Currents no longer adds its activity to an item twice.
    - [Draw Energy](https://www.elkan5e.com/classes/monk/windwalker#windwalker-draw-energy)'s healing now rolls three Focus Dice correctly.
    - [Quivering Palm](https://www.elkan5e.com/classes/monk/windwalker#windwalker-quivering-palm) and Draw Energy refer to Focus Weapons and the Focus Die.

**[Paladin](https://www.elkan5e.com/paladin)**

- Cleansing Touch no longer adds its activity to an item twice.
- [Divine Strikes](https://www.elkan5e.com/paladin#divine-strikes) makes your weapon attacks count as silver, and a new enchant activity marks your weapon as silvered.
- [Blackguard](https://www.elkan5e.com/classes/paladin/blackguard)
    - Channel Conviction: Howl of Terror and Lull of Death use your Charisma save DC on their repeat saves.
    - [Channel Conviction](https://www.elkan5e.com/classes/paladin/blackguard#blackguard-channel-conviction): Lull of Death is now a Bonus Action instead of a no-cost trigger when a creature tries to move away.
- [Paragon](https://www.elkan5e.com/classes/paladin/paragon)
    - [Channel Conviction](https://www.elkan5e.com/classes/paladin/paragon#paragon-channel-conviction): Sacred Weapon now adds your Charisma modifier to weapon attack rolls and as radiant damage. These never applied before.
    - Holy Nimbus now says its area is an Emanation (Self) instead of a Radius, since it's centered on you.

**[Ranger](https://www.elkan5e.com/ranger)**

- [Beast Master](https://www.elkan5e.com/classes/ranger/beastmaster)
    - Your animal companion's Armor Class of 10 + your proficiency bonus now works with bonuses such as _[Shield of Faith](https://www.elkan5e.com/spells/shield-of-faith)_ and with _[Barkskin](https://www.elkan5e.com/spells/barkskin)_, instead of acting as a floor that replaced them.
- [Spellbreaker](https://www.elkan5e.com/classes/ranger/spellbreaker)
    - [Spell Shield](https://www.elkan5e.com/classes/ranger/spellbreaker#spellbreaker-spell-shield)'s effect now applies to your character instead of staying on the item.

**[Rogue](https://www.elkan5e.com/rogue)**

- [Duelist](https://www.elkan5e.com/classes/rogue/duelist)
    - Master Duelist lets you reroll a missed Feint attack twice and take the better roll, instead of rerolling it once.
- Mystic Trickster
    - All six versions now grant _[Minor Illusion](https://www.elkan5e.com/spells/minor-illusion)_ at level 3.
- [Thief](https://www.elkan5e.com/classes/rogue/thief)
    - Second-Story Work gives a swimming speed equal to your walking speed, as well as the climbing speed.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Earth Savant
    - Earth Elemental Form's resistance is now bypassed by adamantine weapons.
- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage)
    - Two wild surge results apply their effect again: Invisible for 1 hour (level 8 table), and permanently Frightened with a speed of 0 (level 10 table). The Bloodrager's Wild Blood uses them too.

**[Warlock](https://www.elkan5e.com/warlock)**

- [Pact of the Chain](https://www.elkan5e.com/warlock#pact-of-the-chain)
    - Your familiar has an Armor Class of 10 + your proficiency bonus, as the feature says, instead of keeping its stat block's AC when it's higher.
- [Invocations](https://www.elkan5e.com/invocation)
    - Repelling Blast no longer adds its activity to an item twice.
- [Pact of the Warrior](https://www.elkan5e.com/warlock#pact-of-the-warrior) invocations
    - Lifedrinker no longer adds your Charisma modifier as force damage to every weapon attack. It deals its 1d6 damage, as written.
    - Lifedrinker's Expend Hit Die to Heal rolls your warlock hit die again.
    - Eldritch Weapon lets you use Charisma with any weapon you enchant. Before, it didn't work with some weapons.
- [Dreamweaver](https://www.elkan5e.com/classes/warlock/dreamweaver)
    - Now grants one subclass spell at each spell level instead of two: _[Hideous Laughter](https://www.elkan5e.com/spells/hideous-laughter)_, _[Calm Emotions](https://www.elkan5e.com/spells/calm-emotions)_, _[Thundering Omen](https://www.elkan5e.com/spells/thundering-omen)_, _[Polymorph](https://www.elkan5e.com/spells/polymorph)_, and _[Geas](https://www.elkan5e.com/spells/geas)_.
- [Flamecaller](https://www.elkan5e.com/classes/warlock/hellcaller)
    - Hellcaller is now called Flamecaller.
    - Now grants one subclass spell at each spell level instead of two: _[Burning Hands](https://www.elkan5e.com/spells/burning-hands)_, _[Scorching Ray](https://www.elkan5e.com/spells/scorching-ray)_, _[Fireball](https://www.elkan5e.com/spells/fireball)_, _[Wall of Fire](https://www.elkan5e.com/spells/wall-of-fire)_, and _[Flamestrike](https://www.elkan5e.com/spells/flamestrike)_.
- [Radiant Servant](https://www.elkan5e.com/classes/warlock/radiant-servant)
    - Searing Blast deals its damage again.
    - Now grants one subclass spell at each spell level instead of two: _[Healing Word](https://www.elkan5e.com/spells/healing-word)_, _[Moonbeam](https://www.elkan5e.com/spells/moonbeam)_, _[Mass Healing Word](https://www.elkan5e.com/spells/mass-healing-word)_, _[Guardian of Faith](https://www.elkan5e.com/spells/guardian-of-faith)_, and _[Flamestrike](https://www.elkan5e.com/spells/flamestrike)_.

**[Wizard](https://www.elkan5e.com/wizard)**

- [Abjurer](https://www.elkan5e.com/classes/wizard/abjurer)
    - [Greater Mage Armor](https://www.elkan5e.com/classes/wizard/abjurer#abjurer-greater-mage-armor) now sets your Armor Class to a flat 16.
- [Evoker](https://www.elkan5e.com/classes/wizard/evoker)
    - [Empowered Evocation](https://www.elkan5e.com/classes/wizard/evoker#evoker-empowered-evocation) now adds your Intelligence modifier to spell damage. It never applied before.

## Creature Features

- Legendary creatures now take two turns each round. The second turn is at their initiative roll −10, or +10 if that would be negative, and it's added, moved, and removed along with the first.
- Legendary's description now says five times as many hit points (it said four) and describes the second turn.
- Huge Frame counts as Huge when grappling or being grappled. It still pushes as a Large creature.
- Incorporeal Movement deals 1d10 force damage for every 5 ft. moved inside a solid object, instead of only when the creature ends its turn there, and the creature can't end its turn in an object.
- Added Multiattack to the Creature Features compendium.
- Absorb Flesh heals the creature using it instead of its target, and has separate options for a corpse, a corpse over 1 minute, and a fellow drone.
- Creature feature descriptions now use the creature's own name, so renaming a creature updates its features.

## Creatures

- Green Slime is now called Cyanoslime.
- New creatures:
    - Beasts: Fire Beetle, Penguin, Thunder Bug, and Thunder Bug Elder.
    - Constructs: Animated Sword.
    - Fey: Dryad.
    - Bandits: Bandit Archer, Bandit Hedge-Mage, Bandit Kidnapper, and Bandit Swordsman.
    - Cultists: Cultist, Cultist Husk, and Cultist Priest.
    - Guards: Village Guard, City Guard, and City Guard Officer.
    - Soldiers: Infantry Spearman, Infantry Halberdier, and Infantry Legionnaire.
    - Townsfolk: Commoner, Crowd, Noble, and Noble Duelist.
    - Undead: Decrepit Skeleton.
- Removed the Abbot, Assassin, Deceiver, Duelist, Enlightened Initiate, Enlightened Monk, Radiant Archer, Mutant Warrior, and Mutant Wizard.
- The Dire Wolf is now only in the Summoned Creatures compendium.
- Humanoids are sorted into Bandits, Cultists, Guards, Soldiers, and Townsfolk folders.
- Bandits
    - All bandits now have Ambush Tactics (advantage on initiative rolls) and their own Ambush feature.
    - Bandit Enforcer is now Bandit Axe-Thrower, with new statistics (CR 6 instead of 5). Its ambush can knock the target prone.
    - Bandit Lord is now Bandit Captain, with new statistics (CR 8 instead of 9) and a maul and heavy crossbow instead of a battleaxe and handaxe. Its ambush deals psychic damage and frightens the target.
    - The Bandit Brute has more hit points and Strength, uses a mace instead of a club, no longer has Multiattack, and is CR 3 instead of 1/8. Its ambush gives it temporary hit points.
    - The Bandit Knife-Thrower no longer has Multiattack, Cunning Action, or a shield, and is CR 3 instead of 1/8. Its ambush deals 1d6 extra piercing damage.
- Imp, including the familiar version
    - Has Claws, Throw Flame, Invisibility (Self Only), and Servile Nature instead of Bite.
    - Resists fire instead of being immune to it, and no longer resists cold or is immune to poison.
    - Has new statistics and is CR 2 instead of 1.
- Smoke Wisp is now called Smoke Mite
    - Flies 30 ft. instead of walking, and Smoke Touch deals 1d4 damage instead of 1d6 + 1.
    - Is immune to fire, necrotic, and radiant damage, and resists lightning damage instead of being immune to it.
    - Is also immune to being grappled, paralyzed, petrified, poisoned, prone, restrained, and exhaustion.
    - Death Burst is now magical.
- Smoke Mephit
    - Only flies, at 40 ft., instead of walking 60 ft. and flying 30 ft., and Smoke Touch deals 1d8 damage instead of 1d6 + 2.
    - Is also immune to necrotic and radiant damage, and resists acid, cold, lightning, and physical damage.
    - Is also immune to being grappled, paralyzed, petrified, prone, and restrained.
    - Death Burst is now magical.
- The Skeleton, including the summoned version, is CR 2 instead of 1/4 and has 11 hit points instead of 9.
- Challenge ratings changed for these creatures, including their summoned versions:
    - CR 14: Elephant (was 2).
    - CR 12: Iron Sentry (was 4), Ogre Lord (was 6), and Ogre Mauler (was 6).
    - CR 11: Rock Golem (was 10).
    - CR 10: Malakai Crawler (was 5).
    - CR 9: Sabercat (was 6).
    - CR 7: Crocolisk (was 9), Ogre (was 2), Warhorse (was 1/2), and Warhorse Skeleton (was 1/2).
    - CR 6: Zombie Plague Carrier (was 1/4).
    - CR 5: Crocodile (was 6) and Giant Spitting Spider (was 4).
    - CR 4: Bullywug Champion (was 3), Malakai Hound (was 5), and Zombie Brute (was 1/4).
    - CR 3: Draft Horse (was 1), Lobber (was 2), Riding Horse (was 1), and Zombie (was 1/4).
    - CR 2: Baboon, Camel, Deer, Large Dog, and Mule (were 1), Bullywug (was 3), Kobold (was 1/8), and Pony (was 1/8).
    - CR 1: Badger (was 0).
- Hit points changed for the Baboon (3), Cat (2), Crab (2), Griffenfly Nymph (5), Hawk (1), Lobber Pod (2), Malakai Hound (22), and Octopus (3).
- The Malakai Crawler, Rock Golem, and Crocolisk are now Elite, and the Rock Golem has Multiattack.
- Elephant
    - Has Keen Smell instead of Charge, and higher Wisdom and Charisma.
    - Has 60 ft. blindsight, 90 ft. tremorsense, and proficiency in Strength and Constitution saves.
- Warhorse and Warhorse Skeleton
    - Have 30 hit points, wear barding, and use Trample instead of Charge.
    - Hooves deal 1d8 damage instead of 2d4.
    - The Warhorse Skeleton also resists piercing damage, is vulnerable to thunder damage, and can't be diseased.
- Bullywugs
    - Are Small instead of Medium, and have a speed of 20 ft. instead of 25 ft.
    - The Champion has 21 hit points instead of 27, the Hunter 14 instead of 9, and the Bullywug 7 instead of 9.
    - The Champion and Hunter have Multiattack, and their spears deal 1d8 damage instead of 1d6.
- Dire Badger
    - Is Small instead of Medium, with 11 hit points instead of 13 and an Armor Class of 13 instead of 10.
    - Resists poison damage, no longer has Dire Transformation, and its Claws deal 1d4 damage instead of 2d4.
- Large Dog has 11 hit points instead of 5, and Keen Smell.
- Crocodile's Bite and Thrash deal 1d10 damage instead of 2d10, and Thrash adds 3.
- Crocolisk's Thrash adds 3 damage.
- Griffenfly flies 60 ft. instead of swimming 30 ft.
- Ogre Mauler's Ogre Maul deals 2d8 damage instead of 2d12.
- Iron Sentry and Rock Golem resist bludgeoning, piercing, and slashing damage, and the Rock Golem also resists necrotic damage.
- Deer uses Hooves instead of Ram, and Spider uses Bite instead of Sting.
- Scorpion's Sting deals poison damage instead of piercing.
- Badger's Charisma is 4 instead of 44.
- Zombies
    - The Zombie, Zombie Plague Carrier, and Swarm of Zombies use Grab instead of Slam.
    - The Zombie, Zombie Brute, and Swarm of Zombies have Headshot Weakness, which makes critical hits deal extra damage to them.
- The Kobold Shaman's _[Mending](https://www.elkan5e.com/spells/mending)_ takes an action and can restore 1 hit point to a construct, vehicle, or object, like the updated spell.
- The Spectral Graveguard can't end its turn inside an object, matching Incorporeal Movement.
- Limited uses and recharges are now spent when used, instead of being usable again and again.
- The Kobold Shaman's healing links add its spellcasting modifier.
- More creature features are automated:
    - The Kobold Shaman's _[Gust of Wind](https://www.elkan5e.com/spells/gust-of-wind)_ pushes targets and its _[Fog Cloud](https://www.elkan5e.com/spells/fog-cloud)_ blocks vision, like the spells.
    - The Giant Spitting Spider's Web restrains the target on a hit, and the target can use its action to roll a DC 12 Strength check to break free.
    - The Malakai Grunt's Corrupting Touch rolls the save after a hit and deals its damage once.
    - The Malakai Crawler's Siphon Flesh takes the Crawler's 10 hit points when it heals the target.
- Rock Golem: a successful save now takes no damage, as the text says, instead of half.
- The Creature Features compendium has 12 more features to use on your own creatures: Air Form, Beast of Burden, Bloodied Frenzy, Compression, Cunning Action, Earth Glide, Fire Absorption, Illumination, Jumper, Mimicry, Running Leap, and Water Form.
- The Bat's Echolocation blindsight stops working while it's deafened.
- The Efreeti's Elemental Restoration now dissolves its body into ash, not dirt.
- Attacks that grapple on a hit no longer grapple on a miss.
- Zombie Brute
    - Slam deals 1d8 damage instead of 2d4, and its Strength is 16 instead of 14.
    - Slam now knocks the target prone only if it fails the DC 11 Strength save.
    - Slam says bludgeoning instead of piercing.
- Zombie Plague Carrier
    - No longer has Plague Cloud.
    - Death Burst is now a 15 ft. Emanation that affects every creature, instead of an area with no size limited to 15 enemies.
    - The save to end Noxious Breath's poison is now DC 13, matching the breath.
    - Death Burst and Noxious Breath now say that they poison the target.
- Undead Fortitude now rolls its save automatically for the Zombie, Zombie Brute, Swarm of Zombies, Cadaverous Graveguard, and summoned Zombie.
- The Kobold Shaman's spells now list their material components on the spell sheet.
- Condition effects from several creature features now always show their icon on the token.

## Equipment

- Items now spend their limited uses when used, instead of being usable again and again.
- Bracers of Archery's +2 damage now applies only to longbows and shortbows, so you no longer need to turn its effect off for other ranged weapons.
- Bracers of Defense only add to your Armor Class while you wear no armor and use no shield, so you no longer need to turn the effect off.
- Robe of the Archmagi's 15 + Dexterity Armor Class only applies while you wear no armor, and your sheet uses it only when it's higher than your other options.
- Potion of Mind Reading is used up when you drink it.
- The Net restrains the target on a failed save, and the target can use its action to roll Athletics or Acrobatics (DC 10) to escape.
- Ammunition of Slaying no longer shows an empty uses counter.
- Helm of Brilliance: a successful save now takes no damage, as the text says, instead of half.
- Spellbook and Holy Scripture of the Kraken are now Gear.
- New loot items:
    - Adamantine, Cold Iron, and Silver Ingots, for crafting weapons from those materials.
    - Copper, Silver, Gold, and Platinum Coins, so you can give coins to characters as loot.
    - Book of Fiction, Book of Lore, and Journal.
- Book is now Book of Nonfiction, and costs 15 gold instead of 25.
- Loot is now its own folder instead of being inside Sundries.
- Pistols, including the +1, +2, and +3 versions, deal 1d6 damage instead of 1d8.
- Potion of Wisdom is now called Potion of Owl's Wisdom.
- Price changes:
    - Potion of Barkskin is 100 gold instead of 2,000.
    - Cloak of Protection is 1,000 gold instead of 400.
    - Ring of Protection is 1,000 gold instead of 4,000.
    - Bag of Holding is 800 gold instead of 400.
- Javelins have a new icon.
- Robe of Stars gives its +1 bonus to saving throws.
- Defender's attack and damage penalty, when you move its bonus to your Armor Class, now applies only to attacks with the Defender instead of all your melee attacks.
- Oil of Sharpness's Apply Oil to Ammunition now applies the ammunition version of the oil instead of the weapon version, and the oil no longer enchants itself.
- Basic Poison now adds its 1d4 poison damage to the poisoned weapon's attacks and names the attack "Basic Poison, [attack]".
- Save links on 14 poisons, such as Assassin's Blood and Purple Worm Poison, now include their DC.
- Armor of Vulnerability shows the armor's name followed by "of Vulnerability" instead of a stray "{}".
- Samar Quarterstaff and Staff of Truth +1 now add their bonus to spell attack rolls. They never applied before.
- Ioun Stone of Fortitude raises Constitution instead of Strength.
- Hammer of Thunderbolts adds 4 to Strength before applying its cap of 30.
- Oil of Etherealness takes 10 minutes to apply, as written, instead of an action, and is used up when applied.
- Boots of Speed spend their 1/Long Rest use when activated.
- Staff of Thunder and Lightning
    - Each property can now be used once per dawn on its own, instead of sharing one use.
    - Thunderclap now shows its DC 17 Constitution save.
- Nine Lives Stealer
    - Shows its full description.
    - Life Stealing no longer costs an action, since it triggers on a critical hit.
- Manacles now match their description:
    - Binding is DC 10 Sleight of Hand.
    - Unlocking without the key is DC 15 Sleight of Hand.
    - Escaping is DC 30 Athletics or Acrobatics.
    - The activities are renamed Unlock Manacles and Escape Manacles.
- Thrown melee weapons can now be thrown as a ranged attack:
    - Daggers, handaxes, javelins, light hammers, and spears, including their adamantine, cold iron, and silver versions.
    - Creatures that use these weapons, such as the Bandits, are updated too.
- Tools now follow the website's Tools page:
    - Gaming Set, Navigation Tools, Thieves' Tools, and Forgery Kit are Other Tools, so a crafting tool choice no longer offers them.
    - Herbalism Kit and Forgery Kit are current tools again instead of legacy tools.
- Herbalism Tools is now called Herbalism Kit.
- Every tool now has a default ability that matches its Elkan item, for example Dexterity for Jeweling Tools and Wisdom for Masonry Tools.
- The six musical instrument families (Brass, Keyboard, Percussion, String, Woodwind, and Vocal) use Charisma.

## Feats

- The feat type list shows dnd5e's General, Origin, Fighting Style, and Epic Boon subtypes again, which Elkan 5e was hiding.
- Volley now spends its limited uses when used, instead of being usable again and again.
- Fighting Style: Archery and Improved Archery now apply to thrown weapons, as the features say.
- Find Familiar: your familiar has an Armor Class of 10 + your proficiency bonus, as the feat says, instead of keeping its stat block's AC when it's higher.
- Mark of Thorns' damage rolls again.
- Fighting Style: Defense and Improved Defense only add to your Armor Class while you wear armor, as the features say.
- Ringing Blow
    - The Dazing Blow combat maneuver is now called Ringing Blow.
    - It leaves the target deafened and unable to take Reactions, instead of dazed.
- Bull Rush and Ringing Blow are now level 4 maneuvers that need a Fighting Style, instead of level 8 maneuvers that need Extra Attack.
- Fighting Style: Martial Arts
    - New Fighting Style that makes your unarmed strikes deal a d6 and count as light, and lets you make an off-hand unarmed strike when you take the Attack action.
    - Unarmed Strike (Monk) is removed, since this Fighting Style replaces it for any class that can take a Fighting Style.
    - New Improved Martial Arts (Fighter) feat, which makes your unarmed strikes deal 1d8 instead of 1d6.
    - The level 4 combat maneuvers that need a Fighting Style (Advance, Bodyblock, Brace, Deadly Aim, Distracting Strike, Harrying Blow, Opportunistic Strike, and Tide of Iron) can be taken with it.
- New Class Feat and Ancestry Feat subtypes for class feats and ancestry feats.
- The six level 4 Fighting Style feats are now one feat, Fighting Style (Feat), which lets you choose any Fighting Style, including Martial Arts.
- The Fighter's Improved Fighting Style feats
    - Use the Fighting Style subtype.
    - Require the matching Fighting Style.
    - Improved Protection gives the attack you redirect to yourself disadvantage, instead of redirecting every attack against that ally until the end of your next turn.
- Champion's Improved Fighting Style features also use the Fighting Style subtype, replacing the separate Improved Fighting Style subtype.
- The level 12 Extra Attack feat is now a feat instead of a class feature.
- Powerful Build makes you count one size larger when grappling, being grappled, or shoving. It never applied before.
- Tough now adds 1 to each hit die you roll to regain hit points, and its Short Rest link works.
- Escape Artist gives advantage on Strength and Dexterity saves against effects that grapple, restrain, slow, or reduce your speed.
- Shifty gives opportunity attacks against you disadvantage. This needs Midi-QOL's attack of opportunity tracking.
- [Plated Body](https://www.elkan5e.com/feats/plated-body)
    - New feat for Animalfolk, Constructs, Earth Genasi, and Dragonborn. It must be taken at level 1.
    - Without armor, your Armor Class is 16, and you still benefit from a shield. With armor, your Armor Class increases by 1.
- New level 1 ancestry feats, which must be taken at level 1:
    - Aquatic Form gives you a swimming speed equal to your walking speed and the Amphibious feature.
    - Winged Form gives you the Glide feature, and improves your jump height and distance.
- Flight Training
    - Replaces Draconic Flight (Dragonborn), and is level 12 instead of level 8.
    - Needs Winged Form, and gives you a permanent flying speed of 30 ft., or 30 ft. more if you already had one.
- Kobold Ascendancy is a new level 4 feat that gives Kobolds a dragonborn breath weapon.
- Wary Combatant is a new level 1 feat that lets you use Wisdom instead of Dexterity for initiative.
- Diehard is a new level 4 feat.
    - It gives you advantage on death saving throws.
    - A 19 on a death save counts as a 20, and others have advantage on Medicine checks to stabilize you. These parts aren't automated.
- Draconic Breath Control, Human Versatility, Naturally Stealthy, and Stonecunning no longer list their ancestry or size in their names.
- Naturally Stealthy now checks that you have one of the ancestries that can take it.

## Game Rules

- Armor Class features now offer their formula as an option instead of replacing your AC calculation, so your sheet uses whichever AC is highest:
    - _[Mage Armor](https://www.elkan5e.com/spells/mage-armor)_, Greater Mage Armor, Monk Focused Defense, and Draconic Toughness.
- With the language setting on, Elkan's language names are now translated.
- Languages that dnd5e or another module adds as exotic now appear under Other Languages instead of disappearing.
- The Long Rest dialog now has a Use on Long Rest section, like the Short Rest dialog, where you can check features to use when the rest finishes.
- Links to Deep Water, Extreme Heat, Frigid Water, High Altitude, and Rubble or Rocks now show their tooltip when you hover over them.
- Tooltips for abilities, skills, damage types, spell schools, spell components, areas of effect, environmental effects, and hazards are now labeled with their type.
- The Spells by Subclass page lists the new Dreamweaver, Flamecaller, and Radiant Servant spells.
- The spell lists have these changes, including the matching Spellsword, Mystic Trickster, and wizard school lists:
    - _[Guidance](https://www.elkan5e.com/spells/guidance)_ is no longer on the Bard, Cleric, or Druid lists.
    - _[Artisan's Gift](https://www.elkan5e.com/spells/artisans-gift)_ is on the Artificer and Bard lists.
    - _[Weight Dampening](https://www.elkan5e.com/spells/weight-dampening)_ is on the Artificer and Warlock lists.
- New Second Turn special trait (Elkan Rules section of Special Traits). It sets the initiative offset of a creature's second turn, so any creature can have one. The Legendary feature sets it to 10.

## Rules References

- Added the Building Combat Encounters journal from elkan5e.com.
- The Weapons page lists the Pistol's damage as 1d6.

## Settings

- When a world loads, the GM is asked once whether to update existing Legendary and Undead Fortitude creatures in that world so their automation works. Choosing Skip doesn't ask again; closing the dialog asks again next time. Worlds with no outdated creatures aren't asked.

## Spells

- _[Mage Armor](https://www.elkan5e.com/spells/mage-armor)_ now sets your Armor Class to a flat 14 instead of 13 + your Dexterity modifier, and doesn't work while you use a shield. To use the standard 13 + Dexterity, turn off the Mage Armor setting in the module settings.
- _[Mage Armor](https://www.elkan5e.com/spells/mage-armor)_ and Greater Mage Armor now only target you, instead of a creature you touch.
- New spells:
    - _[Weight Dampening](https://www.elkan5e.com/spells/weight-dampening)_ (1st level) makes the armor you're wearing weigh 10 lbs. and removes its Strength requirement.
    - _[Artisan's Gift](https://www.elkan5e.com/spells/artisans-gift)_ (2nd level) gives the target proficiency with one tool or vehicle, which you choose when you cast it.
- _[Barkskin](https://www.elkan5e.com/spells/barkskin)_ raises Armor Class to 15 instead of 16.
- _[Barrier](https://www.elkan5e.com/spells/barrier)_ can now protect against force damage.
- _[Discorporate](https://www.elkan5e.com/spells/discorporate)_
    - The target is weakened, instead of dealing half damage with weapon attacks.
    - The target can't be grappled.
    - Moving through solid objects deals 1d10 force damage for every 5 ft. moved inside one.
- _[Master's Touch](https://www.elkan5e.com/spells/masters-touch)_ also lets the target use scrolls without a skill check, even for spells that aren't on their class list.
- _[Nondetection](https://www.elkan5e.com/spells/nondetection)_ now also keeps the target from triggering _[Alarm](https://www.elkan5e.com/spells/alarm)_.
- _[Disintegrate](https://www.elkan5e.com/spells/disintegrate)_: a successful save now takes no damage, as the text says, instead of half.
- _[Vicious Mockery](https://www.elkan5e.com/spells/vicious-mockery)_ is now a Charisma save instead of Wisdom.
- _[Mending](https://www.elkan5e.com/spells/mending)_ now takes an action instead of a minute, and restores 1 hit point to a construct, vehicle, or object, up to a maximum of 5. Only organic body parts it reattaches don't work.
- _[Shillelagh](https://www.elkan5e.com/spells/shillelagh)_: attacks and damage with the weapon use the higher of your Strength modifier or your spellcasting modifier, instead of always using Wisdom.
- Fixed typos in _[Spirit Guardians](https://www.elkan5e.com/spells/spirit-guardians)_, _[Spirit Link](https://www.elkan5e.com/spells/spirit-link)_, _[Vitriolic Sphere](https://www.elkan5e.com/spells/vitriolic-sphere)_, and _[Guards and Wards](https://www.elkan5e.com/spells/guards-and-wards)_.
- _[Detect Magic](https://www.elkan5e.com/spells/detect-magic)_ and _[Detect Poison and Disease](https://www.elkan5e.com/spells/detect-poison-and-disease)_ apply their effect directly to creatures in the area.
- Subclass spell lists, such as the Lifebinder's and the Spellsword's, now work like the wizard schools' lists:
    - The Compendium Browser's spell list filter offers them.
    - A [spell scroll](https://www.elkan5e.com/spellcasting#spell-scrolls) of a spell on your subclass's list counts as one of your spells, so you cast it with your own attack bonus and DC.
- _[Animal Shapes](https://www.elkan5e.com/spells/animal-shapes)_ now transforms its targets: each target gets the new form's hit points, without temporary hit points or the target's own languages and features.
- _[Polymorph](https://www.elkan5e.com/spells/polymorph)_ now grants its temporary hit points. On a failed save, the target is marked with how many it gets (10, plus 10 for each spell level above 4th), and transforming it grants them.
- Damage links that didn't roll now work:
    - _[Shocking Grasp](https://www.elkan5e.com/spells/shocking-grasp)_ ("lighting" was misspelled).
    - _[Sonic Pulse](https://www.elkan5e.com/spells/sonic-pulse)_ and _[Thunderwave](https://www.elkan5e.com/spells/thunderwave)_, including the Elementalist ki versions.
    - _[Dragon Breath](https://www.elkan5e.com/spells/dragon-breath)_'s 3d6 and _[Ensnaring Vine](https://www.elkan5e.com/spells/ensnaring-vine)_'s damage.
- These rolls added nothing or failed before, and now work:
    - The upcast damage links on Flaming Sphere and Animate Objects.
    - _[Heroism](https://www.elkan5e.com/spells/heroism)_'s temporary hit points, and the healing links on _[Cure Wounds](https://www.elkan5e.com/spells/cure-wounds)_, _[Healing Word](https://www.elkan5e.com/spells/healing-word)_, _[Prayer of Healing](https://www.elkan5e.com/spells/prayer-of-healing)_, _[Mass Healing Word](https://www.elkan5e.com/spells/mass-healing-word)_, _[Mass Cure Wounds](https://www.elkan5e.com/spells/mass-cure-wounds)_ add your spellcasting modifier.
    - _[Aid](https://www.elkan5e.com/spells/aid)_, _[Arms of Earth](https://www.elkan5e.com/spells/arms-of-earth)_, and _[Phantasmal Killer](https://www.elkan5e.com/spells/phantasmal-killer)_ scale with the level you cast them at.
    - _[Animate Objects](https://www.elkan5e.com/spells/animate-objects)_, _[Arcane Hand](https://www.elkan5e.com/spells/arcane-hand)_, and _[Wall of Stone](https://www.elkan5e.com/spells/wall-of-stone)_ add their extra hit points and damage when cast above 5th level.
- Casting _[Polymorph](https://www.elkan5e.com/spells/polymorph)_ uses your action and a spell slot, and you concentrate on it.
- _[Enlarge/Reduce](https://www.elkan5e.com/spells/enlarge-reduce)_ now doubles or halves the target's carrying capacity.
- _[Floating Disk](https://www.elkan5e.com/spells/floating-disk)_'s Disk Platform activity places a 0 ft. Emanation on the disk. Any creature standing on the disk gets its 30 ft. hovering fly speed and loses it when it steps off, instead of one creature you target keeping it.
- _[Blink](https://www.elkan5e.com/spells/blink)_ and _[Gaseous Form](https://www.elkan5e.com/spells/gaseous-form)_ change the token's opacity and image without needing the Active Token Effects module.
- Spell activities that had no name now have one, usually Cast.
- Area templates now match the spell text:
    - _[Earthquake](https://www.elkan5e.com/spells/earthquake)_ is a 100 ft. circle and _[Sunburst](https://www.elkan5e.com/spells/sunburst)_ a 60 ft. sphere, both placed at a point within range instead of centered on you.
    - _[Entangle](https://www.elkan5e.com/spells/entangle)_ is a 20 ft. sphere instead of a square.
    - _[Arms of Earth](https://www.elkan5e.com/spells/arms-of-earth)_ is a single 30 ft. cube instead of one 5 ft. circle per spell level.

## UI

- The Compendium Browser now opens with only the Elkan 5e source selected, so you see Elkan content first.
    - To see everything, untick Elkan 5e in the Source filter or turn this off in the module settings.
- 558 Elkan items now have a source book set, so they appear in the Elkan 5e source filter.
- The Compendium Browser shows the spell components from the Spells compendium, such as Pinch of Diamond Dust.

## Misc

- dnd5e 6.1.0 or later is now required, and Midi-QOL 14.6.3 or later is recommended.
- Updated the module's data and automation to dnd5e 6.1's current format.
- These now work without DAE:
    - Resistances, immunities, vulnerabilities, and condition immunities from about 40 items.
    - Effects that drop your speed to 0, such as Bodyblock, the Bear Trap, Phantasmal Killer, and zombies' grabs.
    - Hovering from Potion of Flying, Ring of Air Elemental Command, Levitate, Gaseous Form, and the Efreeti.
    - Amulet of the War God's martial weapon proficiency.
- More damage and healing in descriptions can be rolled with its damage type and applied from chat:
    - The upcast damage on the seven alternative smites, _[Flaming Sphere](https://www.elkan5e.com/spells/flaming-sphere)_ (spell and sphere), _[Animate Objects](https://www.elkan5e.com/spells/animate-objects)_, and _[Flamestrike](https://www.elkan5e.com/spells/flamestrike)_.
    - Mark for Death's extra damage and Mark of Thorns' piercing damage.
    - _[False Life](https://www.elkan5e.com/spells/false-life)_'s temporary hit points, including the Elementalist ki versions.
- Features that upgrade another feature, such as Mindless Rage, Guiding Spirit, and Repelling Blast, can no longer change a spell or weapon that shares its name.
- About 180 features that had no type now have one, so they sort and filter properly in compendiums:
    - Creature and summoned creature features are Monster Features.
    - Class and subclass features are Class Features or Subclass Features.
    - Ancestry features such as Merfolk Speed and Steadfast are Ancestry Features.
    - Adamantine Weapon, Cold Iron Weapon, and Silver Weapon are Enchantments.
- In feature, item, and spell descriptions, "Magical" now comes before the cost or limited use in the header line (for example, "Self - Magical - 1/Long Rest").
- Class features, feats, creature features, and ancestry features use the same formatting as spells:
    - Distances are written as "ft.", including header lines such as "1 Ally (60 ft.)".
    - Channel Conviction: Howl of Terror, Judgement, and Lull of Death, Death Curse, and Inciting Remarks now show a clickable save roll.
    - Header labels are spaced consistently.
    - Fixed typos in Blinding Smite ("radiant") and Merfolk Speed.
- Emanation and Radius are used consistently:
    - Emanation sizes are written the same way everywhere, as "X ft. Emanation".
    - Areas that don't stay centered on you now say Radius instead of Emanation: Dust of Disappearance, Dust of Sneezing and Choking, Eversmoking Bottle, Shield of the Cavalier, Staff of Power, Staff of the Magi, Staff of the Woodlands, Staff of Swarming Insects, Thunderous Greatclub, and the Smoke Mephit's Death Burst.
- Spell descriptions use the same formatting:
    - "Utility Spell" is now "Utility" and "Control Spell" is now "Control".
    - Label colons sit inside the bold text, and missing colons were added.
    - The Upcasting label is marked with \* whenever upcasting changes a number such as damage, healing, radius, or range.
    - Distances are written as "ft.".
    - _[Continual Flame](https://www.elkan5e.com/spells/continual-flame)_, _[Fireball](https://www.elkan5e.com/spells/fireball)_, _[Thundering Omen](https://www.elkan5e.com/spells/thundering-omen)_, and _[Wrath of the Reaper](https://www.elkan5e.com/spells/wrath-of-the-reaper)_ now show a clickable save roll.
    - _[Jump](https://www.elkan5e.com/spells/jump)_ now has the Buff label, and _[Regenerate](https://www.elkan5e.com/spells/regenerate)_'s Healing label matches other spells.
- Spell categories now match what each spell does:
    - Utility: _[Detect Magic](https://www.elkan5e.com/spells/detect-magic)_, _[Detect Evil and Good](https://www.elkan5e.com/spells/detect-evil-and-good)_, _[Detect Poison and Disease](https://www.elkan5e.com/spells/detect-poison-and-disease)_, _[Speak with Animals](https://www.elkan5e.com/spells/speak-with-animals)_, _[Clairvoyance](https://www.elkan5e.com/spells/clairvoyance)_, _[Scrying](https://www.elkan5e.com/spells/scrying)_, _[Wall of Force](https://www.elkan5e.com/spells/wall-of-force)_, _[Wall of Stone](https://www.elkan5e.com/spells/wall-of-stone)_.
    - Buff: _[Nondetection](https://www.elkan5e.com/spells/nondetection)_, _[Protection from Curses](https://www.elkan5e.com/spells/protection-from-curses)_, _[Holy Aura](https://www.elkan5e.com/spells/holy-aura)_.
    - Buff/Utility: _[Alter Self](https://www.elkan5e.com/spells/alter-self)_, _[Animal Shapes](https://www.elkan5e.com/spells/animal-shapes)_, _[Shapechange](https://www.elkan5e.com/spells/shapechange)_.
    - Enchant Item: _[Shillelagh](https://www.elkan5e.com/spells/shillelagh)_, _[Flame Blade](https://www.elkan5e.com/spells/flame-blade)_, and _[Explosive Runes](https://www.elkan5e.com/spells/explosive-runes)_, with _[Instant Summons](https://www.elkan5e.com/spells/instant-summons)_ now Utility/Enchant Item.
    - Teleportation: _[Teleportation Circle](https://www.elkan5e.com/spells/teleportation-circle)_, _[Transport via Plants](https://www.elkan5e.com/spells/transport-via-plants)_, _[Tree Stride](https://www.elkan5e.com/spells/tree-stride)_, and _[Word of Recall](https://www.elkan5e.com/spells/word-of-recall)_, with _[Shadow Strike](https://www.elkan5e.com/spells/shadow-strike)_ now Teleportation/Buff and _[Gate](https://www.elkan5e.com/spells/gate)_ Teleportation/Summoning.
    - Area Hazard: _[Fog Cloud](https://www.elkan5e.com/spells/fog-cloud)_, _[Silence](https://www.elkan5e.com/spells/silence)_, _[Plant Growth](https://www.elkan5e.com/spells/plant-growth)_, and _[Earthquake](https://www.elkan5e.com/spells/earthquake)_, with _[Hallow](https://www.elkan5e.com/spells/hallow)_ now Utility/Area Hazard.
    - _[Heroes' Feast](https://www.elkan5e.com/spells/heroes-feast)_ is now Summoning/Buff, _[Shadow Clone](https://www.elkan5e.com/spells/shadow-clone)_ is Summoning/Illusory Image, and _[Mislead](https://www.elkan5e.com/spells/mislead)_ is Illusory Image/Buff.
- 6th to 9th level spells follow the same layout as lower-level spells:
    - The flavor text comes before Materials.
    - Stray line breaks and leftover formatting were removed, and split lists were joined.
    - Material costs read "typically valued at X gold" instead of "worth at least X gp".
    - The materials on the spell sheet now match the description for _[Contingency](https://www.elkan5e.com/spells/contingency)_, _[Magnificent Mansion](https://www.elkan5e.com/spells/magnificent-mansion)_, _[Simulacrum](https://www.elkan5e.com/spells/simulacrum)_, and _[True Resurrection](https://www.elkan5e.com/spells/true-resurrection)_.

# v14.6.1

## Bug Fixes

- Burning deals its 1d8 fire damage at the end of the creature's turn, as written, instead of the start. It no longer asks for a save, since burning has none. Use the Quench Burning action to put it out.
- Suffocation: when a creature stops suffocating, it loses the levels of exhaustion it gained from suffocating, as written. Before, they stayed.
- Restored automation lost in the dnd5e 6 migration:
    - Rage ends when you drop to 0 hit points again.
    - Champion's Improved Critical adds an extra damage die to melee critical hits again.
    - Empowered Evocation's Intelligence damage bonus is passive again, instead of an effect you had to apply to yourself.
- Three wild surge results now apply their effect instead of linking to an effect that didn't exist: Charmed for 1 minute (level 3 table), Goaded for 1 round (level 5 table), and Confused for 1 minute (level 8 table).
- The feat choice hints for Barbarian, Fighter, and Paladin now say you can pick your own class's feats instead of monk feats. Sorcerer now says sorcerer feats instead of wizard feats.
- The Swarmhost's feature table was titled "The Slayer".
- _[Arcane Sword](https://www.elkan5e.com/spells/arcane-sword)_'s name no longer has a double space.
- Extra Attack (Warrior) now lists Pact of the Warrior as its requirement instead of Pact of the Blade, and Eldritch Weapon (Warrior) now lists Pact of the Warrior.

## Creatures

- Added automation to creature features:
    - Blood Frenzy gives advantage on melee attacks against a creature that is missing hit points.
    - Bloodied Fury gives advantage on attacks while bloodied without needing Midi-QOL.
    - Gnome Cunning gives advantage on Intelligence, Wisdom, and Charisma saves.
    - Magic Resistance gives advantage on saves against spells and magical effects.
    - Permanent Invisibility makes the creature Invisible, and Deafened Sentries makes it Deafened.
    - Vampire Weakness: sunlight damage now targets the vampire itself, and the new Staked to the Heart effect marks it as dead. Fixed a typo in its sunlight damage message.

## Feats

- Level 8 combat maneuvers (Bull Rush, Cleave, Dazing Blow, Parry, Powerful Attack, and Volley) now require an Extra Attack feature, as the Feats rules say.
- Opportunistic Strike is now a level 4 combat maneuver, requiring a Fighting Style like the other level 4 maneuvers. It was labeled as a level 8 maneuver.

## Game Rules

- Environmental effects can now be placed on the map. Draw a Region, add the Elkan Environment behavior, and pick an environment, such as Blizzard, Dense Forest, Heavy Fog, Lava, Sandstorm, Strong Wind, Sucking Ground, Thunderstorm, or Thorn Bush. Creatures inside get its effects and lose them when they leave, including creatures already inside when you add it. Terrain environments count as difficult terrain. The Strong Wind, Submerged in Lava, and Sucking Ground effects are also in the Effects compendium, under Environment, to drag onto a creature.
    - Strong Wind (also in Blizzard, Sandstorm, and Thunderstorm): disadvantage on ranged weapon attacks.
    - Fog, precipitation, Dense Forest, and storms make creatures inside Lightly or Heavily Obscured.
    - Lava: a creature in it takes 10d10 fire damage at the start of each of its turns.
    - Sucking Ground: a creature that enters makes a DC 10 Athletics or Acrobatics check. On a failure it is Restrained and stops moving. At the end of each of its turns the escape DC rises by 5 (shown in the effect's name), and after two turns it starts Suffocating. Escaping ends both.
- Engineering now has an icon in the Skills rules reference.
- Warlock Invocations: added Gift of the Depths and Sculptor of Flesh, added a Level 7 section, moved Whispers of the Grave to level 7 and Master of Myriad Forms and Visions of Distant Realms to level 9, fixed the Lifedrinker link that read "Extra Attack (3 Attacks)", and renamed "Pact of the Tomes" to "Pact of the Tome".
- Spell lists:
    - Hellcaller now lists the spells the subclass grants (_[Blindness/Deafness](https://www.elkan5e.com/spells/blindnessdeafness)_, _[Dominate](https://www.elkan5e.com/spells/dominate)_, and _[Hallow](https://www.elkan5e.com/spells/hallow)_ instead of _[Suggestion](https://www.elkan5e.com/spells/suggestion)_, _[Geas](https://www.elkan5e.com/spells/geas)_, and _[Insect Plague](https://www.elkan5e.com/spells/insect-plague)_).
    - Hellcaller, Radiant Servant, Chthonic, Paragon, Draconic, and Air Savant spell lists are now connected to their subclasses.
    - Removed the old Death Domain, Life Domain, and Fiend Patron lists, which duplicated Reaper, Lifebinder, and Hellcaller.
    - Added _[Reconstruct](https://www.elkan5e.com/spells/reconstruct)_, _[Metalline Weapon](https://www.elkan5e.com/spells/metalline-weapon)_, _[Touch of Corrosion](https://www.elkan5e.com/spells/touch-of-corrosion)_, and _[Master's Touch](https://www.elkan5e.com/spells/masters-touch)_ to the Artificer list, and _[Master's Touch](https://www.elkan5e.com/spells/masters-touch)_ to the Enchanter list.
    - Removed _[Detect Magic](https://www.elkan5e.com/spells/detect-magic)_ from the Lorekeeper list. Lorekeepers still get it from Student of Ages, and it's on the Bard list.
- Spellcasting: the Wizards links went to the Warlock class. Also fixed "ability modifier modifier" and broken dashes in Area of Effect.
- Breaking Objects: the Attack and Utilize links were broken. They now go to the Attack and Use an Object rules.
- Summary of Changes:
    - Renamed spells and subclasses now use their current names, such as _[Spirit Link](https://www.elkan5e.com/spells/spirit-link)_, _[Speak with Nature](https://www.elkan5e.com/spells/speak-with-nature)_, Turn the Unholy, and Windwalker (formerly Open Hand).
    - Fixed names that showed a rules-reference tag in the middle, such as _[Conjure Beast](https://www.elkan5e.com/spells/conjure-beast)_, Giant Insect, and _[Plant Growth](https://www.elkan5e.com/spells/plant-growth)_.
    - Removed stray hidden characters.
    - Added the Criminal and Entertainer backgrounds, and the Slayer, Swarmhost, Deceiver, Mentor, Blackguard, and Inquisitor subclasses to New Subclasses.
    - Spellbreaker's description no longer repeats Beastmaster's.
    - Uncanny Dodge is now described as Thief-only at level 6, instead of moving to level 15.
    - Added a New Spells section listing the Elkan 5e spells by level.
    - Replaced, Renamed, or Moved Spells now covers Find Steed becoming the Spirit Steed feat, Speak with Plants becoming _[Speak with Nature](https://www.elkan5e.com/spells/speak-with-nature)_, and _[Prismatic Spray](https://www.elkan5e.com/spells/prismatic-spray)_ moving to 5th level.
    - Spell Lists: _[Haste](https://www.elkan5e.com/spells/haste)_ is listed as a Bard spell instead of a Druid spell, _[Raise Dead](https://www.elkan5e.com/spells/raise-dead)_ as a Druid spell instead of a spell the Bard lost, and _[Expeditious Retreat](https://www.elkan5e.com/spells/expeditious-retreat)_ now shows its level. Removed a stray "Vicious" before _[Bane](https://www.elkan5e.com/spells/bane)_ in the Warlock list.
    - Spell Schools: _[Dancing Lights](https://www.elkan5e.com/spells/dancing-lights)_ now shows its school change (Evocation to Illusion).
    - Weapons now mention that Blowguns deal 1d4 damage and Sickles have the finesse property.
    - Armor: fixed the note on using padded and leather armor from other sources, which said "leather armor" twice.
    - Rogue changes now name Precision Attacks. Fixed typos in the Bard and Spellcasting sections.
- Fixed typos in the Feats, Conditions, Tools, and The Chimera Heresy journals.

## UI

- Added progress, preview, and exportable report interfaces for item updates, with dedicated responsive styling.
- Made skill check critical adjustments easier to spot in chat by labeling natural 1 and natural 20 adjustments on the roll.
- Added a welcome dialog with the module version and links to the changelog, website, Discord, Patreon, and Ko-fi. It can be suppressed until the next module update.
- Registered the existing skill check critical, spell scroll, language, and Draconic Toughness settings so they can be configured; hid internal migration state from the settings UI.
- Draconic Toughness now uses 13 + Charisma when enabled; disabling it restores the standard 13 + Dexterity formula.
- Added a player- and GM-accessible character build update tool for updating an actor's Elkan 5e ancestry, background, class, and subclass. It supports previewing changes and prompts for advancement choices that could not be carried over.
- Update Elkan Items:
    - Reworked the GM item update tool with separate controls for character and NPC features, items, and spells. Updates can be previewed, stopped between actors, and reviewed in a detailed report that can be exported.
    - Added support for updating content from selected active modules and the D&D system's compendiums, as well as Elkan 5e content.
    - Improved item matching for renamed content and same-named features, and made ambiguous matches, missing versions, and errors visible in the report rather than silently selecting a questionable match.
    - Added optional duplicate removal and preserved actor-specific data such as spent uses, equipped state, quantities, spell preparation, class levels, and spent hit dice during updates.

## Misc

- Requests that players send to the GM's client are now checked before the GM's client acts on them. A player can only affect actors they own or that are on the scene they're viewing, effects can only carry a name, image, origin, conditions, duration, and the "can't be targeted" change, and damage must be an amount with a known damage type. Light regions, teleports, and skill rolls requested this way are checked the same way.
- Actor and item names are escaped in dialogs and chat messages, so a name containing HTML displays as text instead of being run as part of the page. This includes the prompt to use an item on another player's turn.
- Updated development dependencies to fix reported vulnerabilities. This doesn't change the module in Foundry.

# v14.6.0.1

## Bug Fixes

- Devout now allows you to do Spellcasting Ability Wisdom
- Crawl now displays its localized label instead of the untranslated `elkan5e.movement.crawl` key.
- Level-up pickers no longer hide feats you already own or Warlock invocations based on pact filtering.
- Engineering now displays as Engineering in advancement choices.
- Fighter's starting equipment now grants one Torch (5) and one Rations (5) stack instead of repeated individual items.
- Brawler now upgrades the existing Unarmed Strike damage die to d6, while keeping Improvised Attack separate.
- Fixed level-1 saving throws not applying for Bard, Cleric, and Fighter.
- Make the spell components visible to compendium
- Siphoned and Weakened now halve damage correctly across all damage types before rounding, and preserve the correct healing and HP calculations.
- Weakened and Siphoned damage automation now runs from world status effects instead of compendium macros; _[Discorporate](https://www.elkan5e.com/spells/discorporate)_ now grants Weakened.
- Removed old reference to herbalism kit in Wizard tool

## Game Rules

- Grouped Hazards and Environmental Effects pages into separate alphabetical sections, and alphabetized the hazard links.
- Moved Ooze into alphabetical order in the Creature Types reference.

## Misc

- Removed the Legacy Tools option as it only existed for the short period. Migrated existing setting to the current Elkan tools selection.

# v14.6.0

Elkan 5e has a new version numbering scheme, so you can tell at a glance which Foundry and dnd5e versions a release is built for. In v14.6.0:

- **14** is the Foundry VTT version (v14).
- **6** is the dnd5e system version (6.x.x).
- **0** is the Elkan 5e release number for that combination.

> [!WARNING]
> This release changes a large amount of content and automation, and it may not be fully compatible with worlds and characters created on earlier versions. Back up your world before updating. After updating, use Update Elkan Items to refresh existing characters and NPCs, and re-import any items you copied from the compendiums.

## Bug Fixes

- Ancestry and ancestry feature source links now point to the [Ancestries](https://www.elkan5e.com/ancestries) page, and the Brute and Duelist links point to the Rogue page.
- The level-up spell picker no longer offers class features that are set up as spells, such as the Abjurer's Counterspell, Divine Smite, the alternative smites, Raise Companion, Primeval Awareness, Restore Familiar, Greater Mage Armor, and Reactive Barrier.
- Aasimar no longer incorrectly gain immunity to the Frightened condition.
- Effects from spells, spell scrolls, and magic items are now marked as magical, so an _[Antimagic Field](https://www.elkan5e.com/spells/antimagic-field)_ suppresses them.
- Half-speed effects slow their target again: Hamstring, Hamstring Blow, Harrying Blow, Burdening Smite, Phantom Barrage, Howling Storm, Magic Shackles, Copper Breath Weapon, _[Touch of Corrosion](https://www.elkan5e.com/spells/touch-of-corrosion)_, Torpor, and the Bullywug Hunter's Hamstring Strike. Into the Fray now gives 1.5× speed instead of doubling it.
- Vicious Wound and _[Geas](https://www.elkan5e.com/spells/geas)_ give their level of exhaustion again. Vicious Wound's level goes away when its effect ends.
- Rage's melee damage bonus, _[Bless](https://www.elkan5e.com/spells/bless)_'s weapon damage bonus, and Jarl's Shield's bonus apply again. dnd5e 6.0 ignored them.
- _[Goodberry](https://www.elkan5e.com/spells/goodberry)_ and Delayed Surge create their duration effects again. Before, creating the effect failed with an error.

## Ancestry

- Kobold: Burrowing Crawler now grants a crawl speed equal to your walking speed. Before, it only granted the 5 ft. burrow speed.
- Air, Earth, Fire, and Water Genasi can now be Small or Medium, as their descriptions say.
- Merfolk Speed now has a description.
- Halfling Nimbleness: fixed a broken difficult terrain link in the description.
- Gnome Cunning's advantage on Intelligence, Wisdom, and Charisma saves can now be cancelled by a source of disadvantage, as normal.
- Dragonborn
    - Blue and Bronze: passive features now read "Electric Resistance" and "Sonic Resistance".
    - Breath Weapon (Blue) now has 1 use per long rest, like the other colors.
    - Breath Weapon (Gold)'s repeat Constitution save now uses your breath weapon DC.
    - Breath Weapon (Green)'s save DC now uses your Charisma or Constitution modifier, whichever is higher, like the other colors.
    - Breath Weapon (Silver)'s Restrained condition now ends at the end of your next turn, as written.

## Backgrounds

- Sailor's Vigilance now offers to reroll your initiative after you roll it.
- Quiet Focus now offers to reroll after you roll a skill check that isn't a Charisma skill.
- Narrow Escape now prompts when you're missed, not only when you're hit.
- Charade now lasts until the end of your next turn, instead of the start.
- Dazzling Display is now limited to once per short rest, as its description says.

## Classes

- Every class now grants its Ability Score Improvement at levels 4, 8, 12, and 16 directly, instead of each feat granting one. You still choose a feat at those levels too. On Elkan 5e classes, the Ability Score Improvement can't be swapped for a second feat; classes from other sources still allow it. Existing characters keep the Ability Score Improvements they already got from feats.
- Fixed starting equipment choices that offered a Light Crossbow or Darts that didn't exist, or Fighter, Paladin, and Ranger bundles (Handaxes, Javelins, Shortswords) from the wrong compendium.
- Barbarian, Fighter, Monk, Paladin, Ranger, Rogue, Warchanter, and Pact Weapon now grant the Fighting Style feature, and you choose your style from it, instead of each having its own copy of the choice. Every class now gets the Fighting Style feature on its sheet, and its description now lists Mounted Combat. Existing characters keep the style they already chose.
- Fighting Style: Mounted Combat can now be chosen wherever the other fighting styles are offered: every class's Fighting Style choice, Bulwark, Pact Weapon, and the level 4+ feat choices. Champion's Improved Fighting Style and the Fighter's feat choices also offer Improved Mounted Combat.
- Several class features showed the wrong level in their requirements (for example, Shield of Will said Sorcerer 10 instead of 9). They now match the level you gain them.
- Advancement choices again hide invocations for a pact boon you don't have, and feats you already have that can't be taken twice. Neither filter ran on Foundry v14.

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Rage](https://www.elkan5e.com/barbarian#level-2) now applies a Raging status, so features that only work while raging can reliably detect it.
- [Rage](https://www.elkan5e.com/barbarian#level-2)'s damage bonus now applies to thrown weapons.
- [Mindless Rage](https://www.elkan5e.com/barbarian#level-13) now activates while raging, and adds its text to the Rage description when gained.
- [Relentless Rage](https://www.elkan5e.com/barbarian#relentless-rage) now triggers. It was skipped whenever Undead Fortitude was checked first.
- [Relentless Rage](https://www.elkan5e.com/barbarian#relentless-rage) now checks for the Raging status instead of an effect named Rage, and its rising DC resets on a long rest as well as a short rest.
- [Reckless Attack](https://www.elkan5e.com/barbarian#reckless-attack) no longer refuses to activate with a "no uses remaining" warning.
- [Barbarian's Defense](https://www.elkan5e.com/barbarian#level-1) now switches automatically between Unarmored Defense (10 + Dex + Con) and the armored formula (armor + the higher of Dex or Con, capped by the armor's Dex limit), depending on whether armor is equipped.
- [Brutal Strike](https://www.elkan5e.com/barbarian#brutal-strike): Hamstring Blow now halves flying speed too, and no longer reduces swimming speed twice.
- [Slayer](https://www.elkan5e.com/classes/barbarian/slayer)
    - [Death Haze](https://www.elkan5e.com/classes/barbarian/slayer#slayer-death-haze) now activates while raging: necrotic resistance and immunity to Drained and exhaustion. Entering rage also removes Drained and all your exhaustion.
    - [Death Curse](https://www.elkan5e.com/classes/barbarian/slayer#slayer-death-curse) now has its damage type (necrotic).
- [Swarmhost](https://www.elkan5e.com/classes/barbarian/swarmhost)
    - [Swarm Form](https://www.elkan5e.com/classes/barbarian/swarmhost#swarmhost-swarm-form) now activates while raging (condition immunities, and the flying speed at level 6).
    - [Disperse](https://www.elkan5e.com/classes/barbarian/swarmhost#swarmhost-disperse)'s reaction now triggers while raging.
- Draconic
    - Seething Blood's dragon-type dialog now lists "Electric (Blue Dragon)" instead of "Lightning (Blue Dragon)".
- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - Adding the Bloodrager subclass without the level-up window (for example from a macro or the compendium) no longer fails after you choose a Sorcerous Origin.
    - Wild Blood no longer offers a surge on _[Blink](https://www.elkan5e.com/spells/blink)_'s automatic end-of-turn rolls. Only casting a spell can surge.

**[Bard](https://www.elkan5e.com/bard)**

- [Cacophony](https://www.elkan5e.com/classes/bard/cacophony)
    - [Blasting Volume](https://www.elkan5e.com/classes/bard/cacophony#cacophony-blasting-volume) and Improved Blasting Volume now describe their damage as Sonic instead of Thunder.
    - Improved Blasting Volume now adds a fourth bardic inspiration die to Blasting Volume's damage.
- [Jester](https://www.elkan5e.com/classes/bard/jester)
    - Now grants the standard _[Vicious Mockery](https://www.elkan5e.com/spells/vicious-mockery)_ and modifies it (damage equal to your bardic inspiration die) instead of granting a separate Vicious Mockery (Jester) spell.
    - [Jester's Aspersion](https://www.elkan5e.com/classes/bard/jester#jester-jesters-aspersion) now adds its psychic damage text to the Cutting Words description when gained.
    - [Harmless Act](https://www.elkan5e.com/classes/bard/jester#jester-harmless-act) now adds its charm option to the Cutting Words and _[Vicious Mockery](https://www.elkan5e.com/spells/vicious-mockery)_ descriptions when gained.
- [Lorekeeper](https://www.elkan5e.com/classes/bard/lorekeeper)
    - Now grants _[Detect Magic](https://www.elkan5e.com/spells/detect-magic)_ and _[Identify](https://www.elkan5e.com/spells/identify)_.

**[Cleric](https://www.elkan5e.com/cleric)**

- Holy Strike (Cleric) now adds its damage on your first weapon hit each turn. It never triggered.
- [Lifebinder](https://www.elkan5e.com/classes/cleric/lifebinder)
    - [Infused Healer](https://www.elkan5e.com/classes/cleric/lifebinder#lifebinder-infused-healer) now heals you when you cast a healing spell of 1st level or higher on someone else, using the level you cast it at. Before, it only ran when you used the feature itself.
    - [Healing Overflow](https://www.elkan5e.com/classes/cleric/lifebinder#lifebinder-healing-overflow) now offers to move extra healing to another hurt creature within the spell's range (an adjacent one for touch spells). It never found the spell's details from Midi-QOL.
    - [Blessed Healing](https://www.elkan5e.com/classes/cleric/lifebinder#lifebinder-blessed-healing) now adds 2 + the spell's level to healing spells of 1st level or higher. dnd5e 6.0 has no healing bonus its effect could use, so it never applied.
- [Reaper](https://www.elkan5e.com/classes/cleric/reaper)
    - [Death Touched](https://www.elkan5e.com/classes/cleric/reaper#reaper-death-touched) now grants resistance to necrotic or poison damage. It granted neither.
- [Deceiver](https://www.elkan5e.com/classes/cleric/deceiver)
    - [Shadow Refuge](https://www.elkan5e.com/classes/cleric/deceiver#deceiver-shadow-refuge) now shows a reminder when you spend a spell slot on an illusion spell of 1st level or higher, telling you how many temporary hit points it can grant (2d6 per slot level). Before, the reminder never appeared.
    - [Trickster's Misdirection](https://www.elkan5e.com/classes/cleric/deceiver#deceiver-tricksters-misdirection) now deals its damage (from the Deceiver's scale value) and recovers its uses on a long rest.

**[Druid](https://www.elkan5e.com/druid)**

- [Chthonic](https://www.elkan5e.com/classes/druid/chthonic)
    - Now grants the _[Invisibility](https://www.elkan5e.com/spells/invisibility)_ spell.
    - [Malignant Shroud](https://www.elkan5e.com/classes/druid/chthonic#chthonic-malignant-shroud) no longer tries to give its target an item that no longer exists. Its retaliation damage is used from the feature's damage activity.
- [Earthshaker](https://www.elkan5e.com/classes/druid/earthshaker)
    - [Quake](https://www.elkan5e.com/classes/druid/earthshaker#earthshaker-quake)'s push option now triggers correctly.
    - [Ride the Mountain](https://www.elkan5e.com/classes/druid/earthshaker#earthshaker-ride-the-mountain) now grants Move Self (30 ft.) and Move Ally (15 ft.) teleport activities to Quake and Shield of the Crags, and its identifier no longer conflicts with Quake.
    - [Shield of the Crags](https://www.elkan5e.com/classes/druid/earthshaker#earthshaker-shield-of-the-crags) now grants temporary hit points instead of healing, and half your druid level is now rounded down.
    - [Earth's Favored](https://www.elkan5e.com/classes/druid/earthshaker#earthshaker-earths-favored) now adds its self-use benefits to the Shield of the Crags description when gained.
    - [Aspect of the Mountain](https://www.elkan5e.com/classes/druid/earthshaker#earthshaker-aspect-of-the-mountain) now grants immunity to the Petrified condition, and grants _[Meld into Stone](https://www.elkan5e.com/spells/meld-into-stone)_.
- [Wild Shape](https://www.elkan5e.com/druid#wild-shape)
    - Shifting Sands is automated: at the end of your turn you're asked which ally in its area to move, and that ally's owner places it up to 30 ft. away through the ground.
    - Twisted Terrain now uses the system's Difficult Terrain region behavior instead of an active effect that halved speed.
    - Howling Storm affects every creature in the storm while they're inside. Before, it only affected enemies.
    - Lurking Fog's heavily obscured area also blinds creatures inside, like _[Fog Cloud](https://www.elkan5e.com/spells/fog-cloud)_. Creatures no longer stay heavily obscured after leaving it, and the fog no longer applies its effects twice.

**[Fighter](https://www.elkan5e.com/fighter)**

- [Extra Attack (3 Attacks)](https://www.elkan5e.com/fighter#extra-attack-3-attacks) and Extra Attack (4 Attacks) now update the Extra Attack description when gained.
- [Single Weapon Fighting](https://www.elkan5e.com/fighter#single-weapon-fighting) and [Improved Single Weapon Fighting](https://www.elkan5e.com/feats/improved-single-weapon-fighting) now only add their damage bonus to melee attacks (not thrown or spell attacks) while you're fighting with a single weapon: a manufactured weapon when it's the only weapon you have equipped, or an unarmed strike or natural weapon when you have no manufactured weapons equipped.
- [Fighting Style: Mounted Combat](https://www.elkan5e.com/feats/fighting-style)'s incapacitated reference no longer applies the condition when clicked.
- Combat Maneuvers
    - [Parry](https://www.elkan5e.com/feats/parry) and [Powerful Attack](https://www.elkan5e.com/feats/powerful-attack) effects now last 1 turn instead of having no duration.
- [Battlemaster](https://www.elkan5e.com/fighter#battlemaster)
    - Now has an Enchant activity: use it on your chosen maneuver to remove its limited uses and its use consumption, and add a note to its description.
- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - [Commander's Strike](https://www.elkan5e.com/classes/fighter/commander#commander-commanders-strike): fixed a missing space in its description.
    - [Persistent Leader](https://www.elkan5e.com/classes/fighter/commander#commander-persistent-leader) now grants its activity to Second Wind and adds its text to the Second Wind description when gained.
    - [Rallying Surge](https://www.elkan5e.com/classes/fighter/commander#commander-rallying-surge) now adds its text to the Action Surge description when gained, and no longer shows a notification when you use Second Wind.
- [Spellsword](https://www.elkan5e.com/classes/fighter/spellsword)
    - [Spellsurge](https://www.elkan5e.com/classes/fighter/spellsword#spellsword-spellsurge) now adds its text to the Action Surge description when gained.
    - Spellsword (Warlock) now gets Improved Spellstrike at level 10 and Rapid Warding at level 14. They were swapped.
- [Bulwark](https://www.elkan5e.com/classes/fighter/bulwark)
    - [Solidify Defenses](https://www.elkan5e.com/classes/fighter/bulwark#bulwark-solidify-defenses): the temporary hit points (half your fighter level) are now rounded down.
    - [Solidify Defenses](https://www.elkan5e.com/classes/fighter/bulwark#bulwark-solidify-defenses) now adds its text to the Iron Wall description when gained.
- [Champion](https://www.elkan5e.com/classes/fighter/champion)
    - Improved Fighting Styles now require their base Fighting Style in Foundry (for example, [Improved Archery](https://www.elkan5e.com/feats/improved-archery) requires [Fighting Style: Archery](https://www.elkan5e.com/feats/fighting-style)).
    - [Improved Critical](https://www.elkan5e.com/classes/fighter/champion#champion-improved-critical) now sets your critical hit range to 19–20 without stacking incorrectly with other critical range effects, and critical hits with attacks now roll three times the damage dice instead of two.
    - [Keen Strikes](https://www.elkan5e.com/classes/fighter/champion#champion-keen-strikes) now rolls its extra d10s (1 at level 3, 2 at level 14).
    - Fixed the Survivor link in the Champion progression table, which pointed to another module's compendium.

**[Monk](https://www.elkan5e.com/monk)**

- Monks now get the standard Unarmed Strike instead of a separate Unarmed Strike (Monk) weapon. Martial Arts now upgrades Unarmed Strike with your Martial Arts die and the finesse and light properties.
- [Flurry of Blows](https://www.elkan5e.com/monk#flurry-of-blows), Deflect Attack, and Quivering Palm now link to the standard Unarmed Strike.
- [Ki-Empowered Strikes](https://www.elkan5e.com/monk#ki-empowered-strikes) is now a feature that makes your Unarmed Strike magical, adamantine, cold iron, and silver, instead of a separate weapon.
- [Patient Defense](https://www.elkan5e.com/monk#patient-defense) now applies the Dodging status.
- [Purity of Body](https://www.elkan5e.com/monk#purity-of-body) now grants immunity to the Diseased and Poisoned conditions and to poison damage.
- [Stillness of Mind](https://www.elkan5e.com/monk#stillness-of-mind) is now automated: using it ends a charmed, confused, frightened, or goaded effect on you (you pick which one if there are several). At the start of your turn, you're asked whether to use it if you have one of those conditions.
- [Mentor](https://www.elkan5e.com/classes/monk/mentor)
    - [Guiding Spirit](https://www.elkan5e.com/classes/monk/mentor#mentor-guiding-spirit) now adds its ally option to the Flurry of Blows, Step of the Wind, and Patient Defense descriptions when gained.
    - [Inspire Greatness](https://www.elkan5e.com/classes/monk/mentor#mentor-inspire-greatness) and Lend Expertise now link to the short rest, long rest, and expertise rules.
- [Shadowdancer](https://www.elkan5e.com/classes/monk/shadowdancer)
    - [Empty Body](https://www.elkan5e.com/classes/monk/shadowdancer#shadowdancer-empty-body) now grants its activity to Meld with Shadows and Hijack Shadow instead of using a script prompt.
    - [Shadow Form](https://www.elkan5e.com/classes/monk/shadowdancer#shadowdancer-shadow-form)'s invisible reference no longer applies the condition when clicked.
    - [Eyes of Shade](https://www.elkan5e.com/classes/monk/shadowdancer#shadowdancer-eyes-of-shade) now adds 60 ft. to your darkvision if you already have it, instead of only raising it to 60 ft. It also now lets you see through magical darkness, such as the _[Darkness](https://www.elkan5e.com/spells/darkness)_ spell, within your darkvision range.
    - [Meld with Shadows](https://www.elkan5e.com/classes/monk/shadowdancer#shadowdancer-meld-with-shadows) and Hijack Shadow now only end at the end of your turn if you made an attack roll or cast a spell. They used to end at the end of every turn.
- [Windwalker](https://www.elkan5e.com/classes/monk/windwalker)
    - [Repulsion Wave](https://www.elkan5e.com/classes/monk/windwalker#windwalker-repulsion-wave) now grants a multi-target version of Sweep to Sweep when gained.
    - [Twin Currents](https://www.elkan5e.com/classes/monk/windwalker#windwalker-twin-currents) now grants its activity to Step of the Wind, its identifier is no longer a placeholder, its requirement now reads Windwalker 3 instead of Open Hand 3, and it now lists Elkan 5e as its source.
    - [Draw Energy](https://www.elkan5e.com/classes/monk/windwalker#windwalker-draw-energy) is now a bonus action, as written.
- [Elementalist](https://www.elkan5e.com/classes/monk/elementalist)
    - Fixed errors when switching elements.
    - [Elemental Attunement](https://www.elkan5e.com/classes/monk/elementalist#elementalist-elemental-attunement) now works on unlinked tokens, and switching to another element keeps the new attunement. Before, switching removed both attunements and their items.
    - [Deflect Elements](https://www.elkan5e.com/classes/monk/elementalist#elementalist-deflect-elements) now spends 2 Ki as its description states, instead of 1, and its effect lasts 1 turn instead of 7 seconds.
    - _[Fireball (4 Ki)](https://www.elkan5e.com/spells/fireball)_, _[Fly (4 Ki)](https://www.elkan5e.com/spells/fly)_, _[Rock Blast (4 Ki)](https://www.elkan5e.com/spells/rock-blast)_, and _[Sleet Storm (4 Ki)](https://www.elkan5e.com/spells/sleet-storm)_ no longer also try to consume a spell slot on top of their Ki cost.
    - _[Burning Hands](https://www.elkan5e.com/spells/burning-hands)_ (1/2/3 Ki) and _[Thunderwave](https://www.elkan5e.com/spells/thunderwave)_ (1/2/3 Ki) are magical again, and _[Thunderwave](https://www.elkan5e.com/spells/thunderwave)_ now forces a Constitution save.
    - _[Gentle Current (2 Ki)](https://www.elkan5e.com/spells/gentle-current)_ and _[Gentle Current (3 Ki)](https://www.elkan5e.com/spells/gentle-current)_ now target 2 and 3 allies respectively, instead of 1.
    - _[False Life (3 Ki)](https://www.elkan5e.com/spells/false-life)_ is instantaneous again, instead of lasting 1 hour.
    - _[Rock Blast (4 Ki)](https://www.elkan5e.com/spells/rock-blast)_'s Dexterity save is clickable again.

**[Paladin](https://www.elkan5e.com/paladin)**

- [Divine Smite](https://www.elkan5e.com/paladin#divine-smite)'s extra damage against certain creature types now has its damage type (radiant).
- Elemental Smite can now be chosen at levels 5, 9, and 13, like the other level 2 smite options. Before, it was only offered at level 2.
- [Aura of Courage](https://www.elkan5e.com/paladin#aura-of-courage)'s Frightened, Petrified, and Unconscious references no longer apply the condition when clicked.
- [Aura of Courage](https://www.elkan5e.com/paladin#aura-of-courage), Aura of Protection, Aura of Devotion, and Aura of Revelation now stop working while you're Petrified or Unconscious.
- [Cleansing Touch](https://www.elkan5e.com/paladin#cleansing-touch) now grants its activities to Lay on Hands and adds its text to the Lay on Hands description when gained.
- [Cleansing Touch](https://www.elkan5e.com/paladin#cleansing-touch) is now automated: cleansing removes the Poisoned condition from your target, and spending 10 or more Lay on Hands points at once (healing or cleansing) also ends Drained. Diseases still need to be removed by hand.
- [Avenger](https://www.elkan5e.com/classes/paladin/avenger)
    - [Commanding Challenge](https://www.elkan5e.com/paladin#commanding-challenge)'s incapacitated reference no longer applies the condition when clicked.
    - [Avenger's Vow](https://www.elkan5e.com/classes/paladin/avenger#avenger-avengers-vow) now grants its activity (and its effect) to Commanding Challenge, Avenger's Leap, and Searing Retribution, and adds its text to their descriptions when gained.
- [Blackguard](https://www.elkan5e.com/classes/paladin/blackguard)
    - [Aura of Corruption](https://www.elkan5e.com/classes/paladin/blackguard#blackguard-aura-of-corruption) now has an effect that makes a creature unable to regain hit points or gain temporary hit points. Apply it to enemies within the aura.
    - [Strickening Gaze](https://www.elkan5e.com/classes/paladin/blackguard#blackguard-strickening-gaze) is now automated: when creatures within 120 ft. fail a saving throw against your spell or smite, you're asked whether to spend a use to give one of them 1 level of exhaustion. It now adds a real exhaustion level, which rests reduce as normal, instead of a permanent effect.
- [Inquisitor](https://www.elkan5e.com/classes/paladin/inquisitor)
    - [Master Seeker](https://www.elkan5e.com/classes/paladin/inquisitor#inquisitor-master-seeker) now grants psychic resistance through a Trait advancement, so it shows on the character sheet, and it's no longer marked as Magical.
    - [Aura of Revelation](https://www.elkan5e.com/paladin#aura-of-revelation)'s identifier was a copy of Aura of Courage's; it's now `aura-of-revelation`.
- [Paragon](https://www.elkan5e.com/classes/paladin/paragon)
    - [Aura of Devotion](https://www.elkan5e.com/classes/paladin/paragon#paragon-aura-of-devotion) now grants immunity to Charmed and Goaded, as described. It granted Blinded immunity instead.
    - Purity of Body and Purity of Spirit now use dnd5e's own saving throw advantage instead of Midi-QOL flags, so they work without Midi-QOL, and a source of disadvantage now cancels it out as normal.
    - Holy Nimbus now has its 30 ft. area size set, and deals half damage on a successful save instead of none.

**[Ranger](https://www.elkan5e.com/ranger)**

- Rangers now get Natural Tracker at level 1. It now makes you ignore nonmagical difficult terrain, and its requirement reads "Ranger 1" instead of "Elkan Ranger 1".
- [Mark for Death](https://www.elkan5e.com/ranger#mark-for-death)'s extra damage now works, and only applies to weapon attacks.
- [Mark for Death](https://www.elkan5e.com/ranger#mark-for-death)'s die now becomes a d8 at ranger level 9, as the Ranger Progression Table shows, instead of incorrectly at level 8.
- [Mark for Death](https://www.elkan5e.com/ranger#mark-for-death)'s Mark and Move Mark activities now place the mark on the target creature instead of on you. Marking a new creature removes your mark from the previous one, so you only have one marked target at a time.
- [Mark for Death](https://www.elkan5e.com/ranger#mark-for-death) can mark any creature you target, not only hostile ones. The ranger's passive damage effect is now named Mark for Death (Damage), so it's no longer mistaken for the mark itself.
- [Precise Hunter](https://www.elkan5e.com/ranger#precise-hunter) now adds its text to the Mark for Death description when gained, and its advantage only applies against creatures you marked, not creatures marked by another ranger.
- [Unrelenting Focus](https://www.elkan5e.com/ranger#unrelenting-focus) now works: while you aren't using Mark for Death or another ranger mark, your weapon attacks deal your Mark for Death damage, in the weapon's own damage type, doubling on a crit.
- [Mark for Death](https://www.elkan5e.com/ranger#mark-for-death), [Mark of Affliction](https://www.elkan5e.com/feats/mark-of-affliction), and [Mark of Thorns](https://www.elkan5e.com/feats/mark-of-thorns) now give you a "rangerMark" status while you're using them, which is how Unrelenting Focus knows you're using a mark. Mark for Death adds a "Mark for Death (Hunting)" effect on you for this.
- [Tireless](https://www.elkan5e.com/ranger#tireless) now removes one level of exhaustion when used, if you have any.
- [Mark of Thorns](https://www.elkan5e.com/feats/mark-of-thorns) now deals its piercing damage to the creature that hit your marked ally. It failed with an error.
- [Beastmaster](https://www.elkan5e.com/classes/ranger/beastmaster)
    - Animal companions' armor class is at least 10 + proficiency bonus again (higher natural armor is kept).
    - [Raise Companion](https://www.elkan5e.com/classes/ranger/beastmaster#beastmaster-raise-companion) restores the companion's hit points (15 × your ranger level). Before, it restored 1.
    - The companion's maximum hit points and Predator's Instinct now scale with its level.
    - [Predator's Instinct](https://www.elkan5e.com/classes/ranger/beastmaster#beastmaster-predators-instinct) adds the Mark for Death die to the companion's attack hits automatically while its beastmaster's Mark for Death is active.
    - The new Activate Predator's Instinct option on the Animal Companion feature turns on Predator's Instinct by hand. It applies Predator's Instinct (Active) to the ranger for 1 minute, in case the companion's bonus didn't start with Mark for Death.
    - Flying companions now get Companion Attack at level 3, Predator's Instinct at level 6, and Companion's Extra Attack at level 11, like other companions.
    - [Predator's Instinct](https://www.elkan5e.com/classes/ranger/beastmaster#beastmaster-predators-instinct) is no longer granted twice. It's granted at level 6, as written.
- [Hunter](https://www.elkan5e.com/classes/ranger/hunter)
    - Horde Breaker no longer refuses to activate with a "no uses remaining" warning.
- [Spellbreaker](https://www.elkan5e.com/classes/ranger/spellbreaker)
    - [Magic Shackles](https://www.elkan5e.com/classes/ranger/spellbreaker#spellbreaker-magic-shackles) now halves all of the target's speeds (fly speed was never reduced), rolls its repeat save, and lasts 1 minute.

**[Rogue](https://www.elkan5e.com/rogue)**

- [Mystic Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster) Spellcasting no longer has an empty saving throw activity that failed with an error when used.
- [Elusive](https://www.elkan5e.com/rogue#elusive) is now automated: creatures that would have advantage on attack rolls against you roll normally, unless you're incapacitated, paralyzed, petrified, stunned, or unconscious.
- [Sneak Attack](https://www.elkan5e.com/rogue#sneak-attack) works again. It adds its damage to the weapon's damage roll, in the weapon's damage type, and the dice double on a critical hit. If you have precision attacks, you choose between Sneak Attack, one of your precision attacks, or not using it. A precision attack rolls its own save and damage against the target. Heavy melee weapons can't Sneak Attack, and allies within 5 ft. of the target must not be incapacitated. Once you Sneak Attack, you can't again until your next turn starts.
- Hamstring and Hamstring (Mystic) now force a Dexterity save, as their descriptions say, instead of a Constitution save.
- [Assassin](https://www.elkan5e.com/classes/rogue/assassin)
    - [Assassin's Reflexes](https://www.elkan5e.com/classes/rogue/assassin#assassin-assassins-reflexes) now links to the Surprised condition instead of the Surprise rule, and clicking it doesn't apply the condition.
    - [Assassin's Reflexes](https://www.elkan5e.com/classes/rogue/assassin#assassin-assassins-reflexes) is now automated: when combat starts, each assassin who isn't Surprised gets a second turn at their initiative minus 10. The extra turn is removed when round 2 begins.
    - [Finishing Blow](https://www.elkan5e.com/classes/rogue/assassin#assassin-finishing-blow) now prompts you when your weapon attack leaves a creature with 10 hit points or fewer, and reduces it to 0 hit points if you accept. Once per turn.
- [Brute](https://www.elkan5e.com/classes/rogue/brute)
    - [Brutal Fighting](https://www.elkan5e.com/classes/rogue/brute#brute-brutal-fighting) and Enforcer's Training's grappled references no longer apply the condition when clicked.
    - Overpowering Opportunist now has working Push and Grapple activities (copied from Standard Actions) as bonus actions.
    - [Brutal Fighting](https://www.elkan5e.com/classes/rogue/brute#brute-brutal-fighting) now adds its text to Standard Actions and Overpowering Opportunist when gained, and prompts you to deal its damage after you win a shove or grapple contest.
    - [Swift and Brutal](https://www.elkan5e.com/classes/rogue/brute#brute-swift-and-brutal) now adds its text to the Cunning Action description when gained.
    - [Enforcer's Training](https://www.elkan5e.com/classes/rogue/brute#brute-enforcers-training) now adds its text to the Sneak Attack description when gained, and Sneak Attack works against creatures you're grappling.
- [Duelist](https://www.elkan5e.com/classes/rogue/duelist)
    - [Close the Gap](https://www.elkan5e.com/classes/rogue/duelist#duelist-close-the-gap) now recovers its uses on a long rest.
    - [Lethal Opening](https://www.elkan5e.com/classes/rogue/duelist#duelist-lethal-opening) now links to the Opportunity Attacks rule.
    - [Lethal Opening](https://www.elkan5e.com/classes/rogue/duelist#duelist-lethal-opening) now adds its text to the Sneak Attack description when gained, and Sneak Attack works with your attacks of opportunity (any melee weapon attack you make outside your own turn).
    - [Light on the Feet](https://www.elkan5e.com/classes/rogue/duelist#duelist-light-on-the-feet)'s +1 AC and +10 ft. speed now only apply while you aren't wearing medium or heavy armor.
- [Mystic Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster)
    - [Devastating Spells](https://www.elkan5e.com/classes/rogue/mystic-trickster#mystic-trickster-devastating-spells) now adds its text to the Devastating Cantrips description when gained.
    - [Master Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster#mystic-trickster-master-trickster) now adds its text to the Magic Trickery description when gained.
    - Mystic Trickster (Cleric, Druid, and Wizard): the Magical Precision choice now offers the Mystic precision attacks. Before, it was empty.
- [Thief](https://www.elkan5e.com/classes/rogue/thief)
    - [Multitasking](https://www.elkan5e.com/classes/rogue/thief#thief-multitasking) now adds its text to the Cunning Action description when gained.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Seeking Spell now spends sorcery points.
- Fire, Water, Air, and Earth Savant
    - Empowered Cantrips now grants the standard cantrips and modifies them to use the larger damage die (or the d6 bonus for Resistance), instead of granting separate "(Savant)" copies.
    - Fire Savant's progression table now links _[Fire Bolt](https://www.elkan5e.com/spells/fire-bolt)_ (it linked _[Sacred Flame](https://www.elkan5e.com/spells/sacred-flame)_ twice).
    - Water Savant now gets Ascendant Water at level 10. Before, it got Ascendant Fire.
    - Elemental Infusion now asks, when you roll damage for a spell that doesn't deal necrotic, poison, or psychic damage, whether you want to infuse it. Pick one of your savant's two damage types to spend 1 sorcery point and change the spell's damage to that type. It doesn't ask for healing or for untyped rolls such as _[Blink](https://www.elkan5e.com/spells/blink)_'s d20.
    - Volatile Current, Fault Line, Wreathing Flames, and Relentless Tides now show a message after one of your spells deals a damage type that triggers them, saying whether you can still use them this turn.
    - Wreathing Flames' ongoing fire damage now rolls correctly.
    - Relentless Tides' ongoing damage is now 1d6, matching its description, and ends after 1 minute instead of lasting until removed.
- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage)
    - [Avert Disaster](https://www.elkan5e.com/classes/sorcerer/wild-mage#wild-mage-avert-disaster) now recovers its uses on a long rest.
    - Wild Surge Table Lv. 10 can now be rolled. It had no formula.
    - Wild surge results now show their text, and Delayed Surge stores the surge you rolled. Before, Delayed Surge stored an empty surge.
    - The surge dialog no longer fails when you have Avert Disaster but not Delayed Surge.

**[Warlock](https://www.elkan5e.com/warlock)**

- Warlock spell slots are now regular spell slots. A multiclass Warlock adds their Pact Magic slots to the slots from their other classes, as Pact Magic describes, instead of keeping a separate set of Warlock slots. Warlock spells can be cast with any of these slots. Existing characters' warlock spells are updated when a GM loads the world.
- [Pact Magic](https://www.elkan5e.com/warlock#pact-magic)'s spell table now shows the Warlock's actual spell slots and spells known. Before, it listed the full-caster slots and the old spells known numbers.
- The Warlock's 11th-level spell choice now uses Charisma. Before, it used Intelligence.
- The Warlock's 13th-level spell choice now offers 7th-level warlock spells. Before, it offered spells of any level from any class.
- Misty Visions and Whispers of the Grave now grant _[Silent Image](https://www.elkan5e.com/spells/silent-image)_ and _[Speak with Dead](https://www.elkan5e.com/spells/speak-with-dead)_ as at-will spells, as written. Before, casting them spent a spell slot.
- [Eldritch Spear](https://www.elkan5e.com/invocations/eldritch-spear) now sets Eldritch Blast's range to 300 ft. when gained.
- [Lifedrinker (Warrior)](https://www.elkan5e.com/invocations/lifedrinker) now sets Thirsting Weapon to 3 uses per short rest when gained.
- Thirsting Weapon now grants its healing activity to Pact Weapon and adds its text to the Pact Weapon description when gained.
- [Eldritch Weapon (Warrior)](https://www.elkan5e.com/invocations/eldritch-weapon) now makes the weapon use Charisma. This works on weapons with a standard attack activity (all mundane weapons and most magic ones); a few special magic weapons with their own attack setup aren't affected.
- [Repelling Blast](https://www.elkan5e.com/invocations/repelling-blast)'s attack now pushes the creature 10 ft. away from you when it hits, once per turn. It also grants the Repelling Blast attack to Eldritch Blast and adds its text to the Eldritch Blast description when gained, so you can choose it in place of a normal blast.
- [Implant Suggestion](https://www.elkan5e.com/invocations/implant-suggestion) now adds its modifications to the _[Suggestion](https://www.elkan5e.com/spells/suggestion)_ spell's description when gained, and no longer has a broken effect.
- [Sculptor of Flesh](https://www.elkan5e.com/invocations/sculptor-of-flesh) now modifies _[Alter Self](https://www.elkan5e.com/spells/alter-self)_ to affect up to 5 willing creatures within 10 ft., and adds its text to the description.
- [Master of Myriad Forms](https://www.elkan5e.com/invocations/master-of-myriad-forms) now makes _[Alter Self](https://www.elkan5e.com/spells/alter-self)_ castable without a spell slot and adds its text to the description, instead of having its own separate cast activity.
- [Fiendish Sight](https://www.elkan5e.com/invocations/fiendish-sight) now lets you see through magical darkness, such as the _[Darkness](https://www.elkan5e.com/spells/darkness)_ spell, within your darkvision range.
- [Pact of the Chain](https://www.elkan5e.com/warlock#pact-of-the-chain) and Pact of the Tome no longer also create their item through an effect. They already grant it through their advancement, so you could end up with two.
- [Pact of the Chain](https://www.elkan5e.com/warlock#pact-of-the-chain): your chained familiar's bonus hit points now apply, and you can summon a sprite, as the description says.
- [Dreamweaver](https://www.elkan5e.com/classes/warlock/dreamweaver)
    - [Twisted Visions](https://www.elkan5e.com/classes/warlock/dreamweaver#dreamweaver-twisted-visions) now forces a Wisdom save instead of none, grants its activity to Misty Misdirect, and adds its text to the Misty Misdirect description when gained.
    - [Blessing of the Dreamer](https://www.elkan5e.com/classes/warlock/dreamweaver#dreamweaver-blessing-of-the-dreamer) now gives you advantage on saves against effects that charm, frighten, or curse you (Midi-QOL), the same way Dwarven Resilience handles poison.
    - [Power of Love and Fear](https://www.elkan5e.com/classes/warlock/dreamweaver#dreamweaver-power-of-love-and-fear) now asks, before creatures roll their Wisdom save against one of your spells of 1st level or higher, whether to charm or frighten those who fail. Creatures that fail then get the condition automatically: for 1 round if the spell is instantaneous, otherwise 1 minute.
- Hellcaller
    - Dark One's Blessing now adds 1d4 fire damage to your existing Eldritch Blast while it's active, instead of giving you a separate Eldritch Blast [Dark One's Blessing]. That item stays in the compendium so existing links keep working.
- [Radiant Servant](https://www.elkan5e.com/classes/warlock/radiant-servant)
    - [Imbue Light](https://www.elkan5e.com/classes/warlock/radiant-servant#radiant-servant-imbue-light) now modifies your Eldritch Blast so you can choose radiant damage instead of force, instead of granting a separate radiant Eldritch Blast attack. The feature is renamed "Imbue Light (Eldritch Blast)".
    - [Imbue Light](https://www.elkan5e.com/classes/warlock/radiant-servant#radiant-servant-imbue-light) (Enchant Weapon) now makes the weapon deal radiant damage. "Radiant" was misspelled.

**[Wizard](https://www.elkan5e.com/wizard)**

- [Abjurer](https://www.elkan5e.com/classes/wizard/abjurer)
    - [Counterspell](https://www.elkan5e.com/classes/wizard/abjurer#abjurer-counterspell) is now a reaction, matching its description.
    - [Reactive Barrier](https://www.elkan5e.com/classes/wizard/abjurer#abjurer-reactive-barrier) now gives its target +3 to AC for 1 round, +1 per slot level above 1st (max +5). Its effect called a macro that no longer exists.
- [Illusionist](https://www.elkan5e.com/classes/wizard/illusionist)
    - Now grants the standard _[Silent Image](https://www.elkan5e.com/spells/silent-image)_ instead of an outdated Silent Image (Illusionist) copy.
- [Evoker](https://www.elkan5e.com/classes/wizard/evoker)
    - [Overchannel](https://www.elkan5e.com/classes/wizard/evoker#evoker-overchannel)'s activity now applies its Overchannel effect to you directly, instead of a script creating it.
    - [Overchannel](https://www.elkan5e.com/classes/wizard/evoker#evoker-overchannel) now maximizes the spell's damage. Before, the damage was rolled normally and only the backlash applied.
    - [Overchannel](https://www.elkan5e.com/classes/wizard/evoker#evoker-overchannel) keeps a critical hit's extra dice when it maximizes the damage.
    - [Overchannel](https://www.elkan5e.com/classes/wizard/evoker#evoker-overchannel)'s backlash and its 5th-level limit use the level you cast the spell at.
- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - [Soul Conduit](https://www.elkan5e.com/classes/wizard/necromancer#necromancer-soul-conduit) now shows a reminder when you cast a necromancy spell of 1st level or higher, telling you how many hit points it can restore to your graveguard. Before, the reminder never appeared.
    - [Necromantic Surge](https://www.elkan5e.com/classes/wizard/necromancer#necromancer-necromantic-surge) now triggers when you target yourself with a necromancy spell of 3rd level or higher.
    - [Necromantic Surge](https://www.elkan5e.com/classes/wizard/necromancer#necromancer-necromantic-surge) and Soul Conduit use the level you cast the spell at, so upcasting counts.

## Creatures

- Familiars, beast companions, and summoned creatures (including _[Animate Dead](https://www.elkan5e.com/spells/animate-dead)_'s skeletons and zombies) now come from the Summoned Creatures compendium, which has new Beasts and Familiars folders. The Creatures compendium is now hidden from players.
- Familiars from _[Find Familiar](https://www.elkan5e.com/spells/find-familiar)_ and Pact of the Chain have an armor class of exactly 10 + proficiency bonus. Before, this wasn't applied.
- Lobber: Spit Acid no longer tries to trigger a saving throw activity it doesn't have.
- Scorpion and Spider: the Sting's poison save now uses Constitution (DC 10), as written, and its repeat save has a DC.
- Sprite: Heart Sight's Charisma save now has its DC of 10.
- Crocolisk: Poison Gaze has its own description again, and its repeat save uses Constitution. It shared an identifier with Sandwalker and Water Retention, so syncing creature features kept replacing its description with theirs.
- Efreeti: casts Elkan's _[Wall of Fire](https://www.elkan5e.com/spells/wall-of-fire)_ instead of the dnd5e version.
- Ogre Mage: _[Haste](https://www.elkan5e.com/spells/haste)_ now hastes its target.
- Mutant Wizard: _[Rend the Veil](https://www.elkan5e.com/spells/rend-the-veil)_ now rolls its repeat save and frightens creatures that fail the Wisdom save, and the Mutant Wizard now casts with Intelligence.
- Raven: no longer starts with more hit points than its maximum.
- Effects that only marked a condition through the old Combat Utility Belt module now apply the condition: grapples (Slam, the zombies, Green Slime), Prone (Sabercat, Zombie Brute), Poisoned (Zombie Plague Carrier), Charmed and Invisible (Deceiver), Incapacitated (Green Slime), and Stunned (Enlightened Monk).
- Radiant Archer: Flash Bolt now blinds its target. Before, it used a status from the Condition Lab & Triggler module.
- Bullywug, Bullywug Champion, and Bullywug Hunter can be placed on a scene again. They had no art, which stopped their tokens from being created.
- Undead Fortitude now tells attacks apart from saves on dnd5e 6.0.
- Ice Walk now ignores difficult terrain made of ice or snow. Before, the benefit was only in the description.
- Scent of Blood is now once per turn instead of a reaction.
- Damage on a successful save now matches the description: Cloud of Insects, Noxious Miasma, Thunderclap, and Freezing Burst deal half damage, and Mark of Sacrifice, Toxic Regeneration, and Throw Target deal none. Throw Target's damage is now bludgeoning.
- Effects now last as long as their descriptions say. Noxious Miasma, Freezing Burst, Slowing Breath, Scorching Sands, and Cloud of Insects last until the end of the target's next turn. Web Bolt and Venomous Spew last until the start of the creature's next turn. Mark of Sacrifice lasts until the end of the creature's next turn, not 1 minute. Thunderclap's Deafened and Stench's Poisoned no longer end after a single turn.
- Fixed Noxious Miasma's −2 AC penalty not applying.
- Slowing Breath now stops its target from taking reactions, as written.
- Cloud of Insects now gives disadvantage on concentration saves, and Vampire Weakness now gives disadvantage on attack rolls and ability checks in sunlight. Before, both effects were empty.
- Bloodied Fury now gives advantage while the creature itself is Bloodied. Before, it checked whether its target was Bloodied.
- Sunlight Sensitivity now gives disadvantage on ability checks in sunlight, as well as attack rolls. Before, the ability check half used a key Midi-QOL didn't recognize.
- Topple now uses a Dexterity save and knocks the target Prone.
- Volatile Creation now gives the Poisoned condition and rolls its repeat save.
- Paralyzing Breath now rolls its repeat save.
- Petrifying Gaze's repeat save no longer logs an error every turn, and stops after one failure so the Second Save can petrify.
- Flammable deals its fire damage at the end of the creature's turn, as written.
- Frightful Presence applies the Frightened condition; it used a status from an old module.
- Deflect Missiles reduces the damage by 10, as written. Before, it used a monk's Martial Arts die, which creatures don't have.
- Leap's range is 20 ft., as written. Before, it was 30 ft.
- Keen Hearing and Keen Hearing and Sight now show their own names on their effects.
- Fey Ancestry now gives advantage on saves against being Charmed (Midi-QOL). Before, the benefit was only in the description.

## Equipment

- Renamed remaining Lightning and Thunder references to Electric and Sonic: Ring of Electric Resistance and Ring of Sonic Resistance, Dragon Scale Mail, Armor of Resistance, Javelin of Lightning, Ring of Shooting Stars (Lightning Spheres), and Thunderous Greatclub.
- Re-added [Flail](https://www.elkan5e.com/items/flail), [Trident](https://www.elkan5e.com/items/trident), and [War Pick](https://www.elkan5e.com/items/war-pick). Each uses the proficiency and stats of the weapon it was originally merged into: Flail (Martial, matches [Warhammer](https://www.elkan5e.com/items/warhammer)), Trident (Simple, matches [Spear](https://www.elkan5e.com/items/spear)), and War Pick (Martial, matches [Morningstar](https://www.elkan5e.com/items/morningstar)).
- Restored the Light Crossbow, which had been removed by mistake.
- Gem of Seeing now gives truesight. A typo in its effect meant it did nothing.
- Liquid Fire sets the target Burning (with the Burning condition's damage and put-out action), and a successful save takes no damage.
- Scorpion Poison's repeat save to end the Poisoned condition now forces a DC 10 Constitution save instead of none.
- Walking Boots now ignore difficult terrain while attuned. Before, the benefit was only in the description.
- Potion of Climbing now gives advantage on Athletics checks, as written. Before, it gave advantage on death saves.
- Fixed items that refused to activate because they spent uses they didn't have: Scorpion Poison, Potion of Detect Thoughts, Potion of True Seeing, Iron Flask, and Wind Fan. The Dragon Orb now has its 7 charges, regaining 1d4+3 at dawn.
- Ball Bearings now knock creatures prone on a failed save.
- Damage on a successful save now matches the description: Caltrops and Pale Tincture deal none, and a Bead of Force deals half.
- Activation now matches the description: Basic Poison, Necklace of Prayer Beads, and Boots of Speed are bonus actions. Pipes of the Sewers, and drinking a Potion of Climbing, Diminution, or Mind Reading, are actions, like other potions.
- The Handaxe and Staff of Thunder and Lightning no longer add an empty damage term to their damage rolls.
- Necklace of Adaptation and Periapt of Health now give advantage on saves against being Poisoned (Midi-QOL). Before, the benefit was only in the description.

## Feats

- Feats no longer grant an Ability Score Improvement. Your class grants it instead (see Classes).
- Removed the "Level 1 Feats (For 1st Level, no ASI)" folder. Those duplicate feats aren't needed now that no feat grants an Ability Score Improvement. The level 1 feat choice, ancestries, backgrounds, and links now use the regular versions of those feats.
- [Brawler](https://www.elkan5e.com/feats/brawler) no longer requires level 4 in Foundry, matching its level 1 rework.
- [Repressed Memory](https://www.elkan5e.com/feats/repressed-memory) can now be chosen as your level 1 feat. It was missing from every class's list.
- Fixed [Enraged Presence](https://www.elkan5e.com/feats/enraged-presence) and [Enraged Prowess](https://www.elkan5e.com/feats/enraged-prowess) never adding your rage bonus while raging. Skills you have expertise in are still correctly excluded.
- [Draconic Breath Control (Dragonborn)](https://www.elkan5e.com/feats/draconic-breath-control): your Breath Weapon now recharges on a short rest when you gain the feat.
- [Fighting Style: Mounted Combat](https://www.elkan5e.com/feats/fighting-style) now has the correct identifier.
- [Fighting Style: Protection](https://www.elkan5e.com/feats/fighting-style) no longer refuses to activate with a "no uses remaining" warning.
- [Fighting Style: Single Weapon Fighting](https://www.elkan5e.com/feats/fighting-style) and [Improved Single Weapon Fighting (Fighter)](https://www.elkan5e.com/feats/improved-single-weapon-fighting) now work the same way as the class features: the damage bonus only applies to melee attacks (not thrown or spell attacks) with a single weapon, including an unarmed strike or natural weapon when you have no manufactured weapons equipped.
- [Improved Protection (Fighter)](https://www.elkan5e.com/feats/improved-protection) now requires the Fighter class in Foundry, like the other Improved Fighting Style feats.
- [Improved Archery](https://www.elkan5e.com/feats/improved-archery), Defense, Protection, and Single Weapon Fighting (Fighter) no longer say "Prerequisite:" twice in their descriptions.
- More feats now check their prerequisites in Foundry:
    - [Human Versatility](https://www.elkan5e.com/feats/human-versatility) requires a Human, Mixed Human/Elf, or Mixed Human/Orc ancestry.
    - [Draconic Breath Control (Dragonborn)](https://www.elkan5e.com/feats/draconic-breath-control) requires level 4 and a Dragonborn ancestry or the Draconic Sorcerer subclass.
    - [Stonecunning](https://www.elkan5e.com/feats/stonecunning) requires a Dwarf or Earth Genasi ancestry.
    - [Extra Attack](https://www.elkan5e.com/feats/extra-attack) and the level 4 combat maneuvers ([Advance](https://www.elkan5e.com/feats/advance), [Bodyblock](https://www.elkan5e.com/feats/bodyblock), [Brace](https://www.elkan5e.com/feats/brace), [Deadly Aim](https://www.elkan5e.com/feats/deadly-aim), [Distracting Strike](https://www.elkan5e.com/feats/distracting-strike), [Harrying Blow](https://www.elkan5e.com/feats/harrying-blow), and [Tide of Iron](https://www.elkan5e.com/feats/tide-of-iron)) require a Fighting Style, from either a class feature or a Fighting Style feat.
    - [Gymnast](https://www.elkan5e.com/feats/gymnast) requires level 4. Before, it could be taken at any level.
    - Skill, tool, and size prerequisites still aren't checked in Foundry.
- Countercharm (Bard) is now a reaction, matching its description.
- [Fey Step](https://www.elkan5e.com/feats/fey-step) now uses dnd5e's native Teleport activity, adding a "Plan Teleport" button to place your token directly.
- [Tactician](https://www.elkan5e.com/feats/tactician) no longer grants Danger Sense's initiative bonus and immunity to surprise. It had a copy of Danger Sense's effect.
- [Marksman](https://www.elkan5e.com/feats/marksman) now works as written with ranged and thrown weapons you're proficient with: no disadvantage at long range, half cover gives the target no bonus, and three-quarters cover counts as half cover. Before, it ignored all cover on ranged weapons only, didn't work with thrown weapons, and wrongly included Close Shot's benefit. The feat sets a new `flags.elkan5e.marksman` flag, which other effects can use too.
- [Close Shot](https://www.elkan5e.com/feats/close-shot) now works. Its effect was never applied to your character.
- Turn the Unholy (Cleric) now frightens aberrations, celestials, fey, fiends, and undead, as written. Before, an error in its condition meant it frightened nothing.
- [Challenger](https://www.elkan5e.com/feats/challenger) now applies the Goaded condition, and the repeat save uses your Charisma or Strength, whichever is higher.
- [Scavenger](https://www.elkan5e.com/feats/scavenger) now recovers on a short rest, as written.
- [Mark of Thorns (Ranger)](https://www.elkan5e.com/feats/mark-of-thorns) is now a bonus action, as written.

## Game Rules

- Elkan conditions are now in the Active Effects compendium, under Conditions, like dnd5e 6.0's own conditions. Each one includes the Elkan rules automation for that condition.
- Features, spells, items, and creatures whose effect only gave a condition now give the condition directly, with its name, icon, rules text, and Elkan automation (88 effects). Effects created by scripts, such as _[Haste](https://www.elkan5e.com/spells/haste)_'s lethargy (Incapacitated) and grapples, also use the compendium condition.
- Effects that give a condition now give the actual condition, the same one the token HUD toggles (Knockdown makes the target Prone, _[Symbol](https://www.elkan5e.com/spells/symbol)_'s Fear glyph makes it Frightened). A creature shows one Prone instead of two, the condition's rules apply once instead of twice (Slowed gave −4 AC instead of −2), turning it off from the token HUD removes it, and getting it again from the same source doesn't add a second copy. The condition still ends when the effect that gave it ends.
- Slowed now halves the creature's speed, as written.
- Added Crawl as a movement type (alongside Walk/Burrow/Climb/Fly/Swim), so it can be granted or set on actors and shows up in the Speed section. A creature with a crawl speed crawls at normal cost instead of double, and being Prone doesn't set its crawl speed to 0.
- Ethereal is now a status in the token HUD, like Dodging, so it can be toggled on any creature, and it's in the Active Effects compendium under Conditions. Ethereal creatures can still be targeted.
- Burning and Suffocation now damage or exhaust the creature that has the condition. Before, they used whichever token was selected.
- Wild surges now apply their results instead of only posting them to chat. This works for both the Wild Mage and the Bloodrager's Wild Blood:
    - Results that affect you apply their effect automatically: conditions (prone, invisible, poisoned, hasted, ethereal, and more), AC bonuses, resistances, speeds, senses, advantage or disadvantage, and auto-miss or auto-crit. Each effect lasts as long as the result says. The effects are also in the Effects compendium under Wild Surge.
    - Results that need a roll show save, damage, and healing buttons in chat. Conditions they give to a target are linked in the text, so you can drag them onto the target. Results that let you cast a spell link to it.
    - Sorcery points, inspiration, regaining all hit points, ending conditions or concentration, dispelling your spell effects, learning (or losing) _[Faerie Fire](https://www.elkan5e.com/spells/faerie-fire)_, getting your spell slot back, and instant death are applied for you. Sorcery points above your maximum are noted in chat for you to track.
    - A Bloodrager who rolls a result that needs a sorcerer (regaining sorcery points or free metamagic) regains one use of Rage instead, as Wild Blood says.
    - Results that only partly need a sorcerer keep the rest for a Bloodrager. For example, the Daydream still sends a Bloodrager to the Ethereal Plane and restores their hit points, and gives a use of Rage in place of the sorcery points.
    - The Daydream restores hit points (and sorcery points) when you return at the start of your next turn, as written, instead of as soon as you leave.
    - "Roll once each on the 1st, 2nd, and 3rd level surge tables" rolls those three tables.
    - Avert Disaster and Delayed Surge are offered in one dialog with an Accept Result button. A result is applied only once you accept it. Using a Delayed Wild Surge item applies the stored result, and a result that returns your spell slot returns the slot of the spell that caused the surge.
    - If a surge table has overlapping ranges, every result drawn is applied.
- Confused now rolls its behavior table at the start of the creature's turn.
- Drained now lowers the creature's maximum hit points directly, using dnd5e 6.0's temporary maximum hit points, and a long rest restores them. Cleansing Touch, _[Greater Restoration](https://www.elkan5e.com/spells/greater-restoration)_, and _[Power Cure](https://www.elkan5e.com/spells/power-cure)_ restore drained maximum hit points when they cure Drained.
- Grapple movement penalties now apply: no movement when grappled by a same-or-larger creature, half speed when grappled by a smaller one. The grapple system also now reads climb speed correctly, which affects whether a much-smaller grappler gets advantage.
- Grapples and pushes no longer get stuck when you close a dialog with the X. Closing the grapple release dialog keeps all grapples, closing the dead-creature dialog keeps the grapple, and closing the push direction dialog uses the first direction. Before, the grapple or push never finished.
- The "release grapples involving this dead creature?" dialog now only opens once per death. Before, it could open several times as the creature's hit points and dead status updated.
- Pushes now move the creature the right distance. Before, each step moved the full push distance, so a 10 ft. push moved it 20 ft. and a 15 ft. push moved it 45 ft.
- Conditions that give disadvantage on ability checks (such as Frightened and Poisoned) now also apply to skill checks, tool checks, and initiative, since those are ability checks too.
- Dehydration and Malnutrition now add one level of exhaustion each when several GMs are connected. Before, each connected GM added a level. With several GMs, Burning also no longer gives a creature two Quench Burning actions, and grapple movement and dialogs only run once.
- Condition rules links: Cursed and Diseased link to their rules again, and Dodging, Hiding, Squeezing, and Concentrating now link to theirs. Other statuses without a rules page (such as Bleeding and Advantage) no longer link to a page that doesn't exist.
- Death saves that are kept until a short or long rest (the Death Save Clearing setting) are now cleared correctly when the GM rests several actors at once. Before, one actor's rest could change whether another actor's death saves were cleared.
- Hasted (double speed) and Squeezing (half speed) now change movement speed. Squeezing also makes the creature one size smaller, the same way _[Reduce](https://www.elkan5e.com/spells/enlarge%2Freduce)_ does.
- Siphoned now halves damage and healing from all of the creature's spells and magical abilities, as written. Before, it only affected spell attacks, so saving-throw spells like _[Fireball](https://www.elkan5e.com/spells/fireball)_ dealt full damage.
- Siphoned and Weakened now reliably reduce the hit points lost. Before, Midi-QOL could apply the original, unhalved amount.
- [Spell scrolls](https://www.elkan5e.com/spellcasting#spell-scrolls) now follow the Elkan rules when a character uses one. You can turn this off with the Elkan Spell Scroll Rules setting (on by default).
    - Only characters with a class that gives spell slots can use them.
    - If the spell is on your class's spell list, or you can already cast it, it uses your spell attack bonus and spell save DC with no check.
    - Otherwise, you make an Arcana check (DC 10 + the spell's level) first, or Religion for cleric spells or Nature for druid spells. The spell is cast at +5 to hit and DC 13. On a failure, the scroll isn't used up.

## Spells

- _[Barrier](https://www.elkan5e.com/spells/barrier)_ gives resistance to the type you choose. Before, the acid, cold, electric, fire, and sonic options gave resistance to all damage, and non-magical physical gave resistance to spell damage. _[Barrier](https://www.elkan5e.com/spells/barrier)_ and _[Etherealness](https://www.elkan5e.com/spells/etherealness)_ now target you when cast.
- _[Shocking Grasp](https://www.elkan5e.com/spells/shocking-grasp)_ now stops its target from taking reactions. Midi-QOL no longer offers it reactions, and warns if it uses one from its sheet while reactions are enforced. Before, the effect had no changes.
- _[Static Charge](https://www.elkan5e.com/spells/static-charge)_ now gives disadvantage on the target's next saving throw as well as its next skill check, and ends after the first of them. Before, it ignored saves and stayed for the full round.
- _[Vicious Mockery](https://www.elkan5e.com/spells/vicious-mockery)_ now ends after the target's next attack roll, as written.
- _[Darkness](https://www.elkan5e.com/spells/darkness)_, _[Moonbeam](https://www.elkan5e.com/spells/moonbeam)_, and other spells that place lights no longer show an "AmbientLight does not exist" error when they end.
- _[Celestial Bolt](https://www.elkan5e.com/spells/celestial-bolt)_ no longer links an effect that doesn't exist.
- Area spells that create difficult terrain now use the system's Difficult Terrain region behavior instead of an active effect that halved speed. Movement through the area is now measured as difficult terrain, stacks correctly, and respects features that ignore difficult terrain.
    - Replaced the halved-speed effect: _[Entangle](https://www.elkan5e.com/spells/entangle)_, _[Plant Growth](https://www.elkan5e.com/spells/plant-growth)_, _[Spike Growth](https://www.elkan5e.com/spells/spike-growth)_, _[Arms of Earth](https://www.elkan5e.com/spells/arms-of-earth)_, _[Grease](https://www.elkan5e.com/spells/grease)_, _[Black Tentacles](https://www.elkan5e.com/spells/black-tentacles)_, _[Gust of Wind](https://www.elkan5e.com/spells/gust-of-wind)_ (including the Kobold Shaman's copy), and _[Spirit Guardians](https://www.elkan5e.com/spells/spirit-guardians)_ (hostile creatures only, as written).
    - Kept the area effect for its other conditions, but removed the halved speed: _[Sleet Storm](https://www.elkan5e.com/spells/sleet-storm)_, _[Insect Plague](https://www.elkan5e.com/spells/insect-plague)_, and _[Web](https://www.elkan5e.com/spells/web)_.
    - Added difficult terrain to spells that described it but never applied it: _[Snowball Swarm](https://www.elkan5e.com/spells/snowball-swarm)_, _[Ice Storm](https://www.elkan5e.com/spells/ice-storm)_, _[Earthquake](https://www.elkan5e.com/spells/earthquake)_, _[Vortex](https://www.elkan5e.com/spells/vortex)_, _[Storm of Vengeance](https://www.elkan5e.com/spells/storm-of-vengeance)_, and _[Sleet Storm (4 Ki)](https://www.elkan5e.com/spells/sleet-storm)_.
- Area spells now affect the right creatures:
    - _[Fog Cloud](https://www.elkan5e.com/spells/fog-cloud)_, _[Smoke Field](https://www.elkan5e.com/spells/smoke-field)_, _[Sleet Storm](https://www.elkan5e.com/spells/sleet-storm)_, _[Insect Plague](https://www.elkan5e.com/spells/insect-plague)_, _[Web](https://www.elkan5e.com/spells/web)_, _[Cloudkill](https://www.elkan5e.com/spells/cloudkill)_, _[Stinking Cloud](https://www.elkan5e.com/spells/stinking-cloud)_, and _[Incendiary Cloud](https://www.elkan5e.com/spells/incendiary-cloud)_ obscure every creature inside the area using Elkan's Obscured (and, for heavy fog, Blinded) conditions. Before, only enemies were obscured, and creatures that failed the initial save kept a copy after leaving. _[Cloudkill](https://www.elkan5e.com/spells/cloudkill)_ is lightly obscured, as written.
    - _[Silence](https://www.elkan5e.com/spells/silence)_ makes every creature inside Silenced and Deafened, as well as immune to sonic damage.
    - _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_ stops every creature inside from regaining hit points. Before, it made enemies immune to all damage.
    - _[Beacon of Hope](https://www.elkan5e.com/spells/beacon-of-hope)_ affects allies only, and its benefits last while they stay in the area instead of ending at the caster's next turn.
    - _[Antimagic Field](https://www.elkan5e.com/spells/antimagic-field)_ affects every creature inside, not just enemies.
    - _[Holy Aura](https://www.elkan5e.com/spells/holy-aura)_ no longer leaves a permanent copy on the creatures targeted when cast.
    - _[Spirit Guardians](https://www.elkan5e.com/spells/spirit-guardians)_ no longer damages every creature that enters or ends its turn nearby. Once per turn, use Guardian's Damage to damage every enemy within 15 ft. of the caster.
    - _[Wall of Thorns](https://www.elkan5e.com/spells/wall-of-thorns)_ makes creatures save when they enter or start their turn in the wall.
    - _[Black Tentacles](https://www.elkan5e.com/spells/black-tentacles)_ restrains on a failed save.
    - Removed area rules that pointed at effects that no longer existed (_[Sleet Storm](https://www.elkan5e.com/spells/sleet-storm)_, _[Wall of Fire](https://www.elkan5e.com/spells/wall-of-fire)_, _[Incendiary Cloud](https://www.elkan5e.com/spells/incendiary-cloud)_).
- _[Freedom of Movement](https://www.elkan5e.com/spells/freedom-of-movement)_: the target now ignores difficult terrain.
- _[Misty Step](https://www.elkan5e.com/spells/misty-step)_, _[Dimension Door](https://www.elkan5e.com/spells/dimension-door)_, _[Teleportation Circle](https://www.elkan5e.com/spells/teleportation-circle)_, and _[Teleport](https://www.elkan5e.com/spells/teleport)_ now use dnd5e's native Teleport activity, adding a "Plan Teleport" button to place your token directly. Teleport's automated mishap-table roll was removed to match the system's own 2024 version of the spell (the GM still consults the table manually).
- _[Enlarge/Reduce](https://www.elkan5e.com/spells/enlarge%2Freduce)_ (and Potion of Growth / Potion of Shrinking) now use dnd5e's native size Active Effect instead of a custom script, so the token's size updates and reverts more reliably.
- _[Touch of Corrosion](https://www.elkan5e.com/spells/touch-of-corrosion)_ is now fully automated:
    - Corrode Metal Creature no longer adds upcast damage. The new Corrode Construct activity adds 2d10 acid damage per spell level above 3rd, as the spell describes.
    - Corrode Metal Armor now applies its effect: the wearer has disadvantage on Dexterity saves and half speed.
    - Corrode Weapon now only affects the corroded weapon. On a failed save, use Corroded Weapon and drop the weapon onto its chat card. Attacks with that weapon have disadvantage, and its name shows "(Corroded)". Before, the wielder had disadvantage on every weapon attack.
- 1st level
    - _[Detect Magic](https://www.elkan5e.com/spells/detect-magic)_ and _[Detect Poison and Disease](https://www.elkan5e.com/spells/detect-poison-and-disease)_: a creature's "detected" effect now ends when it leaves the area. Midi-QOL ignored the rule meant to remove it.
    - _[Feather Fall](https://www.elkan5e.com/spells/feather-fall)_ is a reaction again.
    - _[Thunderwave](https://www.elkan5e.com/spells/thunderwave)_ now forces a Constitution save instead of none.
    - _[Shadow Strike](https://www.elkan5e.com/spells/shadow-strike)_ (and the Shadowdancer's Shadow Casting version) now teleports you with dnd5e's Teleport activity and gives advantage on your first attack. A new Return activity snaps you back to the exact space you teleported from.
    - _[Animal Friendship](https://www.elkan5e.com/spells/animal-friendship)_ charms the beast on a failed save.
    - _[Sleep](https://www.elkan5e.com/spells/sleep)_: sleeping creatures now wake when they take damage.
    - _[Ball Lightning](https://www.elkan5e.com/spells/ball-lightning)_ targets two creatures, plus one per spell level above 1st.
    - _[Bane](https://www.elkan5e.com/spells/bane)_: targets now roll a Charisma save at the end of each turn to end it.
    - _[Charm](https://www.elkan5e.com/spells/charm)_ also ends when the target takes damage.
    - _[Ensnaring Vine](https://www.elkan5e.com/spells/ensnaring-vine)_: Large or larger creatures have advantage on the save.
    - _[Ray of Sickness](https://www.elkan5e.com/spells/ray-of-sickness)_ deals no damage on a successful save, as written.
    - _[Hideous Laughter](https://www.elkan5e.com/spells/hideous-laughter)_: creatures with Intelligence 4 or lower are unaffected. When a laughing creature takes damage, it automatically repeats the save with advantage.
    - _[Gentle Current](https://www.elkan5e.com/spells/gentle-current)_ removes Grappled and Prone, then lets the target's owner move it up to 10 ft. Restrained creatures aren't moved.
    - Gentle Current (1 Ki), (2 Ki), and (3 Ki) now remove Grappled and Prone and let the target move, like the spell.
    - _[Shield](https://www.elkan5e.com/spells/shield)_ now gives its +3 bonus to AC, +1 per slot level above 1st (max +5).
    - _[Sanctuary](https://www.elkan5e.com/spells/sanctuary)_: a creature that fails the save can no longer still target the warded creature, and the save uses your spell save DC.
    - Removed leftover duplicate activities from _[Faerie Fire](https://www.elkan5e.com/spells/faerie-fire)_, _[Grease](https://www.elkan5e.com/spells/grease)_, _[Hideous Laughter](https://www.elkan5e.com/spells/hideous-laughter)_, _[Identify](https://www.elkan5e.com/spells/identify)_, _[Jump](https://www.elkan5e.com/spells/jump)_, _[Magic Missile](https://www.elkan5e.com/spells/magic-missile)_, and _[Rend Vigor](https://www.elkan5e.com/spells/rend-vigor)_.
- 2nd level
    - _[Spike Growth](https://www.elkan5e.com/spells/spike-growth)_ deals its damage again: 2d4 piercing for every 5 ft. a creature moves through the spikes (teleporting doesn't count). Its movement script used events Foundry v14 no longer has, and only ran when the GM cast it.
    - _[Zone of Truth](https://www.elkan5e.com/spells/zone-of-truth)_'s effect ends when the creature leaves the circle.
    - _[Silence](https://www.elkan5e.com/spells/silence)_ gives creatures inside one Silenced effect (which also carries its sonic immunity) and Deafened, instead of a separate _[Silence](https://www.elkan5e.com/spells/silence)_ effect next to them.
    - _[Acid Arrow](https://www.elkan5e.com/spells/acid-arrow)_'s follow-up damage is acid instead of untyped.
    - _[Enhance Ability](https://www.elkan5e.com/spells/enhance-ability)_: Bear's Endurance now adds proficiency to Constitution checks and concentration saves (if you aren't already proficient) instead of giving advantage on concentration. Cat's Grace grants Acrobatics instead of Athletics.
    - _[Enlarge/Reduce](https://www.elkan5e.com/spells/enlarge%2Freduce)_: Enlarge gives disadvantage on Dexterity saves. Before, it gave advantage.
    - _[Find Traps](https://www.elkan5e.com/spells/find-traps)_: you can't be surprised. Before, it made you immune to Blinded.
    - _[Darkvision](https://www.elkan5e.com/spells/darkvision)_ lasts 8 hours instead of 1 minute.
    - _[Curse of Frailty](https://www.elkan5e.com/spells/curse-of-frailty)_ also gives disadvantage on death saves.
    - _[Blindness/Deafness](https://www.elkan5e.com/spells/blindness%2Fdeafness)_: choose Blinded, Deafened, or both when casting.
    - _[Dragon Breath](https://www.elkan5e.com/spells/dragon-breath)_ gives the target an Exhale ability: a 15 ft. cone that uses the caster's spell save DC and scales with the spell slot. Before, only the caster could exhale, using their own DC and with no cone.
    - _[Flame Blade](https://www.elkan5e.com/spells/flame-blade)_ deals 3d6 fire damage, plus 1d8 for every two spell levels above 2nd, attacks with your spellcasting ability, and sheds its light.
    - _[Levitate](https://www.elkan5e.com/spells/levitate)_ has a Move Levitated Target activity for the concentration action, replacing a leftover activity that re-applied the spell.
    - _[Detect Thoughts](https://www.elkan5e.com/spells/detect-thoughts)_ and _[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_ no longer have broken effect links.
    - _[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_ now protects you: when an attack is redirected to a duplicate, you take no damage. Before, you still took the hit. Destroying duplicates also works when the attacker doesn't own you, and destroying the last one ends the spell and your concentration. Each duplicate is now its own effect (Duplicate A, B, and C), so you can remove one by hand. Replace existing copies of the spell from the compendium.
    - _[Spirit Link](https://www.elkan5e.com/spells/spirit-link)_ now links to unlinked tokens, such as most NPCs.
    - _[Spirit Link](https://www.elkan5e.com/spells/spirit-link)_: the linked creature's half of the damage can't be reduced, as written, and is no longer shared back and forth between the two creatures.
    - _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_ no longer causes an error when cast without a token.
    - _[Moonbeam](https://www.elkan5e.com/spells/moonbeam)_ no longer fails with an error when cast, and its beam uses the spell's own area.
    - _[Arms of Earth](https://www.elkan5e.com/spells/arms-of-earth)_ doesn't hold creatures immune to being grappled, so they only take the initial damage.
- 3rd level
    - _[Blink](https://www.elkan5e.com/spells/blink)_ is now fully automated with Midi-QOL. At the end of each of your turns it rolls a d20; on 11 or higher you become Ethereal (can't be targeted). At the start of your next turn you return and choose a space within 10 ft. Before, you couldn't be targeted for the whole minute.
    - _[Rock Blast](https://www.elkan5e.com/spells/rock-blast)_: a failed save now knocks the target prone, as the spell describes. Before, it gave the target advantage.
    - _[Slow](https://www.elkan5e.com/spells/slow)_ applies Slowed on a failed save.
    - _[Thundering Omen](https://www.elkan5e.com/spells/thundering-omen)_'s disadvantage now applies.
    - _[Intercession](https://www.elkan5e.com/spells/intercession)_: the repeat save happens at the end of the target's turn instead of the start.
    - _[Gaseous Form](https://www.elkan5e.com/spells/gaseous-form)_ turns its targets' tokens into a cloud (with Active Token Effects installed), gives a 10 ft. fly speed instead of 1 ft., grants the missing electric resistance and immunity to Prone, as written, and ends when the target drops to 0 hit points.
    - _[Curse of Clumsiness](https://www.elkan5e.com/spells/curse-of-clumsiness)_ gives the target disadvantage on its own Strength and Dexterity saves. Before, it gave disadvantage to creatures rolling against it.
    - _[Curse of Mindfire](https://www.elkan5e.com/spells/curse-of-mindfire)_ now counts as a curse, and affects Performance instead of applying Persuasion twice.
    - _[Stinking Cloud](https://www.elkan5e.com/spells/stinking-cloud)_ doesn't poison constructs or poison-immune creatures.
    - _[Spectral Lance](https://www.elkan5e.com/spells/spectral-lance)_: incorporeal creatures have disadvantage on the save.
    - _[Life Drain](https://www.elkan5e.com/spells/life-drain)_ no longer has a broken effect link.
    - _[Haste](https://www.elkan5e.com/spells/haste)_'s lethargy applies again when the spell ends: you're Incapacitated until the end of your next turn.
- 4th level
    - _[Blight](https://www.elkan5e.com/spells/blight)_: plant creatures now roll with disadvantage, and constructs and undead (no water in their bodies) are unaffected.
    - _[Banishment](https://www.elkan5e.com/spells/banishment)_ only damages creatures that succeed on the save. Before, banished creatures took the damage too.
    - _[Ice Storm](https://www.elkan5e.com/spells/ice-storm)_: the 2d8 damage is bludgeoning. Before, it had no damage type.
    - _[Silent Cacophony](https://www.elkan5e.com/spells/silent-cacophony)_: the repeat damage is d6s instead of d4s, and creatures immune to being deafened only take the initial damage. Its upcast note, and _[Black Tentacles](https://www.elkan5e.com/spells/black-tentacles)_', now say "above 4th".
    - _[Fire Shield](https://www.elkan5e.com/spells/fire-shield)_ gives resistance to both cold and fire, with no warm/chill choice, and sheds its light. Its retaliation damage works again. Before, it failed with an error on Foundry v14.
    - _[Discorporate](https://www.elkan5e.com/spells/discorporate)_ gives resistance to nonmagical bludgeoning, piercing, and slashing damage, and halves the target's weapon damage the same way the Weakened condition does. Before, neither worked.
    - _[Master's Touch](https://www.elkan5e.com/spells/masters-touch)_ grants proficiency with simple and martial weapons, crafting tools, and vehicles. Before, its effect wasn't applied.
    - _[Curse of Foolishness](https://www.elkan5e.com/spells/curse-of-foolishness)_ affects Perception instead of Persuasion. _[Curse of the Troll](https://www.elkan5e.com/spells/curse-of-the-troll)_ now counts as a curse. Both, and _[Curse of Fate](https://www.elkan5e.com/spells/curse-of-fate)_, no longer have broken effect links.
    - _[Guardian of Faith](https://www.elkan5e.com/spells/guardian-of-faith)_ no longer has a broken extra summon activity.
- 5th level
    - _[Arcane Hand](https://www.elkan5e.com/spells/arcane-hand)_'s Slam now deals force damage, as written. Before, it dealt bludgeoning damage.
    - _[Awaken](https://www.elkan5e.com/spells/awaken)_ and _[Planar Binding](https://www.elkan5e.com/spells/planar-binding)_ now remove the material cost.
    - _[Contagion](https://www.elkan5e.com/spells/contagion)_ deals 8d10 poison damage and applies the disease, which gives disadvantage on the target's saves. Before, its damage had no die or type, and the disease only stuck to poison-immune creatures.
    - _[Dominate](https://www.elkan5e.com/spells/dominate)_ charms the target, and _[Planar Binding](https://www.elkan5e.com/spells/planar-binding)_ charms and binds it on a failed save.
    - _[Mislead](https://www.elkan5e.com/spells/mislead)_'s invisibility lasts 1 hour instead of 1 minute.
    - _[Otherworldly Veil](https://www.elkan5e.com/spells/otherworldly-veil)_: targets roll an Intelligence save at the end of each turn to end it.
    - _[Raise Dead](https://www.elkan5e.com/spells/raise-dead)_ adds its two levels of exhaustion to any the creature already has, up to 5. Before, it set exhaustion to 2.
    - _[Rend the Veil](https://www.elkan5e.com/spells/rend-the-veil)_ now rolls its repeat save.
    - _[Modify Memory](https://www.elkan5e.com/spells/modify-memory)_'s charm ends when the target takes damage.
    - _[Break Enchantment](https://www.elkan5e.com/spells/break-enchantment)_ now removes Charmed, Confused, Frightened, Goaded, Petrified, Silenced, and Siphoned, or all curses (your choice).
- 6th level
    - _[Curse of Eyebite](https://www.elkan5e.com/spells/eyebite)_ is a permanent curse that blinds. Before, it didn't blind and ended after a minute or on damage.
    - _[Flesh to Stone](https://www.elkan5e.com/spells/flesh-to-stone)_: the repeat save happens at the end of the turn. Three successes end it and three failures petrify; neither needs to be in a row.
    - _[Irresistible Dance](https://www.elkan5e.com/spells/irresistible-dance)_ now rolls its repeat save, attacks against the dancer have advantage, and the dancer can't leave its space. Creatures immune to being charmed are unaffected.
    - _[Flood](https://www.elkan5e.com/spells/flood)_ knocks creatures prone on a failed save. Before, it restrained them as if they were vehicles.
    - _[Heroes' Feast](https://www.elkan5e.com/spells/heroes-feast)_ raises maximum hit points by 2d10 instead of 2d6.
    - _[Wall of Ice](https://www.elkan5e.com/spells/wall-of-ice)_: damage from passing through is cold. Before, it had no damage type.
    - _[Wind Walk](https://www.elkan5e.com/spells/wind-walk)_ gives resistance to nonmagical bludgeoning, piercing, and slashing damage.
    - _[Chain Lightning](https://www.elkan5e.com/spells/chain-lightning)_ targets four creatures.
    - _[Heal](https://www.elkan5e.com/spells/heal)_ removes Blinded, Deafened, Paralyzed, Poisoned, Weakened, and diseases.
    - _[Sunbeam](https://www.elkan5e.com/spells/sunbeam)_: undead and oozes have disadvantage on the save.
    - _[Disintegrate](https://www.elkan5e.com/spells/disintegrate)_: incorporeal creatures automatically succeed on the save.
- 7th level
    - _[Divine Word](https://www.elkan5e.com/spells/divine-word)_ applies its effects based on the target's current hit points: Deafened, Blinded, Stunned, or killed. Celestials, elementals, fey, and fiends are also banished. Before, it applied nothing.
    - _[Symbol](https://www.elkan5e.com/spells/symbol)_ has all eight glyphs (Death, Discord, Fear, Hopelessness, Insanity, Pain, Sleep, and Stunning), each with its own save and effect. Creatures save when the glyph triggers, and when they enter the area or end their turn there. Before, only Death was available.
    - _[Curse of Doom](https://www.elkan5e.com/spells/curse-of-doom)_ counts as a curse, and a cursed creature that drops to 0 hit points dies.
    - _[Pain Reflection](https://www.elkan5e.com/spells/pain-reflection)_ counts as a curse, and the cursed creature now takes psychic damage equal to half the damage it deals.
    - _[Plane Shift](https://www.elkan5e.com/spells/plane-shift)_: a hit now triggers the Charisma save.
    - _[Etherealness](https://www.elkan5e.com/spells/etherealness)_ makes you Ethereal and untargetable for the duration.
    - _[Sequester](https://www.elkan5e.com/spells/sequester)_ ends when the target takes damage.
    - _[Resurrection](https://www.elkan5e.com/spells/resurrection)_ applies a penalty to attack rolls, saves, and ability checks that starts at −4 and drops by 1 each long rest. The resurrected creature gets a Resurrection Weakness feature that tracks it; remove the Resurrection Penalty effect once it reaches 0.
- 8th level
    - _[Antipathy/Sympathy](https://www.elkan5e.com/spells/antipathy%2Fsympathy)_: Antipathy frightens instead of applying Falling, and Sympathy goads instead of frightening.
    - _[Earthquake](https://www.elkan5e.com/spells/earthquake)_ knocks creatures prone on a failed save.
    - _[Befuddlement](https://www.elkan5e.com/spells/befuddlement)_ doesn't affect creatures immune to confusion.
    - _[Power Word Stun](https://www.elkan5e.com/spells/power-word-stun)_: the repeat save happens at the end of the target's turn instead of the start.
    - _[Sunburst](https://www.elkan5e.com/spells/sunburst)_: undead and oozes have disadvantage on the save.
    - _[Holy Aura](https://www.elkan5e.com/spells/holy-aura)_ makes affected creatures shed dim light, as written.
- 9th level
    - _[Mass Heal](https://www.elkan5e.com/spells/mass-heal)_: fixed an error in its construct check that could stop it working. Healed creatures are cured of Blinded, Deafened, and diseases.
    - _[Power Cure](https://www.elkan5e.com/spells/power-cure)_ removes the listed conditions, curses, and all exhaustion.
    - _[Foresight](https://www.elkan5e.com/spells/foresight)_: the target can't be surprised.
    - _[Weird](https://www.elkan5e.com/spells/weird)_: targets roll a save at the end of each turn, taking 5d10 psychic damage on a failure and ending it on a success.
    - _[Prismatic Wall](https://www.elkan5e.com/spells/prismatic-wall)_: choose the layer's damage type. Before, it had none.
- Spell components: Large Agate, Planar Focus, Rare Chalks and Inks, Wardstone, and Wizard's Sage Incense are now marked as spell components, like the others. Fixed the spelling of Miniature Platinum Sword.

## UI

- Damage type labels everywhere (dropdowns, resistances, vulnerabilities, immunities, chat cards, and tooltips) now read Sonic and Electric instead of Thunder and Lightning.
- Passive features (class features, ancestry features, feats, and creature features with no activities) are now marked as Passive Traits, so they're listed under Passive Abilities on the character sheet and Traits on the NPC sheet.
- The Cold Iron weapon property now has an icon (an iron ingot), like dnd5e's Magical property.
- Update Elkan Items:
    - The NPC "Remove Duplicate Features and Spells" option now works. Before, it used the Players checkbox.
    - "Update All" now keeps quantity, equipped, and attunement on items that aren't from Elkan 5e. Before, they reset to the compendium's values, so a stack of 20 arrows came back as 1.
    - Updating spells keeps whether each spell is prepared. Before, it read a field dnd5e 5.0 removed, so preparation reset.
    - Items found by name keep their custom name, quantity, and links to the class or feature that granted them. Before, these were lost whenever the item's identifier didn't match the compendium's.
    - Items that haven't changed are no longer deleted and recreated, and duplicate removal now finds duplicates that are only in a different order on the sheet.
    - The item, spell, and feature updates now run one after another instead of all at once.
- The welcome dialog no longer shows the old "Updating from Before V4" notice, and closing it with the X no longer counts as "don't show again".

## Misc

- Most of the module's automation now works without Midi-QOL. When Midi-QOL isn't active, features run from dnd5e's own rolls instead:
    - Grapple and Shove roll the contest without Midi-QOL. The target's owner rolls their side.
    - Damage and healing dealt by features (Healing Overflow, Infused Healer, Mark of Thorns, Vampiric Smite, _[Blight](https://www.elkan5e.com/spells/blight)_, _[Pain Reflection](https://www.elkan5e.com/spells/pain-reflection)_, _[Wrath of the Reaper](https://www.elkan5e.com/spells/wrath-of-the-reaper)_, and _[Spike Growth](https://www.elkan5e.com/spells/spike-growth)_) are rolled to chat and applied. _[Divine Word](https://www.elkan5e.com/spells/divine-word)_ and _[Curse of Doom](https://www.elkan5e.com/spells/curse-of-doom)_ apply their effects.
    - Before targets roll: _[Sanctuary](https://www.elkan5e.com/spells/sanctuary)_, Careful Spell, Power of Love and Fear, and _[Blight](https://www.elkan5e.com/spells/blight)_ prompt when the spell or attack is used. Creatures they exclude are left off the save card.
    - Attacks: attacking a creature you can't see has disadvantage, Precise Hunter gives advantage, and _[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_ checks for a duplicate.
    - Saves: _[Shatter](https://www.elkan5e.com/spells/shatter)_, _[Spectral Lance](https://www.elkan5e.com/spells/spectral-lance)_, _[Sunbeam](https://www.elkan5e.com/spells/sunbeam)_, _[Disintegrate](https://www.elkan5e.com/spells/disintegrate)_, _[Blight](https://www.elkan5e.com/spells/blight)_, and _[Ensnaring Vine](https://www.elkan5e.com/spells/ensnaring-vine)_ give advantage or disadvantage on their saves. Power of Love and Fear and Strickening Gaze prompt when a creature fails one.
    - Damage rolls: _[Prismatic Bolt](https://www.elkan5e.com/spells/prismatic-bolt)_ picks its damage type and Elemental Infusion offers to change it.
    - Damage taken: Mark of Affliction, Mark of Thorns, _[Fire Shield](https://www.elkan5e.com/spells/fire-shield)_, Finishing Blow, _[Pain Reflection](https://www.elkan5e.com/spells/pain-reflection)_, and the savant spell reminders run when the damage is applied. Their prompts appear for whoever applies the damage.
    - Without Midi-QOL, features that react to failed saves prompt once per creature instead of once per spell, and creatures a spell's effects should skip after its saves are rolled are named in chat instead of removed.
- Updated reactions for Midi-QOL 14.6, which only reads a reaction's trigger from the activity. Before, almost every reaction prompted whenever its owner was hit.
    - Reactions now prompt on their own trigger: being missed (Riposte, Misdirect), being attacked, before the roll (Brace), taking damage (Searing Retribution, Deflect Elements, Disperse, Bonded Lifeforce, _[Hellish Rebuke](https://www.elkan5e.com/spells/hellish-rebuke)_, Gauntlets of Retribution), failing a save (Indomitable Squad, Shield of Will, Strength in Numbers, Ring of Evasion, Scarab of Protection, Four-Leaf Clover), succeeding on a save (Last Laugh, Ring of Spell Turning, Staff of Charming), or a spell targeting you (the Abjurer's Counterspell, Rod of Absorption, Staff of the Magi, Ioun Stones of Absorption).
    - Reactions Midi-QOL can't detect no longer prompt when you're hit: ones that help an ally, or that trigger on movement, skill checks, initiative, falling, or your own rolls. Use them from your sheet. These include Bardic Inspiration, Fighting Style: Protection, Improved Protection, Bodyblock, Calm the Herd, Lend Expertise, Quick Wit, Ambush Leader, Tactician, and Shroud of Darkness.
    - Temptation of Blood, Shared Mind, and Deflect Missiles used Midi-QOL's old reaction types and are now regular reactions.
- Updated for Midi-QOL 14.6 and DAE 14.6:
    - Effects that need the caster's `@` values now say so, since DAE now fills them from the target by default: every OverTime effect (save DCs, spell modifier, spell level), Warchant's bonuses, Avenger's Vow, _[Aid](https://www.elkan5e.com/spells/aid)_, and Pale Tincture. Before, a creature affected by _[Hold Creature](https://www.elkan5e.com/spells/hold-creature)_ or _[Web](https://www.elkan5e.com/spells/web)_, for example, would have rolled against its own spell save DC.
    - _[Power Word Stun](https://www.elkan5e.com/spells/power-word-stun)_'s 150 HP check reads the target's hit points, not the caster's.
    - Careful Spell, Power of Love and Fear, Necromantic Surge, and _[Blight](https://www.elkan5e.com/spells/blight)_ work again. Midi-QOL removed the hook they ran on.
    - _[Shatter](https://www.elkan5e.com/spells/shatter)_ gives constructs disadvantage on the save again.
    - Effects that end at the start or end of a turn now use dnd5e's turn expiry instead of DAE's retired special durations (22 effects, such as _[Vicious Mockery](https://www.elkan5e.com/spells/vicious-mockery)_, _[Shadow Strike](https://www.elkan5e.com/spells/shadow-strike)_, and the graveguards' Dodge and Help).
    - Effects applied by an activity are no longer also marked as passive, so their durations run once applied.
    - Replaced effect keys DAE has deprecated.
- Areas that give an effect while a creature is inside now use dnd5e's Activity Behaviors instead of Midi-QOL's area rules: _[Smoke Field](https://www.elkan5e.com/spells/smoke-field)_, _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_, _[Beacon of Hope](https://www.elkan5e.com/spells/beacon-of-hope)_ (including the Abbot's), _[Antimagic Field](https://www.elkan5e.com/spells/antimagic-field)_, _[Holy Aura](https://www.elkan5e.com/spells/holy-aura)_, and the Druid's Howling Storm and Shifting Sands.
- _[Web](https://www.elkan5e.com/spells/web)_ and _[Antipathy/Sympathy](https://www.elkan5e.com/spells/antipathysympathy)_ no longer re-cast the spell (placing a new area and spending a spell slot) each time a creature enters the area. Entering now rolls a separate save.
- _[Zone of Truth](https://www.elkan5e.com/spells/zone-of-truth)_ no longer re-casts itself each time a creature enters. Creatures in the circle get its effect, which ends when they leave. The Charisma save isn't automated: roll it from the description and remove the effect from creatures that succeed.
- Areas that affect a creature when it enters or ends its turn there "but not both" (_[Cloudkill](https://www.elkan5e.com/spells/cloudkill)_, _[Incendiary Cloud](https://www.elkan5e.com/spells/incendiary-cloud)_, _[Stinking Cloud](https://www.elkan5e.com/spells/stinking-cloud)_, and others) no longer affect a creature twice on the turn it enters. Midi-QOL checked the turn after it had already ended.
- _[Grease](https://www.elkan5e.com/spells/grease)_, _[Spike Growth](https://www.elkan5e.com/spells/spike-growth)_, _[Cloudkill](https://www.elkan5e.com/spells/cloudkill)_, _[Insect Plague](https://www.elkan5e.com/spells/insect-plague)_, and _[Vortex](https://www.elkan5e.com/spells/vortex)_ no longer show a "Could not find macro AA ApplyEffectsToTemplate" error when cast. It came from the Automated Animations module, which isn't required.
- Advantage and disadvantage on a creature's own rolls now use dnd5e 6.0's roll modes instead of Midi-QOL flags (about 200 effects across conditions, features, spells, items, and creatures). They work without Midi-QOL, and a source of advantage and a source of disadvantage now cancel out, as the rules say. Before, some effects forced the result and ignored every other source. Midi-QOL is still used where dnd5e has no equivalent, such as advantage on attacks against a creature, conditional effects, and auto-failing saves.
- Advantage on saves against a condition works again when the condition comes from an enchantment's rider, such as a weapon enchantment that adds Poisoned. dnd5e 6.0 moved where those conditions are stored. Affects Fey Ancestry, Dwarven Resilience, Sturdy, Steadfast, Laborer's Endurance, Sure-Footed (including the Mountain Goat's), Countercharm (Bard), _[Purify](https://www.elkan5e.com/spells/purify)_, _[Protection from Poison](https://www.elkan5e.com/spells/protection-from-poison)_, Antitoxin, and the Belt of Dwarvenkind.
- Added `npm run audit:packs` (scripts/audit-packs.mjs), which checks the compendium source for problems that load without errors but break automation: missing effect, item and macro links, unsupported area rules, effects that can't apply, invalid keys and durations, and macros that call missing functions or removed Foundry APIs. It also flags creatures with no art.
- Removed debug messages that were written to the console on every grapple and push.
- Added `elkan5e.macros.features.markOfThorns` and `elkan5e.macros.features.markOfAffliction`, which the Mark of Thorns and Mark of Affliction item macros call.
- Effects can use `flags.elkan5e.mirrorImages`, which counts a creature's remaining _[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_ duplicates.
- Effects the module creates in scripts (_[Goodberry](https://www.elkan5e.com/spells/goodberry)_, Delayed Surge, grapple Climber) now use their templates from the Active Effects compendium. Before, the lookup never found them and fell back to a blank effect.
- Removed four unused effects from the Active Effects compendium's For Automation folder: Barbarian Defense Bonus, Concentration Proficiency, and the old Drained and Grappled templates (the conditions replace them).
- Features that remove conditions or set hit points on a creature you don't own (Cleansing Touch, Finishing Blow, Mark for Death) now ask the GM's client to make the change through socketlib.
- Removed `elkan5e.macros.features.shadowRefuge` and `elkan5e.macros.features.soulConduit`. Their reminders now run on their own when you cast a spell.
- With DAE's Dependent Conditions setting on, the status effect DAE adds for a condition no longer applies the condition's rules a second time when the effect that gave the condition already carries them. Before, Elkan conditions from the compendium stacked with DAE's copy (for example, Hasted gave four times the speed).

# v1.14.3

## Bug Fixes

- Fixed minor content inaccuracies across zombie-family creatures and the spells-by-subclass spell list.

## Ancestry

- Added Merfolk.

## Backgrounds

- Maritime Background now grants a choice of three feats rather than just Strong Swimmer.

## Classes

**[Paladin](https://www.elkan5e.com/paladin)**

- NEW: Blackguard subclass.

## Equipment

- Updated Potions formatting to be clearer about their effects — potions now indicate Buff, Healing, or Utility depending on their effect instead of just saying "Potion", and "Consumed (1 Charge)" was changed to "Consumed on Use".

## Spells

- _[Prismatic Bolt](https://www.elkan5e.com/spells/prismatic-bolt)_: now automated — rolls the beam's damage type on 1d8 and applies the +10 bonus on a radiant result instead of prompting a manual damage type choice.
- _[Spirit Link](https://www.elkan5e.com/spells/spirit-link)_: now automated — links the two affected creatures so half of any damage taken by one is mirrored to the other, and ends the bond automatically on death, dismissal, or separation beyond 60 feet.
- Added dynamic lighting/darkness effects to _[Fog Cloud](https://www.elkan5e.com/spells/fog-cloud)_, _[Smoke Field](https://www.elkan5e.com/spells/smoke-field)_, _[Sleet Storm](https://www.elkan5e.com/spells/sleet-storm)_, _[Incendiary Cloud](https://www.elkan5e.com/spells/incendiary-cloud)_, and the Druid's Lurking Fog wild shape, so their obscuring clouds now visually darken the area on the canvas.
- Changed _[Wall of Fire](https://www.elkan5e.com/spells/wall-of-fire)_ — removed "Heavily Obscured" active effect and its description reference; the wall no longer obscures vision.

# v1.14.2

## Bug Fixes

- Fixed _[Black Tentacles](https://www.elkan5e.com/spells/black-tentacles)_ — now correctly says upcasting from 4th level instead of 2nd in Foundry.
- Fixed _[Stinking Cloud](https://www.elkan5e.com/spells/stinking-cloud)_.
- Fixed Standard Actions Grapple and Push — contested rolls now respect the midi-qol "fast forward ability checks" setting instead of always forcing a prompt.
- Fixed Rumination (Barbarian), Meditation (Monk), and Plan the Hunt (Ranger) formulas.
- Fixed ancestry and background stat inaccuracies.
- Fixed Abbot and _[Touch of Corrosion](https://www.elkan5e.com/spells/touch-of-corrosion)_ content errors.
- Fixed Elemental Attunement effect lookup (effects are matched by name, not label) and guarded against a bad element key.

## Ancestry

- Orc
    - Relentless Endurance automated — prompts to drop to 1 HP instead of 0 when reduced to 0 HP, tracking remaining uses automatically.

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Relentless Rage](https://www.elkan5e.com/barbarian#relentless-rage) now tracks uses via effect names instead of flags, so players can manually edit the count.
- Wild Blood
    - Keyed off `postUseActivity` and the feature identifier instead of a workflow/scope lookup that broke when the activity id didn't round-trip; dropped the redundant on-use active effect.

**[Cleric](https://www.elkan5e.com/cleric)**

- [Deceiver](https://www.elkan5e.com/classes/cleric/deceiver)
    - Shroud of Darkness updated to match the website — invisibility now ends on an attack or spell cast by the target.

**[Fighter](https://www.elkan5e.com/fighter)**

- [Bodyblock](https://www.elkan5e.com/feats/bodyblock) can now be picked by level 2 fighters.

**[Paladin](https://www.elkan5e.com/paladin)**

- Holy Nimbus: now deals damage effect similar to spirit guardians

**[Ranger](https://www.elkan5e.com/ranger)**

- [Unrelenting Focus](https://www.elkan5e.com/ranger#unrelenting-focus): now automatically also deals Mark for Death damage when the ranger isn't maintaining any ranger mark, not just when the specific target lacks the effect.
- [Precise Hunter](https://www.elkan5e.com/ranger#precise-hunter): now automatically grants advantage on attack rolls against any creature carrying Mark for Death.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Added Careful Spell Automation: Lets the sorcerer pick up to their Charisma modifier of targets to auto-succeed a save-forcing spell's save.

**[Wizard](https://www.elkan5e.com/wizard)**

- [Evoker](https://www.elkan5e.com/classes/wizard/evoker)
    - Automated Overchannel: an arm-only utility that forces max damage on the next qualifying spell-slot cast (up to 5th level), with escalating self-damage for repeat uses before a long rest.
- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - [Necromantic Surge](https://www.elkan5e.com/classes/wizard/necromancer#necromancer-necromantic-surge): reworked into a condition picker that lists which removable conditions the caster actually has, gated on self-targeting.

## Creatures

- Added a new Undead creatures module.
- Automated Undead Fortitude: Can be added as a special property or by adding the feature to the creature
- Creature stat blocks: upcast spell-like abilities (e.g. "_[Fireball](https://www.elkan5e.com/spells/fireball)_ (5th Level)") now correctly scale their healing/damage dice relative to the base spell instead of being skipped during sync.

## Equipment

- Added a Magic property to items.

## Game Rules

- Added darkness vision automation — attacking unseen targets, being blinded by darkness, and the Vision condition applying correctly — and routed the _[Darkness](https://www.elkan5e.com/spells/darkness)_ spell's light creation through socketlib so players can trigger it.

## Spells

- _[Blight](https://www.elkan5e.com/spells/blight)_: added plant-damage automation — flags plant/magical-plant targets for disadvantage on their save and tops up their damage to the maximized shared-formula amount.
- _[Detect Evil and Good](https://www.elkan5e.com/spells/detect-evil-and-good)_, _[Detect Magic](https://www.elkan5e.com/spells/detect-magic)_, and _[Detect Poison and Disease](https://www.elkan5e.com/spells/detect-poison-and-disease)_ now use a moving emanation region — creatures/objects are detected as they enter or leave the spell's radius, instead of only what's in range at the moment of casting.
- _[Death Ward](https://www.elkan5e.com/spells/death-ward)_ automated — consumes the effect and sets HP to 1 instead of 0 when the warded creature would otherwise drop.
- Changed _[Sanctuary](https://www.elkan5e.com/spells/sanctuary)_/_[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_ — removing a saved/failed target from the workflow no longer aborts the whole attack, so the roll chat card still shows for every other target.
- Reworked area-effect triggers to fire when a creature enters or moves through the area (instead of the old aura-check approach), with per-spell control over once-per-turn, wall-blocking, and friend/foe targeting: _[Antimagic Field](https://www.elkan5e.com/spells/antimagic-field)_, _[Antipathy/Sympathy](https://www.elkan5e.com/spells/antipathy%2Fsympathy)_, _[Arms of Earth](https://www.elkan5e.com/spells/arms-of-earth)_, _[Beacon of Hope](https://www.elkan5e.com/spells/beacon-of-hope)_, _[Blade Barrier](https://www.elkan5e.com/spells/blade-barrier)_, _[Cloudkill](https://www.elkan5e.com/spells/cloudkill)_, _[Continual Flame](https://www.elkan5e.com/spells/continual-flame)_, _[Entangle](https://www.elkan5e.com/spells/entangle)_, _[Grease](https://www.elkan5e.com/spells/grease)_, _[Gust of Wind](https://www.elkan5e.com/spells/gust-of-wind)_, _[Holy Aura](https://www.elkan5e.com/spells/holy-aura)_, _[Incendiary Cloud](https://www.elkan5e.com/spells/incendiary-cloud)_, _[Insect Plague](https://www.elkan5e.com/spells/insect-plague)_, _[Plant Growth](https://www.elkan5e.com/spells/plant-growth)_, _[Silence](https://www.elkan5e.com/spells/silence)_, _[Sleet Storm](https://www.elkan5e.com/spells/sleet-storm)_, _[Spike Growth](https://www.elkan5e.com/spells/spike-growth)_, _[Spirit Guardians](https://www.elkan5e.com/spells/spirit-guardians)_, _[Vortex](https://www.elkan5e.com/spells/vortex)_, _[Wall of Fire](https://www.elkan5e.com/spells/wall-of-fire)_, _[Web](https://www.elkan5e.com/spells/web)_, _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_, and _[Zone of Truth](https://www.elkan5e.com/spells/zone-of-truth)_.

## UI

- Added a Short Rest dialog prompt for short-rest-activation features, showing remaining uses and matching activation type case-insensitively.
- Added a configurable Death Save Reset Timing setting — controls when accumulated death save successes/failures are cleared (on HP recovery, at a short rest, or at a long rest).

## Misc

- Wired `reactionCondition` automation across reaction-granting items.
- Wired up additional automation hooks across items.
- Cleaned up leftover references to old subclass names (pre-rename) across several subclass features and _[Hold Creature](https://www.elkan5e.com/spells/hold-creature)_.
- Temporarily disabled custom movement type registration (crawl/long jump/high jump) pending further work.

# v1.14.1

## Bug Fixes

- Fixed Sneak Attack heavy weapon check logic (was incorrectly blocking finesse weapons) and improved nearby-enemy detection for qualifying adjacency.
- Fixed _[Haste](https://www.elkan5e.com/spells/haste)_ Lethargy — now correctly resolves the caster actor from the effect origin UUID instead of the effect parent.
- Fixed _[Life Drain](https://www.elkan5e.com/spells/life-drain)_ healing — now directly updates actor HP instead of using DamageOnlyWorkflow.
- Fixed _[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_ — now removes the real target from the workflow so damage is never applied, rather than returning false.
- Fixed _[Shield](https://www.elkan5e.com/spells/shield)_ — bonus now correctly applies only when cast above base level.
- Fixed _[Shield](https://www.elkan5e.com/spells/shield)_ — spell no longer adds an active effect when added to a character's sheet.
- Fixed [Extra Precision Attack (Rogue)](https://www.elkan5e.com/feats/extra-precision-attack) wording — "you can the level 7 or 11" corrected to "you can choose a level 7 or 11".
- Fixed [Extra Metamagic (Sorcerer)](https://www.elkan5e.com/feats/extra-metamagic) — feat no longer presents too many choice options at higher levels.
- Fixed _[Prismatic Bolt](https://www.elkan5e.com/spells/prismatic-bolt)_ — correctly placed at spell level 1.
- Fixed migration issue.
- Fixed reaction handling.

## Ancestry

- Aasimar
    - Replaced Radiant damage resistance with immunity to the Frightened condition.

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Swarmhost](https://www.elkan5e.com/classes/barbarian/swarmhost) (New Subclass)
    - Added features: Critical Mass, Disperse, Gather Swarm, Legion, Swarm Form, and Whirling Form (bludgeoning, piercing, and slashing variants).
- [Slayer](https://www.elkan5e.com/classes/barbarian/slayer) (New Subclass)
    - Added features: Death Curse, Death Haze, Life Tap, Rampage, and Slay.
- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - Fully automated — spell pools are now populated automatically from the chosen sorcerer subclass's origin spells, including late-level spells unlocked at barbarian levels 6, 10, and 14.
- [Berserker](https://www.elkan5e.com/classes/barbarian/berserker)
    - [Frenzy](https://www.elkan5e.com/classes/barbarian/berserker#berserker-frenzy) and Seeing Red: Description reformatted to bulleted lists (no mechanical changes).

**[Cleric](https://www.elkan5e.com/cleric)**

- [Deceiver](https://www.elkan5e.com/classes/cleric/deceiver) (renamed from Trickery Domain)
- [Lifebinder](https://www.elkan5e.com/classes/cleric/lifebinder) (renamed from Life Domain)
- [Reaper](https://www.elkan5e.com/classes/cleric/reaper) (renamed from Death Domain)

**[Monk](https://www.elkan5e.com/monk)**

- Open Hand renamed to Windwalker.

**[Paladin](https://www.elkan5e.com/paladin)**

- Avenger, Inquisitor, and Paragon
    - Oath spells restructured to grant one spell per level (3rd, 5th, 9th, 13th, 17th) instead of all at 3rd level.
    - Spell lists trimmed to remove redundant entries.

**[Ranger](https://www.elkan5e.com/ranger)**

- [Beastmaster](https://www.elkan5e.com/classes/ranger/beastmaster): Companion hit points now explicitly scale to Ranger class level instead of total character level.

**[Rogue](https://www.elkan5e.com/rogue)**

- [Sneak Attack](https://www.elkan5e.com/rogue#sneak-attack) automation improvements — see Bug Fixes.

**[Warlock](https://www.elkan5e.com/warlock)**

- Fey Patron renamed to Dreamweaver, Fiend Patron renamed to Hellcaller, Celestial Patron renamed to Radiant Servant.
- Advancement dialog now filters pact-specific invocations based on the actor's current pact boon, hiding Chain, Tome, and Warrior invocations that do not apply.
- [Pact of the Chain](https://www.elkan5e.com/warlock#pact-of-the-chain): Familiar hit points now explicitly scale to Warlock class level instead of total character level.

## Equipment

- Re-added spell scrolls for Cantrip through 9th level.
- Added Halberd +2 magic weapon.

## Feats

- [Mark of Affliction](https://www.elkan5e.com/feats/mark-of-affliction):
    - Automated — prompts the player to optionally poison a hit target, then fires a Constitution save against the ranger's spell DC.
- [Mark of Thorns](https://www.elkan5e.com/feats/mark-of-thorns):
    - Automated — retaliates against melee attackers who hit the ranger, dealing thorn damage via the feat item.
    - Duration increased from 1 minute to 10 minutes.
- [Field Medic](https://www.elkan5e.com/feats/field-medic): Changed to affect only one creature — you roll a Medicine check and heal the target by that amount.
- [Inspiring Performance](https://www.elkan5e.com/feats/inspiring-performance): Temporary hit points granted increased from your proficiency bonus to twice your proficiency bonus.
- [Opportunistic Strike](https://www.elkan5e.com/feats/opportunistic-strike): Changed from "No Action Cost" to "Once Per Turn".
- [Fey Step](https://www.elkan5e.com/feats/fey-step): Changed from 1/Long Rest to 1/Short Rest.
- [Bloodthirsty Focus](https://www.elkan5e.com/feats/bloodthirsty-focus): Changed from "No Action Cost" to "Once Per Turn".
- Various feats: Description formatting cleanup (no mechanical changes).

## Spells

- Automated _[Sanctuary](https://www.elkan5e.com/spells/sanctuary)_ — attacker must succeed on a Wisdom save before attacking a warded creature; successes are cached per turn so repeated attacks against the same creature don't re-roll.
- Automated _[Lesser Restoration](https://www.elkan5e.com/spells/lesser-restoration)_ — presents a dialog listing the target's removable conditions (blinded, deafened, paralyzed, poisoned, weakened) and removes the chosen one.
- Automated _[Greater Restoration](https://www.elkan5e.com/spells/greater-restoration)_ — automatically removes all applicable conditions (blinded, dazed, deafened, drained, paralyzed, stunned, poisoned, weakened, diseased) and one level of exhaustion.
- Updated _[Fire Shield](https://www.elkan5e.com/spells/fire-shield)_ — now also retaliates against melee spell attacks in addition to melee weapon attacks.
- Updated _[Spirit Guardian](https://www.elkan5e.com/spells/spirit-guardians)_ spell.
- Removed deprecated `async: true` from `Roll.evaluate()` calls in _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_, _[Vampiric Smite](https://www.elkan5e.com/spells/vampiric-smite)_, and _[Wrath of the Reaper](https://www.elkan5e.com/spells/wrath-of-the-reaper)_.

## Misc

- Added system identifiers to items across the compendium for consistent targeting by automation and migrations.
- Added weapon properties support.
- Movement type labels (Crawl, Long Jump, High Jump) now exist for later use in `lang/en.json`.
- Code cleanup and edge case handling.

# v1.14.0.2

## Bug Fixes

- Minor fixes to prices
- Fixed Tool Tips
- Removed Redundant Flags

# v1.14.0.1

## Bug Fixes

- Minor bug fixes and stability improvements.
- Fixed broken identifiers

# v1.14.0

## Bug Fixes

- Fixed Drained condition effect not applying correctly.
- Standardized effect timing across all ancestries, backgrounds, and class features — duration units changed from seconds to rounds, expiry set to `sourceEnd`, and `expiryMode: default` added where missing.

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Barbarian Defense bonus is now applied as a live active effect, updating dynamically when armor or ability scores change.

**[Cleric](https://www.elkan5e.com/cleric)**

- Automated Holy Strike — fires once per turn on the first hit, consistent with other on-hit class features.

**[Ranger](https://www.elkan5e.com/ranger)**

- Automated Mark for Death — applies bonus damage on hit using the ranger's scale value, with critical hit support.

**[Rogue](https://www.elkan5e.com/rogue)**

- Automated Sneak Attack — enforces once-per-turn usage, checks for advantage or a qualifying adjacent enemy, and scales damage by rogue level.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage)
    - Delayed Wild Surge effect and item now clean up correctly after a leveled spell cast or scroll use.

## Equipment

- Removed individual +1, +2, and +3 Adamantine, Cold Iron, and Silver weapon entries. These are now handled via enchantment effects, reducing compendium bloat.
- Merged Equipment and Magic Items compendium into a unified structure.
- Sorted and cleaned up compendium folder organization.

## Feats

- Updated Marksman feat.

## Game Rules

- Added Skill Critical Adjustment rule (toggle in settings): rolling a natural 1 on a skill check applies −5 to the total; rolling a natural 20 applies +5.
- Added Concentration Proficiency system: active effects can now grant proficiency or expertise on concentration saves via a flag, with no additional effect changes required.
- Added Burning condition automation: creatures that gain the Burning condition automatically receive a "Quench Burning" action item, which is removed when the condition ends.

## Spells

- Automated the following spells: _[Continual Flame](https://www.elkan5e.com/spells/continual-flame)_, _[Darkness](https://www.elkan5e.com/spells/darkness)_, Enlarge, _[Fire Shield](https://www.elkan5e.com/spells/fire-shield)_ (reflects damage to melee attacker), _[Haste](https://www.elkan5e.com/spells/haste)_ (applies Incapacitated for 1 turn when the effect expires), _[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_ (absorbs hits on a d20 roll, canceling attacks against the real target), Moon Beam, _[Shatter](https://www.elkan5e.com/spells/shatter)_ (constructs have disadvantage on the Con save), Vampiric Smite, _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_.
- Cleaned up language and references across spell entries.
- Made Emanation Spells work
- Made Ongoing Spells Work

## UI

- Update Dialog form rebuilt with improved validation — warns the user when no update options are selected before running.

## Misc

- Added GitHub Actions workflow for automated releases.
- Refactored pack build script (`packs.mjs`) for cleaner output handling.
- Merge Ancestry and Background Compendium Folders

# v1.13.8

## Misc

- Update to dnd 5.3.0 in v13

# v1.13.7

## Bug Fixes

- Rewired Relentless Endurance into actor update flow so the automation triggers again.
- Corrected spell placement/path issues in pack source:
    - `otherworldly-veil.json` moved to `level-5`
    - consolidated slash-named spell files to stable hyphenated files:
        - `level-2/blindness-deafness.json`
        - `level-2/enlarge-reduce.json`
        - `level-8/antipathy-sympathy.json`

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- [Jester](https://www.elkan5e.com/classes/bard/jester) features updated, including `cutting-words` automation/reference alignment.

**[Cleric](https://www.elkan5e.com/cleric)**

- Domain feature updates synchronized for `reaper` and `tricksters-misdirection`.

**[Druid](https://www.elkan5e.com/druid)**

- Subclass feature updates applied to `unseen-menace`, `quake`, and shepherd features.

**[Fighter](https://www.elkan5e.com/fighter)**

- Maneuver/feature updates synced for `brace`, `parry`, `tide-of-iron`, and `indomitable-squad`.

**[Monk](https://www.elkan5e.com/monk)**

- Feature updates synchronized for `deflect-attack`, `deflect-elements`, `slow-fall`, and `sweep`.

**[Paladin](https://www.elkan5e.com/paladin)**

- [Avenger](https://www.elkan5e.com/classes/paladin/avenger) features and alternative smite options updated for automation consistency.

## Creatures

- Added and updated many creature features (for example absorb flesh, agile, hold breath, leap, shapechanger, shared mind/senses, smoke form, toxic regeneration, undead fortitude, volatile creation).
- Refactored dire transformation feature layout by flattening the foldered structure and removing obsolete nested files.
- Synced multiple creature entries across aberration/beast/humanoid/ooze/plant/undead sources.
- Updated summoned-creature spell actor entries (`arcane-hand`, `arcane-sword`, `faithful-hound`, `flaming-sphere`, `rope-trick`, `spiritual-weapon`) and graveguard data.

## Equipment

- Added a large temporary tool/instrument content set under `packs/_source/elkan5e-equipment/temp/`.
- Updated hunting/trap items and spellcasting focus entries.
- Refreshed multiple magic item entries (armor, rings, gloves, staves, rods, weapon tiers) and related folder metadata files.
- Updated potion/resistance item records and related spell-potion data.

## Feats

- Updated feat and maneuver files for reaction handling and automation consistency (for example protection, bodyblock, brace, parry, ambush leader, quick wit).

## Game Rules

- Added full grapple/push automation modules.
- Expanded grapple/push behavior with size rules, contest handling, dead-creature handling, and skip-contest support.
- Split conditions into structured modules.
- Consolidated rule exports and flattened references module paths.
- Added/updated custom effect field wiring for push resist and burning-related fields in rules formatting setup.

## Spells

- Updated spell data entries across cantrip/level folders (including `vine-lash`, `thunderwave`, `crushing-wave`, `gust-of-wind`, `control-water`, and elementalist monk thunderwave variants).

# v1.13.6.1

## Bug Fixes

- Restored Vocals as a choice
- Removed broken links from gaming set
- Cleaned up some formatting inconsistencies in spells

# v1.13.6

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- Switched to two instrument proficiencies to reflect that instrument proficiencies are now by instrument category.

**[Druid](https://www.elkan5e.com/druid)**

- [Chthonic](https://www.elkan5e.com/classes/druid/chthonic)
    - Level 1 spells swapped to _[Color Spray](https://www.elkan5e.com/spells/color-spray)_ and _[Dissonant Whispers](https://www.elkan5e.com/spells/dissonant-whispers)_. _[Otherworldly Veil](https://www.elkan5e.com/spells/otherworldly-veil)_ replaces _[Passwall](https://www.elkan5e.com/spells/passwall)_ at level 5.

**[Ranger](https://www.elkan5e.com/ranger)**

- Ranger tool/vehicle options expanded to the whole list.

**[Rogue](https://www.elkan5e.com/rogue)**

- Ranger tool/vehicle options expanded to the whole list.

**[Warlock](https://www.elkan5e.com/warlock)**

- Fiend
    - Dark One's Own Luck is no longer consumed when it fails.

## Equipment

- Instruments are grouped into one of five categories, some crafting tools were combined, and all references to gaining tools are now consistent with these changes
    - Fleshed out items for the various instrument types.

## Feats

- Turn the Unholy now ends early if the cleric becomes incapacitated.

## Game Rules

- Updated Wild Surge tables to have the same updated spells as Wild Mages at levels 1 and 2.
- Update _[Faerie Fire](https://www.elkan5e.com/spells/faerie-fire)_ Wild Surge for non-sorcerers.

## Spells

- _[Otherworldly Veil](https://www.elkan5e.com/spells/otherworldly-veil)_ reworked as a level 5 spell that prevents several targets from seeing any creature you choose to shield from them.
- _[Snowball Swarm](https://www.elkan5e.com/spells/snowball-swarm)_ reworked as a cantrip that scales to larger sizes.
- _[Spook](https://www.elkan5e.com/spells/spook)_ reworked as a cantrip with a casting time of 1 action.
- Some new Artificer spells
    - _[Master's Touch](https://www.elkan5e.com/spells/masters-touch)_ spell for artificers and diviners.
    - _[Metalline Weapon](https://www.elkan5e.com/spells/metalline-weapon)_ spell (3rd level) for artificers and transmuters.
    - _[Reconstruct](https://www.elkan5e.com/spells/reconstruct)_ spell for artificers and transmuters.
    - _[Touch of Corrosion](https://www.elkan5e.com/spells/touch-of-corrosion)_ spell for artificers, transmuters, and water savants.

# v1.13.5

## Bug Fixes

- _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_ now applies drained to all targets with safer token resolution; halves on successful saves.
- v13 update dialog spacing/line breaks cleaned to avoid stray `<br>` artifacts.
- Fixed issues casting Warlock spells.

## Classes

- Made Mounted Combat a fighting style

**[Cleric](https://www.elkan5e.com/cleric)**

- Trickery Domain
    - Added Shadow Refuge reminder on qualifying illusion spells.

**[Ranger](https://www.elkan5e.com/ranger)**

- [Spellbreaker](https://www.elkan5e.com/classes/ranger/spellbreaker)
    - Reworked level 3 features into a single Magic Shackles feature that marks a target and applies half speed, siphoned, and damage effects against that target.
    - Reworked Rend Magic to break concentration, impose blind, and prevent teleportation with a 1/short rest recovery.

**[Wizard](https://www.elkan5e.com/wizard)**

- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - Added Soul Conduit reminder for necromancy spells (level >=1).
    - Added Necromantic Surge reminder for necromancy spells (level >=3) with optional dialog prompt.

## Creatures

- Added new mounts and monsters, keeping their stat blocks synchronized with the summon machinery.

## Equipment

- Coinpouch containers now saved under slugged filenames instead of `_container.json`.
- New summoned-creature equipment items introduced with the summoned-creatures pack (e.g., elementals, animated objects, spirit weapons, flying carpets, mounts).
- Broad wave of SRD magical items added or refreshed across equipment packs (wands, rods, rings, staves, decks, spheres, stones, etc.), formatted and normalized for Elkan 5e; no automation added for these items.

## Game Rules

- Revised Mount Rules
- Expanded tool type mappings across SRD/legacy/Elkan modes; retagging utility (`updateToolTypes`) tidied.
- Pack extraction/cleaning now sanitizes HTML, italicizes spell references, prunes empty flags, backfills identifiers, and skips folder metadata.
- Containers are renamed on extract to slugged filenames; folder metadata retained but excluded from clean.
- Aligned the creature workflows with the summoned-creatures updates.
- Updated class spell advancements so subclass spell lists and School of Magic spell lists automatically refresh when their sources change.

## UI

- Added localized notification strings for Soul Conduit, Necromantic Surge, and Shadow Refuge reminders.
- Minor layout tidy in the v13 update dialog.

## Misc

- New actor pack: `elkan5e-summoned-creatures` with supporting items/spells/folders.
- Added `scripts/validate-packs-json.js` helper.
- Removed legacy helper scripts, logs, caches, and shell helpers.
- General JSON formatting/description cleanup to strip redundant `<br>` and noisy attributes across packs.
- Formatting/identifier cleanup to all features.
- Added name lookups to generic creature features, automated Creature Feature updates so changes cascade to every creature entry, and ensured creatures copied into the summoned-creatures pack stay synchronized with their source data.

# v1.13.4

## Bug Fixes

- Cover status now work appropriately.
- Fixed Advantage and Disadvantage Conditions.

## Ancestry

- Genasi now properly count as elementals.

## Creatures

- Added mount stat blocks.
- Added Unique Phantom Steed block.

## Equipment

- Removed redundant dart and torch class equipment bundles from the compendium.
- Corrected Padded Armor to AC 11 to match the Elkan 5e gear rules.

## Feats

- _[Phantom Steed](https://www.elkan5e.com/spells/phantom-steed)_ now creates a summoned creature and includes a dedicated summon entry for automation.

## Game Rules

- Blinded Condition no longer affects Tremorsense and Blindsight.
- Replaced the Tools setting with Elkan, Legacy, and SRD list options and added an automatic migration from the old boolean flag.
- Overhauled the tool configuration to swap entire tool lists (including the legacy list that mirrors the previous behavior), align the default list with the new crafting rules, clean up legacy entries, and retag compendium tool items so their types match the selected list.
- Reworked the Invisible condition so advantage/disadvantage now depends on whether creatures can actually see each other, and automatically set midi-qol's invisibility optional rule to vision-based handling.
- Updated condition handling so cover effects migrate into the condition list with exclusive groups, ordering, and cover bonuses applied automatically.
- Cover statuses now include exclusive grouping.
- Advantage and Disadvantage statuses are now mutually exclusive.
- Obscured statuses are now mutually exclusive.

## Spells

- Added the _[Barrier](https://www.elkan5e.com/spells/barrier)_ cantrip to the sorcerer, wizard, and warlock spell lists.

## UI

- Added a "Become a Patron" button to the modules list.

## Misc

- Standardized class feature reference macros across the module for consistent automation.
- Class and subclass features now rely on reference macros for conditions, damage types, and keyword tooltips to keep automation aligned.
- Added localized strings for the new tool list options and introduced a README for the project.
- Standardized descriptions to the streamlined reference macro format, removing redundant headers and tagging keywords.

# v1.13.3

## Bug Fixes

- Many fixes for Wild Surges
- Fixed Siphoned and Weakened not functioning properly

## Classes

**[Cleric](https://www.elkan5e.com/cleric)**

- New Subclass Trickery Domain

**[Druid](https://www.elkan5e.com/druid)**

- Shepard Druid
    - Removed Fast Climber

**[Ranger](https://www.elkan5e.com/ranger)**

- [Spellbreaker](https://www.elkan5e.com/classes/ranger/spellbreaker)
    - [Magic Shackles](https://www.elkan5e.com/classes/ranger/spellbreaker#spellbreaker-magic-shackles) is now 3/Short Rest and no longer requires concentration

**[Wizard](https://www.elkan5e.com/wizard)**

- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer) Revisions
    - [Spectral](https://www.elkan5e.com/wizard#spectral) Graveguard base damage increased to 1d8
    - [Cadaverous](https://www.elkan5e.com/wizard#cadaverous) and Skeletal Graveguards now have martial weapon proficiency by default
    - Rearranged abilities to grant stronger features at earlier levels
    - Added new Level 14 features: Undead Apotheosis and Ritual of Endless Night

## Equipment

- Mana potions now restore only one spell slot, with the level determined by rarity

## Feats

- Feats that grant an extra smite option, precision attack, or wild shape option now grant two instead of one

## Game Rules

- Creatures that can see invisible creatures no longer suffer penalties when doing so

## Spells

- New Artificer cantrips have been added
- Formatting for all spells has been completed using the Elkan format, but updates are still in progress

## Misc

- Set up required features for feats and related systems
- Transformation-related activities (Shapeshift, _Alter Self_, etc.) should now function correctly

# v1.13.2.1

## Bug Fixes

- Fixed issue where there was 2 copies of engineering

# v1.13.2

## Bug Fixes

- [Fey Step](https://www.elkan5e.com/feats/fey-step) feat activation is now correctly flagged as a bonus action and consumes one per-rest use when triggered, aligning the feat with its intended timing.
- Restored missing material components for certain spells.
- Fixed the action cost on Abjurer's Control Magic.

## Backgrounds

- Backgrounds now grant clothing.

## Classes

- All classes now provide starter equipment containing mundane items.

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - Updated Wild bloodrager to now use _[Chromatic Orb](https://www.elkan5e.com/spells/chromatic-orb)_
    - Also made it so that you can rename your spells and not run into issues.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Draconic
    - _[Dragon's Breath](https://www.elkan5e.com/spells/dragons-breath)_ is now the 2nd-level spell granted instead of _[Alter Self](https://www.elkan5e.com/spells/alter-self)_.
- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage)
    - Now _[Chromatic Orb](https://www.elkan5e.com/spells/chromatic-orb)_ and _[Prismatic Bolt](https://www.elkan5e.com/spells/prismatic-bolt)_ are granted at Levels 1 and 2, rather than _[Prismatic Bolt](https://www.elkan5e.com/spells/prismatic-bolt)_ and _[Mirror Image](https://www.elkan5e.com/spells/mirror-image)_.

## Equipment

- Common adventuring gear has been expanded to include clothing, containers, ropes, and more.
- Additional potions have been added. These use the Elkan 5e style with automation but are subject to change.
- Poisons have been added in Elkan format (also subject to change).

## Game Rules

- Added Bonus Action and Reaction reference pages clarifying action economy guidance in the Combat Journal entry.

## Spells

- All SRD spells added by 2024 (and selected for Elkan) have been converted into our format and automated, except _Tsunami_.
- _Ensnaring Strike_ renamed to _[Ensnaring Vine](https://www.elkan5e.com/spells/ensnaring-vine)_.
- Power Word Heal renamed to _[Power Cure](https://www.elkan5e.com/spells/power-cure)_.
- Starry Wisp renamed to _[Celestial Bolt](https://www.elkan5e.com/spells/celestial-bolt)_.
- _[Prismatic Bolt](https://www.elkan5e.com/spells/prismatic-bolt)_ is now a 2nd-level spell.
- All Elkan spells now include flavor text.
- Most 6th level spells have been updated to the Elkan format. Some are fully updated, while others currently only have formatting changes.

## UI

- Removed Elkan 5e from the beginning of some compendiums

## Misc

- Weapon records now include `elkan5e.com` URLs in their source metadata.
- The Magic Item Compendium is now available for players.

# v1.13.1.2

## Bug Fixes

- Fixed a startup error caused by leftover code.

# v1.13.1.1

# v1.13.1

## Bug Fixes

- Fixed Conditions again (there was a merging issue previously)
- Fixed Danger Sense so it no longer gives advantage and now properly applies the proficiency bonus
- Healing spells have been fixed so that healing will no longer throw errors

## Classes

**[Cleric](https://www.elkan5e.com/cleric)**

- Death Domain
    - Draw Upon Vitality is now free

**[Paladin](https://www.elkan5e.com/paladin)**

- [Paragon](https://www.elkan5e.com/classes/paladin/paragon)
    - [Aura of Devotion](https://www.elkan5e.com/classes/paladin/paragon#paragon-aura-of-devotion) now provides immunity to being goaded

**[Warlock](https://www.elkan5e.com/warlock)**

- Warlock spellcasting has been updated to use Foundry's new system and no longer relies on Active Effects. The previous version may have caused lag.
- [Pact of the Chain](https://www.elkan5e.com/warlock#pact-of-the-chain) is now mostly automated and can be applied by dragging the new class onto your familiar’s sheet

**[Wizard](https://www.elkan5e.com/wizard)**

- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - Fixed Spectral Graveguard’s Life Drain

## Creatures

- Added and reworked CR 0 creatures for familiars

## Equipment

- Added Healing Potions
- Added Mana Potions
- Increased the cost of Scrolls

## Feats

- Find Familiar has been reworked and now allows you to choose any CR 0 beast
- Find Familiar now uses a class and is mostly automated, allowing it to be dragged onto a creature’s sheet

## Game Rules

- Engineering has been fully implemented and added to the Fighter, Ranger, and Rogue class lists at level 1

## Spells

- _[Protection from Curses](https://www.elkan5e.com/spells/protection-from-curses)_ now affects up to 6 creatures
- Clarified that you know the relative position with _[Locate Creature](https://www.elkan5e.com/spells/locate-creature)_

## Misc

- All Saves now have the ability to simply click on them and roll and GMs now have the ability to request a roll simply from the description

# v1.13.0.5

## Misc

- Adjusted the release automation job.

# v1.13.0.4

## Bug Fixes

- Fixed conditions active effects not working properly

## UI

- Added new Skill Engineering that will be put into use soon
- Sorted actions alphabetically for choices in classes

## Misc

- Cleaned up github actions
- Commented out the warlock spell progression that wasn't in use anyways

# v1.13.0.3

## Bug Fixes

- Fixed Barbarian Defense so it calculates correctly while unarmored and only runs once regardless of how many GMs are present; see the [v1.13.0 release notes](https://github.com/etoy22/elkan5e/releases/tag/v1.13.0) for additional details.

# v1.13.0.2

## Bug Fixes

- Patched the v1.13.0 release package; see the [release notes](https://github.com/etoy22/elkan5e/releases/tag/v1.13.0) for context.

# v1.13.0.1

## Bug Fixes

- Addressed earlier release packaging issues; see the [v1.13.0 release notes](https://github.com/etoy22/elkan5e/releases/tag/v1.13.0) for details.

# v1.13.0

## Bug Fixes

- Some spells caused errors when turned into scrolls—this has now been fixed.
- Not sure when it was removed but just in case _[Spare the Dying](https://www.elkan5e.com/spells/spare-the-dying)_ has an activity

## Ancestry

- Dragonborn
    - Breath Weapons now use a single activity that automatically chooses the higher of Charisma or Constitution.

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Barbarian Defense has been automated.

**[Paladin](https://www.elkan5e.com/paladin)**

- Sapping Smite's drained effect now works.

**[Rogue](https://www.elkan5e.com/rogue)**

- Slicing Blow's drained effect now works.

**[Wizard](https://www.elkan5e.com/wizard)**

- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - [Spectral](https://www.elkan5e.com/wizard#spectral) Empowerment's drained effect now works.
    - [Spectral](https://www.elkan5e.com/wizard#spectral) Graveguard: Life Drain now works.

## Game Rules

- New condition: Transformed
- New token-only conditions: Bloodied, Hiding, Stable, Squeezing
- Icon colors updated to better match theme aesthetics.

## Spells

- _[Enlarge/Reduce](https://www.elkan5e.com/spells/enlarge%2Freduce)_ spell automated.
- _[Speak with Animals](https://www.elkan5e.com/spells/speak-with-animals)_ now grants a custom language.
- _[Enervate](https://www.elkan5e.com/spells/enervate)_, _[Life Drain](https://www.elkan5e.com/spells/life-drain)_, _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_, and _[Wrath of the Reaper](https://www.elkan5e.com/spells/wrath-of-the-reaper)_ drained effects now work.
- _[Arcane Lock](https://www.elkan5e.com/spells/arcane-lock)_ increase DC to 25 + spell level.

## UI

- Codebase converted to V2 version, including popups.
- A new popup will appear on first load of Elkan, allowing you to migrate all your features. You can access it again anytime from **Elkan Settings**.
- This system will still work if you rename the file, as long as the identifier hasn’t been changed. The only thing that might be lost is any changes made to the description.
- **Warning:** This Migration Tool is in beta. It may cause bugs or interact with custom content in unexpected ways. We strongly recommend you make a backup of the world before running it. If you find an issue, you can report it on our [Discord](https://discord.gg/4Z2c7b6).

## Misc

- Replaced `@attributes.spelldc` with `@attributes.spell.dc`.
- Replaced `@spellLevel` with `@spell.level`.
- System now works with JSON files, allowing for easier editing and merging.
- Removed stale/old code that didn't do anything
- Moved rest of code to the script side except for conditions

# v1.12.27

## Bug Fixes

- Fixed Standard Action

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- [Warchanter](https://www.elkan5e.com/classes/bard/warchanter)
    - Fixed Warchant

**[Druid](https://www.elkan5e.com/druid)**

- [Wild Shape](https://www.elkan5e.com/druid#wild-shape) now resets on a Short Rest
- Revised Druid subclasses
- Grassland -> Shepard
    - New spell list
    - New level 10 feature
    - Features renamed
    - Shepard's Ward now has limited uses
- Mountain -> Earthshaker
    - New spell list
    - New level 6 feature
    - Level 10 feature wording updated
- Underworld -> Chthonic
    - New spell list
    - Level 3 and 6 features adjusted
    - New level 10 feature

**[Monk](https://www.elkan5e.com/monk)**

- [Shadowdancer](https://www.elkan5e.com/classes/monk/shadowdancer)
    - Fixed incorrect 14th-level feature

**[Ranger](https://www.elkan5e.com/ranger)**

- Fixed progression chart in class item description

## Game Rules

- Added _trigger_ lines to all reactions (features and spells)

## Spells

- All level 5 spells are complete
- _[Thaumaturgy](https://www.elkan5e.com/spells/thaumaturgy)_ no longer has a limit of 3 effects at once
- _[Prestidigitation](https://www.elkan5e.com/spells/prestidigitation)_ no longer has a limit of 3 effects at once
- _Speak with Plants_ renamed to _[Speak with Nature](https://www.elkan5e.com/spells/speak-with-nature)_ and improved again, with an upcasting option. Replaces _Commune with Nature_
- _[Banishment](https://www.elkan5e.com/spells/banishment)_ damage automation occurs only on success
- _[Stinking Cloud](https://www.elkan5e.com/spells/stinking-cloud)_ now lightly obscures the area instead of heavily obscuring it
- _[Cloudkill](https://www.elkan5e.com/spells/cloudkill)_ now lightly obscures the area instead of heavily obscuring it
- _[Curse of Doom](https://www.elkan5e.com/spells/curse-of-doom)_ now deals one-time damage instead of damage over time
- _[Gentle Repose](https://www.elkan5e.com/spells/gentle-repose)_ now includes a permanent casting option

# v1.12.26

## Bug Fixes

- Narrow Escape now actually has uses now says that its a Background Feature

## Classes

**[Monk](https://www.elkan5e.com/monk)**

- Open Hand
    - Added Twin Currents as a new 3rd level feature

**[Paladin](https://www.elkan5e.com/paladin)**

- Update Cleansing Touch to use the Elkan version

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Increased number of spells known at level 1 from 2-4

**[Warlock](https://www.elkan5e.com/warlock)**

- Level 11 pact boon invocations are now core class features.
- Invocation choice moved from level 11 to level 13
- Increased spells known slightly to match bard

## Feats

- [Grapple Hold](https://www.elkan5e.com/feats/grapple-hold) now allows easily dragging grappled creatures
- [Brawler](https://www.elkan5e.com/feats/brawler) feat reworked as level 1 with no prerequisites. Now allows for viable improvised weapons and grappling on attacks of opportunity
- [Enraged Presence](https://www.elkan5e.com/feats/enraged-presence) no longer stack with expertise
- [Enraged Prowess](https://www.elkan5e.com/feats/enraged-prowess) no longer stack with expertise
- 6 new feats, including 4 ancestry-specific feats
    - [Human Versatility](https://www.elkan5e.com/feats/human-versatility)
    - [Naturally Stealthy](https://www.elkan5e.com/feats/naturally-stealthy)
    - [Stonecunning](https://www.elkan5e.com/feats/stonecunning)
    - [Draconic Flight](https://www.elkan5e.com/feats/draconic-flight)
    - [Powerful Build](https://www.elkan5e.com/feats/powerful-build)
    - [Inspiring Performance](https://www.elkan5e.com/feats/inspiring-performance)

## Spells

- _[Passwall](https://www.elkan5e.com/spells/passwall)_ now bypasses _[wall of force](https://www.elkan5e.com/spells/wall-of-force)_ and forcecage
- Shortened spell flavor text where it was too long
- Some updated 5th level spells

# v1.12.25.1

## Spells

- _[Lesser Restoration](https://www.elkan5e.com/spells/lesser-restoration)_ now removes weakened
- Reworked Dispel Evil and Good as _[Break Enchantment](https://www.elkan5e.com/spells/break-enchantment)_

## Misc

- Updated Summary of Changes

# v1.12.25

## Bug Fixes

- _[Alter Self](https://www.elkan5e.com/spells/alter-self)_ active effect choice no longer appears twice
- _[Healing Word](https://www.elkan5e.com/spells/healing-word)_ now works on Constructs
- Cover was previously listed twice under conditions — now fixed
- Celestial Warlock's Heavenly Aspect feature has been corrected

## Ancestry

- Flagged Soul Gem and Inorganic Form as Ancestry Features
- Dwarf darkvision increased to 120 ft.
- Large Frame renamed to Powerful Build

## Classes

- Fixed the “Ability Score Improvement or feat” level-up logic — all feats now grant ASI benefits

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Barbarian’s Defense moved to level 1
- [Rage](https://www.elkan5e.com/barbarian#level-2) and Rumination moved to level 2
- [Reckless Attack](https://www.elkan5e.com/barbarian#reckless-attack) reverted to its original form
- [Brutal Strike](https://www.elkan5e.com/barbarian#brutal-strike) added at level 11

**[Fighter](https://www.elkan5e.com/fighter)**

- [Champion](https://www.elkan5e.com/classes/fighter/champion)
    - Fixed an issue where Improved Fighting Styles were not accessible at the correct level

**[Monk](https://www.elkan5e.com/monk)**

- Deflect Missiles reworked as Deflect Attacks: always costs 1 ki, reduces damage from all attacks, and allows redirection
- Diamond Soul renamed to Monk's Resilience

**[Paladin](https://www.elkan5e.com/paladin)**

- [Lay on Hands](https://www.elkan5e.com/paladin#lay-on-hands) and Cleansing Touch are now bonus actions
- Removed Divine Health

**[Ranger](https://www.elkan5e.com/ranger)**

- [Unrelenting Focus](https://www.elkan5e.com/ranger#unrelenting-focus) now allows you to deal Mark for Death damage even when no mark is active
- Added Precise Hunter feature at level 17

**[Rogue](https://www.elkan5e.com/rogue)**

- [Sneak Attack](https://www.elkan5e.com/rogue#sneak-attack) and Precision Attack can now critically hit in the Foundry code
- [Mystic Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster)
    - Updated Mystic-specific Precision Attacks to use the revised damage

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- _[Extended Spell](https://www.elkan5e.com/spells/extended-spell)_ now grants advantage on saves to maintain concentration on the affected spell
- _[Accurate Spell](https://www.elkan5e.com/spells/accurate-spell)_ renamed to _[Seeking Spell](https://www.elkan5e.com/spells/seeking-spell)_; now costs only 1 sorcery point
- _[Careful Spell](https://www.elkan5e.com/spells/careful-spell)_ now prevents half damage, like Sculpt Spell

**[Warlock](https://www.elkan5e.com/warlock)**

- Lowered level requirements for several invocations
- Contact Other Plane reworked as a 7th-level Warlock feature instead of a spell
- [One With Shadows](https://www.elkan5e.com/invocations/one-with-shadows) now allows movement
- [Witch Sight](https://www.elkan5e.com/invocations/witch-sight) now simply grants truesight
- [Gaze of Two Minds](https://www.elkan5e.com/invocations/gaze-of-two-minds) is no longer restricted by creature type, does not require an action to maintain, and lasts 1 hour
- [Fiendish Vigor](https://www.elkan5e.com/invocations/fiendish-vigor) is now decoupled from _[False Life](https://www.elkan5e.com/spells/false-life)_ and always grants 10 temporary hit points
- Added new invocation: [Gift of the Depths](https://www.elkan5e.com/invocations/gift-of-the-depths)
- Re-added [Lifedrinker](https://www.elkan5e.com/invocations/lifedrinker) at level 11, inspired by the 2024 rules — replaces the previous option

## Equipment

- Unarmed Strikes are now always considered light — you can now punch with your off hand

## Feats

- Replaced Crafter feat with [Multitalented](https://www.elkan5e.com/feats/multitalented), which allows choosing any tools or mounts
- Removed Combat Casting
- [Bodyblock](https://www.elkan5e.com/feats/bodyblock) reworked into a reaction that reduces a target’s speed to 0 upon approach
- [Enraged Presence](https://www.elkan5e.com/feats/enraged-presence) is now passive and always active
- [Enraged Prowess](https://www.elkan5e.com/feats/enraged-prowess) is now passive and always active
- Added features from 2024 Alert to [Danger Sense](https://www.elkan5e.com/feats/danger-sense)
- [Turn the Unholy](https://www.elkan5e.com/feats/turn-the-unholy) reworked to be less undead-specific and less debilitating
- [Master of Minor Magics](https://www.elkan5e.com/feats/master-of-minor-magics) has a larger list of possible spells and now allows casting them as a bonus action

## Game Rules

- You no longer need a free hand for material components — it was too annoying, finicky, and required too many exceptions
- Incapacitated now prevents speech
- Added a rule for sign language and verbal components
- "Emanation" is now the standard term used for radii around a creature

## Spells

- _[Conjure Woodland Beings](https://www.elkan5e.com/spells/conjure-woodland-beings)_ now allows summoning plants
- _[Lesser Restoration](https://www.elkan5e.com/spells/lesser-restoration)_ no longer removes disease
- _[Phantom Steed](https://www.elkan5e.com/spells/phantom-steed)_ reverted to a 1-action casting time

# v1.12.24.1

## Bug Fixes

- Creature type references now work properly.

# v1.12.24

## Bug Fixes

- Added _[Enervate](https://www.elkan5e.com/spells/enervate)_ to spell lists.
- Creature type references now work properly.

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- Removed Song of Rest.
- [Jack of All Trades](https://www.elkan5e.com/bard#jack-of-all-trades) is now gained at level 2.
- [Bardic Inspiration](https://www.elkan5e.com/bard#bardic-inspiration) is now a reaction.
- Inspiring Performance has been removed to streamline related bard features.
- Bard Magical Secrets no longer allows selecting ranger or paladin spells.
- [Jester](https://www.elkan5e.com/classes/bard/jester)
    - [Cutting Words](https://www.elkan5e.com/classes/bard/jester#jester-cutting-words) is now a reaction.
- [Lorekeeper](https://www.elkan5e.com/classes/bard/lorekeeper)
    - [Voice of Legend](https://www.elkan5e.com/classes/bard/lorekeeper#lorekeeper-voice-of-legend) reworked to allow rolling twice for Bardic Inspiration each time.
    - [Foretold Victory](https://www.elkan5e.com/classes/bard/lorekeeper#lorekeeper-foretold-victory) is now 1/short rest instead of 1/long rest.
- New Warchanter subclass.

**[Fighter](https://www.elkan5e.com/fighter)**

- [Second Wind](https://www.elkan5e.com/fighter#second-wind) now allows you to move up to half your speed without provoking opportunity attacks.
- [Indomitable](https://www.elkan5e.com/fighter#indomitable) is now 3/long rest immediately, can be used on skill checks, and increases to 2d10 at level 13.

**[Monk](https://www.elkan5e.com/monk)**

- [Step of the Wind](https://www.elkan5e.com/monk#step-of-the-wind) now grants both Dash and Disengage at the same time.
- [Ki-Empowered Strikes](https://www.elkan5e.com/monk#ki-empowered-strikes) now count as adamantine, cold iron, and silver.

**[Ranger](https://www.elkan5e.com/ranger)**

- Added Acrobatics to the ranger skill list.
- Expertise is now granted at level 2.
- [Tireless](https://www.elkan5e.com/ranger#tireless) feature replaces Expertise at level 15.

**[Rogue](https://www.elkan5e.com/rogue)**

- Decreased the cost of most precision attack options.
- Knockdown no longer works on creatures larger than Large.
- Fixed rogue multiclass proficiencies.
- Rogues can choose from previous lists of precision attacks at higher levels and gain a new precision attack at level 15 instead of more expertise.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Effortless Metamagic](https://www.elkan5e.com/sorcerer#effortless-metamagic) no longer has a sorcery point limit.
- Draconic
    - Draconic Resilience changed to 13 + CHA from 14 + DEX.

**[Warlock](https://www.elkan5e.com/warlock)**

- Eldritch Recovery no longer mentions Wizard.
- Fiend
    - Spell list changed: lost _[Blindness/Deafness](https://www.elkan5e.com/spells/blindness%2Fdeafness)_, _[Dominate](https://www.elkan5e.com/spells/dominate)_, and _[Hallow](https://www.elkan5e.com/spells/hallow)_; gained _[Suggestion](https://www.elkan5e.com/spells/suggestion)_, _[Geas](https://www.elkan5e.com/spells/geas)_, and _[Insect Plague](https://www.elkan5e.com/spells/insect-plague)_.
    - Dark One's Blessing no longer requires you to last-hit the target, but provides fewer temporary hit points.

**[Wizard](https://www.elkan5e.com/wizard)**

- Wizards now always get Arcana as a bonus skill; Nature is added to their skill list, and they get expertise in one skill only.
- Reduced the number of known spells for wizards from spell levels 6–9 from 4 to 3.
- [Evoker](https://www.elkan5e.com/classes/wizard/evoker)
    - Swapped level 3 and 6 features.
- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - Added missing activity for Necromantic Surge.

## Equipment

- Non-magical Lance and Rapier now use the new image.

## Feats

- Dabbler is now repeatable.
- Magic Dilettante is now repeatable.
- Countercharm works more reliably and is now a reaction.

## Game Rules

- New Influence and Study actions.
- Standardized rules for levels of skill proficiency (expertise, etc.).

## Spells

- _[Shadow Strike](https://www.elkan5e.com/spells/shadow-strike)_ rewritten as an action.
- _[Phantasmal Killer](https://www.elkan5e.com/spells/phantasmal-killer)_ now sets speed to 0 rather than incapacitating, and damage is increased to 6d10.
- New 5th-level ranger spell: _[Phantom Carnage](https://www.elkan5e.com/spells/phantom-carnage)_.

# v1.12.23.1

## Bug Fixes

- Fixed Spellbreaker and Avenger missing the class identifier allowing them to function with advancements.

# v1.12.23

## Bug Fixes

- Add material component for _[Rend the Veil](https://www.elkan5e.com/spells/rend-the-veil)_

## Backgrounds

- Increase number of known languages per background by one

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Reckless Attack](https://www.elkan5e.com/barbarian#reckless-attack) now tied to short rest rather than long rest

**[Bard](https://www.elkan5e.com/bard)**

- Renamed College of Noise to Cacophony:
    - Blasting Volume 20 ft. cone -> 30 ft. cone

## Equipment

- Added new custom icon for rapiers and lances

## Game Rules

- Clarified drawing weapons for thrown weapons
- Added Creature Types

## Spells

- Clarified _[Magic Aura](https://www.elkan5e.com/spells/magic-aura)_'s mask option
- Add damage to _[Banishment](https://www.elkan5e.com/spells/banishment)_, which is dealt on a successful save. If damage reduces you to 0, banish to home plane nonlethally.
- Stillness of Mind now removes goaded and confused

# v1.12.22

## Bug Fixes

- Fixed pricing for cold iron, silver, and adamantine ammunition
- Fixed an issue causing condition icon images to be missing
- Scrying Summon now invisible
- Fix _[Otherworldly Veil](https://www.elkan5e.com/spells/otherworldly-veil)_ to use Int instead of Dex
- Fixed Issue where druidic and thieves cant appear multiple times in (2014 DND)
- Removed second draconic language appearing (2024 DND)
- Fixed issues with a duplicate flamestrike spell in compendium

## Classes

**[Paladin](https://www.elkan5e.com/paladin)**

- Renamed Oath of Devotion to Paragon
- New Vengeance Subclass

**[Ranger](https://www.elkan5e.com/ranger)**

- New Spellbreaker Subclass

**[Warlock](https://www.elkan5e.com/warlock)**

- Fey
    - Added _[Conjure Woodland Creature](https://www.elkan5e.com/spells/conjure-woodland-creature)_ to expanded list

**[Wizard](https://www.elkan5e.com/wizard)**

- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - [Spectral](https://www.elkan5e.com/wizard#spectral) Graveguard force damage

## Equipment

- Firearms have been added

## Feats

- Expanded Fast Loading feat to allow loading weapons using a shield arm or a hand holding another one-handed ammunition weapon.
- Ambidextrous Might renamed to Ambidexterity

## Spells

- Added _[Guardian of Faith](https://www.elkan5e.com/spells/guardian-of-faith)_, _[Mass Cure Wounds](https://www.elkan5e.com/spells/mass-cure-wounds)_, _[Commune](https://www.elkan5e.com/spells/commune)_, _[Planar Binding](https://www.elkan5e.com/spells/planar-binding)_ to the paladin spell list
- Added _[Dispel Magic](https://www.elkan5e.com/spells/dispel-magic)_, _[Arcane Eye](https://www.elkan5e.com/spells/arcane-eye)_, _[Mislead](https://www.elkan5e.com/spells/mislead)_, _[Mass Cure Wounds](https://www.elkan5e.com/spells/mass-cure-wounds)_, _[Divination](https://www.elkan5e.com/spells/divination)_, _[Dream](https://www.elkan5e.com/spells/dream)_, _[Conjure Elemental](https://www.elkan5e.com/spells/conjure-elemental)_ to the ranger spell list
- Conjure Woodland Beings and Conjure Fey merged into a single 4th level spell
- Conjure Minor Elementals and _[Conjure Elemental](https://www.elkan5e.com/spells/conjure-elemental)_ merged into a single 4th level spell
- Added _[Intercession](https://www.elkan5e.com/spells/intercession)_ as a 3rd level spell for clerics, paladins, and spellbreakers

## Misc

- Add SRD (2024) to legal documentation

# v1.12.21

## Bug Fixes

- Fixed a few spells that were missing or erroneously listed in some class spell lists in the journal.
- _[Guiding Bolt](https://www.elkan5e.com/spells/guiding-bolt)_ now expires correctly.
- _[Phantasmal Killer](https://www.elkan5e.com/spells/phantasmal-killer)_ now adds the incapacitated condition.

## Backgrounds

- Forge-Bound
    - Feature options changed to [Armor Training](https://www.elkan5e.com/feats/armor-training), [Weapon Training](https://www.elkan5e.com/feats/weapon-training), or [Crafter](https://www.elkan5e.com/feats/crafter).

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- Now always gains performance as a skill in addition to a choice of three skills.

**[Druid](https://www.elkan5e.com/druid)**

- Twisted Terrain is now properly a circle rather than an emanation.
- Grassland
    - Shepherd's Ward switched to reroll rather than auto-miss.
- Underworld
    - _[Otherworldly Veil](https://www.elkan5e.com/spells/otherworldly-veil)_ replaces _[Color Spray](https://www.elkan5e.com/spells/color-spray)_ and works with Echoes in the Dark.

**[Fighter](https://www.elkan5e.com/fighter)**

- Replaced outdated text on maneuvers (Fighter).

## Feats

- [Shifty](https://www.elkan5e.com/feats/shifty) feat reworked so Attacks of Opportunity have disadvantage against you, and you can move 5 ft. extra when disengaging.
- Added skill proficiency prerequisites to [Brawler](https://www.elkan5e.com/feats/brawler), [Fast Hands](https://www.elkan5e.com/feats/fast-hands), [Grapple Hold](https://www.elkan5e.com/feats/grapple-hold), [Danger Sense](https://www.elkan5e.com/feats/danger-sense), and [Gymnast](https://www.elkan5e.com/feats/gymnast).
- [Battle Cry](https://www.elkan5e.com/feats/battle-cry) now grants targets advantage on their next attack instead of granting temporary hit points.
- Changed [Find Familiar](https://www.elkan5e.com/feats/find-familiar) icon.
- Added 5 new skill-related feats

## Game Rules

- Fully implemented the new Cursed Condition with a new icon.

## Spells

- Fixed missing ritual status for _[Gentle Repose](https://www.elkan5e.com/spells/gentle-repose)_, _[Magic Mouth](https://www.elkan5e.com/spells/magic-mouth)_, and _[Meld Into Stone](https://www.elkan5e.com/spells/meld-into-stone)_.
- _[Arcane Lock](https://www.elkan5e.com/spells/arcane-lock)_ is now a ritual.
- Clarified that _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_ prevents raising the dead.
- Added new level 1 spells: _[Seeping Ooze](https://www.elkan5e.com/spells/seeping-ooze)_, _[Snowball Swarm](https://www.elkan5e.com/spells/snowball-swarm)_, _[Otherworldly Veil](https://www.elkan5e.com/spells/otherworldly-veil)_.
- Changed _[Alter Self](https://www.elkan5e.com/spells/alter-self)_ icon to avoid confusion with Life Drain.
- Updated _[Dream](https://www.elkan5e.com/spells/dream)_, _[Geas](https://www.elkan5e.com/spells/geas)_ and _[Planar Binding](https://www.elkan5e.com/spells/planar-binding)_

## Misc

- Moved icons into a subfolder in the module.
- Standardized success text to be 'Half damage.'
- Cleaned up all the HTML in description areas (e.g., Features, Spells).

# v1.12.20

## Bug Fixes

- _[Aid](https://www.elkan5e.com/spells/aid)_ scrolls no longer reduce maximum health.
- Fixed _[Lapidate](https://www.elkan5e.com/spells/lapidate)_ incorrectly dealing other damage on attack.
- Corrected Jester's _[Vicious Mockery](https://www.elkan5e.com/spells/vicious-mockery)_ dice scaling.
- _[Ray of Sickness](https://www.elkan5e.com/spells/ray-of-sickness)_ now uses Constitution saving throws instead of Strength.
- _[Lurking Fog](https://www.elkan5e.com/spells/lurking-fog)_ no longer has stacking conditions.

## Classes

- If a class gains a bonus spell or cantrip, it is now mentioned in the class description.

**[Bard](https://www.elkan5e.com/bard)**

- Subclasses are now gained at level 1, with an expanded spell list.
- Clarified that Bardic Inspiration cannot be used on oneself.
- [Jester](https://www.elkan5e.com/classes/bard/jester)
    - Expanded Spells: _[Hellish Rebuke](https://www.elkan5e.com/spells/hellish-rebuke)_, _[Enthrall](https://www.elkan5e.com/spells/enthrall)_, _[Major Image](https://www.elkan5e.com/spells/major-image)_, _[Compulsion](https://www.elkan5e.com/spells/compulsion)_, _[Dominate](https://www.elkan5e.com/spells/dominate)_.
- [Lorekeeper](https://www.elkan5e.com/classes/bard/lorekeeper)
    - Expanded Spells: _[Identify](https://www.elkan5e.com/spells/identify)_, _[Augury](https://www.elkan5e.com/spells/augury)_, _[Tongues](https://www.elkan5e.com/spells/tongues)_, _[Divination](https://www.elkan5e.com/spells/divination)_, _[Legend Lore](https://www.elkan5e.com/spells/legend-lore)_.
    - [Voice of Legend](https://www.elkan5e.com/classes/bard/lorekeeper#lorekeeper-voice-of-legend) now allows an ally to reroll their roll instead of rerolling the Bardic Inspiration die.
- Noise
    - Expanded Spells: _[Thunderwave](https://www.elkan5e.com/spells/thunderwave)_, _[Silence](https://www.elkan5e.com/spells/silence)_, _[Thundering Omen](https://www.elkan5e.com/spells/thundering-omen)_, _[Shockwave](https://www.elkan5e.com/spells/shockwave)_, _[Telepathic Bond](https://www.elkan5e.com/spells/telepathic-bond)_.

**[Druid](https://www.elkan5e.com/druid)**

- Howling Storm: Duration changed from 1 minute to 10 minutes; radius reduced from 40 ft. to 30 ft.
- Ice Flow: Duration increased from 1 minute to 10 minutes.
- Lurking Fog: Radius reduced from 100/30 ft. to 50/15 ft.
- Twisted Terrain: Radius reduced from 40 ft. to 20 ft.
- Underworld Eyes: Duration increased from 1 minute to 10 minutes.
- Breath of the Sea: Duration increased from 1 minute to 1 hour.
- Crawler’s Claws: Duration increased from 1 minute to 1 hour.
- Removed Springing Step.
- Rising Mud: Radius reduced from 40 ft. to 30 ft.
- Soaring Winds: Duration increased from 1 minute to 10 minutes.

**[Wizard](https://www.elkan5e.com/wizard)**

- [Illusionist](https://www.elkan5e.com/classes/wizard/illusionist)
    - _[Silent Image](https://www.elkan5e.com/spells/silent-image)_ (Illusionist) moved to a different folder. If you have not yet gained this ability, you can find it in the Elkan 5e Spell Compendium under Spells (Class-Specific Versions).
- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - [Spectral](https://www.elkan5e.com/wizard#spectral) Graveguard can now fly as intended.
    - [Spectral](https://www.elkan5e.com/wizard#spectral) Graveguard's Life Drain now has an activity.

## Feats

- Close Shot automation added.

## Spells

- _[Curse of Frailty](https://www.elkan5e.com/spells/curse-of-frailty)_ no longer causes creatures to instantly die at 0 hit points. Instead, it blocks features that prevent dropping to 0 hit points and incapacitates creatures who survive the drop to 0.
- _[Identify](https://www.elkan5e.com/spells/identify)_ and _[Shockwave](https://www.elkan5e.com/spells/shockwave)_ are no longer **[Bard](https://www.elkan5e.com/bard)** spells.
- _[Spiritual Weapon](https://www.elkan5e.com/spells/spiritual-weapon)_ now adds your modifier to damage.

## UI

- Updated the intro text when loading Foundry VTT.
- The intro text will now only warn about updating to V4 if you are actually updating to V4.

# v1.12.19.2

## Bug Fixes

- Resolved an issue where using Hijack Shadow caused errors during combat. The feature now functions correctly.

# v1.12.19.1

## Bug Fixes

- Fixed Guardian Angel not being added to Celestial warlocks
- Fix sending be available on the level 4 warlock spell selection
- Ambush Tactics (Rogue Assassin) had the wrong text
- Greatclubs were dealing a d8 instead of their updated d10
- Fix source for Elkan weapons (it currently says armor)

# v1.12.19

## Bug Fixes

- Reverted languages on ancestries to resolve conflicts with other systems modifying languages.
- Fixed _[Shield](https://www.elkan5e.com/spells/shield)_ spell to correctly grant AC. Replace the spell to apply the fix.
- Corrected Dazing Blow to use item instead of activity for consumption.

## Ancestry

- Fey Ancestry now grants advantage on saving throws against being Charmed.
- Sturdy now grants advantage on saving throws against being Prone.
- Dwarven Resilience now grants advantage on saving throws against being Poisoned.

## Backgrounds

- Laborer's Endurance now grants advantage on saving throws against Exhaustion.

## Classes

**[Monk](https://www.elkan5e.com/monk)**

- Open Hand
    - Renamed _[Shockwave](https://www.elkan5e.com/spells/shockwave)_ to Repulsion Wave.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage)
    - Swapped wild magic level 6 and 10 abilities.

**[Warlock](https://www.elkan5e.com/warlock)**

- New Subclass: Celestial Patron.

## Feats

- Countercharm (Bard) now grants advantage against Charm/Frightened.

## Game Rules

- Clarified that a creature must have a higher passive perception than an illusion check total to automatically disbelieve an illusion.

## Spells

- Level 4 Spells done
- New level 6 spell _[Flood](https://www.elkan5e.com/spells/flood)_
- _[Rend the Veil](https://www.elkan5e.com/spells/rend-the-veil)_ frighten effect now applies after the damage activity.
- _[Protection from Poison](https://www.elkan5e.com/spells/protection-from-poison)_ grants advantage on saving throws against being Poisoned.
- _[Rend Vigor](https://www.elkan5e.com/spells/rend-vigor)_ now checks for curse immunity before removing temporary hit points.
- _[Purify](https://www.elkan5e.com/spells/purify)_ grants advantage on saving throws against being Poisoned.
- _[Heroism](https://www.elkan5e.com/spells/heroism)_ now grants temporary hit points at the start of each turn.
- _[Goodberry](https://www.elkan5e.com/spells/goodberry)_ now grants an item called goodberry that disappears after the spell duration ends.
- _[Command](https://www.elkan5e.com/spells/command)_ each command now has its own activity.
- _[Negative Energy Ray](https://www.elkan5e.com/spells/negative-energy-ray)_ now grants disadvantage on attack rolls if the target is undead and works correctly.
- _[Hold Creature](https://www.elkan5e.com/spells/hold-creature)_ no longer applies the dazed condition.
- Whirlwind renamed to _[Vortex](https://www.elkan5e.com/spells/vortex)_ and now works in water.
- _[Protection from Evil and Good](https://www.elkan5e.com/spells/protection-from-evil-and-good)_ has been automated.
- Removed Spells
    - Giant Insect merged into _[Conjure Beast](https://www.elkan5e.com/spells/conjure-beast)_.
    - Creation has been removed.

# v1.12.18.2

## Classes

**[Monk](https://www.elkan5e.com/monk)**

- Elements Monk
    - Add note about Elemental Attunement requiring actor to be on screen
    - Make Elemental Thrusts equipped by default

# v1.12.18.1

## Bug Fixes

- to get the code to work

# v1.12.18

## Bug Fixes

- Fixed formatting issues in chat descriptions for spells
- _[Curse of Mindfire](https://www.elkan5e.com/spells/curse-of-mindfire)_ disadvantage on int and cha save
- Wild Surge on scrolls
- _[Thunderwave](https://www.elkan5e.com/spells/thunderwave)_ upcasting now deals damage

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Reckless Attack](https://www.elkan5e.com/barbarian#reckless-attack) changed to be 3/Long Rest at level 2 and unlimited at level 11
- Relentless Endurance now gives health

**[Monk](https://www.elkan5e.com/monk)**

- [Flurry of Blows](https://www.elkan5e.com/monk#flurry-of-blows) no longer requires the monk to also use the Attack action
- New Subclass: Elements Monk
- Open Hand
    - Thrust renamed to Sweep, costs 1 ki and does not require the attack or flurry of blows actions to occur first.

**[Ranger](https://www.elkan5e.com/ranger)**

- [Beastmaster](https://www.elkan5e.com/classes/ranger/beastmaster)
    - There is now a Beast Companion class that will scale things for you that can be found in Subclasses
    - Can now see through your companion's eyes and telepathically communicate starting at level 3 instead of 6.
    - [Predator's Instinct](https://www.elkan5e.com/classes/ranger/beastmaster#beastmaster-predators-instinct) feature at level 6, replacing One Mind, which is now redundant.
    - Swapped Coordinated Attacks for Companion's Extra Attack
    - [Animal Companion](https://www.elkan5e.com/classes/ranger/beastmaster#beastmaster-animal-companion) now has an explanation on how they work in Foundry
    - Swapped Coordinated Attacks for Companion's Extra Attack

**[Wizard](https://www.elkan5e.com/wizard)**

- New Subclass: Abjurer
- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - [Graveguard](https://www.elkan5e.com/classes/wizard/necromancer#necromancer-graveguard) now has an explanation on how they work in Foundry
    - [Graveguard](https://www.elkan5e.com/classes/wizard/necromancer#necromancer-graveguard) now have Standard Actions

## Equipment

- [Magic Armor](https://www.elkan5e.com/armor) revision
- [Gaming Sets](https://www.elkan5e.com/tools) have been merged into one tool

## Game Rules

- Both [Siphoned and Weakened conditions](https://www.elkan5e.com/conditions) now are properly implemented

## Spells

- _[Ball Lightning](https://www.elkan5e.com/spells/ball-lightning)_ damage increase from 2d6 to 2d8
- _[Burning Hands](https://www.elkan5e.com/spells/burning-hands)_ upcasting reverted to 1d6 per spell level
- _[Gentle Current](https://www.elkan5e.com/spells/gentle-current)_ now has a better upcasting option, and doesn't work on restrained creatures.
- _[False Life](https://www.elkan5e.com/spells/false-life)_ increase base max health from 1d4+4 to 1d4+5 to make more sense with upcasting

# v1.12.17

## Bug Fixes

- Fiend [Warlock](https://www.elkan5e.com/warlock) fix of dark one's blessing where it wasn't granting the 5 hit points and only giving the level bonus

## Ancestry

- Fixed Human Inspiration being labeled as passive

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Barbarians were dealing 2x the damage of a fighter at some levels. Reckless Attack moved to level 11
- Feral Strike removed
- [Rumination](https://www.elkan5e.com/barbarian#rumination) moved to level 2
- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - [Seething Blood](https://www.elkan5e.com/classes/barbarian/bloodrager#bloodrager-seething-blood) now starts damage at 3d6 and scales to 6d6 but can only be used 3/long rest

**[Fighter](https://www.elkan5e.com/fighter)**

- [Battlemaster](https://www.elkan5e.com/fighter#battlemaster)
    - Reworked to fit the new combat maneuvers
- [Bulwark](https://www.elkan5e.com/classes/fighter/bulwark)
    - Swapped level 3 (now Defender's Charge) and level 6 (now Iron Wall) abilities
- [Champion](https://www.elkan5e.com/classes/fighter/champion) Reworked
    - New [Keen Strikes](https://www.elkan5e.com/classes/fighter/champion#champion-keen-strikes) feature at level 3 which adds 1d10 damage 1/turn and increases to 2d10 at level 14
- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - [Commander's Strike](https://www.elkan5e.com/classes/fighter/commander#commander-commanders-strike) is now unlimited
    - [Rally](https://www.elkan5e.com/classes/fighter/commander#commander-rally) now uses a d10 instead of a d8
    - [Persistent Leader](https://www.elkan5e.com/classes/fighter/commander#commander-persistent-leader) changed slightly so that when you use second wind you can also use commander's strike in the same turn

**[Monk](https://www.elkan5e.com/monk)**

- [Flurry of Blows](https://www.elkan5e.com/monk#flurry-of-blows) now increases to two attacks at level 11
- [Effortless Step](https://www.elkan5e.com/monk#effortless-step) moved to level 13
- Empty Body is no longer a base monk feature
- [Purity of Body](https://www.elkan5e.com/monk#purity-of-body) has been moved to level 18
- Open Hand
    - Condensed Thrust and Sweep into a single feature now called Thrust
    - _[Shockwave](https://www.elkan5e.com/spells/shockwave)_ is now more versatile
- [Shadowdancer](https://www.elkan5e.com/classes/monk/shadowdancer)
    - A number of QOL and formatting updates. Abilities work more consistently
    - [Empty Body](https://www.elkan5e.com/classes/monk/shadowdancer#shadowdancer-empty-body) is now a level 14 feature

**[Ranger](https://www.elkan5e.com/ranger)**

- [Hunter](https://www.elkan5e.com/classes/ranger/hunter)
    - [Improved Hunter's Prey](https://www.elkan5e.com/classes/ranger/hunter#hunter-improved-hunters-prey) now only grants the options granted by Hunter's Prey level 3

**[Rogue](https://www.elkan5e.com/rogue)**

- [Assassin](https://www.elkan5e.com/classes/rogue/assassin)
    - [Finishing Blow](https://www.elkan5e.com/classes/rogue/assassin#assassin-finishing-blow) now works on creatures with 10 or fewer hit points on any attack the assassin makes
    - New Ability at level 6: Death Strike. 1/Short Rest. When you hit a creature and deal sneak attack damage or use a precision strike, instead do it twice
    - Moved Snap Reaction to level 10

## Equipment

- Armor Prices Adjustments
    - Large Shield 10 gp -> 20 gp
    - Chain Mail 75 gp -> 100 gp
    - Plate Mail 1500 gp -> 1200 gp

## Feats

- Reworked some Combat Maneuvers to have no action cost
- [Spirit Speech](https://www.elkan5e.com/feats/spirit-speech) is now a level 8 monk feat

# v1.12.16.1

## Misc

- Updated version to work with the DND5E.

# v1.12.16

## Classes

**[Rogue](https://www.elkan5e.com/rogue)**

- Poisoned Weapon Precision Strike now poisons for 1 minute, with saves to end early
- Make melee precision attacks more clear that they are melee only, and work with reach
- Improve damage on several precision strike options (alternate sneak attacks)

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage)
    - Automated all wild surging abilities

**[Warlock](https://www.elkan5e.com/warlock)**

- New Subclass Fey Patron

## Spells

- _[Blink](https://www.elkan5e.com/spells/blink)_
- _[Rend Vigor](https://www.elkan5e.com/spells/rend-vigor)_ now automated and upcasting does more targets

# v1.12.15

## Bug Fixes

- Fixed missing damage type on _[Burning Hands](https://www.elkan5e.com/spells/burning-hands)_
- Fixed Sneak Attack
- Fixed issue where backgrounds allowed picking all languages
- Fixed condition issues
- Fixed features that add conditions not adding conditions
- Fixed cover being doubled
- Removed size reference from Construct Ancestry (as the reference wasn't in the game)
- Fixed reference for concentration

## Ancestry

- All ancestries now have a speed of 30

## Classes

- There is now a guide for converting subclasses in Foundry
- Add an overview of subclass features to subclass items

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - Automate Wild Blood

**[Druid](https://www.elkan5e.com/druid)**

- Cleaned up formatting on Druid abilities.
- Changed Magic Fang to Primal Talons, now granting cold iron properties in addition to magic as an enchantment.

**[Ranger](https://www.elkan5e.com/ranger)**

- Added Magic Fang to Beastmasters at level 6, granting their companions magic cold iron attacks as an enchantment.

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage)
    - More updates to automation for wild magic
    - [Avert Disaster](https://www.elkan5e.com/classes/sorcerer/wild-mage#wild-mage-avert-disaster) now 3/long rest
    - New [Delayed Surge](https://www.elkan5e.com/classes/sorcerer/wild-mage#wild-mage-delayed-surge) feature for Wild Mages at level 10, replacing Refract Magic
    - **Wild Surge Tables are done**

**[Wizard](https://www.elkan5e.com/wizard)**

- [Illusionist](https://www.elkan5e.com/classes/wizard/illusionist)
    - Illusory attacks reduced to d6s from d8s

## Equipment

- Weapon adjustments again
    - Pike base price reduced to 10
    - Darts are now unwieldy and listed in the melee weapons table
    - Blowgun needles weight halved
    - Adjusted prices for arrows/bolts
    - Fixed dart and ranged weapon prices
    - Added silvered whips
    - Ranged weapons apply the new magic property
    - Fixed weight and properties on items
    - Fixed weapon pricing
    - Non-magical silvered weapons now have the correct value

## Feats

- New Spell Trap feat

## Game Rules

- Adjusted Confused condition to be less debilitating
- Changes to Exhaustion

## Spells

- The Shield spell has been changed and will need to be replaced
- _[Silent Cacophony](https://www.elkan5e.com/spells/silent-cacophony)_ reduced die size
- _[Floating Disk](https://www.elkan5e.com/spells/floating-disk)_ now sinks in water
- _[Longstrider](https://www.elkan5e.com/spells/longstrider)_: Added an activity
- _[Inflict Wounds](https://www.elkan5e.com/spells/inflict-wounds)_: Damage decreased from 3d10 to 3d8

# v1.12.14

> [!WARNING]
> Existing characters using Elkan 5e will need to be recreated to work with this update. Due to extensive changes, many old features were incompatible with v4 of DND and had to be recreated from scratch. All the new features now use the NEW Activities system.

This release restates the changes from the earlier testing updates (v1.12.9 to v1.12.13).

## Bug Fixes

- Added Shifty feat to class progression
- Sapping Smite duration fixed
- Now when using Elkan 5e, Exhaustion will override DND 5e 2024 exhaustion
- Bard gets undead nature at level 1
- _[Confusion](https://www.elkan5e.com/spells/confusion)_ now listed for sorcerer
- Updated in v1.12.12
    - In module.json a file was incorrectly named which was causing issues for all class features and equipment
    - Fixed dead links
- Updated in v1.12.9
    - A lot of Bug Fixes

## Ancestry

- Updated in v1.12.13
    - Dragonborn are now considered dragons as their type
    - Hobgoblins now have the Strength in Numbers feature instead of Repressed Memory
    - New Construct Ancestry
    - New Genasi Ancestry
- Updated in v1.12.12
    - Aasimar and Tieflings now get _[Thaumaturgy](https://www.elkan5e.com/spells/thaumaturgy)_ rather than a choice of two cantrips
- Updated in v1.12.9
    - Dragonborn
        - Consolidated the two versions of dragon breath weapons
    - Minotaur
        - A minotaur's gore attack now pushes a target 5 ft. once per turn

## Backgrounds

- Wild
    - Sudden Warning can no longer target self
- Updated in v1.12.12
    - New Criminal Background
    - New Entertainer Background
    - Relaxed the restrictions on what tools could be chosen by each background
    - Improved Wild Background Feature
    - Maritime Background reworked, added new Sailor's Vigilance feature
    - Coordinating Direction for Nobles now allows an ally to reroll a skill check
    - Cosmopolitan gains a choice of Crafter, Dabbler, or Polyglot feat
    - Arcanist, Devout, and Fey-Touched now each grant one of your choice from a given spell list
    - Removed weapon proficiencies from backgrounds other than militant and granted extra tools instead
    - Backgrounds now give the spell for free as one spell instead of two

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Feral Instincts and Improved Feral Instincts now give a notification to remind players that they can use it at initiative roll
- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - New Level 6 feature to replace the free War Casting feat
    - Wild Magic Bloodragers can now trigger Wild Surges
    - [Seething Blood](https://www.elkan5e.com/classes/barbarian/bloodrager#bloodrager-seething-blood) reworked to a bonus action and save, starts at 2d6 and scales higher at higher levels. Removed Transfused Strikes
- Updated in v1.12.9
    - Bloodrager
        - Has been reworked
        - Move damage resistance to 10
        - Remove Seething Mist
        - Seething Blood not reaction, 1/turn
        - Add War Casting at level 6
        - Seething Blood range decreased to 10 ft. but now occurs when hit by a weapon attack and not reaction and doesn't take reaction

**[Bard](https://www.elkan5e.com/bard)**

- Updated in v1.12.9
    - Fix Bardic Inspiration short rest recharge

**[Cleric](https://www.elkan5e.com/cleric)**

- Life Domain
    - Infused Healer has been automated and outputs a notification to indicate it has occurred
- Updated in v1.12.12
    - New Death Domain Subclass

**[Druid](https://www.elkan5e.com/druid)**

- [Archdruid](https://www.elkan5e.com/druid#archdruid) now gives a notification to remind players that they can use it at initiative roll
- Updated in v1.12.12
    - New Grassland Subclass
    - New Mountain Subclass
    - New Underworld Subclass
    - Lesser Shifting added to Wild Shape options where it was previously missing from the list
- Updated in v1.12.9
    - Increased speed increase on Herd's Momentum to 15 ft

**[Fighter](https://www.elkan5e.com/fighter)**

- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - [Rallying Surge](https://www.elkan5e.com/classes/fighter/commander#commander-rallying-surge) gives a notification when Action Surge is used
    - [Persistent Leader](https://www.elkan5e.com/classes/fighter/commander#commander-persistent-leader) gives a notification when Second Wind is used

**[Paladin](https://www.elkan5e.com/paladin)**

- Updated in v1.12.9
    - Consolidated elemental smite

**[Ranger](https://www.elkan5e.com/ranger)**

- Updated in v1.12.9
    - Beastmaster
        - Spell to restore companion was cleaned up

**[Rogue](https://www.elkan5e.com/rogue)**

- [Mystic Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster)
    - Combined the Precision Attacks
- Updated in v1.12.9
    - Assassin
        - Now identifies as a rogue
    - Duelist
        - New ability at level 6: Close the Gap, replacing Face Me!

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Wild Mage](https://www.elkan5e.com/classes/sorcerer/wild-mage) Subclass
    - New Subclass
    - Will automatically roll for your surge when casting a spell
    - Completed surge tables from level 1-5
- Updated in v1.12.13
    - [Metamagic](https://www.elkan5e.com/sorcerer#metamagic) has been properly tied back to sorcery points
- Updated in v1.12.9
    - Distant Spell: Inverted the metamagic so that making a touch spell have a range of 30 ft. is free and doubling the range of a spell costs 1 sorcery point

**[Warlock](https://www.elkan5e.com/warlock)**

- [Invocations](https://www.elkan5e.com/invocations)
    - Armor of Shadows, Beast Speech, Eldritch Sight, Fiendish Vigor, Mask of Many Faces, Misty Visions, Otherworldly Leap, Ascendant Step, Whispers of the Grave, Master of Myriad Forms, Visions of Distant Realms can now cast spells from their feature
- Updated in v1.12.13
    - Spells now appear properly onto warlock (might have been done in a previous version)
- Updated in v1.12.9
    - [Pact of the Chain](https://www.elkan5e.com/warlock#pact-of-the-chain)
        - Spell to restore their familiar was cleaned up
    - [Pact of the Warrior](https://www.elkan5e.com/warlock#pact-of-the-warrior)
        - Thirsting Weapon has been implemented
    - Fiend Patron
        - Dark One's Blessing can now only be used 3/Long Rest but doesn't damage self after use

**[Wizard](https://www.elkan5e.com/wizard)**

- [Illusionist](https://www.elkan5e.com/classes/wizard/illusionist)
    - Added Masterful Illusions ability
- Updated in v1.12.12
    - New Illusionist Subclass
- Updated in v1.12.9
    - Evoker
        - Now adds int mod to all spell damage at level 6
        - New 'Closing Blast' ability at level 10
    - Necromancer
        - Life Drain on Spectral Graveguard was fixed to be a save and not an attack

## Equipment

- Ammunition have had their price changed to make it so that it properly calculates the weight as a group of 20
- Updated in v1.12.13
    - Ammunition have had their weight changed to make it so that it properly calculates the weight as a group of 20
    - Magical items now have a default Unidentified description
- Updated in v1.12.9
    - **For those who use the New Weapon Mastery System all Elkan 5e weapons now have their proper Mastery**
    - Sickles are now finesse weapons
    - Blowguns now deal 1d4 piercing damage instead of 1
    - Increased prices of many lower-price weapons. All weapons are now worth at least 1 gold
    - Decreased price of scimitars and hand crossbows
    - Adjusted weight on a few weapons
    - Adjusted price on magic items
    - Blowgun now has a base weapon
    - Pike now says that it is two-handed in the reference area
    - Tools have been fixed

## Feats

- Removed War Casting feat
- Updated in v1.12.13
    - Repressed Memory which was a Hobgoblin feature has been made into a feat
    - New Feat: Undead Nature
- Updated in v1.12.9
    - Consolidated the two versions of combat maneuvers
    - [Shifty](https://www.elkan5e.com/feats/shifty) now references Attack of Opportunity

## Game Rules

- Removed Dominated Condition
- Updated in v1.12.13
    - Curse Rules can now be found
    - Phased out "As Part of a Weapon Attack" and added "Once per Turn" where it made sense
- Updated in v1.12.9
    - Added Spell Scroll Description and Pricing

## Spells

- New Spells
    - _[Curse of Frailty](https://www.elkan5e.com/spells/curse-of-frailty)_
    - _[Curse of Mindfire](https://www.elkan5e.com/spells/curse-of-mindfire)_
    - _[Curse of Fate](https://www.elkan5e.com/spells/curse-of-fate)_
    - _[Curse of Foolishness](https://www.elkan5e.com/spells/curse-of-foolishness)_
    - _[Curse of Clumsiness](https://www.elkan5e.com/spells/curse-of-clumsiness)_
    - _[Curse of Doom](https://www.elkan5e.com/spells/curse-of-doom)_
    - _[Curse of the Troll](https://www.elkan5e.com/spells/curse-of-the-troll)_
    - _[Prismatic Bolt](https://www.elkan5e.com/spells/prismatic-bolt)_
- Updated Spells
    - Remaining level 3 spells
    - _[Cure Wounds](https://www.elkan5e.com/spells/cure-wounds)_ healing increased
    - _[Healing Word](https://www.elkan5e.com/spells/healing-word)_ healing increased
    - _[Dominate](https://www.elkan5e.com/spells/dominate)_
    - _[Prismatic Spray](https://www.elkan5e.com/spells/prismatic-spray)_ (now level 5)
    - _[Druidcraft](https://www.elkan5e.com/spells/druidcraft)_ can now clear a 5 ft. cube of difficult terrain
    - _[Knock](https://www.elkan5e.com/spells/knock)_ cannot be dispelled. Forcing the lock open ends the spell.
    - _[Goodberry](https://www.elkan5e.com/spells/goodberry)_ increased amount to 10 berries plus 5 on upcast
- Spell List Changes
    - Added _[Inflict Wounds](https://www.elkan5e.com/spells/inflict-wounds)_ to sorcerer spell list
    - Removed _[Confusion](https://www.elkan5e.com/spells/confusion)_ from Druid spell list
- Updated in v1.12.13
    - Curse Rules can now be found
    - Phased out "As Part of a Weapon Attack" and added "Once per Turn" where it made sense
- Updated in v1.12.12
    - _[Produce Flame](https://www.elkan5e.com/spells/produce-flame)_ can now set fires
- Updated in v1.12.9
    - **Spells cast as rituals now have an activity that won't take a spell slot**
    - Now say if they are Melee Spell Attacks or Ranged Spell Attacks in the description
    - _[Phantom Steed](https://www.elkan5e.com/spells/phantom-steed)_ casting time of 1 minute (original time)
    - _[Alarm](https://www.elkan5e.com/spells/alarm)_ and _[Augury](https://www.elkan5e.com/spells/augury)_ casting time 1 action
    - 1 Minute rituals: All spells that take 1 action to cast
    - _[Life Drain](https://www.elkan5e.com/spells/life-drain)_ now drains a creature on successful save
    - _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_ - now a one-time drain and area hazard that prevents healing
    - _[Floating Disk](https://www.elkan5e.com/spells/floating-disk)_ updated
    - Elkan Classes will now be listed on top of Elkan Spells for which spells they have access to

## UI

- Made it possible for text localization of the background code base
- Split up the Spell List Journals to Spells by Class, Subclass, School of Magic
- Updated in v1.12.9
    - All of Elkan stuff has now been integrated with the compendium browser
    - Tons of clarity and formatting edits
    - Change Species Feature back to Ancestry in the code
    - Status Effect icons in Foundry
        - New Full Cover Icon
        - Remove icons for Burning, Dehydration, Falling, Malnutrition, Suffocation and put them into the area with other settings
    - Lots of Referencing Updates
        - Concentration Referencing now works with Elkan's concentration
    - Elkan Actions are now listed in the action list for features and equipment
    - Spell Schools for all spells now exists

## Misc

- Renamed the module to 'Elkan 5e Automated Content'
- Update Summary of Changes
- Updated in v1.12.9
    - Effects should not expire early when they have a duration of 1 round
    - Abilities now grant the name of the effect in addition to the result like _[Animal Friendship](https://www.elkan5e.com/spells/animal-friendship)_ and Charmed (To clean up and understand where effects are coming from)
    - Add generic Disadvantage and Advantage conditions
    - Fixed Use Custom Conditions having SRD Conditions and SRD Condition + Extra Conditions being mixed up

# v1.12.13

> [!WARNING]
> Existing characters using Elkan 5e will need to be recreated to work with this update. Due to extensive changes, many old features were incompatible with v4 of DND and had to be recreated from scratch. All the new features now use the NEW Activities system.

## Bug Fixes

- Class Tags can now be seen again on spells
- Fixed DND tools appearing when the setting for Elkan is unchecked

## Ancestry

- Dragonborn are now considered dragons as their type
- Hobgoblins now have the Strength in Numbers feature instead of Repressed Memory
- New Construct Ancestry
- New Genasi Ancestry

## Classes

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Metamagic](https://www.elkan5e.com/sorcerer#metamagic) has been properly tied back to sorcery points

**[Warlock](https://www.elkan5e.com/warlock)**

- Spells now appear properly onto warlock (might have been done in a previous version)

## Equipment

- Ammunition have had their weight changed to make it so that it properly calculates the weight as a group of 20
- Magical items now have a default Unidentified description

## Feats

- Repressed Memory which was a Hobgoblin feature has been made into a feat
- New Feat: Undead Nature

## Game Rules

- Curse Rules can now be found
- Phased out "As Part of a Weapon Attack" and added "Once per Turn" where it made sense

## Spells

- Shield spell now grants a shield for the user to use

## UI

- Fixed text in summoned creatures for dark mode

# v1.12.12

> [!WARNING]
> Existing characters using Elkan 5e will need to be recreated to work with this update. Due to extensive changes, many old features were incompatible with v4 of DND and had to be recreated from scratch. All the new features now use the NEW Activities system.

## Bug Fixes

- In module.json a file was incorrectly named which was causing issues for all class features and equipment.
- Fixed Dead links

## Ancestry

- Aasimar and Tieflings now get _[Thaumaturgy](https://www.elkan5e.com/spells/thaumaturgy)_ rather than a choice of two cantrips

## Backgrounds

- New Criminal Background
- New Entertainer Background
- Relaxed the restrictions on what tools could be chosen by each background
- Improved Wild Background Feature
- Maritime Background reworked, added new Sailor's Vigilance feature.
- Coordinating Direction for Nobles now allows an ally to reroll a skill check
- Cosmopolitan gains a choice of Crafter, Dabbler, or Polyglot feat
- Arcanist, Devout, and Fey-Touched now each grant one of your choice from a given spell list
- Removed weapon proficiencies from backgrounds other than militant and granted extra tools instead
- Backgrounds now give the spell for free as one spell instead of two

## Classes

**[Cleric](https://www.elkan5e.com/cleric)**

- New Death Domain Subclass

**[Druid](https://www.elkan5e.com/druid)**

- New Grassland Subclass
- New Mountain Subclass
- New Underworld Subclass
- Lesser Shifting added to Wild Shape options where it was previously missing from the list

**[Wizard](https://www.elkan5e.com/wizard)**

- New Illusionist Subclass

## Spells

- _[Produce Flame](https://www.elkan5e.com/spells/produce-flame)_ can now set fires

## Misc

- Renamed the module to 'Elkan 5e Automated Content'

# v1.12.9

> [!WARNING]
> Existing characters using Elkan 5e will need to be recreated to work with this update. Due to extensive changes, many old features were incompatible with v4 of DND and had to be recreated from scratch. All the new features now use the NEW Activities system.

## Bug Fixes

- A lot of Bug Fixes

## Ancestry

- Dragonborn
    - Consolidated the two versions dragon breath weapons
- Minotaur
    - A minotaur's gore attack now pushes a target 5 ft. once per turn.

## Classes

- Spellcasters now will now be able to see their amount of spells they can prepare'
- Now have Primary Ability marked
- All Spellcasting Classes now have their tables located in their Spellcasting Feature

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - Has been Reworked
    - Move damage resistance to 10
    - Remove Seething Mist
    - [Seething Blood](https://www.elkan5e.com/classes/barbarian/bloodrager#bloodrager-seething-blood) not reaction, 1/turn
    - Add War Casting at level 6
    - [Seething Blood](https://www.elkan5e.com/classes/barbarian/bloodrager#bloodrager-seething-blood) ranged decreased to 10 ft. but now occurs When Hit by a Weapon Attack and not reaction and doesn't take reaction

**[Bard](https://www.elkan5e.com/bard)**

- Fix Bardic Inspiration short rest recharge

**[Druid](https://www.elkan5e.com/druid)**

- Increased speed increase on Herd's Momentum to 15 ft

**[Paladin](https://www.elkan5e.com/paladin)**

- Consolidated elemental smite

**[Ranger](https://www.elkan5e.com/ranger)**

- [Beastmaster](https://www.elkan5e.com/classes/ranger/beastmaster)
    - Spell to restore companion was cleaned up

**[Rogue](https://www.elkan5e.com/rogue)**

- [Assassin](https://www.elkan5e.com/classes/rogue/assassin)
    - Now Identifies as a rogue
- [Duelist](https://www.elkan5e.com/classes/rogue/duelist)
    - New ability at level 6: Close the Gap, replacing Face Me!

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Distant Spell: Inverted the metamagic so that making a touch spell have a range of 30 ft. is free and doubling the range of a spell costs 1 sorcery point.

**[Warlock](https://www.elkan5e.com/warlock)**

- [Pact of the Chain](https://www.elkan5e.com/warlock#pact-of-the-chain)
    - Spell to restore their familiar was cleaned up
- [Pact of the Warrior](https://www.elkan5e.com/warlock#pact-of-the-warrior)
    - Thirsting Weapon has been Implemented
- Fiend Patron
    - Dark One's Blessing can now only be used 3/Long Rest but doesn't damage self after use

**[Wizard](https://www.elkan5e.com/wizard)**

- [Evoker](https://www.elkan5e.com/classes/wizard/evoker)
    - Now adds int mod to all spell damage at level 6
    - New 'Closing Blast' ability at level 10
- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - Life Drain on Spectral Graveguard was fixed to be a save and not an Attack

## Equipment

- **For those who use the New Weapon Mastery System all Elkan 5e weapons now have their proper Mastery**
- Sickles are now finesse weapons.
- Blowguns now deal 1d4 piercing damage instead of 1.
- Increased prices of many lower-price weapons. All weapons are now worth at least 1 gold.
- Decreased price of scimitars and hand crossbows.
- Adjusted weight on a few weapons.
- Adjusted price on magic items
- Blowgun now has a base weapon
- Pike now says that it is two handed in the reference area
- Tools have been fixed

## Feats

- Consolidated the two versions combat manuevers
- [War Casting](https://www.elkan5e.com/feats/war-casting) feat now 3/Long Rest
- [Shifty](https://www.elkan5e.com/feats/shifty) now references Attack of Opportunity

## Game Rules

- Added Spell Scroll Description and Pricing

## Spells

- **Spells cast as rituals now have an activity that won't take a spell slot**
- Now say if they are Melee Spell Attacks or Ranged Spell Attacks in the description
- _[Phantom Steed](https://www.elkan5e.com/spells/phantom-steed)_ casting time of 1 minute (original time)
- _[Alarm](https://www.elkan5e.com/spells/alarm)_ and _[Augury](https://www.elkan5e.com/spells/augury)_ casting time 1 action
- 1 Minute rituals: All spells that take 1 action to cast
- _[Life Drain](https://www.elkan5e.com/spells/life-drain)_ now drains a creature on successful save
- _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_ - now a one-time drain and area hazard that prevents healing
- _[Floating Disk](https://www.elkan5e.com/spells/floating-disk)_ updated
- Elkan Classes will now be listed on top of Elkan Spells for which spells they have access to

## UI

- All of Elkan stuff has now been integrated with the compendium browser
- Tons of clarity and formatting edits
- Change Species Feature back to Ancestry in the code
- Status Effect icons in Foundry
    - New Full Cover Icon
    - Remove icons for Burning, Dehydration, Falling, Malnutrition, Suffocation and put them into the area with other settings
- Lots of Referencing Updates
    - Concentration Referencing now works with Elkan's concentration
- Elkan Actions are now listed in the action list for features and equipment
- Spell Schools for all spells now exists

## Misc

- Effects should not expire early when they have a duration of 1 round
- Abilities now grant the name of the effect in addition to the result like _[Animal Friendship](https://www.elkan5e.com/spells/animal-friendship)_ and Charmed (To clean up and understand where effects are coming from)
- Add generic Disadvantage and Advantage conditions
- Fixed Use Custom Conditions having SRD Conditions and SRD Condition + Extra Conditions being mixed up

# v1.12.8

## Bug Fixes

- Eldrich Weapon now uses Charisma instead of Wisdom
- Heroes Feast now does its maximum hit point gain
- _[Hold Creature](https://www.elkan5e.com/spells/hold-creature)_ is no longer giving the restrained condition on being granted
- Remove Feral Strike, giving the active effect of Feral Instinct
- Necromancer now identifies as a Wizard (meaning that it will now actually register as a subclass of wizard)
- Fixed combat maneuver list not appearing in level up for fighters
- _[Inflict Wounds](https://www.elkan5e.com/spells/inflict-wounds)_ is now a constitution save.
- _[Harm](https://www.elkan5e.com/spells/harm)_ now has a range on the spell

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - Can now cast their spells when not raging

**[Bard](https://www.elkan5e.com/bard)**

- [Lorekeeper](https://www.elkan5e.com/classes/bard/lorekeeper)
    - Add the new Master Ritualist ability
- Noise
    - Drown Out the Voices now synergizes with psychic damage

**[Fighter](https://www.elkan5e.com/fighter)**

- [Spellsword](https://www.elkan5e.com/classes/fighter/spellsword)
    - Now granted [Combat Casting](https://www.elkan5e.com/feats/combat-casting) Feat

**[Rogue](https://www.elkan5e.com/rogue)**

- [Mystic Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster)
    - Now granted [Combat Casting](https://www.elkan5e.com/feats/combat-casting) Feat

**[Warlock](https://www.elkan5e.com/warlock)**

- Now back to being only one class to choose instead of three
- This was done a while ago: Make Pact of the Chain Unique Find Familiar with Unique Creatures
- Invocation
    - [Book of Rituals](https://www.elkan5e.com/invocations/book-of-rituals) now allows the warlock to ritually cast scrolls and gives them two scrolls.
    - [Eyes of the Rune Keeper](https://www.elkan5e.com/invocations/eyes-of-the-rune-keeper) now can see hidden message left by an _[Illusory Script](https://www.elkan5e.com/spells/illusory-script)_
    - [One with Shadow](https://www.elkan5e.com/invocations/one-with-shadows) now properly synergizes with the hide action

**[Wizard](https://www.elkan5e.com/wizard)**

- Now get Calligrapher's Tools in addition to a tool of their choice

## Feats

- Move level 1 feats on to class instead of background
- Updated [Scroll Expert](https://www.elkan5e.com/feats/scroll-expert) feat
- Adjusted [Combat Casting](https://www.elkan5e.com/feats/combat-casting) Feat
- Fix [Brawler](https://www.elkan5e.com/feats/brawler) Links to use references
- Wizard unique feat Ritualist renamed to [Master Ritualist](https://www.elkan5e.com/feats/master-ritualist) and reworked

## Game Rules

- New [Scroll Scribing](https://www.elkan5e.com/spellcasting#spell-scrolls) Rules
- Readying a bonus action ability now costs a bonus action instead of an action
- New Spellcasting ability text to reference a separate rules page
- Update Warlock Invocation Rules Page

## Spells

- _[Sanctify](https://www.elkan5e.com/spells/sanctify)_ is now a ritual spell
- Massively improved _[Rend Vigor](https://www.elkan5e.com/spells/rend-vigor)_ spell.
- Ritual spells now have their ritual casting time listed in their spell descriptions
- Revised
    - _[Hypnotic Pattern](https://www.elkan5e.com/spells/hypnotic-pattern)_
    - _[Spirit Guardians](https://www.elkan5e.com/spells/spirit-guardians)_
    - _[Arcane Lock](https://www.elkan5e.com/spells/arcane-lock)_
- New Phantasmal Spells
    - _[Thundering Omen](https://www.elkan5e.com/spells/thundering-omen)_
    - _[Spectral Lance](https://www.elkan5e.com/spells/spectral-lance)_
    - _[Spook](https://www.elkan5e.com/spells/spook)_
    - _[Silent Cacophony](https://www.elkan5e.com/spells/silent-cacophony)_
    - _[Pain Reflection](https://www.elkan5e.com/spells/pain-reflection)_
    - _[Shadow Clone](https://www.elkan5e.com/spells/shadow-clone)_

# v1.12.7.2

## Bug Fixes

- Fixed Long rest not working

# v1.12.7.1

## Bug Fixes

- Quick bug fix to re-comment code

# v1.12.7

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- New Level 11 Feature Feral Strike
- Re-scale rages
- Remove unlimited rage
- Move relentless rage to 15

**[Rogue](https://www.elkan5e.com/rogue)**

- [Assassin](https://www.elkan5e.com/classes/rogue/assassin)
    - [Finishing Blow](https://www.elkan5e.com/classes/rogue/assassin#assassin-finishing-blow) now works on creatures with 10 hit points or fewer, regardless of rogue level.

**[Warlock](https://www.elkan5e.com/warlock)**

- Split Eldritch Recovery into its own feature for Pact of the Tome
- Warlock Level 12 Invocation has been moved to Level 11
- Added Thirsting Weapon ability to Pact of the Warrior
- Fiend Patron
    - Redesigned Dark One's Blessing
- Invocations
    - Added Eldritch Arcanum invocation for level 11 Pact of the Tome
    - Removed Minions of Chaos

## Feats

- Edited text for Large Frame on small characters with the Laborer background
- [Spirit Steed](https://www.elkan5e.com/feats/spirit-steed)
    - Can now be taken as a level 1 paladin feat instead of level 4
    - Grants some of the benefits of [Mounted Combatant](https://www.elkan5e.com/feats/mounted-combat) for the steed

## Game Rules

- Drained condition
    - The health reduction is now working for features

## Spells

- Updated some of 3rd level spells
- Renamed Vampiric Touch to _[Life Drain](https://www.elkan5e.com/spells/life-drain)_ and updated it
- New Spell _[Sanctify](https://www.elkan5e.com/spells/sanctify)_
- _[Daylight](https://www.elkan5e.com/spells/daylight)_ is now an illusion spell
- _[Invisibility](https://www.elkan5e.com/spells/invisibility)_ has its proper duration of 1 hour
- Updated some level 4 and level 5 spells
- Removed Spells
    - _[Haste](https://www.elkan5e.com/spells/haste)_ from druid spell list
    - _[Slow](https://www.elkan5e.com/spells/slow)_ from warlock spell list

## UI

- Changed sheets for Spell Lists no longer using Class Spell List and School List

# v1.12.6

## Bug Fixes

- Fire Savant now gets Ascended Fire instead of Ascended Water
- Elkan's Condition References are now actually being used
- Fixed Elemental Smites Damage
- Fixed Text on Pact of the Chain
- Fixed _[Sunbeam](https://www.elkan5e.com/spells/sunbeam)_ duration

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- Updated Text on Magical Secrets for Bard to reflect how we implemented it

**[Fighter](https://www.elkan5e.com/fighter)**

- Fighter versions of Manuevers now have "(Fighter)" in their name
- New Fighter level 20 feature
- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - Now gain conventional expertise features rather than their old ones.
- [Champion](https://www.elkan5e.com/classes/fighter/champion)
    - Now gain conventional expertise features rather than their old ones.
    - Now gets expertise at level 3 instead of 6
    - Gains a new feature at level 6 that allows them to dash as a bonus action.

**[Paladin](https://www.elkan5e.com/paladin)**

- Divine Strike now deals damage on ranged weapons attacks

**[Wizard](https://www.elkan5e.com/wizard)**

- Now gain Signature Spells at level 18, and must choose spells with a spellcasting time of 1 action.
- [Spell Mastery](https://www.elkan5e.com/wizard#spell-mastery) is a completely new ability for level 20 Wizards that lets them gain an extra action for spellcasting and ignore the normal limits on casting multiple spells in a turn for 1 turn, 1/Short Rest
- [Necromancer](https://www.elkan5e.com/classes/wizard/necromancer)
    - New Subclass

## Equipment

- Chain Shirt has a New Icon

## Game Rules

- Renamed Lightning damage to Electric Damage
- Combat Journal has been updated
    - Move combat info from armor and weapons to combat page
- Made Exhaustion removal as its own custom choice
- Lower str requirements on armor to 12/14

## Spells

- Removed the attack from _[Plane Shift](https://www.elkan5e.com/spells/plane-shift)_

## UI

- Added Image to Foundry Module Setup Page
- Subclass Summary Journal Created (Individualized for each Class)
- Add a link to the Github issue tracker on the Help journal entry
- Make a summoned creature compendium (**WARNING** THIS MAY BREAK SUMMONING SPELLS)
- Reference Additions
    - Damage Types
    - Unarmed Attack
    - Opportunity Attack
    - Dual Wielding (AKA Two-weapon fighting)

# v1.12.5

## Bug Fixes

- [Arcanist](https://www.elkan5e.com/background) now receive the common language by default
- Fixed [Static Charge \[Air Savant\]](https://www.elkan5e.com/sorcerer) to deal 1d8 instead of 1d6
- _[Ray of Enfeeblement](https://www.elkan5e.com/spells/ray-of-enfeeblement)_ is now just be a saving throw

## Classes

**[Warlock](https://www.elkan5e.com/warlock)**

- Clarified switching invocation when you use it as a requirement for a feat
- [Pact of the Warrior](https://www.elkan5e.com/warlock#pact-of-the-warrior) now gets a Fighting Style

## Feats

- [Weapon Training](https://www.elkan5e.com/feats/weapon-training) is now able to be replaced if you get all the weapons like [Armor Training](https://www.elkan5e.com/feats/armor-training)
- [Find Familiar](https://www.elkan5e.com/feats/find-familiar) now labeled as Magical

## Game Rules

- Game Master now have the option to turn off or affect parts of the module
    - **Conditions:** Choose how much of our rules around conditions you want to use
    - **Armor:** You can now use the removed armor proficiencies that Elkan does not have
    - **Draconic Toughness:** You can now choose to have AC use 13 + @dex instead of the change to 14 + @dex
    - **Tools:** You can now use the removed tool proficiencies that Elkan does not have
    - **Weapon Proficiencies:** You can now use the removed weapon proficiencies that Elkan does not have

## Spells

- Cleaned up summoning mechanic around _[Animate Dead](https://www.elkan5e.com/spells/animate-dead)_

## UI

- Updated description on pop up

# v1.12.4

## Classes

- Made subclass names consistent in formatting

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Rumination](https://www.elkan5e.com/barbarian#rumination) now works as a single click as it now has a item macro
- [Bloodrager](https://www.elkan5e.com/classes/barbarian/bloodrager)
    - New Subclasses

**[Bard](https://www.elkan5e.com/bard)**

- [Lorekeeper](https://www.elkan5e.com/classes/bard/lorekeeper)
    - New name for College of Lore

**[Monk](https://www.elkan5e.com/monk)**

- [Meditation](https://www.elkan5e.com/monk#meditation) now works as a single click as it now has a item macro

**[Ranger](https://www.elkan5e.com/ranger)**

- [Plan the Hunt](https://www.elkan5e.com/ranger#plan-the-hunt) now works as a single click as it now has a item macro

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Sorcerers now get their first main subclass ability at level 3
- [Magic Coalescence](https://www.elkan5e.com/sorcerer#magic-coalescence) now works as a single click as it now has a item macro
- Elemental Savant
    - Four new subclasses based on the elements Air, Earth, Fire, Air Savant

**[Warlock](https://www.elkan5e.com/warlock)**

- Eldritch Weapon is now automated using Enchantment System

## Feats

- Polyglot is now repeatable
- Create Familiar's for [Find Familiar](https://www.elkan5e.com/feats/find-familiar)
- Create Familiar's for [Find Familiar](https://www.elkan5e.com/feats/find-familiar)
    - Automated Familiar's Cloak

## Game Rules

- Created a temporary rule for Sonic so that referencing works correctly with the proper name

## Spells

- _[Acid Splash](https://www.elkan5e.com/spells/acid-splash)_ now has damage scaling
- _[Resistance](https://www.elkan5e.com/spells/resistance)_ now has a 1 hour duration, up from 1 minute

## UI

- Remove numerical value field from 'As Part of a Weapon Attack', 'During a Short Rest', 'During a Long Rest' and 'No Action Cost'
- Added 'Help' to Elkan 5e Rules Compendium with useful information and links.
- Added links to changelog in Summary of Changes
- Fixed folder structure for Ancestries so they now appear in Character Options

# v1.12.3

## Backgrounds

- Forge-bound now grants the option of an armor training feat instead of both light and medium armor training

## Classes

**[Druid](https://www.elkan5e.com/druid)**

- Clarified Howling Storm
- Druids can now end a Wild Shape effect as a bonus action.
- [Shifter](https://www.elkan5e.com/classes/druid/shifter)
    - Reduced expanded spell list to one spell per level

**[Monk](https://www.elkan5e.com/monk)**

- Add a Fighting Style to monks

**[Paladin](https://www.elkan5e.com/paladin)**

- Fixed that the class was getting two of the same choice for divine smite at Level 9

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Removed _[Vicious Mockery](https://www.elkan5e.com/spells/vicious-mockery)_ from the spell choice (for real this time)

**[Warlock](https://www.elkan5e.com/warlock)**

- Chain Invocations that use a familiar's action/reaction now say so at the top
- Eldritch Weapon now works as an enchantment

## Feats

- [Shifty](https://www.elkan5e.com/feats/shifty) has been added to Foundry
- Feats source now link directly to their individual page on the website

## Game Rules

- Fixed Confusion condition ending on a save when not tied to a spell
- Made some edits to Summary of Changes
- Add new subclasses to summary of changes

## Spells

- 7 New Spells
    - _[Shout](https://www.elkan5e.com/spells/shout)_
    - _[Lapidate](https://www.elkan5e.com/spells/lapidate)_
    - _[Rock Blast](https://www.elkan5e.com/spells/rock-blast)_
    - _[Crushing Wave](https://www.elkan5e.com/spells/crushing-wave)_
    - _[Gentle Current](https://www.elkan5e.com/spells/gentle-current)_
    - _[Whirlwind](https://www.elkan5e.com/spells/whirlwind)_
    - _[Lashing Wind](https://www.elkan5e.com/spells/lashing-wind)_
- Added Referencing
- _[Arcane Eye](https://www.elkan5e.com/spells/arcane-eye)_ (summon) now uses the updated invisibility
- _[Burning Beam](https://www.elkan5e.com/spells/burning-beam)_ is now a 45 ft. line rather than a 30 ft. line
- Enchanting for Features that replace ability mod for weapons has been implemented (ie _[Shillelagh](https://www.elkan5e.com/spells/shillelagh)_ and _[Flame Blade](https://www.elkan5e.com/spells/flame-blade)_)
- _[Animate Dead](https://www.elkan5e.com/spells/animate-dead)_ now summons zombies and skeletons
- Removed _[Gentle Repose](https://www.elkan5e.com/spells/gentle-repose)_ from wizard spell list
- _[Fog Cloud](https://www.elkan5e.com/spells/fog-cloud)_ now has a duration
- Fixed _[Call Lightning](https://www.elkan5e.com/spells/call-lightning)_
- Spells that only last one round now call that out in foundry description text
- Fixed Misc Spells' Active Effects
- _[Mage Hand](https://www.elkan5e.com/spells/mage-hand)_ (Summon) is no longer a Horse Summon
- Remove ongoing action cost from _[Spiritual Weapon](https://www.elkan5e.com/spells/spiritual-weapon)_
- _[Minor Illusion](https://www.elkan5e.com/spells/minor-illusion)_ allows creatures to carry the illusory item

## UI

- Pop up with links now appears
- Changed Compendium Folder from Character Features to Character Options to help with searching

# v1.12.2.1

## Classes

**[Rogue](https://www.elkan5e.com/rogue)**

- Arcane Tricksters
    - Now able to use spellcasting ability for Precision Attack DCs

## Feats

- Clarify you can choose a higher level feat if your total character level is equal to or higher than the level of the feat

## Spells

- Replace Upcasting text in 3rd level + spells in Foundry

# v1.12.2

## Backgrounds

- Clarified Coordinating Direction

## Classes

- Each class now states their Multiclass Proficiencies with their stat restriction
- Evasion has been fixed previously was functioning as an active ability even though it wasn't

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Rumination](https://www.elkan5e.com/barbarian#rumination) now has the right amount of uses

**[Monk](https://www.elkan5e.com/monk)**

- [Meditation](https://www.elkan5e.com/monk#meditation) now has the right amount of uses

**[Ranger](https://www.elkan5e.com/ranger)**

- [Plan the Hunt](https://www.elkan5e.com/ranger#plan-the-hunt) now has the right amount of uses

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Magic Coalescence](https://www.elkan5e.com/sorcerer#magic-coalescence) now has the right amount of uses

## Game Rules

- Clarify Two Weapon Fighting requires the off-hand weapon, and only the off-hand, to be a light weapon.

## Spells

- _[Sleet Storm](https://www.elkan5e.com/spells/sleet-storm)_ fixed and now rolls the saving throw
- _[Moonbeam](https://www.elkan5e.com/spells/moonbeam)_ \[Damage] now rolls the save
- _[Flaming Sphere](https://www.elkan5e.com/spells/flaming-sphere)_ fixed health, links and damage
- _[Spirit Link](https://www.elkan5e.com/spells/spirit-link)_ fixed
- Fixed _[Spiritual Weapon](https://www.elkan5e.com/spells/spiritual-weapon)_ not being labeled as concentration

## Misc

- Changed the look of the Changelog

# v1.12.1

## Classes

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Rumination](https://www.elkan5e.com/barbarian#rumination): A new recovery of rage

**[Cleric](https://www.elkan5e.com/cleric)**

- Life Domain
    - Preserve Life feature reverted to its original design

**[Fighter](https://www.elkan5e.com/fighter)**

- [Bulwark](https://www.elkan5e.com/classes/fighter/bulwark)
    - [Iron Retribution](https://www.elkan5e.com/classes/fighter/bulwark#bulwark-iron-retribution) now consumes Action Surge as part of using it
- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - [Rallying Surge](https://www.elkan5e.com/classes/fighter/commander#commander-rallying-surge) now consumes Action Surge as part of using it
- [Spellsword](https://www.elkan5e.com/classes/fighter/spellsword)
    - [Spellsurge](https://www.elkan5e.com/classes/fighter/spellsword#spellsword-spellsurge) now consumes Action Surge as part of using it
    - Fixed incorrect cantrip lists

**[Ranger](https://www.elkan5e.com/ranger)**

- Fixed glitch where they were getting their fighting style at level 2 instead of 1
- Plan for Death: A new recovery of Mark for Death on long rest

**[Rogue](https://www.elkan5e.com/rogue)**

- [Mystic Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster)
    - Fixed incorrect cantrip lists

## Feats

- Cleave has been updated
- Find Steed has become a Paladin Feat

## Spells

- Level 2 Spells are Done
    - Been reformatted
    - Been modified
- New summons have been put in
- _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_ Drained Update
- Alternative words for Save Ends Nomenclature

## Misc

- Standardized text for upcasting
- Medicine Journal now has its missing text

# v1.12.0

## Bug Fixes

- Emergency Bug Fix
    - Temporarily put () around the damage in Dragonbreath, Sneak attack, precision attacks as it resolves a bug in the code

## Ancestry

- Fixed Identifiers

## Backgrounds

- Fixed Identifiers
- Now has the starting equipment done (for future use)

## Classes

- Updated Starting equipment on all Classes
- Removed Unarmed Strike as it didn't make sense for it to exist there
- Finished Reformatting Ability Descriptions

**[Cleric](https://www.elkan5e.com/cleric)**

- [Divine Intervention](https://www.elkan5e.com/cleric#level-20) now has the tag magical ability

**[Druid](https://www.elkan5e.com/druid)**

- Lurking Fog (Heavy) is now added when Lurking Fog is used

**[Monk](https://www.elkan5e.com/monk)**

- Open Hand
    - Quivering Palm (Damage) now gets added after Quivering Palm - previously called Quivering Palm (Vibrations) - is used

**[Paladin](https://www.elkan5e.com/paladin)**

- Oath of Devotion
    - Aura of Devotion says it blocks domination as well

**[Ranger](https://www.elkan5e.com/ranger)**

- Shortened the description for Mark for Death Feature
- Fixed broken link in ranger

**[Rogue](https://www.elkan5e.com/rogue)**

- Fixed Rogue Progression Table
- [Precision Attack](https://www.elkan5e.com/rogue#precision-attack)
    - Fixed Damage
    - Fixed Visual Issue
- [Thief](https://www.elkan5e.com/classes/rogue/thief)
    - New Subclass

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Draconic Origin](https://www.elkan5e.com/classes/sorcerer/draconic-origin)
    - Fixed Dragonbreath Choice
    - Fix Dragonbreath Damage Scaling

**[Warlock](https://www.elkan5e.com/warlock)**

- Implant Suggestion grants suggestion
- Invocations Switched to use the new system
- Invocations can be switched on advancement

## Equipment

- Set proficiency for all items to Automatic

## Feats

- Remade Fey Step as a Feat Type instead of a Spell
- Added a version of Combat Maneuvers with a lower level requirement for Fighters
- Removed Supreme Might Feat

## Spells

- Can be switched on Advancement
- Added Healing enrichers to level 1 and 2 spells
- Implemented the new Enchant System
    - _[Magic Weapon](https://www.elkan5e.com/spells/magic-weapon)_
    - Pact Weapon
- New Spells

## Misc

- Times-Up has become a required module
- Clicking Ancestry, Background and Class on character sheet now gives Elkan stuff
- Changed how we do resource consumption to work with the new update since its supported by default
- Change source not to start with `http://www.`
- Introduced and Implemented Feature Categories and Subcategories
    - Class Features (Not New)
        - Wild Shape
        - Precision Attack
    - Subclass Features (New)
        - Ki Ability
        - Channel Divinity
        - Hunter's Prey
        - Improved Fighting Style
- Fix links to summary of changes at top of class items
- Fixed linking to the surprised rule

# v1.11.6.2

## Bug Fixes

- Emergency Bug Fix
    - Fixed major error causing things not to load
        - Did the wrong type of push on Feature Type

## Backgrounds

- Devout now gets skills

## Classes

**[Druid](https://www.elkan5e.com/druid)**

- Cragged Path has had its details filled out

**[Fighter](https://www.elkan5e.com/fighter)**

- Removed Challenger from combat maneuver choice list as it's not a combat maneuver
- [Spellsword](https://www.elkan5e.com/classes/fighter/spellsword)
    - Now links to Action Surge

**[Paladin](https://www.elkan5e.com/paladin)**

- Oath of Devotion
    - Gives immunity to Dominated condition as well

**[Rogue](https://www.elkan5e.com/rogue)**

- Precision Attacks now added to progression
- Thieves' tools item is now automatically given

**[Warlock](https://www.elkan5e.com/warlock)**

- Implant Suggestion now gives _[Suggestion](https://www.elkan5e.com/spells/suggestion)_
- Sculptor of Flesh now gives _[Alter Self](https://www.elkan5e.com/spells/alter-self)_

## Feats

- Added Shifty Feat
- Brawler Feat now gives Unarmed Proficiency

## Spells

- _[Moonbeam](https://www.elkan5e.com/spells/moonbeam)_ damage now has its Damage component

# v1.11.6.1

## Game Rules

- Reverted attacks of opportunity to no longer trigger on spellcasting

# v1.11.6

## Classes

- Classes now give Standard Actions which explains all actions that can be taken with dodge and help separate because they can be automated

**[Druid](https://www.elkan5e.com/druid)**

- Loses Natural Recovery

**[Paladin](https://www.elkan5e.com/paladin)**

- Oath of Devotion
    - Has been created and has some of its abilities changed and added to

**[Ranger](https://www.elkan5e.com/ranger)**

- [Primeval Awareness](https://www.elkan5e.com/ranger#primeval-awareness) is a bonus action

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Magic Coalescence](https://www.elkan5e.com/sorcerer#magic-coalescence) now allows Sorcerers to regain some metamagics (automated)

## Equipment

- Unarmed Strike has now been added to the weapon list

## Feats

- Mark of Thorns now has a blank active effect to indicate who its affecting

## Game Rules

- Features now have
    - During a Long Rest
    - No Action Cost
- Standard Actions now exist (With Dash, Hide and Disengage) all being merged into Standard Actions Feature
- Added Feature Type Precision Attack as a subtype of Class Feature
- Standard Actions now appear in the new Combat Journal Entry in Rules
    - Attacks of Opportunity now trigger on any movement moving away from a creature, rather than just movement that moves outside of a weapon's range. They also trigger on a spellcaster casting a spell with a casting time of 1 action.
    - Readied Actions no longer require the readying creature to set a specific trigger.
- Added guidelines for GMs to set skill check DCs
- Updated Summary of Changes to conform with the changes that have been made
    - It also now has a list of new spells

## Spells

- New _[Vine Lash](https://www.elkan5e.com/spells/vine-lash)_
- Wizards have lost _[Misty Step](https://www.elkan5e.com/spells/misty-step)_ and now requires somatic Components

## Misc

- Fixed typos where Ancestral was spelled Ancestrial

# v1.11.5

> [!WARNING]
> Classes may need to be re-added to existing player characters (especially rogue) for new features to work.

## Bug Fixes

- Removed Stubborn Will getting a bonus from Rage

## Classes

- Characters now get ASI and feats at level 4, 8, 12 and 16
- Level 19 ASI Superior Ability Feature
- Label all subclass features as 'Subclassname Feature' in character progression popups

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Rage](https://www.elkan5e.com/barbarian#level-2) Bonus scaling changed
- [Primal Champion](https://www.elkan5e.com/barbarian#level-20) changed to +2 to Strength, Dexterity, Constitution
- [Relentless Rage](https://www.elkan5e.com/barbarian#relentless-rage) now resets on a long rest only.

**[Cleric](https://www.elkan5e.com/cleric)**

- Life Domain
    - Reduced life domain's Preserve Life feature to restore hit points equal to 4 times cleric level instead of 5 times.

**[Fighter](https://www.elkan5e.com/fighter)**

- [Spellsword](https://www.elkan5e.com/classes/fighter/spellsword)
    - Reworked and reformatted Spellstrike to be used after hitting with an attack, and standardized the number of uses to 5/long rest
    - Swapped the Improved Spellstrike and Rapid Warding features for Spellsword so they get spellstrike with spells earlier
- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - Added a 120 ft. range to Commander's Strike, which didn't have a listed range

**[Paladin](https://www.elkan5e.com/paladin)**

- Extra options for Divine Smites
- Removed spell slot level cap on paladin smites

**[Rogue](https://www.elkan5e.com/rogue)**

- Added Poisoner's Tools as an option
- Rogues now gain their fighting style at level 1, and expertise at level 2, instead of vice versa.
- Moved reliable talent to level 13
- Move expertise to level 15
- Removed Uncanny Dodge from level 15
- Rogues now get a new feature called Precision Attack where they can sacrifice damage to gain effects
- [Mystic Trickster](https://www.elkan5e.com/classes/rogue/mystic-trickster)
    - Can no longer sneak attack with minor magic missile or magic missile

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Twinned spell now only works with spells with a casting time of 1 action or bonus action, thereby preventing twinning smites.

**[Warlock](https://www.elkan5e.com/warlock)**

- Split Warlock by their Pacts for now
- Repelling blast push distance dropped to 10 ft
- Warlock Invocation Page
    - Removed leftover footnotes

**[Wizard](https://www.elkan5e.com/wizard)**

- Wizard savant subclass features now explicitly don't allow wizards to take smites

## Equipment

- Martial Arts now works with two-handed weapons, but not weapons with the heavy tag (allowing the adjusted quarterstaff and the shortbow and light crossbow)

## Feats

- Added a Bunch of Feats to Foundry [check here to see all of them](https://www.elkan5e.com/feats)
- Added the requirement that characters must have Extra Attack to select level 8 combat maneuvers
- Reduced War Cry temporary hit points to two times proficiency bonus instead of equal to level.
- Removed the part of Stalwart that allowed for rerolling a failed save 1/long rest
- Reworked Bodyblock
- Moved Brawler to level 4 and added proficiency with unarmed strikes
- Improved Fighting Styles made into level 12 fighter feats
- War Cry is now a level 12 feat instead of a level 8 one

## Spells

- Fixed _[Hold Creature](https://www.elkan5e.com/spells/hold-creature)_ to restrain instead of paralyze
- Reduced damage die for _[Acid Arrow](https://www.elkan5e.com/spells/acid-arrow)_ back to a d4
- _[Fireball](https://www.elkan5e.com/spells/fireball)_ radius dropped to 10 ft
- _[Guidance](https://www.elkan5e.com/spells/guidance)_ Duration Fixed

# v1.11.4

## Classes

- Blindsights have all combined into one ability
- Move class footnotes text to bottom of abilities in italics

**[Monk](https://www.elkan5e.com/monk)**

- [Ki](https://www.elkan5e.com/monk#ki) was set to recover on short rest and has been fixed to be long rest
- Rewrote deflect missiles to be more clear

**[Rogue](https://www.elkan5e.com/rogue)**

- [Brute](https://www.elkan5e.com/classes/rogue/brute)
    - Level 3 abilities renamed
- [Duelist](https://www.elkan5e.com/classes/rogue/duelist)
    - [Feint](https://www.elkan5e.com/classes/rogue/duelist#duelist-feint) ability has been reworked to not take a reaction.
    - Reworked Master Duelist

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- [Draconic Origin](https://www.elkan5e.com/classes/sorcerer/draconic-origin)
    - Fixed getting wings at level 4 and changed it back to level 14

**[Warlock](https://www.elkan5e.com/warlock)**

- Level 1 and Level 3 features have been switched

## Equipment

- SRD Weapons have been removed for now while we figure out what we want to do with them

## Game Rules

- Applied the new action terms that were put in last update

## Spells

- Added 3 new spells (_[Bloodlust](https://www.elkan5e.com/spells/bloodlust)_, _[Ball Lightning](https://www.elkan5e.com/spells/ball-lightning)_, and _[Shockwave](https://www.elkan5e.com/spells/shockwave)_)
- _[Moonbeam](https://www.elkan5e.com/spells/moonbeam)_ is done
- Some spells now grant spells to cast at-will while concentrating for automation purposes
- _[Augury](https://www.elkan5e.com/spells/augury)_ now explains why it has an active effect

# v1.11.3.1

## Bug Fixes

- Emergency Update to Fix the program version control issue

# v1.11.3

## Backgrounds

- Forge-Bound now gets access to Vehicles

## Classes

- Made Arcane and Natural Recovery features work 1/long rest instead of 1/day

**[Monk](https://www.elkan5e.com/monk)**

- Format update for monk features (to be more in line with other features)
- Monks now have the Meditation Feature
- Unarmored Defense (Monk) can now be used with shields
- [Stunning Strike](https://www.elkan5e.com/monk#stunning-strike) cannot be used more than once per turn
- [Shadowdancer](https://www.elkan5e.com/classes/monk/shadowdancer)
    - New subclass

## Creatures

- Created the swarm template

## Equipment

- Staff of Truth has been remade
- Projectile weapons descriptions have been changed

## Game Rules

- Added two new terms for when abilities occur
    - As Part of a Weapon Attack
    - During a Short Rest
- Fixed conditions added by the module
- Automated Exhaustion

## Spells

- _[Moonbeam](https://www.elkan5e.com/spells/moonbeam)_ has been clarified
- Shadow strike clarification

# v1.11.2

## Bug Fixes

- Gave all Cold Iron Weapons their properties back
- All spells now have their spell components

## Ancestry

- Breath Weapons
    - Now have the Magical property
    - Now have enrichers on them
- Fixed formatting inconsistencies
- Gave Mixed Ancestry a link to its Journal Note
- Minor Edit to Labyrinthine Recall

## Backgrounds

- Now gives starting gold

## Classes

- Merged Fighter (3 attacks) and Hunter (3 attacks)
- Class equipment has been put in Starting Equipment (Currently does nothing)

**[Fighter](https://www.elkan5e.com/fighter)**

- Fighters now have a new level 20 feature, Endurance of Champions (has not been automated yet)
- Fighter chart updated

**[Monk](https://www.elkan5e.com/monk)**

- Unarmed Strike (Monk) now has its light weapon property
- Made the change from Unarmored Movement to Empowered Movement for Monks

**[Ranger](https://www.elkan5e.com/ranger)**

- Minor Edit to Beastmaster's One Mind
- [Mark for Death](https://www.elkan5e.com/ranger#mark-for-death)
    - Damage feature is now granted on Mark for Death Uses use
    - Updated Description

**[Rogue](https://www.elkan5e.com/rogue)**

- [Cunning Action](https://www.elkan5e.com/rogue#cunning-action) now mentions that you cannot use two of the same action
- [Assassin](https://www.elkan5e.com/classes/rogue/assassin)
    - Now available
- [Duelist](https://www.elkan5e.com/classes/rogue/duelist)
    - [Feint](https://www.elkan5e.com/classes/rogue/duelist#duelist-feint) has been clarified to be able to be used with throwing weapons

**[Warlock](https://www.elkan5e.com/warlock)**

- Familiar's Blast is an ability and not a cantrip

## Equipment

- Morning Star now has its versatile property
- Set Magical Equipment with the magical property
- Fixed Large and Small Shields being counted as a type of light armor
- +1 Rapier now exists
- Links to Weapon Property is now using the new referencing
- Pikes have now been updated to get their 15 feet range
- Pike Icon has changed
- +1 Sling and +3 Sling have been put in the right place

## Feats

- [Dragon Breath Control](https://www.elkan5e.com/feats) is now available to [Draconic Origin](https://www.elkan5e.com/sorcerer) Sorcerer
- Fixed Activation of Lay on Hands
- Minor Edit to Volley

## Game Rules

- Foundry now uses Elkan 5e conditions and has almost all been automated (exhaustion notwithstanding)
- Conditions have been updated. The changes are reflected on the [website](https://www.elkan5e.com/conditions).
- Muted renamed to Silenced
- Weapon Property is now a type of Rule page
- Removed Changes to Spells
- The Weapons Rule page has been split up
- Removed footnote on conditions page
- Removed notes for weapons and armor and references to those pages
- Added Summary of Changes Journal Entry in Elkan 5e Rules (which will be the main place to check what changes have been made)
- Weapon Characteristics have now been moved to Weapon Rules Page
- Using the new system, we have flipped over a lot of the referencing in dnd5e to the Elkan version
    - This includes weapon styles and conditions

## Spells

- All 1st level spells now reference their location on the [website](https://www.elkan5e.com/spells).
- Spell Lists
    - Ranger got _[Expeditious Retreat](https://www.elkan5e.com/spells/expeditious-retreat)_
    - Sorcerers lose the gained _[Protection from Good and Evil](https://www.elkan5e.com/spells/protection-from-evil-and-good)_
    - Wizards lose _[Hideous Laughter](https://www.elkan5e.com/spells/hideous-laughter)_
- 1st level spells now all have enrichers
- Fixed formatting inconsistencies
- Fixed _[Command](https://www.elkan5e.com/spells/command)_ saying that it was VSM when it really just V
- Minor Edits to _[Detect Poison and Disease](https://www.elkan5e.com/spells/detect-poison-and-disease)_
- _[Blindness/Deafness](https://www.elkan5e.com/spells/blindness%2Fdeafness)_ is now automated
- _[Burning Hands](https://www.elkan5e.com/spells/burning-hands)_ adjustment added an additional 5 feet to the cone
- _[Fire Shield](https://www.elkan5e.com/spells/fire-shield)_ is no longer an attack
- _[Ray of Enfeeblement](https://www.elkan5e.com/spells/ray-of-enfeeblement)_ now gives weakness condition
- _[Shadow Strike](https://www.elkan5e.com/spells/shadow-strike)_ can no longer teleport to the air
- _[Shield](https://www.elkan5e.com/spells/shield)_ Spell now says that it requires a free hand
- _[Resistance](https://www.elkan5e.com/spells/resistance)_ now lasts for total concentration and no longer disappears after first hit
- Some 2nd level spells have been updated
- Changed how spells were formatted

## UI

- Replaced all icons for conditions
- Fixed the folder name to be the proper spelling of Equipment
- Renamed and sorted Compendiums

# v1.11.1

## Bug Fixes

- Improved Feral Instinct has the proper image
- Empty Body active feature properly named
- Fixed Lucky Feature Automation
- Fixed Powerful Attack
- Fixed Weapon Descriptions

## Ancestry

- Fey Ancestry charmed condition is now tied to the journal

## Classes

- Clean up Extra Attacks
- Echolocation now has ATL vision attached

## Feats

- Danger Sense (Feat) now automated to make you immune to surprised condition
- Added Maneuvers as a subtype of Feats

## Game Rules

- Restore Familiar now has the correct reference

## Spells

- First Level Spells have been updated and reformatted
- _[Rain](https://www.elkan5e.com/spells/rain)_ Spell (New Cantrip) has been created
- _[Floating Disk](https://www.elkan5e.com/spells/floating-disk)_ and _[Illusory Script](https://www.elkan5e.com/spells/illusory-script)_ have been made into cantrips
- Create and Destroy Water has been removed
- Changes to spells School of Magic has been updated on the spells
- _[Fire Shield](https://www.elkan5e.com/spells/fire-shield)_ (Now Automated)
- _Slow_ (Now only works on 6 creatures)

## Misc

- Added Spell Components as a loot type

# v1.11.0

Elkan 5e has a new version numbering scheme. In vX.Y.Z:

- **X** is the Elkan 5e version (most likely not to change).
- **Y** is the Foundry version.
- **Z** is the version number in the Foundry version.

The module manifest and download now point to that specific version going forward, so older versions are easy to download.

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- [Bardic Inspiration](https://www.elkan5e.com/bard#bardic-inspiration) Class Features now consume uses of a meta-resource and are now automatically linked to do this properly

## Misc

- Fixed spelling in Changelog

# v1.2.10

## Bug Fixes

- Fixed broken updates

## Classes

**[Monk](https://www.elkan5e.com/monk)**

- Deflect Missiles (Throw Back) Added
- [Patient Defense](https://www.elkan5e.com/monk#patient-defense) now gives active effect

## Misc

- Removed redundant text explaining how to automate features

# v1.2.9

## Bug Fixes

- Ancestry Features are now labeled as such
- Draconic Toughness is now being properly applied
- Unarmored movement has been fixed and renamed
- Removed redundant Evasions

## Classes

- Evasion Automated
- Renamed Dueling to Single Weapon Fighting to better reflect what our version does
- Foundry Class Features that consume uses of a meta-resource are now automatically linked to do this properly

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Level 17 is now just Focused Slaughter
- [Focused Slaughter](https://www.elkan5e.com/barbarian#level-17) is now automated
- [Stubborn Will](https://www.elkan5e.com/barbarian#stubborn-will) now gives proficiency in wisdom saving throws (Whether raged or not)
- Level 13 has a new feature called Mindless Rage
- [Berserker](https://www.elkan5e.com/classes/barbarian/berserker)
    - Subclass is now on Foundry

**[Druid](https://www.elkan5e.com/druid)**

- [Shifter](https://www.elkan5e.com/classes/druid/shifter)
    - [Durable Form](https://www.elkan5e.com/classes/druid/shifter#shifter-durable-form) has been made passive with its ability affecting Wild Shapeshifting Directly

**[Ranger](https://www.elkan5e.com/ranger)**

- Rangers Feral Instinct name has been changed to Blindsight

## Creatures

- Updated some creatures in Elkan 5e Creatures
    - Gave them the updated weapons
    - Updated some attacks
    - Elkan 5e Notes

## Feats

- Supreme Might has been added as a feat

## Game Rules

- Weapon Rules Page
- Class Notes Fighting Style Updated

## Spells

- _[Fireball](https://www.elkan5e.com/spells/fireball)_ radius has been reduced to 15 feet

## UI

- Changed permission levels of Compendiums
- Put Elkan Compendiums into Folders
- Sorted the Elkan 5e Rules compendium

# v1.2.8

## Classes

**[Bard](https://www.elkan5e.com/bard)**

- Improved Blasting Noise (College of Noise) provides temporary immunity to muted condition

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Dragon Origin
    - New subclass

## Equipment

- Fixed Cold Iron bypass not working

## Game Rules

- Changed all cases of Race appearing and changed it with Ancestry
- Changed Thunder Damage to Sonic Damage

## Misc

- Moved some of the changing of name hooks here instead
- Added Changelog
- Updated old releases with what we did in them to the best that I could find
- Updated module.json
    - Added lang/en.json
    - Description of what Elkan 5e is
    - Updated with all possible information
- Removed code that didn't do anything
- Added Code to make sure that the Elkan Module was initializing in Foundry
- Added Comments to code for readability
- Changed js files to mjs
- Cleaned up Github tags so there are no more 1.1.2-Fixed

# v1.2.7

## Bug Fixes

- Fixed Merge Error that occurred
- Fixed warlock spell slot progression
- Fixed dead links in class progression charts

## Classes

- Characters can now select spells on level-up
- Expertise should no longer reference tools
- Added small shields to starting equipment options for bards, rogues, and warlocks

**[Bard](https://www.elkan5e.com/bard)**

- [Bardic Inspiration](https://www.elkan5e.com/bard#bardic-inspiration) split into two features (mechanically equivalent)

**[Druid](https://www.elkan5e.com/druid)**

- Druid subclasses start at level 1 for the sake of their expanded spell list

**[Monk](https://www.elkan5e.com/monk)**

- Monks now have a d10 hit die
- Monk Stunning Strike progression unlinked from proficiency bonus
- Monk Perfect Self now bonus action

**[Paladin](https://www.elkan5e.com/paladin)**

- Paladin class progression changed to gain subclass features on 3/6/10/14/20 (but still compatible with old subclasses)
- Paladin's Divine Sense is now a bonus action and 3/long rest
- Paladin Channel Divinity renamed to Channel Conviction, each 1/short rest, gain one option at level 3, the other at level 10
- Paladin: reworked Cleansing Touch as an extension of Lay on Hands, including moving some of the functions of Lay on Hands to Cleansing Touch

**[Ranger](https://www.elkan5e.com/ranger)**

- Rangers now have the same number of spells as paladins

**[Rogue](https://www.elkan5e.com/rogue)**

- Rogue reverted to always getting Thieves' Tools

## Feats

- Automated Harrying Blow

## Game Rules

- Added Missing Conditions (Muted and Dazed)
- Automation for the Confusion condition and spell

## Spells

- Added _[Animate Dead](https://www.elkan5e.com/spells/animate-dead)_, _[Arms of Earth](https://www.elkan5e.com/spells/arms-of-earth)_, and _[Burning Beam](https://www.elkan5e.com/spells/burning-beam)_ spells

## Misc

- Renamed file paths

# v1.2.6

## Classes

**[Paladin](https://www.elkan5e.com/paladin)**

- Paladin Update

## Game Rules

- Added New Condition Types

## UI

- Added Elkan Settings to Foundry
    - Armor
    - Conditions
    - Features (Renaming Race Feature to Ancestry Feature)
    - Languages
    - Tools
    - Weapons

## Misc

- Added New Relationships with Modules

# v1.2.5

This release collects the updates from August 13, 2023 to January 8, 2024.

## Bug Fixes

- Backgrounds now give the correct number of skills in all cases.
- Superior Armor Training from the Forge-Bound background and the spells _[Longstrider](https://www.elkan5e.com/spells/longstrider)_ and _[Static Charge](https://www.elkan5e.com/spells/static-charge)_ now apply the correct automated effect.
- Fixed automated paladin aura scaling to 30 ft.
- Monks now properly gain proficiency in scimitars.
- Wizards no longer gain all 'magical' languages by mistake
- Fixed Mystic Trickster spellcasting being listed as an action.
- Fixed the Laborer background giving all vehicle proficiencies.
- Fixed Fiend Patron expanded spell list
- Fixed Dragonborn breath weapons to correctly list '1/long rest'
- Fixed numerous issues with the Ranger class and its subclasses' features.
- Resolved an issue where some cantrips did half damage on a successful saving throw.
- Fixed Militant background
- Fixed darts in the weapon chart and added Unarmed Strikes as a simple weapon

## Ancestry

- Tieflings now count as Fiends, and Aasimar count as celestials
- Added Changeling ancestry
- Updated ancestries to function with the new update. Now, you can drag-drop ancestries, and they will add their benefits to your characters.
- Aasimar and Tiefling's ancestries are now properly complete.
- New ancestries are available
- Ancestries have speed abilities attached for ancestries with speeds other than 30
- Ancestry and Background features were updated to our new formatting (with no changes to their function)

## Backgrounds

- Backgrounds now grant a few items based on the proficiencies they grant
- Streamlined the proficiencies granted by backgrounds.
- Backgrounds now automatically add spells where appropriate
- Backgrounds give their spells if they are meant to provide spells
- Improved the Wild and Maritime Backgrounds.

## Classes

- Cleaned up redundant Extra Attack features.
- Classes and backgrounds now automatically grant items
- Added descriptions to each class page, describing what the class is like.
- Ancestries, Backgrounds, Classes, and Subclasses will automatically grant or allow you to choose skills, tools, and other proficiencies.
- Default class proficiencies and features that previously granted vision types, speeds, damage resistances, etc., will now be much less cluttered and no longer take up space as passive features in your list.
- Updated all class descriptions and progression charts to have current information.
- Standardized capitalization for each class's proficiencies and items
- Added a table to show spellcasting progression for Mystic Trickster and Spellsword.
- Mystic Tricksters and Spellswords can now choose Warlock as their spellcasting class.
- An extra tool option for rogues and druids was added.
- Added some instructions to automate the consumption of Ki and Sorcery Points for certain class features
- Reformatted the sorcerer and monk pages
- Removed the placeholders for the Artificer and Psion classes, which are in development, from the live version of the module.

**[Barbarian](https://www.elkan5e.com/barbarian)**

- [Rage](https://www.elkan5e.com/barbarian#level-2) now functions in heavy armor

**[Bard](https://www.elkan5e.com/bard)**

- Finished Bard
- Song of Rest now affects a maximum of 6 creatures.
- College of Jesters
    - New subclass
- College of Lore
    - New subclass
- College of Noise
    - Updated

**[Cleric](https://www.elkan5e.com/cleric)**

- Updated Cleric
- Replaced references to 'shield' with 'large shield' and added links for items on the cleric page
- Life Domain
    - New subclass

**[Druid](https://www.elkan5e.com/druid)**

- Druid class is now fully automated.
- Circle of the Shifter
    - New subclass
    - Added an expanded spell list

**[Fighter](https://www.elkan5e.com/fighter)**

- Fighters now get one combat maneuver at levels 2, 7, and 15 instead of two.
- Added combat maneuver feats and integration with fighters
- [Bulwark](https://www.elkan5e.com/classes/fighter/bulwark)
    - New subclass (so all subclasses on the website are now in Foundry)
- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - Updated Commander
    - Replaced the level 10 Commander feature
    - Martial Command now targets a single ally and allows them to move up to their speed.
- [Spellsword](https://www.elkan5e.com/classes/fighter/spellsword)
    - New subclass

**[Monk](https://www.elkan5e.com/monk)**

- Revised monk to get subclass features at levels 3/6/10/14
- Diamond Soul no longer applies to death-saving throws.
- Way of the Open Hand
    - New subclass

**[Ranger](https://www.elkan5e.com/ranger)**

- The Ranger's natural explorer feature is simplified
- [Beastmaster](https://www.elkan5e.com/classes/ranger/beastmaster)
    - Added an expanded spell list

**[Rogue](https://www.elkan5e.com/rogue)**

- Rogues can now choose not to have proficiency in thieves' tools
- [Brute](https://www.elkan5e.com/classes/rogue/brute)
    - New subclass
- [Duelist](https://www.elkan5e.com/classes/rogue/duelist)
    - New subclass

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Revised Sorcerer to get subclass features at levels 1/6/10/14
- The Distant Spell and Extended Spell metamagics were improved.
- Improved the Subtle Spell metamagic option

**[Warlock](https://www.elkan5e.com/warlock)**

- [Eldritch Blast](https://www.elkan5e.com/warlock#eldritch-blast) no longer counts as a spell at all, which allowed us to adjust some features to allow better integration with warlock spellcasting.
- Added Familiar's Blast and Implant Suggestion warlock invocations
- Clarified lack of synergy between repelling blast and familiar's blast
- Added the Restore Familiar feature for Pact of the Chain warlocks
- Fiend Patron
    - New subclass
    - Added the expanded spell list

**[Wizard](https://www.elkan5e.com/wizard)**

- Revised wizard to get access to spells of their chosen school at level 1, moved Arcane Recovery to level 2 and moved their first Arcane Tradition feature(s) to level 3
- Automated Signature Spell choices for high-level wizards.
- [Evoker](https://www.elkan5e.com/classes/wizard/evoker) Tradition
    - New subclass

## Equipment

- Items Update
- Rebalanced weapons
    - Darts now have a range of 30/90 instead of 20/60
    - Greatclubs now deal 1d10 damage instead of 1d8
    - Quarterstaffs are now two-handed weapons with a reach of 10 ft. that deal 1d8 damage, instead of versatile 1d6/1d8 weapons
    - Spears now have a reach of 10 ft. when used as melee weapons
    - Halberds can now deal either piercing or slashing damage (user's choice)
    - Morningstars are now versatile 1d8/1d10 weapons instead of just 1d8
    - The flail, trident, and war pick were removed for reasons we outline at the bottom of this [website](https://www.elkan5e.com/weapons)
- Added all weapon descriptions
- Updated descriptions for tools

## Feats

- Added all current feats except the Martial Maneuvers

## Game Rules

- Properly automated the surprised condition
- Made spells that apply the poisoned condition stack
- Icons for conditions should now be visible
- Half-cover and three-quarters-cover icons should now function
- Updated the Character Creation Guide, including ability score generation methods (Elkan 5e standard array, point buy, and rolling for stats)
- Added an explanation of how to use recommended ability score arrays
- Finished the Character Creation journal entries
- Added a comprehensive list of changes to cantrips in the rules compendium.
- Spells by School of Magic is now fully linked to individual spell descriptions.
- The 'Spells by Class' journal entry contains links to each description.
- Cleaned up the spells page's design

## Spells

- Added 7 Elkan-exclusive spells.
- Updated _[Fireball](https://www.elkan5e.com/spells/fireball)_ and Shield spells
- Spells that require a visible target now say 'visible creature' or somesuch in the target field at the top of spell descriptions.
- _[Silence](https://www.elkan5e.com/spells/silence)_ no longer counts as a ritual spell.

## Misc

- A lot of minor formatting
- Added source URLs to all Foundry features etc.
- Re-sorted Ancestries and Backgrounds to be in one compendium folder, while their respective features share a different folder.
    - Ancestries and Backgrounds are in Elkan 5e Ancestries/Backgrounds
    - Ancestries and Backgrounds Feature went to Elkan 5e Ancestries/Backgrounds Features
- Removed unfinished monsters and items from compendiums (until completed)
- Updated README

# v1.2.4

## Backgrounds

- Backgrounds in Foundry with their features

## Misc

- Added Misc

# v1.2.3

## Classes

- Changed Elkan XXX Class or Elkan XXX Subclass to just be called the class or subclass
    - Ex. Elkan Fighter became Fighter

## Misc

- Cleaned up the code

# v1.2.2

## Bug Fixes

- Fixed bug with the new Foundry Database so it can actually be used with GitHub

## Misc

- Added discord information for the Authors
- Removed the old database system that Foundry used to use before V11

# v1.2.1

This release collects the updates from May and June 2023.

## Classes

- Updated Classes
    - Elkan Barbarian
    - Elkan Fighter
    - Elkan Paladin
- Updated Subclasses
    - Elkan Champion

## Equipment

- Added Small Shield
- Added Large Shield
- Fixed Mundane Equipment

## Game Rules

- Created Character Creation Rules
- Added Spells by School of Magic
- Added Class Spell Lists

## Spells

- Re-added Elkan Spells Compendium
- Added Custom Spells
    - _[Discorporate](https://www.elkan5e.com/spells/discorporate)_
    - _[Minor Magic Missile](https://www.elkan5e.com/spells/minor-magic-missile)_
    - _[Negative Energy Ray](https://www.elkan5e.com/spells/negative-energy-ray)_
    - _[Rend Vigor](https://www.elkan5e.com/spells/rend-vigor)_
    - _[Town Portal](https://www.elkan5e.com/spells/town-portal)_
    - _[Well of Corruption](https://www.elkan5e.com/spells/well-of-corruption)_
    - _[Wrath of the Reaper](https://www.elkan5e.com/spells/wrath-of-the-reaper)_
- Updated Spells
    - _[Animate Dead](https://www.elkan5e.com/spells/animate-dead)_
    - _[Fireball](https://www.elkan5e.com/spells/fireball)_

## Misc

- Updated to Foundry V11
- Changed the Name of the Module from Elkan Dev to Elkan 5e
- Reorganized module.json alphabetically

# v1.1.16

## Classes

- Updated Classes
    - Elkan Barbarian
    - Elkan Fighter
    - Elkan Paladin
    - Elkan Ranger
- Updated Subclasses
    - Elkan Champion
    - Commander

## Game Rules

- Added/Updated Roll Tables
    - Wild Surge Table lv. 1-9

# v1.1.15

## Backgrounds

- Added Label to Elkan's Background
- Added Elkan Background Features Compendium
- Added/Updated Backgrounds
    - Arcanist
    - Cosmopolitan
    - Devout

## Classes

- Updated Classes
    - Elkan Ranger
    - Elkan Wizard
- Added/Updated Subclasses
    - Commander
    - Elkan Champion

## Game Rules

- Added Weapon Property Rules
    - Magic Weapon Property
    - Adamantine/Cold Iron/Silver Property
- Updated Rules
    - Armor
    - Class Notes
    - Tools
    - Weapons

# v1.1.14

## Classes

**[Warlock](https://www.elkan5e.com/warlock)**

- Added Missing Invocations

## Game Rules

- Updated Religion notes

# v1.1.13

## Game Rules

- Added links to features, Elkan 5e rules, and weapons

## Misc

- Changed the module so that the minimum compatibility with Foundry was v10

# v1.1.12

## Classes

- Updated Features
    - Adrenaline Surge
    - Aura of Courage
    - Aura of Protection
    - Divine Sense
    - Divine Smite
    - Extra Attack
    - Invocation: Thirsting Blade
    - Keen Sight and Hearing
    - Mark for Death
    - Mark for Death (Damage)
    - Rage
    - Uncanny Dodge

**[Fighter](https://www.elkan5e.com/fighter)**

- [Commander](https://www.elkan5e.com/classes/fighter/commander)
    - New subclass

## Equipment

- Fixed some Magical Items
- Fixed Mundane Item
    - Notable Error Warhammer was in Magical Item; it has been moved to Mundane Items

# v1.1.11

## Ancestry

- Changed Race Features Compendium to Ancestry Features
- Updated Ancestry Features

## Backgrounds

- Added Background Compendium
- Added Arcanist Background

## Classes

- Updated Classes
    - Elkan Barbarian
    - Elkan Bard
    - Elkan Sorcerer
- Updated Subclass
    - Elkan Beastmaster

## Game Rules

- Updated Roll Table Wild Surge Cantrip

# v1.1.10

## Classes

- Updated Classes
    - Elkan Artificer (Shell Doesn't work)
    - Elkan Barbarian
    - Elkan Bard
    - Elkan Fighter
    - Elkan Monk
    - Elkan Paladin
    - Elkan Ranger
    - Elkan Rogue
    - Elkan Sorcerer
    - Elkan Warlock
        - Updated Invocations
    - Elkan Wizard
- Updated Beastmaster

## Equipment

- Separated Non-Magical and Magical Items into two compendiums
    - Non-magical went into a compendium called Elkan Mundane Items
    - Magical went into a compendium called Elkan Magical Items

## Game Rules

- Added Wild Surge Table Lv. 1 to Elkan 5e Roll Table
- Added and Updated Conditions Rules
- Updated Weapon Property Rules
    - Reach
    - Mounted
- Updated Class Notes
- Added New Rules
    - Tools
    - Weapons
    - Armor
    - Skills

## Misc

- Actually updated to Foundry V10
- Removed Elkan 5e Scene because it wasn't being used
- Cleaned Up Compendiums

# v1.1.9

## Classes

- Updated Classes
    - Elkan [Bard](https://www.elkan5e.com/bard)
- Updated Subclasses
    - Elkan [Hunter](https://www.elkan5e.com/ranger)
    - [College of Noise](https://www.elkan5e.com/bard)
    - [Elkan Beastmaster](https://www.elkan5e.com/ranger)

## Misc

- Updated Module to Foundry V10
- Redid module.json with the new required information

# v1.1.8

## Classes

- Updated Classes
    - Elkan Warlock
        - Updated and Added Invocations
- Created Classes
    - Elkan [Bard](https://www.elkan5e.com/bard)
- Created Subclasses
    - College of Noise (Bard Subclass)
    - Elkan Beastmaster

# v1.1.7

## Classes

**[Warlock](https://www.elkan5e.com/warlock)**

- Added Elkan Warlock
- Added some Invocations
- Spell slots for Warlock need to be manually done

# v1.1.6

## Bug Fixes

- Fixed bugs in items

## Classes

- Updated Features (not Elkan Fighter Based)
    - Barbarian Default Proficiency
    - Monastic Tradition
    - Bardic Inspiration
    - Elkan Paladin

**[Fighter](https://www.elkan5e.com/fighter)**

- Added Elkan Fighter
- Gave Elkan Fighter Default Save

## Game Rules

- Notes Update
    - Added Elkan Fighter Notes
    - Updated Elkan Ranger Notes
    - Updated Elkan Paladin Notes
    - Updated Elkan Rogue Notes

# v1.1.5

## Classes

- Updated Classes
    - Elkan Sorcerer (Updated Default Save)
    - Elkan Wizard
- Updated Features
    - Rage
    - Divine Smite

# v1.1.4

## Classes

- Updated Classes by giving them their default saves. This had separate instances for if it is their original class or if it is a multiclass
    - Elkan Barbarian
    - Elkan Monk
    - Elkan Paladin
    - Elkan Ranger
    - Elkan Rogue
    - Elkan Sorcerer
    - Elkan Wizard

# v1.1.3

## Bug Fixes

- Fixed small issues everywhere

## Misc

- Set the system to be dnd5e only
- Set each compendium to be dnd5e only
- Added midi-qol and dae as dependencies
- Updated module.json info

# v1.1.2

## Ancestry

- Updated Elkan Race Features

## Classes

- Updated Elkan Classes
- Updated Elkan Class Features

# v1.1.1

## Ancestry

- Added Compendium Elkan5e Race Features

## Classes

- Updated Elkan Classes
- Updated Elkan Class Features Compendium
- Updated Hunter

## Equipment

- Added Weapons
    - Magic Versions of those Weapons
    - Adamantine Versions of those Weapons (Both Magical and not)
    - Silvered Versions of those Weapons (Both Magical and not)

## Game Rules

- Updated Elkan Notes
- Updated Elkan Rules

## Spells

- Removed Spells

# v1.1.0

## Classes

- Added Elkan 5e subclass compendium
- Updated Classes
    - Elkan Barbarian
    - Elkan Monk
    - Elkan Paladin
    - Elkan Rogue
    - Elkan Sorcerer
    - Elkan Wizard
- Updated Elkan Hunter
- Updated Unrelenting Focus

## Game Rules

- Added more rules to conditions
- Added Elkan's Weapon Property Information
- Added the lore of Elkan 5e languages
- New division for languages (Trade Languages, Rare Languages, Magical Languages)
- Changed the compendium Elkan 5e Conditions to Elkan 5e Rules so that it becomes the area for all the Elkan 5e rules
- Changed the backend of the notes to specifically reference Elkan 5e
- Added and Updated Notes
    - Elkan Condition Notes
    - Elkan Weapon Notes
    - Notes for the classes
- Even more links

## Misc

- Updated Elkan 5e in Foundry for DND 1.6.0

# v1.0.9

## Classes

- Updated Martial Arts
- Updated Bardic Inspiration

**[Barbarian](https://www.elkan5e.com/barbarian)**

- Created Elkan 5e version of Barbarian
    - Exceptions
        - Armored Defense
    - Added images to Barbarian Abilities

## Game Rules

- Added the notes that are on the [website](https://www.elkan5e.com/) for the classes that exist
- Added a lot of links to other pages (ex., if an ability mentions grappled, there will be a link to the grappled page)

## Misc

- Cleaned Up some work

# v1.0.8

## Classes

- Added a shell of all the classes to Elkan 5e classes

## Spells

- Updated spells

# v1.0.7

## Spells

- Updated broken spells

# v1.0.6

## Spells

- Added Spells

## Misc

- Cleaned up redundant information in the compendium
- Cleaned up databases to follow the same name trend
- Replaced an image

# v1.0.5

## Classes

**[Ranger](https://www.elkan5e.com/ranger)**

- Updated Elkan 5e version of Ranger
    - Updated Hunter's Mark

**[Sorcerer](https://www.elkan5e.com/sorcerer)**

- Added Elkan 5e version of Sorcerer

## Misc

- Updated module description

# v1.0.4

## Classes

**[Ranger](https://www.elkan5e.com/ranger)**

- Added Elkan Hunter

**[Rogue](https://www.elkan5e.com/rogue)**

- Added Elkan Rogue

## Game Rules

- Added the Elkan Religion information

# v1.0.3

## Classes

**[Ranger](https://www.elkan5e.com/ranger)**

- Updated Elkan Ranger

## Game Rules

- Updated Conditions

## Misc

- Named the compendium after Elkan folders

# v1.0.2

## Misc

- Released

# v1.0.1

## Misc

- A local file
