#!/usr/bin/env node
/**
 * Adds the DLC and event Pokémon to the guides that name them.
 *
 * The roster used to hold only the base-game list, so a guide that
 * discussed a Bubbly Basin Pokémon had nothing to link to. The roster now
 * holds all four lists, and those Pokémon have their own pages, so a guide
 * that names one has to link it.
 *
 * Only a Pokémon the guide actually names is added, and only one that has a
 * published detail page. Nothing is removed: a guide keeps every link it
 * already had.
 *
 * Usage: node scripts/link-dlc-pokedex-in-guides.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const GUIDES_PATH = path.join(root, 'src', 'data', 'guides.json')
const VERIFIED_PATH = path.join(root, 'src', 'data', 'pokedex-verified.json')
const DETAILS_PATH = path.join(root, 'src', 'data', 'pokedex-details.json')

const guides = JSON.parse(fs.readFileSync(GUIDES_PATH, 'utf8'))
const verified = JSON.parse(fs.readFileSync(VERIFIED_PATH, 'utf8'))
const details = JSON.parse(fs.readFileSync(DETAILS_PATH, 'utf8'))

const guideList = Array.isArray(guides) ? guides : guides.guides || []

// The prose of a guide, which is where a Pokémon is named.
function guideProse(guide) {
  return [
    guide.answer,
    guide.content,
    ...(guide.steps || []),
    ...(guide.recommended_setup || []),
    ...(guide.common_mistakes || []),
    ...(guide.faqs || []).map((faq) => `${faq.question} ${faq.answer}`),
  ]
    .filter(Boolean)
    .join('\n')
}

function mentions(haystack, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(escaped, 'gi').test(haystack)
}

// The Pokémon of the DLC and event lists, and only those that have a page of
// their own: a link to a fragment is not a link to an entry.
const candidates = verified.pokemon
  .filter((pokemon) => (pokemon.dex_group || 'standard') !== 'standard')
  .filter((pokemon) => details.records && details.records[pokemon.slug])
  .filter((pokemon) => pokemon.name && pokemon.name.length > 4)

const changed = []
for (const guide of guideList) {
  if (!guide.related_pokedex) continue
  const prose = guideProse(guide)
  const linked = new Set(guide.related_pokedex)
  const additions = candidates
    .filter((pokemon) => !linked.has(pokemon.slug))
    .filter((pokemon) => mentions(prose, pokemon.name))
    .map((pokemon) => pokemon.slug)

  if (additions.length === 0) continue
  guide.related_pokedex = [...guide.related_pokedex, ...additions]
  changed.push({ slug: guide.slug, additions })
}

if (changed.length === 0) {
  console.log('No guide names a DLC or event Pokémon without linking it.')
} else {
  fs.writeFileSync(GUIDES_PATH, `${JSON.stringify(guides, null, 2)}\n`)
  for (const entry of changed) {
    console.log(`linked ${entry.additions.join(', ')} in ${entry.slug}`)
  }
  console.log(`Linked DLC and event Pokémon in ${changed.length} guides.`)
}
