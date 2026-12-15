const fs = require('fs')
const path = require('path')
const {
  isIndexableDatabaseEntry,
  isIndexableGuide,
} = require('./lib/indexing')
const { pokedexDetailDescription, pokedexDetailTitle } = require('./lib/pokedexDetails')
const { habitatDetailDescription, habitatDetailTitle } = require('./lib/habitatDetails')
const { reviewDateOnly } = require('./lib/dates')

const root = path.join(__dirname, '..')

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8').replace(/^\uFEFF/, ''))
}

function writeJson(file, data) {
  const filePath = path.join(root, file)
  const nextContent = `${JSON.stringify(data, null, 2)}\n`
  if (fs.existsSync(filePath) && fs.readFileSync(filePath, 'utf8') === nextContent) return
  fs.writeFileSync(filePath, nextContent)
}

function csv(value) {
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

function text(value, maxLength = 180) {
  const normalized = String(value || '').replace(/\s+/g, ' ').trim()
  if (normalized.length <= maxLength) return normalized
  return `${normalized.slice(0, maxLength - 3).trim()}...`
}

// A review date can be stored as a calendar day or as an epoch timestamp. The
// shared helper resolves both to the same "YYYY-MM-DD" day the guide page
// renders, so the search result never disagrees with the page it links to.
function dateOnly(value) {
  return reviewDateOnly(value)
}

function entry({
  id,
  type,
  title,
  href,
  description,
  meta,
  status,
  source = null,
  updatedAt = null,
  priority = 50,
  keywords = '',
}) {
  return {
    id,
    type,
    title,
    href,
    description: text(description, 220),
    meta,
    status,
    source,
    updatedAt,
    priority,
    keywords: [title, description, meta, status, keywords].filter(Boolean).join(' '),
  }
}

const guides = readJson('src/data/guides.json')
const habitats = readJson('src/data/habitats.json')
const habitatDetails = readJson('src/data/habitat-details.json')
const news = readJson('src/data/news.json')
const pokemon = readJson('src/data/pokemon.json')
const recipes = readJson('src/data/recipes.json')
const official = readJson('src/data/official.json')
const verifiedPokedex = readJson('src/data/pokedex-verified.json')
const pokedexTags = readJson('src/data/pokedex-tags.json')

const habitatById = new Map(habitats.map((item) => [item.id, item]))
const pokedexBySlug = new Map(verifiedPokedex.pokemon.map((item) => [item.slug, item]))
const pokedexDetails = readJson('src/data/pokedex-details.json')
const detailRecords = pokedexDetails.records || {}
const habitatDetailRecords = habitatDetails.records || {}
// The restricted times and weather the Habitat Dex prints for a Pokémon, so
// that a search for a night or a rain Pokémon finds the record. A cell that
// lists every option records no restriction and adds nothing here.
const pokedexWindowKeywords = new Map()
for (const habitat of Object.values(habitatDetailRecords)) {
  for (const entry of habitat.pokemon || []) {
    const words = []
    if (entry.time && entry.time.length > 0 && entry.time.length < 4) {
      words.push(...entry.time.map((value) => `${value} only`))
    }
    if (entry.weather && entry.weather.length > 0 && entry.weather.length < 3) {
      words.push(...entry.weather.map((value) => `${value} only`))
    }
    if (!pokedexWindowKeywords.has(entry.slug)) pokedexWindowKeywords.set(entry.slug, new Set())
    const set = pokedexWindowKeywords.get(entry.slug)
    for (const word of words) set.add(word)
  }
}
// A habitat is published when it carries its own source, review date and
// the Pokémon the reference lists for it.
const habitatGroupOrder = ['main', 'basin', 'dazzling', 'event']
const publishedHabitatDetails = Object.values(habitatDetailRecords)
  .filter((habitat) => habitat.record_url && habitat.reviewed_at && habitat.pokemon_count > 0)
  .sort((a, b) => {
    const rank = (group) => {
      const index = habitatGroupOrder.indexOf(group)
      return index < 0 ? habitatGroupOrder.length : index
    }
    if (a.group !== b.group) return rank(a.group) - rank(b.group)
    return a.no - b.no
  })
// A record can be published as a detail page when it carries its own
// evidence: the per-Pokémon reading with a source and a review date, or the
// reviewed acquisition and variant notes.
const publishedPokedexDetails = verifiedPokedex.pokemon.filter(
  (item) => (detailRecords[item.slug] && detailRecords[item.slug].record_url) || item.acquisition || item.variants?.length,
)
const redirectedNewsSlugs = new Set(readJson('src/data/redirected-news.json').slugs)

// The guide index is split into numbered pages. Every page after the first is
// its own page, so each one needs its own search entry.
const hubPageSize = readJson('src/data/hub-pagination.json').pageSize
const indexableGuides = guides.filter(isIndexableGuide)
const guideIndexPageCount = Math.ceil(indexableGuides.length / hubPageSize)
const guideIndexPages = Array.from({ length: Math.max(0, guideIndexPageCount - 1) }, (_, index) => {
  const page = index + 2
  const slice = indexableGuides.slice((page - 1) * hubPageSize, page * hubPageSize)
  const updatedAt = slice
    .map((guide) => dateOnly(guide.updated_at || guide.published_at))
    .filter(Boolean)
    .sort()
    .pop()
  return { page, updatedAt: updatedAt || null }
})

// The habitat index is split into numbered pages as well.
const habitatIndexPageCount = Math.ceil(publishedHabitatDetails.length / hubPageSize)
const habitatIndexPages = Array.from({ length: Math.max(0, habitatIndexPageCount - 1) }, (_, index) => {
  const page = index + 2
  const slice = publishedHabitatDetails.slice((page - 1) * hubPageSize, page * hubPageSize)
  const updatedAt = slice
    .map((habitat) => dateOnly(habitat.reviewed_at))
    .filter(Boolean)
    .sort()
    .pop()
  return { page, updatedAt: updatedAt || null }
})

const staticEntries = [
  entry({
    id: 'verified-pokedex',
    type: 'Pokemon',
    title: 'Pokopia Pokédex — Verified Pokémon, Habitats & Specialties',
    href: '/pokedex',
    description: `Browse ${verifiedPokedex.scope.reviewed_here} source-checked Pokopia Pokémon with types, specialties, and habitat requirements.`,
    meta: 'Verified Pokédex',
    status: 'Community-confirmed records',
    updatedAt: verifiedPokedex.reviewed_at,
    priority: 98,
    keywords: verifiedPokedex.pokemon.map((pokemon) => pokemon.name).join(' '),
  }),
  entry({
    id: 'official-hub',
    type: 'Official',
    title: 'Pokopia Official Info Hub',
    href: '/official',
    description: 'Confirmed Pokopia release, gameplay, multiplayer, beginner tips, and official source context pages.',
    meta: 'Official hub',
    status: 'Official source hub',
    priority: 96,
    keywords: 'release gameplay multiplayer beginner tips source roundup',
  }),
  entry({
    id: 'news-hub',
    type: 'News',
    title: 'Pokopia News and Source Updates',
    href: '/news',
    description: 'Official source roundups, trailer notes, update tracking, and site transparency posts for Pokopia.',
    meta: 'News hub',
    status: 'Source update hub',
    priority: 88,
    keywords: 'news source updates event tracker',
  }),
  entry({
    id: 'guides-hub',
    type: 'Guide',
    title: 'Pokopia Guides Hub',
    href: '/guides',
    description: 'Published Pokopia route guides, official context, walkthroughs, and planning links.',
    meta: 'Guide hub',
    status: 'Source-backed guide hub',
    priority: 88,
    keywords: 'guides routes walkthroughs source backed editorial guide',
  }),
  entry({
    id: 'features-hub',
    type: 'Feature',
    title: 'Pokopia Features and Official Context',
    href: '/features',
    description: 'Source-aware features for cozy players, creative play, friendship requests, and system analysis.',
    meta: 'Feature hub',
    status: 'Source-aware feature hub',
    priority: 84,
    keywords: 'features animal crossing creative play friendship requests',
  }),
  entry({
    id: 'pokemon-database-hub',
    type: 'Pokemon',
    title: 'Pokopia Pokemon Database',
    href: '/wiki/pokemon',
    description: 'Browse Pokopia Pokemon entries by type, rarity, habitat, favorite food, drops, specialty, and route role.',
    meta: 'Pokemon database hub',
    status: 'Reviewed database hub',
    priority: 82,
  }),
  entry({
    id: 'habitat-database-hub',
    type: 'Habitat',
    title: 'Pokopia Habitat List — Every Habitat and Its Pokémon',
    href: '/habitat',
    description: 'Every habitat in the community Pokopia Habitat Dex, with the items it is built from, the Pokémon recorded for it, their rarity and the times and weather the reference gives.',
    meta: 'Habitat index',
    status: 'Community habitat index',
    source: 'Serebii — Pokémon Pokopia Habitat Dex',
    updatedAt: habitatDetails.reviewed_at,
    priority: 80,
  }),
  entry({
    id: 'recipe-database-hub',
    type: 'Recipe',
    title: 'Pokopia Recipe Cookbook and Buff Notes',
    href: '/wiki/recipe',
    description: 'Compare Pokopia recipes by ingredients, buff effect, duration, rarity, route timing, and best use.',
    meta: 'Recipe database hub',
    status: 'Reviewed database hub',
    priority: 78,
  }),
  entry({
    id: 'tools',
    type: 'Tool',
    title: 'Pokopia Tools and Route Planners',
    href: '/tools',
    description: 'Planning hub for Pokopia recipe comparison, habitat routes, team drafts, and spawn tracking.',
    meta: 'Planning hub',
    status: 'Interactive planning tool',
    priority: 82,
  }),
  ...[
    ['recipe-calculator', 'Pokopia Recipe Calculator', '/tools/recipe-calculator', 'Compare recipes by route goal, rarity, buff timing, common mistakes, related Pokemon, and habitat support.'],
    ['habitat-planner', 'Pokopia Habitat Planner', '/tools/habitat-planner', 'Plan habitat routes by goal, player level, difficulty, weather, recipe support, Pokemon spawns, and guide links.'],
    ['team-builder', 'Pokopia Team Builder', '/tools/team-builder', 'Build team drafts by goal, role, type coverage, recipe support, habitat routes, Pokemon links, and related guides.'],
    ['spawn-tracker', 'Pokopia Spawn Tracker', '/tools/spawn-tracker', 'Track Pokemon spawn conditions by habitat, weather, time, rarity, food, drops, type, and related route pages.'],
  ].map(([id, title, href, description]) => entry({
    id,
    type: 'Tool',
    title,
    href,
    description,
    meta: 'Planning tool',
    status: 'Interactive planning tool',
    priority: 86,
  })),
  ...[
    ['creative-play-ideas', 'Pokopia Creative Play Ideas', '/features/creative-play-ideas', 'Safe Pokopia creative play ideas for building challenges, recipe workshops, habitat themes, and community-friendly routes.'],
    ['friendship-requests-tracker', 'Pokopia Friendship and Requests Tracker', '/features/friendship-requests-tracker', 'A source-aware tracker for Pokopia befriended Pokemon, requests, visits, and relationship mechanics.'],
    ['weekly-event-tracker', 'Pokopia Weekly Event Tracker', '/news/weekly-event-tracker', 'A source-aware Pokopia weekly event tracker that separates confirmed official updates, topics to recheck, and archived information.'],
    ['pokopia-animal-crossing', 'Pokopia vs Animal Crossing', '/features/pokopia-animal-crossing', 'A source-aware comparison for cozy game players, separating confirmed Pokopia systems from broader life-sim expectations.'],
    ['meta-analysis', 'Pokemon Pokopia Confirmed Systems Analysis', '/features/meta-analysis', 'Editorial analysis of officially confirmed Pokemon Pokopia systems, including Ditto, moves, crafting, food, multiplayer, and beginner routines.'],
    ['pokopia-guide-app', 'Pokopia Guide App — Pokopia Wiki and Planning Tools', '/features/pokopia-guide-app', 'Pokopia Cloud is a structured free guide app for Pokopia players. Browse the Pokemon database, habitat routes, recipes, and planning tools in any browser on phone or desktop.'],
  ].map(([id, title, href, description]) => entry({
    id,
    type: 'Feature',
    title,
    href,
    description,
    meta: 'Source-aware feature',
    status: 'Source-aware feature',
    priority: 84,
  })),
  entry({
    id: 'tags-hub',
    type: 'Pokemon',
    title: 'Browse Pokemon by Type and Specialty',
    href: '/tags',
    description: 'Browse Pokopia Pokemon by type and by specialty, using the source-checked Pokédex. Every list links to verified entries instead of invented rarity tiers or editorial roles.',
    meta: 'Verified Pokédex filters',
    status: 'Verified Pokédex index',
    priority: 82,
    keywords: 'type specialty tags filter fire water grass trade burn trade grow gather search',
  }),
  entry({
    id: 'tier-list',
    type: 'Pokemon',
    title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    href: '/tier-list',
    description: 'Pokopia has no official competitive tier list. This index groups every source-checked Pokémon by type and specialty, with links to the verified Pokédex instead of invented rankings.',
    meta: 'Verified Pokédex index',
    status: 'Verified Pokédex index',
    updatedAt: verifiedPokedex.reviewed_at,
    priority: 82,
    keywords: 'tier list ranking types specialties priority index pokedex',
  }),
  ...[
    ['editorial-policy', 'Editorial Policy', '/editorial-policy', 'How Pokopia Portal reviews source-backed pages, guide advice, AI drafts, and corrections.'],
    ['source-policy', 'Source Policy', '/source-policy', 'How Pokopia Portal ranks official sources, third-party references, screenshots, submissions, and unsupported claims.'],
    ['corrections', 'Corrections', '/corrections', 'How to report outdated Pokopia Portal information, source issues, image attribution problems, and unclear guide advice.'],
  ].map(([id, title, href, description]) => entry({
    id,
    type: 'Trust',
    title,
    href,
    description,
    meta: 'Trust policy',
    status: 'Review process page',
    priority: 58,
  })),
]

const quarantinedStaticHrefs = new Set([
  '/wiki/pokemon',
  '/wiki/recipe',
  '/tools',
  '/tools/recipe-calculator',
  '/tools/habitat-planner',
  '/tools/team-builder',
  '/tools/spawn-tracker',
])

const index = [
  ...staticEntries.filter((item) => !quarantinedStaticHrefs.has(item.href)),
  ...publishedPokedexDetails.map((item) => {
    const detail = detailRecords[item.slug] || {}
    const specialty = detail.specialty && detail.specialty.length ? detail.specialty : item.specialties
    const habitats = detail.habitats && detail.habitats.length ? detail.habitats : item.habitats
    return entry({
      id: `verified-pokedex-${item.slug}`,
      type: 'Pokemon',
      title: pokedexDetailTitle(item),
      href: `/pokedex/${item.slug}`,
      description: pokedexDetailDescription(item, detail),
      meta: `Pokopia #${String(item.number).padStart(3, '0')} / National #${String(item.national_dex).padStart(4, '0')}`,
      status: 'Source-checked Pokédex detail',
      source: [detail.record_url, ...verifiedPokedex.sources.map((source) => source.url)]
        .filter(Boolean)
        .join('; '),
      updatedAt: detail.reviewed_at || verifiedPokedex.reviewed_at,
      priority: 90,
      keywords: [
        item.name,
        item.types,
        specialty,
        habitats,
        detail.ideal_habitat,
        detail.rarity,
        detail.locations,
        detail.favorites,
        item.acquisition,
        item.variants?.map((variant) => `${variant.name} ${variant.specialties.join(' ')} ${variant.habitats.join(' ')}`).join(' '),
        [...(pokedexWindowKeywords.get(item.slug) || [])],
      ].flat().filter(Boolean).join(' '),
    })
  }),
  ...pokedexTags.groups
    .filter((group) => group.count >= pokedexTags.min_tag_group_size)
    .map((group) => entry({
      id: `pokedex-tag-${group.key}`,
      type: 'Pokemon',
      title: `Pokopia ${group.label} ${group.category} Pokemon: Full List From the Verified Pokédex`,
      href: `/tags/${group.key}`,
      description: `Every ${group.label} ${group.category.toLowerCase()} Pokemon in the source-checked Pokopia Pokédex, with types, specialties, and habitat requirements for all ${group.count} entries.`,
      meta: `${group.category} group`,
      status: 'Verified Pokédex index',
      source: verifiedPokedex.sources.map((source) => source.name).join('; '),
      updatedAt: verifiedPokedex.reviewed_at,
      priority: 78,
      keywords: [
        group.label,
        group.category,
        group.slugs.map((slug) => pokedexBySlug.get(slug)?.name).filter(Boolean).join(' '),
      ].join(' '),
    })),
  ...news.filter((item) => !redirectedNewsSlugs.has(item.slug)).map((item) => entry({
    id: item.id,
    type: 'News',
    title: item.title,
    href: `/news/${item.slug}`,
    description: item.excerpt,
    meta: item.verified_status || item.category,
    status: item.verified_status || 'Source update',
    source: item.source_label || null,
    updatedAt: dateOnly(item.published_at),
    priority: 95,
    keywords: [item.category, item.source_label, item.source_type].join(' '),
  })),
  ...guides.filter(isIndexableGuide).map((item) => entry({
    id: item.id,
    type: 'Guide',
    title: item.title,
    href: `/guides/${item.slug}`,
    description: item.answer || item.content,
    meta: item.category,
    status: item.data_status === 'Source-backed guide' ? 'Source-backed guide' : 'Reviewed guide',
    source: item.image_source || null,
    updatedAt: dateOnly(item.updated_at || item.published_at),
    priority: 85,
    keywords: [
      item.seo_keyword,
      csv(item.related_pokemon).join(' '),
      csv(item.related_habitats).join(' '),
      csv(item.related_items).join(' '),
    ].join(' '),
  })),
  ...guideIndexPages.map((page) => entry({
    id: `guides-page-${page.page}`,
    type: 'Guide',
    title: `Pokopia Guides Page ${page.page}`,
    href: `/guides/page/${page.page}`,
    description: `Source-backed Pokopia route guides on page ${page.page} of ${guideIndexPageCount}: walkthroughs, farming routes, and team advice, each one checked against a cited source page.`,
    meta: 'Guide index page',
    status: 'Source-backed guide hub',
    updatedAt: dateOnly(page.updatedAt),
    priority: 70,
    keywords: `guides page ${page.page} pokopia guide index`,
  })),
  ...habitatIndexPages.map((page) => entry({
    id: `habitat-page-${page.page}`,
    type: 'Habitat',
    title: `Pokopia Habitat List Page ${page.page}`,
    href: `/habitat/page/${page.page}`,
    description: `Page ${page.page} of ${habitatIndexPageCount} in the community Pokopia Habitat Dex: the items each habitat is built from, the Pokémon recorded for it, and the times and weather the reference gives.`,
    meta: 'Habitat index page',
    status: 'Reviewed habitat index',
    updatedAt: dateOnly(page.updatedAt),
    priority: 62,
    keywords: `habitats page ${page.page} pokopia habitat dex`,
  })),
  ...official.map((item) => entry({
    id: item.id,
    type: 'Official',
    title: item.title,
    href: `/official/${item.slug}`,
    description: item.summary,
    meta: item.category,
    status: 'Official source roundup',
    source: item.sources?.[0]?.label || null,
    updatedAt: dateOnly(item.updated_at),
    priority: 100,
    keywords: [item.facts, item.analysis, item.sources?.map((source) => source.label).join(' ')].join(' '),
  })),
  ...pokemon.filter(isIndexableDatabaseEntry).map((item) => entry({
    id: item.id,
    type: 'Pokemon',
    title: item.name,
    href: `/wiki/pokemon/${item.id}`,
    description: item.overview || item.description,
    meta: `${item.type} / ${item.rarity}`,
    status: item.data_status || 'Reviewed database entry',
    source: item.image_source || null,
    updatedAt: dateOnly(item.updated_at),
    priority: 75,
    keywords: [
      item.type,
      item.rarity,
      item.specialty,
      item.favorite_food,
      item.spawn_time,
      item.weather,
      habitatById.get(item.habitat)?.name,
      item.drops,
      item.skills,
    ].join(' '),
  })),
  ...publishedHabitatDetails.map((habitat) => entry({
    id: `habitat-${habitat.slug}`,
    type: 'Habitat',
    title: habitatDetailTitle(habitat),
    href: `/habitat/${habitat.slug}`,
    description: habitatDetailDescription(habitat),
    meta: `Habitat #${String(habitat.no).padStart(3, '0')}`,
    status: 'Community habitat record',
    source: habitat.record_url,
    updatedAt: habitat.reviewed_at,
    priority: 72,
    keywords: [
      habitat.name,
      habitat.description,
      habitat.requirements.map((requirement) => `${requirement.item} ${requirement.quantity}`).join(' '),
      habitat.pokemon.map((entry) => entry.name).join(' '),
      habitat.pokemon.map((entry) => entry.rarity).join(' '),
      habitat.pokemon.flatMap((entry) => entry.locations).join(' '),
    ].filter(Boolean).join(' '),
  })),
  ...recipes.filter(isIndexableDatabaseEntry).map((item) => entry({
    id: item.id,
    type: 'Recipe',
    title: item.name,
    href: `/wiki/recipe/${item.id}`,
    description: item.overview || item.buff,
    meta: `${item.rarity} / ${item.effect_duration}`,
    status: item.data_status || 'Reviewed recipe reference',
    source: item.image_source || null,
    updatedAt: dateOnly(item.updated_at),
    priority: 65,
    keywords: [item.ingredients, item.buff, item.best_use, item.related_pokemon, item.related_habitats].join(' '),
  })),
]

writeJson('src/data/search-index.json', index)
writeJson('public/data/search-index.json', index)

console.log(`Generated ${index.length} search index entries.`)
