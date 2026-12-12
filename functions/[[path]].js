/**
 * Pages Function for permanently removed URLs and for the not-found route.
 *
 * Cloudflare Pages' `_redirects` file only understands 301/302/303/307/308 —
 * 404 and 410 codes in that file are silently ignored. The removal rules in
 * docs/CONTENT_VERIFICATION_WORKFLOW.md require a 410 for legacy URLs that
 * have no replacement and no valid subject, so those responses are produced
 * here instead.
 *
 * Pages also serves the exported `404.html` error document at `/404` and
 * `/404/` with a 200 status, which turns those paths into soft 404s. They are
 * answered with a real 404 status here instead.
 *
 * Only the paths listed in functions/_routes.json reach this function, so
 * every other request is still served straight from the static asset store
 * and never touches the Worker.
 */

const REMOVED_PATHS = new Set([
  // Reviewed in reports/url-redirect-map.json (recommendation "gone"): the
  // subject has no live equivalent and the retired copy carried no sources.
  '/guides/all-human-records-locations-guide',
  '/guides/all-treasure-map-locations-and-solutions',
  '/guides/best-settings',
  '/guides/bleak-beach-guide',
  // Retired planning-backlog pages and stubs (fabricated subjects, no live equivalent).
  '/guides/voltscale-catch-guide',
  '/guides/shadowclaw-catch-guide',
  '/guides/primordion-catch-guide',
  '/guides/flamexor-catch-guide',
  '/guides/lunaflare-catch-guide',
  '/guides/leafon-catch-guide',
  '/guides/shados-catch-guide',
  '/guides/crystion-catch-guide',
  '/guides/bronzorm-catch-guide',
  '/guides/stealthfin-catch-guide',
  '/guides/frostbite-catch-guide',
  '/guides/snorizard-catch-guide',
  '/guides/mysticat-catch-guide',
  '/guides/how-to-unlock-volcanic-cave',
  '/guides/shadow-marsh-guide',
  '/guides/thunder-arena-guide',
  '/guides/frost-peak-guide',
  '/guides/sky-isles-guide',
  '/guides/muddy-river-guide',
  '/guides/gemstone-canyon-guide',
  '/guides/crystal-cave-guide',
  '/guides/fairy-glen-exploration',
  '/guides/nightmare-forest-guide',
  '/guides/dragons-den-guide',
  '/guides/training-grounds-beginners',
  '/guides/how-to-unlock-frost-peak',
  '/guides/how-to-unlock-shadow-marsh',
  '/guides/how-to-unlock-thunder-arena',
  '/guides/how-to-unlock-crystal-cave',
  '/guides/how-to-unlock-sky-isles',
  '/guides/best-starter-pokemon',
  '/guides/speed-run-leveling-route',
  '/news/shadow-marsh-release',
  '/news/thunder-arena-opening',
])

const NOT_FOUND_PATHS = new Set(['/404', '/404.html'])

function normalizePath(pathname) {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export async function onRequest(context) {
  const { request, env } = context
  const url = new URL(request.url)
  const path = normalizePath(url.pathname)

  if (REMOVED_PATHS.has(path)) {
    return new Response(
      '410 Gone\n\nThis Pokopia Portal page was permanently removed and has no replacement.\n',
      {
        status: 410,
        headers: {
          'content-type': 'text/plain; charset=utf-8',
          'cache-control': 'public, max-age=86400',
          'x-robots-tag': 'noindex',
        },
      }
    )
  }

  if (NOT_FOUND_PATHS.has(path)) {
    // Serve the exported error document with a real 404 status so the route
    // stops reading as a soft 404 to crawlers.
    const asset = await env.ASSETS.fetch(new Request(new URL('/404.html', url).toString(), { method: 'GET' }))
    const headers = new Headers(asset.headers)
    headers.set('cache-control', 'public, max-age=600')
    headers.set('x-robots-tag', 'noindex')
    return new Response(asset.body, { status: 404, headers })
  }

  return context.next()
}
