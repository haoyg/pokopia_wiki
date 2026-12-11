#!/usr/bin/env node
/**
 * Retirement packet: two duplicate guides.
 *
 * `habitats-dex-list` claimed a complete list of all 209 habitats with full
 * build recipes and the Pokemon each one attracts. That list came from a
 * pokopiawiki.com article whose origin answers with a bot check, so it could
 * not be verified. The question it answered - how a habitat is built - is
 * answered by the `habitats-building` guide, which was rewritten from
 * community pages that could be read.
 *
 * `game-length-estimate` quoted hour figures - 20 to 30 hours for the story,
 * 60 to 80 for full completion, 80 to 120 for a platinum - from the same kind
 * of unreadable origin. The question it answered is answered by the
 * `game-length` guide, which states that no completion time is published
 * anywhere and what actually paces the game.
 *
 * The retired URLs are sent to those guides with a 301, and every decision is
 * recorded in reports/url-redirect-map.json.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const RETIRED = [
  {
    slug: 'habitats-dex-list',
    target: '/guides/habitats-building/',
    target_title: 'How to Build a Pokemon Habitat in Pokemon Pokopia',
    old_title: 'Pokemon Pokopia Habitat Dex: Complete Build Recipes (All 209 Habitats)',
    old_summary:
      'A list of every habitat in the Habitat Dex with its block requirements and the Pokemon it attracts, numbered 001 to 209.',
    rationale:
      'The retired page was a near-verbatim copy of a pokopiawiki.com article that could not be read at its origin, so its 209-entry habitat list and its per-habitat requirements could not be verified. The target is indexable, was rewritten from community building and environment level guides that could be read, and answers the habitat-building question - the framework technique, the placement rules, the furnishings a habitat needs and the Pokemon that suit hot spring and muddy habitats - without publishing a list nobody on this site could confirm.',
  },
  {
    slug: 'game-length-estimate',
    target: '/guides/game-length/',
    target_title: 'How Long to Beat Pokemon Pokopia: What the Game Publishes',
    old_title: 'Pokopia Game Length (2026): Story Runtime, 100% Completion Time and Hours to Platinum',
    old_summary:
      'Estimated playtime for Pokemon Pokopia: 20 to 30 hours for the main story, 60 to 80 hours for full completion and 80 to 120 hours for a platinum run.',
    rationale:
      'The retired page was a near-verbatim copy of an article that could not be read at its origin, so its hour figures - 20 to 30 hours for the story, 60 to 80 for full completion, 80 to 120 for a platinum - could not be verified, and neither the Nintendo Store listing nor the review round-up carries a completion time either. The target is indexable and answers the same question from what can be read: no completion time is published, and the daily request loop, the Environment Level requirements, the one-island-per-day legendary limit and the three DLC dates are what pace the game.',
  },
]

function fail(problems) {
  if (problems.length === 0) return
  console.error('Retirement aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const guidesPath = path.join(root, 'src', 'data', 'guides.json')
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const { isIndexableGuide } = require(path.join(root, 'scripts', 'lib', 'indexing.js'))

const problems = []
for (const entry of RETIRED) {
  const record = guides.find((item) => item.slug === entry.slug)
  if (!record) {
    // A previous run already retired it.
    continue
  }
  if (!String(record.data_status || '').toLowerCase().includes('community guide copy')) {
    problems.push(`${entry.slug} has data_status "${record.data_status}", expected a community guide copy`)
  }
  const targetSlug = entry.target.replace(/^\/guides\//, '').replace(/\/$/, '')
  const target = guides.find((item) => item.slug === targetSlug)
  if (!target) {
    problems.push(`${entry.slug} points at ${entry.target}, which is not in src/data/guides.json`)
  } else if (!isIndexableGuide(target)) {
    problems.push(`${entry.slug} points at ${entry.target}, which is not indexable`)
  }
}

fail(problems)

const nextGuides = guides.filter((item) => !RETIRED.some((entry) => entry.slug === item.slug))
fs.writeFileSync(guidesPath, `${JSON.stringify(nextGuides, null, 2)}\n`)

// --- redirects -----------------------------------------------------------
const redirectsPath = path.join(root, 'public', '_redirects')
let redirects = fs.readFileSync(redirectsPath, 'utf8')
const keptLines = redirects
  .split('\n')
  .filter((line) => {
    const trimmed = line.trim()
    if (!trimmed) return true
    if (/^# (These|This) pages? answered a question that a published guide already$/.test(trimmed)) {
      return false
    }
    if (/^# answers, and (its 209-entry habitat list could not be verified|their figures could not be verified)\.$/.test(trimmed)) {
      return false
    }
    if (trimmed.startsWith('#')) return true
    return !RETIRED.some((entry) => trimmed.split(/\s+/)[0] === `/guides/${entry.slug}/`)
  })
const redirectBlock = [
  '',
  '# These pages answered a question that a published guide already',
  '# answers, and their figures could not be verified.',
  ...RETIRED.map((entry) => `/guides/${entry.slug}/ ${entry.target} 301`),
].join('\n')
fs.writeFileSync(
  redirectsPath,
  `${keptLines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')}${redirectBlock}\n`,
)

// --- redirect map --------------------------------------------------------
const mapPath = path.join(root, 'reports', 'url-redirect-map.json')
const redirectMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'))
for (const entry of RETIRED) {
  const url = `/guides/${entry.slug}/`
  const existingIndex = redirectMap.urls.findIndex(
    (item) => item.url === url || item.url.replace(/^\/+/, '/') === url,
  )
  const record = {
    url,
    kind: 'guide',
    old_title: entry.old_title,
    old_summary: entry.old_summary,
    found_in_history: true,
    old_data_status: 'Community guide copy',
    recommendation: 'redirect',
    target: entry.target,
    target_title: entry.target_title,
    confidence: 'high',
    rationale: entry.rationale,
  }
  if (existingIndex >= 0) redirectMap.urls[existingIndex] = record
  else redirectMap.urls.push(record)
}

// One URL, one record.
const seenUrls = new Set()
redirectMap.urls = redirectMap.urls.filter((item) => {
  const key = String(item.url || '').replace(/^\/+/, '/')
  if (seenUrls.has(key)) return false
  seenUrls.add(key)
  return true
})

fs.writeFileSync(mapPath, `${JSON.stringify(redirectMap, null, 2)}\n`)

for (const entry of RETIRED) {
  console.log(`Retired ${entry.slug} -> ${entry.target}.`)
}
