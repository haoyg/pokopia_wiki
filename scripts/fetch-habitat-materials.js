#!/usr/bin/env node
/**
 * Reads the Pokopia Guide habitat materials pages and stores the parsed
 * fields in scraped_data/habitat_materials_pokopiaguide.json.
 *
 * Why this exists: the site has a page per Pokémon and a page per habitat,
 * but nothing for the things a habitat is built from. The habitat pages list
 * the items a habitat asks for, and the guides answer "how do I get copper
 * ore" for a handful of materials. Everything else - the toys and decorations
 * the game asks for - had no page at all, and the site had no way to answer
 * "where do I get X" for them.
 *
 * Each material page states how the material is obtained and which habitats
 * need it, with the quantity each habitat asks for. The methods are concrete
 * and they differ from one material to the next: dig the glowing ground with
 * the Dowsing Machine, duplicate it with the 3D Printer, purchase it from a
 * shop, trade for it, pick it up in a region, appraise a large lost item,
 * exchange cotton fluffs, or craft it.
 *
 * Every field written here is read from the cited page. A page that no
 * longer exists is recorded as missing rather than dropped, so the count of
 * the source list and the count of the live pages can be compared.
 *
 * The raw HTML is not kept. The parsed fields are the reading, and they are
 * kept next to the other scraped readings in scraped_data/.
 *
 * Usage: node scripts/fetch-habitat-materials.js
 */

const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')

const root = path.join(__dirname, '..')
const OUT_PATH = path.join(root, 'scraped_data', 'habitat_materials_pokopiaguide.json')
const CACHE_DIR = path.join(os.tmpdir(), 'pokopia-materials-cache')
const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
const DELAY_MS = 300
const REVIEWED_AT = '2026-12-13'

function decodeEntities(value) {
  return String(value)
    .replace(/&#8217;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&eacute;/g, 'é')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    // The page escapes some names twice, so the hex form is decoded as well.
    .replace(/&#x([0-9a-f]+);/gi, (match, code) =>
      String.fromCodePoint(parseInt(code, 16)),
    )
}

function clean(value) {
  return decodeEntities(String(value).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

// The page is a rendered application, so the reading is taken from the text
// the page shows: the "How to Get" block, then the habitats that need the
// material and the quantity each of them asks for.
function visibleText(html) {
  return decodeEntities(
    String(html)
      .replace(/<script[\s\S]*?<\/script>/g, ' ')
      .replace(/<style[\s\S]*?<\/style>/g, ' ')
      .replace(/<[^>]+>/g, ' | '),
  )
    .replace(/(\s*\|\s*)+/g, ' | ')
    .trim()
}

function parseText(text) {
  const result = { obtain: [], used_in: [] }

  const howTo = text.match(/How to Get \| (.*?)(?: \| Screenshots| \| Used in| \| Found incorrect data)/)
  if (howTo) {
    result.obtain = howTo[1]
      .split(' | ')
      .map((part) => part.trim())
      .filter(Boolean)
  }

  const usedIn = text.match(/Used in (\d+) habitats? \| (\d+) total needed/)
  if (usedIn) {
    result.total_needed = Number(usedIn[2])
    // Each habitat is printed as "<habitat name> | x<quantity> needed".
    const habitatPart = text.slice(text.indexOf(usedIn[0]) + usedIn[0].length)
    const pattern = /([^|]+?) \| x(\d+) needed/g
    let match = pattern.exec(habitatPart)
    while (match) {
      result.used_in.push({
        habitat: match[1].trim(),
        quantity: Number(match[2]),
      })
      match = pattern.exec(habitatPart)
    }
  }

  return result
}

async function fetchText(url, cacheName) {
  const cachePath = path.join(CACHE_DIR, cacheName)
  if (fs.existsSync(cachePath)) {
    return { html: fs.readFileSync(cachePath, 'utf8'), fromCache: true }
  }
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': USER_AGENT } })
      if (response.status === 404) return null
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

  const index = JSON.parse(fs.readFileSync(OUT_PATH, 'utf8'))
  const missing = []
  const records = []

  for (const item of index) {
    const slug = item.slug
    const page = await fetchText(item.url, `${slug}.html`)
    if (!page) {
      missing.push(slug)
      records.push({ ...item, status: 'missing', read_on: REVIEWED_AT })
      continue
    }
    const text = visibleText(page.html)
    const parsed = parseText(text)
    records.push({
      ...item,
      status: 'read',
      obtain: parsed.obtain,
      used_in: parsed.used_in,
      total_needed: parsed.total_needed ?? null,
      read_on: REVIEWED_AT,
    })
    process.stdout.write(`read ${slug}\n`)
    await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  }

  fs.writeFileSync(OUT_PATH, `${JSON.stringify(records, null, 2)}\n`)

  const read = records.filter((record) => record.status === 'read')
  const withObtain = read.filter((record) => record.obtain.length > 0)
  console.log(
    `Read ${read.length} of ${records.length} material pages; ${withObtain.length} state how to get the material.`,
  )
  if (missing.length > 0) {
    console.log(`${missing.length} page(s) no longer exist and are recorded as missing:`)
    for (const slug of missing) console.log(`- ${slug}`)
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
