import adsterraConfig from '../../config/adsterra.json'

export type AdsterraFormat = 'native-banner' | 'banner' | 'rectangle'

export interface AdsterraScriptPart {
  kind: 'inline' | 'external'
  content?: string
  src?: string
  attributes: Record<string, string>
}

export interface AdsterraSnippet {
  markup: string
  scripts: AdsterraScriptPart[]
  size: { width: number; height: number } | null
  hasInlineConfig: boolean
}

export interface AdsterraUnit {
  key: string
  format: AdsterraFormat
  label: string
  snippet: string
}

const SCRIPT_PATTERN = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi
const ATTRIBUTE_PATTERN = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g
const WIDTH_PATTERN = /['"]?width['"]?\s*:\s*(\d+)/i
const HEIGHT_PATTERN = /['"]?height['"]?\s*:\s*(\d+)/i

const ATTRIBUTE_ALIASES: Record<string, string> = {
  fetchpriority: 'fetchPriority',
}

function parseAttributes(raw: string): Record<string, string> {
  const attributes: Record<string, string> = {}
  let match
  ATTRIBUTE_PATTERN.lastIndex = 0
  while ((match = ATTRIBUTE_PATTERN.exec(raw))) {
    const name = match[1].toLowerCase()
    const value = match[2] ?? match[3] ?? match[4] ?? ''
    attributes[ATTRIBUTE_ALIASES[name] || name] = value
  }
  return attributes
}

/**
 * Splits an Adsterra snippet into the markup it renders and the scripts it loads.
 *
 * Two shapes exist. The classic banner unit sets a global `atOptions` object in an
 * inline script and then loads a loader script that reads that global. The native banner
 * unit instead loads a single script next to a container element. The distinction matters
 * because the loader of the classic unit must run before any other unit overwrites the
 * global, so its script cannot be deferred.
 */
export function parseAdsterraSnippet(snippet: string): AdsterraSnippet {
  const scripts: AdsterraScriptPart[] = []

  const markup = snippet
    .replace(SCRIPT_PATTERN, (_match, rawAttributes: string, content: string) => {
      const attributes = parseAttributes(rawAttributes)
      const source = attributes.src
      delete attributes.src
      // Loading behaviour is decided here, not taken from the snippet.
      delete attributes.async
      delete attributes.defer
      if (source) {
        scripts.push({ kind: 'external', src: source, attributes })
      } else {
        scripts.push({ kind: 'inline', content, attributes })
      }
      return ''
    })
    .trim()

  const inlineContent = scripts
    .filter((script) => script.kind === 'inline')
    .map((script) => script.content || '')
    .join('\n')

  const width = WIDTH_PATTERN.exec(inlineContent)?.[1]
  const height = HEIGHT_PATTERN.exec(inlineContent)?.[1]

  return {
    markup,
    scripts,
    size: width && height ? { width: Number(width), height: Number(height) } : null,
    hasInlineConfig: scripts.some((script) => script.kind === 'inline'),
  }
}

/**
 * Resolves a placement to the ad units that fill it. A placement may point at a single
 * unit or at a group of units, for example a desktop banner and a mobile banner that are
 * switched by a media query.
 */
export function adsterraUnits(format: AdsterraFormat): AdsterraUnit[] {
  const groups = (adsterraConfig.groups || {}) as Record<string, string[]>
  const units = (adsterraConfig.units || {}) as Record<
    string,
    { enabled?: boolean; label?: string; snippet?: string } | undefined
  >
  const keys = groups[format] || [format]
  const resolved: AdsterraUnit[] = []

  for (const key of keys) {
    const unit = units[key]
    if (!adsterraConfig.enabled || !unit?.enabled || !unit.snippet?.trim()) continue
    resolved.push({
      key,
      format,
      label: unit.label || 'Sponsored',
      snippet: unit.snippet,
    })
  }

  return resolved
}
