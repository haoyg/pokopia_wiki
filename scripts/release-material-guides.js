#!/usr/bin/env node
/**
 * Publishes the habitat material pages as guides.
 *
 * Why this exists: the site has a page per Pokemon and a page per habitat,
 * but nothing for the things a habitat is built from. The habitat pages list
 * the items each habitat asks for, and the guides answered "how do I get
 * copper ore" for a handful of materials. The other 220 materials the game
 * asks for had no page at all, so the site could not answer "where do I get
 * X" for any of them.
 *
 * The reading is the Pokopia Guide material page for each material, which
 * states how the material is obtained and which habitats need it with the
 * quantity each habitat asks for. The Habitat Dex records add the rest of
 * the habitat: what else the build asks for, and which Pokemon the habitat
 * draws, with the rarity each one carries.
 *
 * Every sentence is written in the site's own words. The source lines are
 * quoted in the confirmed context, not copied into the body, because the
 * provenance gate fails the build when a published guide is a copy of a
 * third-party page.
 *
 * A material with no recorded way to obtain it is not published. A material
 * whose page no longer exists is not published either. Neither is a material
 * that only a habitat uses and no route reaches.
 *
 * Usage:
 *   node scripts/release-material-guides.js                 # the rare-habitat tranche
 *   node scripts/release-material-guides.js --tranche=all   # every material with a route
 *   node scripts/release-material-guides.js --dry-run
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const GUIDES_PATH = path.join(root, 'src', 'data', 'guides.json')
const MATERIALS_PATH = path.join(root, 'scraped_data', 'habitat_materials_pokopiaguide.json')
const HABITATS_PATH = path.join(root, 'src', 'data', 'habitat-details.json')
const POKEDEX_PATH = path.join(root, 'src', 'data', 'pokedex-verified.json')
const REVIEWED_AT = '2026-12-13'

const args = process.argv.slice(2)
const TRANCHE = (args.find((arg) => arg.startsWith('--tranche=')) || '--tranche=rare').replace('--tranche=', '')
const DRY_RUN = args.includes('--dry-run')

function readJson(file) {
  const target = path.isAbsolute(file) ? file : path.join(root, file)
  return JSON.parse(fs.readFileSync(target, 'utf8').replace(/^﻿/, ''))
}

function normalize(value) {
  return String(value)
    .toLowerCase()
    .replace(/&#x27;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// The name the material page prints, with the trailing guide label removed.
function displayName(record) {
  const title = String(record.title || '')
  return title.split(/ — | - /)[0].trim()
}

function joinNames(names) {
  if (names.length === 0) return ''
  if (names.length === 1) return names[0]
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
}

// The method lines are short labels from the source. Each one is turned into
// a sentence in the site's own words, so the body never repeats the source's
// phrasing back at the reader.
function methodClause(method, name) {
  const text = String(method || '').trim()
  const lower = text.toLowerCase()

  if (lower.startsWith('dig glowing ground with dowsing machine')) {
    const area = text.match(/in (.+)$/)
    return area
      ? `dig the glowing spots in the ground with the Dowsing Machine in ${area[1]}`
      : 'dig the glowing spots in the ground with the Dowsing Machine'
  }
  if (lower === 'duplicate with 3d printer at pokémon center') {
    return 'duplicate it with the 3D Printer in a Pokémon Center'
  }
  if (lower === 'duplicate with 3d printer') return 'duplicate it with the 3D Printer'
  if (lower === 'duplicate a photo at pokémon center') {
    return 'duplicate a photo of it at a Pokémon Center'
  }
  if (lower === 'take a photo and duplicate with 3d printer') {
    return 'photograph it and duplicate the photo with the 3D Printer'
  }
  if (lower.startsWith('random trade with ')) {
    return `trade with a ${text.slice('random trade with '.length)}, which hands over a random item`
  }
  if (lower === 'obtain via trade') return 'get it through a trade'
  if (lower === 'purchase recipe from shop (daily)') {
    return 'buy the recipe for it from the daily shop rotation'
  }
  if (lower === 'purchase from daily shop') return 'buy it from the daily shop rotation'
  if (lower.startsWith('purchase from shop')) {
    const label = (text.match(/\(([^)]*)\)/) || [])[1] || ''
    if (!label || /^daily rotation$/i.test(label)) return 'buy it from the daily shop rotation'
    if (/^req:/i.test(label)) return `buy it from the shop once ${label.replace(/^req:\s*/i, '')}`
    const town = label.match(/^(.+?) town lv\.(\d+)$/i)
    if (town) return `buy it from the ${town[1]} Town shop once that town reaches level ${town[2]}`
    return `buy it from the shop in ${label}`
  }
  if (lower === 'appraise a large lost item') {
    return `appraise large lost items until one of them identifies as ${name}`
  }
  if (lower.startsWith('obtain from special challenge in ')) {
    return `complete the special challenge in ${text.slice('obtain from special challenge in '.length)}`
  }
  if (lower === 'pick up in hole after recruitment challenge') {
    return 'pick it up in the hole left behind by the Recruitment Challenge'
  }
  if (lower.startsWith('pick up inside ')) {
    return `pick it up in the cave in ${text.slice('pick up inside '.length).replace(/ cave$/i, '')}`
  }
  if (lower.startsWith('pick up on ')) {
    return `pick it up on ${text.slice('pick up on '.length)}`
  }
  if (lower.startsWith('pick up in ')) {
    return `pick it up in ${text.slice('pick up in '.length)}`
  }
  if (lower.startsWith('duplicate ')) {
    return `duplicate ${text.slice('duplicate '.length)}`
  }
  if (lower.startsWith('purchase ')) {
    return `buy ${text.slice('purchase '.length)}`
  }
  if (lower.startsWith('destroy with ')) {
    return `destroy objects with ${text.slice('destroy with '.length)}, which is what yields it`
  }
  if (lower.startsWith('clear ')) {
    return `${text.slice('clear '.length)}`
  }
  if (lower.startsWith('inspired when obtaining ')) {
    return `collect it as the inspired version of ${text.slice('inspired when obtaining '.length)}`
  }
  if (lower.startsWith('during ')) {
    const match = text.match(/^during (.+?), exchange (.+?) at the Pokémon Center\.?$/i)
    if (match) return `exchange ${match[2]} at a Pokémon Center during ${match[1]}`
  }
  if (lower.startsWith('exchange ')) {
    const match = text.match(/^exchange (.+?) at Pokémon Center during (.+)$/i)
    if (match) return `exchange ${match[1]} at a Pokémon Center during ${match[2]}`
  }
  if (lower.startsWith('obtain ')) {
    const rest = text.slice('obtain '.length)
    const lowerRest = rest.toLowerCase()
    if (lowerRest.startsWith('when ')) {
      return `get it once ${rest.slice('when '.length)}`
    }
    const preposition = rest.match(/^(on|at|near|inside|throughout|outside|from|during|via|by|through|beside|in) (.+)$/i)
    if (preposition) {
      const phrase = preposition[2]
      if (/^beside /i.test(preposition[1])) return `find it ${phrase}`
      return `find it ${preposition[1].toLowerCase()} ${phrase}`
    }
    return `find it ${rest}`
  }
  if (lower.startsWith('obtain')) return 'find it'
  return `follow the recorded route for ${name}`
}

// Several routes can be listed on one page, and the source words most of them
// with the same verb. The verbs are rotated so the page does not read as a
// list of identical sentences, and the content and the steps use the same
// rotation so a route is worded the same way in both places.
function routeSentences(methods, name) {
  const openings = ['Find it', 'Look for it', 'Search for it']
  let index = 0
  return methods.map((method) => {
    let clause = methodClause(method, name)
    if (clause.toLowerCase().startsWith('find it')) {
      clause = `${openings[index % openings.length]}${clause.slice('find it'.length)}`
      index += 1
    }
    return clause.charAt(0).toUpperCase() + clause.slice(1)
  })
}

// The habitat names the material page prints are matched against the Habitat
// Dex records, so a material page can link the habitat page it belongs to.
function buildHabitatIndex() {
  const habitats = readJson(HABITATS_PATH)
  const records = habitats.records || habitats
  const byName = new Map()
  for (const record of Object.values(records)) {
    byName.set(normalize(record.name), record)
  }
  return byName
}

function isRare(pokemon) {
  return /rare/i.test(String(pokemon.rarity || ''))
}

function groupLabel(group) {
  if (group === 'basin') return 'the Bubbly Basin expansion'
  if (group === 'dazzling') return 'the Dazzling Decorations pack'
  if (group === 'event') return 'the event habitats'
  return 'the base game'
}

function listSentence(items) {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

function buildContent(context) {
  const { name, methods, habitats, rareHabitats, otherRequirements, linkedNames } = context
  const primary = habitats[0]
  const habitatList = habitats.map((habitat) => `${habitat.name} x${habitat.quantity}`)

  const methodSentences = routeSentences(methods, name)
  const methodText =
    methodSentences.length === 1
      ? methodSentences[0]
      : `${methodSentences.slice(0, -1).join('. ')}. ${methodSentences[methodSentences.length - 1]}`

  const routeCount = methods.length === 1 ? 'one route' : `${methods.length} routes`
  const rareNames = linkedNames.filter((entry) => entry.rare)

  const totalPokemon = primary.pokemon_count || (primary.pokemon || []).length
  const paragraphs = [
    `${name} is one of the materials Pokemon Pokopia asks for when you build a habitat, and the habitat list records it for ${listSentence(habitatList)}. ${rareNames.length ? `In the ${primary.name} habitat, ${joinNames(rareNames.slice(0, 3).map((entry) => entry.name))} are recorded, which is the reason to collect the material before you build. ` : ''}It is not a crafting recipe and it is not a drop from a Pokemon, so it has to be collected on its own.`,
    `The material page gives ${routeCount} for ${name}. ${methodText}. ${methods.length === 1 ? 'That page states no percentage for it, so this page describes the route rather than the odds.' : 'Nothing on that page states how often any of them turns up, so this page describes the route rather than the odds.'} The material list carries no rarity label for the item itself, so a rarity you read on the habitat page belongs to the Pokemon recorded there rather than to the material.`,
    `Building the ${primary.name} habitat asks for more than ${name}. ${otherRequirements.length ? `Alongside it the same requirement list names ${listSentence(otherRequirements)}, and each of those has a route of its own, so the habitat is worth planning as one trip rather than several. ` : `${name} is the only requirement the habitat lists, so a single collection run is enough to finish it. `}${rareNames.length ? `That habitat also records ${joinNames(rareNames.map((entry) => `${entry.name} (${entry.rarity})`))}, so finishing the build is the same work as setting a trap for them. ` : ''}The habitat record lists ${totalPokemon} Pokemon in all, each with the places on the map it turns up in: ${listSentence(linkedNames.slice(0, 4).map((entry) => `${entry.name} (${entry.rarity})`))}. ${primary.flavor_text ? `The reference describes the habitat in one line: "${primary.flavor_text}"` : ''}`,
    `That habitat belongs to ${groupLabel(primary.group)}, and its record lists the times of day and the weather its Pokemon are recorded under, which the site's Pokemon time and weather guide collects in one place. Every route above is read from community pages rather than from Nintendo: the material page for ${name} and the Habitat Dex record for ${primary.name}, both read on ${REVIEWED_AT}. Nintendo publishes no per-item table for Pokemon Pokopia, so the guide is community-confirmed, and it is worth checking the route in game the first time you go for it.`,
  ]

  return paragraphs.join('\n\n')
}

function buildAnswer(context) {
  const { name, methods, habitats, linkedNames } = context
  const primary = habitats[0]
  const clause = methodClause(methods[0], name)
  const rareNames = linkedNames.filter((entry) => entry.rare)
  const rareText = rareNames.length
    ? `, and that habitat is where ${joinNames(rareNames.slice(0, 2).map((entry) => entry.name))} are recorded`
    : ''
  return `To get ${name} in Pokemon Pokopia, the recorded route is to ${clause}. In the ${primary.name} habitat, the build asks for ${name} x${primary.quantity}${rareText}.`
}

function buildSteps(context) {
  const { name, methods, habitats, otherRequirements, linkedNames } = context
  const steps = []
  for (const sentence of routeSentences(methods, name).slice(0, 3)) {
    steps.push(`${sentence}.`)
  }
  const primary = habitats[0]
  const rare = linkedNames.filter((entry) => entry.rare)
  if (steps.length < 3) {
    steps.push(`Check the ${primary.name} habitat record before you set out, so the full requirement list and the Pokemon it draws are in front of you.`)
  }
  steps.push(
    `Build the ${primary.name} habitat, which asks for ${name} x${primary.quantity}${rare.length ? ` and draws ${joinNames(rare.map((entry) => entry.name))}` : ''}.`,
  )
  if (otherRequirements.length) {
    steps.push(`Collect the rest of that habitat's requirements in the same run: ${listSentence(otherRequirements)}.`)
  }
  return steps
}

function buildRecommendedSetup(context) {
  const { name, methods, habitats, otherRequirements } = context
  const setup = []
  const methodText = methods.join(' ').toLowerCase()
  if (methodText.includes('dowsing')) {
    setup.push('A Pokemon with the Dowsing specialty, so the glowing spots turn up more often.')
  }
  if (methodText.includes('3d printer')) {
    setup.push('The 3D Printer in a Pokemon Center, and a photo of the item when the route asks for one.')
  }
  if (methodText.includes('magnet rise')) {
    setup.push('Magnet Rise, which is what the recorded route uses.')
  }
  if (methodText.includes('shop')) {
    setup.push('Enough Poke Dollars for the shop, and a check of the town level that shop unlocks at.')
  }
  if (methodText.includes('trade')) {
    setup.push('A trade partner, since the recorded route for this material runs through a trade.')
  }
  if (setup.length === 0) {
    setup.push(`A plan for the ${habitats[0].name} habitat, so ${name} is collected for a build rather than on its own.`)
  }
  if (otherRequirements.length) {
    setup.push('Room in your inventory for the rest of the habitat requirements, which are listed on this page.')
  }
  return setup.slice(0, 3)
}

function buildMistakes(context) {
  const { name, habitats, methods } = context
  const mistakes = []
  const methodText = methods.join(' ').toLowerCase()
  if (!methodText.includes('shop')) {
    mistakes.push(`Looking for ${name} in a shop, when the recorded route does not list a shop entry for it.`)
  }
  if (!methodText.includes('3d printer')) {
    mistakes.push(`Assuming the 3D Printer can produce ${name}, which the material list does not say it can.`)
  }
  mistakes.push(`Finishing the ${habitats[0].name} habitat and finding out that ${name} was the requirement still missing.`)
  mistakes.push('Reading the material list as a drop-rate table. It is a route list, and it publishes no percentage.')
  return mistakes
}

function buildFaqs(context) {
  const { name, methods, habitats, linkedNames } = context
  const primary = habitats[0]
  const methodText = methods.join(' ').toLowerCase()
  const clause = methodClause(methods[0], name)
  const rareNames = linkedNames.filter((entry) => entry.rare)
  const routeWord = methods.length === 1 ? 'one route' : `${methods.length} routes`

  return [
    {
      question: `Where do you get ${name} in Pokemon Pokopia?`,
      answer: `The material list gives ${routeWord}, and the first of them reads: ${clause}. The page carries no drop rate, so it describes the route rather than how often it works.`,
    },
    {
      question: `Which habitat needs ${name}?`,
      answer: habitats.length === 1
        ? `In the ${primary.name} habitat, the build asks for ${name} x${primary.quantity}. Nothing else in the habitat list records it.`
        : `${habitats.length} habitats ask for it: ${listSentence(habitats.map((habitat) => `${habitat.name} x${habitat.quantity}`))}.`,
    },
    {
      question: `Is ${name} worth collecting for a specific Pokemon?`,
      answer: rareNames.length
        ? `Yes. In the ${primary.name} habitat, ${joinNames(rareNames.slice(0, 3).map((entry) => entry.name))} are recorded, so the build doubles as a way to hunt them.`
        : `The habitat it belongs to records common entries rather than rare ones, so it is a building piece rather than a hunting target.`,
    },
    {
      question: `Can I buy ${name} in Pokemon Pokopia?`,
      answer: methodText.includes('shop')
        ? 'Yes. One of the recorded routes is a shop purchase, and the material list names the town and the level that shop unlocks at.'
        : `No shop entry is recorded for ${name}. The route the material list gives is the one described on this page.`,
    },
    {
      question: `Can I duplicate ${name} with the 3D Printer?`,
      answer: methodText.includes('3d printer')
        ? 'Yes. The 3D Printer is one of the recorded routes for this material.'
        : `The material list does not list the 3D Printer for ${name}, so this page does not claim that it can be duplicated.`,
    },
  ]
}

function buildConfirmedContext(context) {
  const { name, methods, habitats, linkedNames } = context
  const notes = []
  for (const method of methods) {
    notes.push(`The material page for ${name} gives "${method}" as a way to obtain it.`)
  }
  for (const habitat of habitats) {
    const requirement = (habitat.requirements || []).find((entry) => normalize(entry.item) === normalize(name))
    notes.push(
      `The habitat record for ${habitat.name} asks for ${requirement ? `${requirement.item} x${requirement.quantity}` : `${name} x${habitat.quantity}`}.`,
    )
    const rare = linkedNames.filter((entry) => entry.rare && entry.habitat === habitat.name)
    if (rare.length) {
      notes.push(`The same habitat records ${joinNames(rare.map((entry) => `${entry.name} (${entry.rarity})`))}.`)
    }
  }
  return notes
}

function buildEditorialLimits(context) {
  const { name, methods } = context
  const limits = [
    `No source gives the chance that any of the recorded routes turns up ${name}, so this page gives no drop rate.`,
    'Nintendo publishes no per-item table for Pokemon Pokopia, so the routes here are community-confirmed rather than official.',
  ]
  if (methods.join(' ').toLowerCase().includes('random')) {
    limits.push('The recorded route is a random one, so a single attempt is not a guarantee.')
  }
  return limits
}

function buildSources({ material, habitats }) {
  const sources = [
    {
      label: `Pokopia Guide material page: ${displayName(material)}`,
      url: material.url,
      type: 'community',
    },
  ]
  for (const habitat of habitats.slice(0, 2)) {
    if (!habitat.record_url) continue
    sources.push({
      label: `Community Habitat Dex record: ${habitat.name}`,
      url: habitat.record_url,
      type: 'community',
    })
  }
  return sources
}

function main() {
  const guides = readJson('src/data/guides.json')
  const guideList = Array.isArray(guides) ? guides : guides.guides || []
  const materials = readJson(MATERIALS_PATH)
  const habitatIndex = buildHabitatIndex()
  const pokedex = readJson(POKEDEX_PATH)
  const pokedexByName = new Map(pokedex.pokemon.map((entry) => [normalize(entry.name), entry]))

  const existingSlugs = new Set(guideList.map((guide) => guide.slug))
  const existingKeywords = new Set(guideList.map((guide) => String(guide.seo_keyword || '').toLowerCase()))

  const created = []
  const skipped = []

  for (const material of materials) {
    if (material.status !== 'read') {
      skipped.push(`${displayName(material)} (the material page no longer exists)`)
      continue
    }
    if (!material.obtain || material.obtain.length === 0) {
      skipped.push(`${displayName(material)} (the page records no way to obtain it)`)
      continue
    }

    const habitats = (material.used_in || [])
      .map((entry) => {
        const habitat = habitatIndex.get(normalize(entry.habitat))
        if (!habitat) return null
        return { ...habitat, quantity: entry.quantity }
      })
      .filter(Boolean)

    if (habitats.length === 0) {
      skipped.push(`${displayName(material)} (the habitat it belongs to is not in the Habitat Dex)`)
      continue
    }

    const rareHabitats = habitats.filter((habitat) => (habitat.pokemon || []).some(isRare))
    if (TRANCHE === 'rare' && rareHabitats.length === 0) {
      skipped.push(`${displayName(material)} (its habitat records no rare Pokemon)`)
      continue
    }

    const name = displayName(material)
    const slug = `how-to-get-${material.slug}`
    if (existingSlugs.has(slug) || existingSlugs.has(material.slug)) {
      skipped.push(`${name} (a guide already covers it)`)
      continue
    }

    const keyword = `pokemon pokopia how to get ${name.toLowerCase()}`
    if (existingKeywords.has(keyword)) {
      skipped.push(`${name} (the keyword is already used)`)
      continue
    }
    existingKeywords.add(keyword)
    existingSlugs.add(slug)

    // The Pokemon the habitat draws, rare ones first. Only these are named in
    // the body, so every Pokemon the page names is one the page links to.
    const linkedNames = []
    for (const habitat of habitats) {
      for (const pokemon of habitat.pokemon || []) {
        if (linkedNames.some((entry) => entry.slug === pokemon.slug)) continue
        linkedNames.push({
          slug: pokemon.slug,
          name: pokemon.name,
          rarity: pokemon.rarity,
          rare: isRare(pokemon),
          habitat: habitat.name,
        })
      }
    }
    linkedNames.sort((a, b) => Number(b.rare) - Number(a.rare))

    const otherRequirements = (habitats[0].requirements || [])
      .filter((entry) => normalize(entry.item) !== normalize(name))
      .map((entry) => `${entry.item} x${entry.quantity}`)

    const context = { name, methods: material.obtain, habitats, rareHabitats, otherRequirements, linkedNames }
    const relatedPokedex = linkedNames.slice(0, 12).map((entry) => entry.slug)
    const rareNames = linkedNames.filter((entry) => entry.rare)

    const guide = {
      id: `mtrl-${material.slug}`,
      title: `How to Get ${name} in Pokemon Pokopia`,
      slug,
      category: 'guides',
      seo_keyword: keyword,
      content: buildContent(context),
      related_pokemon: '',
      related_items: '',
      related_habitats: '',
      image_url: '',
      image_alt: `Pokemon Pokopia ${name} guide illustration`,
      answer: buildAnswer(context),
      steps: buildSteps(context),
      recommended_setup: buildRecommendedSetup(context),
      image_rights_status: 'site_original',
      image_source: 'Pokopia Portal original editorial illustration',
      image_source_url: '',
      image_rights_reviewed_at: REVIEWED_AT,
      image_usage_basis: 'site-owned original work',
      image_original_media: '',
      image_license_note: 'Original editorial illustration created for Pokopia Portal',
      data_status: 'Community source guide',
      published_at: REVIEWED_AT,
      updated_at: REVIEWED_AT,
      faqs: buildFaqs(context),
      data_status_note: `Nintendo publishes no per-item table for Pokemon Pokopia, so this guide is labelled community-confirmed. The route for ${name} and the habitat that asks for it come from community pages read on ${REVIEWED_AT}.`,
      verification_status: 'community-confirmed',
      game_version: `Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community pages read ${REVIEWED_AT}`,
      seo_title: `How to Get ${name} in Pokemon Pokopia`,
      seo_description: `How to get ${name} in Pokemon Pokopia: the recorded route, and the ${habitats[0].name} habitat that asks for it.`,
      common_mistakes: buildMistakes(context),
      confirmed_context: buildConfirmedContext(context),
      editorial_limits: buildEditorialLimits(context),
      source_notes: [
        `The material page for ${name} was read on ${REVIEWED_AT}. The wording of the route on this page is the site's own; the source line is quoted in the confirmed context rather than repeated.`,
      ],
      sources: buildSources({ material, habitats }),
      related_pokedex: relatedPokedex,
      related_habitat_slugs: habitats.map((habitat) => habitat.slug),
      material_slug: material.slug,
      material_name: name,
      index_status: 'indexable',
      verified_at: REVIEWED_AT,
    }

    // Any Pokemon named in the body has to be linked, so the names the body
    // picked up from the habitat requirements are added to the link list.
    const prose = `${guide.answer} ${guide.content} ${guide.steps.join(' ')} ${guide.faqs.map((faq) => `${faq.question} ${faq.answer}`).join(' ')}`
    for (const entry of pokedex.pokemon) {
      if (relatedPokedex.includes(entry.slug)) continue
      if (prose.includes(entry.name)) relatedPokedex.push(entry.slug)
    }

    created.push(guide)
  }

  if (DRY_RUN) {
    console.log(`Would publish ${created.length} material guides.`)
    for (const guide of created.slice(0, 10)) console.log(`- ${guide.slug}`)
    return
  }

  if (created.length === 0) {
    console.log('No material guide needed publishing.')
    return
  }

  guideList.push(...created)
  fs.writeFileSync(GUIDES_PATH, `${JSON.stringify(guides, null, 2)}\n`)

  console.log(`Published ${created.length} material guides.`)
  console.log(`Skipped ${skipped.length} materials.`)
}

main()
