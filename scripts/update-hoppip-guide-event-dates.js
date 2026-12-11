#!/usr/bin/env node
/**
 * Update packet: the published Hoppip guide gains the event window.
 *
 * `how-to-get-hoppip-skiploom-and-jumpluff` was released on December 11, 2026
 * from the community workaround guide, which gives no dates for the event. The
 * community event page for "More Spores for Hoppip" was read on the same day
 * and does give the window - March 9 to March 24, 2026 - along with the Cloud
 * Island exclusion and the same three habitat layouts.
 *
 * The page is re-run over the existing record, so nothing is lost from the
 * version already published.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'
const SLUG = 'how-to-get-hoppip-skiploom-and-jumpluff'

const source = (label, url) => ({ label, url, type: 'community' })
const WORKAROUND = source(
  'Pokopia Guide: Pokemon Pokopia Limited-Time Pokemon Workaround',
  'https://pokopiaguide.com/guides/limited-time-pokemon-workaround',
)
const HOPPIP_EVENT = source(
  'Pokopia Guide: Pokemon Pokopia More Spores for Hoppip event',
  'https://pokopiaguide.com/events/more-spores-for-hoppip',
)

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Hoppip guide update aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const content = `Hoppip, Skiploom and Jumpluff were the event Pokemon of the "More Spores for Hoppip" event, and that event ran from March 9 to March 24, 2026. It gives the window as "2026-03-09 ~ 2026-03-24", starting March 9 at 1:00 PM PDT and ending March 24 at 12:59 PM PDT. The event is over, and it was not available on Cloud Islands.

What the sources do give is the thing that still works: the habitat that attracted the Pokemon can be rebuilt, and that is what the workaround is for.

Three habitats are documented for this event, and each one is a short furniture list. The first is "Yellow Carpet", and it takes four Dandy Flowers placed in a two-by-two square. The second is "Field-Trip Friends", which uses a Flower Backpack, a Lunch Box and a Hoppip Water Bottle. The third is "Dandelion Lunchtime", which uses Dandy Flowers together with a Flower Cushion, a Flowery Table Setting and a Lunch Box. It also lists the same three layouts and says which Pokemon each one draws - the Flower Backpack, Lunch Box and Hoppip Water Bottle for Skiploom, the Dandy Flowers, Flower Cushion, Flowery Table Setting and Lunch Box for Jumpluff, and four Dandy Flowers for all three - so the two community sources agree on the furniture.

Building them is the workaround itself, and it takes several steps. You rebuild the Pokemon Center and obtain the 3D Printer. You reach Environment Level 3 in the Withered Wastelands and buy the Mysterious Goggles. You enter the community Cloud Island address "6DXL PD6F" in Virtual Mode. You photograph each required piece of furniture in Object Mode. You print the photographs locally with Pokemetal or Rare Pokemetal. You arrange the printed furniture into the precise habitat layout - the Jirachi Lamp in the "Surrounded by Starry Sky" habitat also needs electricity. Then you leave briefly, or visit another town and return, and the Pokemon may spawn.

The event itself had one prerequisite of its own. The requirements are "Must have rebuilt a Pokemon Center in your town" and says you need approximately 30 minutes of gameplay before the event content becomes accessible. From there the steps were: look for the notice that a Pokemon is the talk of the town, head to the Pokemon Center decorated with flowers during the event, talk to Hoppip and be asked to collect cotton spores, gather them on a Dream Island by giving any doll to Drifloon, and return to the Pokemon Center to trade the spores for picnic-themed furniture.

The important limitation is what the workaround does not do. It does not restart the event; it only recreates a habitat that can attract the event Pokemon after the event period. The quest itself, the conversations and the exchange shops stay gone, and event currency cannot be copied. The source lists what cannot be recovered at all: Cotton Spores, Red Crystal Fragments, Sparkly Wish Strips and Prism Scales, the non-photographable trophies such as the Bulbasaur Jump Rope Trophy, and the Zorua contest records and trophy rewards.

Two other events work the same way, which is why the workaround is written as a general method rather than a single guide. Sableye's event used the "Treasure-Hunting Set" habitat, built from an Adventure Kit, a Map and Compass and a Treasure, and the source notes that there are multiple community reports of Sableye spawning after that event ended. Jirachi's event used "Surrounded by Starry Sky", with a Star Closet, a Starry Sky Bed, a Cloud Table and a powered Jirachi Lamp. The Feebas event is the counter-example: it ended on August 28, 2026 at 04:59 local time, and building its habitats does not bring the collection quest or the exchange shop back.

One more caution belongs with the method. An island address may no longer contain the furniture it used to hold, so the source treats the Cloud Island address as a place to check rather than a guarantee, and every habitat built this way is a "may spawn" rather than a spawn.`

const answer =
  'Hoppip, Skiploom and Jumpluff were event Pokemon in Pokemon Pokopia, and the "More Spores for Hoppip" event ran from March 9 to March 24, 2026. The workaround shows you can still attract them by rebuilding the three event habitats exactly - Yellow Carpet, Field-Trip Friends and Dandelion Lunchtime - from furniture you photograph and print yourself.'

const faqs = [
  {
    question: 'How do you get Hoppip, Skiploom and Jumpluff in Pokemon Pokopia?',
    answer:
      'They were event Pokemon, and the source documents three habitats that attract them - Yellow Carpet, Field-Trip Friends and Dandelion Lunchtime. Rebuilding one of those habitats from photographed furniture is what still works after the event period.',
  },
  {
    question: 'When did the More Spores for Hoppip event run?',
    answer:
      'From March 9 to March 24, 2026, starting March 9 at 1:00 PM PDT and ending March 24 at 12:59 PM PDT, according to the community event page. It was not available on Cloud Islands.',
  },
  {
    question: 'Can you still spawn event Pokemon after the event ends?',
    answer:
      'Some of them, yes. The workaround recreates the habitat rather than the event, so a Pokemon such as Sableye may spawn after its event has ended, while the quest, the conversations and the exchange shops stay gone.',
  },
  {
    question: 'What do I need to print event furniture?',
    answer:
      'The 3D Printer inside the rebuilt Pokemon Center, Pokemetal or Rare Pokemetal to pay for the prints, and the Mysterious Goggles you buy at Environment Level 3 in the Withered Wastelands to photograph the furniture in Object Mode.',
  },
  {
    question: 'Which Cloud Island address holds the event furniture?',
    answer:
      'The workaround gives the community address "6DXL PD6F" for Virtual Mode. The source warns that an island address may no longer contain the necessary furniture, so check it before you plan a print run around it.',
  },
]

const steps = [
  'Rebuild the Pokemon Center so the 3D Printer is available, and note that the printer sits inside the rebuilt building from the start.',
  'Reach Environment Level 3 in the Withered Wastelands and buy the Mysterious Goggles, which the workaround needs for Object Mode.',
  'Enter the community Cloud Island address "6DXL PD6F" in Virtual Mode and photograph each required furniture piece in Object Mode.',
  'Print the photographs with Pokemetal or Rare Pokemetal, then arrange them into the exact layout - four Dandy Flowers in a two-by-two square for Yellow Carpet, the Flower Backpack, Lunch Box and Hoppip Water Bottle for Field-Trip Friends, or the Dandy Flowers, Flower Cushion, Flowery Table Setting and Lunch Box for Dandelion Lunchtime.',
  'Leave briefly or visit another town and return, because the spawn only becomes possible once the habitat is recognized.',
]

const confirmedContext = [
  'A community workaround guide, read on December 11, 2026, states that the "More Spores for Hoppip" event drew Hoppip, Skiploom and Jumpluff, and lists three habitats for them: "Yellow Carpet" requiring four Dandy Flowers in a 2x2 square, "Field-Trip Friends" using a Flower Backpack, a Lunch Box and a Hoppip Water Bottle, and "Dandelion Lunchtime" using Dandy Flowers, a Flower Cushion, a Flowery Table Setting and a Lunch Box.',
  'The same guide states that no start or end dates are given for the Hoppip, Sableye or Jirachi events.',
  'The same guide describes the workaround itself: rebuild a Pokemon Center and obtain the 3D Printer, reach Environment Level 3 in Withered Wastelands and buy the Mysterious Goggles, enter the community Cloud Island address "6DXL PD6F" in Virtual Mode, photograph each required piece of furniture in Object Mode, print the photographs with Pokemetal or Rare Pokemetal, arrange the furniture into the precise layout, and then leave briefly or visit another town and return.',
  'The same guide states that the Jirachi Lamp in the "Surrounded by Starry Sky" habitat also requires electricity.',
  'The same guide states that this does not restart the event and only recreates habitats that can attract the event Pokemon after the event period, and that event quests, conversations and exchange shops cannot be recovered.',
  'The same guide lists what the workaround cannot recover at all: Cotton Spores, Red Crystal Fragments, Sparkly Wish Strips and Prism Scales, non-photographable trophies including the Bulbasaur Jump Rope Trophy, Zorua contest records and trophy rewards, and prefabricated event buildings such as the Sableye event Tent Kit.',
  'The same guide states that the Feebas event ended on August 28, 2026 at 04:59 local time, and that building the Feebas and Milotic habitats does not restore the collection quest or the exchange shop.',
  'The same guide notes that the Sableye event used the "Treasure-Hunting Set" habitat with an Adventure Kit, a Map and Compass and a Treasure, and that community reports exist of Sableye spawning after its event ended.',
  'The same guide cautions that an island address may no longer contain the necessary furniture and that event currency cannot be copied.',
  'A community event page, read on the same day, gives the event period as "2026-03-09 ~ 2026-03-24", with a start of March 9, 2026 at 1:00 PM PDT and an end of March 24, 2026 at 12:59 PM PDT, and states that the event is not available on Cloud Islands.',
  'The same page states the requirement "Must have rebuilt a Pokemon Center in your town", that you need approximately 30 minutes of gameplay before the event content becomes accessible, and describes the notice that "A Pokemon is the talk of the town" and the Pokemon Center decorated with flowers during the event.',
  'The same page states that you talk to Hoppip and it asks you to collect cotton spores, that "Cotton spores spawn exclusively on Dream Islands during the event", that you visit a Dream Island by giving any doll to Drifloon, and that you return to the Pokemon Center to trade the cotton spores for picnic-themed furniture items.',
  'The same page lists the three habitat layouts for the event Pokemon - Flower Backpack, Lunch Box and Hoppip Water Bottle for Skiploom, Dandy Flowers, Flower Cushion, Flowery Table Setting and Lunch Box for Jumpluff, and four Dandy Flowers for all three.',
]

const editorialLimits = [
  'The Hoppip event window comes from one community event page and is not published by Nintendo; the workaround guide, which is the other source here, gives no dates at all.',
  'The three habitat names and their furniture lists come from the workaround guide, and the community event page lists the same layouts without the names.',
  'The spawn is a possibility, not a guarantee: the source says the Pokemon may spawn once the habitat is recognized.',
  'No source gives the number of visits needed, so the page gives none.',
  'Nintendo publishes no event roster for Hoppip, so the page is labelled community-confirmed.',
]

const sourceNotes = [
  'The community workaround guide and the community event page were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
  'The near-verbatim copies "More Spores for Hoppip Event Guide" and "Dandelion Lunchtime: Jumpluff Habitat and Recruitment Guide" answered the same question from the same article, so they were retired with a 301 to this page.',
  'The Bulbasaur Jump Rope Trophy and the Zorua contest records are named in the source only as things the workaround cannot recover, which is why those two Pokemon appear here at all.',
  'The first release of this page stated that no source gave the event dates. The community event page does give them, so the window was added on December 11, 2026 and the earlier sentence was replaced rather than left in place.',
]

const dataStatusNote =
  'Nintendo publishes no event roster for this Pokemon, so this guide is labelled community-confirmed. The habitat lists and the recovery limits come from a community workaround guide, and the event window comes from a community event page, both read on December 11, 2026.'

const seoDescription =
  'The Hoppip event ran March 9 to March 24, 2026. The workaround rebuilds its three event habitats - Yellow Carpet, Field-Trip Friends and Dandelion Lunchtime.'

const relatedPokedex = ['bulbasaur', 'zorua', 'drifloon']

const guidesPath = path.join(root, 'src', 'data', 'guides.json')
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const record = guides.find((item) => item.slug === SLUG)
if (!record) fail([`${SLUG} is missing from src/data/guides.json`])

const problems = []
const answerWords = wordCount(answer)
if (answerWords < 30 || answerWords > 80) {
  problems.push(`answer is ${answerWords} words, expected 30-80`)
}
const contentWords = wordCount(content)
if (contentWords < 250) problems.push(`content is ${contentWords} words, expected at least 250`)
if (seoDescription.length < 55 || seoDescription.length > 160) {
  problems.push(`seo_description is ${seoDescription.length} characters, expected 55-160`)
}
if (record.seo_title.length > 70) problems.push(`seo_title is too long`)
if (steps.length < 3) problems.push(`fewer than 3 steps`)
if (faqs.length < 3) problems.push(`fewer than 3 FAQs`)
faqs.forEach((faq, index) => {
  if (wordCount(faq.answer) < 10) problems.push(`FAQ ${index + 1} answer is under 10 words`)
})
if (relatedPokedex.length < 2) problems.push(`fewer than 2 verified Pokedex links`)

fail(problems)

const updated = {
  ...record,
  content,
  answer,
  faqs,
  steps,
  confirmed_context: confirmedContext,
  editorial_limits: editorialLimits,
  source_notes: sourceNotes,
  data_status_note: dataStatusNote,
  seo_description: seoDescription,
  sources: [WORKAROUND, HOPPIP_EVENT],
  related_pokedex: relatedPokedex,
  game_version: GAME_VERSION,
  updated_at: REVIEW_DATE,
  verified_at: REVIEW_DATE,
}

const nextGuides = guides.map((item) => (item.slug === SLUG ? updated : item))
fs.writeFileSync(guidesPath, `${JSON.stringify(nextGuides, null, 2)}\n`)

console.log(
  `Updated ${SLUG}: ${contentWords} words, ${faqs.length} FAQs, ${relatedPokedex.length} Pokedex links.`,
)
