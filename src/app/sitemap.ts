import { MetadataRoute } from 'next'

export const dynamic = 'force-static'
import newsData from '@/data/news.json'
import guidesData from '@/data/guides.json'
import officialData from '@/data/official.json'
import pageReviewDates from '@/data/page-review-dates.json'
import redirectedNews from '@/data/redirected-news.json'
import { publishedHabitatDetails, habitatDetailsReviewedAt } from '@/lib/habitatPublishing'
import { BASE_URL } from '@/lib/site'
import { parseReviewDate } from '@/lib/dates'
import { isIndexableGuide } from '@/lib/indexing'
import {
  publishedPokedexDetails,
  pokedexDetails,
  pokedexDetailsReviewedAt,
} from '@/lib/pokedexPublishing'
import { publishedTagGroups, pokedexTagsReviewedAt } from '@/lib/pokedexTags'
import { HUB_PAGE_SIZE } from '@/lib/pagination'

const REDIRECTED_NEWS_SLUGS = new Set(redirectedNews.slugs)

// The day a hand-written page's copy was last reviewed. These pages have no
// data file to read a date from, so the day is recorded in a data file
// instead of being guessed at build time.
const HAND_WRITTEN_PAGE_REVIEWED_AT = pageReviewDates as Record<string, string>

// A review date can be stored as a calendar day or as an epoch timestamp. The
// shared helper resolves both, so the sitemap lists the day the guide page
// actually shows.
function reviewedDate(value?: string | number | null) {
  return parseReviewDate(value) || undefined
}

// The newest of several review dates. An index page changes when the newest
// thing it lists changes, so its lastmod is the newest date among them.
function latestDate(...values: (Date | string | number | null | undefined)[]) {
  const dates = values
    .map((value) => (value instanceof Date ? value : parseReviewDate(value)))
    .filter((date): date is Date => date !== null)
  if (dates.length === 0) return undefined
  return new Date(Math.max(...dates.map((date) => date.getTime())))
}

const indexableGuides = guidesData.filter(isIndexableGuide)
const publishedNews = newsData.filter((news) => !REDIRECTED_NEWS_SLUGS.has(news.slug))

// The dates the index pages take from the data they list.
const guidesIndexDate = latestDate(
  ...indexableGuides.map((guide) => guide.updated_at || guide.published_at),
)
const newsIndexDate = latestDate(
  ...publishedNews.map((news) => news.updated_at || news.published_at),
)
const officialIndexDate = latestDate(...officialData.map((page) => page.updated_at))
const habitatIndexDate = latestDate(
  habitatDetailsReviewedAt,
  ...publishedHabitatDetails.map((habitat) => habitat.reviewed_at),
)
const pokedexIndexDate = reviewedDate(pokedexDetailsReviewedAt)
const tagIndexDate = reviewedDate(pokedexTagsReviewedAt)

// The homepage shows the newest news, the newest guides and the tier list, so
// it changes when any of those changes.
const homeDate = latestDate(newsIndexDate, guidesIndexDate, pokedexIndexDate)

const staticPages: {
  url: string
  priority: number
  changefreq: string
  lastModified?: Date
}[] = [
  { url: '/', priority: 1.0, changefreq: 'daily', lastModified: homeDate },
  { url: '/pokedex/', priority: 0.92, changefreq: 'weekly', lastModified: pokedexIndexDate },
  { url: '/habitat/', priority: 0.78, changefreq: 'weekly', lastModified: habitatIndexDate },
  { url: '/official/', priority: 0.9, changefreq: 'weekly', lastModified: officialIndexDate },
  { url: '/news/', priority: 0.85, changefreq: 'weekly', lastModified: newsIndexDate },
  {
    url: '/news/weekly-event-tracker/',
    priority: 0.76,
    changefreq: 'weekly',
    lastModified: reviewedDate(HAND_WRITTEN_PAGE_REVIEWED_AT['/news/weekly-event-tracker/']),
  },
  { url: '/guides/', priority: 0.84, changefreq: 'weekly', lastModified: guidesIndexDate },
  // /tier-list/ is built on the source-checked Pokédex and links only to
  // /pokedex, /official, and /features destinations, so it can be indexed.
  { url: '/tier-list/', priority: 0.8, changefreq: 'weekly', lastModified: pokedexIndexDate },
  { url: '/features/', priority: 0.65, changefreq: 'monthly' },
  { url: '/features/pokopia-animal-crossing/', priority: 0.72, changefreq: 'monthly' },
  { url: '/features/pokopia-guide-app/', priority: 0.72, changefreq: 'monthly' },
  { url: '/features/friendship-requests-tracker/', priority: 0.7, changefreq: 'monthly' },
  { url: '/features/creative-play-ideas/', priority: 0.68, changefreq: 'monthly' },
  { url: '/features/meta-analysis/', priority: 0.7, changefreq: 'monthly' },
  { url: '/tags/', priority: 0.7, changefreq: 'weekly', lastModified: tagIndexDate },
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

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = []
  const seenUrls = new Set<string>()

  function addEntry(entry: MetadataRoute.Sitemap[number]) {
    if (seenUrls.has(entry.url)) return
    seenUrls.add(entry.url)
    entries.push(entry)
  }

  staticPages.forEach((page) => {
    // Every sitemap URL has to carry a date. A URL without one gives a crawler
    // no reason to come back, which is the opposite of what a lastmod is for.
    const lastModified =
      page.lastModified ?? reviewedDate(HAND_WRITTEN_PAGE_REVIEWED_AT[page.url])
    if (!lastModified) {
      throw new Error(`sitemap entry ${page.url} has no lastModified date`)
    }
    addEntry({
      url: `${BASE_URL}${page.url}`,
      lastModified,
      changeFrequency: page.changefreq as any,
      priority: page.priority,
    })
  })

  // News articles
  publishedNews.forEach((news) => {
    addEntry({
      url: `${BASE_URL}/news/${news.slug}/`,
      lastModified: reviewedDate(news.updated_at || news.published_at),
      changeFrequency: 'monthly',
      priority: 0.8,
    })
  })

  indexableGuides.forEach((guide) => {
    addEntry({
      url: `${BASE_URL}/guides/${guide.slug}/`,
      lastModified: reviewedDate(guide.updated_at || guide.published_at),
      changeFrequency: 'monthly',
      priority: 0.72,
    })
  })

  // The guide index is split into numbered pages. Each page lists its own
  // slice of the guides, so each one reports the newest guide it carries.
  const guidePageCount = Math.ceil(indexableGuides.length / HUB_PAGE_SIZE)
  for (let page = 2; page <= guidePageCount; page += 1) {
    const slice = indexableGuides.slice((page - 1) * HUB_PAGE_SIZE, page * HUB_PAGE_SIZE)
    addEntry({
      url: `${BASE_URL}/guides/page/${page}/`,
      lastModified: latestDate(...slice.map((guide) => guide.updated_at || guide.published_at)),
      changeFrequency: 'monthly',
      priority: 0.66,
    })
  }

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
    // Each record carries the day its own fields were reviewed, so the
    // sitemap reports the real age of that page instead of one shared date.
    const record = pokedexDetails[pokemon.slug]
    addEntry({
      url: `${BASE_URL}/pokedex/${pokemon.slug}/`,
      lastModified: reviewedDate(record?.reviewed_at) ?? pokedexIndexDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    })
  })

  // Type and specialty groups built from the same reviewed Pokédex records.
  publishedTagGroups.forEach((group) => {
    addEntry({
      url: `${BASE_URL}/tags/${group.key}/`,
      lastModified: tagIndexDate,
      changeFrequency: 'weekly',
      priority: 0.66,
    })
  })

  // The habitat pages read from the community Habitat Dex. Each one carries
  // its own source, review date and verification status, so each one can be
  // indexed.
  publishedHabitatDetails.forEach((habitat) => {
    addEntry({
      url: `${BASE_URL}/habitat/${habitat.slug}/`,
      lastModified: reviewedDate(habitat.reviewed_at),
      changeFrequency: 'monthly',
      priority: 0.62,
    })
  })

  // The habitat index is split into numbered pages. Each page lists its own
  // slice of the habitats, so each one reports the newest habitat it carries.
  const habitatPageCount = Math.ceil(publishedHabitatDetails.length / HUB_PAGE_SIZE)
  for (let page = 2; page <= habitatPageCount; page += 1) {
    const slice = publishedHabitatDetails.slice((page - 1) * HUB_PAGE_SIZE, page * HUB_PAGE_SIZE)
    addEntry({
      url: `${BASE_URL}/habitat/page/${page}/`,
      lastModified: latestDate(...slice.map((habitat) => habitat.reviewed_at)),
      changeFrequency: 'monthly',
      priority: 0.58,
    })
  }

  return entries
}
