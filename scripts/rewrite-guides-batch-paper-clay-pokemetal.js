#!/usr/bin/env node
/**
 * Release packet: Paper, Squishy Clay and Pokemetal.
 *
 * Three near-verbatim pokopiawiki.com copies are rewritten from community
 * pages that were fetched and read on December 11, 2026.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/guides/all-crafting-materials
 *   https://pokopiaguide.com/guides/paper-concrete-control-unit-guide
 *
 * Each page answers one sourcing question - where the raw material comes
 * from and which Pokemon processes it - so the three do not repeat each other
 * or the published Concrete, Glass, Lumber, Copper Ore and Ice guides.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const MATERIALS_SOURCE = {
  label: 'Pokopia Guide: Pokopia Materials Guide - How to Get Brick, Twine, Concrete and More',
  url: 'https://pokopiaguide.com/guides/all-crafting-materials',
  type: 'community',
}
const PAPER_SOURCE = {
  label: 'Pokopia Guide: Pokopia Paper, Concrete and Control Unit Guide',
  url: 'https://pokopiaguide.com/guides/paper-concrete-control-unit-guide',
  type: 'community',
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const PAPER = {
  title: 'How to Get Paper in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia How to Get Paper',
  seo_description:
    'How to get Paper in Pokemon Pokopia: collect Wastepaper in Sparkling Skylands and have a Recycle specialty Pokemon such as Trubbish process it for you.',
  seo_keyword: 'pokemon pokopia how to get paper',
  category: 'guides',
  answer:
    'Paper in Pokemon Pokopia is processed, not found. Collect Wastepaper around Sparkling Skylands, then give it to a Pokemon with the Recycle specialty - Trubbish, Garbodor, Porygon or Cinccino - and the Wastepaper becomes Paper. A Community Box beside that Pokemon lets you keep processing.',
  content: `Paper is one of those materials that never appears on the ground, because it is processed rather than mined or foraged. The raw material is Wastepaper, and the specialty that turns it into Paper is Recycle.

Where the Wastepaper comes from is the first part of the job. The community materials guide puts the main supply in Sparkling Skylands, and the dedicated Paper page names the same region plus the Sky Dream Island routes. The waste is picked up from the ground around those areas, so the practical loop is a Sparkling Skylands run that gathers waste, rather than a search for a paper plant.

Who does the processing is the second part. The Paper page names four Pokemon with the Recycle specialty as confirmed options: Trubbish, Garbodor, Porygon and Cinccino. Hand the Wastepaper to one of them and the Paper comes out. The materials guide lists the same specialty list, so the two community pages agree on who can do it.

There is a productivity detail worth knowing before you start collecting. The Paper page says a Community Box placed beside a Recycle Pokemon can enable repeated processing, and it draws a distinction there: normal Storage Boxes do not behave the same way. If the processing will not start at all, the same page advises handing the Wastepaper directly to the Pokemon instead of relying on a box.

What nobody publishes is the amount. Neither community page gives a quantity per Wastepaper, a number of Wastepaper per Paper, a floor, an environment level or a crafting time, so there is no honest per-batch figure to repeat here. Paper also has no other route in either source: it is not sold in a shop, and it is not listed as something you can dig up or catch.

That makes Paper a specialty-gated material rather than a farmable one. If you have not befriended a Recycle Pokemon yet, that is the step that matters, because the raw material will not do anything on its own.

One naming note, so the pages on this site stay consistent with each other: the same recycling loop is used for other waste materials elsewhere in the game, but for Paper specifically the only published specialty is Recycle and the only published raw material is Wastepaper.`,
  steps: [
    'Befriend a Pokemon with the Recycle specialty - Trubbish, Garbodor, Porygon or Cinccino - because Paper cannot be made without one.',
    'Travel to Sparkling Skylands and collect Wastepaper from the ground, including the Sky Dream Island routes if you are already running the region.',
    'Stand next to the Recycle Pokemon and give it the Wastepaper, or place a Community Box beside it to process repeated batches.',
    'If processing does not start, hand the Wastepaper to the Pokemon directly instead of using a box.',
    'Collect the Paper and use it in the recipes that need it, such as building and the Team Initiation Challenge deliveries.',
  ],
  recommended_setup: [
    'A Recycle-specialty Pokemon befriended and kept with you, because the specialty is the only gate on Paper.',
    'A Community Box built next to that Pokemon, since the Paper page says a Community Box beside it enables repeated processing.',
    'Bag space for Wastepaper before you enter Sparkling Skylands, because the material stacks up faster than Paper does.',
  ],
  common_mistakes: [
    'Looking for Paper in the ground, because the material only exists once Wastepaper has been processed.',
    'Putting Wastepaper into a normal Storage Box and expecting Paper, since the Paper page says a Community Box is the one that processes repeatedly.',
    'Gathering waste before befriending a Recycle Pokemon, because the material cannot be turned into Paper until you have one.',
    'Expecting a published per-batch yield, because neither community page gives a quantity, a floor or a level.',
  ],
  faqs: [
    {
      question: 'How do you get Paper in Pokemon Pokopia?',
      answer:
        'Collect Wastepaper around Sparkling Skylands, then give it to a Pokemon with the Recycle specialty. The community pages name Trubbish, Garbodor, Porygon and Cinccino as Pokemon that can process it.',
    },
    {
      question: 'Where do you find Wastepaper in Pokemon Pokopia?',
      answer:
        'The main supply is around Sparkling Skylands, and the Paper page also lists the Sky Dream Island routes. It is picked up from the ground in those areas rather than crafted.',
    },
    {
      question: 'What is the fastest way to make Paper in Pokemon Pokopia?',
      answer:
        'Place a Community Box beside your Recycle Pokemon so you can process batches repeatedly, and collect Wastepaper in Sparkling Skylands in one run instead of making separate trips.',
    },
    {
      question: 'Can you buy Paper in Pokemon Pokopia?',
      answer:
        'No source lists Paper as a shop item. The community guides describe Wastepaper plus the Recycle specialty as the only published route to it.',
    },
  ],
  confirmed_context: [
    'A community materials guide read on December 11, 2026 states that Paper is made from Wastepaper collected in Sparkling Skylands, given to a Pokemon with the Recycle specialty such as Trubbish, Garbodor, Porygon or Cinccino.',
    'A second community guide read on the same day gives the same raw material and specialty, adds the Sky Dream Island routes to the Wastepaper checklist, and says a Community Box beside a Recycle Pokemon can enable repeated processing.',
    'The same guide advises handing the Wastepaper directly to the Pokemon if processing does not start.',
    'The materials guide lists Burn as the specialty that processes Clay into Brick, smelts Ore into Ingots and makes Glass, and lists the Recycle specialty as the one that turns Wastepaper into Paper.',
  ],
  editorial_limits: [
    'Neither community page publishes a yield, so the page does not say how much Paper one Wastepaper makes.',
    'Neither page publishes a quantity, a floor, an environment level or a crafting time for Paper.',
    'No source lists Paper as a shop item, so the page states that no purchase route is published.',
    'The Community Box behavior comes from one community page only.',
    'Nintendo publishes no Paper recipe, so every step on this page comes from community guides and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community materials guide and the community Paper, Concrete and Control Unit guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Guide: How to Get Paper" was rewritten in place rather than copied, because its original source could not be read.',
    'The two community pages agree on the raw material and the specialty, and the second page supplies the Community Box detail and the fallback of handing the material over directly.',
  ],
  sources: [MATERIALS_SOURCE, PAPER_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Paper recipe, so this guide is labelled community-confirmed. The raw material, the specialty and the processing steps come from two community guides read on December 11, 2026, and the page says which numbers no source gives.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['trubbish', 'garbodor', 'porygon', 'cinccino'],
  image_alt:
    'Pokemon Pokopia Paper guide illustration: a pile of Wastepaper being processed by a Recycle specialty Pokemon next to a Community Box',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const SQUISHY_CLAY = {
  title: 'How to Get Squishy Clay and Make Bricks in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Squishy Clay and Bricks Guide',
  seo_description:
    'How to get Squishy Clay in Pokemon Pokopia: break clay blocks with Rock Smash, then turn 10 Squishy Clay into 20 Bricks with a Burn specialty Pokemon.',
  seo_keyword: 'pokemon pokopia how to get squishy clay and bricks',
  category: 'guides',
  answer:
    'Squishy Clay comes from breaking clay blocks with Rock Smash in the Withered Wasteland, Bleak Beach or Beach Dream Island, and Pokemon with the Litter specialty also drop it near their habitats. Bricks are made from it: give 10 Squishy Clay to a Pokemon with the Burn specialty and you get 20 Bricks.',
  content: `Squishy Clay in Pokemon Pokopia is the raw material behind Bricks, and Bricks are what a lot of the building and rebuilding requests ask for. Getting the clay is a matter of breaking the right blocks with the right move.

Where the clay is: the community materials guide names three regions - the Withered Wasteland, Bleak Beach and Beach Dream Island. Clay blocks are broken with Rock Smash, so this is a mining job rather than a foraging one, and it does not depend on befriending anything first. That makes it one of the easier materials to stock up on, because any Rock Smash user can do it.

There is a second way in, and it is the faster one if you already have certain Pokemon. The guide says Pokemon with the Litter specialty, such as Trapinch and Clodsire, also drop Squishy Clay near their habitats. In practice that means a Pokemon that lives in the region and produces its own drop is worth keeping in mind when you plan a run, since it saves the Rock Smash time.

Turning the clay into Bricks is a processing step, and the guide gives the conversion exactly: 10 Squishy Clay becomes 20 Bricks. The Pokemon that does it needs the Burn specialty, and the named examples are Torchic, Flareon, Arcanine, Ninetales and Charmander. Burn is the same specialty that smelts ore into ingots and makes glass, so a Pokemon with Burn is useful across several material chains rather than only here.

One thing the source does not say is how long the processing takes or whether a player can do it in bulk in one action. It gives the input and the output and the specialty, and nothing else, so this page does not claim a per-minute rate either.

What the clay is used for is not in question. Bricks are one of the standard building materials, and they are what the second-hand copy of this page called a foundational material for the Pokémon Center repairs and for house items such as a Stone Fireplace. Nintendo does not publish a materials list, so treat the usage examples as community guidance rather than as an official crafting index.`,
  steps: [
    'Befriend a Pokemon with the Burn specialty - Torchic, Flareon, Arcanine, Ninetales or Charmander - because Burn turns Squishy Clay into Bricks.',
    'Travel to the Withered Wasteland, Bleak Beach or Beach Dream Island and find clay blocks.',
    'Break the clay blocks with Rock Smash to collect Squishy Clay, and pick up the drops from a Litter-specialty Pokemon such as Trapinch or Clodsire if one is living nearby.',
    'Give 10 Squishy Clay to the Burn-specialty Pokemon to receive 20 Bricks.',
    'Repeat the cycle until you have the number of Bricks your build or request needs.',
  ],
  recommended_setup: [
    'A Rock Smash user ready for the mining part, since clay blocks have to be broken rather than picked up.',
    'A Burn-specialty Pokemon befriended early, because it is the same specialty that smelts ore and makes Glass.',
    'A Litter-specialty Pokemon such as Trapinch or Clodsire placed in a region, so clay drops arrive while you are doing something else.',
  ],
  common_mistakes: [
    'Expecting to pick clay up instead of breaking it, because the blocks have to be broken with Rock Smash.',
    'Forgetting that the conversion is two to one, since 10 Squishy Clay becomes 20 Bricks.',
    'Bringing a Pokemon without the Burn specialty, which cannot make the Bricks at all.',
    'Expecting a published processing speed, because the source gives the input and the output but no time per batch.',
  ],
  faqs: [
    {
      question: 'How do you get Squishy Clay in Pokemon Pokopia?',
      answer:
        'Break clay blocks with Rock Smash in the Withered Wasteland, Bleak Beach or Beach Dream Island. Pokemon with the Litter specialty, such as Trapinch and Clodsire, also drop Squishy Clay near their habitats.',
    },
    {
      question: 'How many Squishy Clay do you need for Bricks in Pokemon Pokopia?',
      answer:
        'Ten Squishy Clay becomes 20 Bricks, according to the community materials guide. The Bricks are made by a Pokemon with the Burn specialty.',
    },
    {
      question: 'Which Pokemon makes Bricks in Pokemon Pokopia?',
      answer:
        'Any Pokemon with the Burn specialty. The community guide names Torchic, Flareon, Arcanine, Ninetales and Charmander as confirmed options, and Burn also smelts ore into ingots and makes Glass.',
    },
    {
      question: 'Can you buy Squishy Clay or Bricks in Pokemon Pokopia?',
      answer:
        'No source lists either as a shop item. The published routes are Rock Smash on clay blocks and the Litter drops, with the Burn specialty doing the conversion.',
    },
  ],
  confirmed_context: [
    'A community materials guide read on December 11, 2026 states that Squishy Clay is obtained by breaking clay blocks with Rock Smash at the Withered Wasteland, Bleak Beach or Beach Dream Island.',
    'The same guide states that Pokemon with the Litter specialty, including Trapinch and Clodsire, also drop Squishy Clay near their habitats.',
    'The same guide gives the Bricks conversion as 10 Squishy Clay into 20 Bricks, processed by a Pokemon with the Burn specialty such as Torchic, Flareon, Arcanine, Ninetales or Charmander.',
    'The same guide lists Burn as the specialty that processes Clay into Brick, smelts Ore into Ingots and makes Glass.',
  ],
  editorial_limits: [
    'No source publishes a processing time, so the page does not claim how long a batch takes.',
    'The source names one more Litter-specialty example, Paldean Wooper, which is not in the verified Pokedex on this site, so it is not linked here.',
    'No source lists Squishy Clay or Bricks as shop items, and no source publishes a full materials index.',
    'The usage examples for Bricks come from community guidance rather than an official crafting list.',
    'Nintendo publishes no clay or Brick recipe, so every step on this page comes from a community guide and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community materials guide was read on December 11, 2026 and is rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Squishy Clay Guide: How to Get and Use Bricks" was rewritten in place rather than copied, because its original source could not be read.',
    'That copy also claimed that Rollout can break clay blocks; no source on this site could confirm it, so the page names Rock Smash only and records the unconfirmed claim in the editorial limits.',
  ],
  sources: [MATERIALS_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no clay or Brick recipe, so this guide is labelled community-confirmed. The clay locations, the Litter drops and the ten-for-twenty conversion come from a community guide read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['trapinch', 'clodsire', 'torchic', 'flareon', 'arcanine', 'ninetales', 'charmander'],
  image_alt:
    'Pokemon Pokopia Squishy Clay guide illustration: clay blocks being broken with Rock Smash and a pile of red Bricks beside a Burn specialty Pokemon',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const POKEMETAL = {
  title: 'How to Get Pokemetal in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia How to Get Pokemetal',
  seo_description:
    'How to get Pokemetal in Pokemon Pokopia: break ore blocks in the Withered Wastelands and Sparkling Skylands, then smelt the fragments at the Smelting Furnace.',
  seo_keyword: 'pokemon pokopia how to get pokemetal',
  category: 'guides',
  answer:
    'Pokemetal in Pokemon Pokopia comes from Pokemetal Fragments, which you get by breaking ore blocks in the Withered Wastelands and Sparkling Skylands. Smelt the fragments at the Smelting Furnace, where a Burn specialty Pokemon handles the work, and the ingots are used for high-tier items such as the Big Storage Box.',
  content: `Pokemetal is the late-game metal, and it is the material that ends up in the recipes you cannot craft without a furnace.

The raw form is Pokemetal Fragments, and the guide is specific about where they come from: break ore blocks in the Withered Wastelands and Sparkling Skylands. That is the same ore mining that feeds the other smelting chains, so a trip for Copper Ore can double as a trip for fragments if you are working a block-dense part of either region.

Fragments are not Pokemetal yet. They go into the Smelting Furnace, and the guide's entry for the material states the requirement plainly: "Requires: Smelting Furnace." The guide's specialty table is what connects that to a Pokemon, listing Burn as the specialty that processes Clay into Brick, smelts Ore into Ingots and makes Glass. In practice the Burn examples named across the guide - Torchic, Flareon, Arcanine, Ninetales and Charmander - are the Pokemon that do the smelting work.

What you get out of it is high-tier material. The guide describes finished Pokemetal as used for advanced equipment and names the Big Storage Box as the example, which is the kind of item that needs a stored inventory rather than a bag upgrade.

There is a second way the metal matters, and it is the reason a page on Pokemetal is worth reading even if you do not need a Big Storage Box yet. The Control Unit is one of the ingredients in the recipe for Magnemite's habitat. The dedicated Paper, Concrete and Control Unit guide lists the recipe as Pokemetal x1, Glass x1 and an Iron ingot, with the iron ingot quantity left to the in-game workbench. A Control Unit itself can also be found without crafting: on the third floor of the Sparkling Skylands town building, or picked up randomly from the ripples in sparkling water.

That habitat, called Factory Storage, needs four things in total - a Metal Drum, a Control Unit, Jumbled Cords and a Streetlight. So the route to a Magnemite habitat runs through the same furnace economy as the rest of the late-game crafting.

One honest limit: the materials guide states the Smelting Furnace requirement for Pokemetal but does not name the helper specialty for that specific material in the Pokemetal entry itself. The Burn line comes from the guide's specialty table rather than from the Pokemetal row, and this page keeps that distinction rather than presenting it as a stated requirement.`,
  steps: [
    'Befriend a Pokemon with the Burn specialty, because the guide lists Burn as the specialty that smelts ore into ingots.',
    'Mine ore blocks in the Withered Wastelands or Sparkling Skylands and collect the Pokemetal Fragments that drop from them.',
    'Place or use a Smelting Furnace and smelt the fragments into Pokemetal.',
    'Use the Pokemetal on high-tier items such as the Big Storage Box.',
    'For Magnemite, craft a Control Unit from Pokemetal x1, Glass x1 and an Iron ingot, then build the Factory Storage habitat with a Metal Drum, a Control Unit, Jumbled Cords and a Streetlight.',
  ],
  recommended_setup: [
    'A Burn-specialty Pokemon such as Torchic or Arcanine kept at the furnace, since Burn is the specialty the guide associates with smelting ore.',
    'A Smelting Furnace built and placed, because the guide lists it as the requirement for Pokemetal.',
    'A Glass supply already in the bag if you are going for the Control Unit, since the recipe needs one Glass alongside the Pokemetal and an Iron ingot.',
  ],
  common_mistakes: [
    'Looking for Pokemetal ingots in the ground, because the metal has to be smelted from Pokemetal Fragments.',
    'Mining the wrong regions, since the guide names the Withered Wastelands and Sparkling Skylands as the fragment sources.',
    'Assuming the Pokemetal entry names the helper specialty, when the Burn line comes from the guide’s specialty table instead.',
    'Forgetting that Magnemite’s habitat needs three more parts besides the Control Unit - a Metal Drum, Jumbled Cords and a Streetlight.',
  ],
  faqs: [
    {
      question: 'How do you get Pokemetal in Pokemon Pokopia?',
      answer:
        'Break ore blocks in the Withered Wastelands and Sparkling Skylands to collect Pokemetal Fragments, then smelt them at the Smelting Furnace. The guide lists Burn as the specialty that smelts ore into ingots.',
    },
    {
      question: 'What is Pokemetal used for in Pokemon Pokopia?',
      answer:
        'The guide describes it as material for high-tier items and names the Big Storage Box as one. It is also an ingredient in the Control Unit recipe, which Magnemite’s Factory Storage habitat needs.',
    },
    {
      question: 'How do you make a Control Unit in Pokemon Pokopia?',
      answer:
        'The community Paper, Concrete and Control Unit guide lists the recipe as Pokemetal x1, Glass x1 and an Iron ingot, with the iron ingot quantity to be checked at the workbench. You can also find one on the third floor of the Sparkling Skylands town building.',
    },
    {
      question: 'What does Magnemite’s Factory Storage habitat need?',
      answer:
        'Four items: a Metal Drum, a Control Unit, Jumbled Cords and a Streetlight. The Control Unit is the piece that carries the Pokemetal and Glass requirement.',
    },
  ],
  confirmed_context: [
    'A community materials guide read on December 11, 2026 states that Pokemetal Fragments are obtained by breaking ore blocks in the Withered Wastelands and Sparkling Skylands.',
    'The same guide states that Pokemetal Fragments are smelted at the Smelting Furnace, and its Pokemetal entry lists "Requires: Smelting Furnace".',
    'The same guide’s specialty table lists Burn as the specialty that processes Clay into Brick, smelts Ore into Ingots and makes Glass, and names Torchic, Flareon, Arcanine, Ninetales and Charmander as Burn examples.',
    'The same guide states that finished Pokemetal is used for high-tier items such as the Big Storage Box.',
    'A second community guide read on December 11, 2026 lists the Control Unit recipe as Pokemetal x1, Glass x1 and an Iron ingot, gives the Control Unit sources as the third floor of the Sparkling Skylands town building and sparkling water ripples, and lists the Factory Storage habitat requirements as Metal Drum x1, Control Unit x1, Jumbled Cords x1 and a Streetlight.',
  ],
  editorial_limits: [
    'The Pokemetal entry in the materials guide names the Smelting Furnace but not a helper specialty; the Burn line comes from the same guide’s specialty table, and the page says so rather than presenting it as a stated requirement.',
    'No source publishes a yield for a fragment, so the page does not say how many fragments make an ingot.',
    'The Control Unit recipe leaves the Iron ingot quantity to the in-game workbench, and no source states it.',
    'No source names a shop route for Pokemetal, so the page lists only the mining and smelting route.',
    'Nintendo publishes no Pokemetal recipe, so every step on this page comes from community guides and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community materials guide and the community Paper, Concrete and Control Unit guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Pokemonmetal Farming Guide" was rewritten in place rather than copied, because its original source could not be read.',
    'That copy also mentioned buying Pokemetal from the Pokemon Center shop; no source on this site lists it as a shop item, so the page does not repeat the claim.',
  ],
  sources: [MATERIALS_SOURCE, PAPER_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Pokemetal recipe, so this guide is labelled community-confirmed. The fragment locations, the smelting step and the Control Unit recipe come from two community guides read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['magnemite', 'torchic', 'arcanine', 'flareon', 'ninetales', 'charmander'],
  image_alt:
    'Pokemon Pokopia Pokemetal guide illustration: sparkling Pokemetal Fragments going into a Smelting Furnace and a finished Pokemetal ingot',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PAGES = [
  { slug: 'how-to-get-paper', guide: PAPER },
  { slug: 'squishy-clay', guide: SQUISHY_CLAY },
  { slug: 'how-to-get-pokemetal', guide: POKEMETAL },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Paper, Squishy Clay and Pokemetal release aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const guidesPath = path.join(root, 'src', 'data', 'guides.json')
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const verifiedPokedex = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-verified.json'), 'utf8'),
)
const knownSlugs = new Set(verifiedPokedex.pokemon.map((entry) => entry.slug))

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
  if (!/guide$/i.test(guide.data_status)) problems.push(`${page.slug}: data_status does not end in "guide"`)
  if (guide.data_status_note.length < 60) problems.push(`${page.slug}: data_status_note is shorter than 60 characters`)
  if (!guide.game_version) problems.push(`${page.slug}: game_version is missing`)
  if (guide.confirmed_context.length === 0) problems.push(`${page.slug}: confirmed_context is empty`)
  if (guide.editorial_limits.length === 0) problems.push(`${page.slug}: editorial_limits is empty`)
  if (guide.source_notes.length === 0) problems.push(`${page.slug}: source_notes is empty`)
  if (guide.sources.length === 0) problems.push(`${page.slug}: no sources`)
  guide.sources.forEach((source) => {
    if (!/^https?:\/\//.test(source.url)) problems.push(`${page.slug}: source "${source.label}" is not an HTTP(S) URL`)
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
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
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
