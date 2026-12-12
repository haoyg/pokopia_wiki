import { MetadataRoute } from 'next'

export const dynamic = 'force-static'
import newsData from '@/data/news.json'
import guidesData from '@/data/guides.json'
import officialData from '@/data/official.json'
import { habitatRecords } from '@/lib/databaseRecords'
import { BASE_URL } from '@/lib/site'
import { parseReviewDate } from '@/lib/dates'
import { isIndexableDatabaseEntry, isIndexableGuide } from '@/lib/indexing'
import { publishedPokedexDetails } from '@/lib/pokedexPublishing'
import { publishedTagGroups } from '@/lib/pokedexTags'

const POKEDEX_REVIEWED_AT = new Date('2026-11-05')
const REDIRECTED_NEWS_SLUGS = new Set([
  'pokemon-pokopia-multiplayer-gameshare-details',
  'pokemon-pokopia-switch-2-online-local-gameshare',
])

const staticPages = [
  { url: '/', priority: 1.0, changefreq: 'daily', lastModified: POKEDEX_REVIEWED_AT },
  { url: '/pokedex/', priority: 0.92, changefreq: 'weekly', lastModified: POKEDEX_REVIEWED_AT },
  { url: '/official/', priority: 0.9, changefreq: 'weekly' },
  { url: '/news/', priority: 0.85, changefreq: 'weekly' },
  { url: '/news/weekly-event-tracker/', priority: 0.76, changefreq: 'weekly' },
  { url: '/guides/', priority: 0.84, changefreq: 'weekly' },
  // /tier-list/ is built on the source-checked Pokédex and links only to
  // /pokedex, /official, and /features destinations, so it can be indexed.
  { url: '/tier-list/', priority: 0.8, changefreq: 'weekly', lastModified: POKEDEX_REVIEWED_AT },
  { url: '/features/', priority: 0.65, changefreq: 'monthly' },
  { url: '/features/pokopia-animal-crossing/', priority: 0.72, changefreq: 'monthly' },
  { url: '/features/pokopia-guide-app/', priority: 0.72, changefreq: 'monthly' },
  { url: '/features/friendship-requests-tracker/', priority: 0.7, changefreq: 'monthly' },
  { url: '/features/creative-play-ideas/', priority: 0.68, changefreq: 'monthly' },
  { url: '/features/meta-analysis/', priority: 0.7, changefreq: 'monthly' },
  { url: '/tags/', priority: 0.7, changefreq: 'weekly' },
  { url: '/about/', priority: 0.35, changefreq: 'yearly' },
  { url: '/contact/', priority: 0.35, changefreq: 'yearly' },
  { url: '/editorial-policy/', priority: 0.42, changefreq: 'yearly' },
  { url: '/source-policy/', priority: 0.42, changefreq: 'yearly' },
  { url: '/corrections/', priority: 0.42, changefreq: 'yearly' },
  { url: '/disclaimer/', priority: 0.3, changefreq: 'yearly' },
  { url: '/copyright/', priority: 0.3, changefreq: 'yearly' },
  { url: '/privacy-policy/', priority: 0.3, changefreq: 'yearly' },
  { url: '/terms/', priority: 0.3, changefreq: 'yearly' },
]

// A review date can be stored as a calendar day or as an epoch timestamp. The
// shared helper resolves both, so the sitemap lists the day the guide page
// actually shows.
function reviewedDate(value?: string | number | null) {
  return parseReviewDate(value) || undefined
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  const seenUrls = new Set<string>()

  function addEntry(entry: MetadataRoute.Sitemap[number]) {
    if (seenUrls.has(entry.url)) return
    seenUrls.add(entry.url)
    entries.push(entry)
  }

  staticPages.forEach((page) => {
    addEntry({
      url: `${BASE_URL}${page.url}`,
      ...('lastModified' in page ? { lastModified: page.lastModified } : {}),
      changeFrequency: page.changefreq as any,
      priority: page.priority,
    })
  })

  // News articles
  newsData.filter((news) => !REDIRECTED_NEWS_SLUGS.has(news.slug)).forEach((news) => {
    addEntry({
      url: `${BASE_URL}/news/${news.slug}/`,
      lastModified: reviewedDate(news.updated_at || news.published_at),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  })

  guidesData.filter(isIndexableGuide).forEach((guide) => {
    addEntry({
      url: `${BASE_URL}/guides/${guide.slug}/`,
      lastModified: reviewedDate(guide.updated_at || guide.published_at),
      changeFrequency: 'monthly',
      priority: 0.72,
    })
  })

  // Official info
  officialData.forEach((page) => {
    addEntry({
      url: `${BASE_URL}/official/${page.slug}/`,
      lastModified: reviewedDate(page.updated_at),
      changeFrequency: 'monthly',
      priority: 0.86,
    })
  })

  publishedPokedexDetails.forEach((pokemon) => {
    addEntry({
      url: `${BASE_URL}/pokedex/${pokemon.slug}/`,
      lastModified: POKEDEX_REVIEWED_AT,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  })

  // Type and specialty groups built from the same reviewed Pokédex records.
  publishedTagGroups.forEach((group) => {
    addEntry({
      url: `${BASE_URL}/tags/${group.key}/`,
      lastModified: POKEDEX_REVIEWED_AT,
      changeFrequency: 'weekly',
      priority: 0.66,
    })
  })

  // The Pokémon and recipe datasets were retired: they held records for
  // Pokémon, habitats and recipes that are not in the game. The habitat
  // records that remain are listed here only once a record carries the
  // evidence the indexing gate asks for.
  const databaseCollections = [
    { entries: habitatRecords, path: '/wiki/habitat', priority: 0.6 },
  ]

  databaseCollections.forEach(({ entries: databaseEntries, path: basePath, priority }) => {
    databaseEntries.filter(isIndexableDatabaseEntry).forEach((entry) => {
      addEntry({
        url: `${BASE_URL}${basePath}/${entry.id}/`,
        lastModified: reviewedDate(entry.updated_at),
        changeFrequency: 'monthly',
        priority,
      })
    })
  })

  return entries
}
