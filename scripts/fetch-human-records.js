#!/usr/bin/env node
/**
 * Reads the Pokopia Guide human records page and stores the parsed records in
 * scraped_data/human_records_pokopiaguide.json.
 *
 * Why this exists: the site has a page per Pokémon, a page per habitat and a
 * page per build material, but nothing for the human records - the
 * newspapers, diaries, magazines, memos, letters, papers and photos that
 * players find around the map. The reference lists every record with the type
 * it belongs to, the number inside that type, the title, where it is found and
 * the reward it gives. That is a lookup table, and the site had no way to
 * answer "where do I find the newspaper records".
 *
 * The page is a rendered application, so the reading is taken from the markup
 * it renders: each record is a card with a type badge, a number badge, a
 * title, a location line and, on some cards, a reward line.
 *
 * The record images are not copied. They belong to the source site, and the
 * guides published from this reading use the site's own illustrations.
 *
 * Usage: node scripts/fetch-human-records.js
 */

const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')

const root = path.join(__dirname, '..')
const OUT_PATH = path.join(root, 'scraped_data', 'human_records_pokopiaguide.json')
const CACHE_DIR = path.join(os.tmpdir(), 'pokopia-human-records-cache')
const URL = 'https://pokopiaguide.com/collectibles/human-records'
const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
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
    .replace(/&#x([0-9a-f]+);/gi, (match, code) => String.fromCodePoint(parseInt(code, 16)))
}

function clean(value) {
  return decodeEntities(String(value).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
}

function parseCards(source) {
  // The page marks up the numbers it renders as "#<!-- -->1", so the comment
  // markers are removed before the badges are read.
  const html = String(source).replace(/<!--\s*-->/g, '')
  const cards = html.split('<div class="group flex flex-col overflow-hidden').slice(1)
  const records = []

  for (const card of cards) {
    const typeMatch = card.match(
      /<span class="inline-block rounded-full px-2\.5 py-0\.5 text-xs font-semibold[^"]*">([^<]+)<\/span>/,
    )
    if (!typeMatch) continue

    const numberMatch = card.match(
      /<span class="inline-block rounded-full bg-muted px-2 py-0\.5 text-xs font-bold[^"]*">([^<]+)<\/span>/,
    )
    if (!numberMatch) continue

    const numberLabel = clean(numberMatch[1])
    const isDlc = /dlc/i.test(numberLabel)
    const number = Number(numberLabel.replace(/[^0-9]/g, ''))

    const titleMatch = card.match(/<h4 class="text-sm font-semibold[^"]*">([\s\S]*?)<\/h4>/)
    if (!titleMatch) continue

    const locationMatch = card.match(/lucide-map-pin[\s\S]*?<\/svg><span>([\s\S]*?)<\/span>/)
    const rewardMatch = card.match(
      /rounded-lg bg-muted\/30[\s\S]*?<span class="text-xs font-medium text-foreground">([\s\S]*?)<\/span>/,
    )

    records.push({
      type: clean(typeMatch[1]),
      number,
      dlc: isDlc,
      title: clean(titleMatch[1]),
      location: locationMatch ? clean(locationMatch[1]) : '',
      reward: rewardMatch ? clean(rewardMatch[1]) : '',
    })
  }

  return records
}

async function main() {
  fs.mkdirSync(CACHE_DIR, { recursive: true })
  const cachePath = path.join(CACHE_DIR, 'human-records.html')

  let html
  if (fs.existsSync(cachePath)) {
    html = fs.readFileSync(cachePath, 'utf8')
  } else {
    const response = await fetch(URL, { headers: { 'User-Agent': USER_AGENT } })
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${URL}`)
    html = await response.text()
    fs.writeFileSync(cachePath, html)
  }

  const records = parseCards(html)
  const reading = {
    source: 'pokopiaguide',
    url: URL,
    read_on: REVIEWED_AT,
    count: records.length,
    records,
  }

  fs.writeFileSync(OUT_PATH, `${JSON.stringify(reading, null, 2)}\n`)

  const byType = new Map()
  for (const record of records) {
    byType.set(record.type, (byType.get(record.type) || 0) + 1)
  }
  const withReward = records.filter((record) => record.reward).length
  const withLocation = records.filter((record) => record.location).length
  const dlc = records.filter((record) => record.dlc).length

  console.log(`Read ${records.length} human records.`)
  for (const [type, count] of byType) console.log(`- ${type}: ${count}`)
  console.log(`${withLocation} state a location, ${withReward} state a reward, ${dlc} are marked DLC.`)
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
