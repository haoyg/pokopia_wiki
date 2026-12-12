#!/usr/bin/env node
/**
 * Retirement packet: the hand-written hub pages under /guides/.
 *
 * Seven static routes were written against the same invented world as the
 * editorial-planning backlog: a "Balanced Team of 4" role system (Tank,
 * Attacker, Assassin, Support, Defender), a "Builder Mode", starter picks
 * from Bulbin, Aquap and Pikafire, and routes through Forest Valley, Crystal
 * Lake, Volcanic Cave, Shadow Marsh and Training Grounds. Pokopia has no
 * experience levels, no combat roles and none of those places, so the pages
 * could not be corrected as written.
 *
 * The topics are real questions, so each URL is sent to the live page that
 * answers it: the collection guide, the rare-variant guide, the crafting
 * guide, the daily-activities guide, the first-house guide and the
 * source-checked Pokédex.
 *
 * Usage: node scripts/retire-fabricated-hub-pages.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const RETIRED = [
  {
    slug: 'beginner-route',
    old_title: 'Pokopia Beginner Route - Starter, Habitat, Recipe, and Tool Path',
    old_summary:
      'A four-step opening route for new players: pick a forgiving starter, use easy habitats, save recipes, and push harder areas later.',
    target: '/guides/how-to-get-all-pokemon/',
    target_title: 'How to Find and Befriend Every Pokemon in Pokemon Pokopia',
    rationale:
      'The page built its first step on Bulbin, Aquap and Pikafire as starter picks and its second and fourth ' +
      'steps on Forest Valley, Crystal Lake, Volcanic Cave and Training Grounds, none of which are in ' +
      'Pokémon Pokopia. The live collection guide answers the same reader question - what to do first and how ' +
      'to befriend Pokémon - from the community collection reference, with rarity, time-of-day and weather ' +
      'filters instead of invented routes.',
  },
  {
    slug: 'rare-farming-route',
    old_title: 'Pokopia Rare Farming Route - Lucky Charm, Habitats, and Rare Pokemon',
    old_summary:
      'A repeatable rare-farming loop built on Lucky Charm, Shadow Marsh, Frost Peak and Volcanic Cave.',
    target: '/guides/shiny-hunting/',
    target_title: 'Shiny Hunting in Pokemon Pokopia: Shinies or Unique Variants?',
    rationale:
      'The page described a rare-farming loop over Shadowclaw, Shados and Snorizard, none of which are in the ' +
      'game, routed through Shadow Marsh, Frost Peak and Volcanic Cave, which are not in the game either, and ' +
      'spent a Lucky Charm recipe that does not exist. The live guide answers the rare-hunting question ' +
      'honestly: Pokopia has no shiny system, and the unique-variant Pokémon that do exist are documented.',
  },
  {
    slug: 'recipe-planning-route',
    old_title: 'Pokopia Recipe Planning Route - Buff Timing, Habitats, and Tools',
    old_summary:
      'A recipe-planning route built on buff recipes: Honey Cake, Fire Boost, Speed Potion and Lucky Charm.',
    target: '/guides/how-to-craft-all-recipes/',
    target_title: 'How to Craft Every Item in Pokemon Pokopia',
    rationale:
      'The page planned runs around Honey Cake, Fire Boost, Speed Potion, Steel Shell, Lucky Charm, Ghost Veil ' +
      'and Mega Restore, none of which are recipes in the game, and it routed them through Forest Valley, ' +
      'Crystal Lake and Shadow Marsh, which are not in the game. The live guide covers the real crafting system ' +
      'and the community recipe reference behind it.',
  },
  {
    slug: 'tips-and-tricks',
    old_title: 'Pokopia Tips and Tricks – Complete Guide for New and Intermediate Players',
    old_summary:
      'Ten tips covering weather matching, team building of four, drop tables, favourite food and legendary hunting.',
    target: '/guides/daily-activities-guide/',
    target_title: 'Daily Activities Guide',
    rationale:
      'The page advised building a balanced team of four with damage, defence and support roles, planning ' +
      'multi-habitat routes for drop-table doubling and treating legendaries as last-tier farming targets. ' +
      'Pokopia has no team roles and no such drop tables, and it referred to the invented Training Grounds and ' +
      'Forest Valley habitats. The live daily-activities guide covers the real day-to-day loop.',
  },
  {
    slug: 'best-pokemon',
    old_title: 'Best Starter Pokemon in Pokopia (2026 Ranking) – All Picks Ranked',
    old_summary:
      'A ranked list of the best Pokémon for every role and build, led by the invented starters.',
    target: '/pokedex/',
    target_title: 'Pokopia Pokédex — Verified Pokémon, Habitats & Specialties',
    rationale:
      'The ranking led with Bulbin, Aquap and Pikafire, none of which are in the game, and scored the rest by ' +
      'combat roles the game does not have. The source-checked Pokédex lists all 300 base-game Pokémon with ' +
      'their types, specialties and habitats, which is the honest version of a "best Pokémon" page.',
  },
  {
    slug: 'builder-pokemon-list',
    old_title: 'Pokopia Builder Pokemon List – Complete Builder Mode Roster',
    old_summary:
      'A roster of builder-mode Pokémon ranked by Support, Defender, Tank and Speedster roles.',
    target: '/pokedex/',
    target_title: 'Pokopia Pokédex — Verified Pokémon, Habitats & Specialties',
    rationale:
      'The roster ranked the 56 invented Pokémon by a Builder Mode and by Support, Defender, Tank and Speedster ' +
      'roles. Neither the mode nor the roles exist in Pokopia. The source-checked Pokédex lists the Pokémon that ' +
      'are in the game, with their real specialties and habitats.',
  },
  {
    slug: 'pokopia-overwhelmed',
    old_title: 'How to Not Get Overwhelmed in Pokopia – New Player Guide',
    old_summary:
      'A new-player guide that layers collection, habitats, crafting, weather and role balancing, and asks readers to hold a core team of four.',
    target: '/guides/how-to-build-first-house/',
    target_title: 'How to Build Your First House in Pokemon Pokopia',
    rationale:
      'The guide asked readers to hold a core team of four covering damage, defence and support roles, which ' +
      'Pokopia has no equivalent of, and it linked to the retired starter and best-Pokémon pages. The live ' +
      'first-house guide is the real first step for a new player, and the live collection guide covers the ' +
      'collection side.',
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
  if (entry.target.startsWith('/guides/')) {
    const targetSlug = entry.target.replace(/^\/guides\//, '').replace(/\/$/, '')
    const target = guides.find((item) => item.slug === targetSlug)
    if (!target) {
      problems.push(`${entry.slug} points at ${entry.target}, which is not in src/data/guides.json`)
    } else if (!isIndexableGuide(target)) {
      problems.push(`${entry.slug} points at ${entry.target}, which is not indexable`)
    }
  } else {
    const pageFile = path.join(root, 'src', 'app', entry.target.replace(/^\//, ''), 'page.tsx')
    if (!fs.existsSync(pageFile)) {
      problems.push(`${entry.slug} points at ${entry.target}, which has no page in src/app`)
    } else if (fs.readFileSync(pageFile, 'utf8').includes('noIndexMetadata')) {
      problems.push(`${entry.slug} points at ${entry.target}, which is noindex`)
    }
  }
}

fail(problems)

// --- redirects ------------------------------------------------------------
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
  '# Hand-written guide hub pages that were built on the same invented world as',
  '# the editorial-planning backlog: combat roles, levels and places that are not',
  '# in the game. Each topic is answered by a live guide.',
  ...RETIRED.map((entry) => `/guides/${entry.slug}/ ${entry.target} 301`),
]
fs.writeFileSync(
  redirectsPath,
  `${keptLines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')}${redirectBlock.join('\n')}\n`,
)

// --- redirect map ---------------------------------------------------------
const mapPath = path.join(root, 'reports', 'url-redirect-map.json')
const redirectMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'))
for (const entry of RETIRED) {
  const url = `/guides/${entry.slug}/`
  const record = {
    url,
    kind: 'guide',
    old_title: entry.old_title,
    old_summary: entry.old_summary,
    found_in_history: true,
    old_data_status: 'Hand-written quarantined hub page',
    recommendation: 'redirect',
    target: entry.target,
    target_title: entry.target_title,
    confidence: 'high',
    rationale: entry.rationale,
  }
  const existingIndex = redirectMap.urls.findIndex((item) => item.url === url)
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
