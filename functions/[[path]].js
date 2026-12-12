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
  // Retired database records for Pokémon, habitats and recipes that are not in the game.
  '/wiki/pokemon/pkm001',
  '/wiki/pokemon/pkm002',
  '/wiki/pokemon/pkm003',
  '/wiki/pokemon/pkm004',
  '/wiki/pokemon/pkm005',
  '/wiki/pokemon/pkm006',
  '/wiki/pokemon/pkm007',
  '/wiki/pokemon/pkm008',
  '/wiki/pokemon/pkm009',
  '/wiki/pokemon/pkm010',
  '/wiki/pokemon/pkm011',
  '/wiki/pokemon/pkm012',
  '/wiki/pokemon/pkm013',
  '/wiki/pokemon/pkm014',
  '/wiki/pokemon/pkm015',
  '/wiki/pokemon/pkm016',
  '/wiki/pokemon/pkm017',
  '/wiki/pokemon/pkm018',
  '/wiki/pokemon/pkm019',
  '/wiki/pokemon/pkm020',
  '/wiki/pokemon/pkm021',
  '/wiki/pokemon/pkm022',
  '/wiki/pokemon/pkm023',
  '/wiki/pokemon/pkm024',
  '/wiki/pokemon/pkm025',
  '/wiki/pokemon/pkm026',
  '/wiki/pokemon/pkm027',
  '/wiki/pokemon/pkm028',
  '/wiki/pokemon/pkm029',
  '/wiki/pokemon/pkm030',
  '/wiki/pokemon/pkm031',
  '/wiki/pokemon/pkm032',
  '/wiki/pokemon/pkm033',
  '/wiki/pokemon/pkm034',
  '/wiki/pokemon/pkm035',
  '/wiki/pokemon/pkm036',
  '/wiki/pokemon/pkm037',
  '/wiki/pokemon/pkm038',
  '/wiki/pokemon/pkm039',
  '/wiki/pokemon/pkm040',
  '/wiki/pokemon/pkm041',
  '/wiki/pokemon/pkm042',
  '/wiki/pokemon/pkm043',
  '/wiki/pokemon/pkm044',
  '/wiki/pokemon/pkm045',
  '/wiki/pokemon/pkm046',
  '/wiki/pokemon/pkm047',
  '/wiki/pokemon/pkm048',
  '/wiki/pokemon/pkm049',
  '/wiki/pokemon/pkm050',
  '/wiki/pokemon/pkm051',
  '/wiki/pokemon/pkm052',
  '/wiki/pokemon/pkm053',
  '/wiki/pokemon/pkm054',
  '/wiki/pokemon/pkm055',
  '/wiki/pokemon/pkm056',
  '/wiki/habitat/hab001',
  '/wiki/habitat/hab002',
  '/wiki/habitat/hab003',
  '/wiki/habitat/hab004',
  '/wiki/habitat/hab005',
  '/wiki/habitat/hab006',
  '/wiki/habitat/hab007',
  '/wiki/habitat/hab008',
  '/wiki/habitat/hab009',
  '/wiki/habitat/hab010',
  '/wiki/habitat/hab011',
  '/wiki/habitat/hab012',
  '/wiki/habitat/hab013',
  '/wiki/habitat/hab014',
  '/wiki/habitat/hab015',
  '/wiki/habitat/hab016',
  '/wiki/habitat/hab017',
  '/wiki/habitat/hab018',
  '/wiki/habitat/hab019',
  '/wiki/habitat/hab020',
  '/wiki/recipe/rec001',
  '/wiki/recipe/rec002',
  '/wiki/recipe/rec003',
  '/wiki/recipe/rec004',
  '/wiki/recipe/rec005',
  '/wiki/recipe/rec006',
  '/wiki/recipe/rec007',
  '/wiki/recipe/rec008',
  '/wiki/recipe/rec009',
  '/wiki/recipe/rec010',
  '/wiki/recipe/rec011',
  '/wiki/recipe/rec012',
  '/wiki/recipe/rec013',
  '/wiki/recipe/rec014',
  '/wiki/recipe/rec015',
  '/wiki/pokemon/compatibility',
  // Retired feature pages that were built on mechanics the game does not have.
  '/features/roommate-matchmaker',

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
