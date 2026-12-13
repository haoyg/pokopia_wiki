#!/usr/bin/env node
/**
 * Reads the Pokopia Pokédex list that the site already cites and stores the
 * Pokédex numbers in scraped_data/pokopiaguide_pokedex.json.
 *
 * The community Pokédex page on Pokopia Guide carries the whole Pokopia
 * Pokédex: for every Pokémon, its name, its type and the list it belongs to.
 * Two numbers come out of the page:
 *
 *   - `id` is the site's own database id. It runs past 300 for the DLC
 *     Pokémon and past 10000 for the event Pokémon, so it is not a Pokédex
 *     number and is not published.
 *   - `dlcDexNumber` is the number the DLC list prints, and it runs from one
 *     in each list, so it is only meaningful next to the list it belongs to.
 *
 * The reading is used as a second source for the DLC numbering: the
 * community Pokédex on Serebii prints the same number for the same Pokémon,
 * and `scripts/expand-pokedex-roster.js` reports any Pokémon where the two
 * disagree.
 *
 * Usage: node scripts/fetch-pokopiaguide-pokedex.js
 */

const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')

const root = path.join(__dirname, '..')
const CACHE_DIR = path.join(os.tmpdir(), 'pokopia-pokopiaguide-cache')
const SOURCE_URL = 'https://pokopiaguide.com/pokedex'
const OUT_PATH = path.join(root, 'scraped_data', 'pokopiaguide_pokedex.json')
const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'

async function fetchPage() {
  const cachePath = path.join(CACHE_DIR, 'pokedex.html')
  if (fs.existsSync(cachePath)) {
    return { html: fs.readFileSync(cachePath, 'utf8'), fromCache: true }
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(SOURCE_URL, { headers: { 'User-Agent': USER_AGENT } })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const html = await response.text()
      fs.writeFileSync(cachePath, html)
      return { html, fromCache: false }
    } catch (error) {
      if (attempt === 3) throw error
      await new Promise((resolve) => setTimeout(resolve, 1500 * attempt))
    }
  }
  return null
}

async function main() {
  fs.mkdirSync(CACHE_DIR, { recursive: true })
  const fetched = await fetchPage()
  if (!fetched) {
    console.error('The Pokopia Guide Pokédex page could not be read.')
    process.exit(1)
  }

  // The page carries its data as an escaped JSON payload. Only the number,
  // the slug and the name are read here: the fields the site's own records
  // need are read from the per-Pokémon pages.
  const html = fetched.html.replace(/\\"/g, '"')
  const entries = new Map()
  for (const match of html.matchAll(
    /"id":(\d+),"slug":"([^"]+)","name":"([^"]+)","types":\[([^\]]*)\]/g,
  )) {
    const id = Number(match[1])
    const slug = match[2]
    const name = match[3]
    if (!entries.has(slug)) {
      entries.set(slug, {
        id,
        slug,
        name,
        types: match[4]
          .split(',')
          .map((value) => value.trim().replace(/^"|"$/g, ''))
          .filter(Boolean)
          .map((value) => value.charAt(0).toUpperCase() + value.slice(1)),
      })
    }
  }

  // The list a Pokémon belongs to and the number that list prints. Both sit
  // inside the "pokopia" block of the entry, and the block ends where the
  // next entry starts, so each entry is read on its own.
  const slugPositions = [...html.matchAll(/"slug":"([^"]+)"/g)]
  for (let index = 0; index < slugPositions.length; index += 1) {
    const slug = slugPositions[index][1]
    const start = slugPositions[index].index
    const end =
      index + 1 < slugPositions.length ? slugPositions[index + 1].index : html.length
    const block = html.slice(start, end)
    const expansion = block.match(/"expansion":"([a-z-]+)"/)
    const dlcNumber = block.match(/"dlcDexNumber":(\d+)/)
    const entry = entries.get(slug)
    if (!entry) continue
    if (expansion) entry.expansion = expansion[1]
    if (dlcNumber) entry.dlc_dex_number = Number(dlcNumber[1])
  }

  const readOn = fetched.fromCache
    ? fs.statSync(path.join(CACHE_DIR, 'pokedex.html')).mtime.toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10)

  const output = {
    source: 'pokopiaguide',
    url: SOURCE_URL,
    read_on: readOn,
    count: entries.size,
    pokemon: [...entries.values()].sort((a, b) => a.id - b.id),
  }
  fs.writeFileSync(OUT_PATH, `${JSON.stringify(output, null, 2)}\n`)
  console.log(
    `Read ${entries.size} Pokédex numbers from the Pokopia Guide Pokédex into scraped_data/pokopiaguide_pokedex.json.`,
  )
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
