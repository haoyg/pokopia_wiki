#!/usr/bin/env node
/**
 * Retirement packet: two more copies of the Hoppip event question.
 *
 * `hoppip-event` published event dates - Tuesday, March 10 at 5:00 AM to
 * Wednesday, March 25 at 4:59 AM - and a Cotton Spore collection mechanic.
 * `jumpluff-habitat` published a "premium" Dandelion Lunchtime layout with a
 * spawn-rate claim. Neither set of claims could be traced to a source that
 * could be read, and the community workaround guide gives no dates and no
 * rates for this event.
 *
 * The question both answered - how to get Hoppip, Skiploom and Jumpluff - is
 * answered by the rewritten `how-to-get-hoppip-skiploom-and-jumpluff` guide,
 * which publishes the three habitat lists that can be read and says plainly
 * that no dates or rates are published.
 *
 * The retired URLs are sent to that guide with a 301, and every decision is
 * recorded in reports/url-redirect-map.json.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const RETIRED = [
  {
    slug: 'hoppip-event',
    target: '/guides/how-to-get-hoppip-skiploom-and-jumpluff/',
    target_title: 'How to Get Hoppip, Skiploom and Jumpluff in Pokemon Pokopia',
    old_title: 'More Spores for Hoppip Event Guide: Habitats & Mechanics',
    old_summary:
      'Event schedule for the first limited-time event in Pokemon Pokopia, with a Cotton Spore collection mechanic and the habitat recipes for Hoppip, Skiploom and Jumpluff.',
    rationale:
      'The retired page was a near-verbatim copy of an article that could not be read at its origin, so its event dates - Tuesday, March 10 at 5:00 AM to Wednesday, March 25 at 4:59 AM - and its Cotton Spore collection mechanic could not be verified, and no source that could be read gives dates for this event. The target is indexable, was rewritten from the community limited-time event workaround, and publishes the three habitat lists that could be read - Yellow Carpet, Field-Trip Friends and Dandelion Lunchtime - along with the printing workflow that rebuilds them, and states that no dates and no spawn rates are published.',
  },
  {
    slug: 'jumpluff-habitat',
    target: '/guides/how-to-get-hoppip-skiploom-and-jumpluff/',
    target_title: 'How to Get Hoppip, Skiploom and Jumpluff in Pokemon Pokopia',
    old_title: 'Dandelion Lunchtime: Jumpluff Habitat & Recruitment Guide',
    old_summary:
      'The Dandelion Lunchtime habitat recipe for attracting Jumpluff, with a claimed spawn-rate increase from filling all four slots of a 2x2 grid.',
    rationale:
      'The retired page was a near-verbatim copy of an article that could not be read at its origin, so its premium-layout framing and its claim that filling all four slots of a 2x2 grid significantly increases the spawn rate could not be verified. The target is indexable and publishes the Dandelion Lunchtime furniture list - Dandy Flowers, a Flower Cushion, a Flowery Table Setting and a Lunch Box - as one of three documented habitats, with no rate claim attached to it.',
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
