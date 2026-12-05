const fs = require('fs')
const path = require('path')
const {
  adsterraState,
  externalReferences,
  isApprovedUrl,
  loadAdsterraConfig,
} = require('./lib/ad-network')

const root = process.cwd()
const outputDir = path.join(root, 'out')
const issues = []

const config = loadAdsterraConfig()
if (!config) {
  console.error('Adsterra integration check failed: config/adsterra.json is missing.')
  process.exit(1)
}

const state = adsterraState()
const traffic = JSON.parse(
  fs.readFileSync(path.join(root, 'config/adsense-traffic-integrity.json'), 'utf8'),
)
const consent = JSON.parse(
  fs.readFileSync(path.join(root, 'config/consent-management.json'), 'utf8'),
)

const INTRUSIVE_FORMATS = ['popunder', 'push', 'push-notification', 'social-bar', 'interstitial']
const AD_SLOT_MARKER = 'adsterra-slot'
const AD_SCRIPT_PATTERN = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi
const AD_SLOT_PATTERN = /<aside class="adsterra-slot[\s\S]*?<\/aside>/g

// 1. Configuration coherence.
for (const group of Object.keys(config.groups || {})) {
  if (!config.permitted_formats.includes(group)) {
    issues.push(`ad placement "${group}" is not listed in permitted_formats`)
  }
  for (const unit of (config.groups || {})[group] || []) {
    if (!config.units || !config.units[unit]) {
      issues.push(`ad placement "${group}" references an unknown ad unit "${unit}"`)
    }
  }
}
for (const key of Object.keys(config.units || {})) {
  if (INTRUSIVE_FORMATS.includes(key)) {
    issues.push(`intrusive ad format "${key}" must not be configured on this site`)
  }
  const unit = config.units[key]
  if (config.enabled && unit && unit.enabled && !unit.snippet.trim()) {
    issues.push(`ad unit "${key}" is enabled but has no snippet`)
  }
}

// 2. AdSense must stay switched off while Adsterra runs. AdSense has not been approved
//    for this site yet, and Google does not allow intrusive third-party ad code.
if (state.enabled) {
  if (traffic.ad_code_enabled !== false || traffic.placement_scope !== 'none') {
    issues.push('AdSense ad code must stay disabled while Adsterra advertising is enabled')
  }
  const declared = (consent.non_google_ad_networks || []).map((entry) =>
    String(entry.network || entry).toLowerCase(),
  )
  if (!declared.includes('adsterra')) {
    issues.push('config/consent-management.json must declare adsterra in non_google_ad_networks')
  }
}

if (!fs.existsSync(outputDir)) {
  console.error('Adsterra integration check failed: out directory does not exist. Run next build first.')
  process.exit(1)
}

function collectHtmlFiles(directory) {
  const files = []
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...collectHtmlFiles(full))
    else if (entry.isFile() && entry.name.endsWith('.html') && entry.name !== 'og-image-template.html') {
      files.push(full)
    }
  }
  return files
}

function routeForFile(file) {
  const relative = path.relative(outputDir, file).split(path.sep).join('/')
  if (relative === 'index.html') return '/'
  if (relative === '404.html') return '/404.html'
  return `/${relative.replace(/\/index\.html$/, '')}`
}

const htmlFiles = collectHtmlFiles(outputDir)
const pagesWithAds = []

for (const file of htmlFiles) {
  const relative = path.relative(root, file)
  const route = routeForFile(file)
  const html = fs.readFileSync(file, 'utf8')

  if (/\badsbygoogle\b/i.test(html)) {
    issues.push(`${relative} contains AdSense tags while AdSense approval is pending`)
  }

  const sources = [
    ...externalReferences(html, 'script'),
    ...externalReferences(html, 'iframe'),
  ]
  const adSources = sources.filter((source) => isApprovedUrl(source, state))

  if (html.includes(AD_SLOT_MARKER)) {
    pagesWithAds.push(route)
    if (!state.enabled) {
      issues.push(`${relative} renders an advertising slot while advertising is disabled`)
    }
    if (!state.routeAllowsAds(route)) {
      issues.push(`${relative} renders an advertising slot on a route that must stay ad-free`)
    }
  }

  for (const source of sources) {
    if (!isApprovedUrl(source, state)) {
      issues.push(`${relative} loads an unreviewed third-party resource: ${source}`)
    }
  }

  if (adSources.length && !state.routeAllowsAds(route)) {
    issues.push(`${relative} loads advertising on a route that must stay ad-free`)
  }

  // The ad loaders share one global configuration object. A loader that has a configuration
  // of its own must read it as a blocking script, and a loader without one must wait for
  // the document to be parsed.
  for (const slot of html.matchAll(AD_SLOT_PATTERN)) {
    let configured = false
    for (const script of slot[0].matchAll(AD_SCRIPT_PATTERN)) {
      const attributes = script[1] || ''
      const content = script[2] || ''
      const source = (attributes.match(/\bsrc\s*=\s*"([^"]*)"/i) || [])[1]

      if (!source) {
        if (/atOptions\s*=/.test(content)) configured = true
        continue
      }
      if (!isApprovedUrl(source, state)) continue

      const asynchronous = /\basync\s*=/i.test(attributes)
      const deferred = /\bdefer\s*=/i.test(attributes)
      if (configured && (asynchronous || deferred)) {
        issues.push(`${relative} defers an ad loader that reads the shared ad configuration`)
      }
      if (!configured && !deferred) {
        issues.push(`${relative} runs an ad loader before its ad container is parsed`)
      }
    }
  }
}

// 3. Every enabled unit must actually appear on the rendered site.
for (const format of state.liveFormats) {
  const marker = `adsterra-slot--${format}`
  const rendered = htmlFiles.some((file) =>
    fs.readFileSync(file, 'utf8').includes(marker),
  )
  if (!rendered) {
    issues.push(`ad unit "${format}" is enabled but no rendered page carries it`)
  }
}

// 4. A native banner renders into a container that must exist before its loader runs.
const nativeUnits = Object.entries(config.units || {}).filter(
  ([, unit]) => unit && unit.enabled && /id="container-[a-z0-9]+"/i.test(unit.snippet || ''),
)
for (const [key, unit] of nativeUnits) {
  const containerId = (unit.snippet.match(/id="(container-[a-z0-9]+)"/i) || [])[1]
  const adKey = (unit.snippet.match(/\/21\/([a-z0-9]+)/i) || [])[1]
  if (!containerId || !adKey) continue
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8')
    const containerAt = html.indexOf(`id="${containerId}"`)
    if (containerAt === -1) continue
    const loaderAt = html.indexOf(`/21/${adKey}`)
    if (loaderAt !== -1 && loaderAt < containerAt) {
      const relative = path.relative(root, file)
      issues.push(`${relative} loads the native ad before its container exists`)
    }
  }
}

// 5. The privacy policy must name the advertising provider once ads are live.
if (state.enabled) {
  const privacyPage = path.join(outputDir, 'privacy-policy', 'index.html')
  if (!fs.existsSync(privacyPage)) {
    issues.push('the privacy policy page is missing, so advertising cannot be disclosed')
  } else if (!/adsterra/i.test(fs.readFileSync(privacyPage, 'utf8'))) {
    issues.push('the privacy policy does not name Adsterra as an advertising provider')
  }
}

if (issues.length > 0) {
  console.error('Adsterra integration check failed:')
  for (const issue of [...new Set(issues)].sort()) console.error(`- ${issue}`)
  process.exit(1)
}

console.log(
  state.enabled
    ? `Adsterra integration check passed for ${htmlFiles.length} exported pages: ${pagesWithAds.length} pages carry advertising, all third-party resources point at reviewed ad hosts, and no advertising appears outside the approved routes.`
    : `Adsterra integration check passed for ${htmlFiles.length} exported pages: advertising is disabled and no ad units are rendered.`,
)
