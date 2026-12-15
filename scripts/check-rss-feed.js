const fs = require('node:fs')
const path = require('node:path')

/**
 * Checks the RSS feed.
 *
 * The feed is how a reader, a feed reader app, or a crawler finds out that
 * something changed. A feed that lists a page the site does not serve, or that
 * quietly drops an article, is worse than no feed at all: it teaches the
 * reader not to trust it.
 */

const root = path.join(__dirname, '..')
const outDir = path.join(root, 'out')
const feedPath = path.join(outDir, 'feed.xml')
const issues = []

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8').replace(/^﻿/, ''))
}

if (!fs.existsSync(feedPath)) {
  console.error('RSS feed check failed: out/feed.xml does not exist. The feed route did not export.')
  process.exit(1)
}

const siteSource = fs.readFileSync(path.join(root, 'src', 'lib', 'site.ts'), 'utf8')
const baseUrl = siteSource.match(/BASE_URL\s*=\s*['"]([^'"]+)['"]/)?.[1]
if (!baseUrl) {
  console.error('RSS feed check failed: could not determine BASE_URL from src/lib/site.ts')
  process.exit(1)
}

const feed = fs.readFileSync(feedPath, 'utf8')

if (!feed.trimStart().startsWith('<?xml')) issues.push('feed does not start with an XML declaration')
if (!/<rss version="2\.0"/.test(feed)) issues.push('feed is not an RSS 2.0 document')
if (!/<channel>/.test(feed)) issues.push('feed has no channel element')
if (!new RegExp(`<atom:link href="${baseUrl}/feed\\.xml"`).test(feed)) {
  issues.push('feed does not advertise itself as the self link')
}

const items = [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((match) => match[1])
const news = readJson('src/data/news.json')
const redirected = new Set(readJson('src/data/redirected-news.json').slugs)
const published = news.filter((article) => article.slug && !redirected.has(article.slug))

if (items.length !== published.length) {
  issues.push(`feed lists ${items.length} item(s) but ${published.length} article(s) are published`)
}

const publishedSlugs = new Set(published.map((article) => article.slug))

for (const item of items) {
  const link = item.match(/<link>([^<]+)<\/link>/)?.[1] || ''
  const pubDate = item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1] || ''
  const title = item.match(/<title>([\s\S]*?)<\/title>/)?.[1] || ''

  if (!link) {
    issues.push('feed item has no link')
    continue
  }
  if (!link.startsWith(`${baseUrl}/news/`)) {
    issues.push(`feed item link is not an absolute canonical URL: ${link}`)
    continue
  }
  const slug = link.replace(`${baseUrl}/news/`, '').replace(/\/$/, '')
  if (!publishedSlugs.has(slug)) issues.push(`feed item points at an article that is not published: ${slug}`)
  if (redirected.has(slug)) issues.push(`feed item points at a redirected article: ${slug}`)

  const htmlFile = path.join(outDir, 'news', slug, 'index.html')
  if (!fs.existsSync(htmlFile)) issues.push(`feed item points at a page that is not in the export: ${link}`)
  if (!title.trim()) issues.push(`feed item has no title: ${link}`)
  if (!pubDate || Number.isNaN(new Date(pubDate).getTime())) {
    issues.push(`feed item has an invalid pubDate: ${link}`)
  }
}

const homeHtml = path.join(outDir, 'index.html')
if (fs.existsSync(homeHtml)) {
  const home = fs.readFileSync(homeHtml, 'utf8')
  if (!/rel="alternate"[^>]*type="application\/rss\+xml"|type="application\/rss\+xml"[^>]*rel="alternate"/i.test(home)) {
    issues.push('the site does not advertise the feed with a rel="alternate" link')
  }
}

if (issues.length > 0) {
  console.error('RSS feed check failed:')
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log(`RSS feed check passed: ${items.length} published article(s) are listed and every item resolves.`)
