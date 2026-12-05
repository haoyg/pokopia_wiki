const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..', '..')

/**
 * Shared helpers for the advertising integrations.
 *
 * The Adsterra unit snippets are the single source of truth for which third-party hosts
 * the site is allowed to embed. Every host referenced by a live unit is an approved ad
 * host, and nothing else may be embedded.
 */
function loadAdsterraConfig() {
  const file = path.join(root, 'config/adsterra.json')
  if (!fs.existsSync(file)) return null
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

function hostsFromSnippet(snippet) {
  const hosts = new Set()
  const pattern = /(?:src|href)\s*=\s*["']([^"']+)["']/gi
  let match
  while ((match = pattern.exec(snippet))) {
    const value = match[1].trim()
    try {
      const url = new URL(value.startsWith('//') ? `https:${value}` : value)
      if (url.protocol === 'http:' || url.protocol === 'https:') hosts.add(url.hostname)
    } catch {
      // Relative and malformed references are not hosts and are ignored here.
    }
  }
  return hosts
}

function adsterraState() {
  const config = loadAdsterraConfig()
  const hosts = new Set()
  const liveFormats = new Set()

  if (config) {
    for (const [format, unit] of Object.entries(config.units || {})) {
      if (!config.enabled || !unit || !unit.enabled || !unit.snippet || !unit.snippet.trim()) continue
      liveFormats.add(format)
      for (const host of hostsFromSnippet(unit.snippet)) hosts.add(host)
    }
  }

  const excludedRoutes = new Set((config && config.excluded_routes) || [])
  const permittedPrefixes = (config && config.permitted_route_prefixes) || []

  function routeAllowsAds(route) {
    if (!route) return false
    if (excludedRoutes.has(route)) return false
    return permittedPrefixes.some((prefix) => route.startsWith(prefix))
  }

  return {
    config,
    enabled: liveFormats.size > 0,
    hosts,
    liveFormats,
    routeAllowsAds,
  }
}

function isApprovedUrl(value, state) {
  const trimmed = String(value || '').trim()
  if (!/^(?:https?:)?\/\//i.test(trimmed)) return false
  try {
    const url = new URL(trimmed.startsWith('//') ? `https:${trimmed}` : trimmed)
    return state.hosts.has(url.hostname)
  } catch {
    return false
  }
}

/** Every external src referenced by the given tag name, in document order. */
function externalReferences(html, tagName) {
  const sources = []
  const tags = [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, 'gi'))]
  for (const tag of tags) {
    const source = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(tag[0])
    if (!source) continue
    const value = source[1].trim()
    if (!/^(?:https?:)?\/\//i.test(value)) continue
    sources.push(value)
  }
  return sources
}

/** External script sources that do not point at an approved advertising host. */
function unapprovedScripts(html, state) {
  return externalReferences(html, 'script').filter((source) => !isApprovedUrl(source, state))
}

/** Embedded frames that do not point at an approved advertising host. */
function unapprovedFrames(html, state) {
  return externalReferences(html, 'iframe').filter((source) => !isApprovedUrl(source, state))
}

/**
 * Approved advertising hosts that are referenced on a route that must stay ad-free.
 */
function adHostsOnBlockedRoute(html, route, state) {
  if (!state.enabled) return []
  if (state.routeAllowsAds(route)) return []
  const sources = [...externalReferences(html, 'script'), ...externalReferences(html, 'iframe')]
  return sources.filter((source) => isApprovedUrl(source, state))
}

module.exports = {
  adsterraState,
  adHostsOnBlockedRoute,
  externalReferences,
  hostsFromSnippet,
  isApprovedUrl,
  loadAdsterraConfig,
  unapprovedFrames,
  unapprovedScripts,
}
