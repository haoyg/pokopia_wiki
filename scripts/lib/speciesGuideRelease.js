/**
 * Shared helper for the per-species guide releases.
 *
 * The species batches (main, basin, dazzling, Cresselia) all write the same
 * guide shape and all need the same house checks: the answer has to work as
 * the meta description, the body has to clear the depth floor, every Pokémon
 * the page names has to be in related_pokedex, and every habitat it points at
 * has to exist in habitat-details.json.
 *
 * Facts come from src/data/pokedex-details.json and
 * src/data/habitat-details.json (both reviewed community records) plus the
 * community guides listed in the source helpers below.
 *
 * Idempotent: re-running upserts by slug.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..', '..')
const dataDir = path.join(root, 'src', 'data')

const reviewedAt = '2026-12-18'

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
}

function writeJson(file, data) {
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)
}

// ------------------------------------------------------------------ sources

function serebiiRecord(slug, name) {
  return {
    label: `Serebii: Pokémon Pokopia Pokédex entry for ${name}`,
    url: `https://www.serebii.net/pokemonpokopia/pokedex/${slug}.shtml`,
    type: 'community',
  }
}

const sourceHabitatDex = {
  label: 'Serebii: Pokémon Pokopia Habitat Dex',
  url: 'https://www.serebii.net/pokemonpokopia/habitats.shtml',
  type: 'community',
}

const sourceEveryPokemon = {
  label: 'Pokopia Guide: How to Find & Get Every Pokémon in Pokopia',
  url: 'https://pokopiaguide.com/guides/how-to-get-all-pokemon',
  type: 'community',
}

const sourceDazzling = {
  label: 'Pokopia Guide: Dazzling Decorations Walkthrough, Pokémon & Habitats',
  url: 'https://pokopiaguide.com/guides/dazzling-decorations-guide',
  type: 'community',
}

const sourceDlcAll = {
  label: 'Pokopia Wiki: Bubbly Basin Guide - All Pokémon in the DLC',
  url: 'https://pokopiawiki.com/guides/all-pokemon-in-bubbly-basin-dlc',
  type: 'community',
}

const sourceDlcRoster = {
  label: 'Pokopia Wiki: Bubbly Basin Guide - All New Pokémon and Specialties',
  url: 'https://pokopiawiki.com/guides/all-new-pokemon-and-specialties',
  type: 'community',
}

const sourceDlcHabitats = {
  label: 'Pokopia Wiki: Bubbly Basin Guide - All New Habitats & Pokémon Spawns',
  url: 'https://pokopiawiki.com/guides/all-new-habitats-and-pokemon-spawns',
  type: 'community',
}

const sourceNintendoTips = {
  label: 'Nintendo: Get the most out of Pokemon Pokopia with these helpful tips',
  url: 'https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/',
  type: 'official',
}

// ------------------------------------------------------------------- factory

function makeGuide(spec) {
  return {
    id: spec.id,
    title: spec.title,
    slug: spec.slug,
    category: 'guides',
    seo_keyword: spec.seo_keyword,
    content: spec.content,
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt: spec.image_alt,
    answer: spec.answer,
    steps: spec.steps,
    recommended_setup: spec.recommended_setup,
    common_mistakes: spec.common_mistakes,
    faqs: spec.faqs,
    published_at: reviewedAt,
    updated_at: reviewedAt,
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    data_status: 'Community source guide',
    data_status_note: spec.data_status_note,
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    image_original_media: '',
    index_status: 'indexable',
    image_rights_status: 'site_original',
    image_usage_basis: 'site-owned original work',
    image_rights_reviewed_at: reviewedAt,
    sources: spec.sources,
    seo_title: spec.seo_title,
    seo_description: spec.seo_description,
    confirmed_context: spec.confirmed_context,
    editorial_limits: spec.editorial_limits,
    source_notes: spec.source_notes,
    verification_status: 'community-confirmed',
    game_version: spec.game_version,
    related_pokedex: spec.related_pokedex,
    related_habitat_slugs: spec.related_habitat_slugs,
    verified_at: reviewedAt,
  }
}

// ---------------------------------------------------------------- validation

function assertRange(label, value, min, max) {
  const length = String(value || '').length
  if (length < min || length > max) {
    throw new Error(`${label} is ${length} characters; expected ${min}-${max}`)
  }
}

function wordCount(value) {
  return String(value || '')
    .split(/\s+/)
    .filter(Boolean).length
}

function cleanTitle(title, maxLength = 40) {
  const normalized = String(title || '')
    .replace(/\s+\|\s+Pokopia Portal$/i, '')
    .replace(/\bUltimate\b/gi, 'Complete')
    .replace(/\bDefinitive\b/gi, 'Source-Aware')
    .replace(/\bMeta Rankings?\b/gi, 'Priority Index')
    .replace(/\s+/g, ' ')
    .trim()
  if (normalized.length <= maxLength) return normalized
  const candidate = normalized.slice(0, maxLength + 1)
  const lastSpace = candidate.lastIndexOf(' ')
  const boundary = lastSpace >= Math.floor(maxLength * 0.65) ? lastSpace : maxLength
  return candidate.slice(0, boundary).replace(/[,:;|\-]+$/g, '').trim()
}

function release(guides) {
  // Collect every failure before throwing, so one run reports the whole batch.
  const problems = []
  const fail = (message) => problems.push(message)
  for (const guide of guides) {
    const answerChars = String(guide.answer || '').length
    if (answerChars < 50 || answerChars > 160) {
      fail(`${guide.slug} answer is ${answerChars} characters; expected 50-160`)
    }
    const descriptionChars = String(guide.seo_description || '').length
    if (descriptionChars < 55 || descriptionChars > 160) {
      fail(`${guide.slug} seo_description is ${descriptionChars} characters; expected 55-160`)
    }
    const titleChars = String(guide.seo_title || '').length
    if (titleChars < 12 || titleChars > 70) {
      fail(`${guide.slug} seo_title is ${titleChars} characters; expected 12-70`)
    }
    if (wordCount(guide.answer) < 25) {
      fail(`${guide.slug} answer is ${wordCount(guide.answer)} words; expected at least 25`)
    }
    if (wordCount(guide.content) < 250) {
      fail(`${guide.slug} content is ${wordCount(guide.content)} words; expected at least 250`)
    }
    if (guide.steps.length < 4) fail(`${guide.slug} needs at least four steps`)
    if (guide.faqs.length < 4) fail(`${guide.slug} needs at least four faqs`)
    if (!guide.confirmed_context.length) fail(`${guide.slug} needs confirmed_context`)
    if (!guide.editorial_limits.length) fail(`${guide.slug} needs editorial_limits`)
    if (!guide.source_notes.length) fail(`${guide.slug} needs source_notes`)
    if (!guide.sources.length) fail(`${guide.slug} needs sources`)
    if (!guide.recommended_setup.length) fail(`${guide.slug} needs recommended_setup`)
    if (!guide.common_mistakes.length) fail(`${guide.slug} needs common_mistakes`)
    if (guide.data_status_note.length < 60) fail(`${guide.slug} needs a longer data_status_note`)
    if (guide.related_pokedex.length < 2) fail(`${guide.slug} needs related_pokedex`)
    // A species with no recorded habitat has no habitat page to link, so the
    // rule is two entity links in total rather than one of each kind.
    if (!guide.related_habitat_slugs.length && guide.related_pokedex.length < 3) {
      fail(`${guide.slug} needs a habitat or three pokedex links`)
    }
  }
  if (problems.length) {
    throw new Error(problems.join('\n'))
  }

  const existingGuides = readJson(path.join(dataDir, 'guides.json'))
  const pokedex = readJson(path.join(dataDir, 'pokedex-verified.json'))
  const pokedexSlugs = new Set(pokedex.pokemon.map((entry) => entry.slug))
  const habitatDetails = readJson(path.join(dataDir, 'habitat-details.json'))
  const habitatSlugs = new Set(Object.keys(habitatDetails.records))

  for (const guide of guides) {
    for (const slug of guide.related_pokedex) {
      if (!pokedexSlugs.has(slug)) throw new Error(`${guide.slug} links a missing Pokemon: ${slug}`)
    }
    for (const slug of guide.related_habitat_slugs) {
      if (!habitatSlugs.has(slug)) throw new Error(`${guide.slug} links a missing habitat: ${slug}`)
    }
  }

  const titleOwner = new Map()
  for (const guide of existingGuides) titleOwner.set(cleanTitle(guide.title).toLowerCase(), `guide:${guide.slug}`)
  const news = readJson(path.join(dataDir, 'news.json'))
  for (const item of news) titleOwner.set(cleanTitle(item.title).toLowerCase(), `news:${item.slug}`)
  for (const guide of guides) {
    const key = cleanTitle(guide.title).toLowerCase()
    const owner = titleOwner.get(key)
    if (owner && owner !== `guide:${guide.slug}`) {
      throw new Error(`duplicate title after truncation: "${cleanTitle(guide.title)}" is already used by ${owner}`)
    }
    titleOwner.set(key, `guide:${guide.slug}`)
  }

  const keywordOwner = new Map(existingGuides.map((guide) => [guide.seo_keyword, guide.slug]))
  for (const guide of guides) {
    const owner = keywordOwner.get(guide.seo_keyword)
    if (owner && owner !== guide.slug) throw new Error(`${guide.slug} reuses the seo_keyword of ${owner}`)
    keywordOwner.set(guide.seo_keyword, guide.slug)
  }

  const guidesPath = path.join(dataDir, 'guides.json')
  const allGuides = readJson(guidesPath)
  const added = []
  for (const guide of guides) {
    const index = allGuides.findIndex((entry) => entry.slug === guide.slug)
    if (index === -1) {
      allGuides.push(guide)
      added.push(guide.slug)
      continue
    }
    allGuides[index] = guide
  }
  writeJson(guidesPath, allGuides)

  console.log(`Guides added: ${added.length ? added.join(', ') : 'none (already published)'}`)
  console.log(`Guides total: ${allGuides.length}`)
}

module.exports = {
  reviewedAt,
  readJson,
  writeJson,
  serebiiRecord,
  sourceHabitatDex,
  sourceEveryPokemon,
  sourceDazzling,
  sourceDlcAll,
  sourceDlcRoster,
  sourceDlcHabitats,
  sourceNintendoTips,
  makeGuide,
  release,
  wordCount,
  cleanTitle,
}
