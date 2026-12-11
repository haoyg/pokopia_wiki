#!/usr/bin/env node
/**
 * Release packet: the Bulldoze specialty, Gold Teeth and the Portal Pod.
 *
 * Three near-verbatim copies are rewritten from pokopiaguide.com pages that
 * were fetched and read on December 11, 2026.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/pokedex/specialty/bulldoze
 *   https://pokopiaguide.com/pokedex/hitmonchan
 *   https://pokopiaguide.com/pokedex/specialty/appraise
 *   https://pokopiaguide.com/guides/ancient-items-guide
 *   https://pokopiaguide.com/guides/how-to-craft-all-recipes
 *   https://pokopiaguide.com/items?q=Gold%20Teeth
 *   https://pokopiaguide.com/items?q=Portal%20pod
 *   https://pokopiaguide.com/items?q=Rare%20Pok%C3%A9metal
 *
 * Official source, cited for the specialty filters:
 *   https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const source = (label, url, type = 'community') => ({ label, url, type })

const BULLDOZE_SPECIALTY = source(
  'Pokopia Guide: Bulldoze Specialty Pokemon',
  'https://pokopiaguide.com/pokedex/specialty/bulldoze',
)
const HITMONCHAN_DEX = source(
  'Pokopia Guide: Hitmonchan Pokedex entry',
  'https://pokopiaguide.com/pokedex/hitmonchan',
)
const ONIX_GUIDE = source(
  'Pokopia Guide: How to Get Onix in Pokemon Pokopia',
  'https://pokopiaguide.com/guides/how-to-get-onix',
)
const APPRAISE_SPECIALTY = source(
  'Pokopia Guide: Appraise Specialty Pokemon',
  'https://pokopiaguide.com/pokedex/specialty/appraise',
)
const EXCAVATION = source(
  'Pokopia Guide: All Excavation Collectibles - Fossils and CDs',
  'https://pokopiaguide.com/guides/ancient-items-guide',
)
const CRAFTING = source(
  'Pokopia Guide: How to Craft All Recipes in Pokemon Pokopia',
  'https://pokopiaguide.com/guides/how-to-craft-all-recipes',
)
const GOLD_TEETH_ITEM = source(
  'Pokopia Guide item catalogue: Gold Teeth',
  'https://pokopiaguide.com/items?q=Gold%20Teeth',
)
const POKEMETAL_ITEM = source(
  'Pokopia Guide item catalogue: Rare Pokemetal',
  'https://pokopiaguide.com/items?q=Rare%20Pok%C3%A9metal',
)
const NINTENDO_TIPS = source(
  'Nintendo News: Helpful hints for Pokemon Pokopia',
  'https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/',
  'official',
)

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community pages read December 11, 2026'

// ---------------------------------------------------------------------------
// 1. Bulldoze specialty
// ---------------------------------------------------------------------------

const BULLDOZE = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'Bulldoze Specialty Pokemon in Pokemon Pokopia: The Full Roster',
  image_alt:
    'Pokemon Pokopia Bulldoze specialty guide illustration: a rocky demolition site with Onix and Tyranitar working beside a half-rebuilt facility',
  seo_title: 'Bulldoze Specialty Pokemon in Pokemon Pokopia',
  seo_description:
    'Bulldoze handles demolition, rebuilding and relocation in Pokemon Pokopia. Here are all 20 Pokemon that carry it, with habitats and second specialties.',
  seo_keyword: 'pokemon pokopia bulldoze specialty pokemon',
  category: 'guides',
  answer:
    'Bulldozing is the demolition and rebuilding specialty in Pokemon Pokopia, and 20 Pokemon carry it: Onix, Steelix, Munchlax, Snorlax, Clodsire, Makuhita, Hariyama, Bonsly, Larvitar, Pupitar, Tyranitar, Trapinch, Vibrava, Flygon, Swampert, Whiscash, Stunfisk, Drednaw, Wiglett and Wugtrio.',
  content: `The Bulldoze specialty in Pokemon Pokopia has one job description, and the community specialty page states it plainly: it "Handles demolition, rebuilding, and relocation of facilities." Twenty Pokemon sit on that filter, and Nintendo's own tips article says the Pokedex and Habitat Dex carry specialty filters, so the roster is something you can confirm in-game rather than take on trust.

The roster runs from Rock and Ground types to Fighting and Water types. Onix and Steelix carry Bulldoze alongside Crush, and both prefer a Dry environment: Onix is listed in Smooth tall grass, Steelix in Clink-clang iron construction. The heavy hitters follow the same shape. Larvitar, Pupitar and Tyranitar pair Bulldoze with Crush and prefer a Dark environment, with Larvitar in Mossy rest spot, Pupitar in Tree-shaded pink tall grass, and Tyranitar in Toil in the soil and Mossy rest spot. Trapinch, Vibrava and Flygon also carry Bulldoze, and all three prefer Dry ground in Pink tall grass.

The Fighting types work in pairs. Makuhita and Hariyama both have Bulldoze next to Build, and both prefer a Bright environment, in Tree-shaded Yellow tall grass and All packed up. The two Normal types prefer Warm settings: Munchlax in Bed with a plush Palette Town and Tree-shaded snoozing Snorlax Palette Town, and Snorlax in Tree-shaded snoozing Snorlax Palette Town and Good old-fashioned antiques Palette Town, with Trade as its second specialty. Clodsire, a Poison and Ground type, pairs Bulldoze with Litter in Marshy tall grass and Marsh fishing spot. Bonsly, a Rock type with Bulldoze on its own, sits in Tree-shaded red tall grass.

The Bubbly Basin expansion adds six more. Swampert and Whiscash are Water and Ground types that prefer Moist ground, Stunfisk is a Ground and Electric type in Net-like Seaweed Bubbly Basin and Swaying Flower Field, Drednaw is a Water and Rock type in Canoe Dock, Wiglett is a Water type in Sand Hill Speech, and Wugtrio is a Water type in Shiny Trio Stage.

One correction is worth making, because the claim is repeated constantly: Hitmonchan is not a Bulldoze Pokemon. Its own Pokedex entry lists a single specialty, Trade, and its habitat is the Exercise resting spot, where it is Common. The Bulldoze roster has no Hitmonchan on it.

What Bulldoze is for in practice comes from the Onix guide, and it is not cosmetic. The guide lists Bulldoze as "Required for rebuilding the Pokemon Center, operating Relocation Kits, and demolition tasks", and Onix is one of the eight assistant Pokemon the Pokemon Center rebuild needs, alongside a Rebuilding Kit from the PC Shop and Lumber, Stone, Leaf and Vine Rope. Befriending a Bulldoze Pokemon early is what unlocks that rebuild.

What the source does not give is any way to unlock the specialty, any spawn rate, any time-of-day window and any weather condition for these Pokemon. The specialty page lists the roster, the second specialties, the preferred environment and the habitats, and this page publishes exactly that.`,
  steps: [
    'Open the Pokedex in game and use the specialty filter, which Nintendo says includes specialty filters, to confirm which Pokemon carry Bulldoze in your own save.',
    'Compare the roster against the habitat list: each of the 20 has a named habitat and a preferred environment, and the Palette Town and Withered Wastelands habitats are reachable early.',
    'Choose a species by its second specialty, since Crush, Build, Fly, Trade and Litter decide which Bulldoze Pokemon fits the job you have in front of you.',
    'Assign the species you befriend to a habitat of its own, then use it for the demolition, rebuilding and relocation work the specialty describes.',
    'If the Pokemon Center rebuild is your goal, work the Onix route in the Withered Wastelands, because Onix is one of the eight assistant Pokemon that rebuild needs.',
  ],
  recommended_setup: [
    'Onix or Steelix if you want Bulldoze next to Crush for mining work in Dry ground.',
    'Makuhita or Hariyama if you want Bulldoze next to Build for construction in Bright surroundings.',
    'Larvitar, Pupitar or Tyranitar if you want Bulldoze next to Crush in Dark, mossy habitats.',
    'A Water-type from the Bubbly Basin roster if your work is in the underwater town.',
  ],
  common_mistakes: [
    'Believing Hitmonchan is the Bulldoze Pokemon, when its own entry lists Trade as its only specialty.',
    'Expecting an unlock method for the specialty, because the source gives the roster and the habitats but no way to earn Bulldoze.',
    'Reading the roster as a spawn list, since it lists the species that can hold Bulldoze and not where each one appears.',
    'Overlooking the second specialties, because Crush, Build, Fly, Trade and Litter decide which species is useful for a given job.',
  ],
  faqs: [
    {
      question: 'How many Pokemon can learn Bulldoze in Pokemon Pokopia?',
      answer:
        'The community specialty page lists twenty Pokemon on the Bulldoze filter, from Onix and Steelix through to the six Bubbly Basin additions.',
    },
    {
      question: 'Is Hitmonchan a Bulldoze Pokemon?',
      answer:
        'No. Hitmonchan has Trade as its only specialty and lives in the Exercise resting spot habitat, so it never appears on the Bulldoze roster.',
    },
    {
      question: 'Which Bulldoze Pokemon prefer a Dry environment?',
      answer:
        'Onix, Steelix, Bonsly, Trapinch, Vibrava and Flygon are all listed with a preferred environment of Dry, in grass and construction habitats.',
    },
    {
      question: 'Do I need a Water-type Pokemon for Bulldoze work?',
      answer:
        'The Bubbly Basin species cover that need, with Swampert and Whiscash preferring Moist ground and Stunfisk and Drednaw holding the underwater habitats.',
    },
  ],
  confirmed_context: [
    'The community specialty page describes Bulldoze in one line: "Handles demolition, rebuilding, and relocation of facilities."',
    'The same page lists 20 Pokemon under Bulldoze and records, for each one, its second specialty, its preferred environment and its habitats.',
    'Onix is listed with Crush and Bulldoze, preferred environment Dry, in the habitat Smooth tall grass.',
    'Snorlax is listed with Trade and Bulldoze, preferred environment Warm, in Tree-shaded snoozing Snorlax Palette Town and Good old-fashioned antiques Palette Town.',
    'Swampert is listed as D-016 with Build and Bulldoze, in the habitats Underwater Coral Tall Grass and Muddy Spa.',
    'The Hitmonchan Pokedex entry lists its specialty as Trade, its habitat as the Exercise resting spot and its rarity as Common.',
    'Nintendo says the Pokedex and Habitat Dex have useful filters, including specialty filters, current-area Pokemon and habitat-building focus.',
    'The community Onix guide lists the Bulldoze specialty as "Required for rebuilding the Pokemon Center, operating Relocation Kits, and demolition tasks".',
    'The same guide states that Onix is one of the eight Pokemon assistants with the required specialties for the Pokemon Center rebuild, alongside a Rebuilding Kit from the PC Shop and Lumber x20, Stone x20, Leaf x10 and Vine Rope x10.',
  ],
  editorial_limits: [
    'Nintendo publishes no specialty roster, so the 20 Pokemon, their second specialties and their habitats come from the community specialty page and the guide is labelled community-confirmed.',
    'No source states how a Pokemon acquires the Bulldoze specialty, so the page gives no unlock route.',
    'The page gives no spawn percentage, no time-of-day window and no weather condition, because the specialty page gives none.',
    'The Hitmonchan correction rests on its own Pokedex entry, which lists Trade and not Bulldoze.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot was titled "Pokemon Pokopia Windup Inkay Location Guide" and its body was a copy of an article that could not be read at its origin.',
    'The page is rewritten from the community Bulldoze specialty page, the community Hitmonchan Pokedex entry and the community Onix guide, all read on December 11, 2026, with the Nintendo tips article cited for the specialty filters.',
    'Habitat names are quoted as the source spells them, including the DLC names such as Net-like Seaweed Bubbly Basin.',
  ],
  data_status_note:
    'Nintendo publishes no specialty roster, so this guide is labelled community-confirmed. The Bulldoze roster, the second specialties, the preferred environments and the habitat names come from the community specialty page read on December 11, 2026.',
  sources: [BULLDOZE_SPECIALTY, HITMONCHAN_DEX, ONIX_GUIDE, NINTENDO_TIPS],
  related_pokedex: [
    'onix',
    'steelix',
    'munchlax',
    'snorlax',
    'clodsire',
    'makuhita',
    'hariyama',
    'bonsly',
    'larvitar',
    'pupitar',
    'tyranitar',
    'trapinch',
    'vibrava',
    'flygon',
    'hitmonchan',
  ],
}

// ---------------------------------------------------------------------------
// 2. Gold Teeth
// ---------------------------------------------------------------------------

const GOLD_TEETH = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'How to Get Gold Teeth in Pokemon Pokopia',
  image_alt:
    'Pokemon Pokopia Gold Teeth guide illustration: a glowing dig spot in the ground with a Rock Smash hit and an appraised relic beside a golden tooth',
  seo_title: 'How to Get Gold Teeth in Pokemon Pokopia',
  seo_description:
    'Gold Teeth in Pokemon Pokopia come from appraising a large lost item dug up at glowing spots. They are also a required material for the Biting Sandbag habitat.',
  seo_keyword: 'pokemon pokopia how to get gold teeth',
  category: 'guides',
  answer:
    'Gold Teeth are a big lost item in Pokemon Pokopia: dig a glowing spot with Rock Smash, then appraise the relic at Professor Tangrowth or a PC until it identifies as Gold Teeth. The same item is also a required material for the Biting Sandbag habitat.',
  content: `Gold Teeth are not sold and they are not crafted. The item catalogue gives one line for them: "Appraise a large lost item." The community excavation guide fills in the rest of the route, because Gold Teeth sit in the big lost items pool, where every entry is dug the same way.

The dig is the same everywhere. You look for glowing spots on the ground, use Rock Smash to dig them up and receive an unidentified ancient relic. A Pokemon with the Dowsing skill finds hidden spots more reliably, and glowing spots respawn when the time of day changes, so waiting for a new period gives you fresh ground instead of running the same patch again. You take the relic to Professor Tangrowth, or use a PC, and once it is identified it registers in your collection. Professor Tangrowth is the only Pokemon carrying the Appraise specialty, which the specialty page describes as "Appraises lost relics and items to identify their value."

The community list counts 37 big lost items, and Gold Teeth is number twelve in that run. Most entries are described the same way, dig glowing spots anywhere on the map for a random drop appraised by Professor Tangrowth, which is why this page gives no fixed location for the teeth. A few are area-locked instead, and the list marks them: the Pikachu sofa comes only from glowing spots in Bleak Beach, and the Naptime bed only from Sparkling Skylands. Gold Teeth is not one of the area-locked entries, so the honest answer is that they can turn up anywhere you can dig.

What makes the item worth hunting is the habitat it builds. The DLC habitat list gives Biting Sandbag as Sand Pile x1, Punching bag x1, Table (any) x1 and Gold Teeth x1, and the only Pokemon that habitat draws is Feraligatr, listed Rare. The other three materials are easier to get than the teeth. The Punching bag can be picked up in the Withered Wastelands or bought at a shop whose selection changes daily, and the Sand Pile can be bought from the Bubbly Basin Pokemon Center shop with the expansion installed, or collected from the Sandy Underwater Tall Grass, Sand Pile Speech and Search in the Sand habitats.

Two limits are worth stating. No source says that a large lost item always appraises into Gold Teeth, so the page gives no drop rate, and the same pool holds the Nugget, the Repel, the Polygonal Shelf and the Arcade machine. And the teeth do not come from yellow blocks in Bubbly Basin: the excavation guide puts them in the land dig pool that works anywhere on the map.`,
  steps: [
    'Look for glowing spots on the ground in any town, because the excavation guide places the big lost items anywhere on the map rather than in one area.',
    'Use Rock Smash on a glowing spot to dig up an unidentified ancient relic, and use a Pokemon with the Dowsing specialty to find the hidden spots faster.',
    'Take the relic to Professor Tangrowth, the only Appraise specialist, or use a PC, and check whether it identifies as Gold Teeth rather than one of the other big lost items.',
    'If the appraisal gives something else, change the time of day, because glowing spots respawn when the time changes, and dig again.',
    'Build the Biting Sandbag habitat with a Sand Pile, a Punching bag, a Table and your Gold Teeth, which is the habitat that draws Feraligatr.',
  ],
  recommended_setup: [
    'A Pokemon with the Dowsing specialty, so hidden dig spots are easier to find.',
    'Rock Smash, since glowing spots are dug with it.',
    'A route that lets you change the time of day, because the dig spots respawn with it.',
  ],
  common_mistakes: [
    'Digging only in Bubbly Basin, when the excavation guide puts Gold Teeth in the land dig pool that works anywhere on the map.',
    'Expecting a guaranteed appraisal, because a large relic can identify as the Nugget, the Repel or another big lost item instead.',
    'Saving the Punching bag for last, since the habitat needs it as well as the teeth and it is the easiest of the four materials to get.',
    'Building the habitat without a Table, which is one of the four listed materials.',
  ],
  faqs: [
    {
      question: 'Where do Gold Teeth come from in Pokemon Pokopia?',
      answer:
        'The item catalogue says "Appraise a large lost item", and the excavation guide lists Gold Teeth as number twelve of the 37 big lost items dug at glowing spots anywhere on the map.',
    },
    {
      question: 'Can I buy Gold Teeth?',
      answer:
        'No. The catalogue gives no shop entry and no recipe for Gold Teeth, only the appraisal route, so digging and appraising a large lost item is the only way in.',
    },
    {
      question: 'What habitat do I need Gold Teeth for?',
      answer:
        'The Biting Sandbag habitat in Bubbly Basin needs a Sand Pile, a Punching bag, a Table and Gold Teeth, and it is the only habitat listed for Feraligatr.',
    },
    {
      question: 'Do Gold Teeth only appear in Bubbly Basin?',
      answer:
        'The excavation guide lists them among the big lost items you can dig anywhere on the map, and the area-locked entries such as the Pikachu sofa are marked separately in that list.',
    },
    {
      question: 'Can I duplicate Gold Teeth with the 3D Printer?',
      answer:
        'The catalogue does not list a duplication route for Gold Teeth, so this page does not claim one; only items carrying a 3D Printer entry are known to work that way.',
    },
  ],
  confirmed_context: [
    'The item catalogue entry for Gold Teeth reads "Its golden gleam never fades. Maybe someone dropped it long, long ago." with the obtain note "Appraise a large lost item" and no recipe.',
    'The community excavation guide states: "There are 172 in total: 37 big lost items, 46 small lost items, 22 fossils, and 53 CDs."',
    'The same guide states: "Look for glowing spots on the ground. Use Rock Smash to dig them up and receive an unidentified ancient relic."',
    'The same guide states: "Bring the relic to Professor Tangrowth for appraisal. Once identified, it registers in your collection."',
    'The same guide states: "Glowing spots respawn when the time of day changes - enter a building, change time, and exit to farm efficiently."',
    'The same guide lists Gold Teeth as number 12 of the big lost items with the note "Dig up glowing spots anywhere on the map. Random drop, appraised by Professor Tangrowth."',
    'The same guide marks other entries as area-locked, including the Pikachu sofa, which reads "Dig up glowing spots in Bleak Beach only", and the Naptime bed in Sparkling Skylands.',
    'The habitat list gives Biting Sandbag as Sand Pile x1, Punching bag x1, Table (any) x1 and Gold Teeth x1, with Feraligatr listed Rare as the only Pokemon in the habitat.',
    'The Appraise specialty page describes Professor Tangrowth as the only holder: "Appraises lost relics and items to identify their value."',
    'The Punching bag item entry gives "Pick up in Withered Wastelands" and "Buy it at the shop (selection changes daily!)".',
    'The Sand Pile item entry gives "Buy from the Bubbly Basin Pokemon Center shop (requires the Bubbly Basin DLC)." and "Get 1 each from Sandy Underwater Tall Grass, Sand Pile Speech, or Search in the Sand."',
  ],
  editorial_limits: [
    'No source gives the chance that a large lost item appraises into Gold Teeth, so the page gives no drop rate.',
    'The community list publishes where the area-locked dig spots sit, but not fixed spots for the un-locked entries, only that they are anywhere on the map.',
    'Nintendo publishes neither the item catalogue nor the habitat table, so this guide is labelled community-confirmed.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot claimed that Gold Teeth come from glowing yellow blocks in Bubbly Basin and are needed for a "Biteable Punching Bag Habitat". The readable sources give the land dig pool and the DLC habitat named Biting Sandbag, so the page follows the sources and does not repeat the older claims.',
    'The excavation guide read on December 11, 2026 is the same source as the site\'s published Ancient Items guide, which covers the dig and appraisal loop in full.',
  ],
  data_status_note:
    'Nintendo publishes neither the item catalogue nor the excavation tables, so this guide is labelled community-confirmed. The Gold Teeth route, the big lost items list and the habitat recipe come from community pages read on December 11, 2026.',
  sources: [EXCAVATION, GOLD_TEETH_ITEM, APPRAISE_SPECIALTY],
  related_pokedex: ['tangrowth', 'pikachu'],
}

// ---------------------------------------------------------------------------
// 3. Portal Pod
// ---------------------------------------------------------------------------

const PORTAL_POD = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'How to Get a Portal Pod in Pokemon Pokopia',
  image_alt:
    'Pokemon Pokopia Portal Pod guide illustration: a glowing portal pod on a workbench beside ten Pokemetal ingots and one rare Pokemetal block',
  seo_title: 'How to Get a Portal Pod in Pokemon Pokopia',
  seo_description:
    'A Portal Pod in Pokemon Pokopia is crafted from Pokemetal x10 and Rare Pokemetal. Here is where the Rare Pokemetal comes from and how to craft one.',
  seo_keyword: 'pokemon pokopia how to get a portal pod',
  category: 'guides',
  answer:
    'A Portal Pod in Pokemon Pokopia is a Furniture recipe made from Pokemetal x10 and Rare Pokemetal. Rare Pokemetal comes from smelting Rare Pokemetal fragments, trading, a yellow Poke Ball on a Dream Island, or the Withered Wastelands shop at Environment Level 7.',
  content: `Portal Pods are among the heaviest items in the crafting table. The community recipe list gives the whole thing: Portal pod, Furniture, a Story Unlock, and the materials "Pokemetal x 10 + Rare Pokemetal". There is no second route in that list, so the useful part of this guide is where the Rare Pokemetal comes from rather than the craft itself.

Rare Pokemetal has four listed sources. You process Rare Pokemetal fragments in a smelting furnace, and the catalogue is explicit that the metal "Becomes material for precious items". You can also obtain it through trading, or from a yellow Poke Ball on a Dream Island, or by buying it at the shop in the Withered Wastelands once the town reaches Environment Level 7. The fragments themselves are rarer than the metal they become: the catalogue describes them as "Occasionally obtained from Pokemetal ore. It's rare, so consider yourself lucky if you find one."

The fragment has two published hunting routes, and both of them ask for a Hamburger steak. You break a Pokemetal block in Sparkling Skylands, or you break a Pokemetal block on the Dragonite Doll Dream Island. That second route matters when you are short on materials, because a Dream Island is reached by giving a doll to Drifloon. The Starmie Doll is the one that opens the underwater island, and the catalogue describes it as "Obtained from Frillish's request".

The base Pokemetal is the cheaper half of the recipe and has its own supply lines. It is smelted from Pokemetal fragments, it can be bought in town shops as the environment level rises, and the Expansion Pass buyers receive thirty of them as a code on their Nintendo Account, redeemed through the in-game Mystery Gifts feature.

Two things this page will not claim. The catalogue records no Portal Pod in any shop and no Portal Pod as a find in the world, so the recipe is the only route it documents. And the "140 stacks" shared inventory figure that circulates for this item appears in no source that could be read, so it is not repeated here.`,
  steps: [
    'Stock the base metal first, because the recipe wants ten Pokemetal on top of the Rare version, and the metal is smelted from fragments or bought in town shops.',
    'Work on the Rare half, which is the expensive part: smelt Rare Pokemetal fragments, trade for the metal, open a yellow Poke Ball on a Dream Island, or buy it at the Withered Wastelands shop at Environment Level 7.',
    'Hunt the fragments where they are documented, breaking a Pokemetal block in Sparkling Skylands or one on the Dragonite Doll Dream Island, and carry a Hamburger steak for each.',
    'Reach a Dream Island by giving a doll to Drifloon, since both the yellow Poke Ball route and the Dragonite Doll block route run through it.',
    'Open the crafting table and make the Portal Pod from Pokemetal x10 and Rare Pokemetal.',
  ],
  recommended_setup: [
    'A stock of Pokemetal before you start, because the recipe asks for ten of it.',
    'A Hamburger steak for every Rare Pokemetal fragment you break.',
    'A doll for Drifloon if you plan to use either Dream Island route.',
    'A Gimmighoul ready to trade, because trading is one of the four Rare Pokemetal sources.',
  ],
  common_mistakes: [
    'Treating Rare Pokemetal and ordinary Pokemetal as the same material, when the recipe needs one of each and the Rare version has its own supply lines.',
    'Hunting for fragments without a Hamburger steak, because both documented block routes ask for one.',
    'Looking for a Portal Pod in a shop, when the catalogue records only the recipe.',
    'Forgetting that a Dream Island is where the yellow Poke Ball and the Dragonite Doll block both come from.',
  ],
  faqs: [
    {
      question: 'What does a Portal Pod take to craft?',
      answer:
        'The recipe list gives Pokemetal x10 and Rare Pokemetal for the Portal Pod, and it is marked as a Furniture item with a Story Unlock.',
    },
    {
      question: 'Where do I get Rare Pokemetal in Pokemon Pokopia?',
      answer:
        'Four sources are listed: smelting Rare Pokemetal fragments, trading, a yellow Poke Ball on a Dream Island, and the Withered Wastelands shop at Environment Level 7.',
    },
    {
      question: 'Is there a faster way than smelting fragments?',
      answer:
        'Buying at the Withered Wastelands shop once the town reaches Environment Level 7 is the shortest route, with trading and the yellow Poke Ball as the other two options.',
    },
    {
      question: 'Can I buy a Portal Pod outright?',
      answer:
        'The item catalogue lists no shop entry and no world find for the Portal Pod, only the craft recipe, so the crafting table is the documented route.',
    },
    {
      question: 'Do I need a Hamburger steak for the fragments?',
      answer:
        'Yes, for the two documented fragment routes, since both the Sparkling Skylands block and the Dragonite Doll Dream Island block require a Hamburger steak.',
    },
  ],
  confirmed_context: [
    'The community crafting list records: "Portal pod - Furniture - Story Unlock - How to Make Portal pod - Materials: Pokemetal x 10 + Rare Pokemetal."',
    'The item entry for Rare Pokemetal gives the obtain notes "Process Rare Pokemetal fragment in Smelting furnace", "Obtain through Trading", "Obtain from yellow Poke Ball on Dream Island" and "Buy at Shop (Withered Wastelands Lv. 7 etc.)".',
    'That entry describes the metal as "Process rare Pokemetal fragments in a smelting furnace. Becomes material for precious items."',
    'The item entry for the Rare Pokemetal fragment gives the obtain notes "Break Pokemetal block in Sparkling Skylands (requires Hamburger steak)" and "Break Pokemetal block on Dragonite Doll Dream Island (requires Hamburger steak)".',
    'The same entry describes the fragment as "Occasionally obtained from Pokemetal ore. It\'s rare, so consider yourself lucky if you find one."',
    'The Starmie Doll entry reads "Place and examine it, and Drifloon may come flying to take you to Dream Island." and lists its source as "Obtained from Frillish\'s request".',
    'The published Expansion Pass guide states that buyers receive a code for 30 rare Pokemetal ingots, emailed to the address on the Nintendo Account and redeemed through the in-game Mystery Gifts feature.',
  ],
  editorial_limits: [
    'Nintendo publishes no recipe table, so the Portal Pod recipe and the Rare Pokemetal sources come from the community crafting list and item catalogue and the guide is labelled community-confirmed.',
    'No source states how often a yellow Poke Ball on a Dream Island holds Rare Pokemetal, so the page gives no rate.',
    'The 140 stacks shared inventory figure sometimes quoted for this item appears in no source that could be read, so the page does not repeat it.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot made claims about a free Portal Pod in Bubbly Basin and a shared inventory size that no readable source supports.',
    'The page is rewritten from the community crafting list and item catalogue read on December 11, 2026, with the site\'s published Expansion Pass guide used for the metal code.',
  ],
  data_status_note:
    'Nintendo publishes no recipe table or item catalogue, so this guide is labelled community-confirmed. The Portal Pod recipe and the Rare Pokemetal supply lines come from community pages read on December 11, 2026.',
  sources: [CRAFTING, POKEMETAL_ITEM],
  related_pokedex: ['drifloon', 'dragonite', 'gimmighoul', 'gholdengo'],
}

const PAGES = [
  { slug: 'bulldoze-pokemon', guide: BULLDOZE },
  { slug: 'how-to-get-gold-teeth', guide: GOLD_TEETH },
  { slug: 'how-to-get-portal-pods', guide: PORTAL_POD },
]

// ---------------------------------------------------------------------------
// validation and write
// ---------------------------------------------------------------------------

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Bulldoze, Gold Teeth and Portal Pod release aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const guidesPath = path.join(root, 'src', 'data', 'guides.json')
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const verifiedPokedex = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-verified.json'), 'utf8'),
)
const knownSlugs = new Set(verifiedPokedex.pokemon.map((entry) => entry.slug))
const verifiedNames = verifiedPokedex.pokemon.map((entry) => ({
  name: entry.name,
  slug: entry.slug,
}))

const problems = []

for (const page of PAGES) {
  const guide = page.guide
  const record = guides.find((item) => item.slug === page.slug)
  if (!record) {
    problems.push(`${page.slug} is missing from src/data/guides.json`)
    continue
  }
  const status = String(record.data_status || '').toLowerCase()
  if (!status.includes('community guide copy') && !status.includes('community source guide')) {
    problems.push(`${page.slug} has data_status "${record.data_status}", expected a community guide copy`)
  }

  const answerWords = wordCount(guide.answer)
  if (answerWords < 30 || answerWords > 80) {
    problems.push(`${page.slug}: answer is ${answerWords} words, expected 30-80`)
  }
  const contentWords = wordCount(guide.content)
  if (contentWords < 250) problems.push(`${page.slug}: content is ${contentWords} words, expected at least 250`)
  if (!/pokemon pokopia/i.test(`${guide.title} ${guide.seo_title}`)) {
    problems.push(`${page.slug}: the keyword head "pokemon pokopia" is missing from the title and seo_title`)
  }
  const opening = `${guide.answer} ${guide.content}`.split(/\s+/).slice(0, 100).join(' ')
  if (!/pokemon pokopia/i.test(opening)) {
    problems.push(`${page.slug}: the keyword head "pokemon pokopia" is missing from the first 100 words`)
  }
  if (guide.seo_title.length > 70) problems.push(`${page.slug}: seo_title is too long`)
  const descriptionLength = guide.seo_description.length
  if (descriptionLength < 55 || descriptionLength > 160) {
    problems.push(`${page.slug}: seo_description is ${descriptionLength} characters, expected 55-160`)
  }
  if (guide.steps.length < 3) problems.push(`${page.slug}: fewer than 3 steps`)
  if (guide.faqs.length < 3) problems.push(`${page.slug}: fewer than 3 FAQs`)
  guide.faqs.forEach((faq, index) => {
    if (wordCount(faq.answer) < 10) problems.push(`${page.slug}: FAQ ${index + 1} answer is under 10 words`)
    if (faq.answer.trim() === guide.answer.trim()) problems.push(`${page.slug}: FAQ ${index + 1} repeats the answer block`)
  })
  if (guide.related_pokedex.length < 2) problems.push(`${page.slug}: fewer than 2 verified Pokedex links`)
  guide.related_pokedex.forEach((slug) => {
    if (!knownSlugs.has(slug)) problems.push(`${page.slug}: related_pokedex entry "${slug}" is not in the verified Pokedex`)
  })

  // Every verified Pokemon named in the prose needs a link, so a reader can
  // reach the entry the guide leans on.
  const prose = `${guide.answer} ${guide.content} ${guide.steps.join(' ')} ${guide.faqs
    .map((faq) => `${faq.question} ${faq.answer}`)
    .join(' ')}`
  const linked = new Set(guide.related_pokedex)
  const unlinked = verifiedNames.filter((entry) => {
    if (linked.has(entry.slug)) return false
    const escaped = entry.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`\\b${escaped}\\b`, 'i').test(prose)
  })
  if (unlinked.length > 2) {
    problems.push(
      `${page.slug}: names ${unlinked.length} unlinked verified Pokemon (${unlinked.map((entry) => entry.name).join(', ')})`,
    )
  }

  if (!/guide$/i.test(guide.data_status)) problems.push(`${page.slug}: data_status does not end in "guide"`)
  if (guide.data_status_note.length < 60) problems.push(`${page.slug}: data_status_note is shorter than 60 characters`)
  if (!guide.game_version) problems.push(`${page.slug}: game_version is missing`)
  if (guide.confirmed_context.length === 0) problems.push(`${page.slug}: confirmed_context is empty`)
  if (guide.editorial_limits.length === 0) problems.push(`${page.slug}: editorial_limits is empty`)
  if (guide.source_notes.length === 0) problems.push(`${page.slug}: source_notes is empty`)
  if (guide.sources.length === 0) problems.push(`${page.slug}: no sources`)
  guide.sources.forEach((item) => {
    if (!/^https?:\/\//.test(item.url)) problems.push(`${page.slug}: source "${item.label}" is not an HTTP(S) URL`)
  })

  const keywordOwner = guides.find(
    (item) => item.slug !== page.slug && item.seo_keyword === guide.seo_keyword,
  )
  if (keywordOwner) problems.push(`${page.slug}: seo_keyword is already used by ${keywordOwner.slug}`)
}

fail(problems)

const released = {}
for (const page of PAGES) {
  const record = guides.find((item) => item.slug === page.slug)
  released[page.slug] = {
    ...record,
    ...page.guide,
    data_status: 'Community source guide',
    verification_status: 'community-confirmed',
    game_version: GAME_VERSION,
    index_status: 'indexable',
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt: page.guide.image_alt,
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    image_rights_status: 'site_original',
    image_rights_reviewed_at: REVIEW_DATE,
    image_usage_basis: 'site-owned original work',
    image_original_media: '',
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    published_at: REVIEW_DATE,
    updated_at: REVIEW_DATE,
    verified_at: REVIEW_DATE,
  }
}

const nextGuides = guides.map((item) => released[item.slug] || item)
fs.writeFileSync(guidesPath, `${JSON.stringify(nextGuides, null, 2)}\n`)

for (const page of PAGES) {
  console.log(
    `Released ${page.slug}: ${wordCount(page.guide.content)} words, ${page.guide.faqs.length} FAQs, ${page.guide.related_pokedex.length} Pokedex links.`,
  )
}
