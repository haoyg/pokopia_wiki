#!/usr/bin/env node
/**
 * Retirement packet: the fabricated database records behind /wiki/*.
 *
 * The wiki layer was built on three datasets that describe things that are
 * not in Pokémon Pokopia:
 *
 *   - src/data/pokemon.json held 56 Pokémon that do not exist in the game
 *     (Pikafire, Bulbin, Charmuddy, Aquap, Zaprat, Leafon, Flamexor, Tidlet,
 *     Shados, Mechabit, Rockler, Crystion, ... and their invented types,
 *     habitats, foods, spawn windows and drop tables).
 *   - src/data/habitats.json held 20 locations that do not exist in the game
 *     (Volcanic Cave, Forest Valley, Crystal Lake, Windmill Plains, Frost
 *     Peak, Shadow Marsh, Gemstone Canyon, Sky Isles, Muddy River, Ancient
 *     Ruins, Sunny Beach, Thunder Arena, Dark Cavern, Crystal Cave, Meadow
 *     Garden, Industrial Zone, Nightmare Forest, Dragon's Den, Fairy Glen,
 *     Training Grounds). The 49 records after them carry real habitat names
 *     and stay.
 *   - src/data/recipes.json held 15 recipes that do not exist in the game
 *     (Honey Cake, Fire Boost, Speed Potion, Guardian Stew, Lucky Charm,
 *     Water Shield, Thunder Strike, Ice Armor, Grass Heal, Ghost Veil,
 *     Dragon's Fury, Steel Shell, Flying High, Muddy Swirl, Mega Restore),
 *     each with an invented buff, duration and rarity. Pokopia has no buff
 *     recipes.
 *
 * The link files that joined those records to the tools
 * (habitat-links.json, pokemon-links.json, recipe-links.json) are made of the
 * same invented records and are emptied with them.
 *
 * The records were checked against the 300-record source-checked Pokédex in
 * src/data/pokedex-verified.json (228 habitat names), the community legendary
 * roster and the community all-Pokémon reference. None of the invented names
 * appears in any of them, and the real game has no such habitats or recipes.
 *
 * URL handling:
 *   - the detail pages are retired with a 410, because their subject does not
 *     exist and no live page replaces them;
 *   - the index pages are redirected with a 301 to the verified pages that
 *     answer the same question (/pokedex/ for the Pokémon list,
 *     /guides/how-to-craft-all-recipes/ for the recipe list,
 *     /guides/how-to-get-all-pokemon/ for the collection checklist).
 *
 * Usage: node scripts/retire-fabricated-database-records.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

const POKEMON_EVIDENCE =
  'the 300-record source-checked Pokédex in src/data/pokedex-verified.json, the community legendary roster ' +
  '(Kyogre #289, Raikou #290, Entei #291, Suicune #292, Volcanion #293, Articuno #294, Zapdos #295, ' +
  'Moltres #296, Lugia #297, Ho-Oh #298, Mewtwo #299, Mew #300, plus Cresselia, Phione and Manaphy) or the ' +
  'community all-Pokémon reference'
const HABITAT_EVIDENCE =
  'the 228 habitat names in the source-checked Pokédex or the community all-Pokémon reference, which list ' +
  'furniture and nature habitats (Tall Grass variants, hot-spring and fishing spots) and the real areas ' +
  'Palette Town, Withered Wasteland, Rocky Ridges, Bleak Beach and Sparkling Skylands'

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), 'utf8').replace(/^﻿/, ''))
}

function writeJson(relativePath, value) {
  fs.writeFileSync(path.join(root, relativePath), `${JSON.stringify(value, null, 2)}\n`)
}

const pokemon = readJson('src/data/pokemon.json')
const habitats = readJson('src/data/habitats.json')
const recipes = readJson('src/data/recipes.json')

// The 20 records that name locations which are not in the game. Everything
// after them carries a real habitat name and stays.
const INVENTED_HABITATS = [
  'hab001', 'hab002', 'hab003', 'hab004', 'hab005', 'hab006', 'hab007', 'hab008', 'hab009', 'hab010',
  'hab011', 'hab012', 'hab013', 'hab014', 'hab015', 'hab016', 'hab017', 'hab018', 'hab019', 'hab020',
]

function fail(problems) {
  if (problems.length === 0) return
  console.error('Retirement aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const problems = []

// Every Pokémon record in this file is invented, so the whole file goes.
for (const record of pokemon) {
  if (!record.id.startsWith('pkm')) {
    problems.push(`${record.id} is not a pkm record and was not expected in src/data/pokemon.json`)
  }
}

const keptHabitats = habitats.filter((record) => !INVENTED_HABITATS.includes(record.id))
if (keptHabitats.length !== habitats.length - INVENTED_HABITATS.length) {
  problems.push('the invented habitat list does not match src/data/habitats.json')
}

fail(problems)

// --- data files ----------------------------------------------------------
writeJson('src/data/pokemon.json', [])
writeJson('src/data/habitats.json', keptHabitats)
writeJson('src/data/recipes.json', [])
writeJson('src/data/habitat-links.json', [])
writeJson('src/data/pokemon-links.json', [])
writeJson('src/data/recipe-links.json', [])

// --- redirect and 410 records --------------------------------------------
const records = []

for (const record of pokemon) {
  records.push({
    url: `/wiki/pokemon/${record.id}/`,
    kind: 'pokemon',
    old_title: `${record.name} - ${record.type} Pokemon in Pokopia`,
    old_summary: `${record.rarity} ${record.type} Pokemon found in ${record.habitat}. Habitat: ${record.habitat}.`,
    recommendation: 'gone',
    target: null,
    target_title: null,
    confidence: 'high',
    rationale:
      `The record describes ${record.name}, which does not exist in Pokémon Pokopia: the name appears nowhere in ` +
      `${POKEMON_EVIDENCE}. Its habitat, food, spawn window, weather and drop table were invented with it, and ` +
      'the page carried no source. No live page covers a Pokémon that is not in the game, so the URL is retired ' +
      'with a 410.',
  })
}

for (const record of habitats) {
  if (!INVENTED_HABITATS.includes(record.id)) continue
  records.push({
    url: `/wiki/habitat/${record.id}/`,
    kind: 'habitat',
    old_title: `${record.name} Habitat in Pokopia`,
    old_summary: `${record.name} is a ${record.difficulty}-difficulty habitat that unlocks at ${record.unlock_condition}.`,
    recommendation: 'gone',
    target: null,
    target_title: null,
    confidence: 'high',
    rationale:
      `The record describes ${record.name}, a location that does not exist in Pokémon Pokopia: the name appears ` +
      `nowhere in ${HABITAT_EVIDENCE}. Its unlock condition, weather, difficulty and spawn list were invented with ` +
      'it. No live page covers a location that is not in the game, so the URL is retired with a 410.',
  })
}

for (const record of recipes) {
  records.push({
    url: `/wiki/recipe/${record.id}/`,
    kind: 'recipe',
    old_title: `${record.name} Recipe in Pokopia`,
    old_summary: `${record.name}: ${record.buff} for ${record.effect_duration}. Best used for ${record.best_use}.`,
    recommendation: 'gone',
    target: null,
    target_title: null,
    confidence: 'high',
    rationale:
      `The record describes ${record.name}, a recipe that does not exist in Pokémon Pokopia, and it states a buff ` +
      `(${record.buff}), a duration and a rarity that no source supports; Pokémon Pokopia has no buff recipes. The ` +
      'page carried no source and its image credit identified a media source only. No live page covers a recipe ' +
      'that is not in the game, so the URL is retired with a 410.',
  })
}

// Index pages that answered a question the verified pages answer.
records.push(
  {
    url: '/wiki/pokemon/',
    kind: 'pokemon-index',
    old_title: 'Pokopia Pokemon Database',
    old_summary: 'Pokopia Pokemon records are being rebuilt from cited official and community evidence.',
    recommendation: 'redirect',
    target: '/pokedex/',
    target_title: 'Pokopia Pokédex — Verified Pokémon, Habitats & Specialties',
    confidence: 'high',
    rationale:
      'The index existed to list the 56 invented Pokémon records. The source-checked Pokédex lists all 300 ' +
      'base-game Pokémon with types, specialties, habitats and unlock methods, so the index is sent there.',
  },
  {
    url: '/wiki/collection/',
    kind: 'pokemon-index',
    old_title: 'Pokopia Collection List',
    old_summary: 'Complete 56-Pokemon checklist for Pokopia with rarity tiers, type categories, and how-to-get conditions.',
    recommendation: 'redirect',
    target: '/guides/how-to-get-all-pokemon/',
    target_title: 'How to Find and Befriend Every Pokemon in Pokemon Pokopia',
    confidence: 'high',
    rationale:
      'The checklist counted the 56 invented Pokémon and their invented habitats and rarity tiers. The live ' +
      'guide answers the same question - how to befriend every Pokémon in the game - from the community ' +
      'collection reference, with rarity, time-of-day and weather filters.',
  },
  {
    url: '/wiki/recipe/',
    kind: 'recipe-index',
    old_title: 'Recipe Cookbook and Buff Notes',
    old_summary: 'Browse Pokopia recipes with ingredients, buff effects, durations, rarity, and timing notes.',
    recommendation: 'redirect',
    target: '/guides/how-to-craft-all-recipes/',
    target_title: 'How to Craft Every Item in Pokemon Pokopia',
    confidence: 'high',
    rationale:
      'The index listed 15 recipes that do not exist in the game, with invented buffs and durations. The live ' +
      'guide covers the real crafting system and the community recipe reference behind it.',
  },
  {
    url: '/wiki/pokemon/compatibility/',
    kind: 'pokemon-index',
    old_title: 'Pokemon Compatibility Checker',
    old_summary: 'Compare Pokemon by type, specialty and habitat to plan a working combination.',
    recommendation: 'gone',
    target: null,
    target_title: null,
    confidence: 'high',
    rationale:
      'The checker compared the 56 invented Pokémon by type and specialty to recommend team combinations. ' +
      'Pokémon Pokopia has no combat and no compatibility rules, and the records it compared do not exist, so ' +
      'the URL is retired with a 410.',
  },
)

// --- public/_redirects ----------------------------------------------------
const redirectsPath = path.join(root, 'public', '_redirects')
const redirects = fs.readFileSync(redirectsPath, 'utf8')
const redirectRecords = records.filter((record) => record.recommendation === 'redirect')
const keptLines = redirects
  .split('\n')
  .filter((line) => {
    const trimmed = line.trim()
    if (!trimmed) return true
    if (trimmed.startsWith('#')) return true
    return !records.some((record) => trimmed.split(/\s+/)[0] === record.url)
  })
const redirectBlock = [
  '',
  '# Wiki indexes that answered a question the verified pages answer.',
  '# The records behind them described Pokémon, habitats and recipes that are',
  '# not in the game.',
  ...redirectRecords.map((record) => `${record.url} ${record.target} 301`),
]
fs.writeFileSync(
  redirectsPath,
  `${keptLines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')}${redirectBlock.join('\n')}\n`,
)

// --- 410 responses --------------------------------------------------------
const gonePaths = records
  .filter((record) => record.recommendation === 'gone')
  .map((record) => record.url.replace(/\/$/, ''))

const functionPath = path.join(root, 'functions', '[[path]].js')
let functionSource = fs.readFileSync(functionPath, 'utf8')
const marker = '  // Retired database records for Pokémon, habitats and recipes that are not in the game.'
if (!functionSource.includes(marker)) {
  const block = [
    marker,
    ...gonePaths.map((gonePath) => `  '${gonePath}',`),
    '',
  ].join('\n')
  functionSource = functionSource.replace(
    "  '/news/thunder-arena-opening',\n])",
    `  '/news/thunder-arena-opening',\n${block}])`,
  )
  fs.writeFileSync(functionPath, functionSource)
}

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
for (const record of records) {
  const mapRecord = {
    url: record.url,
    kind: record.kind,
    old_title: record.old_title,
    old_summary: record.old_summary,
    found_in_history: true,
    old_data_status: 'Unverified editorial planning record',
    recommendation: record.recommendation,
    target: record.target,
    target_title: record.target_title,
    confidence: record.confidence,
    rationale: record.rationale,
  }
  const existingIndex = redirectMap.urls.findIndex((item) => item.url === record.url)
  if (existingIndex >= 0) redirectMap.urls[existingIndex] = mapRecord
  else redirectMap.urls.push(mapRecord)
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

console.log(
  `Retired ${pokemon.length} invented Pokémon, ${INVENTED_HABITATS.length} invented habitats and ${recipes.length} invented recipes; kept ${keptHabitats.length} real habitat records.`,
)
console.log(`${redirectRecords.length} index pages redirected, ${gonePaths.length} URLs retired with a 410.`)
