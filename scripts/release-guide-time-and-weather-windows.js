#!/usr/bin/env node
/**
 * Publishes the guide that answers when a Pokémon appears in Pokémon Pokopia.
 *
 * The community Habitat Dex prints a time of day and a weather for every
 * Pokémon it lists in a habitat. A cell that lists all four times and all
 * three weathers records no restriction; a cell that lists fewer is a
 * restriction. This script reads those rows out of the habitat records and
 * writes the guide from them, so the lists on the page cannot drift from the
 * data the habitat pages are built on.
 *
 * Usage: node scripts/release-guide-time-and-weather-windows.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const GUIDES_PATH = path.join(root, 'src', 'data', 'guides.json')
const HABITATS_PATH = path.join(root, 'src', 'data', 'habitat-details.json')
const POKEDEX_PATH = path.join(root, 'src', 'data', 'pokedex-details.json')
const VERIFIED_PATH = path.join(root, 'src', 'data', 'pokedex-verified.json')

const REVIEWED_AT = '2026-12-13'
const GUIDE_SLUG = 'pokemon-time-and-weather-windows'

const HABITAT_DEX_INDEX = 'https://www.serebii.net/pokemonpokopia/habitats.shtml'

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
}

const habitats = readJson(HABITATS_PATH)
const pokedex = readJson(POKEDEX_PATH)
const verified = readJson(VERIFIED_PATH)
const guides = readJson(GUIDES_PATH)

const publishedSlugs = new Set(Object.keys(pokedex.records || {}))
// The verified roster carries the name and the slug of every published
// Pokemon, which is what the guide's related list needs.
const slugByName = new Map(verified.pokemon.map((entry) => [entry.name, entry.slug]))
const habitatRecords = Object.values(habitats.records || {})

// A window is a restriction only when the reference prints fewer than every
// option. A cell that lists all four times and all three weathers says that
// no restriction is recorded there.
function restrictedTime(entry) {
  if (!entry.time || entry.time.length === 0) return null
  return entry.time.length >= 4 ? null : entry.time.join(', ')
}

function restrictedWeather(entry) {
  if (!entry.weather || entry.weather.length === 0) return null
  return entry.weather.length >= 3 ? null : entry.weather.join(', ')
}

// Every restricted row, grouped by the window the reference prints.
const timeGroups = new Map()
const weatherGroups = new Map()
let unrestrictedRows = 0

for (const habitat of habitatRecords) {
  if (!habitat.record_url || !habitat.reviewed_at) continue
  for (const entry of habitat.pokemon || []) {
    if (!publishedSlugs.has(entry.slug)) continue
    const time = restrictedTime(entry)
    const weather = restrictedWeather(entry)
    if (!time && !weather) {
      unrestrictedRows += 1
      continue
    }
    if (time) {
      const list = timeGroups.get(time) || new Map()
      const habitatsForPokemon = list.get(entry.name) || []
      habitatsForPokemon.push(habitat.name)
      list.set(entry.name, habitatsForPokemon)
      timeGroups.set(time, list)
    }
    if (weather) {
      const list = weatherGroups.get(weather) || new Map()
      const habitatsForPokemon = list.get(entry.name) || []
      habitatsForPokemon.push(habitat.name)
      list.set(entry.name, habitatsForPokemon)
      weatherGroups.set(weather, list)
    }
  }
}

function groupEntries(groups) {
  return [...groups.entries()]
    .map(([window, byName]) => ({
      window,
      entries: [...byName.entries()]
        .map(([name, habitatNames]) => ({ name, habitatNames }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .sort((a, b) => b.entries.length - a.entries.length)
}

const timeListings = groupEntries(timeGroups)
const weatherListings = groupEntries(weatherGroups)

// "Oddish (Tall Grass), Hoothoot (Elevated tall grass, Gently lit bed)"
function describeEntries(listing) {
  return listing.entries
    .map((entry) => `${entry.name} (${entry.habitatNames.join(', ')})`)
    .join(', ')
}

function countPokemon(listings) {
  const names = new Set()
  for (const listing of listings) {
    for (const entry of listing.entries) names.add(entry.name)
  }
  return names.size
}

const nightListing = timeListings.find((listing) => listing.window === 'Night') || null
const dayListing =
  timeListings.find((listing) => listing.window === 'Morning, Day, Evening') || null
const rainListing = weatherListings.find((listing) => listing.window === 'Rain') || null
const sunListing = weatherListings.find((listing) => listing.window === 'Sun') || null
const sunCloudListing = weatherListings.find((listing) => listing.window === 'Sun, Cloud') || null

const nightNames = nightListing ? nightListing.entries.map((entry) => entry.name) : []
const dayNames = dayListing ? dayListing.entries.map((entry) => entry.name) : []
const rainNames = rainListing ? rainListing.entries.map((entry) => entry.name) : []
const sunNames = sunListing ? sunListing.entries.map((entry) => entry.name) : []
const sunCloudNames = sunCloudListing ? sunCloudListing.entries.map((entry) => entry.name) : []

const restrictedNames = [...new Set([...nightNames, ...dayNames, ...rainNames, ...sunNames, ...sunCloudNames])]

// A Pokémon can be restricted in one habitat and unrestricted in another. The
// page has to say so, so the rows are checked for it.
const windowsByPokemon = new Map()
for (const habitat of habitatRecords) {
  if (!habitat.record_url || !habitat.reviewed_at) continue
  for (const entry of habitat.pokemon || []) {
    if (!publishedSlugs.has(entry.slug)) continue
    const time = restrictedTime(entry)
    const weather = restrictedWeather(entry)
    const key = time || weather || 'none'
    if (!windowsByPokemon.has(entry.name)) windowsByPokemon.set(entry.name, new Set())
    windowsByPokemon.get(entry.name).add(key)
  }
}
const mixedNames = [...windowsByPokemon.entries()]
  .filter(([, windows]) => windows.size > 1)
  .map(([name]) => name)
  .sort((a, b) => a.localeCompare(b))

const nightCount = countPokemon(nightListing ? [nightListing] : [])
const dayCount = countPokemon(dayListing ? [dayListing] : [])
const rainCount = countPokemon(rainListing ? [rainListing] : [])
const sunCount = countPokemon(sunListing ? [sunListing] : [])
const sunCloudCount = countPokemon(sunCloudListing ? [sunCloudListing] : [])

const habitatPageFor = (name) => {
  const record = habitatRecords.find((entry) => entry.name === name)
  return record ? record.record_url : null
}

const content = [
  `Which Pokemon in Pokemon Pokopia appear at night or in the rain? The community Habitat Dex prints a time of day and a weather for every Pokemon it lists in a habitat, so the answer is a set of windows rather than a single list. Every habitat page carries a row for each Pokemon it lists, and each row has a time cell and a weather cell. The times are Morning, Day, Evening and Night, and the weather is Sun, Cloud and Rain. A cell that lists all four times and all three weathers is not a window at all: it records that the reference prints no restriction for that Pokemon in that habitat. A cell that lists fewer is a restriction, and this guide collects the restrictions rather than the empty cells. Of the ${unrestrictedRows} Pokemon rows published on this site, most record no time or weather restriction at all.`,

  nightListing
    ? `Night only is the largest restricted group. ${nightCount} Pokemon are recorded with a Night-only window in at least one habitat: ${describeEntries(nightListing)}. The restriction is printed on the habitat page, so a Pokemon that appears in two habitats can carry the window in one of them and not the other.`
    : 'The Habitat Dex reviewed for this guide records no night-only Pokemon.',

  dayListing
    ? `A smaller group is recorded for the morning, the day and the evening, which is to say not at night. ${dayCount} Pokemon carry that window in at least one habitat: ${describeEntries(dayListing)}.`
    : 'The Habitat Dex reviewed for this guide records no daytime-only Pokemon.',

  rainListing
    ? `Weather restrictions are rarer still. ${rainCount} Pokemon are recorded in the rain only: ${describeEntries(rainListing)}. ${sunCount === 1 && sunNames.length ? `One Pokemon is recorded in the sun only: ${sunNames[0]}. ` : ''}${
        sunCloudCount === 1 && sunCloudNames.length
          ? `One is recorded in sun and cloud but not rain: ${sunCloudNames[0]}.`
          : ''
      }`.trim()
    : 'The Habitat Dex reviewed for this guide records no rain-only Pokemon.',

  mixedNames.length > 0
    ? `A few Pokemon need to be read carefully. ${mixedNames.join(' and ')} ${
        mixedNames.length === 1 ? 'is' : 'are'
      } recorded with a restriction in one habitat and with no restriction at all in another, so the window describes that habitat rather than the Pokemon. The habitat page for each one shows both rows.`
    : 'No Pokemon in this set is restricted in one habitat and unrestricted in another.',

  `None of this is a spawn rate. The reference prints a window and a rarity label, and it does not print a percentage, a spawn table or a frequency for any Pokemon, so no source on this site can tell you how likely it is to meet one. A window is a restriction the reference states, not a promise that the Pokemon appears during it.`,
]

const steps = [
  `Decide the habitat before the window. The window is printed on the habitat, so a Night-only Pokemon still has to be in the habitat that prints the Night cell for it.`,
  `Build the habitat the reference names for it. Each habitat page lists the items that habitat is built from, and the same page carries the Pokemon rows and their windows.`,
  `Check the time and weather cell for the Pokemon you want, rather than for the habitat as a whole, because two Pokemon in the same habitat can carry different cells.`,
  `Read a cell that lists every option as no restriction recorded, not as a window that happens to be wide. That is the difference between a Pokemon that is always available and one that is only available at night.`,
  `Treat the rarity label as a label. The reference prints Very Rare or Rare for some rows, but no source publishes the chance behind those words.`,
]

const recommendedSetup = [
  'A habitat that carries the window you need, because the reference prints the time and weather per habitat and not per Pokemon type.',
  'The items that habitat is built from, because a habitat that is not built cannot hold the Pokemon that the window belongs to.',
  'A way to check the habitat page before you travel, because the cell can differ between two habitats that hold the same Pokemon.',
  'Patience for the unrestricted Pokemon, because most rows record no restriction and no source gives a rate for any of them.',
]

const faqs = [
  {
    question: 'Which Pokemon appear at night in Pokemon Pokopia?',
    answer: `The community Habitat Dex prints a Night-only window for ${nightCount} Pokemon in at least one habitat: ${nightNames.join(', ')}. Each one is restricted in the habitat that prints the Night cell, and the habitat page carries the row.`,
  },
  {
    question: 'Which Pokemon only appear in the rain in Pokemon Pokopia?',
    answer: rainListing
      ? `${rainCount} Pokemon are recorded with a rain-only window: ${rainNames.join(', ')}. The habitat pages that print them name the habitat the restriction belongs to.`
      : 'The Habitat Dex reviewed for this guide records no rain-only Pokemon.',
  },
  {
    question: 'Does the reference give a spawn rate or a percentage for these Pokemon?',
    answer:
      'No. The Habitat Dex prints a time, a weather and a rarity label. It publishes no percentage, no spawn table and no frequency, so this guide lists the windows and does not estimate how often a Pokemon appears.',
  },
  {
    question: 'What does it mean when a Pokemon row lists every time and every weather?',
    answer:
      'It means no restriction is recorded for that Pokemon in that habitat. Every option is printed because the reference lists the full set rather than a narrower window, which is different from a row that prints only Night.',
  },
  {
    question: 'Are these windows official Nintendo rules?',
    answer:
      'No. Nintendo publishes no per-habitat time or weather table for Pokemon Pokopia. These windows come from the community Habitat Dex, read on ' +
      REVIEWED_AT +
      ', and they are labelled community-confirmed for that reason.',
  },
]

const commonMistakes = [
  'Reading a cell that lists every option as a window, when it records that no restriction is printed.',
  'Applying one habitat window to every Pokemon in that habitat, when the reference prints a separate cell for each Pokemon.',
  'Treating a Night-only row as a promise that the Pokemon appears every night, because no source publishes a rate.',
  'Assuming the rarity label is a probability, when it is the label the reference prints.',
  'Skipping the habitat build, because a window does not help if the habitat that prints it is not built.',
]

const confirmedContext = [
  `The community Habitat Dex was read on ${REVIEWED_AT}. Every habitat page in it carries a row for each Pokemon listed, with a time cell and a weather cell that hold Morning, Day, Evening, Night and Sun, Cloud, Rain.`,
  `Of the ${unrestrictedRows} Pokemon rows published on this site, ${nightCount} Pokemon carry a Night-only cell in at least one habitat and ${dayCount} carry a morning, day and evening cell.`,
  `The weather cells restrict ${rainCount} Pokemon to rain, ${sunCount} to sun only and ${sunCloudCount} to sun and cloud without rain.`,
  mixedNames.length > 0
    ? `${mixedNames.join(' and ')} ${mixedNames.length === 1 ? 'is' : 'are'} recorded with a restricted cell in one habitat and a full cell in another, so the cell belongs to the habitat rather than to the Pokemon.`
    : 'Every Pokemon in the restricted set carries the same cell in each habitat it is listed in.',
  'The Habitat Dex also prints a rarity label for each Pokemon in a habitat, and the map locations it gives for that habitat.',
]

const editorialLimits = [
  'No source publishes a spawn rate, an appearance percentage or a spawn table for any Pokemon in Pokemon Pokopia, so this guide lists windows and never estimates a chance.',
  'Nintendo publishes no per-habitat time or weather table, so every window here is community-confirmed rather than official.',
  'The reference prints a window per habitat and per Pokemon. A Pokemon listed in several habitats can carry a different cell in each, so a single window is never given for a Pokemon here.',
  'The rarity labels the reference prints, from Rare to Very Rare, are labels. No source gives the probability behind them.',
  'This guide covers the Pokemon that appear in the published habitat records. A Pokemon the Habitat Dex does not record in a habitat is not listed for it.',
]

const sourceNotes = [
  `The Habitat Dex pages were read on ${REVIEWED_AT} and the rows were read from the same dataset the habitat pages on this site are built from, so the two cannot disagree.`,
  'The habitat pages on this site carry the row each window came from, and each of those pages links to the Habitat Dex page it was read from.',
  'The lists are generated from the habitat records by scripts/release-guide-time-and-weather-windows.js, so a change in the data changes this guide on the next run.',
]

const sources = [
  {
    label: 'Serebii — Pokémon Pokopia Habitat Dex',
    url: HABITAT_DEX_INDEX,
    type: 'community',
  },
  ...['Tall Grass', 'Elevated tall grass', 'Rain Dance site', 'Sunny Day site']
    .map((name) => {
      const url = habitatPageFor(name)
      return url ? { label: `Serebii — Pokémon Pokopia Habitat Dex: ${name}`, url, type: 'community' } : null
    })
    .filter(Boolean),
]

const answer = `The windows come from the community Habitat Dex, which prints a time of day and a weather for every Pokemon it lists in a habitat. Most rows list all four times and all three weathers, which records no restriction. The restricted rows are ${nightCount} Pokemon recorded at night only, ${dayCount} recorded in the morning, day and evening only, ${rainCount} recorded in the rain only, and ${sunCount + sunCloudCount} recorded in sun or sun and cloud only.`

const seoTitle = 'Pokemon Pokopia Night and Rain Pokemon List'
const seoDescription =
  'Which Pokemon in Pokemon Pokopia are recorded at night or in the rain, and the habitat each window belongs to: the community Habitat Dex rows.'

const guide = {
  id: '',
  title: 'Pokemon Time and Weather Windows in Pokemon Pokopia',
  slug: GUIDE_SLUG,
  category: 'guides',
  seo_keyword: 'pokemon pokopia which pokemon appear at night or in the rain',
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt:
    'Pokemon Pokopia guide illustration: a night-time habitat scene with a moonlit tall grass habitat and a rain cloud over a rainy site',
  answer,
  content: content.join('\n\n'),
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
  data_status_note:
    'Nintendo publishes no per-habitat time or weather table for Pokemon Pokopia, so this guide is labelled community-confirmed. Every window on it was read from the community Habitat Dex on ' +
    REVIEWED_AT +
    ', and the same rows are published on the habitat pages of this site.',
  sources,
  seo_title: seoTitle,
  seo_description: seoDescription,
  common_mistakes: commonMistakes,
  confirmed_context: confirmedContext,
  editorial_limits: editorialLimits,
  source_notes: sourceNotes,
  verification_status: 'community-confirmed',
  game_version: `Pokemon Pokopia, community Habitat Dex read ${REVIEWED_AT}`,
  related_pokedex: restrictedNames.map((name) => slugByName.get(name)).filter(Boolean),
  index_status: 'indexable',
  verified_at: REVIEWED_AT,
}

// The guide ids follow the pattern the rest of the file uses: "guid" and a
// three digit number, so the next free one is taken after the highest.
const usedIds = new Set(guides.map((entry) => entry.id))
const highest = Math.max(
  0,
  ...[...usedIds]
    .map((id) => /^guid(\d+)$/.exec(id))
    .filter(Boolean)
    .map((match) => Number(match[1])),
)
let nextId = highest + 1
while (usedIds.has(`guid${String(nextId).padStart(3, '0')}`)) nextId += 1
guide.id = `guid${String(nextId).padStart(3, '0')}`

const existingIndex = guides.findIndex((entry) => entry.slug === GUIDE_SLUG)
if (existingIndex >= 0) {
  guide.id = guides[existingIndex].id
  guides[existingIndex] = guide
  console.log(`Updated the guide ${GUIDE_SLUG} in place.`)
} else {
  guides.push(guide)
  console.log(`Added the guide ${GUIDE_SLUG} as ${guide.id}.`)
}

fs.writeFileSync(GUIDES_PATH, `${JSON.stringify(guides, null, 2)}\n`)

console.log(
  `Time windows: ${timeListings.map((listing) => `${listing.window} (${countPokemon([listing])})`).join(', ') || 'none'}`,
)
console.log(
  `Weather windows: ${weatherListings.map((listing) => `${listing.window} (${countPokemon([listing])})`).join(', ') || 'none'}`,
)
console.log(`Unrestricted rows: ${unrestrictedRows}. Restricted Pokemon on the page: ${restrictedNames.length}.`)
console.log(`Pokemon restricted in one habitat and unrestricted in another: ${mixedNames.join(', ') || 'none'}.`)
