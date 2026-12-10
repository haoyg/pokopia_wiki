#!/usr/bin/env node
/**
 * Applies the guide provenance migration to src/data/guides.json.
 *
 * Before this migration the guide corpus carried three kinds of material
 * under one label ("Source-backed guide"):
 *
 *   1. Guides written for this site, resting on cited Nintendo or Pokemon
 *      source pages. These are the only guides eligible for the index.
 *   2. Guides whose body text is a near-verbatim copy of a community guide
 *      from scraped_data/. The sources were real, the prose was not ours, so
 *      the label claimed more than the page could support.
 *   3. Guides whose body text is original but rests on invented database
 *      records (the pkm### planning index).
 *
 * The migration splits them apart, gives the release set the evidence fields
 * the release gate requires, and records where each guide's body text came
 * from. It is idempotent: running it again produces the same file.
 *
 * Run it after regenerating reports/guide-originality.json:
 *   node scripts/audit-guide-originality.js
 *   node scripts/migrate-guide-provenance.js
 */
const fs = require('fs')
const path = require('path')
const { loadCorpus, readJson, classifyGuides } = require('./lib/guideOriginality')

const root = path.join(__dirname, '..')

// The date the cited sources were re-checked and this migration was applied.
const REVIEWED_ON = '2026-12-10'

const OFFICIAL_HOSTS = [
  'nintendo.com',
  'www.nintendo.com',
  'pokopia.pokemon.com',
  'en-americas-support.nintendo.com',
  'support.nintendo.com',
]

// The official pages do not carry a version string for most subjects, so the
// guide records say so rather than inventing one.
const DEFAULT_GAME_VERSION = 'Version not stated in the cited official pages'

// Pokémon each release guide actually names, as verified Pokédex slugs.
// The pkm### planning index is not used here: it points at invented records.
const RELATED_POKEDEX = {
  'ditto-home-fast-travel-guide': ['ditto'],
  'food-powered-moves-guide': ['ditto'],
  'dive-unlock-requirements-guide': ['ditto'],
  'expansion-pass-bonus-claim-guide': ['ditto'],
  'dj-rotom-music-guide': ['stereo-rotom'],
  'official-pokopia-characters-guide': ['pikachu', 'snorlax', 'stereo-rotom', 'greedent', 'tangrowth'],
  'how-to-break-and-move-large-boulder-rocks': ['machoke'],
}

function sourceType(url) {
  try {
    const host = new URL(url).hostname.toLowerCase()
    return OFFICIAL_HOSTS.includes(host) ? 'official' : 'community'
  } catch {
    return 'community'
  }
}

function copyNote(row) {
  const percent = Math.round(row.similarity * 100)
  const source = row.matched_source === 'guides_pokopiaguide.json' ? 'pokopiaguide.com' : 'pokopiawiki.com'
  return `The body text of this page is a near-verbatim copy (${percent}% measured overlap) of a ${source} community guide. It is kept out of the search index until it is rewritten in Pokopia Portal's own words against a cited source.`
}

function editorialNote() {
  return 'This page is original editorial planning material built on the site planning database, not on official or confirmed game fact. Its character names, habitats, spawn windows, and drops are placeholders for layout work, so it stays out of the search index until each record is verified.'
}

const guidesPath = path.join(root, 'src/data/guides.json')
const guides = readJson(guidesPath)
const corpus = loadCorpus(root)
const rows = classifyGuides(guides, corpus)
const originalityBySlug = new Map(rows.map((row) => [row.slug, row]))

const changed = []

for (const guide of guides) {
  const row = originalityBySlug.get(guide.slug)
  const status = String(guide.data_status || '').trim()

  if (row && row.classification === 'near-verbatim-copy' && status === 'Source-backed guide') {
    guide.data_status = 'Community guide copy'
    guide.data_status_note = copyNote(row)
    changed.push(`${guide.slug}: Source-backed guide -> Community guide copy`)
    continue
  }

  if (status === 'Reference guide') {
    guide.data_status = 'Editorial planning guide'
    guide.data_status_note = editorialNote()
    changed.push(`${guide.slug}: Reference guide -> Editorial planning guide`)
    continue
  }

  if (status !== 'Source-backed guide') continue

  // Release set: original body text resting on cited sources.
  const sources = (guide.sources || []).map((source) => ({
    ...source,
    type: source.type || sourceType(source.url),
  }))
  guide.sources = sources

  const allOfficial = sources.length > 0 && sources.every((source) => source.type === 'official')
  guide.verification_status = allOfficial ? 'official-confirmed' : 'community-confirmed'
  guide.verified_at = REVIEWED_ON
  guide.game_version = guide.game_version || DEFAULT_GAME_VERSION
  guide.updated_at = REVIEWED_ON

  // The pkm### planning index points at invented records, so a published guide
  // must not reference it.
  if (/^pkm\d+$/i.test(String(guide.related_pokemon || '').trim())) {
    guide.related_pokemon = ''
    changed.push(`${guide.slug}: dropped the pkm### planning reference`)
  }

  const pokedex = RELATED_POKEDEX[guide.slug]
  if (pokedex) {
    guide.related_pokedex = pokedex
    changed.push(`${guide.slug}: linked ${pokedex.length} verified Pokédex entries`)
  }
}

fs.writeFileSync(guidesPath, `${JSON.stringify(guides, null, 2)}\n`)

console.log(`Guide provenance migration applied to ${guides.length} guides (${changed.length} changes).`)
for (const line of changed.slice(0, 12)) console.log(`- ${line}`)
if (changed.length > 12) console.log(`- … and ${changed.length - 12} more`)
