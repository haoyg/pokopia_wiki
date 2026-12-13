#!/usr/bin/env node
/**
 * Builds src/data/pokedex-details.json from the two readings of the Pokédex.
 *
 * src/data/pokedex-verified.json holds the reviewed roster: name, number,
 * types, specialty and habitats for every Pokémon in the base game. It has
 * no per-Pokémon source and no per-Pokémon page for most of the roster.
 *
 * scraped_data/pokemon_serebii.json holds the per-Pokémon reading taken
 * from the community Pokédex: classification, height, weight, specialty,
 * ideal habitat, favourites, underwater, the habitats the Pokémon is
 * recorded in, the map locations it appears in, and its rarity.
 *
 * This script joins the two, records the evidence for each Pokémon, and
 * reports every field where the two readings disagree. A disagreement is
 * reported rather than resolved silently: the detail page names the source
 * of the value it shows.
 *
 * Usage: node scripts/build-pokedex-details.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const OUT_PATH = path.join(root, 'src', 'data', 'pokedex-details.json')
const REVIEWED_AT = '2026-12-13'

const verified = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-verified.json'), 'utf8'))
const scraped = JSON.parse(fs.readFileSync(path.join(root, 'scraped_data', 'pokemon_serebii.json'), 'utf8'))

const scrapedBySlug = new Map(scraped.map((entry) => [entry.slug, entry]))

// A row that holds two forms of one Pokémon - Frillish and Jellicent are
// read from two pages - is keyed by the species name, while the community
// Pokédex pages are keyed by the form. The reading of the form the row names
// is used for it.
const scrapedByFormName = new Map(scraped.map((entry) => [entry.name, entry]))

// The two sources spell the same habitat in different ways: one capitalises
// every word and adds a location note such as "(Palette Town only)", the
// other writes it in sentence case. Those are the same habitat, so the
// comparison ignores case, punctuation and any bracketed note.
function normalizeName(value) {
  return String(value)
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .replace(/[\u00e9]/g, 'e')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function sameSet(a, b) {
  const left = new Set((a || []).map(normalizeName).filter(Boolean))
  const right = new Set((b || []).map(normalizeName).filter(Boolean))
  if (left.size !== right.size) return false
  for (const value of left) if (!right.has(value)) return false
  return true
}

const conflicts = []
const records = {}

for (const pokemon of verified.pokemon) {
  let reading = scrapedBySlug.get(pokemon.slug)
  if (!reading) {
    const formReading = (pokemon.forms || [])
      .map((form) => scrapedByFormName.get(form))
      .find(Boolean)
    if (formReading) reading = formReading
  }
  if (!reading) {
    conflicts.push({ slug: pokemon.slug, field: 'reading', verified: 'present', read: 'missing' })
    continue
  }

  const typeConflict = sameSet(pokemon.types, reading.types)
    ? null
    : { reviewed: pokemon.types, read: reading.types }
  if (typeConflict) conflicts.push({ slug: pokemon.slug, field: 'types', ...typeConflict })

  const specialtyConflict = sameSet(pokemon.specialties, reading.specialty)
    ? null
    : { reviewed: pokemon.specialties, read: reading.specialty }
  if (specialtyConflict) conflicts.push({ slug: pokemon.slug, field: 'specialty', ...specialtyConflict })

  const habitatConflict = sameSet(pokemon.habitats, reading.habitats)
    ? null
    : { reviewed: pokemon.habitats, read: reading.habitats }
  if (habitatConflict) conflicts.push({ slug: pokemon.slug, field: 'habitats', ...habitatConflict })

  if (reading.no !== undefined && reading.no !== pokemon.number) {
    conflicts.push({ slug: pokemon.slug, field: 'number', reviewed: pokemon.number, read: reading.no })
  }

  records[pokemon.slug] = {
    slug: pokemon.slug,
    no: reading.no ?? pokemon.number,
    classification: reading.classification ?? null,
    height: reading.height ?? null,
    weight: reading.weight ?? null,
    specialty: reading.specialty ?? [],
    ideal_habitat: reading.idealHabitat ?? null,
    favorites: reading.favorites ?? [],
    go_underwater: reading.goUnderwater ?? null,
    habitats: reading.habitats ?? [],
    locations: reading.locations ?? [],
    rarity: reading.rarity ?? null,
    record_url: reading.url
      ? reading.url.startsWith('http')
        ? reading.url
        : `https://www.serebii.net${reading.url}`
      : null,
    reviewed_at: reading.read_on ?? REVIEWED_AT,
    verification_status: 'community-confirmed',
    field_conflicts: {
      ...(typeConflict ? { types: typeConflict } : {}),
      ...(specialtyConflict ? { specialty: specialtyConflict } : {}),
      ...(habitatConflict ? { habitats: habitatConflict } : {}),
    },
    source_notes:
      'Read from the community Pokédex page for this Pokémon on the review date. No official Nintendo page publishes a per-Pokémon Pokopia record, so these fields are community-confirmed rather than official-confirmed.',
  }
}

const output = {
  dataset_version: REVIEWED_AT,
  reviewed_at: REVIEWED_AT,
  scope: {
    base_game: verified.scope?.base_game ?? null,
    reviewed_here: Object.keys(records).length,
  },
  sources: [
    {
      id: 'serebii-pokopia-pokedex-record',
      name: 'Serebii — Pokémon Pokopia Pokédex (per-Pokémon page)',
      type: 'community',
      url: 'https://www.serebii.net/pokemonpokopia/availablepokemon.shtml',
      fields: [
        'classification',
        'height',
        'weight',
        'specialty',
        'ideal_habitat',
        'favorites',
        'go_underwater',
        'habitats',
        'locations',
        'rarity',
      ],
    },
    ...verified.sources.map((source) => ({ ...source })),
  ],
  records,
}

fs.writeFileSync(OUT_PATH, `${JSON.stringify(output, null, 2)}\n`)

console.log(`Wrote ${Object.keys(records).length} Pokédex detail records to src/data/pokedex-details.json.`)
if (conflicts.length > 0) {
  console.log(`\n${conflicts.length} field(s) where the two readings disagree:`)
  for (const conflict of conflicts) {
    console.log(
      `- ${conflict.slug} ${conflict.field}: reviewed=${JSON.stringify(conflict.reviewed)} read=${JSON.stringify(conflict.read)}`,
    )
  }
}
