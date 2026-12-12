#!/usr/bin/env node
/**
 * Reads the community Habitat Dex and stores the parsed fields in
 * scraped_data/habitats_serebii.json.
 *
 * Why this exists: the site had no indexable habitat page. The habitat
 * records it held carried a name and an image but no review date, no source
 * list and no evidence field, so every habitat route was quarantined. The
 * community Habitat Dex has a page per habitat, and each page states the
 * habitat's number, name, picture, flavour text, the items and quantities
 * needed to build it, and the Pokémon that can appear in it, each with the
 * map locations it appears in and its rarity.
 *
 * Every field written here is read from the cited page and nothing is
 * inferred. The Time and Weather cells on those pages are checked against
 * each other rather than assumed: if every Pokémon in a habitat shows the
 * same list, the list is the legend the page prints for every cell and is
 * recorded as such instead of being read as a per-Pokémon window.
 *
 * The raw HTML is not kept. The parsed fields are the reading, and they are
 * kept next to the other scraped readings in scraped_data/.
 *
 * Usage: node scripts/scrape-serebii-habitats.js
 */

const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')

const root = path.join(__dirname, '..')
const OUT_PATH = path.join(root, 'scraped_data', 'habitats_serebii.json')
const CACHE_DIR = path.join(os.tmpdir(), 'pokopia-serebii-cache')
const BASE = 'https://www.serebii.net/pokemonpokopia'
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
  return decodeEntities(String(value).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

function splitCells(row) {
  // The Available Pokémon table nests a Time and Weather table inside a cell,
  // so the cell boundaries are found by walking the row and tracking table
  // depth rather than by matching up to the next closing tag.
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

function rowsOf(html, from, to) {
  const region = html.slice(from, to)
  const rows = []
  let cursor = 0
  for (;;) {
    const start = region.indexOf('<tr', cursor)
    if (start < 0) break
    const end = rowEndIndex(region, start)
    if (end < 0) break
    rows.push(region.slice(start, end))
    cursor = end
  }
  return rows
}

// The Habitat Dex index lists every habitat with its number, name, picture
// and description. The index is in four groups - main, basin, dazzling and
// event - and the number restarts in each of them, so a habitat is named by
// its group and its number together.
const GROUPS = ['main', 'basin', 'dazzling', 'event']

function parseIndex(html) {
  const habitats = []
  // The group each row belongs to is the last anchor before it.
  const anchors = [...html.matchAll(/<a name="([a-z]+)"><\/a>/gi)].map((match) => ({
    name: match[1].toLowerCase(),
    index: match.index,
  }))
  const rowPattern =
    /<td class="cen">#(\d+)<\/td>\s*<td class="cen"><a href="(habitatdex\/[^"]+\.shtml)"><img src="([^"]+)"[^>]*alt="([^"]*)"[^>]*><\/a><\/td>\s*<td class="fooinfo"><a href="(habitatdex\/[^"]+\.shtml)"><u>([^<]+)<\/u><\/a><\/td>\s*<td class="fooinfo">([^<]*)<\/td>/gi
  let match = rowPattern.exec(html)
  while (match) {
    const group = anchors.reduce(
      (current, anchor) => (anchor.index < match.index ? anchor.name : current),
      GROUPS[0],
    )
    habitats.push({
      group,
      no: Number(match[1]),
      url: `${BASE}/${match[2]}`,
      thumbnail: `${BASE}/${match[3]}`,
      name: clean(match[6]),
      description: clean(match[7]),
    })
    match = rowPattern.exec(html)
  }
  return habitats
}

function parseRequirements(html) {
  const heading = html.indexOf('Requirements')
  if (heading < 0) return []
  const end = html.indexOf('Available Pok', heading)
  const region = html.slice(heading, end > 0 ? end : heading + 20000)
  const requirements = []
  for (const row of rowsOf(region, 0, region.length)) {
    const cells = splitCells(row)
    if (cells.length < 3) continue
    const item = cells[1].match(/items\/([^"]+)\.shtml"><u>([^<]+)<\/u>/i)
    if (!item) continue
    const quantity = clean(cells[2])
    if (!quantity) continue
    requirements.push({
      item: clean(item[2]),
      item_url: `${BASE}/items/${item[1]}.shtml`,
      quantity,
    })
  }
  return requirements
}

// Each habitat page shows the picture of the habitat.
function parseImage(html, habitat) {
  const match = html.match(/<img src="([^"]*habitatdex\/[^"]+\.png)"[^>]*alt="([^"]*)"/i)
  if (!match) return null
  const path = match[1]
  return path.startsWith('http') ? path : `https://www.serebii.net${path}`
}

function parseFlavorText(html) {
  const heading = html.indexOf('Flavor Text')
  if (heading < 0) return null
  const region = html.slice(heading, heading + 4000)
  const cell = region.match(/<td class="fooinfo"[^>]*>([\s\S]*?)<\/td>/i)
  if (!cell) return null
  const text = clean(cell[1])
  return text || null
}

// Some of the cells on these pages are not well formed: a cell is left open
// and the row is closed instead. The cells are therefore split on their
// opening tags, which works whether or not each one is closed.
function cellParts(row) {
  return row.split(/<td[^>]*>/i).slice(1)
}

// The Time and Weather cell holds a small table of its own: a header row
// naming the two lists and a row holding the lists themselves.
function parseTimeWeatherCell(cell) {
  const inner = rowsOf(cell, 0, cell.length)
  for (let index = 0; index < inner.length; index += 1) {
    const header = cellParts(inner[index])
    if (header.length !== 2) continue
    if (!/<b>Time<\/b>/i.test(header[0]) || !/<b>Weather<\/b>/i.test(header[1])) continue
    const values = cellParts(inner[index + 1] || '')
    if (values.length < 2) return null
    const read = (value) =>
      value
        .split(/<br\s*\/?>/i)
        .map((part) => clean(part))
        .filter(Boolean)
    return { time: read(values[0]), weather: read(values[1]) }
  }
  return null
}

// The Available Pokémon table repeats a group of rows for each set of
// Pokémon: a row of names, a row of pictures, a row of locations, a row of
// rarities and a row holding the Time and Weather cells. Each group of rows
// applies to the Pokémon named in that group, so the group is tracked rather
// than the whole table.
function parseAvailablePokemon(html) {
  const heading = html.indexOf('Available Pok')
  if (heading < 0) return []
  const region = html.slice(heading)
  const entries = []
  let group = []

  const flush = () => {
    for (const entry of group) entries.push(entry)
    group = []
  }

  for (const row of rowsOf(region, 0, region.length)) {
    const cells = splitCells(row)
    if (cells.length === 0) continue

    const nameCells = cells.filter((cell) => /pokedex\/[^"]+\.shtml"[^>]*>[^<]+</i.test(cell))
    if (nameCells.length > 0) {
      flush()
      const names = nameCells.map((cell) => {
        const link = cell.match(/pokedex\/([^"]+)\.shtml"[^>]*>([^<]+)</i)
        return link ? { slug: link[1], name: clean(link[2]) } : null
      })
      group = names.filter(Boolean).map((entry) => ({ ...entry, locations: [] }))
      continue
    }

    const locationCells = cells.filter((cell) => /<b>Location<\/b>/i.test(cell))
    if (locationCells.length > 0) {
      const locations = locationCells.map((cell) =>
        [...cell.matchAll(/locations\/[^"]+\.shtml"><u>([^<]+)<\/u>/gi)].map((m) => clean(m[1])),
      )
      group.forEach((entry, index) => {
        entry.locations = locations[index] ?? []
      })
      continue
    }

    const rarityCells = cells.filter((cell) => /<b>Rarity<\/b>/i.test(cell))
    if (rarityCells.length > 0) {
      const rarities = rarityCells.map((cell) =>
        clean(cell.replace(/<b>Rarity<\/b>/i, '').replace(/<br\s*\/?>/gi, ' ')).replace(/^[:\s]+/, ''),
      )
      group.forEach((entry, index) => {
        if (rarities[index]) entry.rarity = rarities[index]
      })
      continue
    }

    const timeCells = cells.filter((cell) => /<b>Time<\/b>/i.test(cell))
    if (timeCells.length > 0) {
      const readings = timeCells.map((cell) => parseTimeWeatherCell(cell))
      group.forEach((entry, index) => {
        if (readings[index]) entry.time_weather = readings[index]
      })
    }
  }
  flush()

  // The same Pokémon can be listed in more than one group in a habitat. The
  // locations are merged so the record names every place it appears.
  const merged = new Map()
  for (const entry of entries) {
    const existing = merged.get(entry.slug)
    if (!existing) {
      merged.set(entry.slug, { ...entry })
      continue
    }
    existing.locations = [...new Set([...(existing.locations || []), ...(entry.locations || [])])]
    if (!existing.rarity && entry.rarity) existing.rarity = entry.rarity
  }
  return [...merged.values()]
}

// Every Time and Weather cell on the pages that were read lists all four
// times of day and all three weathers. A cell that lists every option for
// every Pokémon is the legend the page prints, not a window that applies to
// that Pokémon, so it is recorded as a legend.
const FULL_TIMES = ['Morning', 'Day', 'Evening', 'Night']
const FULL_WEATHER = ['Sun', 'Cloud', 'Rain']

function sameList(a, b) {
  if (!a || !b || a.length !== b.length) return false
  return a.every((value, index) => value === b[index])
}

// The mode is decided from the cells themselves: 'legend' when every Pokémon
// cell shows the full list, 'per-pokemon' when the cells differ from each
// other, and 'none' when the page records nothing.
function timeWeatherMode(pokemon) {
  const readings = pokemon.map((entry) => entry.time_weather).filter(Boolean)
  if (readings.length === 0) return 'none'
  const everyIsFullList = readings.every(
    (reading) =>
      sameList(reading.time, FULL_TIMES) && sameList(reading.weather, FULL_WEATHER),
  )
  if (everyIsFullList) return 'legend'
  const unique = [...new Set(readings.map((reading) => JSON.stringify(reading)))]
  return unique.length === 1 ? 'same' : 'per-pokemon'
}

function parsePage(html, habitat) {
  const record = {
    group: habitat.group,
    no: habitat.no,
    name: habitat.name,
    description: habitat.description,
    url: habitat.url,
    thumbnail: habitat.thumbnail,
    image: parseImage(html, habitat),
    flavor_text: parseFlavorText(html),
    requirements: parseRequirements(html),
    pokemon: parseAvailablePokemon(html),
    read_on: null,
  }
  record.time_weather_mode = timeWeatherMode(record.pokemon)
  if (record.time_weather_mode === 'legend') {
    // The legend belongs to the page, not to a Pokémon, so it is held once on
    // the habitat and taken off the individual records.
    record.time_legend = FULL_TIMES
    record.weather_legend = FULL_WEATHER
    for (const entry of record.pokemon) delete entry.time_weather
  }
  return record
}

async function fetchPage(url, cacheName) {
  const cachePath = path.join(CACHE_DIR, cacheName)
  if (fs.existsSync(cachePath)) {
    return { html: fs.readFileSync(cachePath, 'utf8'), fromCache: true, readOn: fs.statSync(cachePath).mtime.toISOString().slice(0, 10) }
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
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

async function main() {
  fs.mkdirSync(CACHE_DIR, { recursive: true })

  const index = await fetchPage(`${BASE}/habitats.shtml`, 'habitats_index.html')
  if (!index) throw new Error('The Habitat Dex index could not be read.')
  const habitats = parseIndex(index.html)
  console.log(`The Habitat Dex index lists ${habitats.length} habitats.`)

  const existing = fs.existsSync(OUT_PATH) ? JSON.parse(fs.readFileSync(OUT_PATH, 'utf8')) : []
  const byUrl = new Map(existing.map((entry) => [entry.url, entry]))

  let done = 0
  for (const habitat of habitats) {
    const cached = byUrl.get(habitat.url)
    if (cached) {
      done += 1
      continue
    }
    const fetched = await fetchPage(habitat.url, `habitat_${habitat.group}_${habitat.no}.html`)
    if (!fetched) {
      process.stdout.write(`missing ${habitat.no} ${habitat.name}\n`)
      done += 1
      continue
    }
    const record = parsePage(fetched.html, habitat)
    record.read_on = fetched.readOn
    byUrl.set(habitat.url, record)
    process.stdout.write(`read ${habitat.group} #${habitat.no} ${habitat.name} (${record.pokemon.length} Pokémon)\n`)
    done += 1
    if (done % 25 === 0) {
      fs.writeFileSync(OUT_PATH, `${JSON.stringify([...byUrl.values()], null, 2)}\n`)
    }
    if (!fetched.fromCache) await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  }

  const output = [...byUrl.values()].sort((a, b) => a.no - b.no)
  fs.writeFileSync(OUT_PATH, `${JSON.stringify(output, null, 2)}\n`)
  const withPokemon = output.filter((entry) => entry.pokemon.length > 0).length
  console.log(`Read ${output.length} of ${habitats.length} habitats into scraped_data/habitats_serebii.json (${withPokemon} with a Pokémon list).`)
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}

module.exports = { parseIndex, parsePage }
