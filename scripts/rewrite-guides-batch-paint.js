#!/usr/bin/env node
/**
 * Release packet: the paint guide.
 *
 * The existing `how-to-get-paint` record was a near-verbatim copy of a
 * pokopiawiki.com article (91% measured overlap) with a keyword of "pokopia"
 * and no sources. It is rewritten here from pages that were fetched and read
 * on December 11, 2026.
 *
 * The question this page answers is the colour question: which berry makes
 * which paint colour, where the rare colours come from, and how a colour
 * actually gets onto a piece of furniture. The separate, already published
 * `item-customization-guide` answers the customization question - the berry,
 * Crush and Smearguru loop and how patterns are learned - so the two pages
 * share the official Nintendo tips article and link each other, and the
 * colour tables live here only.
 *
 * Official sources, all read on December 11, 2026:
 *   https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120
 *   https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/
 *   https://pokopia.pokemon.com/en-us/discover/
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/guides/paint-guide
 *   https://pokopiaguide.com/guides/how-to-get-white-paint
 *
 * Where the two community pages do not cover the same ground, the page says
 * so: the white paint page names no black paint route at all, so the black
 * berry results and the shop levels rest on the paint guide alone.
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
  tips: {
    label: 'Nintendo: Get the most out of Pokemon Pokopia with these helpful tips',
    url: 'https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/',
    type: 'official',
  },
  discover: {
    label: 'Pokemon Pokopia official site: Discover the Pokemon',
    url: 'https://pokopia.pokemon.com/en-us/discover/',
    type: 'official',
  },
  paint: {
    label: 'Pokopia Guide: Paint guide for Pokemon Pokopia',
    url: 'https://pokopiaguide.com/guides/paint-guide',
    type: 'community',
  },
  whitePaint: {
    label: 'Pokopia Guide: How to get white paint in Pokemon Pokopia',
    url: 'https://pokopiaguide.com/guides/how-to-get-white-paint',
    type: 'community',
  },
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const PAINT = {
  title: 'How to Get Paint Colors in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Paint Colors Guide',
  seo_description:
    'How to get paint colors in Pokemon Pokopia: the berry-to-color table, where rare white and black paint come from, and how to apply paint with Smearguru.',
  seo_keyword: 'pokemon pokopia how to get paint colors',
  category: 'guides',
  answer:
    'Paint comes from berries in Pokemon Pokopia. A Pokemon with the Crush specialty processes them, and each berry type has its own color: Leppa gives Red, Chesto Blue, Lum Green, Aspear Yellow, Pecha Pink and Rawst Cyan. White and Black are rare results, and paint can also be bought in the Palette Town shop.',
  content: `The color of your furniture, your house and your building parts in Pokemon Pokopia comes from paint, and paint comes from berries. Nintendo's own tips article states the rule without the details: "If you bring berries to a Pokemon that has the Crush specialty, they can make paint for you." What Nintendo does not publish is the part a player actually needs, which is the color table. A community guide on the paint system supplies it, and this page is built on that guide plus the official pages.

Six berries make six basic colors. A Leppa Berry is processed into Red paint, a Chesto Berry into Blue, a Lum Berry into Green, an Aspear Berry into Yellow, a Pecha Berry into Pink, and a Rawst Berry into Cyan. The same guide notes that Rawst Berries can be picked up in the wild, grown from a seed, traded for, or copied by photographing another player's tree, so a color is only as scarce as the berry you are willing to farm.

White and Black sit outside that list as the rare results. White comes out of Leppa, Chesto or Lum berries, and Black out of Pecha, Rawst or Aspear. A second community page, written for the white paint question alone, agrees on the white side and calls it "a rare color roll, not the normal result", so a single berry is not a dependable way to get it and the advice there is to gather a batch first and process in batches. That page names no black paint route at all, so the black berry results rest on the paint guide by itself.

Ten more colors are mixtures of the ones above. Green and Cyan make Turquoise, Red and Yellow make Orange, Pink and Blue make Purple, Red and Green make Brown, Red and Pink make Magenta, Green and Yellow make Yellow-Green, White and Black make Gray, Red and Blue make Dark Purple, Blue and Black make Dark Blue, and Blue and White make Light Blue.

There is a second route to color that does not involve berries at all, and it is the reliable one for the rare shades. The paint guide says paint enters the shop at Palette Town Environment Level 5 with limited stock, and that Level 10 unlocks unlimited black and white paint. Its own warning is practical: if only the limited listing is still showing at Level 10, buy out that stock and reopen the shop. The white paint page adds that the paint system lets you buy paint directly from the shop, and it recommends buying for small jobs and farming berries for large themed builds.

Applying a color is a separate step from having it. The paint guide says the painting system is unlocked upon reaching Bleak Beach, and that Smearguru is the resident artist on the south side of the town, where you take furniture to have its colors or patterns changed. Nintendo's tips article says the same thing from the official side: "Then, you can bring the paint to Smearguru to change the colors and patterns on certain items." The official character page describes Smearguru as "What a colorful chum! It looks like quite the prolific painter!" There is also a throwable route. A coloring balloon is equipped and thrown at a target to change its color, and the guide says balloons can paint furniture and buildings, which makes them the faster option when you are recoloring a wall rather than a single item.

What can be painted is broad. The community guide claims over 200 compatible items across furniture, kitchenware, decorations, walls, floors, roofs and fences, and it notes that some furniture takes a different color for each component. Patterns are the fabric side of the same system: they mainly apply to items such as sofas, cushions and rugs, the guide counts ten basic patterns with 22 or more available on Dream Island, and applying one costs between 1 and 3 units of paint.

The official update history adds what changed over time. Version 2.0.0, released August 4, 2026, lists the items that became paintable in that update - stylish stool, handrail, metal chain, workbench, vending machine, bike, bookcase, Pokemon Center counter, arrow sign and rope - and records that the visibility of the target item when painting with paint balloons was improved. The same version records that when processing berries in the community box, paint may not be produced correctly, and that painting certain items may use more paint than intended. Version 3.0.0, released December 8, 2026, adds that spotlights can now be painted and that the order of patterns when using Smearguru's Paint specialty was simplified.

No source publishes the chance of a rare white or black roll, how much paint one berry or one batch yields, the recipe or material cost of a coloring balloon, or what Smearguru charges in paint. The full list of paintable items is not published either, and the shop levels and the black berry results come from one community page only.`,
  steps: [
    'Keep a Pokemon with the Crush specialty near your storage, because berries cannot be processed into paint without one.',
    'Gather the berry for the color you want: Leppa for Red, Chesto for Blue, Lum for Green, Aspear for Yellow, Pecha for Pink or Rawst for Cyan.',
    'Give the berries to the Crush Pokemon for processing, then collect the paint it produces.',
    'For white or black, either process a batch for the rare roll or buy the color at the Palette Town shop, which stocks paint from Environment Level 5 and unlimited black and white paint at Level 10.',
    'Carry the paint to Smearguru on the south side of Bleak Beach to recolor the item, or equip a coloring balloon and throw it at the target.',
  ],
  recommended_setup: [
    'A Crush-specialty Pokemon kept close to storage, so a berry can be turned into paint without a walk across town.',
    'A berry stock of the base colors, because the ten mixed colors are built from red, blue, green, yellow, pink and cyan.',
    'Money in hand before you hit Environment Level 10, because that is where the unlimited black and white stock appears.',
  ],
  common_mistakes: [
    'Expecting one berry to give white or black, when both are described as a rare roll and the advice is to process a batch.',
    'Buying paint before Palette Town reaches Environment Level 5, because the shop does not carry it before that.',
    'Assuming a Level 10 shop means unlimited everything, because the unlimited stock applies to black and white paint specifically.',
    'Walking to Smearguru before reaching Bleak Beach, because the painting system unlocks there.',
  ],
  faqs: [
    {
      question: 'Which berry gives which paint color in Pokemon Pokopia?',
      answer:
        'A Leppa Berry gives Red, a Chesto Berry Blue, a Lum Berry Green, an Aspear Berry Yellow, a Pecha Berry Pink and a Rawst Berry Cyan, according to the community paint guide.',
    },
    {
      question: 'How do I get white paint in Pokemon Pokopia?',
      answer:
        'White is a rare result from Leppa, Chesto or Lum berries, so process a batch rather than a single berry, or buy it at the Palette Town shop, where Level 10 unlocks unlimited white paint.',
    },
    {
      question: 'How do I get black paint in Pokemon Pokopia?',
      answer:
        'One community guide lists Black as a rare result from Pecha, Rawst and Aspear berries and says Palette Town Environment Level 10 unlocks unlimited black and white paint, while a second community page names no black route at all.',
    },
    {
      question: 'How do I apply paint in Pokemon Pokopia?',
      answer:
        'Take the item to Smearguru on the south side of Bleak Beach to have its colors changed, or equip a coloring balloon and throw it at the target, which the community guide says can paint furniture and buildings.',
    },
    {
      question: 'What are the mixed paint colors in Pokemon Pokopia?',
      answer:
        'Green and Cyan make Turquoise, Red and Yellow Orange, Pink and Blue Purple, Red and Green Brown, Red and Pink Magenta, Green and Yellow Yellow-Green, White and Black Gray, Red and Blue Dark Purple, Blue and Black Dark Blue, and Blue and White Light Blue.',
    },
  ],
  confirmed_context: [
    'The official tips article of April 30, 2026 states that berries given to a Pokemon with the Crush specialty become paint, and that the paint is then brought to Smearguru to change the colors and patterns on certain items.',
    'The official character page describes Smearguru as "What a colorful chum! It looks like quite the prolific painter!"',
    'One community guide gives the berry-to-color table, the rare white and black results, the ten mixed colors, and the Palette Town shop levels for paint.',
    'A second community guide confirms white as a rare color roll from Leppa, Chesto or Lum berries, and states that paint can be bought directly from the shop.',
    'The official update history records in version 2.0.0 of August 4, 2026 that a list of items became paintable and that the visibility of the target item when painting with paint balloons was improved.',
  ],
  editorial_limits: [
    'No source publishes the probability of a rare white or black roll, so the page cannot tell you how many berries to process.',
    'No source publishes how much paint a single berry or a single batch yields.',
    'The coloring balloon recipe and its material cost are not published by either community guide.',
    'Neither the community guides nor the official pages publish the paint cost of a Smearguru recolor.',
    'The black berry results and the shop environment levels come from one community page only, and the second community page names no black route.',
  ],
  source_notes: [
    'The official update history, the Nintendo tips article and the official character page were read on December 11, 2026 and are cited for the paint rules they state and for the change log entries they carry.',
    'The community paint guide and the community white paint guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Guide: How to Get Paint" was rewritten in place rather than copied, because its original source could not be read.',
  ],
  sources: [SOURCES.updateHistory, SOURCES.tips, SOURCES.discover, SOURCES.paint, SOURCES.whitePaint],
  related_pokedex: ['smeargle', 'onix', 'dugtrio'],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes the berry, Crush and Smearguru rules but no color table, so this guide is labelled community-confirmed. Every berry color, rare roll and shop level here comes from community guides read on December 11, 2026, and the page says which parts only one of them covers.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  image_alt:
    'Pokemon Pokopia paint guide illustration: berries, a palette of paint colors, Smearguru and a coloring balloon',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PAGE = { slug: 'how-to-get-paint', guide: PAINT }

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Paint release aborted:')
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

for (const page of [PAGE]) {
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
for (const page of [PAGE]) {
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

console.log(
  `Released ${PAGE.slug}: ${wordCount(PAINT.content)} words, ${PAINT.faqs.length} FAQs, ${PAINT.related_pokedex.length} Pokedex links.`,
)
