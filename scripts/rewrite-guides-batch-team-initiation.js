#!/usr/bin/env node
/**
 * Release packet: the tower challenge walkthrough.
 *
 * Two records answered the same question - "how do I finish the eight-stage
 * challenge at the tower on the beach" - and both were near-verbatim copies of
 * a pokopiawiki.com article (96% and 94% measured overlap) that could not be
 * read at its origin. They are merged here into one page written from a
 * community walkthrough that could be fetched and read on December 11, 2026.
 *
 * Official sources, read on December 11, 2026:
 *   https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120
 *   https://pokopia.pokemon.com/en-us/create/
 *
 * Community source, read on December 11, 2026:
 *   https://pokopiaguide.com/guides/story-nyuudan
 *
 * The readable walkthrough and the retired copies disagree on the first
 * delivery (five Leppa Berries against ten), on the badge names, and on the
 * last delivery (two Crackers against two Party Poppers). The retired copies
 * came from an origin site that answers with a bot check, so their numbers
 * could not be verified and the page follows the walkthrough that could be
 * read, and says so in editorial_limits.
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
  create: {
    label: 'Pokemon Pokopia official site: Create your town',
    url: 'https://pokopia.pokemon.com/en-us/create/',
    type: 'official',
  },
  walkthrough: {
    label: 'Pokopia Guide: Team Initiation and Recruitment Challenge walkthrough',
    url: 'https://pokopiaguide.com/guides/story-nyuudan',
    type: 'community',
  },
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community walkthrough read December 11, 2026'

const TEAM_INITIATION = {
  title: 'How to Complete the Team Initiation Challenge in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Team Initiation',
  seo_description:
    'How to complete the Team Initiation Challenge in Pokemon Pokopia: every stage of the coastal tower challenge, the items each stage needs, and the ending.',
  seo_keyword: 'pokemon pokopia team initiation challenge walkthrough',
  category: 'guides',
  answer:
    'The Team Initiation Challenge in Pokemon Pokopia is an eight-stage tower challenge on the coast of the Withered Wastelands. Start at the coastal tower southeast of the Pokemon Center, examine its front, and hand eight deliveries into the box at its base, ending with a photo you choose and two Crackers.',
  content: `Pokemon Pokopia ends at a tower on the coast, and the eight-stage challenge in front of it is the last thing standing between a player and the ending. The community walkthrough this page is written from calls it the Recruitment Challenge, while the copy of the same walkthrough that used to be published here called it the Team Initiation Challenge. The stages, the order and the items are the same, and only the name differs.

The starting point is precise: "Start at the coastal tower southeast of the Pokemon Center in Withered Wastelands." The tower is built from sand, and examining its front is what starts the challenge. Every delivery goes into the box at the base of the tower. The walkthrough also warns against a common mistake, because handing in the first berries is not the whole of it: there are eight stages, and each one ends with a badge.

Stage one is five Leppa Berries, and they are the easiest delivery in the game. Headbutting trees in any town shakes them down, and the guide adds that using Water Gun on a withered tree makes berries grow there immediately. The reward for the first delivery is the Gray Badge.

Stage two moves from fruit to crops: ten Beans, ten Tomatoes and ten Wheat. Beans and Wheat come from the fields on the southwest ledge of Rocky Ridges, and Tomatoes come from the field on the north side of Bleak Beach Town, which the same guide also calls Gloomy Beach. Harvesting them can be forced by changing the Switch 2 system date and time, and the second delivery is rewarded with the Blue Badge.

Stage three is processed materials: twenty Lumber, five Cotton and ten Paper. The Lumber comes from cutting Small Logs and handing them to a wood-cutting Pokemon, and the guide says Scyther can be befriended early and is a good choice. Paper is made by giving Paper Trash to a Recycling Pokemon such as Trubbish, and Paper Trash is found in the colorful blocks on Sparkle Floating Island, where five pieces are enough. The third material has two names in the same page: the requirement is written as Cotton, and the way to get it refers to Wool from the habitat of a wool Pokemon such as Mareep. The stage ends with the Orange Badge.

Stage four is construction material, and it is the first stage that asks for two regions at once: forty Bricks, twenty Gold Ingots and fifty Concrete. Bricks are made by giving Squishy Clay to a Pokemon with the Burn specialty, and the guide says twenty clay pieces make forty bricks, with large quantities of clay waiting on Ocean Dream Island. Gold is gathered and smelted in a Blast Furnace with a Burn-capable Pokemon, and the guide notes that gathering it needs an upgraded Rock Smash, which is why it recommends eating a Hamburger first. Concrete is made by putting Limestone into a Concrete Mixer placed near water with a Crush-capable Pokemon such as Conkeldurr, and the Limestone is on the island where Tinkaton was first met in Sparkling Skylands, inside white striped blocks. The Rainbow Badge closes this stage.

Stage five asks for power and parts: fifty lots of Electricity, ten Crystal Shards and five Deka Gears. The guide's route is to buy Power Kits, place Hydroelectric Power near water and Wind Power near the tower, and connect the two to the tower with Utility Poles, with extra Wind Power units offered as the alternative to a hydroelectric setup. Crystal Shards are the crystals deep in the Rocky Ridges cave, past the iron bars, broken with Rock Smash. The Deka Gears are given to Master Tinkaton in exchange for Iron Ingots. The reward is the Pink Badge.

Stage six is furniture: four Industrial Beds, four Resort Lights and four Office Desks. The guide is more useful on where the recipes are than on what they cost. The Industrial Bed recipe is on the plaza before the broken Pokemon Center in Rocky Ridges, the Resort Light recipe is in Meowth's Den on Bleak Beach, and the Office Desk recipe is before the broken Pokemon Center on Sparkling Skylands, where the guide also mentions gathering eight Pokemetal. Pokemetal itself is plentiful in the underground cave of the house east of the Sparkling Skylands town, and a Gardevoir request is what helps you get access to it. The Gold Badge ends the stage.

Stage seven is the one that sends you back through every town: a Washing Machine, a Refrigerator and a Game Boy, each one earned by bringing a town's environment level to 5 - Bleak Beach for the washing machine, Rocky Ridges for the refrigerator, Sparkling Skylands for the Game Boy. The guide explains that environment levels rise as you collect sparkling items, create habitats and discover more Pokemon, and that the towns can be done in any order. The Crimson Badge is the reward.

Stage eight is the sentimental one. You hand over a single photo, and the guide says to examine the box to open the album and pick a favorite image, ideally one worth keeping. The Green Nana Badge comes with it. The real ending is one delivery later: the tower box then asks for two Crackers, which come from raising Withered Wastelands to environment level 5 and completing the important request "Raise the Environment Level even more!". Handing over the Crackers triggers the event and the ending.

Two official notes sit alongside the walkthrough. Version 1.1.0 of June 9, 2026 records that the environment level details screen now shows which Pokemon comfort level requests you fulfilled that day, and it also records an adjustment to the dialogue in the important request "Yawn up a storm!" in the Withered Wasteland, so important requests are a real named part of the game. Version 2.0.0 of August 4, 2026 records that recipes can be purchased after increasing Palette Town's environment level, which is the same environment level the later stages are gated on. The official site itself puts the whole request system in one sentence: "Pokemon might ask for your help - working with them will take you one step closer to a cozy Pokemon utopia."

Nothing here is a claim that the copy this page replaces was wrong. It is a statement that its origin site could not be read, so its numbers could not be checked against anything. That copy listed ten Leppa Berries for the first stage rather than five, used different names for the eight badge rewards, and described the final delivery as two Party Poppers made from Paper and Vine Rope rather than two Crackers. No source reconciles the two lists, so this page follows the walkthrough that could be read on December 11, 2026 and says plainly where they differ.`,
  steps: [
    'Go to the coastal tower southeast of the Pokemon Center in the Withered Wastelands and examine its front to start the challenge.',
    'Hand in five Leppa Berries from headbutting trees, then ten Beans, ten Tomatoes and ten Wheat from the Rocky Ridges and Bleak Beach fields.',
    'Deliver twenty Lumber, five Cotton and ten Paper, made with a wood-cutting Pokemon, a Recycling Pokemon such as Trubbish, and a wool Pokemon.',
    'Produce forty Bricks, twenty Gold Ingots and fifty Concrete using the Burn, Rock Smash and Crush specialties.',
    'Supply fifty lots of Electricity with Hydroelectric Power and Wind Power, then hand over ten Crystal Shards and five Deka Gears from Master Tinkaton.',
    'Craft four Industrial Beds, four Resort Lights and four Office Desks and deliver all twelve items.',
    'Raise Bleak Beach, Rocky Ridges and Sparkling Skylands to environment level 5 and deliver the Washing Machine, Refrigerator and Game Boy.',
    'Choose a photo from your album, then raise Withered Wastelands to environment level 5, clear the important request, and deliver two Crackers to finish the game.',
  ],
  recommended_setup: [
    'Room in the bag for each stage delivery at once, because the guide asks for ten of a crop, forty Bricks and fifty Concrete in a single visit.',
    'A Crush-specialty Pokemon such as Conkeldurr and a Burn-specialty Pokemon stationed near your furnaces, because the concrete and brick stages need both.',
    'Utility Poles and Power Kits in stock before stage five, since the tower has to be wired before the electrical delivery is accepted.',
    'Rock Smash upgraded and a Hamburger in the bag before you dig for gold, which is what the walkthrough recommends.',
  ],
  common_mistakes: [
    'Treating the first berry delivery as the whole challenge, because the tower runs eight stages and the walkthrough warns about exactly this.',
    'Handing in ten Leppa Berries instead of five, because the copy of this walkthrough that was published here earlier listed a different number and could not be verified.',
    'Looking for the reward furniture in a shop instead of raising environment levels, because stage seven items come from environment level 5 in each town.',
    'Leaving stage eight at the photo, because the ending needs the two Crackers that come from the Withered Wastelands environment level and its important request.',
  ],
  faqs: [
    {
      question: 'Where do I start the Team Initiation Challenge in Pokemon Pokopia?',
      answer:
        'At the coastal tower southeast of the Pokemon Center in the Withered Wastelands. Examining the front of the sand tower starts the challenge, and every delivery goes into the box at its base.',
    },
    {
      question: 'How many Leppa Berries does the first stage need?',
      answer:
        'Five, according to the pokopiaguide walkthrough. You get them by headbutting trees in any town, and the guide notes that using Water Gun on a withered tree makes berries grow immediately.',
    },
    {
      question: 'What do the environment level 5 rewards give for stage seven?',
      answer:
        'A Washing Machine from Bleak Beach, a Refrigerator from Rocky Ridges and a Game Boy from Sparkling Skylands. Each one is handed over after that town reaches environment level 5.',
    },
    {
      question: 'How do I finish Pokemon Pokopia and get the ending?',
      answer:
        'Deliver a photo you like, then bring two Crackers to the tower box. The Crackers come from raising Withered Wastelands to environment level 5 and clearing the important request, and the delivery triggers the ending.',
    },
    {
      question: 'What badge does each stage of the tower challenge reward?',
      answer:
        'The walkthrough names a Gray Badge for the berries, a Blue Badge for the crops, an Orange Badge for the processed materials, a Rainbow Badge for the construction materials, a Pink Badge for electricity and parts, a Gold Badge for the furniture and a Crimson Badge for the environment level rewards.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no walkthrough of the tower challenge, so this guide is labelled community-confirmed. Every stage, item and badge name here comes from one community walkthrough read on December 11, 2026, and the page says where the copy it replaces disagreed with it.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['scyther', 'trubbish', 'torchic', 'conkeldurr', 'mareep', 'meowth', 'gardevoir'],
  image_alt:
    'Pokemon Pokopia Team Initiation Challenge illustration: the coastal tower, a box of deliveries and the badges awarded at each stage',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
  confirmed_context: [
    'One community walkthrough states that the challenge starts when you examine the front of the coastal tower southeast of the Pokemon Center in the Withered Wastelands, and that every delivery goes into the box at its base.',
    'The same walkthrough gives the eight stages with their item counts: five Leppa Berries, ten each of Beans, Tomatoes and Wheat, twenty Lumber with five Cotton and ten Paper, forty Bricks with twenty Gold Ingots and fifty Concrete, fifty lots of Electricity with ten Crystal Shards and five Deka Gears, four each of Industrial Beds, Resort Lights and Office Desks, a Washing Machine with a Refrigerator and a Game Boy, and finally a photo followed by two Crackers.',
    'The walkthrough says the environment level rewards come from Bleak Beach, Rocky Ridges and Sparkling Skylands, and that the Crackers for the last delivery come from the Withered Wastelands environment level and its important request.',
    'The official update history records in version 1.1.0 of June 9, 2026 that the environment level details screen shows which Pokemon comfort level requests were fulfilled that day, and in version 2.0.0 of August 4, 2026 that recipes can be purchased after increasing Palette Town environment level.',
    'The official site states that Pokemon might ask for your help and that working with them takes you one step closer to a cozy Pokemon utopia.',
  ],
  editorial_limits: [
    'The copy of this walkthrough that was published here before this rewrite was a near-verbatim copy of a pokopiawiki.com article whose origin site answers with a bot check, so its numbers could not be checked against anything. It listed ten Leppa Berries for the first stage rather than five, used different badge names, and described the final delivery as two Party Poppers rather than two Crackers. The page follows the walkthrough that could be read on December 11, 2026.',
    'No source publishes the exact locations of every berry tree, the farming rate of any crop, or the drop rate of Paper Trash, Paper or Crystal Shards.',
    'No source publishes what each badge unlocks, so the page lists the badge names without claiming a reward behind them.',
    'The community guide calls the third stage material Cotton in the requirement and Wool in the acquisition section, and the page keeps both names rather than choosing one.',
    'The guide calls the same town both Bleak Beach Town and Gloomy Beach, so both names appear here.',
  ],
  source_notes: [
    'The official update history and the official site were read on December 11, 2026 and are cited for the environment level and request statements they make, not for the walkthrough itself.',
    'The pokopiaguide.com tower challenge walkthrough was read on December 11, 2026 and is rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia: Team Initiation Challenge Complete Walkthrough" was retired into this page, because it answered the same question from the same unverified copy.',
  ],
  sources: [SOURCES.updateHistory, SOURCES.create, SOURCES.walkthrough],
}

const RETIRED = {
  slug: 'team-initiation-guide',
  target: '/guides/team-initiation-challenge/',
  target_title: TEAM_INITIATION.title,
  old_title: 'Pokemon Pokopia: Team Initiation Challenge Complete Walkthrough',
  old_summary:
    'A walkthrough of the eight-stage Team Initiation Challenge at the tower on the beach, from the first Leppa Berry delivery to the ending.',
}

const PAGES = [{ slug: 'team-initiation-challenge', guide: TEAM_INITIATION }]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Team initiation release aborted:')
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

const retiredRecord = guides.find((item) => item.slug === RETIRED.slug)
if (
  retiredRecord &&
  !String(retiredRecord.data_status || '').toLowerCase().includes('community guide copy')
) {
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
  '# Both tower challenge pages answered the same question from the same',
  '# unverified copy. One page was rewritten from a fetched walkthrough.',
  `${source} ${RETIRED.target} 301`,
].join('\n')
fs.writeFileSync(
  redirectsPath,
  `${keptLines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')}${redirectBlock}\n`,
)

// --- redirect map --------------------------------------------------------
const mapPath = path.join(root, 'reports', 'url-redirect-map.json')
const redirectMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'))
const url = source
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
    'The retired page was a near-verbatim copy of a pokopiawiki.com article (94% measured overlap) and that origin site answers with a bot check, so its stage list could not be verified where it came from. The target was written from the pokopiaguide.com tower challenge walkthrough, is indexable, and answers the same question: the eight stages, the items each one needs and how the ending is triggered. Where the two disagree the target page says so.',
}
if (existingIndex >= 0) redirectMap.urls[existingIndex] = record
else redirectMap.urls.push(record)

// One URL, one record: an earlier run of the materials script wrote a doubled
// slash and then a second copy of the same URL, so the list is deduplicated
// here.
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
