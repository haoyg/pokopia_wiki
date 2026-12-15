const fs = require('fs')
const path = require('path')
const {
  isEditorialContent,
  isIndexableDatabaseEntry,
  isIndexableGuide,
} = require('./lib/indexing')
const { isFutureDate, parseReviewDate } = require('./lib/dates')

const root = path.join(__dirname, '..')
const issues = []

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8').replace(/^\uFEFF/, '')
}

function readJson(file) {
  return JSON.parse(read(file))
}

function assert(condition, message) {
  if (!condition) issues.push(message)
}

function withTrailingSlash(value) {
  if (!value || value === '/') return '/'
  const pathname = value.split('?')[0].split('#')[0]
  return pathname.endsWith('/') ? pathname : `${pathname}/`
}

function normalizedPath(value) {
  try {
    return withTrailingSlash(new URL(value, 'https://pokopia.cloud').pathname)
  } catch {
    return withTrailingSlash(value)
  }
}

function htmlPathForRoute(routePath) {
  const normalized = withTrailingSlash(routePath)
  if (normalized === '/') return path.join(root, 'out', 'index.html')
  return path.join(root, 'out', normalized.replace(/^\/|\/$/g, ''), 'index.html')
}

function hasNoindex(html) {
  return /<meta\s+name=["']robots["'][^>]*content=["'][^"']*\bnoindex\b/i.test(html) ||
    /<meta\s+name=["']googlebot["'][^>]*content=["'][^"']*\bnoindex\b/i.test(html)
}

function hasArticleModifiedTime(html, value) {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map((match) => match[0])
  const escaped = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return tags.some((tag) =>
    /\bproperty=["']article:modified_time["']/i.test(tag) &&
    new RegExp(`\\bcontent=["']${escaped}["']`, 'i').test(tag)
  )
}

const guides = readJson('src/data/guides.json')
const news = readJson('src/data/news.json')
const pokemon = readJson('src/data/pokemon.json')
const habitats = readJson('src/data/habitats.json')
const habitatDetails = readJson('src/data/habitat-details.json')
const recipes = readJson('src/data/recipes.json')

const indexableGuidePaths = new Set(
  guides.filter(isIndexableGuide).map((item) => `/guides/${item.slug}/`)
)

const indexableDatabasePaths = new Set([
  ...pokemon.filter(isIndexableDatabaseEntry).map((item) => `/wiki/pokemon/${item.id}/`),
  ...publishedHabitatPaths(),
  ...recipes.filter(isIndexableDatabaseEntry).map((item) => `/wiki/recipe/${item.id}/`),
])

// The habitat pages are published from the Habitat Dex reading. A habitat is
// published when it carries its own source, review date and the Pokémon the
// reference lists for it.
function publishedHabitatPaths() {
  return Object.values(habitatDetails.records || {})
    .filter((habitat) => habitat.record_url && habitat.reviewed_at && habitat.pokemon_count > 0)
    .map((habitat) => `/habitat/${habitat.slug}/`)
}

const forbiddenIndexPathPatterns = [
  /^\/search\/?$/,
  /^\/builds\/?$/,
  /^\/builds\/home-design-ideas\/?$/,
  /^\/community\/?$/,
  /^\/community\/showcase\/?$/,
]

// A guide route that is not backed by a record in guides.json is a hand-written
// aggregation page. Those pages are kept out of the index on purpose, so the
// gate has to know about every one of them. The list is derived from the
// routes on disk instead of being written out by hand: a hand-written guide
// page that nobody adds to this file would otherwise ship with no gate
// coverage at all and could be indexed without anyone noticing.
const guidesRouteDir = path.join(root, 'src', 'app', 'guides')
// A directory that holds a numbered page of a hub index is not a hand-written
// guide. Those pages are indexable and are checked against the sitemap below.
const paginationRouteDirs = new Set(
  fs
    .readdirSync(guidesRouteDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(guidesRouteDir, entry.name, '[n]', 'page.tsx')))
    .map((entry) => entry.name)
)
const staticGuideRoutes = new Set(
  fs
    .readdirSync(guidesRouteDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== '[slug]' && !paginationRouteDirs.has(entry.name))
    .map((entry) => `/guides/${entry.name}/`)
)

for (const route of staticGuideRoutes) {
  const slug = route.replace('/guides/', '').replace(/\/$/, '')
  assert(
    !guides.some((item) => item.slug === slug),
    `hand-written guide route shadows a guides.json record: ${route}`
  )
}

const expectedNoindexPaths = new Set([
  '/search/',
  '/builds/',
  '/builds/home-design-ideas/',
  '/community/',
  '/community/showcase/',
  ...staticGuideRoutes,
  ...guides
    .filter((item) => isEditorialContent(item.data_status) || !isIndexableGuide(item))
    .map((item) => `/guides/${item.slug}/`),
  ...pokemon.filter((item) => !isIndexableDatabaseEntry(item)).map((item) => `/wiki/pokemon/${item.id}/`),
  ...recipes.filter((item) => !isIndexableDatabaseEntry(item)).map((item) => `/wiki/recipe/${item.id}/`),
])

const sitemapPath = path.join(root, 'out', 'sitemap.xml')
assert(fs.existsSync(sitemapPath), 'out/sitemap.xml does not exist. Run next build before indexing checks.')

let sitemapPagePaths = []
const sitemapLastModified = new Map()

if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8')
  const sitemapEntries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    url: block.match(/<loc>([^<]+)<\/loc>/)?.[1],
    lastModified: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
  }))
  const seen = new Set()

  for (const { url, lastModified } of sitemapEntries) {
    assert(Boolean(url), 'sitemap contains a URL entry without loc')
    if (!url) continue
    const pagePath = normalizedPath(url)
    sitemapPagePaths.push(pagePath)
    if (lastModified) {
      sitemapLastModified.set(pagePath, lastModified)
      const normalizedDate = new Date(lastModified)
      assert(!Number.isNaN(normalizedDate.getTime()), `sitemap contains invalid lastmod for ${pagePath}: ${lastModified}`)
      assert(!isFutureDate(lastModified), `sitemap contains future lastmod for ${pagePath}: ${lastModified}`)
    }
    assert(!seen.has(url), `sitemap contains duplicate URL: ${url}`)
    seen.add(url)

    for (const pattern of forbiddenIndexPathPatterns) {
      assert(!pattern.test(pagePath), `sitemap includes noindex URL: ${pagePath}`)
    }

    if (/^\/wiki\/(pokemon|recipe)\/[^/]+\/$/.test(pagePath)) {
      assert(indexableDatabasePaths.has(pagePath), `sitemap includes non-published database page: ${pagePath}`)
    }
    if (/^\/habitat\/[^/]+\/$/.test(pagePath)) {
      assert(indexableDatabasePaths.has(pagePath), `sitemap includes habitat page without evidence: ${pagePath}`)
    }
    if (/^\/guides\/[^/]+\/$/.test(pagePath)) {
      assert(indexableGuidePaths.has(pagePath), `sitemap includes guide without complete review data: ${pagePath}`)
    }
    assert(
      !staticGuideRoutes.has(pagePath),
      `sitemap includes hand-written guide route that is kept out of the index: ${pagePath}`
    )

    const htmlFile = htmlPathForRoute(pagePath)
    assert(fs.existsSync(htmlFile), `sitemap URL has no exported HTML file: ${pagePath}`)
    if (fs.existsSync(htmlFile)) {
      const head = fs.readFileSync(htmlFile, 'utf8').slice(0, 80000)
      assert(!hasNoindex(head), `sitemap URL exports noindex HTML: ${pagePath}`)
    }
  }
}

// Every sitemap URL carries a review date. The date has to be the one the
// page's own evidence supports: a hub page cannot claim to be newer than the
// records it lists, and a page with its own record cannot claim a date the
// record does not carry.
const latestIso = (...values) => {
  const dates = values.map((value) => parseReviewDate(value)).filter((date) => date !== null)
  if (dates.length === 0) return undefined
  return new Date(Math.max(...dates.map((date) => date.getTime()))).toISOString()
}

const pokedexDetailsData = readJson('src/data/pokedex-details.json')
const pokedexTagsData = readJson('src/data/pokedex-tags.json')
const official = readJson('src/data/official.json')
const pageReviewDates = readJson('src/data/page-review-dates.json')
const redirectedNewsSlugs = new Set(readJson('src/data/redirected-news.json').slugs)

const publishedNews = news.filter((entry) => !redirectedNewsSlugs.has(entry.slug))
const publishedHabitatRecords = publishedHabitatPaths()
  .map((pagePath) => habitatDetails.records[pagePath.replace('/habitat/', '').replace(/\/$/, '')])
  .filter(Boolean)

const guideDates = guides.filter(isIndexableGuide).map((guide) => guide.updated_at || guide.published_at)
const newsDates = publishedNews.map((entry) => entry.updated_at || entry.published_at)
const officialDates = official.map((entry) => entry.updated_at)
const habitatDates = publishedHabitatRecords.map((habitat) => habitat.reviewed_at)

// The date each hub page has to carry: the newest review date among the
// records it lists.
const expectedHubDates = new Map([
  ['/', latestIso(...newsDates, ...guideDates, pokedexDetailsData.reviewed_at)],
  ['/guides/', latestIso(...guideDates)],
  ['/news/', latestIso(...newsDates)],
  ['/official/', latestIso(...officialDates)],
  ['/habitat/', latestIso(habitatDetails.reviewed_at, ...habitatDates)],
  ['/pokedex/', latestIso(pokedexDetailsData.reviewed_at)],
  ['/tier-list/', latestIso(pokedexDetailsData.reviewed_at)],
  ['/tags/', latestIso(pokedexTagsData.reviewed_at)],
])

for (const [pagePath, expected] of expectedHubDates) {
  assert(sitemapPagePaths.includes(pagePath), `expected static sitemap page is missing: ${pagePath}`)
  assert(
    sitemapLastModified.get(pagePath) === expected,
    `sitemap lastmod does not match the reviewed data for ${pagePath}: expected ${expected}, received ${sitemapLastModified.get(pagePath) || 'missing'}`
  )
}

// The hand-written pages have no data file behind them, so their review day
// is declared in src/data/page-review-dates.json. The gate checks that the
// sitemap reports that day and that the day is not in the future.
for (const [pagePath, reviewedDay] of Object.entries(pageReviewDates)) {
  if (pagePath.startsWith('_')) continue
  assert(sitemapPagePaths.includes(pagePath), `expected static sitemap page is missing: ${pagePath}`)
  assert(sitemapLastModified.has(pagePath), `hand-written page has no lastmod: ${pagePath}`)
  assert(
    sitemapLastModified.get(pagePath) === parseReviewDate(reviewedDay).toISOString(),
    `sitemap lastmod does not match the declared review day for ${pagePath}: expected ${reviewedDay}, received ${sitemapLastModified.get(pagePath) || 'missing'}`
  )
  assert(!isFutureDate(reviewedDay), `hand-written page has a future review day: ${pagePath}`)
}

// Every guide page reports the day its own record was last updated.
for (const item of guides.filter(isIndexableGuide)) {
  const pagePath = `/guides/${item.slug}/`
  const expected = parseReviewDate(item.updated_at || item.published_at)?.toISOString()
  assert(
    sitemapLastModified.get(pagePath) === expected,
    `guide sitemap lastmod does not match the guide record for ${pagePath}: expected ${expected}, received ${sitemapLastModified.get(pagePath) || 'missing'}`
  )
}

// Every numbered page of the guide index reports the newest guide it lists.
const hubPageSize = readJson('src/data/hub-pagination.json').pageSize
const indexableGuides = guides.filter(isIndexableGuide)
const guidePageCount = Math.ceil(indexableGuides.length / hubPageSize)
for (let page = 2; page <= guidePageCount; page += 1) {
  const pagePath = `/guides/page/${page}/`
  const slice = indexableGuides.slice((page - 1) * hubPageSize, page * hubPageSize)
  const expected = latestIso(...slice.map((guide) => guide.updated_at || guide.published_at))
  assert(sitemapPagePaths.includes(pagePath), `guide index page is missing from the sitemap: ${pagePath}`)
  assert(
    sitemapLastModified.get(pagePath) === expected,
    `guide index page lastmod does not match the guides it lists for ${pagePath}: expected ${expected}, received ${sitemapLastModified.get(pagePath) || 'missing'}`
  )
}

// Every numbered page of the habitat index reports the newest habitat it lists.
const habitatIndexPageCount = Math.ceil(publishedHabitatRecords.length / hubPageSize)
for (let page = 2; page <= habitatIndexPageCount; page += 1) {
  const pagePath = `/habitat/page/${page}/`
  const slice = publishedHabitatRecords.slice((page - 1) * hubPageSize, page * hubPageSize)
  const expected = latestIso(...slice.map((habitat) => habitat.reviewed_at))
  assert(sitemapPagePaths.includes(pagePath), `habitat index page is missing from the sitemap: ${pagePath}`)
  assert(
    sitemapLastModified.get(pagePath) === expected,
    `habitat index page lastmod does not match the habitats it lists for ${pagePath}: expected ${expected}, received ${sitemapLastModified.get(pagePath) || 'missing'}`
  )
}

// Every Pokédex page reports the day its own detail record was reviewed.
for (const record of Object.values(pokedexDetailsData.records || {})) {
  const pagePath = `/pokedex/${record.slug}/`
  if (!sitemapLastModified.has(pagePath) || !record.reviewed_at) continue
  const expected = parseReviewDate(record.reviewed_at)?.toISOString()
  assert(
    sitemapLastModified.get(pagePath) === expected,
    `Pokédex sitemap lastmod does not match the detail record for ${pagePath}: expected ${expected}, received ${sitemapLastModified.get(pagePath) || 'missing'}`
  )
}

// Every habitat page reports the day its own detail record was reviewed.
for (const record of Object.values(habitatDetails.records || {})) {
  const pagePath = `/habitat/${record.slug}/`
  if (!sitemapLastModified.has(pagePath) || !record.reviewed_at) continue
  const expected = parseReviewDate(record.reviewed_at)?.toISOString()
  assert(
    sitemapLastModified.get(pagePath) === expected,
    `habitat sitemap lastmod does not match the detail record for ${pagePath}: expected ${expected}, received ${sitemapLastModified.get(pagePath) || 'missing'}`
  )
}

for (const item of publishedNews.filter((entry) => entry.updated_at)) {
  const pagePath = `/news/${item.slug}/`
  const sitemapDate = sitemapLastModified.get(pagePath)
  const expectedDate = new Date(item.updated_at).toISOString()
  assert(
    sitemapDate === expectedDate,
    `news sitemap lastmod does not match updated_at for ${pagePath}: expected ${expectedDate}, received ${sitemapDate || 'missing'}`
  )

  const htmlFile = htmlPathForRoute(pagePath)
  if (fs.existsSync(htmlFile)) {
    const head = fs.readFileSync(htmlFile, 'utf8').slice(0, 80000)
    assert(hasArticleModifiedTime(head, expectedDate), `news page is missing matching article:modified_time metadata for ${pagePath}`)
  }
}

for (const pagePath of expectedNoindexPaths) {
  const htmlFile = htmlPathForRoute(pagePath)
  if (!fs.existsSync(htmlFile)) continue
  const head = fs.readFileSync(htmlFile, 'utf8').slice(0, 80000)
  assert(hasNoindex(head), `expected noindex page is missing noindex meta: ${pagePath}`)
  assert(!sitemapPagePaths.includes(pagePath), `expected noindex page is present in sitemap: ${pagePath}`)
}

// The not-found page must answer with a real 404 status, never with a 200 that
// only looks like an error page (Bing reports those as "Soft 404").
const routableNotFound = path.join(root, 'out', '404', 'index.html')
assert(
  !fs.existsSync(routableNotFound),
  'out/404/index.html exists: /404/ answers with HTTP 200 and reads as a soft 404. Run node scripts/prune-export-artifacts.js after next build.'
)

const notFoundDocument = path.join(root, 'out', '404.html')
assert(fs.existsSync(notFoundDocument), 'out/404.html is missing: Cloudflare Pages needs it as the 404 error document.')
if (fs.existsSync(notFoundDocument)) {
  const head = fs.readFileSync(notFoundDocument, 'utf8').slice(0, 80000)
  assert(hasNoindex(head), 'out/404.html is missing a noindex directive')
  const robotsTags = [...head.matchAll(/<meta\s+name=["'](?:robots|googlebot)["'][^>]*content=["']([^"']*)["'][^>]*>/gi)]
  for (const [, content] of robotsTags) {
    const tokens = content.split(/[,\s]+/).map((token) => token.trim().toLowerCase()).filter(Boolean)
    assert(
      !tokens.includes('index'),
      `out/404.html has a conflicting index directive in "${content}": the layout robots directive leaked into the not-found page`
    )
  }
}
assert(!sitemapPagePaths.includes('/404/'), 'sitemap includes the not-found route: /404/')

const searchIndex = readJson('src/data/search-index.json')
const publicSearchIndex = readJson('public/data/search-index.json')
assert(
  JSON.stringify(searchIndex) === JSON.stringify(publicSearchIndex),
  'src/data/search-index.json and public/data/search-index.json are out of sync'
)

for (const item of searchIndex) {
  const pagePath = normalizedPath(item.href)
  for (const pattern of forbiddenIndexPathPatterns) {
    assert(!pattern.test(pagePath), `search index includes noindex URL: ${pagePath}`)
  }
  assert(
    !staticGuideRoutes.has(pagePath),
    `search index includes hand-written guide route that is kept out of the index: ${pagePath}`
  )
  if (/^\/wiki\/(pokemon|recipe)\/[^/]+\/$/.test(pagePath)) {
    assert(indexableDatabasePaths.has(pagePath), `search index includes non-published database page: ${pagePath}`)
  }
  if (/^\/habitat\/[^/]+\/$/.test(pagePath)) {
    assert(indexableDatabasePaths.has(pagePath), `search index includes habitat page without evidence: ${pagePath}`)
  }
  // A numbered page of the guide index is a hub page, not a guide. It is
  // checked against the guides it lists further down in this file.
  const isGuideHubPage = pagePath === '/guides/' || /^\/guides\/page\/\d+\/$/.test(pagePath)
  if (item.type === 'Guide' && !isGuideHubPage) {
    assert(indexableGuidePaths.has(pagePath), `search index includes guide without complete review data: ${pagePath}`)
  }
}

const guideEntries = searchIndex.filter((item) => item.type === 'Guide')
assert(guideEntries.length > 0, 'search index has no guide entries')
assert(
  guideEntries.every((item) =>
    item.status === 'Source-backed guide' ||
    item.status === 'Reviewed guide' ||
    item.status === 'Editorial guide' ||
    item.status === 'Unverified editorial guide' ||
    item.status === 'Source-backed guide hub'
  ),
  'search index guide entries must be published guides or the guide hub'
)

if (issues.length > 0) {
  console.error('Indexing quality check failed:')
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log(`Indexing quality check passed for ${searchIndex.length} search entries.`)
