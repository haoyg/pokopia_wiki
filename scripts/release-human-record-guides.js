#!/usr/bin/env node
/**
 * Publishes the human record guides into src/data/guides.json.
 *
 * The reading in scraped_data/human_records_pokopiaguide.json lists every
 * human record in the game with its type, its number, its title, the place
 * the reference puts it and the reward it pays. One page is published per
 * record type, plus a page that covers the collection as a whole, so that a
 * player looking for "where are the newspaper records" lands on a page about
 * newspapers rather than on a page about every type at once.
 *
 * The wording is the site's own. The location strings are the source's own,
 * because they describe a place and there is no second way to say where a
 * thing is. The pages state plainly that no source describes how the records
 * are picked up in the world, and that the list publishes no map coordinates.
 *
 * Usage:
 *   node scripts/release-human-record-guides.js
 *   node scripts/release-human-record-guides.js --dry-run
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const READING_PATH = path.join(root, 'scraped_data', 'human_records_pokopiaguide.json')
const GUIDES_PATH = path.join(root, 'src', 'data', 'guides.json')
const HABITATS_PATH = path.join(root, 'src', 'data', 'habitat-details.json')
const POKEDEX_PATH = path.join(root, 'src', 'data', 'pokedex-verified.json')

const REVIEWED_AT = '2026-12-13'
const SOURCE_URL = 'https://pokopiaguide.com/collectibles/human-records'
const SOURCE_LABEL = 'Pokopia Guide human records collection'
const dryRun = process.argv.includes('--dry-run')

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
}

const reading = readJson(READING_PATH)
const habitatDetails = readJson(HABITATS_PATH)
const pokedex = readJson(POKEDEX_PATH)
const records = reading.records

// The verified Pokédex is what the guide template links to, so the names used
// in the prose are resolved to their slugs here.
const nameToSlug = new Map(pokedex.pokemon.map((pokemon) => [pokemon.name, pokemon.slug]))

// ------------------------------------------------------------------ wording

const ORDINALS = [
  'zeroth', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth',
  'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth',
  'seventeenth', 'eighteenth', 'nineteenth', 'twentieth',
]

const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']

function ordinal(number) {
  if (number < ORDINALS.length) return ORDINALS[number]
  const tens = Math.floor(number / 10)
  const ones = number % 10
  if (ones === 0) return `${TENS[tens]}th`
  if (ones === 1) return `${TENS[tens]}-first`
  if (ones === 2) return `${TENS[tens]}-second`
  if (ones === 3) return `${TENS[tens]}-third`
  return `${TENS[tens]}-${ORDINALS[ones]}`
}

// The location strings are place descriptions written by the source. Some
// already start with a preposition or a direction, and some start with the
// place itself, so the two kinds are joined onto the sentence differently.
const PLACE_STARTERS = new Map([
  ['ruins', 'in'],
  ['building', 'at'],
  ['cliff', 'on'],
  ['cave', 'in'],
  ['hidden', 'in'],
  ['abandoned', 'in'],
  ['elevated', 'on'],
  ['place', 'at'],
  ['crystal', 'in'],
  ['central', 'in'],
  ['deep', 'in'],
])

const DIRECTIONS = ['northwest', 'southeast', 'northeast', 'south', 'north', 'east', 'west', 'eastern', 'western', 'northern']

function lowerFirst(text) {
  return text.charAt(0).toLowerCase() + text.slice(1)
}

function placePhrase(location) {
  const text = String(location || '').trim()
  if (!text) return ''
  // "Obtained after the ending" is a condition, not a place.
  if (/^obtained\b/i.test(text)) return `only ${lowerFirst(text)}`
  if (/^random\b/i.test(text)) return `on a random ${text.slice('random '.length)}`

  const first = text.split(' ')[0].toLowerCase()

  // A direction in front of a region names a part of it.
  const basinPart = text.match(/^(northwest|southeast|northeast|south|north|east|west|eastern|western|northern) Bubbly Basin(, above water)?$/i)
  if (basinPart) {
    const above = basinPart[2] ? ', above water' : ''
    return `in the ${basinPart[1].toLowerCase()} of Bubbly Basin${above}`
  }

  if (DIRECTIONS.includes(first)) {
    // "east of the Pokemon Center" already reads as a place.
    if (/^(north|south|east|west)\s+of\b/i.test(text)) return lowerFirst(text)
    return `in the ${lowerFirst(text)}`
  }

  if (PLACE_STARTERS.has(first)) {
    // The phrase names the place itself, so the whole phrase is kept and the
    // article and the preposition are added in front of it. Only the first
    // letter is lowered, because the rest can hold a proper name.
    return `${PLACE_STARTERS.get(first)} the ${lowerFirst(text)}`
  }

  return lowerFirst(text)
}

// The type names do not all pluralize the ordinary way.
const PLURALS = {
  Newspaper: 'newspapers',
  Diary: 'diaries',
  Magazine: 'magazines',
  Memo: 'memos',
  Letter: 'letters',
  Paper: 'papers',
  Photo: 'photos',
}

function plural(type) {
  return PLURALS[type] || `${type.toLowerCase()}s`
}

const REWARD_CLAUSES = [
  'the reward listed for it is',
  'it pays out',
  'collecting it hands over',
  'the payout is',
  'the reference records its reward as',
]

// The sentence frames rotate so that no two record lines open the same way.
function recordLabel(record, typeName) {
  return record.dlc ? `DLC ${typeName} ${record.number}` : `${typeName} ${record.number}`
}

function recordSentence(record, index, typeName) {
  const place = placePhrase(record.location)
  const title = `"${record.title}"`
  const number = record.number
  const label = recordLabel(record, typeName)
  const kind = record.dlc ? `DLC ${typeName.toLowerCase()}` : typeName.toLowerCase()

  let sentence
  switch (index % 7) {
    case 0:
      sentence = `${label}, ${title}, is ${place}`
      break
    case 1:
      sentence = `The ${ordinal(number)} ${kind}, ${title}, is ${place}`
      break
    case 2:
      sentence = `Number ${number}${record.dlc ? ' of the DLC set' : ''}, ${title}, is ${place}`
      break
    case 3:
      sentence = `The ${ordinal(number)} entry${record.dlc ? ' in the DLC set' : ''}, ${title}, is ${place}`
      break
    case 4:
      sentence = `${label} (${title}) is ${place}`
      break
    case 5:
      sentence = `The ${ordinal(number)} record${record.dlc ? ' in the DLC set' : ''}, ${title}, is ${place}`
      break
    default:
      sentence = `Entry ${number}${record.dlc ? ' of the DLC set' : ''}, ${title}, is ${place}`
      break
  }

  if (!sentence.endsWith('.')) sentence += '.'

  if (record.reward) {
    const clause = REWARD_CLAUSES[index % REWARD_CLAUSES.length]
    sentence += ` ${clause.charAt(0).toUpperCase()}${clause.slice(1)} the ${record.reward}.`
  }

  return sentence
}

// ------------------------------------------------------- the site around it

// The habitat records carry the regions each Pokémon is recorded in, so the
// pages can point at the Pokémon a player meets in the same places as the
// records without inventing a link.
const REGIONS = [
  'Palette Town',
  'Rocky Ridges',
  'Bleak Beach',
  'Withered Wastelands',
  'Sparkling Skylands',
  'Cloud Island',
  'Bubbly Basin',
]

const pokemonByRegion = new Map()
for (const region of REGIONS) pokemonByRegion.set(region, [])
for (const habitat of Object.values(habitatDetails.records || {})) {
  for (const pokemon of habitat.pokemon || []) {
    for (const location of pokemon.locations || []) {
      if (!pokemonByRegion.has(location)) continue
      if (!pokemonByRegion.get(location).includes(pokemon.name)) {
        pokemonByRegion.get(location).push(pokemon.name)
      }
    }
  }
}

function regionsIn(text) {
  const lower = String(text).toLowerCase()
  return REGIONS.filter((region) => lower.includes(region.toLowerCase()))
}

// The Pokémon the page names have to be the ones the region records, so the
// links are drawn from the same data the sentence uses.
/**
 * The paragraph that points at the Pokémon recorded in the same places as the
 * records. It returns the sentence and the Pokédex slugs of the Pokémon the
 * sentence names, so the page links exactly what it mentions.
 */
function regionNote(regions) {
  const used = regions.length > 0 ? regions.slice(0, 3) : REGIONS.slice(0, 3)
  const pokemonNamed = new Set()
  const generic = regions.length === 0
  const parts = []
  const slugs = []

  for (const region of used) {
    // Each region names its own Pokémon, so the sentence does not repeat the
    // same pair three times.
    const names = (pokemonByRegion.get(region) || []).filter((name) => !pokemonNamed.has(name)).slice(0, 2)
    if (names.length === 0) continue
    for (const name of names) {
      pokemonNamed.add(name)
      const slug = nameToSlug.get(name)
      if (slug && !slugs.includes(slug)) slugs.push(slug)
    }
    parts.push(`${region}, where ${names.join(' and ')} are recorded`)
  }
  if (parts.length === 0) return null

  const sentence = generic
    ? `The towns and regions on the map also hold Pokémon habitats: ${parts.join(', and in ')}. A record run and a habitat run are often the same trip.`
    : parts.length === 1
      ? `The same map holds Pokémon habitats in ${parts[0]}, so a record run and a habitat run are often the same trip.`
      : `The same map holds Pokémon habitats in ${parts.join(', and in ')}, so a record run and a habitat run are often the same trip.`

  return { sentence, slugs }
}

// ------------------------------------------------------------------- pages

const TYPE_PAGES = [
  { type: 'Newspaper', slug: 'human-record-locations-newspaper', keyword: 'pokemon pokopia newspaper locations' },
  { type: 'Diary', slug: 'human-record-locations-diary', keyword: 'pokemon pokopia diary locations' },
  { type: 'Magazine', slug: 'human-record-locations-magazine', keyword: 'pokemon pokopia magazine locations' },
  { type: 'Memo', slug: 'human-record-locations-memo', keyword: 'pokemon pokopia memo locations' },
  { type: 'Letter', slug: 'human-record-locations-letter', keyword: 'pokemon pokopia letter locations' },
  { type: 'Paper', slug: 'human-record-locations-paper', keyword: 'pokemon pokopia paper locations' },
  { type: 'Photo', slug: 'human-record-locations-photo', keyword: 'pokemon pokopia photo locations' },
]

const HUB_SLUG = 'human-record-locations'

function typeIntro(type, typeRecords) {
  const lower = type.toLowerCase()
  const dlc = typeRecords.filter((record) => record.dlc).length
  const withReward = typeRecords.filter((record) => record.reward).length

  const paragraphs = []

  paragraphs.push(
    `Pokemon Pokopia keeps ${typeRecords.length} ${lower} records in the human record collection, and this page lists all of them with the place the community reference puts each one. The list was read on ${REVIEWED_AT} from the ${SOURCE_LABEL}, and every location below keeps the wording the source uses for it, so a line like "near the Pokemon Center" means what it says: the record sits close to the Center, and the reference does not publish a map pin for it.`,
  )

  paragraphs.push(
    `A ${lower} is one of the collectible papers you come across while you move around the towns, the islands and the caves. The reference lists each one by number inside its own type, so a ${lower} numbered 3 is the third ${lower} and not the third record of the whole collection. ${dlc > 0 ? `${dlc} of the ${typeRecords.length} are marked DLC, and they sit in the Bubbly Basin and the deep sea rather than in the starting towns.` : 'None of them are marked DLC, so every one of them sits in the base-game towns.'}`,
  )

  if (withReward > 0) {
    paragraphs.push(
      `${withReward} of the ${typeRecords.length} ${lower}s pay something on pickup. The list gives the reward name for each of those and says nothing about the rest, so this page prints the reward where the source prints one and stays quiet where the source is quiet.`,
    )
  } else {
    paragraphs.push(
      `The reference names no reward for any of the ${typeRecords.length} ${lower}s, so this page does not claim that collecting one gives you anything.`,
    )
  }

  return paragraphs
}

function limitParagraphs() {
  return [
    `No source describes how a record is picked up in the world. The reference does not say whether you have to walk into the spot, look at something, or press a button, so this page does not invent a pickup rule.`,
    `Nintendo publishes no human record table for Pokemon Pokopia, so the list here is community-confirmed rather than official. It was read on ${REVIEWED_AT}, and a record that moves because the game updated would not show up in the reading until it was read again.`,
  ]
}

function buildTypePageFull(page) {
  const typeRecords = records.filter((record) => record.type === page.type)
  const type = page.type
  const lower = type.toLowerCase()
  const withReward = typeRecords.filter((record) => record.reward)
  const dlcRecords = typeRecords.filter((record) => record.dlc)

  const content = [...typeIntro(type, typeRecords)]
  content.push(
    `The full list of ${lower} locations follows, one entry per record, in the numbering the source uses: ${typeRecords.length} entries, each with the title of the record and where it is found.`,
  )
  typeRecords.forEach((record, index) => content.push(recordSentence(record, index, type)))

  if (withReward.length > 0) {
    content.push(
      `The rewards attached to these ${lower}s are worth listing on their own, because they are the part of the record that changes your inventory: ${withReward.map((record) => `${record.title} (${recordLabel(record, type)}) gives the ${record.reward}`).join('; ')}.`,
    )
  }
  if (dlcRecords.length > 0) {
    content.push(
      `${dlcRecords.length} of the ${lower}s are marked DLC on the reference, and they are the ones that need the Bubbly Basin or the deep sea: ${dlcRecords.map((record) => `${record.title} (${recordLabel(record, type)})`).join(', ')}. They are numbered separately from the base-game ${lower}s, so the DLC ${type} 1 is not the base-game ${type} 1. If you have not reached the DLC region, the rest of the list is still complete without them.`,
    )
  }

  const regions = regionsIn(typeRecords.map((record) => record.location).join(' '))
  const note = regionNote(regions)
  if (note) content.push(note.sentence)
  content.push(...limitParagraphs())

  const answer = `Pokemon Pokopia has ${typeRecords.length} ${lower} records in the human record collection. The community reference lists each one by number with the place it is found, and this page prints all ${typeRecords.length} of them, including the ${dlcRecords.length} marked DLC.`

  const faqs = [
    {
      question: `How many ${lower}s are there in Pokemon Pokopia?`,
      answer: `The human record collection holds ${typeRecords.length} ${lower}s, numbered from one inside the ${lower} type. The reference lists every one of them, and this page prints the list in the same numbering.`,
    },
    {
      question: `Where do I find the ${lower} records in Pokemon Pokopia?`,
      answer: `Each ${lower} has its own place, and the list above prints the location the reference gives for it. The wording is the source's own, so a description like "inside the cavern west of the Pokemon Center" is a direction rather than a marked spot.`,
    },
    {
      question: `Do ${lower} records give rewards in Pokemon Pokopia?`,
      answer: withReward.length > 0
        ? `Yes. The reference names a reward for ${withReward.length} of the ${typeRecords.length} ${lower}s, and the list above prints it against the record it belongs to. The remaining ${typeRecords.length - withReward.length} carry no reward line on the source.`
        : `The reference names no reward for any of the ${typeRecords.length} ${lower}s, so this page does not claim that picking one up gives you anything.`,
    },
    {
      question: `Are the DLC ${lower}s included in this list?`,
      answer: dlcRecords.length > 0
        ? `Yes. ${dlcRecords.length} of the ${lower}s are marked DLC, and they are listed with the rest and called out separately. They sit in the Bubbly Basin and the deep sea, so they need the expansion content to reach.`
        : `No ${lower} on this list is marked DLC. Every one of them sits in the base-game towns and islands.`,
    },
    {
      question: `Where can I check the other kinds of human record?`,
      answer: `The collection also holds diaries, magazines, memos, letters, papers and photos, and each of them has a page of its own on this site. The page for the whole collection lists how many of each type there are.`,
    },
  ]

  const steps = [
    `Open the list above and find the ${lower} number you still need.`,
    `Walk to the place the entry describes, using the wording on the page as the direction rather than expecting a marker.`,
    `Check the other ${lower} entries in the same area, because the source lists several records in one town, one island or one cave.`,
    `Come back with the remaining ${lower} numbers and repeat, since the collection spreads across the towns and the DLC region.`,
  ]

  const commonMistakes = [
    `Expecting the list to be a map. It is a set of place descriptions, because the reference publishes no marker and no coordinate for any ${lower}.`,
    `Reading the numbering as one sequence. The numbers restart inside each type, so ${type} #3 is not the third record of the whole collection.`,
    `Assuming a ${lower} without a reward line gives nothing. The source only prints a reward for ${withReward.length} of the ${typeRecords.length}, and it says nothing about the rest.`,
  ]

  const recommendedSetup = [
    `Free inventory space, because a full bag stops a pickup and the reference says nothing about what happens when that happens.`,
    `The map of the region you are searching, since the locations are written as directions between the towns, the islands and the caves.`,
  ]

  const confirmedContext = typeRecords.slice(0, 6).map(
    (record) => `The human record list gives "${record.location}" as the location of ${record.title} (${type} #${record.number}).`,
  )
  confirmedContext.push(
    `The human record list numbers this type from one and lists ${typeRecords.length} ${lower}s in it.`,
  )

  const editorialLimits = [
    `No source describes how a human record is picked up in the world, so this page gives no pickup rule.`,
    `No source publishes map coordinates or a marker for a record, so the locations stay in the reference's own words.`,
    `Nintendo publishes no human record table for Pokemon Pokopia, so this list is community-confirmed rather than official.`,
  ]

  const sourceNotes = [
    `The human record collection was read on ${REVIEWED_AT}. The wording of the location lines is the source's own, because they describe a place; the sentences around them are this site's.`,
  ]

  const named = (regionNote(regions) || { slugs: [] }).slugs

  return {
    id: `hr-${page.type.toLowerCase()}`,
    title: `Pokemon Pokopia ${type} Locations: All ${typeRecords.length} Human Records`,
    slug: page.slug,
    category: 'guides',
    seo_keyword: page.keyword,
    content: content.join('\n\n'),
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt: `Pokemon Pokopia ${lower} human records guide illustration`,
    answer,
    steps,
    recommended_setup: recommendedSetup,
    image_rights_status: 'site_original',
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    image_rights_reviewed_at: REVIEWED_AT,
    image_usage_basis: 'site-owned original work',
    image_original_media: '',
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    data_status: 'Community source guide',
    published_at: REVIEWED_AT,
    updated_at: REVIEWED_AT,
    faqs,
    data_status_note: `Nintendo publishes no human record table for Pokemon Pokopia, so this list is labelled community-confirmed. The ${type} records, their numbers and their locations come from a community collection read on ${REVIEWED_AT}.`,
    verification_status: 'community-confirmed',
    game_version: `Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community pages read ${REVIEWED_AT}`,
    seo_title: `Pokemon Pokopia ${type} Locations: All ${typeRecords.length} Records`,
    seo_description: `Pokemon Pokopia ${lower} locations: all ${typeRecords.length} ${lower}s in the human record collection, with the place each one is found.`,
    common_mistakes: commonMistakes,
    confirmed_context: confirmedContext,
    editorial_limits: editorialLimits,
    source_notes: sourceNotes,
    sources: [{ label: SOURCE_LABEL, url: SOURCE_URL, type: 'community' }],
    related_pokedex: named,
    related_habitat_slugs: [],
    index_status: 'indexable',
    verified_at: REVIEWED_AT,
  }
}

function buildHubPage() {
  const byType = new Map()
  for (const record of records) {
    if (!byType.has(record.type)) byType.set(record.type, [])
    byType.get(record.type).push(record)
  }
  const withReward = records.filter((record) => record.reward)
  const dlcRecords = records.filter((record) => record.dlc)

  const content = []
  content.push(
    `Pokemon Pokopia has ${records.length} human records spread around the map, and this page is the index of them. Every record belongs to one of seven types, and each type has its own page on this site with the full list of locations. The whole list was read on ${REVIEWED_AT} from the ${SOURCE_LABEL}.`,
  )

  const countSentence = [...byType.entries()]
    .map(([type, list]) => `${list.length} ${plural(type)}`)
    .join(', ')
  content.push(
    `The collection breaks down as ${countSentence}, and the numbers restart inside each type, so a newspaper numbered 3 is the third newspaper rather than the third record of the whole set. ${withReward.length} of the ${records.length} records name a reward on the reference, and ${dlcRecords.length} are marked DLC and sit in the Bubbly Basin or the deep sea.`,
  )

  content.push(
    'Each type page prints its own entries in the numbering the source uses, with the title of every record and the place it is found:',
  )

  const CLOSINGS = [
    'It carries the same reading date as this page.',
    'That page was read on the same day as this one.',
    'The reading date on it matches this page.',
    'It was read on the same date as this index.',
    'Both pages come from the same reading.',
    'It shares this reading date.',
    'The same reading date sits on that page too.',
  ]

  let closingIndex = 0
  for (const [type, list] of byType) {
    content.push(
      `The ${plural(type)} are ${list.length} records of their own, and the ${type.toLowerCase()} page lists every location: ${list.slice(0, 4).map((record) => `${record.title} (#${record.number})`).join(', ')}${list.length > 4 ? `, and ${list.length - 4} more` : ''}. ${CLOSINGS[closingIndex % CLOSINGS.length]}`,
    )
    closingIndex += 1
  }

  const rewardCounts = new Map()
  for (const record of withReward) rewardCounts.set(record.reward, (rewardCounts.get(record.reward) || 0) + 1)
  const topReward = [...rewardCounts.entries()].sort((a, b) => b[1] - a[1])[0]
  content.push(
    `The rewards are fashion rather than building parts. Most of them are outfits, hairstyles and emotes, and the one reward that appears more than once is ${topReward[0]}, which ${topReward[1]} records pay out. That is worth knowing before a run, because the reason to pick a record up is the outfit on it rather than anything you can build with it.`,
  )

  const regions = regionsIn(records.map((record) => record.location).join(' '))
  const note = regionNote(regions)
  if (note) content.push(note.sentence)
  content.push(...limitParagraphs())

  const answer = `Pokemon Pokopia has ${records.length} human records: ${countSentence}. Each type has its own page with the full list of locations, and the whole collection was read from a community reference on ${REVIEWED_AT}.`

  const faqs = [
    {
      question: 'How many human records are there in Pokemon Pokopia?',
      answer: `The collection holds ${records.length} records across seven types: ${countSentence}. The numbering restarts inside each type, so the totals are the only way to count the whole set.`,
    },
    {
      question: 'Where do I find every human record in Pokemon Pokopia?',
      answer: 'Each type page on this site prints every record of that type with the place the reference gives for it, so the page for your type is the lookup list. The locations are directions rather than marked spots, because no source publishes a marker.',
    },
    {
      question: 'Do human records give rewards?',
      answer: `The reference names a reward for ${withReward.length} of the ${records.length} records and stays quiet about the rest. Each type page prints the reward against the record it belongs to, and leaves the rest unmarked rather than guessing.`,
    },
    {
      question: 'Are the DLC human records in the list?',
      answer: `Yes. ${dlcRecords.length} of the records are marked DLC and sit in the Bubbly Basin or the deep sea. They are listed with the rest of their type and called out separately on the type page.`,
    },
    {
      question: 'How do human records work in Pokemon Pokopia?',
      answer: 'The references do not describe how a record is picked up in the world, and Nintendo publishes no human record table. This site therefore lists what is recorded - the type, the number, the title, the place and the reward - and does not invent a pickup rule.',
    },
  ]

  const steps = [
    'Decide which type you are collecting, because the numbering restarts inside each type.',
    'Open that type page and check which numbers you are still missing.',
    'Work the list in one region at a time, since the reference groups several records in the same town, island or cave.',
    'Compare the list against the whole-collection page before you move on, because the DLC records sit in a different region from the rest.',
  ]

  const commonMistakes = [
    'Counting the records as one numbered list. The numbers restart inside each type, so the totals do not add up the way they look like they should.',
    'Expecting the locations to be map markers. They are written as directions between places, because no source publishes a pin.',
    'Expecting a reward on every record. The reference names one for ' + withReward.length + ' of them and says nothing about the rest.',
  ]

  const recommendedSetup = [
    'Free inventory space, because a record is an item you pick up and a full bag stops a pickup.',
    'The map of the region you are searching, because the locations are written as directions between the towns, the islands and the caves.',
  ]

  const confirmedContext = [
    `The human record collection lists ${records.length} records across ${byType.size} types.`,
    `The list gives "${records[0].location}" as the location of ${records[0].title} (${records[0].type} #${records[0].number}).`,
    `The list gives "${records[Math.floor(records.length / 2)].location}" as the location of ${records[Math.floor(records.length / 2)].title} (${records[Math.floor(records.length / 2)].type} #${records[Math.floor(records.length / 2)].number}).`,
  ]

  const editorialLimits = [
    'No source describes how a human record is picked up in the world, so this site gives no pickup rule.',
    'No source publishes map coordinates or a marker for a record, so the locations stay in the reference own words.',
    'Nintendo publishes no human record table for Pokemon Pokopia, so the counts here are community-confirmed rather than official.',
  ]

  const sourceNotes = [
    `The human record collection was read on ${REVIEWED_AT}. The location lines keep the wording of the source, because they describe a place; the sentences around them are this site's own.`,
  ]

  const named = (regionNote(regions) || { slugs: [] }).slugs

  return {
    id: 'hr-all',
    title: 'Pokemon Pokopia Human Records: Where to Find Every Record',
    slug: HUB_SLUG,
    category: 'guides',
    seo_keyword: 'pokemon pokopia human records locations',
    content: content.join('\n\n'),
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt: 'Pokemon Pokopia human records locations guide illustration',
    answer,
    steps,
    recommended_setup: recommendedSetup,
    image_rights_status: 'site_original',
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    image_rights_reviewed_at: REVIEWED_AT,
    image_usage_basis: 'site-owned original work',
    image_original_media: '',
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    data_status: 'Community source guide',
    published_at: REVIEWED_AT,
    updated_at: REVIEWED_AT,
    faqs,
    data_status_note: `Nintendo publishes no human record table for Pokemon Pokopia, so this index is labelled community-confirmed. The counts, the type list and the locations come from a community collection read on ${REVIEWED_AT}.`,
    verification_status: 'community-confirmed',
    game_version: `Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community pages read ${REVIEWED_AT}`,
    seo_title: 'Pokemon Pokopia Human Records: All 157 Locations',
    seo_description: `Pokemon Pokopia human records locations: ${records.length} records across seven types, with the place each one is found and the reward it gives.`,
    common_mistakes: commonMistakes,
    confirmed_context: confirmedContext,
    editorial_limits: editorialLimits,
    source_notes: sourceNotes,
    sources: [{ label: SOURCE_LABEL, url: SOURCE_URL, type: 'community' }],
    related_pokedex: named,
    related_habitat_slugs: [],
    index_status: 'indexable',
    verified_at: REVIEWED_AT,
  }
}

/**
 * A record title can name a Pokémon, and a page that names one has to link
 * it. The verified Pokédex is what the template links to, so the extra links
 * are added here rather than in each builder.
 */
function linkNamedPokemon(page) {
  const prose = [
    page.title,
    page.answer,
    page.content,
    ...(page.steps || []),
    ...(page.faqs || []).map((faq) => `${faq.question} ${faq.answer}`),
  ]
    .join(' ')
    .toLowerCase()

  const linked = new Set(page.related_pokedex || [])
  for (const pokemon of pokedex.pokemon) {
    if (!pokemon.name || pokemon.name.length < 4) continue
    if (linked.has(pokemon.slug)) continue
    if (!prose.includes(pokemon.name.toLowerCase())) continue
    linked.add(pokemon.slug)
  }
  page.related_pokedex = [...linked]
  return page
}

function main() {
  const guides = readJson(GUIDES_PATH)
  const list = Array.isArray(guides) ? guides : guides.guides || []

  const pages = [buildHubPage(), ...TYPE_PAGES.map(buildTypePageFull)].map(linkNamedPokemon)
  const slugs = new Set(pages.map((page) => page.slug))
  const existing = list.filter((guide) => !slugs.has(guide.slug))

  console.log(`Prepared ${pages.length} human record pages.`)
  for (const page of pages) {
    const words = page.content.split(/\s+/).filter(Boolean).length
    console.log(`- ${page.slug}: ${words} words, ${page.related_pokedex.length} Pokédex links`)
  }

  if (dryRun) {
    if (process.argv.includes('--print')) {
      for (const page of pages) {
        console.log(`\n===== ${page.slug} =====`)
        console.log(`TITLE: ${page.title}`)
        console.log(`KEYWORD: ${page.seo_keyword}`)
        console.log(`ANSWER: ${page.answer}`)
        console.log(page.content)
        console.log('FAQ:', JSON.stringify(page.faqs, null, 1))
        console.log('LINKS:', page.related_pokedex.join(', '))
      }
    }
    console.log('Dry run: guides.json was not written.')
    return
  }

  const next = [...existing, ...pages]
  fs.writeFileSync(GUIDES_PATH, `${JSON.stringify(next, null, 2)}\n`)
  console.log(`Published ${pages.length} human record guides; ${next.length} guides in total.`)
}

if (require.main === module) {
  main()
}
