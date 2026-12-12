#!/usr/bin/env node
/**
 * Refreshes the public JSON export from the source-of-truth data files.
 *
 * public/data/*.json is the site's public data surface. It was a copy of an
 * old D1 export, so it still carried the retired editorial datasets: 56
 * Pokémon that are not in the game with invented spawn windows, weather
 * windows, rarity tiers and drop tables, 20 habitats that are not in the
 * game with invented route notes, and 15 recipes that do not exist with
 * invented buffs.
 *
 * The data files in src/data are the source of truth, so the export is
 * rewritten from them on every build. search-index.json is not touched here:
 * it is written by scripts/generate-search-index.js, which keeps both copies
 * in step.
 *
 * Usage: node scripts/refresh-public-data-export.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const EXPORTED_FILES = [
  'guides.json',
  'habitats.json',
  'news.json',
  'official.json',
  'pokemon.json',
  'recipes.json',
]

const sourceDir = path.join(root, 'src', 'data')
const publicDir = path.join(root, 'public', 'data')

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true })
}

const updated = []
for (const file of EXPORTED_FILES) {
  const sourcePath = path.join(sourceDir, file)
  if (!fs.existsSync(sourcePath)) {
    console.error(`Missing source data file: src/data/${file}`)
    process.exit(1)
  }
  const contents = fs.readFileSync(sourcePath, 'utf8')
  const publicPath = path.join(publicDir, file)
  if (fs.existsSync(publicPath) && fs.readFileSync(publicPath, 'utf8') === contents) continue
  fs.writeFileSync(publicPath, contents)
  updated.push(file)
}

console.log(
  updated.length > 0
    ? `Refreshed the public data export: ${updated.join(', ')}.`
    : 'Public data export is already in step with src/data.',
)
