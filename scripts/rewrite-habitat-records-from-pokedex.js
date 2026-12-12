#!/usr/bin/env node
/**
 * Rewrites src/data/habitats.json into records that only carry sourced facts.
 *
 * The 49 surviving habitat records were carried over from the editorial
 * planning dataset. Every field they kept that was not an image credit was
 * either empty (weather, resource_bonus, spawn_list, recommended_build) or
 * invented (difficulty, unlock_condition, farming_route, rare_spawns,
 * resource_notes, common_mistakes, faqs), and the description was the same
 * scraped sentence on all 49 records.
 *
 * The habitat names themselves are real: they are the habitat names used by
 * the source-checked Pokédex in src/data/pokedex-verified.json and by the
 * community habitat index the images are credited to. So each record is
 * rebuilt from those two things and nothing else:
 *
 *   - the name and the fair-use image credit, unchanged;
 *   - the list of Pokémon the source-checked Pokédex records for that
 *     habitat, matched on the habitat name.
 *
 * Fields no source supports are dropped rather than left empty, so a page
 * cannot print an empty "difficulty" badge or a ">" unlock condition.
 *
 * Usage: node scripts/rewrite-habitat-records-from-pokedex.js [--write]
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const write = process.argv.includes('--write')

const NOTE =
  'The habitat name comes from the community Pokopia habitat index that the credited image belongs to. ' +
  'The Pokémon list comes from the source-checked Pokédex. No source publishes spawn windows, weather ' +
  'windows, difficulty ratings, unlock conditions or route notes for this habitat, so those are not shown.'

function decodeEntities(value) {
  return String(value)
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
}

function normalize(value) {
  return decodeEntities(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), 'utf8').replace(/^﻿/, ''))
}

const habitats = readJson('src/data/habitats.json')
const pokedex = readJson('src/data/pokedex-verified.json')

// The habitat names used by the source-checked Pokédex, keyed by their
// normalized name. A parenthetical suffix such as "(Palette Town only)" is
// not part of the name, so it is removed before matching.
const pokemonByHabitat = new Map()
for (const pokemon of pokedex.pokemon) {
  for (const habitat of pokemon.habitats || []) {
    const key = normalize(habitat)
    if (!pokemonByHabitat.has(key)) pokemonByHabitat.set(key, [])
    pokemonByHabitat.get(key).push(pokemon.slug)
  }
}

function matchHabitat(name) {
  const key = normalize(name)
  const withoutParenthetical = key.replace(/\s*\([^)]*\)\s*$/, '').trim()
  const candidates = [key, withoutParenthetical]
  for (const candidate of candidates) {
    if (pokemonByHabitat.has(candidate)) return pokemonByHabitat.get(candidate)
  }
  // A Pokédex name can carry a qualifier the habitat index leaves out, such as
  // "tree shaded snoozing snorlax palette town only" for "Tree-shaded snoozing
  // Snorlax". Only an unambiguous prefix match is accepted.
  const prefixed = [...pokemonByHabitat.keys()].filter(
    (candidate) => candidate.startsWith(`${withoutParenthetical} `),
  )
  if (prefixed.length === 1) return pokemonByHabitat.get(prefixed[0])
  return []
}

const rewritten = habitats.map((habitat) => {
  const name = decodeEntities(habitat.name)
  const pokemonSlugs = matchHabitat(name)
  const description = pokemonSlugs.length
    ? `${name} is a Pokémon habitat listed in the community Pokopia habitat index. ` +
      `The source-checked Pokédex records ${pokemonSlugs.length} Pokémon for this habitat.`
    : `${name} is a Pokémon habitat listed in the community Pokopia habitat index. ` +
      'No record in the source-checked Pokédex uses this habitat name, so no Pokémon list is shown.'

  return {
    id: habitat.id,
    name,
    slug: habitat.slug,
    description,
    overview: description,
    pokemon_slugs: pokemonSlugs,
    data_status: 'Community habitat record',
    data_status_note: NOTE,
    image_url: habitat.image_url,
    image_alt: habitat.image_alt,
    image_rights_status: habitat.image_rights_status,
    image_source: habitat.image_source,
    image_source_url: habitat.image_source_url,
    image_rights_reviewed_at: habitat.image_rights_reviewed_at,
    image_usage_basis: habitat.image_usage_basis,
    image_original_media: habitat.image_original_media,
    image_license_note: habitat.image_license_note,
  }
})

const matched = rewritten.filter((record) => record.pokemon_slugs.length > 0).length
const unmatched = rewritten.filter((record) => record.pokemon_slugs.length === 0)

if (write) {
  fs.writeFileSync(
    path.join(root, 'src', 'data', 'habitats.json'),
    `${JSON.stringify(rewritten, null, 2)}\n`,
  )
}

console.log(`${matched} habitat record(s) matched a source-checked Pokédex habitat.`)
for (const record of unmatched) {
  console.log(`- ${record.id} ${record.name}: no Pokédex habitat with that name`)
}
console.log(`${write ? 'Wrote' : 'Would write'} src/data/habitats.json.`)
