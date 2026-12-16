/**
 * Release script for the December 16, 2026 legendary befriending round.
 *
 * The site already had one umbrella page for the legendaries. That page answers
 * the overview question, but the long-tail questions are per Pokemon, and the
 * community archive documents each one separately, with material lists, story
 * gates and floor-by-floor costs that the umbrella page does not carry.
 *
 * This script adds ten guides, one per legendary Pokemon:
 *
 *   Mew        the 27 Mysterious Slates and the wall puzzle
 *   Mewtwo     the Skyland Building restoration and the Dragonite Dream Island
 *   Articuno   the Freezing Chambers / Twin Ice House habitat
 *   Zapdos     the Abandoned Power Plant / Power Plant habitat
 *   Moltres    the Altar of Flame / Flare Altar habitat
 *   Raikou     the Ocean Dream Island den behind the steel blocks
 *   Entei      the Volcanic Dream Island den behind the lava blocks
 *   Suicune    the Wasteland Dream Island den behind the ice blocks
 *   Ho-Oh      the Clear Bell, the Rainbow Feathers and the three beasts
 *   Lugia      the Tidal Bell, the Silver Feathers and the three birds
 *
 * Two of the community sources name the three bird habitats differently and
 * list the Crystal and Magma materials under different names. Both sets are
 * published on the page rather than one being picked.
 *
 * The script is idempotent: running it twice does not duplicate anything.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const dataDir = path.join(root, 'src', 'data')

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
}

function writeJson(file, data) {
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)
}

const reviewedAt = '2026-12-16'

// ------------------------------------------------------------------- sources

const sourceMewAndMewtwo = {
  label: 'Pokopia Wiki: How to Befriend Mew and Mewtwo',
  url: 'https://pokopiawiki.com/guides/how-to-befriend-mew-and-mewtwo',
  type: 'community',
}

const sourceBirds = {
  label: 'Pokopia Wiki: How to Befriend the Kanto Legendary Birds',
  url: 'https://pokopiawiki.com/guides/how-to-befriend-the-kanto-legendary-birds',
  type: 'community',
}

const sourceBells = {
  label: 'Pokopia Wiki: How to Befriend Ho-Oh and Lugia',
  url: 'https://pokopiawiki.com/guides/how-to-befriend-with-ho-oh-and-lugia',
  type: 'community',
}

const sourceBeasts = {
  label: 'Pokopia Wiki: How to Befriend Raikou, Entei and Suicune',
  url: 'https://pokopiawiki.com/guides/how-to-befriend-with-raikou-entei-and-suicune',
  type: 'community',
}

const sourceAllPokemon = {
  label: 'Pokopia Guide: How to Find and Get Every Pokemon',
  url: 'https://pokopiaguide.com/guides/how-to-get-all-pokemon',
  type: 'community',
}

const sourceDreamIsland = {
  label: 'Pokopia Guide: Dream Island Guide - All Dolls, Suicune, Entei and Other Legendaries',
  url: 'https://pokopiaguide.com/guides/dream-island-guide',
  type: 'community',
}

const sourcePaletteTown = {
  label: 'Pokopia Guide: Palette Town - Eevee and Legendaries',
  url: 'https://pokopiaguide.com/guides/palette-town-guide',
  type: 'community',
}

const sourceSlates = {
  label: 'Pokopia Guide: How to Get All 27 Mysterious Slates',
  url: 'https://pokopiaguide.com/guides/mysterious-slate-guide',
  type: 'community',
}

const sourceUpdateHistory = {
  label: 'Nintendo Support: Pokemon Pokopia update history',
  url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
  type: 'official',
}

// ---------------------------------------------------------------- guide shape

function makeGuide(spec) {
  return {
    id: spec.id,
    title: spec.title,
    slug: spec.slug,
    category: 'guides',
    seo_keyword: spec.seo_keyword,
    content: spec.content,
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt: spec.image_alt,
    answer: spec.answer,
    steps: spec.steps,
    recommended_setup: spec.recommended_setup,
    common_mistakes: spec.common_mistakes,
    faqs: spec.faqs,
    published_at: reviewedAt,
    updated_at: reviewedAt,
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    data_status: 'Community source guide',
    data_status_note: spec.data_status_note,
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    image_original_media: '',
    index_status: 'indexable',
    image_rights_status: 'site_original',
    image_usage_basis: 'site-owned original work',
    image_rights_reviewed_at: reviewedAt,
    sources: spec.sources,
    seo_title: spec.seo_title,
    seo_description: spec.seo_description,
    confirmed_context: spec.confirmed_context,
    editorial_limits: spec.editorial_limits,
    source_notes: spec.source_notes,
    verification_status: 'community-confirmed',
    game_version: spec.game_version,
    related_pokedex: spec.related_pokedex,
    related_habitat_slugs: [],
    verified_at: reviewedAt,
  }
}

const guides = []

// ---------------------------------------------------------------------- Mew

guides.push(
  makeGuide({
    id: 'guid319',
    title: 'How to Befriend Mew in Pokemon Pokopia',
    slug: 'how-to-befriend-mew-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to get mew',
    seo_title: 'How to Befriend Mew in Pokemon Pokopia',
    seo_description:
      'Mew in Pokemon Pokopia is unlocked by the Mysterious Slate chain: 27 slates from the Withered Wasteland, placed on the wall painting behind the Pokemon Center.',
    image_alt:
      'Mew guide illustration: 27 Mysterious Slates lined up beside a wall painting behind a Pokemon Center',
    answer:
      'Mew in Pokemon Pokopia needs the 27 Mysterious Slates from the Withered Wasteland, placed in the right slots on the wall painting behind the Pokemon Center.',
    content:
      "Mew is entry 300 in the Pokedex, the last Pokemon in the game's roster, and it is not a habitat spawn. The route the sources document is the Mysterious Slate chain. You collect a set of 27 different slates, one marked with a question mark and the rest lettered A to Z, dig up in the Withered Wasteland, and then place them on the wall painting underground behind the Pokemon Center. Collecting is only half of it. The placement is the step that finishes the chain, and a full set is what the puzzle asks for, not 27 pieces including duplicates.\n\nThe farming is a Dowsing Machine job. The item data lists Mysterious Slate as found by locating glowing ground with the Dowsing Machine and digging it up, and the slate guide says the object is the glowing ground itself rather than a fixed node. Because a duplicate does not fill a missing letter, a run is about which letters are still missing rather than how many pieces you are carrying. The published loop is to activate the Dowsing Machine, sweep the whole Withered Wasteland, dig every glowing spot you find, and keep the duplicates while tracking the gap. A Pokemon with the Search specialty finds glowing ground faster, and changing the Switch 2 clock can cycle a spot into view.\n\nFood makes the farming faster. Sweet flavor is the buff that helps with Mysterious Slate farming, and the strongest published recommendation is Fluffy Bread, so feeding Mosslax before a long Withered Wasteland run is the highest-value preparation step. A second source names a different sweet item for the same purpose, Pecha Berry, so the two are published here rather than one being chosen.\n\nThe puzzle itself is a placement problem. You take the completed set to the wall painting underground behind the Pokemon Center, place the slates on the wall, and match the pattern on the back of each slate to its correct position. If Mew does not appear afterwards, the usual explanation is not missing progress in the farm. It is the arrangement on the wall.\n\nThere is a second route in the archive, and it is the thinner one. The Dream Island system is where Mewtwo appears, and the source that covers both Pokemon says Mew's location on Dream Islands is random and that encounters are not guaranteed on every visit. That same section states that its Mew details follow the Mewtwo structure by analogy rather than documenting a Mew-specific encounter, so the slate chain is the route with a documented procedure behind it.",
    steps: [
      'Reach the Withered Wasteland and get the Dowsing Machine, because the slates are dug up from glowing ground rather than collected as fixed nodes.',
      'Feed Mosslax a sweet food first, because sweet flavor is the published buff that speeds up ancient-item and slate farming.',
      'Use a Pokemon with the Search specialty, activate the Dowsing Machine and dig every glowing spot in the Withered Wasteland.',
      'Track which letters you are still missing rather than the total count, because duplicates do not fill a missing slot.',
      'Keep going until the set is complete: Mysterious Slate (?!) plus Mysterious Slate (A) through Mysterious Slate (Z), 27 in total.',
      'Go to the wall painting underground behind the Pokemon Center, place the slates on the wall and match the back pattern of each slate to its slot.',
      'If Mew does not appear, re-check the placement on the wall before going back to the Withered Wasteland to farm more.',
    ],
    recommended_setup: [
      'The Dowsing Machine, because without it the slate hunt is blind searching rather than a route.',
      'A Pokemon with the Search specialty, because it finds glowing ground faster.',
      'Sweet food for Mosslax, because the published sweet buff is what makes a long farming session efficient.',
      'A note of which letters are still missing, since the set is what matters and duplicates count for nothing.',
    ],
    common_mistakes: [
      'Stopping at 27 pieces that include duplicates, because the puzzle needs the full alphabet plus the question mark slate.',
      'Treating the collection as finished before the wall placement, because the placement is the step that actually unlocks Mew.',
      'Reading a Mew guide that quotes the Dream Island route as fact, when the source states that it follows the Mewtwo structure by analogy.',
      'Farming without the sweet food buff, which is the published preparation step for a long slate run.',
    ],
    faqs: [
      {
        question: 'How do I get Mew in Pokemon Pokopia?',
        answer: 'Collect all 27 Mysterious Slates in the Withered Wasteland, one marked with a question mark and the rest lettered A to Z, then place them on the wall painting underground behind the Pokemon Center and match the back pattern of each slate to its slot.',
      },
      {
        question: 'Where do Mysterious Slates come from?',
        answer: 'You find them by using the Dowsing Machine on glowing ground in the Withered Wasteland and digging it up. The item data lists the Mysterious Slate as obtained by locating glowing ground and digging.',
      },
      {
        question: 'Do I need 27 different slates or just 27 pieces?',
        answer: 'A full set of 27 different slates. The set is Mysterious Slate (?!) plus Mysterious Slate (A) through Mysterious Slate (Z), so a duplicate piece does not take the place of a letter you are missing.',
      },
      {
        question: 'What food helps with Mysterious Slate farming?',
        answer: 'Sweet flavor helps, and the slate guide names Fluffy Bread as the strongest sweet buff to feed Mosslax before a session. A second source names Pecha Berry for the same purpose.',
      },
      {
        question: 'Why did Mew not appear after I placed the slates?',
        answer: 'The usual cause is the placement rather than the farming. Each slate has a pattern on its back that has to match the correct slot on the wall painting, and a wall that does not complete correctly leaves Mew where he was.',
      },
    ],
    data_status_note:
      'Nintendo publishes no legendary route, so this guide is labelled community-confirmed. The slate chain, the Dowsing Machine method and the wall puzzle come from a community guide read on December 16, 2026, and the Dream Island comparison comes from a second community guide read the same day.',
    sources: [sourceSlates, sourceMewAndMewtwo, sourceAllPokemon, sourceDreamIsland],
    game_version:
      'Pokemon Pokopia, community guides updated October 18, 2026 and March 23, 2026, both read December 16, 2026',
    related_pokedex: ['mew', 'snorlax', 'gholdengo'],
    confirmed_context: [
      'The community slate guide states that the objective is a set of 27 different Mysterious Slates rather than 27 pieces including duplicates, and that collecting alone does not finish the chain.',
      'The same guide states that the full set is Mysterious Slate (?!) plus Mysterious Slate (A) through Mysterious Slate (Z), all found in the Withered Wasteland with the Dowsing Machine.',
      'The item data on that guide lists Mysterious Slate as found by locating glowing ground with the Dowsing Machine and digging it up.',
      'The same guide states that you place the slates on the wall painting underground behind the Pokemon Center and match the back patterns to the correct slots, and that an incomplete wall is usually a placement problem rather than a farming one.',
      'The guide also states that sweet food improves ancient-item farming and names Fluffy Bread as the strongest sweet buff for Mosslax before a long session.',
      'The all-Pokemon guide lists Mew as entry 300 and describes it as a quest to collect all 27 Mysterious Slates in the Withered Wasteland and place them on the wall painting behind the Pokemon Center.',
      'The all-Pokemon guide names Pecha Berry as the sweet food to feed Moss Snorlax to increase the slate drop rate.',
      'The Mew and Mewtwo guide states that Mew is entry 300, that its location on Dream Islands is random and that encounters are not guaranteed on every visit, and that its Mew details follow the Mewtwo structure.',
    ],
    editorial_limits: [
      'Nintendo publishes no legendary route, so the entire chain is community-sourced and the page is labelled community-confirmed.',
      'The Mew section of the source guide describes the Mewtwo route by analogy and does not document a Mew-specific encounter, so this page presents the slate chain as the documented route and the Dream Island route as the thinner one.',
      'Two community sources name different sweet foods for slate farming, and both are published here.',
      'No source publishes a drop rate for glowing ground, a pity counter, or a guaranteed number of digs for a missing letter.',
    ],
    source_notes: [
      'The community slate guide and the Mew and Mewtwo guide were read on December 16, 2026, and the all-Pokemon guide was read from the scraped corpus the same day.',
      'All three are rewritten here in Pokopia Portal words, and the by-analogy caveat in the source is reported rather than dropped.',
    ],
  }),
)

// ------------------------------------------------------------------- Mewtwo

guides.push(
  makeGuide({
    id: 'guid320',
    title: 'How to Befriend Mewtwo in Pokemon Pokopia',
    slug: 'how-to-befriend-mewtwo-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to get mewtwo',
    seo_title: 'How to Befriend Mewtwo in Pokemon Pokopia',
    seo_description:
      'Mewtwo in Pokemon Pokopia needs the Skyland Building restored in the Sparkling Skylands, then a Dragonite Dream Island to invite it into a village of your own.',
    image_alt:
      'Mewtwo guide illustration: a multi-floor building under restoration with a Dragonite Dream Island in the background',
    answer:
      'Mewtwo in Pokemon Pokopia needs the Skyland Building restored in the Sparkling Skylands, then a Dragonite Dream Island to invite it into a village of your own.',
    content:
      "Befriending Mewtwo is two stages, and the first one is a trap for people who stop early. The first encounter happens in the story and registers Mewtwo in the Pokedex, but it does not move Mewtwo into any of your villages. The village move needs the Dream Island step, and the community guide is explicit about the difference.\n\nThe story stage runs through the Sparkling Skylands, the final area of the game. Your first objective there is to build the Waterside Dinghy habitat and meet Dragonite. From there you go to the island with the tall metal tower to begin Tinkatuff's storyline, work through Tinkatuff's quests until the game asks you to restore the Skyland Building, and complete that restoration. Reaching the top floor is the first Mewtwo encounter, and it adds the Pokedex entry.\n\nThe restoration is the part that takes planning, because it is split across floors and each floor needs its own materials and one full in-game day. The second floor takes 25 Concrete, 10 Glass, 5 Pokemetal and 10 Iron Ingot. The third takes 25 Concrete, 10 Glass, 10 Glowing Stone and 15 Copper Ingot. The fourth takes 40 Concrete, 15 Glass, 10 Paper, 10 Brick and 20 Lumber. The guide notes that you can skip the one-day wait between floors with the Nintendo Switch 2 system settings, which is a legitimate method players use to speed up building projects, and it is worth remembering that the same clock governs the daily loop in the game.\n\nThe Dream Island stage is short but not guaranteed. You show a Dragonite Doll, or a Ditto Doll, to Drifloon, and Mewtwo's exact location on the island is randomized. It usually appears behind enclosed walls built from various materials, so you break through the walls, speak to Mewtwo, and invite it back to your village before returning to Drifloon. A second source adds the harder detail: each Dream Island except Rock Peak has a chance to spawn a legendary in the underground caves, the spawn is random with low probability, and Raikou and Mewtwo may require prior story encounters, so if Mewtwo does not appear you should progress further in the main story first.\n\nThe good news at the end is that Mewtwo has no habitat requirement. Once you have befriended it, it settles comfortably in standard Tall Grass or any available home slot, and it keeps following you to new areas after the invitation. That makes Mewtwo one of the easier legendaries to place once you reach it. The hard part is getting to the encounter at all.",
    steps: [
      'Reach the Sparkling Skylands and build the Waterside Dinghy habitat first, because meeting Dragonite is one of the first objectives on arrival.',
      'Go to the island with the tall metal tower and start Tinkatuff\'s storyline.',
      'Work through Tinkatuff\'s quests until the game asks you to restore the Skyland Building.',
      'Gather the floor materials: 2F needs 25 Concrete, 10 Glass, 5 Pokemetal and 10 Iron Ingot, 3F needs 25 Concrete, 10 Glass, 10 Glowing Stone and 15 Copper Ingot, and 4F needs 40 Concrete, 15 Glass, 10 Paper, 10 Brick and 20 Lumber.',
      'Restore one floor per in-game day, using the console clock to move time forward if you want to skip the wait between floors.',
      'Reach the top floor for the first Mewtwo encounter, which registers the Pokedex entry but does not bring Mewtwo to your village.',
      'Show the Dragonite Doll, or the Ditto Doll, to Drifloon, break through the enclosed walls on the Dream Island and invite Mewtwo home.',
      'House Mewtwo in Tall Grass, because it has no habitat requirement and it follows you to new areas afterwards.',
    ],
    recommended_setup: [
      'The Dream Island route unlocked through Drifloon, which is the only way to move Mewtwo into your village.',
      'A Dragonite Doll, which is a map pickup in the Sparkling Skylands, or a Ditto Doll from any area.',
      'The fourth-floor material list gathered in advance, because it is the heaviest of the three floors.',
      'A saved game before any console clock change, since the same clock drives the daily loop.',
    ],
    common_mistakes: [
      'Stopping after the story encounter, because meeting Mewtwo in the Skyland Building only registers the Pokedex entry.',
      'Expecting Mewtwo to move in on its own after the top floor, which the source says it does not do.',
      'Looking for Mewtwo in the open on the Dream Island, because its location is randomized and it usually sits behind enclosed walls.',
      'Accepting a single failed Dream Island trip, because the spawn is random with low probability and a prior story encounter may be required.',
    ],
    faqs: [
      {
        question: 'How do I get Mewtwo in Pokemon Pokopia?',
        answer: 'Complete the Sparkling Skylands story, restore the Skyland Building to reach the top floor for the first encounter, then show the Dragonite Doll to Drifloon and invite Mewtwo out of the enclosed walls on the Dream Island.',
      },
      {
        question: 'Why did Mewtwo not move into my village after the story?',
        answer: 'The story encounter only adds the Pokedex entry. The community guide is explicit that Mewtwo will not settle in a village automatically, and that the Dream Island step is what brings it home.',
      },
      {
        question: 'What materials does the Skyland Building need?',
        answer: 'Floor two needs 25 Concrete, 10 Glass, 5 Pokemetal and 10 Iron Ingot; floor three needs 25 Concrete, 10 Glass, 10 Glowing Stone and 15 Copper Ingot; floor four needs 40 Concrete, 15 Glass, 10 Paper, 10 Brick and 20 Lumber.',
      },
      {
        question: 'Can Mewtwo live in a normal habitat?',
        answer: 'Yes. Mewtwo has no dedicated habitat requirement, so it settles in standard Tall Grass or any free home slot, and it keeps following you to new areas once you accept the invitation.',
      },
      {
        question: 'Mewtwo did not appear on the Dream Island, what now?',
        answer: 'Spawns are random with low probability, and Raikou and Mewtwo may need a prior story encounter, so progress further in the main story and try again on another day. The island resets at 5:00 AM.',
      },
    ],
    data_status_note:
      'Nintendo publishes no legendary route, so this guide is labelled community-confirmed. The Skyland Building floors, the Dragonite Doll step and the placement rule come from a community guide read on December 16, 2026, and the Dream Island spawn rules come from a second community guide read the same day.',
    sources: [sourceMewAndMewtwo, sourceAllPokemon, sourceDreamIsland, sourceUpdateHistory],
    game_version:
      'Pokemon Pokopia, community guides updated March 23, 2026 and December 12, 2026, read December 16, 2026',
    related_pokedex: ['mewtwo', 'dragonite', 'drifloon', 'ditto', 'tinkatuff', 'raikou', 'mew'],
    confirmed_context: [
      'The community guide states that you must reach the Sparkling Skylands, the final area, and build the Waterside Dinghy habitat to meet Dragonite, which is one of the first objectives on arrival.',
      'It states that you then go to the island with the tall metal tower to begin Tinkatuff\'s storyline and work through Tinkatuff\'s quests until the game asks you to restore the Skyland Building.',
      'The Skyland Building is split across floors, each floor requiring separate materials and one full in-game day, with the second floor at 25 Concrete, 10 Glass, 5 Pokemetal and 10 Iron Ingot, the third at 25 Concrete, 10 Glass, 10 Glowing Stone and 15 Copper Ingot, and the fourth at 40 Concrete, 15 Glass, 10 Paper, 10 Brick and 20 Lumber.',
      'The same guide states that meeting Mewtwo at the top of the Skyland Building adds it to the Pokedex but does not move it into any of your villages automatically.',
      'It states that Mewtwo is found on a Dream Island using the Dragonite Doll or the Ditto Doll, that its exact location is randomized and that it almost always appears behind enclosed walls built from various materials.',
      'It states that Mewtwo has no dedicated habitat requirement, settles in standard Tall Grass or any available home slot, and continues following the player to new areas after the invitation.',
      'The Dream Island guide states that each Dream Island except Rock Peak has a chance to spawn a legendary in the underground caves, that the spawn is random with low probability, and that Raikou and Mewtwo may require prior story encounters.',
      'The official update history records Dream Island travel problems in versions 1.0.3, 1.1.0, 2.0.0 and 3.0.0, including arriving at Palette Town instead of the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no legendary route, so the whole procedure is community-sourced and the page is labelled community-confirmed.',
      'The console clock trick for skipping the one-day floor wait is the community guide advice, and it changes the same clock that drives the daily loop.',
      'No source publishes a spawn rate or a pity counter for the Dream Island legendary, and none publishes how many days it usually takes.',
      'The all-Pokemon guide adds that only one doll type can be used per day on the Dream Islands, while the Dream Island guide says you may revisit the same island several times in one day; both are published here.',
    ],
    source_notes: [
      'The community Mew and Mewtwo guide, the all-Pokemon guide and the Dream Island guide were read on December 16, 2026, and the official update history was checked the same day for the Dream Island travel notes.',
      'All three community pages are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------- the three birds

const birdGuides = [
  {
    id: 'guid321',
    slug: 'how-to-befriend-articuno-in-pokemon-pokopia',
    name: 'Articuno',
    seo_keyword: 'pokemon pokopia how to get articuno',
    kit: 'the Freezing Chambers',
    altKit: 'Twin Ice House',
    materials: [
      'Stone x50',
      'Ice x50',
      'Crystal Fragment x10',
      'Pokemetal x10',
    ],
    altMaterials: ['Stone x50', 'Ice x50', 'Crystal Shard x10', 'Pokemetal x10'],
    roles: 'a Build specialty, a Water specialty, a Search specialty and a Crush specialty',
    extra:
      'Crystal Fragments are the resource worth gathering first, because the guide calls them the trickiest of the four to collect in bulk. Ice is the one to plan the route around, since it only appears in cold areas of the world map.',
    crewNote:
      'The crew role that is unique to this build is the Water specialty, so check which of your Pokemon carries it before you start gathering.',
    source: sourceBirds,
    number: 294,
    pokedex: ['articuno', 'pikachu', 'eevee', 'arcanine', 'dragonite'],
  },
  {
    id: 'guid322',
    slug: 'how-to-befriend-zapdos-in-pokemon-pokopia',
    name: 'Zapdos',
    seo_keyword: 'pokemon pokopia how to get zapdos',
    kit: 'the Abandoned Power Plant',
    altKit: 'Power Plant',
    materials: [
      'Copper Ingot x50',
      'Iron Ingot x50',
      'Sea Glass Fragments x50',
      'Brick x50',
      'Pokemetal x10',
    ],
    altMaterials: [
      'Copper Ingot x50',
      'Iron Ingot x50',
      'Sea Glass Shard x50',
      'Brick x50',
      'Pokemetal x10',
    ],
    roles: 'a Build specialty, a Fly specialty, a Generate specialty and a Crush specialty',
    extra:
      'This is the longest material list of the three birds. Sea Glass Fragments and Bricks are the two that slow it down, and Brick in particular is a crafting product rather than a raw drop.',
    crewNote:
      'The Generate specialty crew role is unique to this build, so identify which Pokemon in your roster carries that specialty before you start gathering materials.',
    source: sourceBirds,
    number: 295,
    pokedex: ['zapdos', 'articuno', 'moltres', 'dragonite'],
  },
  {
    id: 'guid323',
    slug: 'how-to-befriend-moltres-in-pokemon-pokopia',
    name: 'Moltres',
    seo_keyword: 'pokemon pokopia how to get moltres',
    kit: 'the Altar of Flame',
    altKit: 'Flare Altar',
    materials: ['Copper Ingot x50', 'Gold Ingot x50', 'Lava Rock x50', 'Pokemetal x10'],
    altMaterials: [
      'Copper Ingot x50',
      'Gold Ingot x50',
      'Magma Rock x50',
      'Pokemetal x10',
    ],
    roles: 'a Build specialty, a Fly specialty, a Burn specialty and a Crush specialty',
    extra:
      'Gold Ingots and Lava Rock both point to volcanic or high-temperature resource areas, so plan the gathering runs around those parts of the map rather than spreading them across the whole world.',
    crewNote:
      'The Burn specialty role is the key crew requirement here, and it is the one worth checking first.',
    source: sourceBirds,
    number: 296,
    pokedex: ['moltres', 'articuno', 'zapdos', 'dragonite'],
  },
]

for (const bird of birdGuides) {
  guides.push(
    makeGuide({
      id: bird.id,
      title: `How to Befriend ${bird.name} in Pokemon Pokopia`,
      slug: bird.slug,
      seo_keyword: bird.seo_keyword,
      seo_title: `How to Befriend ${bird.name} in Pokemon Pokopia`,
      seo_description: `Befriend ${bird.name} in Pokemon Pokopia by building ${bird.kit} in Palette Town. The full material list and crew roles are here.`,
      image_alt: `${bird.name} guide illustration: a large habitat under construction on a cleared patch of town`,
      answer: `Befriend ${bird.name} in Pokemon Pokopia by building ${bird.kit} in Palette Town with the listed materials, then wait for it to appear at the site.`,
      content: `${bird.name} is a craft-and-build route rather than a quest. The community guide is explicit about it: you build the habitat, the bird turns up at that location, and you talk to it. There is no story encounter in the middle and no Dream Island involved, which makes this the most predictable of the legendary routes in the game and the most expensive.\n\nThe blueprints come first, and they come from Palette Town, which sits over the bridge from the Withered Wasteland. Palette Town is split into three distinct land masses, each with a steep hill near its center, and the top of each hill holds one of the three blueprints. All three can be collected in a single visit, so clear your inventory and take them together. The guide does warn that you can visit Palette Town at any point but that the materials are deep late-game resources, so there is no real reason to go early.\n\nThe material list for ${bird.kit} is ${bird.materials.join(', ')}. ${bird.extra} The crew is 15 Pokemon in total, with ${bird.roles}, plus eleven general workers to round out the team. ${bird.crewNote}\n\nPlacement is flexible, but preparation is not. Any location on your islands with enough flat space will work, and the most practical approach is to stay in Palette Town and build on the land masses there, since each one already has terrain that can be cleared and expanded. Before you place anything, use Rollout to flatten the site. The habitats take up a massive footprint and squeezing one into unprepared ground causes problems.\n\nTwo community sources name this kit differently, and both names are published here. The first calls it ${bird.kit}. The second calls it the ${bird.altKit}. The material lists agree, apart from naming conventions on two items, and the building role is the same in both.\n\nOne thing to remember is that the three birds are not independent. All three habitats need Pokemetal x10 each, so building all three costs 30 Pokemetal, and the guide advises farming that in one focused session rather than three separate runs. Be-friending the full trio is also what unlocks the Tidal Bell recipe, which is the item Lugia needs, so if Lugia is on your list the birds are not optional.`,
      steps: [
        'Reach Palette Town, over the bridge from the Withered Wasteland, and climb the steep hill at the center of each of the three land masses.',
        'Collect all three legendary bird blueprints in one visit, since each hill holds one and there is no reason to make repeated trips.',
        `Gather the materials for ${bird.altKit}: ${bird.altMaterials.join(', ')}.`,
        `Build the ${bird.altKit} with a 15-Pokemon crew that includes ${bird.roles}, plus eleven general workers.`,
        'Use Rollout on the build site before you place the habitat, because these buildings need a large flat footprint.',
        `Wait for ${bird.name} to appear at the habitat you built, then speak to it.`,
        'Repeat for the remaining two birds if you want the Tidal Bell recipe, which unlocks only after the full trio is befriended.',
      ],
      recommended_setup: [
        'A cleared, flat build site, because Rollout on uneven ground causes placement problems.',
        `A crew that covers ${bird.roles}.`,
        'Pokemetal, because each habitat needs 10 and building all three costs 30.',
        'Inventory space for three blueprints and a full material run in one trip.',
      ],
      common_mistakes: [
        'Going to Palette Town early with an empty inventory, because the materials are deep late-game resources.',
        'Placing the habitat without flattening the ground first, which the guide warns causes problems.',
        'Missing the specialty crew role, because each of the three habitats needs a different one.',
        'Expecting a quest or a story scene, because this route is a build and a wait.',
      ],
      faqs: [
        {
          question: `How do I get ${bird.name} in Pokemon Pokopia?`,
          answer: `Build ${bird.kit} in Palette Town using the material list on this page, wait for ${bird.name} to appear at that location and speak to it.`,
        },
        {
          question: `What materials does ${bird.name} need?`,
          answer: `${bird.materials.join(', ')}. A second community source lists the same build under the name ${bird.altKit} with the same quantities.`,
        },
        {
          question: `Where do I find the ${bird.name} blueprint?`,
          answer: 'In Palette Town, which sits over the bridge from the Withered Wasteland. The town is split into three land masses, each with a steep hill at the center, and one blueprint sits on top of each hill.',
        },
        {
          question: `How many Pokemon do I need on the construction crew?`,
          answer: `Fifteen in total, with ${bird.roles} and eleven general workers.`,
        },
        {
          question: `Do I need all three legendary birds for Lugia?`,
          answer: 'Yes. The Tidal Bell recipe is only handed over once all three birds are befriended, not after each individual one.',
        },
      ],
      data_status_note:
        'Nintendo publishes no legendary route, so this guide is labelled community-confirmed. The blueprint location, the material list and the crew roles come from a community guide read on December 16, 2026, and the second community guide that names the same build differently was read the same day.',
      sources: [bird.source, sourcePaletteTown, sourceAllPokemon, sourceUpdateHistory],
      game_version:
        'Pokemon Pokopia, community guides updated March 23, 2026 and March 18, 2026, read December 16, 2026',
      related_pokedex: bird.pokedex,
      confirmed_context: [
        `The community guide states that all three legendary bird building recipes are located in Palette Town, which sits over the bridge from the Withered Wasteland, and that the town is split into three land masses with a blueprint on the hill at the center of each.`,
        `The same guide lists ${bird.name}'s materials as ${bird.materials.join(', ')}, with a crew of 15 Pokemon requiring ${bird.roles} and eleven general workers.`,
        'It states that all three buildings require Pokemetal x10 each, so 30 in total if you build all three, and advises farming it in one focused session.',
        'It states that the placement is flexible and that any location with enough flat space works, that Palette Town is the most practical choice because of the pre-existing terrain, and that Rollout should be used to flatten the site first.',
        'The second community guide lists the same three birds with materials that agree, naming the kits as Flare Altar for Moltres, Power Plant for Zapdos and Twin Ice House for Articuno.',
        'The all-Pokemon guide lists this bird as a craft route, build the habitat in Palette Town with the blueprint from the Palette Town altar, and adds that unlocking Magnemite\'s skill makes building faster.',
        'The same guide states that the Tidal Bell recipe is only handed over after all three birds are befriended.',
      ],
      editorial_limits: [
        'Nintendo publishes no legendary route, so the build recipe and the encounter are community-sourced and the page is labelled community-confirmed.',
        'Two community sources name this habitat differently, and both names are published on the page.',
        'The two sources also name two materials differently, and both sets of names are published.',
        'No source publishes how long the bird takes to appear after the habitat is finished, or a chance of the encounter failing.',
        'The build is described as late-game content because the materials are late-game resources, not because a source publishes a level gate.',
      ],
      source_notes: [
        'The community birds guide and the Palette Town guide were read on December 16, 2026, and the all-Pokemon guide was read from the scraped corpus the same day.',
        'All three are rewritten here in Pokopia Portal words, and the kit naming difference between the sources is reported on the page.',
      ],
    }),
  )
}

// --------------------------------------------------------- the three beasts

const beastGuides = [
  {
    id: 'guid324',
    slug: 'how-to-befriend-raikou-in-pokemon-pokopia',
    name: 'Raikou',
    seo_keyword: 'pokemon pokopia how to get raikou',
    doll: 'Pikachu Doll',
    island: 'Ocean Dream Island',
    block: 'steel blocks',
    extra:
      'Rock Smash is the key ability here, and the guide notes that cooking needs to be unlocked and Hamburger Steaks made because they boost Rock Smash.',
    storyNote:
      'The Bleak Beach story meeting adds Raikou to the Pokedex automatically, but it does not bring Raikou into your village. It does, however, appear to be the trigger that makes all three legendary dogs available on the Dream Islands at all.',
    source: sourceBeasts,
    number: 290,
    pokedex: ['raikou', 'entei', 'suicune', 'pikachu', 'eevee', 'arcanine', 'drifloon'],
  },
  {
    id: 'guid325',
    slug: 'how-to-befriend-entei-in-pokemon-pokopia',
    name: 'Entei',
    seo_keyword: 'pokemon pokopia how to get entei',
    doll: 'Arcanine Doll',
    island: 'Volcanic Dream Island',
    block: 'lava blocks',
    extra:
      'The island is a lava-cracked mountain that looks far more dangerous on the outside than it actually is inside.',
    storyNote:
      'Raikou, Entei and Suicune all sit behind blocked cave walls on their Dream Islands, so you need a way through the barrier before the conversation can happen.',
    source: sourceBeasts,
    number: 291,
    pokedex: ['entei', 'raikou', 'suicune', 'arcanine', 'eevee', 'pikachu', 'drifloon'],
  },
  {
    id: 'guid326',
    slug: 'how-to-befriend-suicune-in-pokemon-pokopia',
    name: 'Suicune',
    seo_keyword: 'pokemon pokopia how to get suicune',
    doll: 'Eevee Doll',
    island: 'Wasteland Dream Island',
    block: 'ice blocks',
    extra:
      'Despite the unglamorous setting, the process is the same, and Ice is a rare material in Pokopia, so pick up any loose pieces you see on the way in.',
    storyNote:
      'The official update history records that Suicune and Gholdengo may be unable to travel across water in version 2.0.0 of August 4, 2026, which is the one official note that touches this Pokemon.',
    source: sourceBeasts,
    number: 292,
    pokedex: ['suicune', 'raikou', 'entei', 'eevee', 'pikachu', 'arcanine', 'drifloon'],
  },
]

for (const beast of beastGuides) {
  guides.push(
    makeGuide({
      id: beast.id,
      title: `How to Befriend ${beast.name} in Pokemon Pokopia`,
      slug: beast.slug,
      seo_keyword: beast.seo_keyword,
      seo_title: `How to Befriend ${beast.name} in Pokemon Pokopia`,
      seo_description: `Befriend ${beast.name} in Pokemon Pokopia on the ${beast.island}: the ${beast.doll}, the blocked cave den and how to check whether it is there.`,
      image_alt: `${beast.name} guide illustration: a cave den sealed with blocks in a Dream Island`,
      answer: `Befriend ${beast.name} in Pokemon Pokopia: show the ${beast.doll} to Drifloon, break through the ${beast.block} in the ${beast.island} cave and speak to ${beast.name}.`,
      content: `${beast.name} is one of the three legendary beasts, and none of the three show up in a fixed habitat or through a straightforward story beat. They sit in secret cave dens inside Dream Islands, so the route is preparation, the right Poke Doll and some patience, because the appearance is not guaranteed on every visit.\n\nThree things have to be in place before you leave for an island. The first is Drifloon, which you unlock during the Withered Wasteland story arc: head to the coast near the bridge leading to Palette Town where Drifloon is floating, build a habitat using three lit campfires, and find the Poke Doll on the opposite side of the Withered Wastelands to bring Drifloon into your village. The second is story progress. ${beast.storyNote} The third is the ability to break the wall in front of the den. ${beast.extra}\n\nThe Doll that matters is the ${beast.doll}, and each beast is tied to its own island: Raikou to the Ocean Dream Island with the Pikachu Doll, Entei to the Volcanic Dream Island with the Arcanine Doll, and Suicune to the Wasteland Dream Island with the Eevee Doll. You can find the Pikachu Doll and the Eevee Doll in Bleak Beach, and all three can be bought from the Palette Town Pokemon Center as the Environment Level rises. Glowing spots on the ground may also yield Dolls at random.\n\nOn the island itself, the shape of the encounter is the same for all three. You head to the central area of the island, find the cave system, and look for the passage sealed by ${beast.block}. That sealed-off section is the den. Break through, speak to ${beast.name}, and then return to Drifloon to leave the island. Before you go, grab the 3x Rare Pokemetal sitting on the pedestal behind ${beast.name}, because the material is genuinely useful.\n\nThe check that saves you the walking is in the Pokedex. Open it after you arrive on the island, set the search filter to All with Location: This Area, and if a ? symbol appears in the results a legendary is present. If no ? shows up, ${beast.name} is not there on that visit. Return the next calendar day, or use the system clock workaround to advance time and trigger a new island seed.\n\nPlacement is the easy part. The three beasts have no natural habitat type, so once they are in your village they live comfortably in Tall Grass without any specialized biome. Befriending all three of them is what unlocks the Clear Bell recipe, and the Clear Bell is the item Ho-Oh needs.`,
      steps: [
        `Unlock Drifloon by building a habitat with three lit campfires at the coast near the Palette Town bridge, then find the Poke Doll on the opposite side of the Withered Wastelands.`,
        'Progress the main story far enough for the legendary dogs to become available on the Dream Islands, since the Bleak Beach meeting only registers a Pokedex entry.',
        'Unlock cooking and make Hamburger Steaks if you have not already, because the boost to Rock Smash is what opens the cave walls.',
        `Get the ${beast.doll} and show it to Drifloon to travel to the ${beast.island}.`,
        `Enter the cave system at the center of the island and look for the passage sealed by ${beast.block}.`,
        `Break through the ${beast.block}, speak to ${beast.name} and pick up the 3x Rare Pokemetal on the pedestal behind it.`,
        'Return to Drifloon to leave the island, and check the Pokedex with the Location filter set to This Area on any visit where you do not see the den.',
      ],
      recommended_setup: [
        `The ${beast.doll}, bought from the Palette Town Pokemon Center or dug up on Bleak Beach.`,
        'Cooking unlocked and Hamburger Steaks made, for the Rock Smash boost that opens the cave wall.',
        'A Pokedex check habit, because searching with the Location filter set to This Area tells you whether the den exists before you walk the cave.',
      ],
      common_mistakes: [
        'Stopping after the story meeting, which adds a Pokedex entry and does not bring the Pokemon to your village.',
        'Assuming the den is always there, because legendary spawns are not guaranteed on any visit.',
        'Forgetting the Rare Pokemetal on the pedestal, which sits behind the Pokemon you just met.',
        'Using the wrong Doll, since each beast is tied to its own island and the wrong Doll opens a different one.',
      ],
      faqs: [
        {
          question: `How do I get ${beast.name} in Pokemon Pokopia?`,
          answer: `Show the ${beast.doll} to Drifloon to reach the ${beast.island}, enter the cave system at the center of the island, break through the ${beast.block} with Rock Smash and speak to ${beast.name}.`,
        },
        {
          question: `Where does ${beast.name} appear?`,
          answer: `In a secret cave den inside the ${beast.island}, which the ${beast.doll} opens. The island is reached by showing the doll to Drifloon.`,
        },
        {
          question: 'How do I know whether the legendary is on the island?',
          answer: 'Open the Pokedex after arriving, set the search filter to All with Location set to This Area, and look for a ? symbol. If the ? is not there, the den does not exist on that visit.',
        },
        {
          question: 'Do I need to break rocks to reach the legendary?',
          answer: 'Yes, the den is sealed. The community guide says cooking needs to be unlocked and Hamburger Steaks made because they boost Rock Smash, which is the ability that opens the blocked cave walls.',
        },
        {
          question: 'What does befriending all three legendary beasts give me?',
          answer: 'The Clear Bell recipe, which is the item required to befriend Ho-Oh. All three also have no natural habitat type, so they live in Tall Grass.',
        },
      ],
      data_status_note:
        'Nintendo publishes no legendary route, so this guide is labelled community-confirmed. The doll, the island, the blocked den and the Rare Pokemetal pedestal come from a community guide read on December 16, 2026, with the doll-to-island map and the Pokedex check confirmed by a second community guide read the same day.',
      sources: [beast.source, sourceDreamIsland, sourceAllPokemon, sourceUpdateHistory],
      game_version:
        'Pokemon Pokopia, community guides updated March 23, 2026 and December 12, 2026, read December 16, 2026',
      related_pokedex: beast.pokedex,
      confirmed_context: [
        `The community guide states that ${beast.name} is tied to the ${beast.island}, which the ${beast.doll} opens, and that you show a Poke Doll to Drifloon to travel there.`,
        'The same guide states that Drifloon is unlocked during the Withered Wasteland story arc by building a habitat with three lit campfires at the coast near the Palette Town bridge and finding the Poke Doll on the opposite side of the Withered Wastelands.',
        'It states that the Pikachu Doll and Eevee Doll are found in Bleak Beach, that all three can be bought from the Palette Town Pokemon Center as the Environment Level rises, and that Dolls may also drop from random glowing spots.',
        `It states that the den is sealed by ${beast.block}, that you break through, speak to ${beast.name} and return to Drifloon, and that 3x Rare Pokemetal sits on the pedestal behind the Pokemon.`,
        'It states that the fastest way to check whether a legendary is present is to open the Pokedex, set the search filter to All with Location set to This Area, and look for a ? symbol.',
        'It states that legendary spawns are not guaranteed on any visit, and that returning the next calendar day or advancing the system clock triggers a new island seed.',
        'It states that the three beasts have no natural habitat type and can be housed in Tall Grass, and that befriending all three unlocks the Clear Bell recipe needed for Ho-Oh.',
        'The Dream Island guide maps the Wasteland island to Suicune, the Ocean island to Raikou and the Volcanic island to Entei, and says each island except Rock Peak has a chance to spawn a legendary in the underground caves at random with low probability.',
      ],
      editorial_limits: [
        'Nintendo publishes no legendary route, so the whole procedure is community-sourced and the page is labelled community-confirmed.',
        'No source publishes a spawn rate, a pity counter or a guaranteed number of days for a legendary to appear.',
        'The claim that the Bleak Beach meeting triggers Dream Island availability is described by the source as what appears to be the trigger, so this page does not state it as a confirmed rule.',
        'The system clock workaround for reseeding an island is community advice and changes the same clock that drives the daily loop.',
      ],
      source_notes: [
        'The community beasts guide and the Dream Island guide were read on December 16, 2026, and the official update history was checked the same day for the one note that touches these Pokemon.',
        'All community pages are rewritten here in Pokopia Portal words.',
      ],
    }),
  )
}

// ------------------------------------------------------------ Ho-Oh and Lugia

const bellGuides = [
  {
    id: 'guid327',
    slug: 'how-to-befriend-ho-oh-in-pokemon-pokopia',
    name: 'Ho-Oh',
    seo_keyword: 'pokemon pokopia how to get ho-oh',
    bell: 'Clear Bell',
    feather: 'Rainbow Feather',
    weather: 'sunny weather',
    prerequisite:
      'the three legendary beasts, Raikou, Entei and Suicune, which live in secret cave dens on the Dream Islands',
    prerequisiteShort: 'the three legendary beasts',
    bellGuide: sourceBells,
    entry: 298,
    altEntry:
      'The all-Pokemon guide describes the same Clear Bell recipe and adds that you ring it while flying in sunny weather, and that a Sunny Doll can change the weather.',
    pokedex: ['ho-oh', 'raikou', 'entei', 'suicune', 'snorlax'],
  },
  {
    id: 'guid328',
    slug: 'how-to-befriend-lugia-in-pokemon-pokopia',
    name: 'Lugia',
    seo_keyword: 'pokemon pokopia how to get lugia',
    bell: 'Tidal Bell',
    feather: 'Silver Feather',
    weather: 'rainy weather',
    prerequisite:
      'the three legendary birds, Articuno, Zapdos and Moltres, which are befriended by building their habitats in Palette Town',
    prerequisiteShort: 'the three legendary birds',
    bellGuide: sourceBells,
    entry: 297,
    altEntry:
      'The all-Pokemon guide describes the same Tidal Bell recipe and adds that you ring it while flying in rainy weather, and that a Rainy Doll can change the weather.',
    pokedex: ['lugia', 'articuno', 'zapdos', 'moltres', 'snorlax'],
  },
]

for (const bell of bellGuides) {
  guides.push(
    makeGuide({
      id: bell.id,
      title: `How to Befriend ${bell.name} in Pokemon Pokopia`,
      slug: bell.slug,
      seo_keyword: bell.seo_keyword,
      seo_title: `How to Befriend ${bell.name} in Pokemon Pokopia`,
      seo_description: `Befriend ${bell.name} in Pokemon Pokopia: the ${bell.bell} recipe, the ${bell.feather} drops and the ${bell.weather} you need to ring it in.`,
      image_alt: `${bell.name} guide illustration: a bell on the ground with a legendary flying overhead`,
      answer: `Befriend ${bell.name} in Pokemon Pokopia by crafting the ${bell.bell} from 5 Rare Pokemetals and 5 ${bell.feather}s, then ringing it while it flies overhead.`,
      content: `${bell.name} is the last step in one of the game's two legendary chains, and it is the one that waits for you in the sky rather than in a cave. The flyovers look decorative and are not. You can call ${bell.name} down, speak to it and register it in the Pokedex, once you have done the work.\n\nTwo conditions apply to both bells before any crafting happens. The first is the main story. You must finish all Important Requests and roll the credits, and neither bell recipe unlocks until the endgame is cleared, which is why the recipes may be missing from the crafting menu mid-game. The second is ${bell.prerequisite} Befriending ${bell.prerequisiteShort} is what unlocks the ${bell.bell} recipe, and it unlocks it automatically once all of them are done.\n\nThe recipe itself is 5 Rare Pokemetals plus 5 ${bell.feather}s. The feathers drop randomly when ${bell.name} flies overhead during normal gameplay, so you collect them passively as you progress rather than hunting for them. Pick them up wherever they land, because some players report needing the Cut ability to reach certain feather drops. ${bell.altEntry}\n\nThere are two more tricks in the same published tips. Feeding Moss Snorlax astringent food, specifically Aguav Berry, increases the feather drop rate, so buffing Snorlax before you go out pays for itself. And turning the volume up helps, because you hear ${bell.name} flying by before you can see it.\n\nThe last step is short. Wait for ${bell.name} to appear flying overhead, place the ${bell.bell} on the ground, and ring it. ${bell.name} descends, greets you, and is added to the Pokedex.\n\nThere is one official note on this Pokemon. The Nintendo update history records, in version 2.0.1 of September 7, 2026, that under certain conditions ${bell.name} repeatedly descends and reappears. That is the only official statement about ${bell.name} in the game, and the rest of this route is community-sourced.`,
      steps: [
        'Finish the main story, all Important Requests and the credits, because neither bell recipe unlocks before the endgame is cleared.',
        `Befriend ${bell.prerequisiteShort}, which is what unlocks the ${bell.bell} recipe.`,
        `Collect ${bell.feather}s as ${bell.name} flies overhead, picking up every feather that lands and using Cut where a drop is out of reach.`,
        'Feed Moss Snorlax astringent food such as Aguav Berry to increase the feather drop rate before a long session.',
        'Farm Rare Pokemetals, because you need 5 of them for this bell and more for the other one.',
        `Craft the ${bell.bell} from 5 Rare Pokemetals and 5 ${bell.feather}s.`,
        `Set the weather to ${bell.weather} if it is not already, and keep the volume up so you can hear ${bell.name} coming.`,
        `Wait for ${bell.name} to fly overhead, place the ${bell.bell} on the ground and ring it.`,
      ],
      recommended_setup: [
        'The main story finished, which is the hard gate on both bells.',
        'Aguav Berry fed to Moss Snorlax, which increases the feather drop rate.',
        'Console volume turned up, because the flyover is easier to hear than to spot.',
        'A Sunny Doll or Rainy Doll if you cannot wait for the right weather.',
      ],
      common_mistakes: [
        'Looking for the bell recipe mid-game, when it unlocks only after the credits.',
        'Crafting the bell before collecting the prerequisite legendaries, which is what unlocks the recipe in the first place.',
        'Missing feathers that land out of reach, since some drops need the Cut ability.',
        'Forgetting the weather condition, because the ring has to happen while it is flying in the matching weather.',
      ],
      faqs: [
        {
          question: `How do I get ${bell.name} in Pokemon Pokopia?`,
          answer: `Finish the main story, befriend ${bell.prerequisiteShort} to unlock the ${bell.bell} recipe, craft it from 5 Rare Pokemetals and 5 ${bell.feather}s, and ring it while ${bell.name} flies overhead.`,
        },
        {
          question: `What does the ${bell.bell} need?`,
          answer: `5 Rare Pokemetals and 5 ${bell.feather}s. The feathers drop from ${bell.name} flyovers during normal gameplay.`,
        },
        {
          question: `Where do ${bell.feather}s come from?`,
          answer: `They drop randomly when ${bell.name} flies overhead during normal gameplay. Feed Moss Snorlax astringent food such as Aguav Berry to raise the drop rate, and use Cut to reach drops that land out of reach.`,
        },
        {
          question: 'Does the weather matter?',
          answer: `Yes. The published route rings the bell while ${bell.name} is flying in ${bell.weather}, and a Sunny Doll or a Rainy Doll can change the weather if it is wrong.`,
        },
        {
          question: 'When is the bell recipe unlocked?',
          answer: 'After you finish all Important Requests and roll the credits. The recipes deliberately do not appear in the crafting menu before the endgame, and they only appear once the prerequisite legendaries are befriended.',
        },
      ],
      data_status_note:
        'Nintendo publishes no legendary route, so this guide is labelled community-confirmed. The bell recipe, the feather drops and the ring step come from a community guide read on December 16, 2026, the weather condition and the Snorlax buff come from a second community guide, and the official update history was checked the same day for the one version note that names this Pokemon.',
      sources: [bell.bellGuide, sourceAllPokemon, sourceUpdateHistory],
      game_version:
        'Pokemon Pokopia, community guides updated March 23, 2026, read December 16, 2026, and the official update history through version 3.0.0 of December 8, 2026',
      related_pokedex: bell.pokedex,
      confirmed_context: [
        `The community guide states that two conditions apply to both bells: completing the main story, which means finishing all Important Requests and rolling the credits, and collecting feathers and Rare Pokemetals, since each bell needs 5 of each.`,
        `The same guide states that the ${bell.bell} recipe unlocks automatically once ${bell.prerequisiteShort} have all been encountered.`,
        `It states that ${bell.feather}s drop randomly when ${bell.name} flies overhead during normal gameplay, that some players need the Cut ability to reach certain drops, and that you need exactly 5 of each feather type.`,
        `It states that you wait for ${bell.name} to appear flying overhead, place the ${bell.bell} on the ground and ring it, and that ${bell.name} descends, greets you and is added to the Pokedex.`,
        `The all-Pokemon guide lists ${bell.name} as a quest with the same bell and feather recipe, and adds that you ring it while flying in ${bell.weather}.`,
        'The same guide adds the practical tips that Moss Snorlax fed astringent food such as Aguav Berry increases the feather drop rate, that turning the volume up helps you hear Ho-Oh and Lugia flying by, and that a Sunny Doll or a Rainy Doll changes the weather.',
        'The official update history records that under certain conditions Ho-Oh and Lugia repeatedly descend and reappear, in version 2.0.1 of September 7, 2026.',
      ],
      editorial_limits: [
        'Nintendo publishes no legendary route, so the recipe and the encounter are community-sourced and the page is labelled community-confirmed.',
        'The official update history says only that this Pokemon repeatedly descends and reappears under certain conditions, and does not describe the bell, so the official note is not used as evidence for the route.',
        'The exact feather drop rate is not published, and no source gives a number of flyovers needed for five feathers.',
        'The condition that a Rare Pokemetal drop sits on the pedestal behind each legendary dog is a community detail, and the bell Pokemon are a different encounter.',
      ],
      source_notes: [
        'The community bells guide and the all-Pokemon guide were read on December 16, 2026, and the official update history was checked the same day.',
        'Both community pages are rewritten here in Pokopia Portal words.',
      ],
    }),
  )
}

// ------------------------------------------------------------------- validation

function assertRange(label, value, min, max) {
  const length = String(value || '').length
  if (length < min || length > max) {
    throw new Error(`${label} is ${length} characters; expected ${min}-${max}`)
  }
}

function wordCount(value) {
  return String(value || '')
    .split(/\s+/)
    .filter(Boolean).length
}

// The meta gate truncates a title at 40 characters before comparing it, so a
// duplicate can only be caught on the truncated form.
function cleanTitle(title, maxLength = 40) {
  const normalized = String(title || '')
    .replace(/\s+\|\s+Pokopia Portal$/i, '')
    .replace(/\bUltimate\b/gi, 'Complete')
    .replace(/\bDefinitive\b/gi, 'Source-Aware')
    .replace(/\bMeta Rankings?\b/gi, 'Priority Index')
    .replace(/\s+/g, ' ')
    .trim()
  if (normalized.length <= maxLength) return normalized
  const candidate = normalized.slice(0, maxLength + 1)
  const lastSpace = candidate.lastIndexOf(' ')
  const boundary = lastSpace >= Math.floor(maxLength * 0.65) ? lastSpace : maxLength
  return candidate.slice(0, boundary).replace(/[,:;|\-]+$/g, '').trim()
}

for (const guide of guides) {
  assertRange(`${guide.slug} answer`, guide.answer, 50, 160)
  assertRange(`${guide.slug} seo_description`, guide.seo_description, 55, 160)
  assertRange(`${guide.slug} seo_title`, guide.seo_title, 12, 70)
  if (wordCount(guide.answer) < 25) throw new Error(`${guide.slug} answer is under 25 words`)
  if (wordCount(guide.content) < 250) throw new Error(`${guide.slug} content is under 250 words`)
  if (guide.steps.length < 4) throw new Error(`${guide.slug} needs at least four steps`)
  if (guide.faqs.length < 4) throw new Error(`${guide.slug} needs at least four faqs`)
  if (!guide.confirmed_context.length) throw new Error(`${guide.slug} needs confirmed_context`)
  if (!guide.editorial_limits.length) throw new Error(`${guide.slug} needs editorial_limits`)
  if (!guide.source_notes.length) throw new Error(`${guide.slug} needs source_notes`)
  if (!guide.sources.length) throw new Error(`${guide.slug} needs sources`)
  if (guide.data_status_note.length < 60) throw new Error(`${guide.slug} needs a longer data_status_note`)
  if (!guide.recommended_setup.length) throw new Error(`${guide.slug} needs recommended_setup`)
  if (!guide.common_mistakes.length) throw new Error(`${guide.slug} needs common_mistakes`)
}

const existingGuides = readJson(path.join(dataDir, 'guides.json'))
const pokedex = readJson(path.join(dataDir, 'pokedex-verified.json'))
const pokedexSlugs = new Set(pokedex.pokemon.map((entry) => entry.slug))

for (const guide of guides) {
  for (const slug of guide.related_pokedex || []) {
    if (!pokedexSlugs.has(slug)) throw new Error(`${guide.slug} links a missing Pokemon: ${slug}`)
  }
}

const titleOwner = new Map()
for (const guide of existingGuides) titleOwner.set(cleanTitle(guide.title).toLowerCase(), `guide:${guide.slug}`)
const news = readJson(path.join(dataDir, 'news.json'))
for (const item of news) titleOwner.set(cleanTitle(item.title).toLowerCase(), `news:${item.slug}`)
for (const guide of guides) {
  const key = cleanTitle(guide.title).toLowerCase()
  const owner = titleOwner.get(key)
  if (owner && owner !== `guide:${guide.slug}`) {
    throw new Error(`duplicate title after truncation: "${cleanTitle(guide.title)}" is already used by ${owner}`)
  }
  titleOwner.set(key, `guide:${guide.slug}`)
}

const keywordOwner = new Map(existingGuides.map((guide) => [guide.seo_keyword, guide.slug]))
for (const guide of guides) {
  const owner = keywordOwner.get(guide.seo_keyword)
  if (owner && owner !== guide.slug) throw new Error(`${guide.slug} reuses the seo_keyword of ${owner}`)
  keywordOwner.set(guide.seo_keyword, guide.slug)
}

// ------------------------------------------------------------------- publishing

const guidesPath = path.join(dataDir, 'guides.json')
const allGuides = readJson(guidesPath)

// The umbrella page stays the overview, and it now points at the per-Pokemon
// pages that carry the material lists, the crew roles and the per-island steps.
const umbrella = allGuides.find((guide) => guide.slug === 'how-to-get-legendary-pokemon')
if (umbrella) {
  const pointer =
    'Each legendary has its own page now, because the questions readers actually ask are per Pokemon. The Mew page covers the 27 Mysterious Slates and the wall puzzle, the Mewtwo page covers the Skyland Building floors and the Dragonite Dream Island, the three bird pages carry the habitat material lists and crew roles, the three beast pages carry the island, the Doll and the blocked den, and the Ho-Oh and Lugia pages cover the two bells.'
  if (!umbrella.content.includes(pointer)) {
    umbrella.content = `${umbrella.content}

${pointer}`
    umbrella.updated_at = reviewedAt
    umbrella.verified_at = reviewedAt
  }
}
const added = []
for (const guide of guides) {
  const index = allGuides.findIndex((entry) => entry.slug === guide.slug)
  if (index === -1) {
    allGuides.push(guide)
    added.push(guide.slug)
    continue
  }
  allGuides[index] = guide
}
writeJson(guidesPath, allGuides)

console.log(`Guides added: ${added.length ? added.join(', ') : 'none (already published)'}`)
console.log(`Guides total: ${allGuides.length}`)
