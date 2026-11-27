# Content verification and index recovery

Database pages are fail-closed. A Pokemon, habitat, or recipe record is publishable only when all of these are present:

- `verification_status`: `official-confirmed` or `community-confirmed`
- `verified_at`: a valid date
- `updated_at`: a valid review date
- `sources`: at least one accessible HTTP(S) evidence URL
- no draft, placeholder, unverified, editorial, or noindex flag

## Evidence entry example

```json
{
  "verification_status": "official-confirmed",
  "verified_at": "2026-09-22",
  "updated_at": "2026-09-22",
  "game_version": "1.0.0",
  "sources": [
    {
      "label": "Official announcement",
      "url": "https://example.com/source",
      "type": "official"
    }
  ]
}
```

Community-confirmed claims should include more than one independent source where practical. Record exact field-level disagreements in the editorial review, and use `disputed` until resolved.

Official facts that are not sufficient to populate a full database page belong in `src/data/verified-intake.json`. This intake file is evidence storage, not a publishable Pokédex: do not infer favorite food, spawn window, drops, rarity, habitat, or encounter availability from a trailer appearance or incidental official mention.

## Removal and migration rules

1. Keep unsafe URLs available with `noindex,follow` during evidence review.
2. Restore indexing only after the shared publishing gate passes and the rendered page is checked.
3. If a legacy URL maps cleanly to a verified replacement, add a 301 mapping.
4. If it has no replacement and the subject is fictional or invalid, return 410 after manual review.
5. Never redirect unrelated removed pages to the homepage.

Generate the working lists with `npm run audit:content`. Review `reports/content-inventory.json` and `reports/url-migration-manifest.json` before changing redirects or status codes.

### Where the status codes live

- **301** goes in `public/_redirects`. Pages supports 301/302/303/307/308 there and
  answers the slash-less form of a source path with a 308 to the trailing-slash
  form, so one rule per source path is enough.
- **410 cannot go in `_redirects`** — Pages silently ignores 404 and 410 codes in
  that file. Removed URLs are answered by `functions/[[path]].js`, and
  `functions/_routes.json` keeps the Worker to those paths only, so every other
  request is still served straight from the static asset store.
- `reports/url-redirect-map.json` is the reviewed record for every retired URL:
  `redirect` entries are in `_redirects`, `gone` entries are in the Function,
  and `unclear` entries stay 404 until an editor decides.

Run `npm run validate:evidence` before publishing. The validator rejects future or invalid dates, missing game versions, self-referential citations, untyped sources, and records that claim a publishable status without passing the shared indexing gate.

## Sitemap and link boundaries

`npm run check:postbuild` enforces two rules that a page must satisfy before it
can be listed in `sitemap.xml`:

- it must not export `noindex` HTML, and
- it must not link to a quarantined detail route (a `noindex` guide or
  `/wiki/(pokemon|habitat|recipe)/:id/` page).

`/tier-list/` is indexable but links to the quarantined `/wiki/pokemon/pkm###/`
entries, so it is deliberately left out of the sitemap until its data source is
verified and the links are repointed.

## Deploy artifacts

`node scripts/prune-export-artifacts.js` runs after `next build` and removes
the routable `out/404/index.html` copy (Pages would otherwise answer `/404/`
with a 200 soft 404) and the published `out/data/*.json` copies of the
authoring datasets, which no page fetches or links to.

## Telling Bing about changes

`robots.txt` lists `https://pokopia.cloud/sitemap.xml`, and the same sitemap is
submitted in Bing Webmaster Tools. On top of that the site uses IndexNow, the
push protocol Bing uses to learn about changes:

- `indexnow.key` holds the key. `node scripts/indexnow.js --prepare` writes it
  to `public/<key>.txt`, which IndexNow requires to be readable at the root of
  the host. The key is public by design, not a secret.
- Bing Webmaster Tools keeps its own "IndexNow is set up" state per property.
  Paste the same key and the host `pokopia.cloud` into the IndexNow card in
  the dashboard so the account and the site agree on the key.
- `npm run notify:bing` pushes every URL in `out/sitemap.xml`.
- `npm run notify:bing:removed` pushes the retired URLs in
  `reports/url-redirect-map.json`, so Bing re-crawls them and records the 301
  or 410 instead of keeping the old "Not found" state.
- `npm run deploy` builds, uploads the Pages deployment and then notifies Bing.

After adding, changing or retiring a URL, run `npm run notify:bing` (and
`npm run notify:bing:removed` for retirements) instead of waiting for the next
crawl.

## Analytics and consent

Microsoft Clarity is the only analytics provider. It records sessions, so it
is opt-in only:

- The Clarity tag is never part of the exported HTML. `src/components/analytics/Clarity.tsx`
  injects it from the browser after `pokopia_analytics_consent=granted` is
  stored, so a crawler or a visitor who declined never downloads it.
- `src/components/analytics/AnalyticsConsentProvider.tsx` renders the banner
  and writes the decision; the footer button ("Cookie & analytics settings")
  reopens it so a choice can be changed or withdrawn at any time. Declining
  or withdrawing also deletes the first-party cookies Clarity set.
- `config/consent-management.json` records the provider and the opt-in
  requirement, and the privacy policy must disclose Microsoft Clarity.
- `npm run check:postbuild` runs `scripts/check-analytics-consent.js`, which
  fails the build if the Clarity tag appears in a rendered page, if the loader
  stops being gated on an explicit grant, or if the disclosure is missing.

Ads stay disabled. Do not enable ad code before the AdSense readiness profile
in `config/adsense-account-readiness.json` says the account is ready.

## Search Console dependency

Grant the operating Google account access to the `pokopia.cloud` Search Console property. Export Page indexing counts and examples for:

- Crawled - currently not indexed
- Discovered - currently not indexed
- Duplicate/canonical exclusions
- Soft 404 and Not found (404)

Do not decide the final 301/410 batch from URL count alone. Join GSC examples to the migration manifest, prioritize URLs Google already crawls, then validate removals and resubmit the sitemap.
