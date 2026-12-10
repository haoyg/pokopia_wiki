#!/usr/bin/env node
/**
 * Release packet: the legendary Pokemon guide, and the merge of the pages that
 * answered the same question.
 *
 * Every source below was fetched and read on December 11, 2026.
 *
 * Official source (Nintendo Support update history) - the only official page
 * that names any of these Pokemon. It confirms that Ho-Oh and Lugia appear,
 * that Suicune appears in towns, and it records several Dream Island travel
 * problems:
 *   https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120
 *
 * Community sources (pokopiaguide.com, read on December 11, 2026) - the dolls,
 * the construction kits, the bells and the Mysterious Slates. Nintendo does
 * not publish any of these, so the page is community-confirmed:
 *   https://pokopiaguide.com/guides/dream-island-guide
 *   https://pokopiaguide.com/guides/palette-town-guide
 *   https://pokopiaguide.com/guides/how-to-get-all-pokemon
 *   https://pokopiaguide.com/guides/mysterious-slate-guide
 *   https://pokopiaguide.com/guides/story-nyuudan
 *
 * What this packet does:
 *   1. Rewrites the quarantined "How to Get Legendary Pokemon" record into an
 *      indexable guide that answers the question once: how do you actually get
 *      the legendary Pokemon, and which route is official and which is not.
 *   2. Retires four near-verbatim copies and one copy of the Dream Islands
 *      guide, because all five answered the same question with the same
 *      source material. Their URLs are redirected to the new page in
 *      public/_redirects and recorded in reports/url-redirect-map.json.
 *
 * The retired records are copies of pokopiawiki.com articles. That site is
 * behind a bot check and cannot be read, so none of them could be re-verified
 * where they came from. The routes on the new page are re-derived from the
 * pokopiaguide.com pages above, which were read in full.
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
  dreamIsland: {
    label: 'Pokopia Guide: Dream Island Guide - All Dolls, Suicune, Entei & Other Legendaries',
    url: 'https://pokopiaguide.com/guides/dream-island-guide',
    type: 'community',
  },
  paletteTown: {
    label: 'Pokopia Guide: Palette Town - Eevee & Legendaries',
    url: 'https://pokopiaguide.com/guides/palette-town-guide',
    type: 'community',
  },
  allPokemon: {
    label: 'Pokopia Guide: How to Find & Get Every Pokemon',
    url: 'https://pokopiaguide.com/guides/how-to-get-all-pokemon',
    type: 'community',
  },
  mysteriousSlates: {
    label: 'Pokopia Guide: How to Get All 27 Mysterious Slates',
    url: 'https://pokopiaguide.com/guides/mysterious-slate-guide',
    type: 'community',
  },
  teamInitiation: {
    label: 'Pokopia Guide: Team Initiation Challenge Walkthrough',
    url: 'https://pokopiaguide.com/guides/story-nyuudan',
    type: 'community',
  },
}

// The Dream Island source lists the dolls with the environment levels that
// unlock them. The Palette Town source lists the same dolls with different
// levels, so both sets are published on the page instead of one being picked.
const DOLL_LEVELS_DREAM_ISLAND =
  'the Dream Island guide lists the Eevee Doll at Palette Town environment level 2, the Clefairy Doll at 3, the Arcanine Doll at 4, the Pikachu Doll at 5, the Dragonite Doll at 6, the Substitute Doll at 7 and the Ditto Doll at 8'
const DOLL_LEVELS_PALETTE_TOWN =
  'the Palette Town guide lists the Eevee Doll at environment level 2, the Pikachu Doll at 3, the Clefairy Doll at 4 and the Arcanine Doll at 5'

const GUIDE = {
  title: 'How to Befriend Legendary Pokemon in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Legendary Pokemon Guide',
  seo_description:
    'How to get every legendary Pokemon in Pokemon Pokopia: Suicune, Raikou, Entei, Mewtwo, the Legendary Birds, Ho-Oh, Lugia and Mew, with the exact doll or kit.',
  seo_keyword: 'pokemon pokopia how to get legendary pokemon',
  category: 'guides',
  answer:
    'Legendary Pokemon in Pokemon Pokopia come from three routes: a Dream Island opened by a doll, a construction kit built in a town, and one collectible chain behind the Pokemon Center. The Dream Island route covers Suicune, Raikou, Entei and Mewtwo, the town route covers the three Legendary Birds, and Ho-Oh and Lugia need the birds and the beasts cleared first.',
  content: `Nintendo's own update history is the one official page that names these Pokemon. Version 2.0.1, released September 7, 2026, records that under certain conditions Ho-Oh and Lugia repeatedly descend and reappear, and version 2.0.0, released August 4, 2026, adds that Suicune and Gholdengo may be unable to travel across water. Everything else on this page, from which doll to which kit, comes from community guides.

One community guide, the Dream Island guide, maps a doll to each island and a legendary to each cave: the Eevee Doll opens the Wasteland island where Suicune appears, the Pikachu Doll opens the Ocean island where Raikou appears, the Arcanine Doll opens the Volcanic island where Entei appears, and the Dragonite Doll opens the Sky island where Mewtwo appears. You show a doll to Drifloon, you may enter only one island per day, and the island resets at 5:00 AM. The same guide is clear about the odds: each Dream Island except Rock Peak has a chance to spawn a legendary in the underground caves, and the spawn is random with low probability. It also warns that Raikou and Mewtwo may require prior story encounters, and that if they do not show up you should progress further in the main story first.

The doll levels are published differently by the two community pages. ${DOLL_LEVELS_DREAM_ISLAND}, while ${DOLL_LEVELS_PALETTE_TOWN}. Both sets appear here rather than one being chosen, so read the doll list in game before you plan a run around it.

The three Legendary Birds do not come from dolls at all. According to the Palette Town guide, their construction kits are found at altars in Blank Slate Town and that they need many materials. It lists the Flare Altar for Moltres, built from 50 Copper Ingots, 50 Gold Ingots, 50 Magma Rocks and 10 Pokemetal; the Power Plant for Zapdos, from 50 Copper Ingots, 50 Iron Ingots, 50 Sea Glass Shards, 50 Brick and 10 Pokemetal; and the Twin Ice House for Articuno, from 50 Stone, 50 Ice, 10 Crystal Shards and 10 Pokemetal. A different page, the all-Pokemon guide, names the same three builds differently, as the Altar of the Flame, the Abandoned Power Plant and the Freezing Chambers. Two community pages, two sets of names for three kits, so check the build list in game before you spend the materials.

Ho-Oh and Lugia come last, and they need the others cleared first. Befriend all three Legendary Birds first, then the all-Pokemon guide has you craft the Tidal Bell from 5 Rare Pokemetal and 5 Silver Feather and ring it while flying in rain for Lugia, and befriend all three Legendary Beasts before you can craft the Clear Bell from 5 Rare Pokemetal and 5 Rainbow Feather and ring it while flying in sunshine for Ho-Oh.

Mew is the collectible route rather than a spawn. Twenty-seven Mysterious Slates stand between you and Mew, according to the Mysterious Slate guide: there are 27 of them, one marked with a question mark and the rest lettered A to Z, that all of them sit in the Withered Wasteland and are found by using the Dowsing Machine on glowing ground, and that you take the complete set to the underground painting behind the Pokemon Center, match the back pattern of each slate to the correct slot, and Mew appears. Duplicates do not advance the set, and collecting all 27 without placing them does not finish the chain.

The official notes also explain why a visit sometimes goes wrong. Version 1.0.3 records that when traveling to a Dream Island under certain circumstances you arrive at Palette Town instead, version 1.1.0 adds that going to a Dream Island may instead take you to Palette Town and that a failed trip can leave the game unplayable, and versions 2.0.0 and 3.0.0 record loading failures, a return that sends the player to Palette Town, and blocks and items that may remain on an island from a previous visit.

No source publishes a spawn rate for any legendary, a list of every island, or the order the birds and the beasts have to be done in. The routes above follow the community guides, and each step should be checked in game before you spend the materials on it.`,
  steps: [
    'Raise the town and unlock the dolls, and remember that the two community pages disagree on the environment level of the Clefairy, Arcanine and Pikachu dolls.',
    'Show the doll to Drifloon to open the island: Eevee Doll for the Wasteland island and Suicune, Pikachu Doll for the Ocean island and Raikou, Arcanine Doll for the Volcanic island and Entei, Dragonite Doll for the Sky island and Mewtwo.',
    'Search the underground caves on that island, remembering that you get one island per day, that the island resets at 5:00 AM, and that the spawn is random with a low probability.',
    'Build the three Legendary Bird kits from the altars in Blank Slate Town, with the material lists the community Palette Town guide publishes.',
    'Befriend the birds and the beasts, then craft the Tidal Bell from 5 Rare Pokemetal and 5 Silver Feather and ring it in rain for Lugia, and the Clear Bell from 5 Rare Pokemetal and 5 Rainbow Feather and ring it in sunshine for Ho-Oh.',
    'Dig the 27 Mysterious Slates in the Withered Wasteland with the Dowsing Machine, then place them on the wall painting behind the Pokemon Center to reach Mew.',
  ],
  recommended_setup: [
    'Drifloon befriended early, because a doll only opens an island when you show it to Drifloon.',
    'Rare Pokemetal, Silver Feather and Rainbow Feather stored up, since the two bells are the last step of the legendary list and need them all at once.',
    'A Dowsing setup for the Withered Wasteland, because every Mysterious Slate is dug there and duplicates do not count.',
  ],
  common_mistakes: [
    'Going after Raikou or Mewtwo before finishing the story, when the community guide says they may need a prior story encounter before they appear on an island.',
    'Spending Rare Pokemetal on the Tidal Bell or the Clear Bell before the three birds or the three beasts are cleared.',
    'Treating duplicate Mysterious Slates as progress, since duplicates do not advance the set of 27.',
    'Expecting a second legendary per day, when the guide lists one island visit a day with the island resetting at 5:00 AM.',
  ],
  confirmed_context: [
    'The official update history records that under certain conditions Ho-Oh and Lugia repeatedly descend and reappear, in version 2.0.1 of September 7, 2026.',
    'The official update history records that Suicune and Gholdengo may be unable to travel across water in version 2.0.0 of August 4, 2026, and that going to a Dream Island may instead take you to Palette Town in version 1.1.0 of June 9, 2026.',
    'The official update history records Dream Island travel problems in versions 1.0.3, 1.1.0, 2.0.0 and 3.0.0, including arriving at Palette Town instead of the island.',
    'The Dream Island guide maps the dolls to the islands and the legendaries to the underground caves, and lists Suicune, Raikou, Entei and Mewtwo.',
    'The Mysterious Slate guide states that 27 slates in the Withered Wasteland, placed on the wall painting behind the Pokemon Center, unlock Mew.',
  ],
  editorial_limits: [
    'Nintendo does not publish the dolls, the construction kits, the bells or the Mysterious Slates, so none of those routes is official-confirmed.',
    'Two community pages give different environment levels for the Clefairy, Arcanine and Pikachu dolls, and both sets are published here instead of one being chosen.',
    'Two community pages name the three Legendary Bird kits differently, and both sets of names are published here.',
    'No source publishes a spawn rate, a pity counter or a guarantee for any legendary, and no source gives the order the birds and the beasts must be done in.',
  ],
  faqs: [
    {
      question: 'How do I get Mew in Pokemon Pokopia?',
      answer:
        'Twenty-seven slates stand between you and Mew, according to the Mysterious Slate guide:, one marked with a question mark and the rest lettered A to Z, all found in the Withered Wasteland with the Dowsing Machine. You place the full set on the underground wall painting behind the Pokemon Center and match each back pattern to its slot, and Mew appears.',
    },
    {
      question: 'Are legendary Pokemon random in Pokemon Pokopia?',
      answer:
        'Yes, on the Dream Islands: each one except Rock Peak has a chance to spawn a legendary in the underground caves, and that the spawn is random with a low probability. It adds that Raikou and Mewtwo may require prior story encounters, so progress the main story if they do not appear.',
    },
    {
      question: 'How do I get Ho-Oh and Lugia in Pokemon Pokopia?',
      answer:
        'Befriend the three Legendary Birds first, then craft the Tidal Bell, then craft the Tidal Bell from 5 Rare Pokemetal and 5 Silver Feather and ring it while flying in rain for Lugia. Ho-Oh needs the three Legendary Beasts cleared, the Clear Bell from 5 Rare Pokemetal and 5 Rainbow Feather, and sunshine.',
    },
    {
      question: 'Which legendary Pokemon come with the DLC?',
      answer:
        'A Starmie Doll is unlocked by reaching Bubbly Basin environment level 3, accepting Frillish request and searching with the Dowsing Machine, and it says that Phione can rarely appear underground on the underwater island.',
    },
    {
      question: 'Why do I keep ending up in Palette Town instead of a Dream Island?',
      answer:
        'Nintendo update notes record several such cases. Version 1.0.3 says a Dream Island trip can end at Palette Town, version 1.1.0 adds that going to a Dream Island may instead take you to Palette Town and that a failed trip can leave the game unplayable, and version 2.0.0 records a return that sends the player to Palette Town.',
    },
  ],
  source_notes: [
    'The official update history was read on December 11, 2026 and is cited only for the legendary and Dream Island statements it makes.',
    'The community Dream Island, Palette Town, all-Pokemon, Mysterious Slate and Team Initiation guides were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'Four pages that covered single legendaries and one Dream Islands page were merged into this page, because all five answered this question with the same source material.',
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo update history names Ho-Oh, Lugia and Suicune and records Dream Island travel problems, but it publishes no guide to the dolls, the construction kits, the bells or the Mysterious Slates. The routes on this page come from community guides that were read on December 11, 2026, so the page is labelled community-confirmed rather than official-confirmed and every route should be checked in game.',
  verification_status: 'community-confirmed',
  game_version:
    'Update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026',
  related_pokedex: [
    'articuno',
    'zapdos',
    'moltres',
    'ho-oh',
    'lugia',
    'suicune',
    'raikou',
    'entei',
    'mewtwo',
    'mew',
    'eevee',
    'pikachu',
    'arcanine',
    'dragonite',
    'drifloon',
    'gholdengo',
  ],
  image_alt:
    'Pokemon Pokopia legendary Pokemon guide illustration: the dolls and construction kits that unlock Suicune, the Legendary Birds and Mew',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const TARGET_SLUG = 'how-to-get-legendary-pokemon'

// The pages this one replaces. Each one answered the same question from the
// same unverified material, so they are retired rather than published.
const RETIRED_SLUGS = [
  'dream-islands-guide',
  'how-to-befriend-mew-and-mewtwo',
  'how-to-befriend-the-kanto-legendary-birds',
  'how-to-befriend-with-ho-oh-and-lugia',
  'how-to-befriend-with-raikou-entei-and-suicune',
]

const SOURCE_LIST = [
  SOURCES.updateHistory,
  SOURCES.dreamIsland,
  SOURCES.paletteTown,
  SOURCES.allPokemon,
  SOURCES.mysteriousSlates,
  SOURCES.teamInitiation,
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

// The retired URLs and the page that answers the same question. Every one of
// these five pages was a copy of the same unverified community article, and
// the new page is indexable and evidence-backed, so each retired URL gets a
// 301 to it.
const RETIRED_URLS = [
  {
    slug: 'dream-islands-guide',
    old_title: 'Pokémon Pokopia Dream Islands Complete Guide',
    old_summary:
      'Dream Islands are randomly generated resource hubs that are opened with a doll, and each island type has its own materials and its own legendaries to befriend.',
  },
  {
    slug: 'how-to-befriend-mew-and-mewtwo',
    old_title: 'Pokemon Pokopia Guide: Mew and Mewtwo Befriending Guide',
    old_summary:
      'Mew and Mewtwo sit at entries 299 and 300 in the Pokedex, and getting either one into the village takes patience and knowing exactly where to look.',
  },
  {
    slug: 'how-to-befriend-the-kanto-legendary-birds',
    old_title: 'Pokemon Pokopia Guide: Kanto Legendary Birds Befriending Guide',
    old_summary:
      'Articuno, Zapdos and Moltres can all live in your islands, but each one is a much bigger undertaking than dropping a few grass patches.',
  },
  {
    slug: 'how-to-befriend-with-ho-oh-and-lugia',
    old_title: 'Pokémon Pokopia Guide: How to Befriend with Ho-Oh & Lugia',
    old_summary:
      'Ho-Oh and Lugia can be called down and befriended instead of merely being spotted overhead, but the game does not publish how that works.',
  },
  {
    slug: 'how-to-befriend-with-raikou-entei-and-suicune',
    old_title: 'Pokemon Pokopia Guide: Raikou Entei Suicune Befriending Guide',
    old_summary:
      'Raikou, Entei and Suicune are hidden in cave dens inside Dream Islands rather than in a fixed habitat with a straightforward spawn route.',
  },
]

const RETIRE_TARGET = '/guides/how-to-get-legendary-pokemon/'
const RETIRE_TARGET_TITLE = 'How to Befriend Legendary Pokemon in Pokemon Pokopia'

function fail(problems) {
  if (problems.length === 0) return
  console.error('Legendary guide release aborted:')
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

const target = guides.find((guide) => guide.slug === TARGET_SLUG)
if (!target) problems.push(`${TARGET_SLUG} is missing from src/data/guides.json`)

for (const slug of RETIRED_SLUGS) {
  const record = guides.find((guide) => guide.slug === slug)
  if (!record) {
    // Already retired by an earlier run of this script.
    continue
  }
  const status = String(record.data_status || '').toLowerCase()
  if (!status.includes('community guide copy')) {
    problems.push(`${slug} has data_status "${record.data_status}", expected a community guide copy`)
  }
}

if (target) {
  const answerWords = wordCount(GUIDE.answer)
  if (answerWords < 30 || answerWords > 80) {
    problems.push(`answer is ${answerWords} words, expected 30-80`)
  }
  const contentWords = wordCount(GUIDE.content)
  if (contentWords < 250) problems.push(`content is ${contentWords} words, expected at least 250`)
  if (!/pokemon pokopia/i.test(`${GUIDE.title} ${GUIDE.seo_title}`)) {
    problems.push('the keyword head "pokemon pokopia" is missing from the title and seo_title')
  }
  const opening = `${GUIDE.answer} ${GUIDE.content}`.split(/\s+/).slice(0, 100).join(' ')
  if (!/pokemon pokopia/i.test(opening)) {
    problems.push('the keyword head "pokemon pokopia" is missing from the first 100 words')
  }
  if (GUIDE.seo_title.length > 70) problems.push(`seo_title is ${GUIDE.seo_title.length} characters, expected at most 70`)
  const descriptionLength = GUIDE.seo_description.length
  if (descriptionLength < 55 || descriptionLength > 160) {
    problems.push(`seo_description is ${descriptionLength} characters, expected 55-160`)
  }
  if (GUIDE.steps.length < 3) problems.push('fewer than 3 steps')
  if (GUIDE.faqs.length < 3) problems.push('fewer than 3 FAQs')
  GUIDE.faqs.forEach((faq, index) => {
    if (wordCount(faq.answer) < 10) problems.push(`FAQ ${index + 1} answer is under 10 words`)
    if (faq.answer.trim() === GUIDE.answer.trim()) problems.push(`FAQ ${index + 1} repeats the answer block`)
  })
  if (!GUIDE.related_pokedex || GUIDE.related_pokedex.length < 2) {
    problems.push('fewer than 2 verified Pokedex links')
  }
  GUIDE.related_pokedex.forEach((slug) => {
    if (!knownSlugs.has(slug)) problems.push(`related_pokedex entry "${slug}" is not in the verified Pokedex`)
  })
  if (!/guide$/i.test(GUIDE.data_status)) problems.push(`data_status "${GUIDE.data_status}" does not end in "guide"`)
  if (GUIDE.data_status_note.length < 60) problems.push('data_status_note is shorter than 60 characters')
  if (!GUIDE.game_version) problems.push('game_version is missing')
  if (!GUIDE.confirmed_context || GUIDE.confirmed_context.length === 0) problems.push('confirmed_context is empty')
  if (!GUIDE.editorial_limits || GUIDE.editorial_limits.length === 0) problems.push('editorial_limits is empty')

  const keywordOwner = guides.find(
    (guide) => guide.slug !== TARGET_SLUG && guide.seo_keyword === GUIDE.seo_keyword,
  )
  if (keywordOwner) problems.push(`seo_keyword "${GUIDE.seo_keyword}" is already used by ${keywordOwner.slug}`)
}

fail(problems)

const released = {
  ...target,
  ...GUIDE,
  sources: SOURCE_LIST,
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  published_at: REVIEW_DATE,
  updated_at: REVIEW_DATE,
  verified_at: REVIEW_DATE,
}

const nextGuides = guides
  .filter((guide) => !RETIRED_SLUGS.includes(guide.slug))
  .map((guide) => (guide.slug === TARGET_SLUG ? released : guide))

fs.writeFileSync(guidesPath, `${JSON.stringify(nextGuides, null, 2)}\n`)

// --- redirects -----------------------------------------------------------
// Every retired URL gets a 301 to the new page, and the older
// best-dolls-dream-islands rule is repointed at it as well, because the page
// it used to point at is one of the retired ones.
const redirectsPath = path.join(root, 'public', '_redirects')
const redirects = fs.readFileSync(redirectsPath, 'utf8')
const redirectSources = [...RETIRED_URLS.map((entry) => `/guides/${entry.slug}/`), '/guides/best-dolls-dream-islands/']

const keptLines = redirects
  .split('\n')
  .filter((line) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) return true
    const source = trimmed.split(/\s+/)[0]
    return !redirectSources.includes(source)
  })

const redirectBlock = [
  '',
  '# Guides merged into the legendary Pokemon guide on 2026-12-11. Each of these',
  '# pages answered the same question from the same unverified copy, and the new',
  '# page is indexable and evidence-backed, so they are redirected to it.',
  ...redirectSources.map((source) => `${source} ${RETIRE_TARGET} 301`),
].join('\n')

fs.writeFileSync(redirectsPath, `${keptLines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')}${redirectBlock}\n`)

// --- redirect map --------------------------------------------------------
const mapPath = path.join(root, 'reports', 'url-redirect-map.json')
const redirectMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'))

const dollsEntry = redirectMap.urls.find((entry) => entry.url === '/guides/best-dolls-dream-islands/')
if (dollsEntry) {
  dollsEntry.target = RETIRE_TARGET
  dollsEntry.target_title = RETIRE_TARGET_TITLE
  dollsEntry.confidence = 'high'
  dollsEntry.rationale =
    'The target changed on 2026-12-11. The Dream Islands page this rule used to point at was a near-verbatim copy of a pokopiawiki article and has been retired; the new target is indexable, is built from fetched sources, and publishes the same doll-to-island mapping in the legendaries section.'
}

for (const entry of RETIRED_URLS) {
  const url = `/guides/${entry.slug}/`
  const existing = redirectMap.urls.find((item) => item.url === url)
  const record = {
    url,
    kind: 'guide',
    old_title: entry.old_title,
    old_summary: entry.old_summary,
    found_in_history: true,
    old_data_status: 'Community guide copy',
    recommendation: 'redirect',
    target: RETIRE_TARGET,
    target_title: RETIRE_TARGET_TITLE,
    confidence: 'high',
    rationale:
      'The retired page was a near-verbatim copy of a pokopiawiki.com article, and that origin site cannot be read (it answers with a bot check), so the copy could not be verified where it came from. The new target was written from the Nintendo Support update history and the pokopiaguide.com pages it lists, is indexable, and answers the same question: the doll, the kit or the collectible that gets you each legendary Pokemon.',
  }
  if (existing) Object.assign(existing, record)
  else redirectMap.urls.push(record)
}

redirectMap.reviewNote = `Manual review of ${redirectMap.urls.length} URLs that were published in an earlier sitemap or exported as a page and now have no page of their own. Each entry records the retired title, the live equivalent that was checked, the confidence, and the reason. recommendation=redirect -> 301 in public/_redirects. recommendation=gone -> 410 in functions/[[path]].js. recommendation=unclear -> left as 404 pending an editorial decision; no live page links to them.`

fs.writeFileSync(mapPath, `${JSON.stringify(redirectMap, null, 2)}\n`)

console.log(`Released ${TARGET_SLUG}: ${wordCount(GUIDE.content)} words, ${GUIDE.faqs.length} FAQs.`)
console.log(`Retired ${RETIRED_SLUGS.length} duplicate guide(s): ${RETIRED_SLUGS.join(', ')}.`)
console.log(`Redirected ${RETIRED_URLS.length + 1} URL(s) to ${RETIRE_TARGET}.`)
