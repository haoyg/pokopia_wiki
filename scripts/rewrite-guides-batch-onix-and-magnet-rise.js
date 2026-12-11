#!/usr/bin/env node
/**
 * Release packet: the Onix habitat guide and the Magnet Rise guide.
 *
 * Two near-verbatim pokopiawiki.com copies are rewritten from pages that were
 * fetched and read on December 11, 2026.
 *
 * Official source (Nintendo Support update history) - cited for the current
 * version and for the two entries that mention Magnet Rise:
 *   https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/guides/how-to-get-onix
 *   https://pokopiaguide.com/guides/ditto-moves-guide
 *
 * The two pages answer different questions and do not repeat each other: one
 * is the Smooth Rock and the Onix habitat, the other is how the Ditto
 * transformation is unlocked and what it lets you do.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const UPDATE_HISTORY = {
  label: 'Nintendo Support: Pokemon Pokopia update history',
  url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
  type: 'official',
}
const ONIX_SOURCE = {
  label: 'Pokopia Guide: How to Get Onix in Pokemon Pokopia',
  url: 'https://pokopiaguide.com/guides/how-to-get-onix',
  type: 'community',
}
const DITTO_SOURCE = {
  label: 'Pokopia Guide: Pokemon Pokopia Ditto Moves',
  url: 'https://pokopiaguide.com/guides/ditto-moves-guide',
  type: 'community',
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const SMOOTH_ROCK = {
  title: 'How to Get Smooth Rock and Build the Onix Habitat in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Smooth Rock Onix Guide',
  seo_description:
    'How to get Smooth Rock in Pokemon Pokopia: where the block sits, the Slowpoke yawn and rain that free Onix, and the 2x2 Dry Tall Grass habitat it restores.',
  seo_keyword: 'pokemon pokopia how to get smooth rock onix habitat',
  category: 'guides',
  answer:
    'Smooth Rock sits in the cave northwest of the Withered Wastelands Pokemon Center, the same cave where you rescue Onix, on a grey block on the left wall before the path branches. Onix needs a Smooth Tall Grass habitat: use Leafage on unwatered dirt to make Dry Tall Grass, arrange four of them in a 2x2 square, and place the Smooth Rock beside it.',
  content: `In Pokemon Pokopia, Onix is one of the first Pokemon you have to rescue rather than attract, and the rescue turns on a request called "Yawn Up A Storm". The community guide puts the position exactly: Onix is in a cave northwest of the Withered Wastelands Pokemon Center, close to the gate. There are two ways in - use Rock Smash on the ground diagonally from Scyther's tree to reveal a cave gap, or clear the road blocks and enter from the beach - and inside you follow the speech bubbles until you hear someone calling for help. Onix is pinned behind rocks that cannot be broken straight away, because rain has to soften them first.

The quest itself is a humidity puzzle built around Slowpoke. You find Onix, return to Professor Tangrowth, and go with them to the beach ruins for a meeting, where the conclusion is that Slowpoke is needed to make rain. Drawing Slowpoke out is a habitat job: build a Seaside Tall Grass habitat by placing at least four Tall Grass blocks adjacent to the ocean, then wait for Slowpoke to appear. Getting it back to the Pokemon Center is the awkward part, because Slowpoke moves slowly and cannot jump - you build steps of different heights, wet cracked dry ground with Water Gun, and speak to it when it stops.

Slowpoke only yawns when the humidity is high enough, and there are several ways to raise it: watering dry ground, planting seeds or flowers, smashing brown blocks that obstruct former water sources, installing a Horsea Fountain, or adding fountains and sprinklers. Left too dry, Slowpoke says so and stays awake. Once the air is damp enough you build a Rain Dance Site from two Rain Form Castform Weather Charms, one Plate of Food and Leppa Berries, and assign a Water-specialty Pokemon to dance. Speaking to Slowpoke then triggers its yawn and the rain. If the rainfall ends, ask Kyogre at the ocean for another round. Afterwards you go back to the cave and use Rock Smash on the clay obstruction, and the work involved is smaller than it looks: "Onix handles the rest."

The Smooth Rock is in that same cave. Its position is specific: on a grey block on the left wall before the path branches. Pick it up before you leave, because otherwise you have to come back for it.

Restoring the habitat is where the block is used, and the recipe is small. Leafage applied to unwatered dirt turns it into Dry Tall Grass, and that is the only way to get it - it cannot be purchased. Arrange a 2x2 square of Dry Tall Grass, place the Smooth Rock next to it, and the game confirms the result with "Restored a Smooth Tall Grass habitat". Press the up directional button near Onix to guide it to its new home, and leave enough space around the habitat because Onix is large.

One thing that belongs to the same request but not to the habitat is the Pokemon Center rebuild that follows it. The materials are Lumber x20, Stone x20, Leaf x10 and Vine Rope x10, plus a Rebuilding Kit for 1,000 Life Coins from the PC Shop and eight assistants with the required specialties, Onix among them. Those are the rebuild requirements, not habitat materials.

No source publishes the chance of a Slowpoke spawn, a rarity label or a time-of-day condition for either Pokemon, and the guide gives no humidity percentage and no rain duration to wait for. Four Dry Tall Grass blocks and one Smooth Rock are the only materials the source names for the habitat itself.`,
  steps: [
    'Find the cave northwest of the Withered Wastelands Pokemon Center - by Rock Smashing the ground diagonally from Scyther’s tree or by clearing the road blocks to the beach - and follow the speech bubbles until you hear the call for help.',
    'Return to Professor Tangrowth and go with them to the beach ruins, where the meeting establishes that Slowpoke is needed to make rain.',
    'Build a Seaside Tall Grass habitat of at least four Tall Grass blocks next to the ocean, wait for Slowpoke, then lead it to the Pokemon Center using steps of different heights and Water Gun on cracked dry ground.',
    'Raise the humidity with watering, seeds, flowers, fountains or sprinklers, then build the Rain Dance Site from two Rain Form Castform Weather Charms, one Plate of Food and Leppa Berries and assign a Water-specialty Pokemon to dance.',
    'Speak to Slowpoke to trigger its yawn and the rain, ask Kyogre for another round if the rain stops, and break the clay obstruction with Rock Smash.',
    'Take the Smooth Rock from the grey block on the left wall before the path branches, before you leave the cave.',
    'Use Leafage on unwatered dirt to make four Dry Tall Grass blocks, arrange them in a 2x2 square, place the Smooth Rock beside them, and press the up directional button near Onix to guide it home.',
    'Rebuild the Pokemon Center with a 1,000 Life Coin Rebuilding Kit, eight assistants with the required specialties, Lumber x20, Stone x20, Leaf x10 and Vine Rope x10.',
  ],
  recommended_setup: [
    'A Pokemon with Leafage befriended, because Dry Tall Grass cannot be bought and Leafage is the only way to make it.',
    'Water Gun and a Water-type ready for the cracked ground between Slowpoke and the Pokemon Center.',
    'Two Rain Form Castform Weather Charms, a Plate of Food and Leppa Berries set aside for the Rain Dance Site.',
    'A Water-specialty Pokemon for the rain dance, and Kyogre on standby because the guide says to ask for another round if the rain stops.',
    'Room in the bag for the Smooth Rock, since it has to be carried out of the cave with you.',
  ],
  common_mistakes: [
    'Leaving the cave without the Smooth Rock, which the guide says means going back for it.',
    'Trying to buy Dry Tall Grass instead of making it, which the guide says cannot be purchased.',
    'Building the habitat as a line of four blocks instead of a 2x2 square, which the guide gives as the shape that restores the habitat.',
    'Leaving Onix without open space around the habitat, because the guide warns that Onix is large.',
    'Building the Rain Dance Site before the humidity is high enough, because Slowpoke will not yawn while it is too dry.',
  ],
  faqs: [
    {
      question: 'Where is the Smooth Rock in Pokemon Pokopia?',
      answer:
        'It is in the cave northwest of the Withered Wastelands Pokemon Center, the same cave where you free Onix, on a grey block on the left wall before the path branches. The guide says to pick it up before you leave.',
    },
    {
      question: 'How do I free Onix in Pokemon Pokopia?',
      answer:
        'Complete the "Yawn Up A Storm" request: raise the humidity, build the Rain Dance Site, get Slowpoke to yawn and turn that into rain, then break the clay obstruction with Rock Smash. You only need to break enough blocks.',
    },
    {
      question: 'How do I build the Onix habitat in Pokemon Pokopia?',
      answer:
        'Use Leafage on unwatered dirt to make Dry Tall Grass, arrange four of those blocks in a 2x2 square and place the Smooth Rock next to it. The game then reports that the Smooth Tall Grass habitat was restored.',
    },
    {
      question: 'How do I get Slowpoke to yawn in Pokemon Pokopia?',
      answer:
        'Slowpoke only yawns when the humidity is high enough. The guide lists watering dry ground, planting seeds or flowers, smashing brown blocks that obstruct former water sources, and installing fountains or sprinklers.',
    },
  ],
  confirmed_context: [
    'A community guide read on December 11, 2026 places Onix in a cave northwest of the Withered Wastelands Pokemon Center, close to the gate, and gives two ways to reach it: Rock Smash on the ground diagonally from Scyther’s tree, or clearing the road blocks to the beach cave entrance.',
    'The same guide states that Onix is pinned behind rocks that cannot be broken until rain softens them, and that Rock Smash on the clay obstruction is enough because Onix handles the rest.',
    'The guide gives the "Yawn Up A Storm" chain: return to Professor Tangrowth, build a Seaside Tall Grass habitat of at least four Tall Grass blocks adjacent to the ocean, lead Slowpoke to the Pokemon Center, raise the humidity, build the Rain Dance Site from two Rain Form Castform Weather Charms, one Plate of Food and Leppa Berries, and ask Kyogre for another round of rain if it stops.',
    'The guide gives the Smooth Rock position as a grey block on the left wall inside the rescue cave before the path branches, and the habitat recipe as a 2x2 square of Dry Tall Grass made with Leafage on unwatered dirt with the Smooth Rock placed next to it.',
    'The guide gives the Pokemon Center rebuild requirements as a 1,000 Life Coin Rebuilding Kit, eight assistants with the required specialties, Lumber x20, Stone x20, Leaf x10 and Vine Rope x10.',
  ],
  editorial_limits: [
    'No source publishes the probability of a Slowpoke spawn, the rarity of the Smooth Rock, or a time-of-day condition for either Pokemon, so the page states none of them.',
    'No source publishes a humidity percentage or a rain duration to wait for, so the guide describes the humidity sources without a target number.',
    'The guide names the Dry Tall Grass block and the Smooth Rock as the only habitat materials, and gives no alternative route to either.',
    'The Pokemon Center rebuild requirements are the guide’s list; the page does not claim the habitat needs the same materials.',
    'The request name "Yawn Up A Storm" comes from the community source, which Nintendo does not confirm.',
  ],
  source_notes: [
    'The community Onix guide was read on December 11, 2026 and is rewritten here in Pokopia Portal words.',
    'The near-verbatim page "How to Get Smooth Rock and Create Onix Habitat in Pokopia" was rewritten in place rather than copied, because its original source could not be read.',
    'Nintendo publishes no Smooth Rock location and no Onix habitat recipe, so every location, material and step on this page comes from the community guide and the page is labelled community-confirmed.',
  ],
  sources: [ONIX_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Smooth Rock location and no Onix habitat recipe, so this guide is labelled community-confirmed. Every location, material and step here comes from a community guide read on December 11, 2026, and the page says which numbers no source gives.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['onix', 'slowpoke', 'kyogre', 'scyther'],
  image_alt:
    'Pokemon Pokopia Smooth Rock guide illustration: a grey Smooth Rock block, a 2x2 square of Dry Tall Grass and Onix in the restored habitat',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const MAGNET_RISE = {
  title: 'How to Unlock Magnet Rise in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Magnet Rise Guide',
  seo_description:
    'How to unlock Magnet Rise in Pokemon Pokopia: the Magnemite request that unlocks Ditto\'s transformation, the controls for floating, and what it lets you reach.',
  seo_keyword: 'pokemon pokopia how to unlock magnet rise',
  category: 'guides',
  answer:
    'Magnet Rise in Pokemon Pokopia is unlocked by completing the Magnemite request in Withered Wastelands Town after the main story. Ditto is the only Pokemon the guide lists as learning it. While it is active, Ditto takes the Magnemite form and levitates, so it can cross terrain and reach elevated areas that other moves cannot.',
  content: `Magnet Rise in Pokemon Pokopia is the transformation move that changes how you travel rather than what you can carry. The community Ditto moves guide lists it among the moves Ditto learns, and it is the one that turns Ditto into a levitating Pokemon: "you transform into Magnemite and can levitate in the air". The guide's summary of the move is that it lets you cross terrain and reach elevated areas without following the normal ledges.

The unlock is a single request. The guide gives it as "Complete Magnemite's Request", and it is a post-game request located in Withered Wastelands Town after the main story. That is the whole of the published condition, and it is worth being plain about what that leaves out: the guide does not list the steps inside Magnemite's request, its prerequisites, or the order in which the post-game requests arrive. A player who is looking for the request is looking in the right town at the right time; a player who wants the inside of the request will not find it published.

The controls are the part that takes practice, and the guide is specific about each one. R ascends and L descends. B, or the left stick, dashes. Y breaks objects, and holding the button collects them directly. A spits out items, with the up button changing how many come out. Holding an item and pressing R swaps it with one you have already placed, which is how furniture and blocks are moved around while you are airborne. Ditto can also place or collect blocks while it is in the Magnemite form.

The official update history shows the move changing over time. Version 2.0.0, released August 4, 2026, widened what these movement moves can do: "Pokemon companions can now follow you while moving with Surf, Glide, Rollout, or Magnet Rise." That same version also added a setting to hide the confirmation message shown when canceling Magnet Rise, and one of its fixes was for Pokemon scolding or warning the player after using it. Version 3.0.0, released December 8, 2026, added photography to the move: "Photography with the handheld camera, selfie camera, and fixed camera is now possible while using Magnet Rise." The same version also made fixed-camera photography possible while using Rollout, Surf or Glide, and simplified the order of patterns when using the Smearguru Paint specialty, which is a separate system from this one.

What the source does not give is the fine print: there is no PP cost for the move itself, no duration, no range, and no explanation of what Magnemite's request contains. Nor does it say that Magnemite uses the move - Magnemite is the Pokemon Ditto imitates and the Pokemon whose request unlocks the transformation, while Ditto is the one listed as learning it.`,
  steps: [
    'Finish the main story, so the post-game requests become available in Withered Wastelands Town.',
    'Find Magnemite in Withered Wastelands Town and complete its request, which is what unlocks Magnet Rise.',
    'Select Magnet Rise from the move wheel, so Ditto takes the Magnemite form and starts levitating.',
    'Press R to ascend and L to descend, and press B or the left stick to dash across a gap.',
    'Press Y to break nearby objects and hold the button to collect them directly, then press A to spit out held items and use the up button to change the quantity.',
    'Press R while holding an item to swap it with one already placed, and place or collect blocks while in the Magnemite form.',
  ],
  recommended_setup: [
    'Magnemite befriended and its request finished, because that request is the whole unlock condition.',
    'The main story cleared and the post-game requests open in Withered Wastelands Town, since the guide places the unlock after the main story.',
    'Blocks and items in hand, because collecting and swapping them is part of what the move is for once you are floating.',
    'The move wheel opened only when you want it, since version 2.0.0 also added a setting for movement while the move wheel is open.',
  ],
  common_mistakes: [
    'Looking for Magnemite as the Pokemon that uses the move, when the guide lists Ditto as the learner and Magnemite as the Pokemon Ditto imitates.',
    'Expecting a published list of steps for Magnemite’s request, because the guide gives only the request itself as the condition.',
    'Forgetting the descend control, since R only lifts you and L is what brings you back down.',
    'Treating the move as pure flight with no item handling, because breaking, collecting, spitting out and swapping all work while it is active.',
  ],
  faqs: [
    {
      question: 'Which Pokemon teaches Magnet Rise in Pokemon Pokopia?',
      answer:
        'Magnemite does, in the sense that its request unlocks the move. Ditto is the only Pokemon the guide lists as learning Magnet Rise, and the request is completed in Withered Wastelands Town after the main story.',
    },
    {
      question: 'What does Magnet Rise do in Pokemon Pokopia?',
      answer:
        'While it is active Ditto takes the Magnemite form and levitates in the air, so it can cross terrain and reach elevated areas without following normal ledges. Press R to ascend and L to descend.',
    },
    {
      question: 'Can I break blocks and carry items with Magnet Rise?',
      answer:
        'Yes. Press Y to break objects and hold the button to collect them directly, press A to spit out items, and press R while holding an item to swap it with one already placed. Ditto can place and collect blocks too.',
    },
    {
      question: 'Can I take photos while using Magnet Rise?',
      answer:
        'The official update history for version 3.0.0 of December 8, 2026 says photography with the handheld camera, selfie camera and fixed camera is now possible while using Magnet Rise.',
    },
  ],
  confirmed_context: [
    'A community Ditto moves guide read on December 11, 2026 lists Magnet Rise among the moves Ditto learns, unlocked by "Complete Magnemite’s Request", a post-game request in Withered Wastelands Town.',
    'The same guide states that using Magnet Rise transforms Ditto into Magnemite so it can levitate in the air and cross terrain and reach elevated areas.',
    'The guide gives the controls: R to ascend, L to descend, B or the left stick to dash, Y to break objects with hold to collect, A to spit out items with the up button changing the quantity, and R to swap with placed items.',
    'The guide states that Ditto can place or collect blocks while in the Magnemite form.',
    'The official update history records in version 2.0.0 of August 4, 2026 that Pokemon companions can follow you while moving with Surf, Glide, Rollout or Magnet Rise, and in version 3.0.0 of December 8, 2026 that photography with the handheld, selfie and fixed cameras is possible while using Magnet Rise.',
  ],
  editorial_limits: [
    'No source publishes the steps inside Magnemite’s request, its prerequisites, or the order in which post-game requests appear.',
    'No source publishes a PP cost, a duration or a range for Magnet Rise.',
    'No source states that Magnemite itself learns the move; the guide lists Ditto as the learner and Magnemite as the Pokemon whose request unlocks it.',
    'The other Ditto moves the community guide lists are outside the scope of this page, which answers the Magnet Rise question only.',
  ],
  source_notes: [
    'The community Ditto moves guide was read on December 11, 2026 and is rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Magnemite Skill Guide: How to Unlock Magnet Rise" was rewritten in place rather than copied, because its original source could not be read.',
    'The Nintendo Support update history was read on December 11, 2026 and is cited only for the two entries that mention Magnet Rise and for the current version, so the page never implies an official unlock condition.',
  ],
  sources: [DITTO_SOURCE, UPDATE_HISTORY],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Magnet Rise unlock conditions, so this guide is labelled community-confirmed. The unlock, the controls and the item handling come from a community moves guide read on December 11, 2026, with the update history cited only for the two entries that mention the move.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['magnemite', 'ditto'],
  image_alt:
    'Pokemon Pokopia Magnet Rise guide illustration: Ditto floating in the Magnemite form above a ledge and breaking a block',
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
  { slug: 'smooth-rock', guide: SMOOTH_ROCK },
  { slug: 'how-to-unlock-magnet-rise', guide: MAGNET_RISE },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Onix and Magnet Rise release aborted:')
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
