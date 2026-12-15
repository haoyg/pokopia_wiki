import newsData from '@/data/news.json'
import redirectedNews from '@/data/redirected-news.json'
import { BASE_URL } from '@/lib/site'
import { parseReviewDate } from '@/lib/dates'

export const dynamic = 'force-static'

// The feed tells a crawler and a reader what changed on the site. Every
// article is listed with the day it was published, so a subscriber sees the
// news as it appears rather than having to open the site to find out.
const FEED_TITLE = 'Pokopia Portal News'
const FEED_DESCRIPTION =
  'Source-checked Pokopia news, official source roundups, and update notes from Pokopia Portal.'

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function text(value: unknown) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()
}

export async function GET() {
  const redirected = new Set(redirectedNews.slugs)
  const articles = newsData
    .filter((news) => news.slug && !redirected.has(news.slug))
    .map((news) => {
      const published = parseReviewDate(news.published_at) || parseReviewDate(news.updated_at)
      return {
        title: text(news.title),
        link: `${BASE_URL}/news/${news.slug}/`,
        description: text(news.seo_description || news.excerpt),
        published,
        category: text(news.category),
        source: text(news.source_label),
        sourceUrl: text(news.source_url),
      }
    })
    .filter((article) => article.title && article.published)
    .sort((a, b) => (b.published?.getTime() ?? 0) - (a.published?.getTime() ?? 0))

  const items = articles
    .map((article) => {
      const parts = [
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(article.link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(article.link)}</guid>`,
        `      <pubDate>${(article.published as Date).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(article.description)}</description>`,
      ]
      if (article.category) parts.push(`      <category>${escapeXml(article.category)}</category>`)
      if (article.source && article.sourceUrl) {
        parts.push(`      <source url="${escapeXml(article.sourceUrl)}">${escapeXml(article.source)}</source>`)
      }
      return `    <item>\n${parts.join('\n')}\n    </item>`
    })
    .join('\n')

  const updated = articles[0]?.published || new Date()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(FEED_TITLE)}</title>
    <link>${BASE_URL}/news/</link>
    <description>${escapeXml(FEED_DESCRIPTION)}</description>
    <language>en-us</language>
    <lastBuildDate>${updated.toUTCString()}</lastBuildDate>
    <atom:link href="${BASE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}
