#!/usr/bin/env node
/**
 * Release packet: the crafting-material guides.
 *
 * Two pages that answered real player questions and had no page on the site
 * at all, plus the retirement of a third page that answered the Lumber
 * question again.
 *
 * Every source below was fetched and read on December 11, 2026.
 *
 * Official source (Nintendo Support update history) - it is cited for the
 * current version and for the statements it makes about furnaces, volcanic
 * rock and the beach sparkles. It publishes no Lumber or Glass route:
 *   https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120
 *
 * Community sources (pokopiaguide.com, read on December 11, 2026) - the
 * Lumber routes, the Glass routes, the specialty Pokemon and the recipe
 * costs:
 *   https://pokopiaguide.com/guides/how-to-get-lumber
 *   https://pokopiaguide.com/guides/how-to-make-glass
 *   https://pokopiaguide.com/guides/all-crafting-materials
 *   https://pokopiaguide.com/guides/how-to-craft-all-recipes
 *
 * The two community pages that list the furnace inputs disagree - one names
 * Volcanic Ash, beach sand and ordinary sand, the other names Volcanic Ash,
 * Sand and Sandstone - and the Glass page publishes both lists instead of
 * picking one.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const SOURCES = {
  updateHistory: {
    label: 'Nintendo Support: Pokemon Pokopia update history',
    url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
    type: 'official',
  },
  lumber: {
    label: 'Pokopia Guide: How to Get Lumber in Pokemon Pokopia',
    url: 'https://pokopiaguide.com/guides/how-to-get-lumber',
    type: 'community',
  },
  glass: {
    label: 'Pokopia Guide: How to Make Glass and Farm Sand',
    url: 'https://pokopiaguide.com/guides/how-to-make-glass',
    type: 'community',
  },
  materials: {
    label: 'Pokopia Guide: How to Get Brick, Twine, Concrete and More',
    url: 'https://pokopiaguide.com/guides/all-crafting-materials',
    type: 'community',
  },
  recipes: {
    label: 'Pokopia Guide: How to Craft All Recipes',
    url: 'https://pokopiaguide.com/guides/how-to-craft-all-recipes',
    type: 'community',
  },
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const LUMBER = {
  title: 'How to Get Lumber in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Lumber Guide',
  seo_description:
    'How to get Lumber in Pokemon Pokopia: pick up wood fragments, convert 10 Small Logs into 50 Lumber with a Chop Pokemon, and see what Lumber builds.',
  seo_keyword: 'pokemon pokopia how to get lumber small logs',
  category: 'guides',
  answer:
    'Lumber comes from three sources in Pokemon Pokopia: broken wood fragments on the ground, stacked piles of lumber, and Small Logs turned into Lumber by a Pokemon with the Chop specialty. Ten Small Logs become 50 Lumber, and the Chop Pokemon named by the community guides are Scyther, Pinsir and Heracross.',
  content: `Lumber is a crafting material, and the quickest way to get it is to walk over it. One community guide, the lumber guide, tells you to look for tiny fragments of broken wood on the ground and press Y to pick them up, and it states that each piece equals one unit of Lumber. Neatly stacked piles of lumber are found the same way and yield the same amount as the scattered fragments. In the Withered Wastelands, the first region, the guide points at three places: the dry plains to the right of the entrance, the higher ground to the left, and the cave beyond the elevated terrain. Picking up fragments is reliable but slow, which is why most players convert Small Logs instead.

Small Logs are the raw input. They come from using the Cut move on trees and worn lumber scattered through the Withered Wastelands, from receiving gifts from local Pokemon, and from checking sparkling water ripples near beaches. The Cut move is also what lets you reach the worn-lumber piles. Both community pages that cover Lumber give the same conversion: 10 Small Logs into 50 Lumber, which is five Lumber per Small Log, and you can hand over a maximum of 10 Small Logs at once. With a Pokemon that has the Chop specialty you select "Look at this" and pick Small Logs from your inventory. The Pokemon chops through the pile and hands you the Lumber it has already finished, then comes back to you with the rest when the job is done, so nothing is lost while you wait.

Three Pokemon carry the Chop specialty in the Withered Wastelands: Scyther, a Bug and Flying type; Pinsir, a Bug with Chop and Build; and Heracross, a Bug and Fighting type with Chop and Build. All three are drawn to a Tree-Shaded Tall Grass habitat, which you make by placing four Tall Grass patches around any Large Tree in the Withered Wastelands. A second community page, the materials guide, adds the warning that a Small Log is not finished Lumber, which is the distinction that catches new players out.

Lumber and Small Logs are different ingredients in the recipe list. One Lumber covers the Storage Box, the plain chest, the push cart, the exhibition stand, the plain and wooden tables, the plain and industrial chairs, the plain sofa, the mini plain bed, the wooden plate, the pencil holder, the photo frame, the CD rack, the mini bookcase, the dining cabinet, the music box, the harp, the sandbox, the information board, the wooden crate, the barrel, the arrow sign and the menu board. Two Lumber covers the antique chest, the plain closet, the study desk, the cute table, the resort table, the wooden bench, the resort sofa, the resort bed, the beach chair, the guest-room bed, the industrial bed, the antique dresser, the magazine rack, the bookcase and the antique clock. Three Lumber covers the cart and the cute bed, four Lumber covers the corkboard, and eight Lumber covers the bonfire. Small Logs are listed separately: one Small Log for the log table and the log chair, and two Small Logs with twine and fluff for the log bed. A rebuilt Pokemon Center takes Lumber x20 with Rock x20, Leaf x10 and Vine Rope x10, and the Storage Box itself takes Lumber x1.

Two official notes from the update history sit alongside this. Version 3.0.0, released December 8, 2026, records that sparkling ripples and sparkling whirlpools may become difficult to spot, which is the same mechanic that gives out Small Logs near beaches. Version 1.1.0, released June 9, 2026, records that when Pokemon process materials at the community box or furnace they prioritize locations closer to their own habitat, which is the same processing step the Lumber conversion uses.

No community page publishes how much Lumber a single tree, a pile, a gift or a beach sparkle gives, how long the chopping takes, what it costs in energy, or how often gifts and beach sparkles refresh. The exact beach locations of the sparkling ripples are not published either, and no page lists every recipe that consumes Lumber, so the recipe list here covers what the community recipe guide shows rather than the whole game.`,
  steps: [
    'Open the Withered Wastelands and pick up the broken wood fragments on the ground, pressing Y on each one, and check the stacked piles of lumber as well.',
    'Collect Small Logs by using the Cut move on trees and worn lumber, and by checking the sparkling water ripples near beaches.',
    'Make a Tree-Shaded Tall Grass habitat by placing four Tall Grass patches around a Large Tree, and befriend the Scyther, Pinsir or Heracross it attracts.',
    'Select "Look at this" with the Chop Pokemon and give it up to 10 Small Logs from your inventory.',
    'Collect the Lumber the Pokemon has already chopped, then wait for it to come back with the rest.',
    'Spend the Lumber on the recipes that need it, such as the Storage Box at Lumber x1 or the Pokemon Center rebuild at Lumber x20.',
  ],
  recommended_setup: [
    'A Pokemon with the Chop specialty befriended and kept nearby, because the Lumber conversion cannot start without one.',
    'Tall Grass patches and a Large Tree on hand for the Tree-Shaded Tall Grass habitat, which is where the Chop Pokemon come from.',
    'Room in the bag for a batch of ten Small Logs, because that is the most you can hand over in one go.',
  ],
  common_mistakes: [
    'Telling Small Logs and Lumber apart, because the log table and the log chair need a Small Log and not a Lumber.',
    'Choosing a Pokemon whose type is Bug rather than one whose specialty is Chop, which is the requirement the conversion actually checks.',
    'Handing over fewer than ten Small Logs and expecting ten times the Lumber, because the published rate is five Lumber per Small Log.',
    'Walking away while the Chop Pokemon is still working, because the finished Lumber arrives in two deliveries.',
  ],
  faqs: [
    {
      question: 'How much Lumber do Small Logs give in Pokemon Pokopia?',
      answer:
        'Two community pages agree on the rate: ten Small Logs become fifty Lumber, which is five Lumber per Small Log, and you can hand over a maximum of ten Small Logs at a time.',
    },
    {
      question: 'Which Pokemon have the Chop specialty in Pokemon Pokopia?',
      answer:
        'In the Withered Wastelands one community guide names Scyther, Pinsir and Heracross, and all three are drawn to a Tree-Shaded Tall Grass habitat built from four Tall Grass patches placed around a Large Tree.',
    },
    {
      question: 'Where do I find Lumber in Pokemon Pokopia?',
      answer:
        'Look for tiny fragments of broken wood on the ground and press Y to pick them up, and check the stacked piles of lumber, which give the same amount as the scattered fragments. In the Withered Wastelands the guide points to the dry plains right of the entrance, the higher ground to the left and the cave beyond the elevated terrain.',
    },
    {
      question: 'What is Lumber used for in Pokemon Pokopia?',
      answer:
        'One Lumber covers the Storage Box and many plain and wooden furniture pieces in the community recipe guide, two covers the antique chest and the study desk, three the cart, four the corkboard and eight the bonfire, while a Pokemon Center rebuild needs Lumber x20 with Rock x20, Leaf x10 and Vine Rope x10.',
    },
  ],
  confirmed_context: [
    'One community guide states that each piece of broken wood picked up on the ground equals one unit of Lumber, and that stacked piles yield the same amount.',
    'Both community pages give the conversion of 10 Small Logs into 50 Lumber, with a maximum of 10 Small Logs handed over at once.',
    'One community guide names Scyther, Pinsir and Heracross as the Chop-specialty Pokemon of the Withered Wastelands, and the Tree-Shaded Tall Grass habitat that attracts them.',
    'The community recipe list separates Lumber from Small Logs, with Lumber x1 for the Storage Box and Small Log x1 for the log table and log chair.',
    'The official update history records in version 3.0.0 of December 8, 2026 that sparkling ripples and sparkling whirlpools may become difficult to spot.',
  ],
  editorial_limits: [
    'No community page publishes the yield of a single tree, lumber pile, gift or beach sparkle, so the page cannot tell you how many pieces one drop gives.',
    'No community page publishes the processing time, the energy cost or a failure chance for the Chop conversion.',
    'No community page publishes where the sparkling water ripples are along the beaches, and the official update history only says they can be hard to spot.',
    'The recipe list above is what the community recipe guide shows. It is not a claim that no other recipe in the game uses Lumber.',
  ],
  source_notes: [
    'The official update history was read on December 11, 2026 and is cited for the current version and for the two statements it makes about sparkles and material processing.',
    'The community lumber, materials and recipe guides were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "How to Get Lumber Fast in Pokopia" was retired into this page, because it answered the same question from the same unverified copy.',
  ],
  sources: [SOURCES.updateHistory, SOURCES.lumber, SOURCES.materials, SOURCES.recipes],
  related_pokedex: ['scyther', 'pinsir', 'heracross'],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Lumber route, so this guide is labelled community-confirmed. Every yield, conversion rate and recipe cost here comes from community guides read on December 11, 2026, and the page says plainly what those guides do not publish.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  image_alt:
    'Pokemon Pokopia Lumber guide illustration: wood fragments, Small Logs and the Chop Pokemon that turn them into Lumber',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const GLASS = {
  title: 'How to Make Glass in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Glass Guide',
  seo_description:
    'How to make Glass in Pokemon Pokopia: smelt Volcanic Ash, beach sand or Sandstone at a Smelting Furnace with a Burn Pokemon, and see where Glass is used.',
  seo_keyword: 'pokemon pokopia how to make glass from sand',
  category: 'guides',
  answer:
    'Glass is made in Pokemon Pokopia by processing sand-type material at a Smelting Furnace with a Pokemon that has the Burn specialty. Volcanic Ash comes from Rocky Ridges, and broken window glass in the world can also be collected. The furnace itself is unlocked through the Rocky Ridges story.',
  content: `Glass is a crafting material, and one community guide, the glass guide, describes one route to it: process sand-type materials in a Smelting Furnace with a Pokemon that has the Burn specialty. Material processing has to be unlocked through the Rocky Ridges story first, and the guide is explicit that you check a Pokemon's specialty rather than choosing by type alone. The steps it gives are to place or locate a Smelting Furnace, bring a Burn Pokemon nearby, load a supported sand material into it, let the processing finish, and then collect the Glass from the furnace.

The materials listed for that furnace do not agree between the two community pages. The glass guide names Volcanic Ash, beach sand and ordinary sand, and it calls Volcanic Ash a practical starting material because Rocky Ridges has deposits of dark Volcanic Ash blocks that you keep in your bag. A second community page, the materials guide, instead lists the furnace inputs as Volcanic Ash, Sand or Sandstone. Both lists are published here as they are, because no source reconciles them, so check what your own copy of the game lists before you commit a batch of material.

The recipe list on the community site names Beach sand as the sand item that shows up in recipes: the Sandbox takes Beach sand plus Lumber, and the Punching bag takes Twine, Vine rope, Iron ore and Beach sand. That same list has no generic item called Sand, and no recipe that uses Volcanic Ash, which fits Volcanic Ash being a raw material that you process rather than an ingredient you hand over.

There is a second way to get Glass without a furnace at all. Breaking damaged window glass in the world can also provide Glass. One materials page adds a related but separate collectible, Sea Glass Fragments, which are picked up on Bleak Beach, especially on muk-covered tiles, and can be farmed on an Ocean Dream Island alongside Twine and Seashells once per day. That page does not say Sea Glass Fragments can be smelted into Glass, so it should not be treated as a furnace input, and no source publishes how much Glass a broken window gives.

Glass ends up in building parts and furniture. One materials page says glass is used in windows, lights and electronic furniture, and that glass panes and windows are finished building parts. Turning Glass into a pane does not replace every recipe's Glass requirement. In the recipe list, one Glass covers the wall mirror, the gaming fridge, the large mirror, the antique, luxury and cute dressers, the dining cabinet, the tablet, the cell phone, the laptop, the humidifier, the microscope, the science experiment, the CD player, the control unit, the decorative storage shelf, the shop display case and the shop fridge. Two Glass covers the office shelf, the office table, the computer, the gaming PC, the television, the wall monitor and the vending machine, and three Glass covers the crystal ball.

Two official notes from the update history sit alongside this. Version 1.1.0, released June 9, 2026, records that you can now obtain blocks of volcanic rock on Volcanic Dream Islands, and that when Pokemon process materials at the community box or furnace they prioritize locations closer to their own habitat. Version 2.0.0, released August 4, 2026, raises the placement limit for power generators, excluding furnaces, from 64 to 128.

No community page publishes how much sand or Volcanic Ash a batch consumes, how much Glass a batch yields, how long a furnace run takes, or where beach sand and ordinary sand are picked up. Rocky Ridges is the only named source for the volcanic material, and no page claims that any one Burn Pokemon is a unique or best helper for the furnace.`,
  steps: [
    'Finish the Rocky Ridges story to unlock material processing, then place or locate a Smelting Furnace.',
    'Gather Volcanic Ash from the dark Volcanic Ash block deposits at Rocky Ridges and keep it in your bag.',
    'Bring a Pokemon with the Burn specialty near the furnace, checking the specialty rather than the type.',
    'Load a supported sand material into the furnace and let the processing finish.',
    'Collect the Glass from the furnace and check the building parts and the furniture recipes that use it.',
  ],
  recommended_setup: [
    'A Burn-specialty Pokemon kept nearby, because the furnace will not process without one.',
    'Volcanic Ash stockpiled from Rocky Ridges, the only source the community guides name.',
    'A Smelting Furnace placed before a gathering run, so the batch is not held up by building furniture first.',
  ],
  common_mistakes: [
    'Choosing a Pokemon by type instead of checking its specialty, which is the requirement the guide names.',
    'Trying to smelt Sea Glass Fragments, which one community page lists as a separate collectible and does not call a furnace input.',
    'Reading the two community input lists as one list, when one names Volcanic Ash, beach sand and ordinary sand and the other names Volcanic Ash, Sand and Sandstone.',
    'Turning Glass into a pane and expecting every recipe that asks for Glass to accept it, which the guide says it does not.',
  ],
  faqs: [
    {
      question: 'What do I smelt to make Glass in Pokemon Pokopia?',
      answer:
        'One community guide names Volcanic Ash, beach sand and ordinary sand as the materials to process at a Smelting Furnace, while the community materials guide names Volcanic Ash, Sand and Sandstone. Both lists are published here as they are, because no source reconciles them.',
    },
    {
      question: 'Which Pokemon do I need to make Glass?',
      answer:
        'One with the Burn specialty, brought near the Smelting Furnace. The specialty table on the materials page names Torchic, Flareon, Arcanine and Ninetales as the Burn-specialty Pokemon, and it tells you to check the specialty rather than picking by type.',
    },
    {
      question: 'Can I get Glass without a furnace?',
      answer:
        'Yes. One community guide states that breaking damaged window glass in the world can also provide Glass, although no community page says where those windows are or how much a broken window gives.',
    },
    {
      question: 'Where do I find sand for Glass?',
      answer:
        'The recipe list names Beach sand as the sand item used in recipes, with the Sandbox taking Beach sand plus Lumber and the Punching bag taking Twine, Vine rope, Iron ore and Beach sand. Rocky Ridges is the only named source of Volcanic Ash, and no page publishes where beach sand or ordinary sand are picked up.',
    },
  ],
  confirmed_context: [
    'Glass is produced by processing sand-type materials in a Smelting Furnace with a Pokemon that has the Burn specialty, and material processing is unlocked through the Rocky Ridges story, according to one community guide.',
    'Rocky Ridges has deposits of dark Volcanic Ash blocks, and breaking damaged window glass in the world can also provide Glass, according to one community guide.',
    'One community page names Torchic, Flareon, Arcanine and Ninetales as Burn-specialty Pokemon, and separately names Charmander in its Brick section.',
    'One Glass covers the wall mirror and the control unit in the recipe list, two cover the computer and the television, and three cover the crystal ball.',
    'The official update history records in version 1.1.0 of June 9, 2026 that blocks of volcanic rock can now be obtained on Volcanic Dream Islands.',
  ],
  editorial_limits: [
    'The two community pages list the furnace inputs differently, and no source says which list is correct, so the page publishes both.',
    'No community page publishes the sand, Volcanic Ash or Glass quantity of a batch, the furnace capacity or the processing time.',
    'No community page publishes where beach sand and ordinary sand are picked up; only Rocky Ridges is named as a source.',
    'One community page does not say Sea Glass Fragments can be smelted into Glass, so the page does not claim it.',
    'No source names a single best Burn Pokemon for the furnace, so the page names the specialty and the Pokemon the community lists.',
  ],
  source_notes: [
    'The official update history was read on December 11, 2026 and is cited for the current version and for the statements it makes about volcanic rock and furnace processing.',
    'The glass, materials and recipe guides on the community site were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Guide: How to Get Glass" was rewritten in place rather than copied, because its original source could not be read.',
  ],
  sources: [SOURCES.updateHistory, SOURCES.glass, SOURCES.materials, SOURCES.recipes],
  related_pokedex: ['torchic', 'flareon', 'arcanine', 'ninetales', 'charmander', 'muk'],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Glass route and no furnace input list, so this guide is labelled community-confirmed. Every material, recipe cost and specialty here comes from community guides read on December 11, 2026, including the two conflicting lists of furnace inputs.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  image_alt:
    'Pokemon Pokopia Glass guide illustration: a Smelting Furnace, Volcanic Ash and the Burn Pokemon that process it into Glass',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

// The page that answered the Lumber question a second time, with the same
// unverified copy. It is retired into the Lumber guide.
const RETIRED = {
  slug: 'lumber-farming',
  target: '/guides/how-to-get-lumber/',
  target_title: 'How to Get Lumber in Pokemon Pokopia',
  old_title: 'How to Get Lumber Fast in Pokopia (Complete Guide)',
  old_summary:
    'A complete guide on farming lumber efficiently, learning where to chop and how to turn the logs into Lumber as fast as possible.',
}

const PAGES = [
  { slug: 'how-to-get-lumber', guide: LUMBER },
  { slug: 'how-to-get-glass', guide: GLASS },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Materials release aborted:')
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
  // The record starts life as an unverified copy and leaves as a released
  // community guide, so both states are acceptable on a re-run.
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
  if (guide.sources.length === 0) problems.push(`${page.slug}: no sources`)
  guide.sources.forEach((source) => {
    if (!/^https?:\/\//.test(source.url)) problems.push(`${page.slug}: source "${source.label}" is not an HTTP(S) URL`)
  })

  const keywordOwner = guides.find(
    (item) => item.slug !== page.slug && item.seo_keyword === guide.seo_keyword,
  )
  if (keywordOwner) problems.push(`${page.slug}: seo_keyword is already used by ${keywordOwner.slug}`)
}

const retiredRecord = guides.find((item) => item.slug === RETIRED.slug)
if (retiredRecord && !String(retiredRecord.data_status || '').toLowerCase().includes('community guide copy')) {
  problems.push(`${RETIRED.slug} has data_status "${retiredRecord.data_status}", expected a community guide copy`)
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

const nextGuides = guides
  .filter((item) => item.slug !== RETIRED.slug)
  .map((item) => released[item.slug] || item)

fs.writeFileSync(guidesPath, `${JSON.stringify(nextGuides, null, 2)}\n`)

// --- redirects -----------------------------------------------------------
const redirectsPath = path.join(root, 'public', '_redirects')
const redirects = fs.readFileSync(redirectsPath, 'utf8')
const source = `/guides/${RETIRED.slug}/`
const keptLines = redirects
  .split('\n')
  .filter((line) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) return true
    return trimmed.split(/\s+/)[0] !== source
  })
const redirectBlock = [
  '',
  '# The Lumber guide was rewritten on 2026-12-11 from fetched sources, and',
  '# this page answered the same question from the same unverified copy.',
  `${source} ${RETIRED.target} 301`,
].join('\n')
fs.writeFileSync(redirectsPath, `${keptLines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')}${redirectBlock}\n`)

// --- redirect map --------------------------------------------------------
const mapPath = path.join(root, 'reports', 'url-redirect-map.json')
const redirectMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'))
const url = source
// An entry written by an earlier run with a doubled slash is matched and
// replaced rather than duplicated.
const existingIndex = redirectMap.urls.findIndex(
  (item) => item.url === url || item.url.replace(/^\/+/, '/') === url,
)
const record = {
  url,
  kind: 'guide',
  old_title: RETIRED.old_title,
  old_summary: RETIRED.old_summary,
  found_in_history: true,
  old_data_status: 'Community guide copy',
  recommendation: 'redirect',
  target: RETIRED.target,
  target_title: RETIRED.target_title,
  confidence: 'high',
  rationale:
    'The retired page was a near-verbatim copy of a pokopiawiki.com article, and that origin site answers with a bot check, so the copy could not be verified where it came from. The new target was written from the pokopiaguide.com Lumber, materials and recipe guides, is indexable, and answers the same question: where Lumber comes from, how Small Logs convert into it, and which recipes spend it.',
}
if (existingIndex >= 0) redirectMap.urls[existingIndex] = record
else redirectMap.urls.push(record)

// One URL, one record: an earlier run of this script wrote a doubled slash
// and then a second copy of the same URL, so the list is deduplicated here.
const seenUrls = new Set()
redirectMap.urls = redirectMap.urls.filter((item) => {
  const key = String(item.url || '').replace(/^\/+/, '/')
  if (seenUrls.has(key)) return false
  seenUrls.add(key)
  return true
})

fs.writeFileSync(mapPath, `${JSON.stringify(redirectMap, null, 2)}\n`)

for (const page of PAGES) {
  console.log(
    `Released ${page.slug}: ${wordCount(page.guide.content)} words, ${page.guide.faqs.length} FAQs, ${page.guide.related_pokedex.length} Pokedex links.`,
  )
}
console.log(`Retired ${RETIRED.slug} -> ${RETIRED.target}.`)
