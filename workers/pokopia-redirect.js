/**
 * pokopia.wiki -> pokopia.cloud redirect Worker.
 *
 * The legacy domain is a redirect-only zone. Every path on pokopia.wiki and
 * www.pokopia.wiki answers 301 to the same path on pokopia.cloud, with the
 * query string preserved.
 *
 * This runs as a Worker route on the pokopia.wiki zone, so it answers before
 * any origin is contacted. The zone's DNS points at the unroutable
 * placeholder 192.0.2.1 on purpose; the placeholder only makes Cloudflare
 * provision the Universal SSL certificate for both hosts.
 *
 * The path-level behaviour on pokopia.cloud itself is unchanged and lives in
 * the site: public/_redirects answers 301 for the retired pages and
 * functions/[[path]].js answers 410 for the removed ones.
 *
 * Deploy with:
 *   node scripts/deploy-legacy-redirect.js
 *
 * The Worker is deliberately not published on workers.dev (workers_dev is
 * false); it is reachable only through the zone routes.
 */

export default {
  async fetch(request) {
    const url = new URL(request.url)
    return new Response(null, {
      status: 301,
      headers: {
        location: `https://pokopia.cloud${url.pathname}${url.search}`,
        'cache-control': 'no-cache',
      },
    })
  },
}
