/**
 * Release script for the December 17, 2026 build and settings round.
 *
 * Seven topics the community archive documents and the site did not carry:
 *
 *   the 3D Printer and how it duplicates items
 *   the automatic honey farm
 *   the Treasure Maps that spawn Starmie
 *   the settings menu
 *   hidden furniture and the Comfy Level it feeds
 *   the Photo Ops and the Highlight Reel
 *   the Dream Islands and their daily rules
 *
 * Two of these sources disagree with the other community source on details,
 * and both sets are published rather than one being picked:
 *
 *   - the 3D Printer unlock is described as automatic after the first
 *     Pokemon Center rebuild, and also as gated behind the Yawn Up a Storm
 *     request in the Withered Wastelands
 *   - the Dream Island legendary mapping differs between the two sources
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

const reviewedAt = '2026-12-17'

// ------------------------------------------------------------------- sources

const sourcePrinter = {
  label: 'Pokopia Wiki: 3D Printer Guide - How to Copy Any Item',
  url: 'https://pokopiawiki.com/guides/3d-printer-guide',
  type: 'community',
}

const sourcePrinterMastery = {
  label: 'Pokopia Wiki: 3D Printer Mastery - Best Items to Duplicate',
  url: 'https://pokopiawiki.com/guides/3d-printer-best-items-duplicate',
  type: 'community',
}

const sourceHoney = {
  label: 'Pokopia Wiki: Best Automatic Honey Farm Setups',
  url: 'https://pokopiawiki.com/guides/best-automatic-honey-farm-setups',
  type: 'community',
}

const sourceTreasure = {
  label: 'Pokopia Wiki: Bubbly Basin - All Treasure Map Locations and Solutions',
  url: 'https://pokopiawiki.com/guides/all-treasure-map-locations-and-solutions',
  type: 'community',
}

const sourceSettings = {
  label: 'Pokopia Wiki: Best Settings for Optimized Gameplay',
  url: 'https://pokopiawiki.com/guides/best-settings',
  type: 'community',
}

const sourceFurniture = {
  label: 'Pokopia Wiki: All Hidden Furniture Guide',
  url: 'https://pokopiawiki.com/guides/all-hidden-furniture-guide',
  type: 'community',
}

const sourcePhotoOps = {
  label: 'Pokopia Wiki: Photo Ops Guide',
  url: 'https://pokopiawiki.com/guides/photo-ops-guide',
  type: 'community',
}

const sourceDreamIslands = {
  label: 'Pokopia Wiki: Dream Islands Complete Guide',
  url: 'https://pokopiawiki.com/guides/dream-islands-guide',
  type: 'community',
}

const sourceDreamIslandsGuide = {
  label: 'Pokopia Guide: Dream Island Guide - All Dolls, Suicune, Entei and Other Legendaries',
  url: 'https://pokopiaguide.com/guides/dream-island-guide',
  type: 'community',
}

const sourceBubblyBasin = {
  label: 'Pokopia Wiki: Bubbly Basin - All New Habitats and Pokemon Spawns',
  url: 'https://pokopiawiki.com/guides/all-new-habitats-and-pokemon-spawns',
  type: 'community',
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

// -------------------------------------------------------------- the 3D Printer

guides.push(
  makeGuide({
    id: 'guid329',
    title: 'How to Use the 3D Printer in Pokemon Pokopia',
    slug: 'how-to-use-the-3d-printer-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia 3d printer guide',
    seo_title: 'How to Use the 3D Printer in Pokemon Pokopia',
    seo_description:
      'The Pokemon Pokopia 3D Printer copies any item from a reference photo. Here is how to unlock it, take the photo and spend the least metal.',
    image_alt:
      '3D Printer guide illustration: a printer in a Pokemon Center with a camera photo and a stack of copied furniture',
    answer:
      'The Pokemon Pokopia 3D Printer copies any item from a reference photo you take, and it unlocks when you finish rebuilding your first Pokemon Center.',
    content:
      "The 3D Printer is the machine in every Pokemon Center that duplicates items, and it is the single fastest way around a recipe you cannot craft or an item you cannot find. One photo in, a stack of copies out, and the only currency is metal.\n\nThe unlock is automatic and arrives with your first Pokemon Center. The guide is unambiguous that you do not craft it, buy it or complete a side quest for it: once you finish rebuilding your first Pokemon Center, every Pokemon Center in the game has a printer on the left, and you can use it as many times as you like with no daily limit. A second community guide describes the same unlock differently, as coming after the Yawn Up a Storm request in the Withered Wastelands, where you raise the humidity so Onix is freed and then lead the build crew, and the center finishes at the daily reset. Both descriptions end in the same place, and the request is the story step that brings the first rebuild, so this page treats the rebuild as the trigger and keeps both accounts of how it arrives.\n\nCopying is two stages. You take a reference photo of the item, then bring that photo to the printer. For the photo, open the camera with the Minus button or from the main menu, press Y to switch from the default landscape view into object mode, aim at the item, and when its name appears above it on screen, press A to capture it. The album holds a maximum of 20 reference photos at a time, and a photo you have already printed gets a green tick, which is the fastest way to see which slots are still free.\n\nFor the printing, walk to any Pokemon Center, interact with the printer, pick the reference photo from the album, check the metal cost, set the quantity, confirm and pay. The copies arrive shortly afterwards.\n\nWhat it costs scales with the item. A simple single-block piece of furniture starts at 2 metal, and larger or more detailed objects cost more. The items worth saving Rare metal for are Berry Trees, Lost Relics and unique patterned pieces such as the Horsea Fountain. A Berry Tree is the strongest case, because photographing one on Developer’s Island duplicates every berry variety, which feeds Mosslax’s food buffs and opens cooking recipes that otherwise need trading. The Gravestone is the other one, because it gates rare habitats and is hard to craft from scratch.\n\nTwo habits make the printer pay off. Photograph what you see on other people’s islands, since a Cloud Island or a friend’s town can hold an item you have never unlocked, and delete used reference photos right after you print so the 20 slots stay free. A tripod from the PC shop locks the camera so you can frame distant or awkward items without a shaky photo, and security cameras can scout a location before you travel to it.",
    steps: [
      'Finish rebuilding your first Pokemon Center, because the 3D Printer appears in every Pokemon Center from that point on and has no daily limit.',
      'Open the camera with the Minus button and press Y to switch from landscape view into object mode.',
      'Aim at the item until its name appears above it on screen, then press A to capture the reference photo.',
      'Keep the album tidy, because it holds only 20 reference photos and a printed photo is marked with a green tick.',
      'Buy a tripod from the PC shop and switch to it by tapping Y twice when the item is far away or awkwardly placed.',
      'Go to any Pokemon Center, interact with the 3D Printer, pick the reference photo, check the metal cost, set the quantity and confirm.',
      'Photograph the items on other people\'s islands and print them at home, and save Rare metal for Berry Trees, Lost Relics and patterned furniture.',
    ],
    recommended_setup: [
      'A camera mode set to object mode, so the item name appears and the photo is usable.',
      'A tripod from the PC shop, which locks the camera for distant or awkward angles.',
      'A stockpile of metal, because the printer runs on it and the cost scales with the item.',
      'Rare metal held back for Berry Trees, Lost Relics and unique patterned items.',
    ],
    common_mistakes: [
      'Looking for the printer in the crafting menu, when it is a fixed machine inside every Pokemon Center.',
      'Forgetting the album limit, because a full album of used photos blocks new captures.',
      'Spending Rare metal on cheap furniture that you could craft yourself.',
      'Using the Switch screenshot button instead of the in-game camera when you need a clean reference shot.',
    ],
    faqs: [
      {
        question: 'How do I unlock the 3D Printer in Pokemon Pokopia?',
        answer: 'It unlocks automatically once you finish rebuilding your first Pokemon Center. You do not craft it, buy it or complete a separate side quest, and every Pokemon Center has one afterwards.',
      },
      {
        question: 'How many reference photos can I hold?',
        answer: 'Twenty at a time. Photos you have already printed are marked with a green tick, and you delete them to free the slot for a new one.',
      },
      {
        question: 'How do I take a reference photo?',
        answer: 'Open the camera, press Y to switch from landscape view into object mode, aim at the item until its name appears on screen, then press A to capture it.',
      },
      {
        question: 'What does it cost to print an item?',
        answer: 'It runs on metal, and the cost scales with the size and complexity of the item. Simple single-block furniture starts at 2 metal, and items like Berry Trees, Lost Relics and the Horsea Fountain need Rare metal.',
      },
      {
        question: 'What should I print first?',
        answer: 'Berry Trees, because one photographed tree on Developer’s Island duplicates every berry variety for cooking and for Mosslax\'s food buffs. The Gravestone is the other strong case, because it gates rare habitats and is hard to craft.',
      },
    ],
    data_status_note:
      'Nintendo publishes no printer documentation, so this guide is labelled community-confirmed. Two community guides describe the same machine and the same costs, and they describe the unlock differently, so both accounts are published here.',
    sources: [sourcePrinter, sourcePrinterMastery, sourceBubblyBasin],
    game_version:
      'Pokemon Pokopia, community guides updated March 23, 2026 and April 3, 2026, both read December 17, 2026',
    related_pokedex: ['ditto', 'sudowoodo', 'gimmighoul', 'gholdengo', 'starmie'],
    confirmed_context: [
      'The community guide states that the 3D Printer becomes available automatically once you finish rebuilding your first Pokemon Center, that it does not need to be crafted, purchased or earned through a side quest, and that every Pokemon Center contains one from that point on with no daily limit.',
      'A second community guide states that the printer is unlocked by completing the Yawn Up a Storm request in the Withered Wastelands, raising the humidity so Onix is freed, then leading the build crew and waiting for the daily reset until the center finishes.',
      'The first guide states that a reference photo is taken by opening the camera, switching to object mode, aiming at the item until its name appears on screen and pressing A to capture.',
      'It states that the album holds a maximum of 20 reference photos and that a photo already used in the printer displays a green tick.',
      'It states that the printer runs on metal and Rare metal, that the cost scales with the size and complexity of the item, that simple single-block furniture starts at 2 metal, and that Berry Trees, Lost Relics and the Horsea Fountain require Rare metal.',
      'The second guide states that Berry Trees from Developer’s Island are the strongest use of the printer, that they feed Mosslax\'s food buffs and unlock cooking recipes, and that the Gravestone is needed for certain rare habitats.',
      'The second guide also states that a tripod bought from the PC shop locks the camera, that security cameras can be used for remote scouting, and that a friend\'s island or a Dream Island can be photographed for items you have not unlocked.',
    ],
    editorial_limits: [
      'Nintendo publishes no printer documentation, so the whole page is community-sourced and labelled community-confirmed.',
      'Two community guides describe the unlock differently, and both accounts are published rather than one being chosen.',
      'No source publishes a complete price list for every printable item, and only the cheapest tier and the Rare metal items are given here.',
      'The claim that a Switch 2 screenshot button is not suitable for reference photos is a general photography point and not a rule the source states about the printer.',
    ],
    source_notes: [
      'Both community guides were read on December 17, 2026, and are rewritten here in Pokopia Portal words.',
      'Where the two sources describe the unlock differently, the page reports both instead of picking one.',
    ],
  }),
)

// ---------------------------------------------------------------- the honey farm

guides.push(
  makeGuide({
    id: 'guid330',
    title: 'How to Build an Automatic Honey Farm in Pokemon Pokopia',
    slug: 'how-to-build-an-automatic-honey-farm-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia honey farm setup',
    seo_title: 'How to Build an Automatic Honey Farm in Pokemon Pokopia',
    seo_description:
      'Build an automatic honey farm in Pokemon Pokopia with a 4-flower Pretty Flower Bed for Combee, 8 for Vespiquen and a Gatherer to collect the drops.',
    image_alt:
      'Honey farm guide illustration: a connected patch of wildflowers with a Combee and a Vespiquen above it',
    answer:
      'Build an automatic honey farm in Pokemon Pokopia with a 4-flower Pretty Flower Bed for Combee, 8 flowers for Vespiquen and a Gatherer to collect the drops.',
    content:
      "Honey is the comfort currency of the game, and it is also the easiest resource to automate. The base of the whole farm is not a building at all. It is wildflowers.\n\nPlace wildflowers on the ground and they randomly sparkle after a while. Walk up to a sparkling tile, inspect it, and you get a jar of honey. That is passive income before you have done anything else. On its own it is slow, which is why the next step matters.\n\nThe first real step is a connected flower patch. Craft a Pretty Flower Bed habitat with exactly four wildflowers in a tight two-by-two square, and Combee shows up almost immediately, and its Litter specialty does the work. Every few hours it drops extra honey jars inside the habitat, so you no longer have to run around at all. You swing by in the morning and in the evening and collect.\n\nThe second step is the one that makes it automatic. Expand the bed to eight connected wildflowers, in any shape that stays connected, and Vespiquen moves in the same day. Every day you can hand Vespiquen exactly three honey and she gives you one rotating piece of furniture with a special pattern, and those pieces raise Pokemon comfort and sell well. Keeping both bees in the same large patch is the point: Combee litters honey, the flowers sparkle, and Vespiquen takes three and hands back a reward. One visit a day, collect, trade, leave.\n\nThe last piece is a Gather specialty Pokemon. Invite one into the same flower area and it picks up the dropped honey and the sparkling jars for you, so the stack is already tidy when you come back. A simple Gatherer house works, or you can let it wander the patch. The published trick is to put a flag down in the middle of the patch so your Gatherer stays put and does not wander off.\n\nTwo details are worth keeping. Sparkles and litter happen more in sunny weather, so a patch is worth checking at different times of day and against the forecast. And honey makes a good gift: open a jar near a house and every Pokemon nearby comes running, which is a fast way to move in the awkward ones. Do not spread the flowers across the map. One big connected patch keeps both bees together and doubles the efficiency, and if it feels small after a week, add four more flowers on the edge, because Vespiquen prefers bigger areas and her trades improve.",
    steps: [
      'Place wildflowers on open ground and inspect a sparkling tile to confirm the passive honey drop works.',
      'Craft a Pretty Flower Bed habitat with exactly four wildflowers in a tight two-by-two square.',
      'Wait for Combee to move in, then collect the honey jars it drops every few hours from the Litter specialty.',
      'Expand the bed to eight connected wildflowers so Vespiquen joins the same patch.',
      'Trade three honey to Vespiquen once a day for one rotating piece of patterned furniture.',
      'Invite a Pokemon with the Gather specialty into the patch and put a flag in the middle so it stays put and collects the drops for you.',
      'Check the patch in different weather, because sparkles and litter happen more in sunshine, and keep the flowers in one connected block.',
    ],
    recommended_setup: [
      'A Pretty Flower Bed habitat, which is the piece that pulls the bees in.',
      'Four wildflowers as the minimum, eight for the full Vespiquen setup.',
      'A Pokemon with the Gather specialty, so the collection is genuinely automatic.',
      'A flag placed inside the patch, to keep the Gatherer from wandering off.',
    ],
    common_mistakes: [
      'Scattering single wildflowers across the map instead of one connected patch.',
      'Stopping at four flowers and wondering why the daily trade never starts.',
      'Putting the Gatherer in the patch without a flag, so it wanders away from the drops.',
      'Checking only once a day, when sparkles and litter are more frequent in sunny weather.',
    ],
    faqs: [
      {
        question: 'How do I get an automatic honey farm in Pokemon Pokopia?',
        answer: 'Craft a Pretty Flower Bed with four wildflowers in a two-by-two square for Combee, expand it to eight connected wildflowers so Vespiquen joins, and add a Pokemon with the Gather specialty to collect the drops.',
      },
      {
        question: 'How many wildflowers do I need?',
        answer: 'Four connected wildflowers for the Combee base, and eight connected wildflowers for the full setup where Vespiquen joins and starts the daily trades.',
      },
      {
        question: 'What does Vespiquen give me?',
        answer: 'One rotating piece of furniture with a special pattern for every three honey you hand over, once a day. Those pieces raise Pokemon comfort and sell for good resources.',
      },
      {
        question: 'Does the Gather specialty Pokemon really collect the honey?',
        answer: 'Yes. A Pokemon with the Gather specialty in the same flower area automatically picks up the dropped honey and the sparkling jars, so everything is already stacked when you return.',
      },
      {
        question: 'Does weather affect honey production?',
        answer: 'Yes. The published guide notes that sparkles and litter happen more in sunny weather, so it is worth checking the patch at different times of day and against the forecast.',
      },
    ],
    data_status_note:
      'Nintendo publishes no honey guide, so this page is labelled community-confirmed. The flower counts, the bee species, the daily trade and the Gather specialty all come from a community guide read on December 17, 2026.',
    sources: [sourceHoney],
    game_version:
      'Pokemon Pokopia, community guide updated March 23, 2026, read December 17, 2026',
    related_pokedex: ['combee', 'vespiquen', 'snorlax', 'hoppip', 'ditto'],
    confirmed_context: [
      'The community guide states that wildflowers placed on the ground randomly sparkle after a while, and that inspecting a sparkling tile gives a jar of honey.',
      'It states that a Pretty Flower Bed habitat built with exactly four wildflowers in a tight two-by-two square attracts Combee, whose Litter specialty drops extra honey jars inside the habitat every few hours.',
      'It states that expanding the bed to eight connected wildflowers in any connected shape brings Vespiquen in the same day.',
      'It states that every day you can hand Vespiquen exactly three honey and receive one rotating piece of furniture with a special pattern, and that those items boost Pokemon comfort and sell for good resources.',
      'It states that a Pokemon with the Gather specialty in the same flower area automatically picks up the dropped honey and sparkling jars, and recommends putting a flag in the middle of the patch so the Gatherer stays put.',
      'It states that sparkles and litter happen more in sunny weather, that honey can be used as a gift to raise friendship quickly, and that one big connected patch is more efficient than flowers spread across the map.',
    ],
    editorial_limits: [
      'Nintendo publishes no honey guide, so the whole setup is community-sourced and labelled community-confirmed.',
      'The source gives hours of a day for the Combee drops rather than a fixed timer, and no source gives a drop rate per sparkle.',
      'The source says the collection is already implemented, but the exact drop rate is not published, so no numbers are claimed here.',
      'The claim that a jar of honey near a house draws nearby Pokemon is community advice about gifting, not a published mechanic.',
    ],
    source_notes: [
      'The community honey farm guide was read on December 17, 2026 and is rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------- treasure and Starmie

guides.push(
  makeGuide({
    id: 'guid331',
    title: 'Treasure Maps in Pokemon Pokopia: The Bubbly Basin Hunt',
    slug: 'treasure-maps-in-pokemon-pokopia-bubbly-basin-hunt',
    seo_keyword: 'pokemon pokopia treasure map locations',
    seo_title: 'Treasure Maps in Pokemon Pokopia: Bubbly Basin Hunt',
    seo_description:
      'Treasure Maps in Pokemon Pokopia hide in yellow glowing blocks in Bubbly Basin. Here is how they spawn and how the six Pokeballs bring Starmie.',
    image_alt:
      'Treasure map guide illustration: a yellow glowing block being smashed in an underwater region with a map and a Pokeball',
    answer:
      'Treasure Maps in Pokemon Pokopia hide in yellow glowing blocks in Bubbly Basin, and the six Pokeballs they mark spawn Starmie on the Cerulean City pedestals.',
    content:
      "The Treasure Maps are one of the more rewarding puzzles in the Bubbly Basin, and they exist for a reason that is bigger than treasure. Collect all six special Pokeballs and Starmie spawns, which is the signature Pokemon of the region.\n\nThe maps are not lying around in the open. They spawn as hidden loot inside blocks that glow with a yellow aura, and you take them with Rock Smash. The catch is that spawns are not guaranteed. The same glowing blocks can also drop Mew mural pieces, relics, fossils or other collectibles, so you may have to crack open several before a map appears.\n\nThe important thing to know is that you do not need the maps to get the reward. Every special Pokeball can be found by exploring directly at any time, because the maps only point the way. If you are short on time, there is a second route: photograph an item you already own, go to a friend’s game or a Cloud Island, and print a copy with the 3D Printer. That shortcut works well when you already have one of the Pokeballs and need duplicates, but there is a catch worth planning around. Each pedestal needs a distinct ball type, so you cannot print six copies of the same one.\n\nThe six maps each lead to a specific Pokeball hidden somewhere in the region. Place all six on the pedestals in front of the Cerulean City gym building and Starmie spawns. The guide also gives the order of approach for a clean run: tackle the maps in order of proximity rather than number. Maps 3 and 6 are the simplest to grab, because both locations are tied to obvious landmark buildings, the gym and the Southern Gate house. Maps 1 and 4 involve breaking specific hidden walls or rocks, so bring plenty of tools before heading in. Map 5 is the one that trips people up most often, because the Tall Grass patch north of Bill’s House looks like background scenery rather than a treasure location, and the instruction there is to dig straight down.\n\nIf you are struggling to find glowing blocks, the advice is to run through the main paths of each sub-area methodically. Blocks respawn over time, so revisiting areas after building or exploring elsewhere can surface new ones.\n\nOne limit is worth stating plainly. The source page carries a full table of the six pedestal solutions, but that table does not load in the page text, so this guide does not publish a location for each individual Pokeball. What is published here is how the system works, which maps are the easiest, and the fact that the Pedestal method is the only reliable route to Starmie, because Starmie does not appear through standard habitat exploration.",
    steps: [
      'Explore Bubbly Basin and look for blocks with a yellow aura, because the Treasure Maps spawn as hidden loot inside them.',
      'Use Rock Smash to open the glowing blocks, and keep opening them when the drop is not a map, since the same blocks also hold murals, relics and fossils.',
      'Follow the map to its special Pokeball, or find that ball by exploring directly, since the map only points the way.',
      'Take the easiest maps first: 3 and 6 point at the landmark buildings, the gym and the Southern Gate house.',
      'Bring tools for maps 1 and 4, which involve breaking specific hidden walls or rocks, and dig straight down at the Tall Grass north of Bill\'s House for map 5.',
      'Place all six distinct Pokeballs on the pedestals in front of the Cerulean City gym building to trigger the Starmie spawn.',
      'If a ball is missing, print a copy with the 3D Printer from a photo taken on a friend\'s island or a Cloud Island, remembering that each pedestal needs a different ball type.',
    ],
    recommended_setup: [
      'Rock Smash for the glowing blocks, which is the only way to open them.',
      'Extra tools for the maps that need hidden walls or rocks broken.',
      'A photo of one Pokeball if you intend to use the 3D Printer for duplicates.',
    ],
    common_mistakes: [
      'Assuming a glowing block that drops a relic was empty, when the same block can hold a map.',
      'Printing six copies of one Pokeball, when each pedestal needs a distinct type.',
      'Looking for Starmie in a habitat, because Starmie does not appear through standard exploration.',
      'Spreading the search over one pass, when blocks respawn and a methodical sweep of each sub-area finds more.',
    ],
    faqs: [
      {
        question: 'How do I find Treasure Maps in Pokemon Pokopia?',
        answer: 'They spawn as hidden loot inside blocks that glow with a yellow aura, and you take them with Rock Smash. Spawns are not guaranteed, so you may need to open several glowing blocks before a map appears.',
      },
      {
        question: 'Do I need the Treasure Maps to get Starmie?',
        answer: 'No. Every special Pokeball can be found by exploring directly at any time, and the maps only point the way. Starmie itself still requires the pedestal method.',
      },
      {
        question: 'How do I spawn Starmie in Bubbly Basin?',
        answer: 'Place all six special Pokeballs on the pedestals in front of the Cerulean City gym building. Starmie does not appear through standard habitat exploration, so this is the only reliable route.',
      },
      {
        question: 'Can I use the 3D Printer for the Pokeballs?',
        answer: 'You can print a copy of a ball you already have, from a photo taken on a friend\'s island or a Cloud Island, but each of the six pedestals needs a distinct ball type, so six copies of the same one will not work.',
      },
      {
        question: 'Which Treasure Maps are the easiest?',
        answer: 'Maps 3 and 6, because their locations are tied to obvious landmark buildings. Maps 1 and 4 need hidden walls or rocks broken, and map 5 is the one people miss, because the Tall Grass north of Bill\'s House has to be dug straight down.',
      },
    ],
    data_status_note:
      'Nintendo publishes no Treasure Map list, so this page is labelled community-confirmed. The spawn method, the six-map structure and the Starmie pedestal trigger come from a community guide read on December 17, 2026, and the guide\'s own per-pedestal solution table does not load in the page text, so no per-ball location is claimed here.',
    sources: [sourceTreasure, sourceBubblyBasin, sourcePrinter],
    game_version:
      'Pokemon Pokopia Bubbly Basin DLC, community guide updated August 8, 2026 and read December 17, 2026',
    related_pokedex: ['starmie', 'shellder', 'clefairy', 'gastly'],
    confirmed_context: [
      'The community guide states that there are six Treasure Maps in Bubbly Basin, that each points to a special Pokeball sitting on a pedestal, and that collecting all six allows you to spawn Starmie.',
      'It states that the maps spawn as hidden loot inside blocks that glow with a yellow aura and are taken with Rock Smash, that spawns are not guaranteed, and that the same blocks can also drop Mew mural pieces, relics, fossils and other collectibles.',
      'It states that you do not need the maps themselves to collect the rewards, that every special Pokeball can be found through direct exploration at any time, and that the maps only point the way.',
      'It states that you place all six Pokeballs on the pedestals in front of the Cerulean City gym building to trigger the Starmie spawn, and that Starmie does not appear through standard habitat exploration.',
      'It states that the fastest approach is to tackle the maps in order of proximity, that maps 3 and 6 are tied to obvious landmark buildings, the gym and the Southern Gate house, that maps 1 and 4 involve breaking specific hidden walls or rocks, and that map 5 is at the Tall Grass patch north of Bill\'s House where you dig straight down.',
      'It states that the 3D Printer shortcut works when you already have one Pokeball and need duplicates, but that each pedestal requires a distinct ball type, so you cannot print six copies of the same one.',
      'It states that blocks respawn over time and that revisiting areas can surface new ones, and that running the main paths of each sub-area methodically is the way to find glowing blocks.',
    ],
    editorial_limits: [
      'Nintendo publishes no Treasure Map list, so the page is labelled community-confirmed.',
      'The source page carries a table of the six pedestal solutions, and that table does not load in the page text, so this guide publishes no location for each individual Pokeball.',
      'No source publishes a spawn rate for the glowing blocks or a guaranteed number of blocks per map.',
      'The claim that the maps point to balls that can also be found directly is stated by the source, and it is the reason the 3D Printer route works.',
    ],
    source_notes: [
      'The community Treasure Map guide and the Bubbly Basin habitat guide were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
      'The missing solution table is reported on the page rather than filled in from another source.',
    ],
  }),
)

// ------------------------------------------------------------------- the settings

guides.push(
  makeGuide({
    id: 'guid332',
    title: 'Best Settings in Pokemon Pokopia',
    slug: 'best-settings-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia best settings',
    seo_title: 'Best Settings in Pokemon Pokopia',
    seo_description:
      'The best settings in Pokemon Pokopia, with the two changes that matter most: Move Wheel Controls on Release Button and Camera Auto-Adjust on.',
    image_alt:
      'Settings guide illustration: the in-game settings menu with the game, camera and sound sections',
    answer:
      'The best settings in Pokemon Pokopia are Text Speed on Fast, Move Wheel Controls on Release Button and Camera Auto-Adjust on for centered album photos.',
    content:
      "Pokemon Pokopia hides its settings behind one button, and the menu holds three sections: Game, Camera and Sound. Most players skip past it and leave a few options on their defaults that quietly cost them time. The guide’s advice is to open it once at the start of a session and confirm the few that matter.\n\nThe settings live under the Plus button, which opens the Pokedex Menu, and Settings sits inside it. You can come back at any time during play, which matters when you are switching between exploration and building.\n\nIn the Game section, two options have a clear recommendation and the rest are preference. Text Speed should be on Fast, which fills the text box instantly and skips the manual A presses, and that is the single change that makes the most dialogue move faster. Move Wheel Controls should be set to Release Button, which makes switching moves faster. Communication Wheel should be set to Press A, which prevents accidental messages, and Mouse Mode should be on, because it gives precise block placement while building. Controller Rumble, Run and Jump Controls and Button Assignments are left to you, with the note that the default is B to run and R to jump.\n\nThe Camera section is mostly preference too, with one exception. Camera Auto-Adjust should be on. When it is active, the camera repositions itself to keep a Pokemon centered in frame, which matters when you are trying to photograph a specific Pokemon for the Album Collection, because hunting one down is already slow and a camera that drifts away mid-shot makes it worse. Camera Speed is best adjusted one step at a time rather than jumping between the extremes, and the vertical and horizontal inversion options, the camera distance that controls Ditto’s distance in selfie mode and the camera speed scale are all left to you.\n\nThe Sound section is three sliders, Background Music, Sound Effects and Pokemon Cries, each on a scale from zero to ten. There is no mechanical advantage to any level, so set them for where you are playing, docked in a living room or handheld with headphones.\n\nThere is one thing the menu does not have. Pokemon Pokopia has no manual graphics settings, and the game runs at its best available output by default. On the Nintendo Switch 2 the built-in display runs at 1080p and supports frame rates up to 120 fps, so the game is already at its highest quality without any adjustment. For the best visual result, docked mode takes full advantage of that on a larger screen. Because graphics cannot be changed, there is also no risk of accidentally lowering the quality.",
    steps: [
      'Press the Plus button while playing to open the Pokedex Menu, then choose Settings.',
      'Set Text Speed to Fast, so dialogue fills the text box instantly and skips the manual confirmations.',
      'Set Move Wheel Controls to Release Button and the Communication Wheel to Press A, which speeds up move switching and stops accidental messages.',
      'Turn Mouse Mode on for precise block placement while you are building.',
      'Turn Camera Auto-Adjust on, so the camera keeps a Pokemon centered for album photos.',
      'Adjust the sound sliders for where you are playing, remembering that no volume level has a mechanical advantage.',
      'Leave the graphics alone, because the game has no graphics menu and already runs at its best output.',
    ],
    recommended_setup: [
      'The settings menu opened once at the start of a session, before you head out to build.',
      'Text Speed on Fast, which is the change with the biggest effect on how fast the game reads.',
      'Camera Auto-Adjust on for album photos of a specific Pokemon.',
    ],
    common_mistakes: [
      'Looking for a graphics menu, when the game has none and runs at its best output by default.',
      'Leaving the Communication Wheel on a hold setting and sending accidental messages.',
      'Jumping the camera speed between the extremes instead of stepping one notch at a time.',
      'Setting Mouse Mode off and losing precision while placing blocks.',
    ],
    faqs: [
      {
        question: 'How do I open the settings in Pokemon Pokopia?',
        answer: 'Press the Plus button while playing to open the Pokedex Menu and choose Settings. The menu holds three sections, Game, Camera and Sound, and you can return to it at any time during a session.',
      },
      {
        question: 'What are the two settings worth changing first?',
        answer: 'Text Speed on Fast, which fills the text box instantly and skips manual confirmations, and Camera Auto-Adjust on, which keeps a Pokemon centered in frame when you are photographing it for the Album Collection.',
      },
      {
        question: 'Does Pokemon Pokopia have graphics settings?',
        answer: 'No. There is no manual graphics menu, and the game runs at its best available output by default, which on the Nintendo Switch 2 means 1080p with frame rates up to 120 fps.',
      },
      {
        question: 'Should I use Mouse Mode?',
        answer: 'Yes, for building. It gives precise block placement, which is the practical difference while you are placing blocks by hand.',
      },
      {
        question: 'Is there a best sound setting?',
        answer: 'No. Background Music, Sound Effects and Pokemon Cries all run from zero to ten and none of the levels gives a mechanical advantage, so set them for whether you are docked or playing handheld.',
      },
    ],
    data_status_note:
      'Nintendo publishes no settings reference, so this page is labelled community-confirmed. Every option and its recommended value comes from a community guide read on December 17, 2026.',
    sources: [sourceSettings],
    game_version:
      'Pokemon Pokopia, community guide updated March 23, 2026, read December 17, 2026',
    related_pokedex: ['ditto'],
    confirmed_context: [
      'The community guide states that the settings are reached with the Plus button, which opens the Pokedex Menu, and that the menu houses three categories: Game, Camera and Sound.',
      'It states that Text Speed should be set to Fast, which fills the text box instantly and skips manual A presses.',
      'It states that Move Wheel Controls should be set to Release Button for faster move switching, the Communication Wheel should be set to Press A to prevent accidental messages, and Mouse Mode should be on for precise block placement.',
      'It states that Camera Auto-Adjust should be on, because the camera automatically repositions to keep a Pokemon centered in frame, which matters for photographing Pokemon for the Album Collection.',
      'It states that Controller Rumble, Run and Jump Controls, Button Assignments, the camera inversion options, camera speed, camera distance and the three sound sliders are personal preference, and that the default run and jump controls are B and R.',
      'It states that the game has no manual graphics settings menu, that it runs at its best available output by default, and that on the Nintendo Switch 2 the display runs at 1080p with frame rates up to 120 fps, with docked mode recommended.',
    ],
    editorial_limits: [
      'Nintendo publishes no settings reference, so the page is labelled community-confirmed.',
      'The display resolution and frame rate are the guide\'s own figures for the Nintendo Switch 2 and are not confirmed by an official Nintendo page.',
      'No source states whether the settings apply per save file or per console.',
      'The recommendation to open the settings at the start of a session is general advice from the source rather than a requirement.',
    ],
    source_notes: [
      'The community settings guide was read on December 17, 2026 and is rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ---------------------------------------------------------------- hidden furniture

guides.push(
  makeGuide({
    id: 'guid333',
    title: 'Hidden Furniture and Comfy Level in Pokemon Pokopia',
    slug: 'hidden-furniture-and-comfy-level-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia hidden furniture',
    seo_title: 'Hidden Furniture and Comfy Level in Pokemon Pokopia',
    seo_description:
      'Hidden furniture in Pokemon Pokopia is what your Pokemon actually use: relaxation items raise Comfy Level, and toys trigger the Photo Ops you can capture.',
    image_alt:
      'Hidden furniture guide illustration: a Pokemon napping on a bed beside a campfire and a pinwheel in a habitat',
    answer:
      'Hidden furniture in Pokemon Pokopia is what your Pokemon actually use: relaxation items like beds and chairs raise Comfy Level, and toys trigger the Photo Ops.',
    content:
      "Your Pokemon interact with the furniture you place, and the interactions only become visible when you give them the right pieces. A chair a Pokemon sits on is the obvious version. The good ones stay hidden until the setup is right.\n\nThe reason it matters is the Comfy Level. Furniture is not decoration. When a Pokemon uses the right piece, the habitat’s comfort rises, and higher comfort means happier Pokemon, more visitors and easier recruitment. Some setups also trigger special Photo Ops, which pop up as a notification and can be captured for the Highlight Reel.\n\nThe base rule is simple. Every house or block needs at least three furniture pieces before a Pokemon moves in and starts interacting with them. Then reach for the Relaxation items first, because they directly boost Comfy Level when a Pokemon uses them: beds for naps, tables for meals, chairs as favorite spots. Mix in utility pieces like storage, but prioritise the ones with clear Relaxation or Decoration tags, and read the item description before you place it so you know what it actually adds.\n\nThe toys are where the moments are. Pinwheels, toy blocks and punching bags are fully interactable, and Pokemon will spin them, push them or practise with them, which produces the spontaneous animations that make a build feel alive. Place a Punching Bag and certain Pokemon start training montages, and a pinwheel gets spun for fun. Scatter a few around the habitats and the interactions stack up.\n\nThat is also where the Photo Ops come in. A notification appears when the conditions line up, a yellow border highlights the scene, and you grab the camera. The furniture guide lists seven of them: Toasty Warm by the Campfire with a Campfire, Spacious Slumber Party with a straw bed, Nothing Like a Quick Dip with a Sprinkler, Sweet Dreams with a Mossy Pillow and a pile of Moss, Fun in the Sand with a sand pit, Punching Past the Sound Barrier with a Punching Bag, and Open It Up and Boo with a Boo-in-the-Box. A separate community guide carries the wider list, twenty-three Photo Ops in total, including several that need no furniture at all.\n\nThree habits make the triggers happen more often. Keep habitats small at first so Pokemon stay close to the furniture, add multiple Relaxation pieces so the Comfy Level rises faster, and if a Photo Op notification appears but you miss the shot, reload the area or wait a bit, since the scene does not always wait for you. You can also 3D print extras of key items such as campfires or beds, so you never run out.",
    steps: [
      'Place at least three furniture pieces in a house or block, because that is the minimum before a Pokemon moves in and starts using them.',
      'Lead with Relaxation items such as beds, chairs, tables and sofas, which raise the habitat Comfy Level directly when a Pokemon uses them.',
      'Check the item description before placing anything, so you know whether it carries a Relaxation or Decoration tag.',
      'Add interactable toys, a Punching Bag, pinwheels or toy blocks, so Pokemon produce their own animations.',
      'Keep habitats compact at first, so Pokemon stay close to the furniture and trigger the interactions more often.',
      'Watch for the Photo Op notification, then open the in-game camera and capture the highlighted scene before it passes.',
      'If a notification is missed, reload the area or wait, and print extra campfires or beds with the 3D Printer when you run out.',
    ],
    recommended_setup: [
      'Three or more furniture pieces per house or block.',
      'Relaxation items with a clear Relaxation or Decoration tag as the first thing you place.',
      'One or two toys, such as a Punching Bag or a pinwheel, in every habitat you want to feel alive.',
      'A compact habitat layout, so Pokemon stay near the furniture.',
    ],
    common_mistakes: [
      'Filling a house with storage and nothing else, because utility pieces do not raise the Comfy Level the way relaxation items do.',
      'Placing one piece and waiting for interactions, when three is the published minimum.',
      'Missing a Photo Op notification and assuming it will come back, because most of these scenes are one-time.',
      'Taking the photo with the console screenshot button instead of the in-game camera.',
    ],
    faqs: [
      {
        question: 'What is hidden furniture in Pokemon Pokopia?',
        answer: 'It is the furniture your Pokemon actually use rather than just look at. Beds, chairs and tables raise the habitat Comfy Level, and toys such as the Punching Bag, pinwheels and toy blocks produce the interactions and Photo Ops.',
      },
      {
        question: 'How many furniture pieces do I need for a Pokemon to move in?',
        answer: 'At least three furniture pieces in a house or block. After that they start using what is around them on their own.',
      },
      {
        question: 'What raises Comfy Level fastest?',
        answer: 'Relaxation items used by the Pokemon, such as beds, chairs, tables and sofas. Adding several of them pushes the Comfy Level up faster than spreading the same number of pieces around.',
      },
      {
        question: 'Which furniture triggers a Photo Op?',
        answer: 'The furniture guide lists a campfire, a straw bed, a sprinkler, a pile of moss, a sand pit, a punching bag and a Boo-in-the-Box. A second community guide lists the wider set, twenty-three in total, including several that need no furniture.',
      },
      {
        question: 'Can I get more campfires and beds?',
        answer: 'Yes, with the 3D Printer. Photograph one and print copies, which is useful when several habitats need the same trigger item.',
      },
    ],
    data_status_note:
      'Nintendo publishes no furniture or comfort reference, so this page is labelled community-confirmed. The three-piece minimum, the Relaxation and Decoration tags, the Comfy Level effect and the six furniture Photo Ops come from a community guide read on December 17, 2026.',
    sources: [sourceFurniture, sourcePhotoOps, sourcePrinter],
    game_version:
      'Pokemon Pokopia, community guides updated March 23, 2026 and April 3, 2026, both read December 17, 2026',
    related_pokedex: ['drifloon', 'bulbasaur', 'machoke', 'larvitar', 'vespiquen', 'combee'],
    confirmed_context: [
      'The community guide states that placing the right pieces makes Pokemon use furniture on their own, which raises the Comfy Level in habitats, and that higher comfort means happier Pokemon, more visitors and easier recruitment.',
      'It states that every house or block needs at least three furniture pieces for a Pokemon to move in and start interacting, and that Relaxation items such as beds, chairs and sofas boost Comfy Level directly.',
      'It states that items should be checked for Relaxation or Decoration tags before they are placed.',
      'It states that pinwheels, toy blocks and punching bags are fully interactable, that Pokemon spin, push or practise with them, and that a Punching Bag can start a training montage.',
      'It lists seven Photo Ops tied to furniture: Toasty Warm by the Campfire, Spacious Slumber Party, Nothing Like a Quick Dip, Sweet Dreams with a Mossy Pillow, Fun in the Sand, Punching Past the Sound Barrier and Open It Up and Boo.',
      'It states that habitats should be kept small at first so Pokemon stay close to the furniture, that multiple Relaxation pieces push the Comfy Level faster, and that a missed Photo Op notification can be recovered by reloading the area or waiting.',
      'The separate Photo Ops guide states that a photo op fires once only, that the Switch screenshot button does not register it, and that the in-game camera must be used.',
    ],
    editorial_limits: [
      'Nintendo publishes no furniture or comfort reference, so the page is labelled community-confirmed.',
      'Two community guides list the Photo Ops differently, one with the furniture-tied moments and one with the full list of twenty-three, and both are described here rather than merged.',
      'No source publishes the Comfy Level numbers, the thresholds or how a level translates into visitors or recruitment.',
      'The claim that reloading the area can bring back a missed Photo Op is community advice and is not a published guarantee.',
    ],
    source_notes: [
      'The community hidden furniture guide and the Photo Ops guide were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// -------------------------------------------------------------------- Photo Ops

guides.push(
  makeGuide({
    id: 'guid334',
    title: 'Photo Ops in Pokemon Pokopia: Every Highlight Reel Moment',
    slug: 'photo-ops-in-pokemon-pokopia-highlight-reel',
    seo_keyword: 'pokemon pokopia photo ops',
    seo_title: 'Photo Ops in Pokemon Pokopia: Highlight Reel',
    seo_description:
      'Every confirmed Pokemon Pokopia Photo Op, the furniture and Pokemon that trigger each one, the photo frame rewards and the ones that need story progress.',
    image_alt:
      'Photo Ops guide illustration: a camera framing a highlighted Pokemon scene with a photo frame reward',
    answer:
      'Pokemon Pokopia Photo Ops are one-time scripted scenes that notify you when they happen, and the in-game camera files each capture in the Highlight Reel.',
    content:
      "Photo Ops are the game’s scripted moments, and they are the part of the camera system that is not just a snapshot. When one is about to happen, a notification appears in the top right of the screen telling you to get your camera. You pull out the camera with the Minus button on the left Joy-Con, follow the on-screen arrows toward the interaction, and a border appears around the Pokemon at the center of the moment. Take the shot with the in-game camera and the photo op title flashes on screen and the image is filed into the Highlight Reel under the Collections menu.\n\nTwo rules matter more than the list. First, use the in-game camera, because the Switch’s own screenshot button does not register a photo op. Second, each Photo Op only triggers once. Miss the notification and that specific scripted moment will not come back, although you can still photograph your Pokemon freely at any time.\n\nYou cannot force most of them to fire, but you can stack the odds. A campfire sitting in a Pokemon’s habitat is far more likely to produce the Toasty Warm moment than one you have not placed yet, so placing the relevant items across your habitats before the notification has any chance to appear is the real strategy. Place multiple copies of key items such as campfires, perches and hot springs in different habitats, because more exposure means more chances.\n\nThe confirmed list is long, and it is worth reading as three groups. The furniture moments are Toasty Warm by the Campfire, Nothing Like a Quick Dip with a Sprinkler or Shower, Sweet Dreams with a Mossy Pillow, Fun in the Sand in a Sandbox, and Roost and Rest with a Flying-type on a Perch. The Pokemon pairs are Spacious Slumber Party with Pokemon napping together, Greetings from Beyond the Grave with a Ghost-type at a Gravestone, No My Horns Are Better with Heracross and Pinsir arguing near Graveler, and Martial Arts Training Montage with two Fighting-types sparring. The story ones are A Head Full of Blooming Flowers with Mosslax’s flowers blooming, which is locked until you complete Bleak Beach, and A Cook’s Gotta Eat Too, which triggers at the Rocky Ridges party.\n\nThe ones worth planning around need a specific item or a pair of Pokemon living in your town together. Open It Up and Boo needs the Boo-in-the-Box, a Lost Relic of size L found out in the world rather than crafted, and it rewards the Keep Out photo frame. Greetings from Beyond the Grave needs a Gravestone in a habitat where Ghost-type live, and Gastly is confirmed to trigger it. No My Horns Are Better needs both Heracross and Pinsir living in your Pokopia at the same time. Step Right Up Step Right Up needs a Pokemon with the Trade specialty at a Register, and The Skyland Specialists needs Tinkmaster and Conkeldurr interacting.\n\nYour completed work is in the Highlight Reel, which is a tab in the Collections menu reached with the Plus button and the Collection treasure chest. Every captured photo op has a pink camera icon in the bottom left corner to mark it. The album does have a storage limit, but photos can be exported to the Switch system gallery from inside the album, so you can clear space without losing your Highlight Reel shots permanently.",
    steps: [
      'Build varied habitats early, with campfires, perches, hot springs and sprinklers placed before you go looking for the notifications.',
      'Watch for the Get your camera notification in the top right corner of the screen.',
      'Open the in-game camera with the Minus button and follow the on-screen arrows to the interaction, using the Switch screenshot button instead will not register it.',
      'Frame the highlighted Pokemon and take the shot, so the photo op title flashes and the image is filed into the Highlight Reel.',
      'House the required pairs together, so Heracross and Pinsir, Hitmonchan and Hitmonlee, Tinkmaster and Conkeldurr and the Ghost-types can find each other.',
      'Pick up the Boo-in-the-Box, a Lost Relic of size L found in the world rather than crafted, and place it where a Pokemon can reach it.',
      'Progress the main story, since Bleak Beach and the Rocky Ridges party gate two of the Photo Ops.',
      'Check the Highlight Reel through the Plus button, the Collection treasure chest and the Highlight Reel tab, and export shots to the system gallery to free album space.',
    ],
    recommended_setup: [
      'Multiple copies of the key trigger items, a campfire, a perch, a hot spring and a sprinkler, spread across different habitats.',
      'A Gravestone in a Ghost-type habitat.',
      'Heracross and Pinsir living in the same town, and a Fighting-type pair for the sparring montage.',
      'Story progress past Bleak Beach, and a trip to the Rocky Ridges party.',
    ],
    common_mistakes: [
      'Taking the shot with the console screenshot button, which does not register the Photo Op.',
      'Expecting a missed Photo Op to come back, because each one triggers only once.',
      'Looking for the Boo-in-the-Box in the crafting menu, when it is a Lost Relic found in the world.',
      'Hunting for A Head Full of Blooming Flowers before finishing Bleak Beach, because it is story-locked.',
    ],
    faqs: [
      {
        question: 'What are Photo Ops in Pokemon Pokopia?',
        answer: 'They are curated, one-time interactions between your Pokemon and specific items or each other. A notification tells you one is happening, and capturing it with the in-game camera files it in the Highlight Reel.',
      },
      {
        question: 'How do I capture a Photo Op?',
        answer: 'Open the camera with the Minus button, follow the on-screen arrows to the interaction, frame the highlighted Pokemon and take the shot. The Switch screenshot button does not register it.',
      },
      {
        question: 'Can I replay a Photo Op if I miss it?',
        answer: 'No. Each Photo Op triggers once, so a missed notification means that specific scripted moment is gone, though you can still photograph your Pokemon freely.',
      },
      {
        question: 'Which Photo Ops need story progress?',
        answer: 'A Head Full of Blooming Flowers needs Mosslax\'s flowers to bloom and is locked until you complete the Bleak Beach storyline, and A Cook\'s Gotta Eat Too triggers at the Rocky Ridges party.',
      },
      {
        question: 'Where do I see my captured Photo Ops?',
        answer: 'In the Highlight Reel tab of the Collections menu, reached with the Plus button and then the Collection treasure chest. Captured photos carry a pink camera icon in the bottom left corner.',
      },
    ],
    data_status_note:
      'Nintendo publishes no Photo Op list, so this page is labelled community-confirmed. The trigger conditions, the one-time rule, the camera requirement, the Highlight Reel location and the story gates come from a community guide read on December 17, 2026.',
    sources: [sourcePhotoOps, sourceFurniture],
    game_version:
      'Pokemon Pokopia, community guide updated April 3, 2026 and March 23, 2026, both read December 17, 2026',
    related_pokedex: [
      'hitmonchan',
      'hitmonlee',
      'hitmontop',
      'tinkatuff',
      'conkeldurr',
      'heracross',
      'pinsir',
      'jigglypuff',
      'meowth',
      'gastly',
      'gengar',
    ],
    confirmed_context: [
      'The community guide states that Photo Ops are scripted one-time moments, that a notification appears in the top right corner reading Get your camera, and that the in-game camera is opened with the Minus button on the left Joy-Con.',
      'It states that using the Switch built-in screenshot feature instead of the in-game camera does not register the photo op, and that each Photo Op only triggers once.',
      'It states that most Photo Ops cannot be forced on demand and that placing the relevant items, and multiple copies of key items such as campfires, perches and hot springs, increases the chance of the notification firing.',
      'It lists the confirmed Photo Ops with their requirements, including Toasty Warm by the Campfire, Spacious Slumber Party, Greetings from Beyond the Grave with a Ghost-type at a Gravestone, Nothing Like a Quick Dip with a Sprinkler or Shower, Sweet Dreams with a Mossy Pillow, Punching Past the Sound Barrier, Open It Up and Boo, No My Horns Are Better with Heracross and Pinsir near Graveler, Martial Arts Training Montage with two Fighting-types, Step Right Up Step Right Up with the Trade specialty at a Register, The Skyland Specialists, A Head Full of Blooming Flowers and A Cook\'s Gotta Eat Too.',
      'It states that Open It Up and Boo requires the Boo-in-the-Box, a Lost Relic item of size L found in the world rather than crafted, and rewards the Keep Out photo frame.',
      'It states that A Head Full of Blooming Flowers is story-locked until the Bleak Beach storyline is completed, and that A Cook\'s Gotta Eat Too triggers at the Rocky Ridges party.',
      'It states that captured Photo Ops are stored in the Highlight Reel section of the Collections menu, reached with the Plus button and the Collection treasure chest, that each carries a pink camera icon, and that photos can be exported to the Switch system gallery from inside the album.',
    ],
    editorial_limits: [
      'Nintendo publishes no Photo Op list, so the page is labelled community-confirmed.',
      'The guide gives the confirmed list as of its own update date, and new Photo Ops may appear in later patches, which the page does not claim to be exhaustive beyond that.',
      'Several entries have no confirmed reward, and this page does not invent one for them.',
      'The claim that placing more copies of an item raises the trigger chance is community advice about probability, and no source publishes a percentage.',
    ],
    source_notes: [
      'The community Photo Ops guide and the hidden furniture guide were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Dream Islands

guides.push(
  makeGuide({
    id: 'guid335',
    title: 'Dream Islands in Pokemon Pokopia: Dolls, Resources and Daily Rules',
    slug: 'dream-islands-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia dream islands',
    seo_title: 'Dream Islands in Pokemon Pokopia: Dolls and Rules',
    seo_description:
      'Dream Islands in Pokemon Pokopia are the daily resource hubs: how to unlock them with Drifloon, which doll opens which island, and the daily reset rules.',
    image_alt:
      'Dream Island guide illustration: Drifloon carrying a player toward a floating island with a doll and treasure chest',
    answer:
      'Dream Islands in Pokemon Pokopia are the daily resource hubs, reached by showing a Pokemon Doll to Drifloon, with one island type per day and a 5:00 AM reset.',
    content:
      "Dream Islands are randomly generated resource hubs, and they are the best way to gather materials daily without grinding your own island. Rare ores, Stardust and the other things that are hard to get at home all come from these floating islands.\n\nThe unlock is Drifloon. Head to the western beach of the Withered Wasteland early in the game, talk to Drifloon and unlock the Riding Warm Updrafts habitat, which needs three campfires. Once that habitat is finished, Drifloon joins you and can carry you to the islands.\n\nVisiting one takes a doll. You place a Pokemon Doll anywhere on your island, walk up to it and interact with it, and Drifloon appears and offers to take you to the matching island. The rule that governs everything is that you can only visit one type of Dream Island per real-world day. Once you pick a doll and fly there, that is your island type until the next reset.\n\nThe dolls map to the island types, and matching the doll to what you need is the whole trick. The Pikachu Doll opens the Ocean island with twine, sea glass fragments and seashells. The Eevee Doll opens the Wasteland island with Leppa Berry, vine rope and glowing mushrooms. The Clefairy Doll opens the Rock Peak island with cave mushrooms, copper ore and limestone. The Arcanine Doll opens the Volcanic island with iron ore, gold ore and glowing stone. The Dragonite Doll opens the Sky island with wastepaper, metal fragments and crystal fragments. The Ditto Doll and the Substitute Doll take you to a random one of those. Two more come from paid content: the Starmie Doll from the expansion opens the underwater island, and the Butterfree Doll from the Dazzling Decorations story opens Sweet Dream Island.\n\nFinding the dolls is its own hunt, and the base game has seven of them. Three are map pickups. The Eevee Doll is in the Withered Wastelands, the Pikachu Doll is on Bleak Beach and the Dragonite Doll is in the Sparkling Skylands. The other four are dug up with the Dowsing Machine: the Clefairy Doll and the Arcanine Doll in the Rocky Ridges at Palette Town levels three and four, and the Ditto Doll and the Substitute Doll from any area at levels seven and eight. The Starmie Doll needs the expansion at all, since it wants Bubbly Basin Environment Level three, Frillish’s request and a Dowsing Machine search. A Pokémon with the Search specialty finds buried dolls and hidden items faster than anything else you own.\n\nThe islands carry things you cannot get anywhere else. Stardust is sand that can be processed into Star Pieces, at 99 Stardust to a Star Piece, and a Star Piece given to a Pokemon in someone else’s town earns you a gift that brings that Pokemon into your own town when you use it. Cotton Spores are the event-exclusive item Hoppip asks for, and you can spend them at the Pokemon Center shop. Fossils, CDs and tapes in abandoned crates, relics and artifacts, and outfits and accessories all turn up there too.\n\nA rare few islands also hold a legendary. The two community sources disagree on the mapping, so both are published here. One guide says the three beasts roam the open fields of the Sky, Volcanic and Rock Peak islands, and that Mewtwo appears only on the most difficult and resource-rich islands. The other maps each beast to its own island, Suicune on the Wasteland island with the Eevee Doll, Raikou on the Ocean island with the Pikachu Doll and Entei on the Volcanic island with the Arcanine Doll, with Mewtwo on the Sky island via the Dragonite Doll. The second mapping is the more specific of the two and is the one the individual guide pages on this site use.\n\nUnder the second mapping the beasts are not on the surface. Each island except Rock Peak has a small chance of a legendary in the underground caves, so look for the two cave entrances near the central area and go down. Raikou and Mewtwo may need a prior story encounter before they will show up there, the spawn is random with a low probability, and if nothing appears you come back the next day with the same doll and try again. An unusual weather effect or a large boss-like shadow on the island is the sign that one is close.\n\nThe daily rules are what make it a routine. The layout and resources reset every 24 hours, and nothing new spawns until the next day, but you can fly back and forth to your chosen island as many times as you want in a day to drop off loot. There is no storage on the island, so go with an empty bag. Materials do not respawn on the same day, so gather everything before you leave. You can dismantle small structures for unique furniture, and Stardust hides in glowing spots and breakable rocks.",
    steps: [
      'Go to the western beach of the Withered Wasteland and talk to Drifloon.',
      'Unlock the Riding Warm Updrafts habitat, which needs three campfires, and the rebuild brings Drifloon into your village.',
      'Place a Pokemon Doll on your island, walk up to it and interact with it so Drifloon offers the trip.',
      'Pick the doll that matches what you need today, because you can only visit one island type per day.',
      'Bring an empty bag, since there is no storage on the island and you want every slot.',
      'Sweep the island before you leave, because materials do not respawn until the daily reset.',
      'Look for glowing spots and breakable rocks for Stardust, and 99 Stardust makes one Star Piece.',
      'Check the underground cave entrances near the island centre for a legendary, since that is where the beasts spawn.',
      'Come back the next day for a new layout, and use a Star Piece on a Pokemon in another town to bring it home.',
    ],
    recommended_setup: [
      'A Drifloon habitat built from three campfires at the western beach of the Withered Wasteland.',
      'The doll for the island you need today, kept where you can reach it easily.',
      'An empty bag, because there is no storage on the island.',
      'A goal for the trip, either materials for a habitat or Stardust toward a Star Piece.',
    ],
    common_mistakes: [
      'Taking a second doll on the same day and finding that the island type is locked to the first one.',
      'Filling your bag before the trip, so you cannot carry what you came for.',
      'Leaving materials behind because they will not respawn until tomorrow.',
      'Reading one source\'s legendary mapping as settled, when the two community guides disagree.',
    ],
    faqs: [
      {
        question: 'How do I unlock Dream Islands in Pokemon Pokopia?',
        answer: 'Through Drifloon. Head to the western beach of the Withered Wasteland, talk to Drifloon and unlock the Riding Warm Updrafts habitat, which needs three campfires.',
      },
      {
        question: 'Can I visit more than one Dream Island a day?',
        answer: 'One island type per day. Once you pick a doll and fly there, that is your island until the daily reset, though you can fly back and forth to the same island as many times as you want.',
      },
      {
        question: 'What is Stardust and what is a Star Piece?',
        answer: 'Stardust is sand found on the islands that can be processed into Star Pieces, and 99 Stardust makes one Star Piece. Give a Star Piece to a Pokemon in another town and it gives you a gift, and using that gift brings that Pokemon into your own town.',
      },
      {
        question: 'Which doll opens which island?',
        answer: 'The Pikachu Doll opens the Ocean island, the Eevee Doll the Wasteland, the Clefairy Doll Rock Peak, the Arcanine Doll the Volcanic island and the Dragonite Doll the Sky island. The Ditto and Substitute Dolls open a random one.',
      },
      {
        question: 'Where do I find the Pokemon Dolls?',
        answer: 'Three are map pickups, the Eevee Doll in the Withered Wastelands, the Pikachu Doll on Bleak Beach and the Dragonite Doll in the Sparkling Skylands. The rest are dug up with the Dowsing Machine, and a Pokemon with the Search specialty finds them faster.',
      },
      {
        question: 'Do the Dream Islands respawn every day?',
        answer: 'Yes. The layout and resources reset every 24 hours, and materials do not respawn within the same day, so gather everything before you head back.',
      },
    ],
    data_status_note:
      'Nintendo publishes no Dream Island reference, so this page is labelled community-confirmed. Two community guides were read on December 17, 2026, and they disagree on which island holds which legendary, so both mappings are published here.',
    sources: [sourceDreamIslands, sourceDreamIslandsGuide],
    game_version:
      'Pokemon Pokopia, community guides updated March 24, 2026 and December 12, 2026, both read December 17, 2026',
    related_pokedex: [
      'drifloon',
      'raikou',
      'entei',
      'suicune',
      'mewtwo',
      'pikachu',
      'eevee',
      'arcanine',
      'dragonite',
      'ditto',
      'starmie',
      'butterfree',
    ],
    confirmed_context: [
      'The community guide states that Drifloon is found at the western beach of the Withered Wasteland, that unlocking the Riding Warm Updrafts habitat requires three campfires, and that the finished habitat brings Drifloon into the village.',
      'It states that you place a Pokemon Doll anywhere on your island, interact with it, and Drifloon offers to take you to the corresponding Dream Island.',
      'It states that you can only visit one type of Dream Island per real-world day and that the choice stands until the daily reset, and that the layout and resources reset every 24 hours while nothing new spawns until the next day.',
      'It lists the doll and island pairing: Pikachu Doll for the Ocean island with twine, sea glass fragments and seashells; Eevee Doll for the Wasteland with Leppa Berry, vine rope and glowing mushrooms; Clefairy Doll for Rock Peak with cave mushrooms, copper ore and limestone; Arcanine Doll for the Volcanic island with iron ore, gold ore and glowing stone; Dragonite Doll for the Sky island with wastepaper, metal fragments and crystal fragments; Ditto and Substitute Dolls for random islands.',
      'It states that Stardust can be processed into Star Pieces at 99 Stardust each, and that giving a Star Piece to a Pokemon in someone else\'s town earns a gift which, once used, brings that Pokemon into your own town.',
      'It states that Cotton Spores are the event-exclusive item Hoppip asks for and can be spent at the Pokemon Center shop, and that fossils, CDs and tapes in abandoned crates, relics, artifacts and outfits are also found.',
      'The second guide states that the base game has seven dolls and five island types, that the expansion adds the Starmie Doll and the underwater island, and that the Butterfree Doll from the paid Dazzling Decorations story opens Sweet Dream Island.',
      'It states that three dolls are map pickups, the Eevee Doll in the Withered Wastelands, the Pikachu Doll on Bleak Beach and the Dragonite Doll in the Sparkling Skylands, and that the Clefairy, Arcanine, Ditto and Substitute Dolls are found with the Dowsing Machine, the first two in the Rocky Ridges and the last two in any area at higher Palette Town levels.',
      'It states that the Starmie Doll needs Bubbly Basin Environment Level three, Frillish\'s request and a Dowsing Machine search, and that a Pokemon with the Search specialty locates buried dolls and hidden items faster.',
      'It states that each island except Rock Peak has a small chance of a legendary in the underground caves, that the cave entrances sit near the central area, that Raikou and Mewtwo may need a prior story encounter, and that the spawn is random with a low probability.',
      'The two guides disagree on the legendary mapping: one places the three beasts in the open fields of the Sky, Volcanic and Rock Peak islands with Mewtwo on the hardest islands, the other maps Suicune to the Wasteland island, Raikou to the Ocean island, Entei to the Volcanic island and Mewtwo to the Sky island.',
      'It states that there is no storage on the island, that materials do not respawn on the same day, and that small structures can be dismantled for unique furniture.',
    ],
    editorial_limits: [
      'Nintendo publishes no Dream Island reference, so the page is labelled community-confirmed.',
      'The two community guides disagree on which island holds which legendary, and both mappings are published rather than one being chosen.',
      'Neither guide publishes a spawn rate for the legendary encounter or for Stardust.',
      'The island reset is given as every 24 hours by one guide and as a 5:00 AM reset by the other, and both are stated here.',
      'The Star Piece friendship effect is described by the community guides and is not confirmed by an official Nintendo page.',
    ],
    source_notes: [
      'Both community Dream Island guides were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
      'The disagreement between the two guides on the legendary mapping is reported on the page.',
    ],
  }),
)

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
  if (!guide.recommended_setup.length) throw new Error(`${guide.slug} needs recommended_setup`)
  if (!guide.common_mistakes.length) throw new Error(`${guide.slug} needs common_mistakes`)
  if (guide.data_status_note.length < 60) throw new Error(`${guide.slug} needs a longer data_status_note`)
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
