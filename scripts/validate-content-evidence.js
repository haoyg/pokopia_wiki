const fs = require('node:fs')
const path = require('node:path')
const { isIndexableDatabaseEntry, isIndexableGuide } = require('./lib/indexing')
const { isPlausibleReviewDate } = require('./lib/dates')

const root = path.join(__dirname, '..')
const publishableStatuses = new Set(['official-confirmed', 'community-confirmed'])
const datasets = [
  ['pokemon', 'src/data/pokemon.json', isIndexableDatabaseEntry],
  ['habitat', 'src/data/habitats.json', isIndexableDatabaseEntry],
  ['recipe', 'src/data/recipes.json', isIndexableDatabaseEntry],
  ['guide', 'src/data/guides.json', isIndexableGuide],
]

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8').replace(/^\uFEFF/, ''))
}

function validDate(value) {
  // A date-only value is a calendar day, not an instant, so it is compared in
  // the local calendar frame instead of against Date.now(). The shared helper
  // also resolves an epoch timestamp stored in seconds, so a date is never
  // mistaken for 1970.
  return isPlausibleReviewDate(value)
}

function validSources(sources) {
  return Array.isArray(sources) && sources.length > 0 && sources.every((source) => {
    if (!source || !source.url || !source.type) return false
    if (!['official', 'community'].includes(source.type)) return false
    try {
      const url = new URL(source.url)
      return ['http:', 'https:'].includes(url.protocol) && !/^(www\.)?pokopia\.cloud$/i.test(url.hostname)
    } catch {
      return false
    }
  })
}

const errors = []

// The slug the site gives a name: lowercase, apostrophes dropped, everything
// else that is not a letter or a digit folded into a single dash.
function slugForForm(value) {
  return String(value)
    .replace(/['\u2019]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
let publishable = 0
let quarantined = 0

const verifiedPokedex = readJson('src/data/pokedex-verified.json')
const pokedexImageManifest = readJson('src/data/pokedex-image-manifest.json')
const pokedexImages = new Map((pokedexImageManifest.images || []).map((image) => [image.slug, image]))
if (!validDate(verifiedPokedex.reviewed_at)) errors.push('pokedex-verified has a missing, invalid, or future reviewed_at date')
if (!validSources(verifiedPokedex.sources)) errors.push('pokedex-verified contains an invalid, untyped, or self-referential source')
if (!verifiedPokedex.current_game_version) errors.push('pokedex-verified is missing current_game_version')
if (!verifiedPokedex.scope || verifiedPokedex.scope.reviewed_here !== verifiedPokedex.pokemon.length) {
  errors.push('pokedex-verified reviewed_here count does not match its Pokémon rows')
}
// The scope counts the rows of each Pokédex list, so the coverage notice on
// the Pokédex index matches the records it lists.
for (const [scopeKey, group] of [
  ['base_game', 'standard'],
  ['bubbly_basin', 'basin'],
  ['dazzling', 'dazzling'],
  ['event', 'event'],
]) {
  const rows = (verifiedPokedex.pokemon || []).filter((pokemon) => (pokemon.dex_group || 'standard') === group)
  if (verifiedPokedex.scope && verifiedPokedex.scope[scopeKey] !== rows.length) {
    errors.push(`pokedex-verified scope ${scopeKey} does not match the ${rows.length} ${group} rows`)
  }
}
// The game keeps four Pokédex lists, and each one numbers its own Pokémon
// from one, so a number is only unique inside the list it belongs to.
const pokedexNumbers = new Set()
const pokedexSlugs = new Set()
for (const pokemon of verifiedPokedex.pokemon || []) {
  if (!pokemon.name || !pokemon.slug || !Number.isInteger(pokemon.number) || !Number.isInteger(pokemon.national_dex)) {
    errors.push('pokedex-verified contains a row without a valid name, slug, Pokopia number, or National Pokédex number')
    continue
  }
  const dexGroup = pokemon.dex_group || 'standard'
  const numberKey = `${dexGroup}:${pokemon.number}`
  if (pokedexNumbers.has(numberKey)) {
    errors.push(`pokedex-verified contains duplicate number ${pokemon.number} in the ${dexGroup} Pokédex`)
  }
  if (pokedexSlugs.has(pokemon.slug)) errors.push(`pokedex-verified contains duplicate slug ${pokemon.slug}`)
  pokedexNumbers.add(numberKey)
  pokedexSlugs.add(pokemon.slug)
  const image = pokedexImages.get(pokemon.slug)
  if (!image) {
    errors.push(`pokedex-verified:${pokemon.slug} is missing a Pokédex image manifest entry`)
  } else {
    const localImage = String(image.image_url || '').replace(/^\//, '')
    if (!localImage || !fs.existsSync(path.join(root, 'public', localImage))) {
      errors.push(`pokedex-verified:${pokemon.slug} references a missing Pokédex image`)
    }
    for (const field of ['image_alt', 'image_source_url', 'image_original_media', 'image_rights_status', 'image_usage_basis', 'image_rights_reviewed_at']) {
      if (!image[field]) errors.push(`pokedex-verified:${pokemon.slug} image is missing ${field}`)
    }
  }
  for (const field of ['types', 'specialties', 'habitats']) {
    const hasReviewedException = Boolean(pokemon.field_notes?.[field] || pokemon.field_conflicts?.[field])
    if (!Array.isArray(pokemon[field]) || (pokemon[field].length === 0 && !hasReviewedException)) {
      errors.push(`pokedex-verified:${pokemon.slug} is missing ${field}`)
    }
  }
  if (pokemon.forms && (!Array.isArray(pokemon.forms) || pokemon.forms.length === 0)) {
    errors.push(`pokedex-verified:${pokemon.slug} has an invalid forms list`)
  }
  if (pokemon.variants) {
    if (!Array.isArray(pokemon.variants) || pokemon.variants.length === 0) {
      errors.push(`pokedex-verified:${pokemon.slug} has an invalid variants list`)
    } else {
      for (const variant of pokemon.variants) {
        if (!variant.name || !Array.isArray(variant.specialties) || !Array.isArray(variant.habitats)) {
          errors.push(`pokedex-verified:${pokemon.slug} has an incomplete variant`)
        }
      }
    }
  }
  publishable += 1
}
// Each Pokédex list numbers its own Pokémon from one, so every list has to
// hold a complete run of numbers with no gap in it.
for (const group of ['standard', 'basin', 'dazzling', 'event']) {
  const numbers = (verifiedPokedex.pokemon || [])
    .filter((pokemon) => (pokemon.dex_group || 'standard') === group)
    .map((pokemon) => pokemon.number)
    .sort((a, b) => a - b)
  for (let expectedNumber = 1; expectedNumber <= numbers.length; expectedNumber += 1) {
    if (numbers[expectedNumber - 1] !== expectedNumber) {
      errors.push(`the ${group} Pokédex is missing sequential number ${expectedNumber}`)
    }
  }
}
// The DLC numbers are checked against a second community reference. The
// community Pokédex on Serebii prints the number each list holds, and the
// Pokopia Guide Pokédex prints the same number for the same Pokémon, so
// where both have a number they have to agree.
const guideNumbersPath = path.join(root, 'scraped_data', 'pokopiaguide_pokedex.json')
if (fs.existsSync(guideNumbersPath)) {
  const guideReading = JSON.parse(fs.readFileSync(guideNumbersPath, 'utf8'))
  const guideNumbers = new Map()
  for (const entry of guideReading.pokemon || []) {
    if (entry.dlc_dex_number === undefined) continue
    if (!guideNumbers.has(entry.slug)) guideNumbers.set(entry.slug, entry.dlc_dex_number)
  }
  // A row can be read from two form pages, so the form pages of a species
  // are looked up under the name the reading uses for them.
  const guideNumberFor = (pokemon) => {
    const candidates = [pokemon.slug]
    for (const form of pokemon.forms || []) {
      // The reading names a form page "<species>-<form>", without the word
      // "Form", so the name is stripped before the slug is built.
      const formName = form.replace(/\s*Form$/i, '').trim()
      candidates.push(`${pokemon.slug}-${slugForForm(formName)}`)
      candidates.push(`${slugForForm(formName)}`)
    }
    for (const candidate of candidates) {
      if (guideNumbers.has(candidate)) return guideNumbers.get(candidate)
    }
    return undefined
  }
  for (const pokemon of verifiedPokedex.pokemon || []) {
    const dexGroup = pokemon.dex_group || 'standard'
    if (dexGroup === 'standard' || dexGroup === 'event') continue
    const guideNumber = guideNumberFor(pokemon)
    if (guideNumber !== undefined && guideNumber !== pokemon.number) {
      errors.push(
        `pokedex-verified:${pokemon.slug} is ${pokemon.number} in the ${dexGroup} Pokédex and ${guideNumber} in the Pokopia Guide reading`,
      )
    }
  }
}
for (const image of pokedexImageManifest.images || []) {
  if (!pokedexSlugs.has(image.slug)) errors.push(`pokedex image manifest contains unknown slug ${image.slug}`)
}

const intake = readJson('src/data/verified-intake.json')
const intakeSourceIds = new Set((intake.sources || []).map((source) => source.id))
if (!validDate(intake.reviewed_at)) errors.push('verified-intake has a missing, invalid, or future reviewed_at date')
if (!validSources(intake.sources)) errors.push('verified-intake contains an invalid, untyped, or self-referential source')
for (const entity of [...(intake.pokemon || []), ...(intake.locations || [])]) {
  if (!entity.name || !Array.isArray(entity.confirmed_facts) || entity.confirmed_facts.length === 0) {
    errors.push('verified-intake contains an entity without a name or confirmed facts')
  }
  for (const sourceId of entity.source_ids || []) {
    if (!intakeSourceIds.has(sourceId)) errors.push(`verified-intake:${entity.name || 'unknown'} references missing source ${sourceId}`)
  }
}

for (const [type, file, gate] of datasets) {
  for (const record of readJson(file)) {
    const claimedPublishable = publishableStatuses.has(String(record.verification_status || '').toLowerCase())
    if (!claimedPublishable) {
      quarantined += 1
      continue
    }

    const id = record.id || record.slug || record.name || 'unknown'
    if (!validDate(record.verified_at)) errors.push(`${type}:${id} has a missing, invalid, or future verified_at date`)
    if (!validDate(record.updated_at || record.published_at)) errors.push(`${type}:${id} has a missing, invalid, or future review date`)
    if (!record.game_version) errors.push(`${type}:${id} is missing game_version`)
    if (!validSources(record.sources)) errors.push(`${type}:${id} must contain typed, external HTTP(S) evidence sources`)
    if (!gate(record)) errors.push(`${type}:${id} claims a publishable status but fails the shared indexing gate`)
    publishable += 1
  }
}

// Every dated record, including the quarantined ones, has to name a real day.
// A review date stored in epoch seconds and read as milliseconds resolves to
// 1970, which is how a page ends up printing "Updated January 21, 1970", and a
// quarantined page still renders its date even though it stays out of the
// index. The check is fail-closed: an unreadable date is an error, not a
// value to be tolerated.
const datedDatasets = [
  ['guide', 'src/data/guides.json'],
  ['news', 'src/data/news.json'],
  ['pokemon', 'src/data/pokemon.json'],
  ['habitat', 'src/data/habitats.json'],
  ['recipe', 'src/data/recipes.json'],
]
for (const [type, file] of datedDatasets) {
  for (const record of readJson(file)) {
    const id = record.id || record.slug || record.name || 'unknown'
    const dated = [
      ['updated_at', record.updated_at],
      ['published_at', record.published_at],
      ['verified_at', record.verified_at],
    ].filter(([, value]) => value !== undefined && value !== null && value !== '')
    if (dated.length === 0) continue
    for (const [field, value] of dated) {
      if (!isPlausibleReviewDate(value)) {
        errors.push(`${type}:${id} has an implausible ${field} date: ${value}`)
      }
    }
  }
}

// A guide page always prints its review date, so a guide without one is a
// defect even while it is still quarantined.
for (const guide of readJson('src/data/guides.json')) {
  const reviewDate = guide.updated_at || guide.published_at
  if (!reviewDate) errors.push(`guide:${guide.slug} has no review date`)
}

if (errors.length > 0) {
  console.error(`Content evidence validation failed with ${errors.length} issue(s):`)
  errors.forEach((error) => console.error(`- ${error}`))
  process.exit(1)
}

console.log(`Content evidence validation passed: ${publishable} publishable, ${quarantined} quarantined records.`)
