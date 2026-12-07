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
 *   node scripts/indexnow.js --notify    Tell Bing about the URLs in out/sitemap.xml
 *   node scripts/indexnow.js --removed   Tell Bing about retired URLs so they drop fast
 *   node scripts/indexnow.js --url <u>   Tell Bing about one extra URL
 *
 * The key lives in indexnow.key at the repository root. It is not a secret:
 * IndexNow requires it to be readable at https://<host>/<key>.txt.
 */

const fs = require('node:fs')
const path = require('node:path')
const https = require('node:https')

const root = path.join(__dirname, '..')
const KEY_FILE = path.join(root, 'indexnow.key')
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
    return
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
    return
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
  notify(urlsFromSitemap())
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
