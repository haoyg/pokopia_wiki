#!/usr/bin/env node
/**
 * Retirement packet: the camera-placement copy.
 *
 * `camera-placement-afk-monitoring-harvest-timing` was a near-verbatim copy of
 * an article whose monitoring claims could not be traced to any readable
 * source. Its question - how to use the Security camera - is answered by the
 * rewritten `how-to-use-security-cameras`, which publishes the catalogue
 * entry for the camera, its two obtain routes in the Withered Wastelands and
 * the fact that it has no recipe, and states plainly that no readable source
 * documents a live feed, a camera app, zoom controls, notifications or a
 * price.
 *
 * The retired URL is sent to that guide with a 301, and the decision is
 * recorded in reports/url-redirect-map.json.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const RETIRED = [
  {
    slug: 'camera-placement-afk-monitoring-harvest-timing',
    target: '/guides/how-to-use-security-cameras/',
    target_title: 'Security Camera in Pokemon Pokopia: Where to Buy It and What It Does',
    old_title: 'Pokémon Pokopia Phione Location Guide',
    old_summary:
      'A guide to placing security cameras in Pokemon Pokopia to monitor habitats and spawns while away from the island.',
    rationale:
      'The retired page was a near-verbatim copy of an article that could not be read at its origin, and its monitoring claims - a live feed in a Pokedex camera app, angle and zoom controls, spawn notifications, an away-from-island harvesting bonus and a price of 100 Life Coins - could not be traced to any readable source. The target is indexable, was rewritten from the community item catalogue and the community printer guide, publishes the catalogue description of the Security camera, its two obtain routes in the Withered Wastelands, the fact that it has no recipe or materials, and the limits of what is documented.',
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
