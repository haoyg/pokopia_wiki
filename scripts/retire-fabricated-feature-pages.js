#!/usr/bin/env node
/**
 * Retirement packet: the hand-written feature pages that were built on the
 * same invented world as the editorial-planning backlog.
 *
 * The Roommate Matchmaker scored candidate Pokémon across role coverage,
 * type complement, defensive synergy, habitat variety, and time-of-day
 * balance, and told readers that a pair of Pokémon from different habitats
 * "doubles the material drop tables you can access in a given play session".
 * Pokémon Pokopia has no combat roles, no team slots, no drop tables and no
 * time-of-day balance, so the page described a system the game does not have.
 *
 * The page has already been removed from src/app. This script records the URL
 * in the places that answer for retired URLs: the Pages Function that
 * returns the 410, the route list that sends the request to it, and the
 * redirect map that explains the decision.
 *
 * Usage: node scripts/retire-fabricated-feature-pages.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const RETIRED = [
  {
    url: '/features/roommate-matchmaker/',
    kind: 'feature',
    old_title: 'Pokopia Roommate Matchmaker – Best Roommate Pairs | Pokopia Cloud',
    old_summary:
      'Find the best roommate Pokemon for any team member. Scores role coverage, type complement, defensive synergy, habitat variety, and time-of-day balance.',
    recommendation: 'gone',
    target: null,
    target_title: null,
    confidence: 'high',
    rationale:
      'The page scored Pokemon against role coverage, type complement, defensive synergy, habitat variety and time-of-day balance, and claimed that pairing Pokemon from different habitats doubles the material drop tables available in a session. Pokemon Pokopia has no combat roles, no team slots, no drop tables and no time-of-day balance, so the feature described a system the game does not have. Its inputs were the retired editorial Pokemon and habitat datasets. No live page replaces it, so the URL is retired with a 410.',
  },
]

function fail(problems) {
  if (problems.length === 0) return
  console.error('Retirement aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const problems = []

for (const entry of RETIRED) {
  const pageFile = path.join(root, 'src', 'app', entry.url.replace(/^\//, ''), 'page.tsx')
  if (fs.existsSync(pageFile)) {
    problems.push(`${entry.url} still has a page in src/app`)
  }
}

fail(problems)

// --- 410 response ---------------------------------------------------------
const functionPath = path.join(root, 'functions', '[[path]].js')
let functionSource = fs.readFileSync(functionPath, 'utf8')
const gonePaths = RETIRED.map((entry) => entry.url.replace(/\/$/, ''))

for (const gonePath of gonePaths) {
  if (functionSource.includes(`'${gonePath}',`)) continue
  const marker = '  // Retired feature pages that were built on mechanics the game does not have.'
  const block = [marker, ...gonePaths.map((path) => `  '${path}',`), ''].join('\n')
  const arrayStart = functionSource.indexOf('const REMOVED_PATHS = new Set([')
  const arrayEnd = functionSource.indexOf('\n])', arrayStart)
  if (arrayStart < 0 || arrayEnd < 0) {
    console.error('Could not find the REMOVED_PATHS list in functions/[[path]].js')
    process.exit(1)
  }
  functionSource = `${functionSource.slice(0, arrayEnd)}\n${block}${functionSource.slice(arrayEnd)}`
}
fs.writeFileSync(functionPath, functionSource)

// --- route list -----------------------------------------------------------
const routesPath = path.join(root, 'functions', '_routes.json')
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'))
for (const gonePath of gonePaths) {
  for (const variant of [gonePath, `${gonePath}/`]) {
    if (!routes.include.includes(variant)) routes.include.push(variant)
  }
}
fs.writeFileSync(routesPath, `${JSON.stringify(routes, null, 2)}\n`)

// --- redirect map ---------------------------------------------------------
const mapPath = path.join(root, 'reports', 'url-redirect-map.json')
const redirectMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'))
for (const entry of RETIRED) {
  const record = {
    url: entry.url,
    kind: entry.kind,
    old_title: entry.old_title,
    old_summary: entry.old_summary,
    found_in_history: true,
    old_data_status: 'Hand-written quarantined feature page',
    recommendation: entry.recommendation,
    target: entry.target,
    target_title: entry.target_title,
    confidence: entry.confidence,
    rationale: entry.rationale,
  }
  const existingIndex = redirectMap.urls.findIndex((item) => item.url === entry.url)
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

console.log(`Retired ${RETIRED.length} feature page(s) with a 410.`)
