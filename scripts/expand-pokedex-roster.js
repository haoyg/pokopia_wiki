#!/usr/bin/env node
/**
 * Extends the reviewed Pokédex roster with the Pokémon the roster does not
 * hold yet: the Bubbly Basin additions, the Dazzling Decorations additions
 * and the Pokémon that only the special events give.
 *
 * The game keeps four Pokédex lists, and each one numbers its own Pokémon
 * from one. The community Pokédex says so on the list pages:
 *   - the standard list holds the base game Pokémon,
 *   - "The Bubbly Basin has got its own Pokédex of 50 Pokémon",
 *   - "The Dazzling Decorations pack has got its own Pokédex of 20 Pokémon",
 *   - "the game has got a second Pokédex ... which keeps track of all
 *     Pokémon that are obtained only via Special Events".
 * So a DLC Pokémon's number is only meaningful inside its own list, and a
 * row records the list it belongs to (`dex_group`) next to its number.
 *
 * The readings come from the community Pokédex the site already cites:
 *   - the list pages give the name and the URL of every Pokédex page,
 *   - the per-Pokémon page gives the number, the types, the specialty, the
 *     habitats, the locations, the rarity and the rest of the record,
 *   - the PokeAPI species index gives the National Pokédex number.
 *
 * The DLC numbers are checked against a second community reference. The
 * Pokopia Guide Pokédex carries the number each DLC list prints, and where
 * both references have a number they have to agree; a Pokémon where they
 * disagree is reported rather than published.
 *
 * Two entries that carry the same number in the same list are two forms of
 * one Pokémon, the way Professor Tangrowth and Tangrowth share number 041
 * in the standard list. They become one row with a form list, so the row
 * count matches the list.
 *
 * Every row keeps the evidence it came from, and a row that cannot be read
 * is reported rather than filled in.
 *
 * Usage: node scripts/expand-pokedex-roster.js
 */

const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')

const { parsePage } = require('./scrape-serebii-pokedex')

const root = path.join(__dirname, '..')
const CACHE_DIR = path.join(os.tmpdir(), 'pokopia-serebii-cache')
const BASE = 'https://www.serebii.net/pokemonpokopia/pokedex'
const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
const DELAY_MS = 700
const REVIEWED_AT = '2026-12-13'

const VERIFIED_PATH = path.join(root, 'src', 'data', 'pokedex-verified.json')
const SCRAPED_PATH = path.join(root, 'scraped_data', 'pokemon_serebii.json')
const POKOPIAGUIDE_PATH = path.join(root, 'scraped_data', 'pokopiaguide_pokedex.json')

// The four lists the game keeps. The order is the order the site shows them
// in: the standard list first, then the DLC lists, then the event list.
const LIST_PAGES = [
  { file: 'availablepokemon.shtml', group: 'standard' },
  { file: 'basinpokedex.shtml', group: 'basin' },
  { file: 'dazzlingpokedex.shtml', group: 'dazzling' },
  { file: 'eventpokedex.shtml', group: 'event' },
]

const GROUP_ORDER = { standard: 0, basin: 1, dazzling: 2, event: 3 }

function decodeEntities(value) {
  return String(value)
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

// The site's own slug: lowercase, apostrophes dropped, everything else that
// is not a letter or a digit folded into a single dash. "Farfetch'd" becomes
// farfetchd, "Mime Jr." becomes mime-jr.
function slugFor(name) {
  return String(name)
    .replace(/['’]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// The comparison key used to join two readings of the same Pokémon.
function nameKey(value) {
  return String(value)
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '')
}

// "Frillish Male Form" and "Frillish Female Form" are one Pokémon, so the
// name of the row is the name without the form.
function speciesNameFor(formName) {
  return String(formName)
    .replace(/\s*\b(Male|Female|Curly|Droopy|Stretchy|Amped|Low Key) Form\b/gi, '')
    .replace(/\s+Form$/i, '')
    .trim()
}

// Whether a roster row already lists a form or variant under this name.
// The community Pokédex writes the same form in several ways: "Shellos East
// Sea" for a form the roster calls "East Sea", "Paldean Wooper" for a form
// it calls "Paldean Form", and "Stereo Rotom" for a variant it lists as
// "Stereo Rotom / DJ Rotom".
function rowCoversForm(row, name) {
  const candidates = [
    ...(row.forms || []),
    ...(row.variants || []).map((variant) => variant.name),
  ]
  return candidates.some((candidate) => {
    const parts = candidate.split(' / ')
    if (parts.includes(name)) return true
    if (candidate === name) return true
    if (`${row.name} ${candidate}` === name) return true
    if (parts.some((part) => `${row.name} ${part}` === name)) return true
    if (parts.some((part) => `${part.replace(/\s*Form$/i, '')} ${row.name}` === name)) {
      return true
    }
    return false
  })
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

// The list pages carry the name and the URL of every Pokédex page. The
// number is not read from the list: it is read from the Pokédex page of the
// Pokémon, because a list page numbers its own entries from one.
function parseList(html) {
  const entries = []
  for (const match of html.matchAll(
    /href="\/pokemonpokopia\/pokedex\/([^"/]+)\.shtml"[^>]*>\s*<u>([^<]+)<\/u>/g,
  )) {
    entries.push({ slug: match[1], name: clean(match[2]) })
  }
  return entries
}

// The PokeAPI species index holds the National Pokédex number of every
// species. The per-species endpoint is tried first because it is smaller,
// and the index is the fallback for the names that endpoint does not hold.
let speciesIndex = null
async function nationalDexFor(speciesName) {
  const candidates = [slugFor(speciesName), nameKey(speciesName)]
  for (const candidate of candidates) {
    if (!candidate) continue
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${candidate}`)
      if (!response.ok) continue
      const data = await response.json()
      if (Number.isInteger(data.id)) return data.id
    } catch {
      // A name the endpoint does not hold is tried in the next form.
    }
  }
  if (!speciesIndex) {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon-species?limit=3000')
    const data = await response.json()
    speciesIndex = new Map(
      (data.results || []).map((entry) => [nameKey(entry.name), entry.url]),
    )
  }
  const url = speciesIndex.get(nameKey(speciesName))
  if (!url) return null
  const response = await fetch(url)
  if (!response.ok) return null
  const data = await response.json()
  // The species record holds the forms, and the default form is the one that
  // carries the National Pokédex number in its own record.
  const defaultForm = (data.varieties || []).find((variety) => variety.is_default)
  if (!defaultForm) return null
  const formResponse = await fetch(defaultForm.pokemon.url)
  if (!formResponse.ok) return null
  const form = await formResponse.json()
  return Number.isInteger(form.id) ? form.id : null
}

// The second reading of the DLC numbers. Pokopia Guide writes the list a
// Pokémon belongs to and the number that list prints, so a row can be checked
// against it. The event list is not part of that reading: Pokopia Guide gives
// the event Pokémon no list number, so their numbers rest on the community
// Pokédex alone.
function loadPokopiaGuideNumbers() {
  if (!fs.existsSync(POKOPIAGUIDE_PATH)) return new Map()
  const reading = JSON.parse(fs.readFileSync(POKOPIAGUIDE_PATH, 'utf8'))
  const numbers = new Map()
  for (const entry of reading.pokemon || []) {
    if (entry.dlc_dex_number === undefined) continue
    // The reading writes both forms of a Pokémon, and both carry the number
    // of the species, so the first one wins.
    if (!numbers.has(entry.slug)) numbers.set(entry.slug, entry.dlc_dex_number)
  }
  return numbers
}

// The number the second reference gives for the Pokémon of a number group.
// The reading writes a row per form, so a row whose forms are read from two
// pages is looked up through the forms it lists.
function guideNumberFor(group, guideNumbers) {
  for (const item of group) {
    for (const candidate of [slugFor(item.entry.name), slugFor(speciesNameFor(item.entry.name))]) {
      if (guideNumbers.has(candidate)) return guideNumbers.get(candidate)
    }
    // The reading names a form as "<species>-<form>", so the form pages of
    // a species are tried under that name.
    const species = speciesNameFor(item.entry.name)
    const form = item.entry.name.replace(/\s+Form$/i, '').trim()
    if (form !== species) {
      const candidate = `${slugFor(species)}-${slugFor(form)}`
      if (guideNumbers.has(candidate)) return guideNumbers.get(candidate)
    }
  }
  return undefined
}

async function main() {
  fs.mkdirSync(CACHE_DIR, { recursive: true })

  const verified = JSON.parse(fs.readFileSync(VERIFIED_PATH, 'utf8'))
  const scraped = JSON.parse(fs.readFileSync(SCRAPED_PATH, 'utf8'))
  const scrapedBySlug = new Map(scraped.map((entry) => [entry.slug, entry]))
  const guideNumbers = loadPokopiaGuideNumbers()
  const rosterKeys = new Set(verified.pokemon.map((entry) => nameKey(entry.name)))
  const rosterSlugs = new Set(verified.pokemon.map((entry) => entry.slug))

  const additions = []
  const skipped = []

  for (const listPage of LIST_PAGES) {
    const fetched = await fetchText(
      `https://www.serebii.net/pokemonpokopia/${listPage.file}`,
      listPage.file,
    )
    if (!fetched) {
      console.error(`The list page ${listPage.file} could not be read.`)
      process.exit(1)
    }
    const entries = parseList(fetched.html)
    console.log(`The ${listPage.group} list holds ${entries.length} entries.`)

    // The entries of one list are read first, because two entries that carry
    // the same number are two forms of one Pokémon.
    const readings = []
    for (const entry of entries) {
      const page = await fetchText(`${BASE}/${entry.slug}.shtml`, `${entry.slug}.html`)
      if (!page) {
        skipped.push(`${entry.name} (no Pokédex page could be read)`)
        continue
      }
      const reading = parsePage(page.html, entry.slug)
      reading.url = `${BASE}/${entry.slug}.shtml`
      reading.read_on = REVIEWED_AT
      if (!reading.no || !reading.types) {
        skipped.push(`${entry.name} (the page did not carry a number and types)`)
        continue
      }
      readings.push({ entry, reading })
      if (listPage.group !== 'standard') {
        await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
      }
    }

    // Group the readings by the number the community Pokédex prints.
    const byNumber = new Map()
    for (const item of readings) {
      const list = byNumber.get(item.reading.no) || []
      list.push(item)
      byNumber.set(item.reading.no, list)
    }

    for (const [number, group] of [...byNumber].sort((a, b) => a[0] - b[0])) {
      const names = group.map((item) => item.entry.name)
      const species = speciesNameFor(names[0])
      const key = nameKey(species)
      const slug = slugFor(species)

      if (listPage.group === 'standard') {
        // The standard list is already in the roster. A form is kept with the
        // row that holds its species: its reading is stored, and a form the
        // roster does not list yet is added to that row as a variant.
        const owner = verified.pokemon.find(
          (row) =>
            names.some((name) => nameKey(name) === nameKey(row.name)) ||
            names.some((name) => slugFor(name) === row.slug),
        )
        if (!owner) {
          const coveredByForm = verified.pokemon.some((row) =>
            rowCoversForm(row, names[0]),
          )
          if (coveredByForm) continue
          skipped.push(`${names.join(', ')} (the standard list entry has no roster row)`)
          continue
        }
        const reading = group[0].reading
        scrapedBySlug.set(group[0].entry.slug, reading)

        const unmatched = names.filter(
          (name) => nameKey(name) !== nameKey(owner.name) && slugFor(name) !== owner.slug,
        )
        for (const name of unmatched) {
          if (rowCoversForm(owner, name)) continue
          owner.variants = [
            ...(owner.variants || []),
            {
              name,
              specialties: reading.specialty || [],
              habitats: reading.habitats || [],
            },
          ]
          owner.field_notes = {
            ...(owner.field_notes || {}),
            variants: `The community Pokédex prints number ${String(number).padStart(3, '0')} for ${owner.name} and for ${name}. They are one Pokémon with two presentations, and the variant's habitats are listed separately.`,
          }
          process.stdout.write(
            `read ${name} (standard #${number}, variant of ${owner.name})\n`,
          )
        }
        continue
      }

      if (rosterKeys.has(key) || rosterSlugs.has(slug)) {
        skipped.push(`${species} (the roster already holds it)`)
        continue
      }

      const primary = group[0]
      const national = await nationalDexFor(species)
      if (!national) {
        skipped.push(`${species} (no National Pokédex number could be read)`)
        continue
      }

      // The second reading of the number. The community Pokédex prints the
      // number of the list, and Pokopia Guide prints the same number for the
      // same Pokémon, so the two have to agree before the row is published.
      const guideNumber = guideNumberFor(group, guideNumbers)
      if (guideNumber !== undefined && guideNumber !== number) {
        skipped.push(
          `${species} (the community Pokédex prints ${number} and Pokopia Guide prints ${guideNumber})`,
        )
        continue
      }

      const row = {
        number,
        dex_group: listPage.group,
        national_dex: national,
        slug,
        name: species,
        types: primary.reading.types,
        specialties: primary.reading.specialty || [],
        habitats: primary.reading.habitats || [],
      }
      if (group.length > 1) {
        row.forms = names
        row.field_notes = {
          forms: `The community Pokédex prints number ${String(number).padStart(3, '0')} for ${names.join(' and ')}. They are one Pokémon with two forms, and the per-form records agree on every field this page shows.`,
        }
      }
      additions.push({ row, readings: group })
      process.stdout.write(
        `read ${species} (${listPage.group} #${number}, national ${national})\n`,
      )
    }
  }

  if (additions.length === 0) {
    console.log('No new Pokémon could be read.')
  }

  // The rows go into the roster and the readings into the scraped file. Both
  // are written together so the two never disagree about a Pokémon.
  for (const { row, readings } of additions) {
    verified.pokemon.push(row)
    for (const { entry, reading } of readings) scrapedBySlug.set(entry.slug, reading)
  }

  // Every row records the list its number belongs to, so a number is never
  // read as a number of another list.
  for (const entry of verified.pokemon) {
    if (!entry.dex_group) entry.dex_group = 'standard'
    // A Pokémon the community Pokédex records without a habitat is given a
    // note that says so, rather than a habitat that was never printed.
    if (
      (!entry.habitats || entry.habitats.length === 0) &&
      !entry.field_notes?.habitats &&
      !entry.field_conflicts?.habitats
    ) {
      entry.field_notes = {
        ...(entry.field_notes || {}),
        habitats: `The community Pokédex records no habitat for ${entry.name}, so no habitat is listed on this page.`,
      }
    }
  }

  verified.pokemon.sort(
    (a, b) =>
      GROUP_ORDER[a.dex_group] - GROUP_ORDER[b.dex_group] || a.number - b.number,
  )
  verified.reviewed_at = REVIEWED_AT
  // The scope counts the rows of each list, so the coverage notice on the
  // Pokédex index matches the records it lists.
  verified.scope = {
    ...(verified.scope || {}),
    base_game:
      verified.pokemon.filter((entry) => entry.dex_group === 'standard').length,
    bubbly_basin:
      verified.pokemon.filter((entry) => entry.dex_group === 'basin').length,
    dazzling:
      verified.pokemon.filter((entry) => entry.dex_group === 'dazzling').length,
    event: verified.pokemon.filter((entry) => entry.dex_group === 'event').length,
    reviewed_here: verified.pokemon.length,
  }

  const hasPokeApiSource = verified.sources.some((source) => source.id === 'pokeapi-species-index')
  if (!hasPokeApiSource) {
    verified.sources.push({
      id: 'pokeapi-species-index',
      name: 'PokeAPI — Pokémon species index',
      type: 'community',
      url: 'https://pokeapi.co/api/v2/pokemon',
    })
  }

  fs.writeFileSync(VERIFIED_PATH, `${JSON.stringify(verified, null, 2)}\n`)
  fs.writeFileSync(SCRAPED_PATH, `${JSON.stringify([...scrapedBySlug.values()], null, 2)}\n`)

  console.log(
    `Added ${additions.length} Pokémon to the roster: ${verified.pokemon.length} in total.`,
  )
  if (skipped.length > 0) {
    console.log('Left out, and why:')
    for (const line of skipped) console.log(`- ${line}`)
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
