const fs = require('fs')
const path = require('path')

/**
 * Fails when an indexable page has no inbound link from another exported page.
 *
 * A page that nothing links to cannot earn recommendations or distribute link
 * equity, which is one of the reasons a site can publish a lot of content and
 * still get almost no traffic. Every sitemap page has to be reachable from the
 * navigation, a hub page, or a related-content block.
 */

const root = path.join(__dirname, '..')
const outDir = path.join(root, 'out')

function normalizedRoute(value) {
  let pathname = String(value).split('#')[0].split('?')[0]
  try {
    pathname = new URL(pathname, 'https://pokopia.cloud').pathname
  } catch {
    /* keep the raw value */
  }
  if (pathname === '/') return '/'
  return `/${pathname.replace(/^\/+|\/+$/g, '')}/`
}

function collectIndexFiles(directory, results = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) collectIndexFiles(fullPath, results)
    else if (entry.name === 'index.html') results.push(fullPath)
  }
  return results
}

if (!fs.existsSync(outDir)) {
  console.error('Orphan page check failed: out directory does not exist. Run next build first.')
  process.exit(1)
}

const files = collectIndexFiles(outDir)
const routes = new Set(files.map((file) => normalizedRoute(path.relative(outDir, path.dirname(file)))))
const inbound = new Map()

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8')
  const source = normalizedRoute(path.relative(outDir, path.dirname(file)))
  for (const match of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi)) {
    const href = match[1]
    if (!href.startsWith('/')) continue
    const target = normalizedRoute(href)
    if (!routes.has(target)) continue
    if (target === source) continue
    inbound.set(target, (inbound.get(target) || 0) + 1)
  }
}

const sitemapFile = path.join(outDir, 'sitemap.xml')
if (!fs.existsSync(sitemapFile)) {
  console.error('Orphan page check failed: out/sitemap.xml does not exist. Run next build first.')
  process.exit(1)
}

const sitemap = fs.readFileSync(sitemapFile, 'utf8')
const sitemapPages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => normalizedRoute(match[1]))
const orphans = sitemapPages.filter((page) => !inbound.get(page))

if (orphans.length > 0) {
  console.error('Orphan page check failed: these sitemap pages have no inbound link from any exported page.')
  for (const orphan of orphans) console.error(`- ${orphan}`)
  process.exit(1)
}

console.log(`Orphan page check passed: all ${sitemapPages.length} sitemap pages have at least one inbound link.`)
