// Long-lived Cloudflare OAuth login for wrangler.
//
// Wrangler's own `wrangler login` gives you only a ~2 minute window, and any
// stale browser tab that is still open can poison the callback with an old
// `state` (Cloudflare then redirects with a mismatched state and wrangler
// reports "user oauth invalid returned state"). This script does the same PKCE
// exchange by hand, waits as long as you like, and writes the result into
// wrangler's own credential file so `npx wrangler pages deploy` just works.
//
// Usage: node scripts/wrangler-login.js
//   NO_BROWSER=1 node scripts/wrangler-login.js   # do not open the browser
// Press Ctrl+C to abort.
//
// IMPORTANT: the redirect URI must stay http://localhost:8976/oauth/callback.
// Cloudflare only has that exact redirect URI registered for the wrangler
// client, and any other port is rejected with dash.cloudflare.com/oauth/error.

const http = require('http')
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')
const { exec } = require('child_process')

const CLIENT_ID = '54d11594-84e4-41aa-b438-e81b8fa78ee7'
const PORT = Number(process.argv[2] || 8976)
// A stale browser tab still redirects to the port it was opened with. Listening
// there too lets us tell the user which tab they actually clicked.
const STALE_PORT = Number(process.argv[3] || 0)
const REDIRECT_URI = `http://localhost:${PORT}/oauth/callback`
const WRANGLER_CONFIG = path.join(
  process.env.APPDATA || '',
  'xdg.config',
  '.wrangler',
  'config',
  'default.toml',
)

const base64url = (buf) =>
  Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')

const verifier = base64url(crypto.randomBytes(64))
const challenge = base64url(crypto.createHash('sha256').update(verifier).digest())
const state = base64url(crypto.randomBytes(24))

const authorizeUrl =
  `https://dash.cloudflare.com/oauth2/auth?response_type=code` +
  `&client_id=${CLIENT_ID}` +
  `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
  `&scope=${encodeURIComponent(
    'account:read user:read workers:write workers_kv:write workers_routes:write ' +
      'workers_scripts:write workers_tail:read d1:write pages:write zone:read ' +
      'ssl_certs:write ai:write ai-search:write ai-search:run queues:write ' +
      'pipelines:write secrets_store:write artifacts:write flagship:write ' +
      'containers:write cloudchamber:write connectivity:admin email_routing:write ' +
      'email_sending:write browser:write offline_access',
  )}` +
  `&state=${state}` +
  `&code_challenge=${challenge}` +
  `&code_challenge_method=S256`

function writeConfig({ accessToken, refreshToken, expiresIn, scopes }) {
  const existing = fs.existsSync(WRANGLER_CONFIG) ? fs.readFileSync(WRANGLER_CONFIG, 'utf8') : ''
  const scopeList = scopes && scopes.length ? scopes : []
  const scopeLine = `scopes = [ ${scopeList.map((s) => `"${s}"`).join(', ')} ]`
  const expiration = new Date(Date.now() + (expiresIn || 3600) * 1000).toISOString()

  const fields = {
    oauth_token: accessToken,
    expiration_time: expiration,
    refresh_token: refreshToken || '',
  }

  let output = existing
  for (const [key, value] of Object.entries(fields)) {
    const line = `${key} = "${value}"`
    const re = new RegExp(`^${key}\\s*=.*$`, 'm')
    if (re.test(output)) {
      output = output.replace(re, line)
    } else {
      output = `${line}\n${output}`
    }
  }
  const scopeRe = /^scopes\s*=.*$/m
  if (scopeRe.test(output)) output = output.replace(scopeRe, scopeLine)
  else output = `${scopeLine}\n${output}`

  fs.mkdirSync(path.dirname(WRANGLER_CONFIG), { recursive: true })
  fs.writeFileSync(WRANGLER_CONFIG, output, 'utf8')
  console.log('Wrote refreshed wrangler credentials to default.toml')
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  if (url.pathname !== '/oauth/callback') {
    res.writeHead(404)
    res.end('Not found')
    return
  }

  const returnedState = url.searchParams.get('state')
  const code = url.searchParams.get('code')
  const error = url.searchParams.get('error')

  if (error) {
    res.writeHead(400, { 'Content-Type': 'text/plain' })
    res.end(`Cloudflare returned an error: ${error}`)
    console.error('Authorization failed:', error)
    server.close()
    process.exit(1)
  }

  if (!code || returnedState !== state) {
    res.writeHead(400, { 'Content-Type': 'text/html' })
    res.end(
      '<html><body style="font-family:sans-serif;padding:2rem">' +
        '<h2>Wrong tab</h2><p>This authorization tab is out of date. Use the newest Cloudflare tab.</p>' +
        '</body></html>',
    )
    console.error(
      `MISMATCH: callback state=${returnedState ? returnedState.slice(0, 12) + '...' : 'none'} ` +
        `code=${code ? 'present' : 'missing'}, expected state=${state.slice(0, 12)}...  ` +
        'Keeping the listener alive in case the correct tab is clicked next.',
    )
    return
  }

  res.writeHead(200, { 'Content-Type': 'text/html' })
  res.end(
    '<html><body style="font-family:sans-serif;padding:2rem"><h2>Authorized</h2>' +
      '<p>You can close this tab and return to the terminal.</p></body></html>',
  )
  console.log('Authorization code received, exchanging it for a token...')

  try {
    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      client_id: CLIENT_ID,
      redirect_uri: REDIRECT_URI,
      code_verifier: verifier,
    })
    const tokenResponse = await fetch('https://dash.cloudflare.com/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
    const payload = await tokenResponse.json()
    if (!tokenResponse.ok || !payload.access_token) {
      throw new Error(`${tokenResponse.status} ${payload.error || ''} ${payload.error_description || ''}`)
    }
    writeConfig({
      accessToken: payload.access_token,
      refreshToken: payload.refresh_token,
      expiresIn: payload.expires_in,
      scopes: payload.scope ? payload.scope.split(' ') : undefined,
    })
    console.log('Login succeeded.')
    server.close()
    process.exit(0)
  } catch (err) {
    console.error('Token exchange failed:', err.message)
    server.close()
    process.exit(1)
  }
})

server.listen(PORT, '127.0.0.1', () => {
  console.log('Waiting for the Cloudflare authorization callback on port ' + PORT + ' (no time limit).')
  console.log('Opening the browser...')
  console.log('If the browser does not open, paste this URL into a NEW tab:')
  console.log(authorizeUrl)
  // Set NO_BROWSER=1 to keep the browser closed; the user opens the URL themselves.
  if (process.env.NO_BROWSER !== '1') {
    exec(`cmd.exe /c start "" "${authorizeUrl}"`)
  } else {
    console.log('NO_BROWSER=1, so the browser was not opened automatically.')
  }
})

// Diagnostic listener on the port older authorize tabs still point at.
if (STALE_PORT && STALE_PORT !== PORT) {
  http
    .createServer((req, res) => {
      const url = new URL(req.url, `http://localhost:${STALE_PORT}`)
      const received = url.searchParams.get('state')
      console.log(
        `DIAGNOSTIC: a callback arrived on the OLD port ${STALE_PORT} ` +
          `(state=${received ? received.slice(0, 12) + '...' : 'none'}). ` +
          `This is a stale browser tab. The correct tab redirects to port ${PORT}.`,
      )
      res.writeHead(400, { 'Content-Type': 'text/html' })
      res.end(
        '<html><body style="font-family:sans-serif;padding:2rem">' +
          '<h2>Wrong tab</h2>' +
          `<p>This authorization tab is out of date. Go back and use the <strong>newest</strong> ` +
          `Cloudflare tab that was just opened (it redirects to port ${PORT}).</p>` +
          '</body></html>',
      )
    })
    .listen(STALE_PORT, '127.0.0.1', () => {
      console.log(`Diagnostic listener for stale tabs on port ${STALE_PORT}.`)
    })
}

setTimeout(() => {
  console.error('No authorization received after 60 minutes. Giving up.')
  server.close()
  process.exit(1)
}, 60 * 60 * 1000).unref()
