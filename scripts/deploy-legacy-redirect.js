/**
 * Deploys the pokopia.wiki -> pokopia.cloud redirect Worker and binds it to
 * both hosts on the pokopia.wiki zone.
 *
 * Credentials: set CLOUDFLARE_API_TOKEN, or CLOUDFLARE_OAUTH_TOKEN for a
 * wrangler OAuth token (the OAuth token carries workers_scripts:write and
 * workers_routes:write; a plain API token needs those permissions granted
 * explicitly).
 *
 * Usage: node scripts/deploy-legacy-redirect.js
 */

const fs = require('node:fs')
const path = require('node:path')

const ACCOUNT = 'e0c4019cf5afa5bd0b11d8be1502a089'
const ZONE = '2265010533e41c78d562af29d72bec03'
const SCRIPT = 'pokopia-redirect'
const HOSTS = ['pokopia.wiki', 'www.pokopia.wiki']
const SOURCE = path.join(__dirname, '..', 'workers', 'pokopia-redirect.js')

function token() {
  const value = process.env.CLOUDFLARE_API_TOKEN || process.env.CLOUDFLARE_OAUTH_TOKEN
  if (!value) {
    console.error('Set CLOUDFLARE_API_TOKEN or CLOUDFLARE_OAUTH_TOKEN.')
    process.exit(1)
  }
  return value
}

async function main() {
  const source = fs.readFileSync(SOURCE, 'utf8')

  const form = new FormData()
  form.set(
    'metadata',
    new File(
      [
        JSON.stringify({
          main_module: 'worker.js',
          compatibility_date: '2024-11-06',
          compatibility_flags: ['nodejs_compat'],
          workers_dev: false,
        }),
      ],
      'metadata.json',
      { type: 'application/json' },
    ),
  )
  form.set(
    'worker.js',
    new File([source], 'worker.js', { type: 'application/javascript+module' }),
  )

  const upload = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/workers/scripts/${SCRIPT}`,
    {
      method: 'PUT',
      headers: { authorization: `Bearer ${token()}` },
      body: form,
    },
  )
  if (!upload.ok) {
    const body = await upload.text()
    throw new Error(`upload -> HTTP ${upload.status}: ${body.slice(0, 300)}`)
  }
  console.log(`uploaded script ${SCRIPT}`)

  const headers = { authorization: `Bearer ${token()}` }
  const existing = await fetch(`https://api.cloudflare.com/client/v4/zones/${ZONE}/workers/routes`, {
    headers,
  })
  const routes = (await existing.json()).result || []

  for (const host of HOSTS) {
    const pattern = `${host}/*`
    const already = routes.find((route) => route.pattern === pattern)
    if (already && already.script === SCRIPT) {
      console.log(`route ${pattern} already points at ${SCRIPT}`)
      continue
    }
    if (already) {
      const removed = await fetch(
        `https://api.cloudflare.com/client/v4/zones/${ZONE}/workers/routes/${encodeURIComponent(pattern)}`,
        { method: 'DELETE', headers },
      )
      console.log(`removed the old route ${pattern} (HTTP ${removed.status})`)
    }
    const created = await fetch(`https://api.cloudflare.com/client/v4/zones/${ZONE}/workers/routes`, {
      method: 'POST',
      headers: { ...headers, 'content-type': 'application/json' },
      body: JSON.stringify({ pattern, script: SCRIPT }),
    })
    if (!created.ok) {
      const body = await created.text()
      throw new Error(`route ${pattern} -> HTTP ${created.status}: ${body.slice(0, 300)}`)
    }
    console.log(`route ${pattern} -> ${SCRIPT}`)
  }
}

main().catch((error) => {
  console.error(`failed: ${error.message}`)
  process.exit(1)
})
