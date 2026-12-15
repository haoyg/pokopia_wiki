const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const outDir = path.join(root, 'out')
const issues = []

const robotsPath = path.join(outDir, 'robots.txt')
const sitemapPath = path.join(outDir, 'sitemap.xml')

if (!fs.existsSync(robotsPath)) issues.push('out/robots.txt is missing')
if (!fs.existsSync(sitemapPath)) issues.push('out/sitemap.xml is missing')

const robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : ''
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : ''

// --- Parse robots.txt into groups of { userAgent, allow[], disallow[] } ---
function parseRobots(text) {
  const groups = []
  let current = null
  let lastWasAgent = false
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim()
    if (!line) continue
    const separator = line.indexOf(':')
    if (separator === -1) continue
    const field = line.slice(0, separator).trim().toLowerCase()
    const value = line.slice(separator + 1).trim()

    if (field === 'user-agent') {
      if (!current || lastWasAgent) {
        current = { userAgent: value.toLowerCase(), allow: [], disallow: [] }
        groups.push(current)
      } else {
        current.userAgent = `${current.userAgent},${value.toLowerCase()}`
      }
      lastWasAgent = true
      continue
    }

    if (!current) continue
    lastWasAgent = false
    if (field === 'allow') current.allow.push(value)
    else if (field === 'disallow') current.disallow.push(value)
  }
  return groups
}

// Standard robots.txt matching: `*` is a wildcard, a trailing `$` anchors the
// end of the path, and the most specific matching rule wins.
function ruleMatches(pattern, target) {
  let body = pattern
  let anchored = false
  if (body.endsWith('$')) {
    anchored = true
    body = body.slice(0, -1)
  }
  let expression = ''
  for (const character of body) {
    if (character === '*') expression += '.*'
    else expression += character.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
  return new RegExp(`^${expression}${anchored ? '$' : ''}`).test(target)
}

function isBlocked(groups, target) {
  for (const group of groups) {
    const allow = group.allow.filter((rule) => ruleMatches(rule, target))
    const disallow = group.disallow.filter((rule) => ruleMatches(rule, target))
    if (disallow.length === 0) continue
    const bestAllow = allow.reduce((max, rule) => Math.max(max, rule.length), 0)
    const bestDisallow = disallow.reduce((max, rule) => Math.max(max, rule.length), 0)
    if (bestDisallow >= bestAllow) return true
  }
  return false
}

const groups = parseRobots(robots)

// --- 1. No sitemap URL may be blocked by robots.txt ---
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
for (const value of sitemapUrls) {
  const url = new URL(value)
  if (isBlocked(groups, url.pathname + url.search)) {
    issues.push(`sitemap URL is blocked by robots.txt: ${value}`)
  }
}

// --- 2. Files that must stay crawlable ---
for (const required of ['/ads.txt', '/sitemap.xml', '/robots.txt']) {
  if (isBlocked(groups, required)) issues.push(`robots.txt blocks ${required}`)
}

// --- 2b. Every sitemap URL must carry a lastmod ---
// A URL without a date gives a crawler no reason to come back, and a date
// that is older than the content it describes actively discourages a recrawl.
const sitemapBlocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1])
const undated = sitemapBlocks
  .filter((block) => !/<lastmod>[^<]+<\/lastmod>/.test(block))
  .map((block) => (block.match(/<loc>([^<]+)<\/loc>/) || [])[1])
  .filter(Boolean)
for (const value of undated) {
  issues.push(`sitemap URL has no lastmod date: ${value}`)
}

// --- 3. No exported page may link to the slash-less variant of a route ---
function collectIndexFiles(directory, results = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) collectIndexFiles(entryPath, results)
    else if (entry.name === 'index.html') results.push(entryPath)
  }
  return results
}

const slashless = new Map()
for (const file of collectIndexFiles(outDir)) {
  const html = fs.readFileSync(file, 'utf8')
  for (const match of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/gi)) {
    const href = match[1]
    if (!href.startsWith('/')) continue
    const pathname = href.split(/[?#]/)[0]
    if (pathname === '/') continue
    if (/\.[a-z0-9]{2,5}$/i.test(pathname.slice(pathname.lastIndexOf('/') + 1))) continue
    if (pathname.endsWith('/')) continue
    const route = path.relative(outDir, file).replaceAll('\\', '/')
    if (!slashless.has(href)) slashless.set(href, new Set())
    slashless.get(href).add(route)
  }
}

for (const [href, sources] of slashless) {
  issues.push(`slash-less internal link ${href} (on ${[...sources].slice(0, 3).join(', ')})`)
}

// --- 4. The legacy domain is a redirect, never a link target ---
const LEGACY_HOST = 'pokopia.wiki'
for (const value of sitemapUrls) {
  if (new URL(value).hostname === LEGACY_HOST) {
    issues.push(`sitemap lists the legacy redirect domain: ${value}`)
  }
}
for (const file of collectIndexFiles(outDir)) {
  const html = fs.readFileSync(file, 'utf8')
  if (!html.includes(LEGACY_HOST)) continue
  const route = path.relative(outDir, file).replaceAll('\\', '/')
  issues.push(`exported page links to the legacy redirect domain ${LEGACY_HOST} (on ${route})`)
}

if (issues.length > 0) {
  console.error('Crawl link check failed:')
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log(
  `Crawl link check passed: ${sitemapUrls.length} sitemap URLs are crawlable and dated, no exported page links to a slash-less internal route, and nothing links to ${LEGACY_HOST}.`,
)
