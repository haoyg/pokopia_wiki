export const BASE_URL = 'https://pokopia.cloud'

export function canonicalUrl(path = '/') {
  const trailingSlash = path.endsWith('/') ? '' : '/'
  return `${BASE_URL}${path}${trailingSlash}`
}

/**
 * Normalize an href to the canonical trailing-slash form this site is served
 * with (Next.js `trailingSlash: true`).
 *
 * Cloudflare Pages answers the slash-less variant of every path with a 308, so
 * a link to `/guides/x` costs a crawler two requests instead of one. Pointing
 * internal links straight at the canonical form removes that redirect hop.
 *
 * External URLs, protocol-relative URLs, asset paths (anything with a file
 * extension in the last segment) and query-only links are returned unchanged.
 */
export function normalizeHref(href: string): string
export function normalizeHref(href?: string | null): string | undefined
export function normalizeHref(href?: string | null): string | undefined {
  if (typeof href !== 'string') return undefined
  if (!href.startsWith('/') || href.startsWith('//')) return href

  const hashIndex = href.indexOf('#')
  const hash = hashIndex === -1 ? '' : href.slice(hashIndex)
  const withoutHash = hashIndex === -1 ? href : href.slice(0, hashIndex)

  const queryIndex = withoutHash.indexOf('?')
  const query = queryIndex === -1 ? '' : withoutHash.slice(queryIndex)
  const pathname = queryIndex === -1 ? withoutHash : withoutHash.slice(0, queryIndex)

  const lastSegment = pathname.slice(pathname.lastIndexOf('/') + 1)
  if (/\.[a-z0-9]{2,5}$/i.test(lastSegment)) return href

  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`
  return `${normalized}${query}${hash}`
}
