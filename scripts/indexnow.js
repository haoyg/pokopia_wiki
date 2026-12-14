/**
 * IndexNow support for Bing.
 *
 * IndexNow is the protocol Bing (and the other participating engines) uses to
 * learn that a URL was added, updated or removed. It is the fastest way to
 * get a changed page crawled, which is what the "Missing or undiscovered
 * sitemap" report in Bing Webmaster Tools is ultimately about.
 *
 * Usage:
 *   node scripts/indexnow.js --prepare   Write public/<key>.txt (run before a build)
 *   node scripts/indexnow.js --notify    Tell Bing about the URLs that changed
 *   node scripts/indexnow.js --notify --all
 *                                       Tell Bing about every URL in out/sitemap.xml
 *   node scripts/indexnow.js --removed   Tell Bing about retired URLs so they drop fast
 *   node scripts/indexnow.js --url <u>   Tell Bing about one extra URL
 *   node scripts/indexnow.js --notify --seed
 *                                       Record the current build as the baseline
 *   node scripts/indexnow.js --notify --dry-run
 *                                       Print what would be sent, send nothing
 *
 * The key lives in indexnow.key at the repository root. It is not a secret:
 * IndexNow requires it to be readable at https://<host>/<key>.txt.
 *
 * `--notify` only sends what actually changed. Bing meters every IndexNow
 * request against the site's crawl quota, and re-announcing all ~1050 URLs on
 * every deploy is what burns that quota. The changed set is computed by
 * hashing the exported HTML of every sitemap URL and comparing it with the
 * snapshot taken during the previous notification (.cache/indexnow-state.json).
 * New URLs, edited URLs and URLs that disappeared are all included; untouched
 * URLs are not.
 */

const fs = require('node:fs')
const path = require('node:path')
const https = require('node:https')
const crypto = require('node:crypto')

const root = path.join(__dirname, '..')
const KEY_FILE = path.join(root, 'indexnow.key')
const STATE_FILE = path.join(root, '.cache', 'indexnow-state.json')
const HOST = 'pokopia.cloud'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const MAX_URLS = 10000

function readKey() {
  if (!fs.existsSync(KEY_FILE)) {
    console.error('indexnow.key is missing. Create it with a 32 character hex string.')
    process.exit(1)
  }
  const key = fs.readFileSync(KEY_FILE, 'utf8').trim()
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    console.error('indexnow.key does not contain a valid key.')
    process.exit(1)
  }
  return key
}

/** IndexNow requires the key to be served from the root of the host. */
function prepare() {
  const key = readKey()
  const target = path.join(root, 'public', `${key}.txt`)
  fs.writeFileSync(target, `${key}\n`)
  console.log(`indexnow: key file ready at public/${key}.txt`)
}

function urlsFromSitemap() {
  const sitemap = path.join(root, 'out', 'sitemap.xml')
  if (!fs.existsSync(sitemap)) {
    console.error('out/sitemap.xml does not exist. Run next build before notifying Bing.')
    process.exit(1)
  }
  const xml = fs.readFileSync(sitemap, 'utf8')
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
}

/** The exported file that backs a sitemap URL. */
function fileForUrl(url) {
  const pathname = new URL(url).pathname
  const segments = pathname.split('/').filter(Boolean)
  return path.join(root, 'out', ...segments, 'index.html')
}

/**
 * The exported HTML is not byte-stable between builds: Next.js stamps every
 * page with a fresh build id (as an HTML comment and inside the flight
 * payload), and the hashed filenames of the JS/CSS chunks change whenever the
 * code changes. Both are noise for a change detector, so they are neutralised
 * before the page is hashed. What is left is the markup a crawler reads.
 */
function normalizeHtml(html) {
  const buildId = html.match(/<!--([A-Za-z0-9+/=_-]{16,48})-->/)
  if (buildId) html = html.split(buildId[1]).join('BUILDID')
  html = html
    .replace(/<script>self\.__next_f\.push[\s\S]*?<\/script>/g, '')
    .replace(/<script src="[^"]*"[^>]*><\/script>/g, '')
  return html.replace(/(\/_next\/static\/[A-Za-z0-9_\-/]*?)[0-9a-f]{16,40}(?=[."'])/g, '$1HASH')
}

function hashFile(file) {
  if (!fs.existsSync(file)) return null
  const html = fs.readFileSync(file, 'utf8')
  return crypto.createHash('sha1').update(normalizeHtml(html)).digest('hex')
}

/** Hash the exported HTML of every sitemap URL. */
function snapshot() {
  const hashes = {}
  for (const url of urlsFromSitemap()) {
    hashes[url] = hashFile(fileForUrl(url))
  }
  return hashes
}

function readState() {
  if (!fs.existsSync(STATE_FILE)) return null
  try {
    const parsed = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'))
    return parsed && typeof parsed === 'object' ? parsed.hashes || null : null
  } catch {
    console.warn('indexnow: the state file is unreadable, treating it as a first run')
    return null
  }
}

function writeState(hashes) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true })
  fs.writeFileSync(STATE_FILE, `${JSON.stringify({ host: HOST, hashes }, null, 2)}\n`)
}

/**
 * The URLs Bing has to hear about: everything that was added, edited or
 * removed since the last notification.
 */
function changedUrls(hashes, previous) {
  const added = []
  const edited = []
  const removed = []

  for (const [url, hash] of Object.entries(hashes)) {
    if (!(url in previous)) added.push(url)
    else if (previous[url] !== hash) edited.push(url)
  }
  for (const url of Object.keys(previous)) {
    if (!(url in hashes)) removed.push(url)
  }

  return { added, edited, removed, changed: [...added, ...edited, ...removed] }
}

function post(body) {
  const payload = JSON.stringify(body)
  return new Promise((resolve, reject) => {
    const request = https.request(
      ENDPOINT,
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'content-length': Buffer.byteLength(payload),
        },
        timeout: 30000,
      },
      (response) => {
        let text = ''
        response.on('data', (chunk) => {
          text += chunk
        })
        response.on('end', () => resolve({ status: response.statusCode, body: text }))
      }
    )
    request.on('timeout', () => request.destroy(new Error('IndexNow request timed out')))
    request.on('error', reject)
    request.write(payload)
    request.end()
  })
}

async function notify(urls) {
  const key = readKey()
  const unique = [...new Set(urls)].slice(0, MAX_URLS)
  if (unique.length === 0) {
    console.log('indexnow: nothing to notify')
    return true
  }

  const response = await post({
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: unique,
  })

  // IndexNow answers 200 when accepted, 202 when queued for processing.
  if (response.status === 200 || response.status === 202) {
    console.log(`indexnow: notified Bing about ${unique.length} URL(s) (HTTP ${response.status})`)
    return true
  }
  console.error(`indexnow: Bing rejected the notification (HTTP ${response.status}) ${response.body}`)
  process.exit(1)
}

const args = process.argv.slice(2)

/**
 * Retired URLs are sent to Bing as well. Re-crawling them is what makes the
 * 301 and 410 responses replace the "Not found" state that Bing recorded for
 * them, so they leave the index instead of staying in the crawl error list.
 */
function urlsFromMigrationMap() {
  const manifest = path.join(root, 'reports', 'url-redirect-map.json')
  if (!fs.existsSync(manifest)) {
    console.error('reports/url-redirect-map.json does not exist.')
    process.exit(1)
  }
  const parsed = JSON.parse(fs.readFileSync(manifest, 'utf8'))
  return parsed.urls.map((entry) => `https://${HOST}${entry.url}`)
}

if (args.includes('--prepare')) {
  prepare()
} else if (args.includes('--notify')) {
  const hashes = snapshot()
  const previous = readState()
  const all = args.includes('--all')

  // --seed records the current build as the baseline without telling Bing
  // anything, so the first real deploy only announces what changed.
  if (args.includes('--seed')) {
    writeState(hashes)
    console.log(`indexnow: seeded the baseline with ${Object.keys(hashes).length} URL(s)`)
    process.exit(0)
  }

  const diff = previous ? changedUrls(hashes, previous) : null
  const urls = all || !diff ? Object.keys(hashes) : diff.changed

  if (!all && diff) {
    console.log(
      `indexnow: ${urls.length} changed URL(s) (${diff.added.length} new, ${diff.edited.length} edited, ${diff.removed.length} removed) out of ${Object.keys(hashes).length}`,
    )
  }

  if (args.includes('--dry-run')) {
    for (const url of urls.slice(0, 50)) console.log(`  ${url}`)
    if (urls.length > 50) console.log(`  ... and ${urls.length - 50} more`)
    console.log('indexnow: dry run, nothing was sent')
  } else {
    notify(urls).then((ok) => {
      if (ok && !all) writeState(hashes)
    })
  }
} else if (args.includes('--removed')) {
  notify(urlsFromMigrationMap())
} else if (args.includes('--url')) {
  const url = args[args.indexOf('--url') + 1]
  if (!url) {
    console.error('indexnow: --url needs a URL')
    process.exit(1)
  }
  notify([url])
} else {
  console.log('indexnow: use --prepare, --notify, or --url <url>')
}
