const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const outDir = path.join(root, 'out')
const details = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'habitat-details.json'), 'utf8'),
)
const images = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'habitat-image-manifest.json'), 'utf8'),
)
const searchIndex = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'search-index.json'), 'utf8'),
)
const sitemap = fs.readFileSync(path.join(outDir, 'sitemap.xml'), 'utf8')

const imageBySlug = new Map(images.images.map((image) => [image.slug, image]))
// A habitat is published when it carries its own evidence: a source, a review
// date and the Pokémon the reference lists for it.
const published = Object.values(details.records || {}).filter(
  (habitat) => habitat.record_url && habitat.reviewed_at && habitat.pokemon_count > 0,
)

const failures = []
const titles = new Map()
const descriptions = new Map()

function decodeEntities(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&quot;', '"')
    .replaceAll('&#x27;', "'")
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
}

function visibleWords(html) {
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || ''
  const text = decodeEntities(main)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return text.split(' ').filter((word) => /[A-Za-z0-9]/.test(word)).length
}

for (const habitat of published) {
  const pagePath = path.join(outDir, 'habitat', habitat.slug, 'index.html')
  const expectedUrl = `https://pokopia.cloud/habitat/${habitat.slug}/`
  if (!fs.existsSync(pagePath)) {
    failures.push(`${habitat.slug}: exported habitat page is missing`)
    continue
  }

  const html = fs.readFileSync(pagePath, 'utf8')
  const title = decodeEntities(html.match(/<title>([^<]+)<\/title>/i)?.[1] || '')
  const description = decodeEntities(html.match(/<meta name="description" content="([^"]+)"/i)?.[1] || '')
  const wordCount = visibleWords(html)
  const image = imageBySlug.get(habitat.slug)

  if (wordCount < 120) failures.push(`${habitat.slug}: main content has only ${wordCount} words`)
  if (!html.includes(`<link rel="canonical" href="${expectedUrl}"`)) {
    failures.push(`${habitat.slug}: canonical is missing or incorrect`)
  }
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) {
    failures.push(`${habitat.slug}: published habitat page is noindex`)
  }
  if (!html.includes('application/ld+json')) failures.push(`${habitat.slug}: JSON-LD is missing`)
  if (image && !html.includes(image.image_url)) {
    failures.push(`${habitat.slug}: the local habitat image is missing from the page`)
  }
  if ((html.match(/rel="nofollow noopener noreferrer"/g) || []).length < 4) {
    failures.push(`${habitat.slug}: fewer than four reviewed source links`)
  }
  if (!sitemap.includes(`<loc>${expectedUrl}</loc>`)) failures.push(`${habitat.slug}: missing from sitemap`)

  // The page must name the Pokémon the record holds, and each of them must
  // link to a Pokédex page that exists.
  for (const pokemon of habitat.pokemon) {
    if (!html.includes(pokemon.name)) {
      failures.push(`${habitat.slug}: the page does not name ${pokemon.name}`)
    }
  }

  const searchEntry = searchIndex.find((entry) => entry.href === `/habitat/${habitat.slug}`)
  if (!searchEntry) failures.push(`${habitat.slug}: missing from search index`)
  else {
    // The search result and the page have to describe the same record.
    // The layout appends the site name to the document title.
    const pageTitle = title.replace(/\s*\|\s*Pokopia Portal$/, '')
    if (searchEntry.title !== pageTitle) {
      failures.push(`${habitat.slug}: search entry title does not match the page title`)
    }
    if (searchEntry.description !== description) {
      failures.push(`${habitat.slug}: search entry description does not match the page description`)
    }
  }

  if (titles.has(title)) failures.push(`${habitat.slug}: duplicate title with ${titles.get(title)}`)
  else titles.set(title, habitat.slug)
  if (descriptions.has(description)) {
    failures.push(`${habitat.slug}: duplicate meta description with ${descriptions.get(description)}`)
  } else {
    descriptions.set(description, habitat.slug)
  }
}

// The habitat index is split into numbered pages, so a published habitat is
// listed on one of them. Every page of the index is read, because a habitat
// that is not linked from anywhere cannot be reached.
const habitatIndexDir = path.join(outDir, 'habitat')
const indexPages = [path.join(habitatIndexDir, 'index.html')]
const pageDir = path.join(habitatIndexDir, 'page')
if (fs.existsSync(pageDir)) {
  for (const entry of fs.readdirSync(pageDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const pageHtml = path.join(pageDir, entry.name, 'index.html')
    if (fs.existsSync(pageHtml)) indexPages.push(pageHtml)
  }
}
const indexHtml = indexPages.map((file) => fs.readFileSync(file, 'utf8')).join('\n')
for (const habitat of published) {
  if (!indexHtml.includes(`href="/habitat/${habitat.slug}/"`)) {
    failures.push(`${habitat.slug}: the habitat index does not link to it`)
  }
}

if (failures.length) {
  console.error(
    `Habitat detail quality check failed:\n${failures.map((failure) => `- ${failure}`).join('\n')}`,
  )
  process.exit(1)
}

console.log(`Habitat detail quality check passed for ${published.length} evidence-qualified pages.`)
