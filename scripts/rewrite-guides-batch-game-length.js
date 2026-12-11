#!/usr/bin/env node
/**
 * Release packet: the game length guide.
 *
 * The two near-verbatim copies of this question quoted hour figures - 20 to
 * 40 hours for the story, 60 to 80 for full completion, 80 to 120 for a
 * platinum - and neither could be traced to a source that could be read. The
 * page is therefore written as what the evidence actually supports: no
 * published completion time, and the structure that determines your own pace.
 *
 * Sources, read on December 11, 2026:
 *   https://www.nintendo.com/us/store/products/pokemon-pokopia-switch-2/
 *   https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120
 *   https://pokopiaguide.com/guides/pokopia-reviews
 *   https://pokopiaguide.com/guides/environment-level-guide
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const STORE_SOURCE = {
  label: 'Nintendo Store: Pokemon Pokopia for Nintendo Switch 2',
  url: 'https://www.nintendo.com/us/store/products/pokemon-pokopia-switch-2/',
  type: 'official',
}
const UPDATE_HISTORY_SOURCE = {
  label: 'Nintendo Support: Pokemon Pokopia update history',
  url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
  type: 'official',
}
const REVIEWS_SOURCE = {
  label: 'Pokopia Guide: Pokemon Pokopia Reviews - Metacritic and Critic Scores',
  url: 'https://pokopiaguide.com/guides/pokopia-reviews',
  type: 'community',
}
const LEVEL_SOURCE = {
  label: 'Pokopia Guide: Pokopia Environment Level Guide',
  url: 'https://pokopiaguide.com/guides/environment-level-guide',
  type: 'community',
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const GAME_LENGTH = {
  title: 'How Long to Beat Pokemon Pokopia: What the Game Publishes',
  seo_title: 'How Long to Beat Pokemon Pokopia',
  seo_description:
    'How long to beat Pokemon Pokopia: Nintendo publishes no completion time, so here is what paces the game - daily requests, town levels and daily limits.',
  seo_keyword: 'pokemon pokopia how long to beat',
  category: 'guides',
  answer:
    'Nintendo publishes no completion time for Pokemon Pokopia - the Store listing has no playtime field and no update entry gives a figure. What you can plan around is the structure: requests that renew every morning, four towns that have to reach Environment Level 5, a legendary hunt limited to one island per day, and three DLC parts on separate dates.',
  content: `The honest answer to how long it takes to beat Pokemon Pokopia is that nobody on this site could find a published figure, so this page does not invent one.

Nintendo's own pages do not carry a playtime estimate. The Store listing for the game lists the release date of March 5, 2026, the price, the player counts for single system, local wireless and online play, and the game file size, and it has no playtime field at all. The Nintendo Support update history is the other official page that describes the game in detail, and no entry in it, from version 1.0.0 through version 3.0.0 of December 8, 2026, gives a completion or story-length number.

The community does not publish one either. The review round-up carries the scores - a Metascore of 89 for the base game, with an earlier launch snapshot of 90, and critic scores from Dexerto at 10/10 through The Gamer at 3/5 - but it gives no story hours, no full-completion hours and no platinum hours. Copies of this question that quoted figures such as 20 to 40 hours for the story or 80 to 120 hours for full completion came from an article that could not be read at its origin, so those numbers are not repeated here.

What the sources do give is the shape of the work, and that is the more useful answer because it is what actually paces a playthrough.

The first constraint is the daily loop. Pokemon requests renew every day, which means most of the game's progress is capped by how many days you play rather than by how long a session lasts. The second is the Environment Level. Every town runs its own level from 1 to 10, and the rating comes from the summed comfort of the Pokemon living there, so the level climbs as you complete requests and improve habitats rather than as you clear a checklist. Four locations have to reach Level 5 to finish the story: the Withered Wastelands, Bleak Beach, Rocky Ridges and Sparkling Skylands.

The third constraint is the legendary hunt, and it is the most strictly daily-gated part of the game. You show a doll to Drifloon to open a Dream Island, and the community Dream Island guide is explicit that you may enter only one island per day, with the island resetting at 5:00 AM. The spawn is random and its probability is low, so a legendary collection is a matter of returning daily rather than grinding one afternoon. The rare residents count for more than ordinary ones when a town level is calculated, which is why the legendary Pokemon - Articuno, Zapdos and Moltres, Ho-Oh and Lugia, and the ones tied to the island dolls such as Raikou, Entei and Mewtwo - pull a town's level up faster once they are actually in residence.

The fourth is the calendar. The Expansion Pass is three parts on three dates: Part 1, Bubbly Basin, in August 2026, Part 2, Dazzling Decorations, in December 2026, and Part 3 in 2027. That adds calendar time rather than hours, which matters if you are asking how long the whole experience lasts rather than how long a sitting lasts.

So if you want your own number, the measurable parts are the days you play, the requests you clear per day, the towns you take to Level 5, and how many days it takes to collect the legendaries you want. Nobody has published a reliable hours-to-platinum figure that this site could read and verify, and this page will not stand one in.`,
  steps: [
    'Treat the game as a daily game: requests renew each morning, so the number of days you play matters more than the length of a session.',
    'Plan the story around the four towns that have to reach Environment Level 5 - the Withered Wastelands, Bleak Beach, Rocky Ridges and Sparkling Skylands - and build habitats rather than waiting on a checklist.',
    'Expect Environment Level 10 in a town to need a large resident population, which the community guide puts at roughly 30 to 40 Pokemon per town.',
    'Budget a daily slot for the legendary hunt, because only one Dream Island can be entered per day and it resets at 5:00 AM.',
    'Check the Expansion Pass calendar before planning a full run, because the three parts arrive on separate dates and the third part is dated 2027.',
  ],
  recommended_setup: [
    'A daily slot rather than a weekly one, because requests renew each day and the legendary islands are limited to one entry per day.',
    'A habitat plan for each town, because Environment Level is driven by the comfort of the Pokemon living there rather than by a checklist.',
    'The doll you need for the legendary islands ready to use, so the daily island slot is not wasted.',
    'The official part dates in your calendar, because the Expansion Pass content arrives in three separate drops.',
  ],
  common_mistakes: [
    'Planning around an hours-to-platinum figure, because no source on this site could be read that publishes one.',
    'Treating a long single session as progress, when requests renew daily and the daily cap applies to the whole loop.',
    'Leaving the legendaries to the end, because one island per day and a 5:00 AM reset means they take calendar days, not a final afternoon.',
    'Expecting the DLC to arrive at once, because the three Expansion Pass parts have three different dates.',
  ],
  faqs: [
    {
      question: 'Is there an official completion time for Pokemon Pokopia?',
      answer:
        'No. The Nintendo Store listing gives the release date, price, player counts and file size, and it carries no playtime field, and no entry in the Nintendo Support update history through version 3.0.0 gives a completion estimate.',
    },
    {
      question: 'How long does it take to finish the main story in Pokemon Pokopia?',
      answer:
        'No source this site could read publishes a story hour count. The structure is documented, though: requests renew every day, four towns have to reach Environment Level 5, and the story therefore moves at the pace of the daily request loop.',
    },
    {
      question: 'How long does it take to collect every legendary Pokemon?',
      answer:
        'That part is daily-limited. The community Dream Island guide says you may enter only one island per day and the island resets at 5:00 AM, with random low-probability legendary spawns, and that Raikou and Mewtwo may need story progress before they appear.',
    },
    {
      question: 'Does the Expansion Pass DLC add more time to the game?',
      answer:
        'It adds calendar time rather than hours. The three parts arrive on separate dates: Bubbly Basin in August 2026, Dazzling Decorations in December 2026, and the third part in 2027.',
    },
  ],
  confirmed_context: [
    'The Nintendo Store listing for Pokemon Pokopia, read on December 11, 2026, lists the release date as March 5, 2026, the price, the player counts and the game file size, and carries no playtime or completion-time field.',
    'The Nintendo Support update history, read on the same day, covers versions 1.0.0 through 3.0.0 of December 8, 2026 and contains no entry that gives a story length, completion time or hours-to-platinum figure.',
    'A community review round-up, read on December 11, 2026, lists a Metascore of 89 for the base game with an earlier launch snapshot of 90, and critic scores from Dexerto at 10/10 to The Gamer at 3/5, and gives no story hours, no completion hours and no platinum hours.',
    'A second community guide, read on the same day, states that each town runs an Environment Level from 1 to 10 based on the summed comfort of its resident Pokemon, that requests renew each day, that four locations must reach Level 5 to finish the story, and that legendary and Mythical Pokemon have a greater impact on the level than regular Pokemon.',
    'The same guide suggests befriending roughly 30 to 40 Pokemon per town to move a town toward Level 10.',
    'The community Dream Island guide, as published on this site, states that a doll is shown to Drifloon to open an island, that only one island may be entered per day, that the island resets at 5:00 AM, that the legendary spawn is random with low probability, and that Raikou and Mewtwo may require prior story encounters.',
  ],
  editorial_limits: [
    'No source on this site publishes a story hour count, a full-completion hour count or a hours-to-platinum figure, so the page gives none.',
    'The hour figures quoted by the copies this page replaces - 20 to 40 hours for the story, 60 to 80 for full completion and 80 to 120 for a platinum - came from an article that could not be read at its origin, so they are not repeated.',
    'The roughly 30 to 40 Pokemon per town figure is a suggestion in the community environment level guide, not a measured requirement.',
    'The island reset time and the daily entry limit come from the community Dream Island guide and are not published by Nintendo.',
    'The page states that no reliable hours-to-platinum figure could be read and verified, rather than estimating one.',
  ],
  source_notes: [
    'The Nintendo Store listing and the Nintendo Support update history were read on December 11, 2026 and are cited for what they do and do not publish.',
    'The community review round-up and the community environment level guide were read on the same day and are rewritten here in Pokopia Portal words.',
    'The near-verbatim pages "Game Length: How Long to Beat Pokopia?" and "Pokopia Game Length (2026)" were replaced by one page, because two pages answering the same question with unverifiable figures was the problem to fix, not something to keep.',
    'The surviving page is labelled community-confirmed because the structural claims come from community guides; the official pages are cited for the absence of a published playtime.',
  ],
  sources: [STORE_SOURCE, UPDATE_HISTORY_SOURCE, REVIEWS_SOURCE, LEVEL_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no completion time, so this guide is labelled community-confirmed. The Store listing and the update history are cited for the absence of a playtime figure, and the scores, Environment Level rules and daily limits come from community guides read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['articuno', 'zapdos', 'moltres', 'ho-oh', 'lugia', 'raikou', 'entei', 'mewtwo'],
  image_alt:
    'Pokemon Pokopia game length guide illustration: a town with a level meter, a calendar showing daily requests and a Dream Island seen once per day',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PAGES = [{ slug: 'game-length', guide: GAME_LENGTH }]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Game length release aborted:')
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
