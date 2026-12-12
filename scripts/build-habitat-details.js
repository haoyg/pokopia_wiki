#!/usr/bin/env node
/**
 * Builds src/data/habitat-details.json from the habitat reading and the
 * reviewed Pokédex.
 *
 * scraped_data/habitats_serebii.json holds the per-habitat reading taken
 * from the community Habitat Dex: the habitat's number, name, picture,
 * description, the items and quantities needed to build it, and the Pokémon
 * that can appear in it with their locations, rarity and time and weather
 * windows.
 *
 * src/data/pokedex-details.json holds the per-Pokémon reading of the same
 * community reference, which names the habitats each Pokémon is recorded in.
 *
 * The two readings are cross-checked here. A Pokémon that the Habitat Dex
 * lists in a habitat but the Pokédex does not record in that habitat, and the
 * other way round, is a disagreement between the two pages of the same
 * reference. It is reported on the page rather than resolved silently.
 *
 * Usage: node scripts/build-habitat-details.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const OUT_PATH = path.join(root, 'src', 'data', 'habitat-details.json')
const REVIEWED_AT = '2026-12-13'

const scraped = JSON.parse(
  fs.readFileSync(path.join(root, 'scraped_data', 'habitats_serebii.json'), 'utf8'),
)
const pokedexDetails = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-details.json'), 'utf8'),
)
const verified = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-verified.json'), 'utf8'),
)

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// The two readings spell the same habitat in different ways: one capitalises
// every word, the other writes it in sentence case and adds a note such as
// "(Palette Town only)". Those are the same habitat, so the comparison
// ignores case, punctuation and any bracketed note.
function normalizeName(value) {
  return String(value)
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .replace(/[é]/g, 'e')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const records = {}
const conflicts = []

for (const habitat of scraped) {
  const slug = slugify(habitat.name)
  const habitatName = normalizeName(habitat.name)

  // The Pokémon the Habitat Dex lists for this habitat.
  const listed = habitat.pokemon.map((entry) => ({
    slug: entry.slug,
    name: entry.name,
    locations: entry.locations || [],
    rarity: entry.rarity || null,
    time: entry.time_weather?.time || null,
    weather: entry.time_weather?.weather || null,
  }))

  // The Pokémon the Pokédex records in this habitat.
  const recorded = []
  for (const [pokemonSlug, detail] of Object.entries(pokedexDetails.records)) {
    const habitats = detail.habitats || []
    if (habitats.some((value) => normalizeName(value) === habitatName)) {
      recorded.push(pokemonSlug)
    }
  }

  const listedSlugs = new Set(listed.map((entry) => entry.slug))
  const recordedSlugs = new Set(recorded)
  const onlyInHabitat = listed.filter((entry) => !recordedSlugs.has(entry.slug)).map((entry) => entry.slug)
  const onlyInPokedex = recorded.filter((slug) => !listedSlugs.has(slug))

  const conflictsForHabitat = {}
  if (onlyInHabitat.length > 0 || onlyInPokedex.length > 0) {
    conflictsForHabitat.pokemon_list = {
      reviewed: onlyInPokedex,
      read: onlyInHabitat,
    }
    conflicts.push({
      slug,
      field: 'pokemon_list',
      only_in_habitat_page: onlyInHabitat,
      only_in_pokedex_page: onlyInPokedex,
    })
  }

  records[slug] = {
    slug,
    group: habitat.group,
    no: habitat.no,
    name: habitat.name,
    description: habitat.description || null,
    flavor_text: habitat.flavor_text || null,
    requirements: (habitat.requirements || []).map((requirement) => ({
      item: requirement.item,
      item_url: requirement.item_url,
      quantity: requirement.quantity,
    })),
    pokemon: listed,
    pokemon_count: listed.length,
    time_weather_mode: habitat.time_weather_mode,
    time_legend: habitat.time_legend || null,
    weather_legend: habitat.weather_legend || null,
    record_url: habitat.url,
    reviewed_at: habitat.read_on || REVIEWED_AT,
    verification_status: 'community-confirmed',
    field_conflicts: conflictsForHabitat,
    source_notes:
      'Read from the community Habitat Dex page for this habitat on the review date. No official Nintendo page publishes a per-habitat record, so these fields are community-confirmed rather than official-confirmed.',
  }
}

const output = {
  dataset_version: REVIEWED_AT,
  reviewed_at: REVIEWED_AT,
  scope: {
    habitats_read: Object.keys(records).length,
    groups: [...new Set(scraped.map((habitat) => habitat.group))],
  },
  sources: [
    {
      id: 'serebii-pokopia-habitat-dex',
      name: 'Serebii — Pokémon Pokopia Habitat Dex',
      type: 'community',
      url: 'https://www.serebii.net/pokemonpokopia/habitats.shtml',
      fields: [
        'name',
        'description',
        'requirements',
        'pokemon',
        'locations',
        'rarity',
        'time',
        'weather',
      ],
    },
    ...(verified.sources || []).map((source) => ({ ...source })),
  ],
  records,
}

fs.writeFileSync(OUT_PATH, `${JSON.stringify(output, null, 2)}\n`)

const withPokemon = Object.values(records).filter((record) => record.pokemon_count > 0).length
console.log(`Wrote ${Object.keys(records).length} habitat records to src/data/habitat-details.json (${withPokemon} with a Pokémon list).`)
if (conflicts.length > 0) {
  console.log(`\n${conflicts.length} habitat(s) where the Habitat Dex and the Pokédex pages disagree about the Pokémon list:`)
  for (const conflict of conflicts) {
    console.log(
      `- ${conflict.slug}: habitat page only=${JSON.stringify(conflict.only_in_habitat_page)} pokedex page only=${JSON.stringify(conflict.only_in_pokedex_page)}`,
    )
  }
}
