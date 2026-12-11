#!/usr/bin/env node
/**
 * Retirement packet: six duplicate guides.
 *
 * Each page below answered a question that an indexable guide on this site
 * already answers, and each was a near-verbatim copy of a pokopiawiki.com
 * article (94-96% measured overlap) whose origin site answers with a bot
 * check. They are retired with a 301 to the page that already carries the
 * answer, and every decision is recorded in reports/url-redirect-map.json.
 *
 * No new content is written here and no source is cited: the targets are
 * already published and indexable.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const RETIRED = [
  {
    slug: 'how-to-get-concrete',
    target: '/guides/how-to-make-concrete/',
    target_title: 'How to Make Concrete in Pokemon Pokopia',
    old_title: 'Pokemon Pokopia Concrete Farming Guide',
    old_summary:
      'How Concrete is produced: the Pokemon with the right specialty, the machine you have to build first, and the raw material you have to harvest.',
    rationale:
      'The retired page was a near-verbatim copy of a pokopiawiki.com article, and that origin site answers with a bot check, so its steps could not be verified where they came from. The target was written from the community concrete recipe pages, is indexable, and answers the same question: how to build the Concrete Mixer, where the Limestone comes from and which Pokemon processes it.',
  },
  {
    slug: 'how-to-unlock-dive-ability',
    target: '/guides/dive-unlock-requirements-guide/',
    target_title: 'How to Unlock Dive in Pokemon Pokopia',
    old_title: 'Pokemon Pokopia Dive Ability Unlock Guide',
    old_summary:
      'How the Dive ability is unlocked in version 2.0.0, what it opens up in Bleak Beach, and which requests and moves the unlock depends on.',
    rationale:
      'The retired page was a near-verbatim copy of a pokopiawiki.com article that could not be read at its origin, and its unlock conditions could not be checked. The target is indexable, is confirmed against the Nintendo Support update history, and answers the same question: the three requirements behind the Dive unlock.',
  },
  {
    slug: 'rocky-ridges-guide',
    target: '/guides/rocky-ridges-town-walkthrough/',
    target_title: 'Pokemon Pokopia Rocky Ridges Town Walkthrough',
    old_title: 'Rocky Ridges Guide: Time To Party Walkthrough',
    old_summary:
      'A walkthrough of Rocky Ridges: the broken Pokemon Center, the Strength stones, the party request and the cooking progression in the region.',
    rationale:
      'The retired page was a near-verbatim copy of a pokopiawiki.com article that could not be read at its origin. The target is indexable, was written from the community Rocky Ridges walkthrough, and answers the same question: how the town is fixed up, which Pokemon appear there and what the region is used for.',
  },
  {
    slug: 'version-2-0-0-patch-notes',
    target: '/guides/update-history/',
    target_title: 'Pokemon Pokopia Update History: Every Version Nintendo Has Confirmed',
    old_title: 'Pokemon Pokopia Version 2.0.0 Patch Notes: Every Change Explained',
    old_summary:
      'Every change in version 2.0.0 of Pokemon Pokopia, the update that shipped with the Bubbly Basin DLC on August 4, 2026.',
    rationale:
      'The retired page was a near-verbatim copy of a pokopiawiki.com article, and a patch note list for one version is exactly what the target already carries from the Nintendo Support update history. The target is indexable, is confirmed against Nintendo, and lists the version 2.0.0 entries with the same date and the same wording.',
  },
  {
    slug: 'how-to-unlock-bubbly-basin',
    target: '/guides/bubbly-basin-expansion-access-guide/',
    target_title: 'Bubbly Basin Expansion Pass Access Guide for Pokemon Pokopia',
    old_title: 'Pokemon Pokopia Bubbly Basin Unlock Guide',
    old_summary:
      'The requirements for reaching Bubbly Basin: the Withered Wasteland and Bleak Beach progress, the environment level request and the movement abilities needed for the underwater gate.',
    rationale:
      'The retired page carried no source at all and repeated a question the target already answers with official evidence. The target is indexable, is confirmed against Nintendo, and states the two published gate conditions - completing the "Raise the environment level!" request in Bleak Beach and learning the Dive move - together with the one-day difference between the Support and store Part 1 dates.',
  },
  {
    slug: 'expansion-pass-price',
    target: '/guides/dlc-wave-1-bubbly-basin-release-date/',
    target_title: 'Pokemon Pokopia Expansion Pass Release Dates: All Three Parts',
    old_title: 'Pokemon Pokopia Expansion Pass Price and Content',
    old_summary:
      'What the Expansion Pass costs, what each of its three waves contains, and whether the bundle with the base game is worth buying.',
    rationale:
      'The target is indexable, is confirmed against the Nintendo Store listing and Nintendo Support, and already publishes the price of the Expansion Pass at $34.99 with the wording that one purchase unlocks every part as it is released. The retired copy also quoted a $104.99 bundle with the base game; the Nintendo Store listing does not show such a package, so that figure is dropped with the page rather than carried forward.',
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
    // Drop the comment block this script writes, so a re-run does not leave
    // an older wording of it behind.
    if (/^# These (four|six) pages answered a question that a published guide already$/.test(trimmed)) {
      return false
    }
    if (trimmed === '# answers, and each was a near-verbatim copy of an unverified article.') return false
    if (trimmed.startsWith('#')) return true
    return !RETIRED.some((entry) => trimmed.split(/\s+/)[0] === `/guides/${entry.slug}/`)
  })
const redirectBlock = [
  '',
  '# These six pages answered a question that a published guide already',
  '# answers, and each was a near-verbatim copy of an unverified article.',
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
