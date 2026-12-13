#!/usr/bin/env node
/**
 * Reads the Search Console data for pokopia.cloud.
 *
 * Why this exists: the site has no analytics pipeline of its own. Clarity is
 * opt-in and client-side only, so the only record of how the pages perform is
 * the one Google keeps. Without this script the operating account has to read
 * the numbers off the Search Console screens by hand, and the page-indexing
 * report - the "Crawled - currently not indexed" list - cannot be joined to
 * the URL manifest at all.
 *
 * It reads two things:
 *
 *   --performance   the Search Analytics API: clicks, impressions, click
 *                   through rate and average position per page and per query,
 *                   for a date range.
 *   --inspection    the URL Inspection API: the indexing state of each URL
 *                   asked for, with the reason when it is not indexed.
 *
 * Access: a Google Cloud service account whose email has been added as a user
 * on the pokopia.cloud Search Console property. The key file is read from
 * GSC_KEY_FILE, or from .gsc/service-account.json when that file exists.
 * The key never leaves the machine and is not committed - .gitignore already
 * covers the .gsc directory.
 *
 * Usage:
 *   node scripts/gsc-report.js --performance --days=28
 *   node scripts/gsc-report.js --performance --days=90 --limit=40
 *   node scripts/gsc-report.js --inspection --urls=out/inspection-urls.txt
 *   node scripts/gsc-report.js --sitemaps
 */

const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')

const root = path.join(__dirname, '..')
const SITE = 'sc-domain:pokopia.cloud'
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly'

const args = process.argv.slice(2)
const flag = (name) => args.includes(`--${name}`)
const value = (name, fallback) => {
  const found = args.find((arg) => arg.startsWith(`--${name}=`))
  return found ? found.slice(name.length + 3) : fallback
}

const days = Number(value('days', '28'))
const limit = Number(value('limit', '25'))
const property = value('property', SITE)

function keyFilePath() {
  if (process.env.GSC_KEY_FILE) return path.resolve(process.env.GSC_KEY_FILE)
  const local = path.join(root, '.gsc', 'service-account.json')
  if (fs.existsSync(local)) return local
  return null
}

function base64url(input) {
  return Buffer.from(input).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

// The service account signs its own request. The scope and the subject of the
// token are the audience and the issuer of the assertion, and the assertion
// is signed with the private key from the key file.
function assertion(key) {
  const now = Math.floor(Date.now() / 1000)
  const header = base64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))
  const claims = base64url(
    JSON.stringify({
      iss: key.client_email,
      scope: SCOPE,
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  )
  const signature = crypto
    .sign('RSA-SHA256', Buffer.from(`${header}.${claims}`), key.private_key)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
  return `${header}.${claims}.${signature}`
}

async function accessToken(key) {
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: assertion(key),
    }),
  })
  const body = await response.json()
  if (!response.ok) {
    throw new Error(`token exchange failed (${response.status}): ${body.error_description || body.error}`)
  }
  return body.access_token
}

async function api(token, url, payload) {
  const response = await fetch(url, {
    method: payload ? 'POST' : 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: payload ? JSON.stringify(payload) : undefined,
  })
  const text = await response.text()
  let body
  try {
    body = JSON.parse(text)
  } catch {
    body = { raw: text }
  }
  if (!response.ok) {
    const message = body.error?.message || text
    throw new Error(`${response.status} ${message}`)
  }
  return body
}

function dateRange(daysBack) {
  const end = new Date()
  const start = new Date()
  start.setDate(start.getDate() - daysBack)
  const format = (date) => date.toISOString().slice(0, 10)
  return { startDate: format(start), endDate: format(end) }
}

// The pages are grouped by the family they belong to, because a page count
// means nothing on its own and a family count shows which part of the site
// Google is reading.
function familyOf(page) {
  if (page.startsWith('/guides/how-to-get-')) return 'material guides'
  if (page.startsWith('/guides/human-record-locations')) return 'human records'
  if (page.startsWith('/pokedex/')) return 'pokedex'
  if (page.startsWith('/habitat/')) return 'habitat'
  if (page.startsWith('/guides/')) return 'guides'
  if (page.startsWith('/news/')) return 'news'
  return 'other'
}

async function performance(token) {
  const range = dateRange(days)
  const body = await api(token, `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/searchAnalytics/query`, {
    startDate: range.startDate,
    endDate: range.endDate,
    dimensions: ['page'],
    rowLimit: 25000,
  })
  const rows = body.rows || []
  console.log(`Search Console performance for ${property}, ${range.startDate} to ${range.endDate}`)
  console.log(`${rows.length} page(s) with impressions.`)
  console.log('')

  const families = new Map()
  let clicks = 0
  let impressions = 0
  for (const row of rows) {
    clicks += row.clicks || 0
    impressions += row.impressions || 0
    const family = familyOf(row.keys?.[0] || '')
    if (!families.has(family)) families.set(family, { pages: 0, clicks: 0, impressions: 0 })
    const entry = families.get(family)
    entry.pages += 1
    entry.clicks += row.clicks || 0
    entry.impressions += row.impressions || 0
  }
  console.log('By family:')
  for (const [family, entry] of [...families.entries()].sort((a, b) => b[1].impressions - a[1].impressions)) {
    console.log(
      `- ${family}: ${entry.pages} page(s), ${entry.clicks} click(s), ${entry.impressions} impression(s)`,
    )
  }
  console.log('')
  console.log(`Total: ${clicks} click(s), ${impressions} impression(s).`)

  console.log('')
  console.log('Top pages by impressions:')
  for (const row of rows.sort((a, b) => (b.impressions || 0) - (a.impressions || 0)).slice(0, limit)) {
    console.log(
      `- ${row.keys?.[0]}: ${row.clicks || 0} click(s), ${row.impressions || 0} impression(s), position ${Number(row.position || 0).toFixed(1)}`,
    )
  }
}

async function inspection(token) {
  const file = value('urls', 'reports/inspection-urls.txt')
  const listPath = path.isAbsolute(file) ? file : path.join(root, file)
  if (!fs.existsSync(listPath)) {
    throw new Error(`no URL list at ${listPath}. Write one URL per line, or pass --urls=<path>.`)
  }
  const urls = fs
    .readFileSync(listPath, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  const counts = new Map()
  const notIndexed = []

  for (const url of urls) {
    const body = await api(token, 'https://urlinspection.googleapis.com/v1/urlInspection:index', {
      inspectionUrl: url,
      siteUrl: property,
      languageCode: 'en-US',
    })
    const result = body.inspectionResult?.indexStatusResult
    const verdict = result?.verdict || 'UNKNOWN'
    counts.set(verdict, (counts.get(verdict) || 0) + 1)
    if (verdict !== 'PASS' && verdict !== 'NEUTRAL') {
      notIndexed.push({
        url,
        verdict,
        coverage: result?.coverageState || 'not recorded',
        robots: result?.robotsTxtState || 'not recorded',
        indexing: result?.indexingState || 'not recorded',
      })
    }
    process.stdout.write(`\rchecked ${counts.size ? '' : ''}${[...counts.values()].reduce((a, b) => a + b, 0)}/${urls.length}`)
  }

  console.log('')
  console.log(`Inspection of ${urls.length} URL(s):`)
  for (const [verdict, count] of counts) console.log(`- ${verdict}: ${count}`)
  if (notIndexed.length > 0) {
    console.log('')
    console.log('Not indexed:')
    for (const entry of notIndexed) {
      console.log(`- ${entry.url}: ${entry.verdict}, ${entry.coverage}, robots ${entry.robots}, indexing ${entry.indexing}`)
    }
  }
}

async function sitemaps(token) {
  const body = await api(token, `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(property)}/sitemaps`)
  for (const entry of body.sitemap || []) {
    console.log(`- ${entry.path}`)
    console.log(`  uploaded ${entry.lastSubmitted || 'unknown'}, ${entry.isProcessing ? 'processing' : 'processed'}`)
    if (entry.errors) console.log(`  errors: ${entry.errors}`)
    if (entry.warnings) console.log(`  warnings: ${entry.warnings}`)
    if (entry.contents) {
      console.log(`  submitted ${entry.contents[0].submitted}, indexed ${entry.contents[0].indexed}`)
    }
  }
}

async function main() {
  const keyPath = keyFilePath()
  if (!keyPath) {
    console.error(
      'No Search Console key found. Set GSC_KEY_FILE to a service account JSON file, or put it at .gsc/service-account.json.\n' +
        'The service account email has to be added as a user on the pokopia.cloud property first.',
    )
    process.exit(1)
  }
  const key = JSON.parse(fs.readFileSync(keyPath, 'utf8'))
  const token = await accessToken(key)

  if (flag('sitemaps')) return sitemaps(token)
  if (flag('inspection')) return inspection(token)
  return performance(token)
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message || error)
    process.exit(1)
  })
}
