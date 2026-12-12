#!/usr/bin/env node
/**
 * Reads the per-Pokémon pages of the community Pokédex the site already
 * cites, and stores the parsed fields in scraped_data/pokemon_serebii.json.
 *
 * Why this exists: src/data/pokedex-verified.json carries a Pokémon's name,
 * types, specialty and habitats, and nothing else. Only fifteen records have
 * an acquisition note or a variant list, so only fifteen detail pages can be
 * published. The community Pokédex has a page per Pokémon, and each page
 * states the Pokémon's types, classification, height, weight, specialty,
 * ideal habitat, favourite gifts, whether it can go underwater, the habitats
 * it appears in, the map locations it appears in, and its rarity.
 *
 * Every field written here is read from the cited page and nothing is
 * inferred. The output is a reading record, not a verification: it is
 * evidence for a community-confirmed page, and the pages that use it say
 * which source they were read from and on what date.
 *
 * The raw HTML is not kept. The parsed fields are the reading, and they are
 * kept next to the other scraped readings in scraped_data/.
 *
 * Usage: node scripts/scrape-serebii-pokedex.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const pokedex = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-verified.json'), 'utf8'),
)

const OUT_PATH = path.join(root, 'scraped_data', 'pokemon_serebii.json')
const CACHE_DIR = path.join(require('node:os').tmpdir(), 'pokopia-serebii-cache')
const BASE = 'https://www.serebii.net/pokemonpokopia/pokedex'
const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
const DELAY_MS = 900

function decodeEntities(value) {
  return value
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&eacute;/g, 'é')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

function clean(value) {
  return decodeEntities(value.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

function textAfter(html, marker) {
  const index = html.indexOf(marker)
  if (index < 0) return null
  const slice = html.slice(index + marker.length, index + marker.length + 400)
  return clean(slice.replace(/<br\s*\/?>/gi, '|'))
}

function splitCells(row) {
  // Some cells hold a nested table (the specialty cell does), so the cell
  // boundaries are found by walking the row and tracking table depth rather
  // than by matching up to the next closing tag.
  const cells = []
  let index = 0
  let depth = 0
  let cellStart = -1
  const tagPattern = /<(\/?)(table|td)\b[^>]*>/gi
  let match = tagPattern.exec(row)
  while (match) {
    const isClosing = match[1] === '/'
    const tag = match[2].toLowerCase()
    if (tag === 'table') {
      depth += isClosing ? -1 : 1
    } else if (tag === 'td') {
      if (depth === 0) {
        if (isClosing) {
          if (cellStart >= 0) {
            cells.push(row.slice(cellStart, match.index))
            cellStart = -1
          }
        } else if (cellStart < 0) {
          cellStart = match.index + match[0].length
        }
      }
    }
    match = tagPattern.exec(row)
  }
  return cells
}

function rowEndIndex(html, rowStart) {
  // The values row can hold a nested table with its own row, so the end of
  // the row is found by counting row tags.
  let depth = 0
  const tagPattern = /<(\/?)tr\b[^>]*>/gi
  tagPattern.lastIndex = rowStart
  let match = tagPattern.exec(html)
  while (match) {
    depth += match[1] === '/' ? -1 : 1
    if (depth === 0) return tagPattern.lastIndex
    match = tagPattern.exec(html)
  }
  return -1
}

function cellsOfRowAfter(html, marker) {
  // The tables on these pages are plain: a header row with the field names,
  // then a row with the values. This returns the cell contents of the first
  // row that follows the header row containing the marker.
  const markerIndex = html.indexOf(marker)
  if (markerIndex < 0) return []
  const rowStart = html.indexOf('<tr', markerIndex)
  if (rowStart < 0) return []
  const rowEnd = rowEndIndex(html, rowStart)
  if (rowEnd < 0) return []
  return splitCells(html.slice(rowStart, rowEnd))
}

function parsePage(html, slug) {
  const record = { source: 'serebii', slug }

  const number = html.match(/<h1>#(\d{3})\s*([^<]*)<\/h1>/i)
  if (number) {
    record.no = Number(number[1])
    record.name = clean(number[2])
  }

  // Type, classification, height and weight share one row.
  const identityCells = cellsOfRowAfter(html, '<td class="foo">Type</td>')
  if (identityCells.length >= 2) {
    const types = [...identityCells[0].matchAll(/alt="([^"]+)"/gi)].map((match) => clean(match[1]))
    if (types.length > 0) record.types = types
    const classification = clean(identityCells[1])
    if (classification) record.classification = classification
    if (identityCells[2]) {
      const height = clean(identityCells[2].replace(/<br\s*\/?>/gi, ' / '))
      if (height) record.height = height
    }
    if (identityCells[3]) {
      const weight = clean(identityCells[3].replace(/<br\s*\/?>/gi, ' / '))
      if (weight) record.weight = weight
    }
  }

  // Specialty, ideal habitat, favourites and underwater share the next row.
  // Some Pokémon have more than one specialty, and the nested table those
  // rows use is not well formed, so each field is read on its own.
  const specialties = [
    ...new Set(
      [...html.matchAll(/pokedex\/specialty\/[^"]+\.shtml"><img[^>]*alt="([^"]+)"/gi)].map((match) =>
        clean(match[1]),
      ),
    ),
  ]
  if (specialties.length > 0) record.specialty = specialties

  const idealHabitat = html.match(/idealhabitat\/[^"]+\.shtml"><u>([^<]+)<\/u>/i)
  if (idealHabitat) record.idealHabitat = clean(idealHabitat[1])

  const favorites = [
    ...new Set(
      [...html.matchAll(/pokemonpokopia\/favorites\/[^"]+\.shtml"><u>([^<]+)<\/u>/gi)].map((match) =>
        clean(match[1]),
      ),
    ),
  ]
  if (favorites.length > 0) record.favorites = favorites

  const underwaterIndex = html.indexOf('Go Underwater?')
  if (underwaterIndex >= 0) {
    const after = html.slice(underwaterIndex, underwaterIndex + 4000)
    const underwater = after.match(/>(Yes|No)</)
    if (underwater) record.goUnderwater = underwater[1]
  }

  // The habitats in the "Habitats & Locations" header row are the habitats
  // the Pokémon is recorded in.
  const habitatsIndex = html.indexOf('Habitats & Locations')
  if (habitatsIndex >= 0) {
    const headerRowStart = html.indexOf('<tr', habitatsIndex)
    const headerRowEnd = html.indexOf('</tr>', headerRowStart)
    const headerRow = html.slice(headerRowStart, headerRowEnd)
    const habitats = [...headerRow.matchAll(/habitatdex\/[^"]+\.shtml">([^<]+)</gi)].map((match) =>
      clean(match[1]),
    )
    if (habitats.length > 0) record.habitats = habitats
  }

  const locationBlock = html.match(/<b>Location<\/b>:([\s\S]*?)<\/td>/i)
  if (locationBlock) {
    const locations = [...locationBlock[1].matchAll(/<u>([^<]+)<\/u>/gi)].map((match) => clean(match[1]))
    if (locations.length > 0) record.locations = locations
  }

  const rarity = html.match(/<b>Rarity<\/b>:(?:<br\s*\/?>\s*)?([A-Za-z]+(?:\s+[A-Za-z]+)?)/i)
  if (rarity) record.rarity = clean(rarity[1])

  return record
}

async function fetchPage(slug, url) {
  const raw = url || `${BASE}/${slug}.shtml`
  const pageUrl = raw.startsWith('http') ? raw : `https://www.serebii.net${raw}`
  // The raw page is cached outside the repository so that a parser change
  // does not mean asking the source for the same page again.
  const cachePath = path.join(CACHE_DIR, `${slug}.html`)
  if (fs.existsSync(cachePath)) {
    // The date the page was fetched is the date the reading was made.
    const readOn = fs.statSync(cachePath).mtime.toISOString().slice(0, 10)
    return { html: fs.readFileSync(cachePath, 'utf8'), fromCache: true, readOn }
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(pageUrl, { headers: { 'User-Agent': USER_AGENT } })
      if (response.status === 404) return null
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const html = await response.text()
      fs.writeFileSync(cachePath, html)
      return { html, fromCache: false, readOn: new Date().toISOString().slice(0, 10) }
    } catch (error) {
      if (attempt === 3) throw error
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt))
    }
  }
  return null
}

// The roster and the community Pokédex do not always spell a Pokémon the
// same way - "Farfetch'd", "Mime Jr." and "Mr. Mime" have URLs that the
// roster slug cannot guess. The available list gives the URL for every
// Pokédex number, so the two are joined on the number.
async function readAvailableList() {
  const cachePath = path.join(CACHE_DIR, 'availablepokemon.html')
  let html = fs.existsSync(cachePath) ? fs.readFileSync(cachePath, 'utf8') : null
  if (!html) {
    const response = await fetch(`${BASE.replace('/pokedex', '')}/availablepokemon.shtml`, {
      headers: { 'User-Agent': USER_AGENT },
    })
    html = await response.text()
    fs.writeFileSync(cachePath, html)
  }
  const rows = [
    ...html.matchAll(
      /<td class="cen">#(\d{3})<\/td>\s*<td class="cen"><a href="([^"]+)"><img[^>]*><\/a><\/td>\s*<td class="cen"><a href="([^"]+)"><u>([^<]+)<\/u>/g,
    ),
  ]
  const byNumber = new Map()
  for (const row of rows) {
    byNumber.set(Number(row[1]), { name: row[4], url: row[3] })
  }
  return byNumber
}

async function main() {
  fs.mkdirSync(CACHE_DIR, { recursive: true })
  const availableByNumber = await readAvailableList()
  const existing = fs.existsSync(OUT_PATH) ? JSON.parse(fs.readFileSync(OUT_PATH, 'utf8')) : []
  const bySlug = new Map(existing.map((entry) => [entry.slug, entry]))
  const slugs = pokedex.pokemon.map((entry) => entry.slug)

  let done = 0
  for (const rosterEntry of pokedex.pokemon) {
    const slug = rosterEntry.slug
    if (bySlug.has(slug)) {
      done += 1
      continue
    }
    const available = availableByNumber.get(rosterEntry.number)
    const fetched = await fetchPage(slug, available ? available.url : undefined)
    const html = fetched ? fetched.html : null
    if (html) {
      const record = parsePage(html, slug)
      record.url = available ? available.url : `${BASE}/${slug}.shtml`
      record.read_on = fetched.readOn
      bySlug.set(slug, record)
      process.stdout.write(`read ${slug}\n`)
    } else {
      process.stdout.write(`missing ${slug}\n`)
    }
    done += 1
    if (done % 25 === 0) {
      fs.writeFileSync(OUT_PATH, `${JSON.stringify([...bySlug.values()], null, 2)}\n`)
    }
    // A page that came from the local cache needs no pause before the next
    // request to the source.
    if (!fetched || !fetched.fromCache) await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  }

  fs.writeFileSync(OUT_PATH, `${JSON.stringify([...bySlug.values()], null, 2)}\n`)
  console.log(`Read ${bySlug.size} of ${slugs.length} Pokémon pages into scraped_data/pokemon_serebii.json.`)
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}

module.exports = { parsePage }
