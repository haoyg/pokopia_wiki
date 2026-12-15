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

## Guide publishing gates

Guides are fail-closed in the same way, with two extra checks that database
pages do not need.

A guide is indexable only when `isIndexableGuide` (`src/lib/indexing.ts`,
mirrored in `scripts/lib/indexing.js` - keep the twins in sync) accepts it:
the `data_status` must end in "guide", `verification_status` must be
`official-confirmed` or `community-confirmed`, `verified_at` and a review date
must be valid, `sources` must hold typed external HTTP(S) URLs, `related_pokemon`
must not reference a quarantined `pkm###` record, and the status must not carry
a noindex flag word. `Community guide copy` is explicitly unpublishable.

Two more gates apply at build time:

- `scripts/check-guide-provenance.js` (in `check:prebuild`) fails the build when
  an indexable guide's body text is a near-verbatim copy of anything in
  `scraped_data/`. `scripts/audit-guide-originality.js` writes the
  classification to `reports/guide-originality.json`.
- `scripts/check-orphan-pages.js` (in `check:postbuild`) fails the build when a
  sitemap page has no inbound `<a href>` from any exported page.

An indexable guide may only link the verified Pokédex (`related_pokedex`),
because the `pkm###` records and the `/wiki/*` detail pages are still
quarantined. `scripts/check-indexing-link-boundaries.js` fails the build if a
sitemap page links a quarantined route.

### Verification labels on the page

- `official-confirmed` - the claims are supported by Nintendo pages (official
  game site, Nintendo Store, Nintendo News, Nintendo Support) read on the date
  the guide records. Where two official pages disagree, the guide states both.
- `community-confirmed` - the mechanics come from community guides for
  subjects Nintendo does not publish, such as material tables, habitat recipes
  and quest walkthroughs. These guides use the `Community source guide`
  `data_status`, name the community source, and the guide template switches its
  wording from "Official sources" to "Sources" so the page never implies an
  official claim it cannot support.

The reader-visible framing on a guide page follows the guide's own
`verification_status`, not the mere presence of an official URL. A guide is
titled "Official Baseline for This Guide" only when its status is
`official-confirmed`, and its source list is titled "Official sources" only
when every listed source is an official one. A `community-confirmed` guide
that cites one official page - for instance an official character description
next to community walkthrough steps - is presented as a source roundup and
says which parts come from where.

`src/app/source-policy` and `src/app/editorial-policy` publish the same labels
for readers.

### Release scripts

Guides are released by re-runnable scripts rather than by hand-editing the
JSON, so the evidence trail can be re-checked at any time:

- `scripts/rewrite-guides-batch-official.js` - seven guides rewritten against
  Nintendo Store, Expansion Pass, update and multiplayer pages.
- `scripts/rewrite-guides-batch-community.js` - twelve guides rewritten
  against community guides that were fetched and read on December 10, 2026.
  It also renames the three town walkthrough slugs, which were never indexed.
- `scripts/rewrite-guides-batch-official-update.js` - three guides rewritten
  against the Nintendo Support update history, multiplayer and Expansion Pass
  articles. It corrects the update-history guide, which previously claimed
  that no official changelog existed, and publishes the one-day difference
  between the Store listing and the Support article on the Part 1 DLC date.
- `scripts/expand-thin-guides.js` - the first pass over the thin published
  guides, rewritten against Nintendo pages and community guides that were
  fetched and read on December 10, 2026.
- `scripts/expand-thin-guides-part2.js` - the second pass over the last nine
  thin guides, rewritten against the same official pages plus the community
  Rocky Ridges walkthrough, the excavation collectibles guide and the
  community materials page, all read on December 11, 2026. It also relabels
  the DJ Rotom guide as `community-confirmed`, because it cited a community
  walkthrough while claiming an official label, and rewrites the boulder
  guide after its Bulbapedia and YouTube citations could not be verified.
- `scripts/rewrite-guides-batch-legendary.js` - the legendary Pokemon guide,
  written from the Nintendo Support update history and five pokopiaguide.com
  pages read on December 11, 2026. It publishes one page for the question
  "how do I get the legendary Pokemon" and retires the five pages that
  answered the same question with the same unverified copy
  (`dream-islands-guide`, `how-to-befriend-mew-and-mewtwo`,
  `how-to-befriend-the-kanto-legendary-birds`,
  `how-to-befriend-with-ho-oh-and-lugia`,
  `how-to-befriend-with-raikou-entei-and-suicune`). It also writes the 301
  rules for those five URLs, repoints the older `best-dolls-dream-islands`
  rule at the new page, and records every decision in
  `reports/url-redirect-map.json`. Where two community pages disagree - the
  doll environment levels and the names of the three Legendary Bird kits -
  the page publishes both sets instead of picking one.
- `scripts/rewrite-guides-batch-materials.js` - the Lumber and Glass guides,
  written from the pokopiaguide.com lumber, glass, materials and recipe pages
  and the Nintendo Support update history, all read on December 11, 2026. It
  also retires `lumber-farming`, which answered the Lumber question a second
  time from the same unverified copy, and writes the 301 for it. Where the two
  community pages disagree on the furnace inputs - Volcanic Ash, beach sand
  and ordinary sand against Volcanic Ash, Sand and Sandstone - the Glass page
  publishes both lists instead of picking one.
- `scripts/fetch-habitat-materials.js` and
  `scripts/release-material-guides.js` - the habitat material guides. The
  first reads the Pokopia Guide material pages on December 13, 2026 and
  records the route each material has, the habitats that need it and the
  quantity each of them asks for; a page that no longer exists is recorded
  as missing. The second writes a guide for every material that has a route,
  in the site's own words, with the source line quoted in the confirmed
  context rather than copied into the body. A material with no recorded route
  is not published, no source gives a drop rate, and the page says so.
- `scripts/fetch-human-records.js` and
  `scripts/release-human-record-guides.js` - the human record pages. The
  first reads the Pokopia Guide human records collection on December 13,
  2026 and records each of the 157 records with its type, its number inside
  that type, its title, its location, its reward and whether it is marked
  DLC. The second writes one page per record type plus an index page for
  the collection, in the site's own words around the source's own location
  lines. The numbering restarts inside each type and the DLC records are
  numbered separately, so the pages say so. No source describes how a
  record is picked up, so no page describes a pickup rule, and a reward is
  printed only where the reference names one.
- `scripts/rewrite-guides-batch-paint.js` - the paint guide, rewritten from
  the Nintendo Support update history, the Nintendo tips article, the official
  character page and two pokopiaguide.com pages, all read on December 11,
  2026. The near-verbatim `how-to-get-paint` record is rewritten in place
  under the question "which paint color comes from which berry", so it does not
  repeat the customization question that `item-customization-guide` already
  answers. The page says which parts only one of the two community pages
  covers: the black berry results and the Palette Town shop levels come from
  the paint guide alone, and the white paint guide names no black route at all.
- `scripts/rewrite-guides-batch-team-initiation.js` - the tower challenge
  walkthrough, written from the pokopiaguide.com Recruitment Challenge page,
  the Nintendo Support update history and the official site, all read on
  December 11, 2026. It merges the two records that answered the same
  question - `team-initiation-challenge` and `team-initiation-guide`, both
  near-verbatim copies of a pokopiawiki.com article - into one page, writes
  the 301 for the retired URL and records it in `reports/url-redirect-map.json`.
  The retired copy came from an origin site that answers with a bot check, so
  its numbers could not be verified; it listed ten Leppa Berries for the first
  stage against five, different badge names, and two Party Poppers for the
  last delivery against two Crackers. The page follows the walkthrough that
  could be read and states the disagreement in `editorial_limits` instead of
  quietly dropping it.
- `scripts/rewrite-guides-batch-onix-and-magnet-rise.js` - the Onix habitat
  guide and the Magnet Rise guide, written from the pokopiaguide.com Onix and
  Ditto moves pages and the Nintendo Support update history, all read on
  December 11, 2026. The near-verbatim `smooth-rock` and
  `how-to-unlock-magnet-rise` records are rewritten in place, so the site
  answers the Smooth Rock and habitat question and the Ditto transformation
  question once each. The Magnet Rise page cites the update history only for
  the two entries that mention the move, because Nintendo publishes no unlock
  condition, and says plainly that the steps inside Magnemite's request are
  not published anywhere.
- `scripts/rewrite-guides-batch-paper-clay-pokemetal.js` - the Paper,
  Squishy Clay and Pokemetal guides, written from the pokopiaguide.com
  materials guide and the Paper, Concrete and Control Unit guide, both read on
  December 11, 2026. Each page answers one sourcing question, so they do not
  repeat each other or the published Concrete, Glass, Lumber, Copper Ore and
  Ice guides. Two claims from the retired copies are recorded as unconfirmed
  rather than repeated: that Rollout can break clay blocks, and that Pokemetal
  can be bought from the Pokemon Center shop.
- `scripts/rewrite-guides-batch-cooking-habitats.js` - the cooking recipes
  guide and the habitat building guide, written from the pokopiaguide.com
  cooking, favorites, building techniques and environment level guides, all
  read on December 11, 2026. The cooking page answers which recipe makes which
  dish and which helper Pokemon is needed, and the habitat page answers how a
  habitat is framed and arranged. The copy that claimed a complete list of all
  209 habitats was retired with a 301 to the habitat page, because that list
  could not be verified.
- `scripts/retire-duplicate-guides-batch-1.js` - six copies retired with 301s
  and map entries: `how-to-get-concrete`, `how-to-unlock-dive-ability`,
  `rocky-ridges-guide`, `version-2-0-0-patch-notes`,
  `how-to-unlock-bubbly-basin` and `expansion-pass-price`. Each target is
  checked with `isIndexableGuide` before the rule is written. The retired
  Expansion Pass price page also quoted a $104.99 bundle with the base game;
  the Nintendo Store listing shows no such package, so that figure is dropped
  with the page rather than carried into a target that does not support it.
- `scripts/retire-duplicate-guides-batch-2.js` - `habitats-dex-list` retired
  with a 301 to `/guides/habitats-building/`. The retired page listed all 209
  habitats with their requirements, but the list came from an origin site that
  answers with a bot check, so neither the number nor the entries could be
  verified.
- `scripts/rewrite-guides-batch-mosslax-trading-daily.js` - the Mosslax guide,
  the Collect trading guide and the daily activities guide, written from the
  pokopiaguide.com Mosslax and beginner guides and the Nintendo Support update
  history, all read on December 11, 2026. Each page answers one question, so
  they do not repeat each other or the published legendary, Dream Island and
  environment level guides. The copy this replaces framed the Gimmighoul trade
  around photo frames; no source on this site connects framed items to the
  Collect exchange, so that claim is recorded as unconfirmed rather than
  repeated, and the page publishes the one official line about the exchange
  instead - the version 3.0.0 adjustment to the Collect item lineup.
- `scripts/rewrite-guides-batch-events-phione-photos.js` - the Hoppip event
  guide, the Phione guide and the photo printing guide, written from the
  pokopiaguide.com limited-time event workaround, Starmie Doll, Bubbly Basin
  DLC, 3D Printer and quality-of-life guides, all read on December 11, 2026.
  The Hoppip page publishes the three event habitats that could be read and
  says plainly that no event dates and no spawn rates are published; the
  retired copies carried both. The Phione page publishes the encounter
  location, the Starmie Doll unlock chain and the town unlock route, and gives
  no encounter percentage because no source gives one. The photo page
  publishes the two costs the source gives and nothing else.
- `scripts/retire-duplicate-guides-batch-3.js` - `hoppip-event` and
  `jumpluff-habitat` retired with 301s to the rewritten Hoppip guide. The
  retired copies carried event dates and a spawn-rate claim that no readable
  source supports.
- `scripts/rewrite-guides-batch-habitat-recipes.js` - four habitat recipe pages,
  written from the pokopiaguide.com habitat and material pages for Hot-spring
  shower, Uplifting duckweed, Piping-hot lava and Pikachu space, plus the
  building techniques and water move guides, all read on December 11, 2026.
  Each page publishes the item list and the Pokemon in the habitat and gives
  the common or rare label without a percentage, because no source publishes
  one. The published habitat building guide already covers the frame, so these
  pages stay on the items and the Pokemon.
- `scripts/rewrite-guides-batch-game-length.js` - the game length guide,
  written from the Nintendo Store listing, the Nintendo Support update
  history and two community guides, all read on December 11, 2026. It
  publishes no hour estimate, because none of the four sources carries one:
  the Store listing has no playtime field, no update entry gives a figure,
  and the review round-up lists scores without hour estimates. Instead it
  publishes what actually paces the game - the daily request loop, the four
  towns that need Environment Level 5, the one-island-per-day legendary
  limit and the three Expansion Pass dates. The second copy of the same
  question was retired with a 301, so the unverified hour figures are dropped
  with the page rather than carried forward.

- `scripts/rewrite-guides-batch-gyarados-event-porygon.js` - seven pages,
  written from the pokopiaguide.com pages for the Illuminated waterfall
  habitat, the Gyarados, Magikarp, Porygon, Porygon2 and Zorua Pokedex
  entries, the water absorb and building techniques guides, the April Fools
  Day and Zorua Hide-and-Sneak event pages, the favorites guide, the Star
  Piece and Dream Island guides, the More Spores for Hoppip event page, the
  limited-time workaround guide and the Mosslax guide, all read on
  December 11, 2026. The Gyarados page separates the Waterfall habitat item
  from the Waterfall move, because the building guide lists the move as a
  separate requirement for a gliding platform. The Dry Flavors page lists
  the seven Dry foods and the Mosslax buff effect and does not name a
  Pokemon for the category, because the favorites guide names no species.
  The Stardust page gives the 99-Stardust Star Piece cost, the one-island
  -per-day limit and the Souvenir mechanic, and no drop rate.
- `scripts/retire-duplicate-guides-batch-4.js` - `how-to-win-hide-and-sneak`
  retired with a 301 to the rewritten Zorua contest guide. The retired copy
  was a near-verbatim copy of an article that could not be read, so its
  tactics and reward claims could not be verified.
- `scripts/update-hoppip-guide-event-dates.js` - the published Hoppip guide
  updated with the event window, the Cloud Island exclusion and the 30-minute
  prerequisite from the community event page, read on December 11, 2026.
  The first release of that page stated that no source gave the event dates;
  the event page does give them, so the earlier sentence was replaced rather
  than left in place, and the two community sources now sit side by side in
  the record.
- `scripts/rewrite-guides-batch-specialty-and-lost-items.js` - the Bulldoze
  specialty guide, the Gold Teeth guide and the Portal Pod guide, written from
  the community specialty pages, the Appraise specialty page, the Hitmonchan
  Pokedex entry, the Onix guide, the ancient items guide, the crafting list
  and the items catalogue, all read on December 11, 2026. The Bulldoze page
  lists the twenty Pokemon that carry the specialty, the Gold Teeth page
  states that the teeth are identified by appraising a large lost item, and
  the Portal Pod page gives the Pokemetal and Rare Pokemetal recipe together
  with the four documented Rare Pokemetal routes.
- `scripts/rewrite-guides-batch-dlc-items-and-habitats.js` - the special rocks
  guide, the Waterwheel Spot habitat guide, the Bobbing Inkay item guide and
  the ocean door guide, written from the community item catalogue, the Onix
  guide, the Waterwheel Spot and Fun Mud Play habitat pages, the Inkay Pokedex
  entry, the crafting list, the walkthrough and the Bubbly Basin habitats
  guide, all read on December 11, 2026. The Heat, Icy, Smooth and Damp Rocks
  are given as Gimmighoul trades, the Waterwheel Spot as a habitat recipe
  that draws Prinplup and Empoleon, and the ocean door page keeps the
  catalogue name Stardust Rock apart from the crafting list name
  Star-spotted rock.
- `scripts/rewrite-guides-batch-pearls-cameras-codes-shiny.js` - the Sparkling
  Pearl guide, the Security camera guide, the showcase island code guide and
  the shiny hunting guide, written from the community item catalogue, the
  Polish specialty page, the crafting list, the Starmie Doll, materials,
  walkthrough, Bubbly Basin habitats, 3D Printer, developer island, public
  island code, overview and favorites pages, together with Nintendo's own
  multiplayer article and the official Discover page, all read on
  December 11, 2026. The pearl page follows the catalogue names Dirty Pearl
  and Sparkling Pearl and keeps the crafting list name Shiny pearl apart from
  them, the camera page publishes only what the catalogue records and states
  that no readable source documents a live feed or a price, the island code
  page uses the address Nintendo publishes and marks the expired addresses,
  and the shiny page states that the game has no random shiny system.
- `scripts/retire-camera-placement-guide.js` -
  `camera-placement-afk-monitoring-harvest-timing` retired with a 301 to the
  rewritten security camera guide. The retired copy asserted a live feed, a
  camera app in the Pokedex menu, angle and zoom controls, spawn
  notifications, an away-from-island harvesting bonus and a price of 100 Life
  Coins, and none of that could be traced to a readable source.

Review dates are calendar days, not instants. `verified_at` and `updated_at`
are written as `YYYY-MM-DD`, and `scripts/lib/dates.js` compares them in the
reviewer's local frame, so a review dated today is not rejected because UTC
has not rolled over yet.

Run a script, then `node scripts/check-guide-provenance.js`,
`node scripts/check-guide-editorial.js --slug=<slug>` and `npm run build`.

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

## Deploying

`npm run deploy` builds the site, uploads the `out` directory to the Pages
project `pokopiacloud` with the Wrangler CLI, and pushes the sitemap to Bing.
The production domain `pokopia.cloud` is attached to that project.

The account has one Pages project, `pokopiacloud`, and it has no Git
integration: a push to GitHub does not build or deploy anything. Every
deployment is the CLI upload above, so `pokopia.cloud` only changes when
`npm run deploy` runs.

There used to be a second project, `pokopia-wiki`, created minutes after this
one and connected to the GitHub repository. Its builds had never succeeded
(the empty build command and output directory did not fit a Next.js static
export), so it only burned build minutes on every push and left a red
failed-build record in the dashboard, and it kept serving a stale copy of the
whole site on `pokopia-wiki.pages.dev`. It carried no custom domain, so
deleting it on 2026-12-14 changed nothing for `pokopia.cloud`.

The `www.pokopia.cloud` custom domain is registered on the same project and
sits in `pending` with "CNAME record not set" until the DNS record is added
by hand: CNAME `www` -> `pokopiawiki.pages.dev` (the project's own domain,
not `pokopiacloud.pages.dev`, which does not exist), proxied. Pages then
answers `www` with a 301 to the apex.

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
- `npm run notify:bing` pushes only the URLs that actually changed. Every
  sitemap URL is hashed from its exported HTML and compared with the snapshot
  taken at the previous notification (`.cache/indexnow-state.json`, generated,
  git-ignored); new, edited and removed URLs are sent, untouched ones are not.
  Bing meters every IndexNow request against the site's crawl quota, so
  re-announcing all ~1050 URLs on each deploy is what burns it.
  The hash is taken over the exported markup with the build-specific noise
  removed (Next.js's per-build id and the hashed chunk filenames), so a rebuild
  of unchanged content reports zero changed URLs.
  - `npm run notify:bing:all` pushes every URL in `out/sitemap.xml` regardless
    of the diff. Use it after a bulk change that the diff cannot see, or to
    recover from a missed notification.
  - `npm run notify:bing:seed` records the current build as the baseline
    without sending anything.
  - `node scripts/indexnow.js --notify --dry-run` prints what would be sent.
- `npm run notify:bing:removed` pushes the retired URLs in
  `reports/url-redirect-map.json`, so Bing re-crawls them and records the 301
  or 410 instead of keeping the old "Not found" state.
- `npm run deploy` builds, uploads the Pages deployment and then notifies Bing.

After adding, changing or retiring a URL, run `npm run notify:bing` (and
`npm run notify:bing:removed` for retirements) instead of waiting for the next
crawl.

## The legacy domain

`pokopia.wiki` was the site's base URL from 2026-05-08 to 2026-05-23. It is
now a **redirect-only zone** at Cloudflare: every path on `pokopia.wiki` and
`www.pokopia.wiki` answers `301` to the same path on `pokopia.cloud`, with the
query string preserved.

- The redirect is done with a Worker route on the `pokopia.wiki` zone
  (`workers/pokopia-redirect.js`, script name `pokopia-redirect`, bound to
  `pokopia.wiki/*` and `www.pokopia.wiki/*`), **not** with a Pages custom
  domain. A Pages domain would serve a second copy of the site and split the
  canonical signals.
- The Worker answers before any origin is contacted, so it is a plain
  `301` to `https://pokopia.cloud` plus the original path and query string.
  Redeploy it with `node scripts/deploy-legacy-redirect.js` after editing the
  source. A zone-level Single Redirect ruleset would do the same job; the
  Worker is what the available API token could create
  (`workers_scripts:write` and `workers_routes:write`, not
  `Zone -> Rulesets -> Edit`).
- The path-level redirects on `pokopia.cloud` itself are unchanged and stay
  where they are: `public/_redirects` answers `301` for the 56
  `recommendation=redirect` records in `reports/url-redirect-map.json`, and
  `functions/[[path]].js` answers `410` for the 131 `recommendation=gone`
  records. The `.wiki` rule only moves the request to the right host; it does
  not decide the path's fate.
- The zone's DNS points at the unroutable placeholder `192.0.2.1` on purpose.
  The redirect rule fires before any origin is contacted, and the placeholder
  only makes Cloudflare provision the Universal SSL certificate for both
  hosts.
- **Never add `pokopia.wiki` to the sitemap, to `robots.txt`, or to the code.**
  It is not a page, it is a redirect. `npm run check:postbuild` fails if any
  exported page links to it.
- The Namecheap email-forwarding records (5 MX plus the SPF TXT) are kept on
  purpose, so forwarding set up there keeps working. They have no effect on
  the HTTP redirect.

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

### Reading it without the screens

`scripts/gsc-report.js` reads the Search Console data over the API, so the
numbers do not have to be read off the screens by hand and the page-indexing
report can be joined to the URL manifest.

```text
node scripts/gsc-report.js --sitemaps
node scripts/gsc-report.js --performance --days=28
node scripts/gsc-report.js --inspection --urls=reports/inspection-urls.txt
```

It needs a Google Cloud service account whose email has been added as a user
on the `pokopia.cloud` Search Console property. The key file is read from
`GSC_KEY_FILE`, or from `.gsc/service-account.json`; the `.gsc/` directory is
in `.gitignore` and the key is never committed. The script signs its own
request with the RSA key from that file and needs no other dependency.

The URL list for the inspection run is written by the release scripts into
`reports/inspection-urls.txt`, so the check covers the pages the batch added
rather than the whole site.

### Reading it by hand

Grant the operating Google account access to the `pokopia.cloud` Search Console property. Export Page indexing counts and examples for:

- Crawled - currently not indexed
- Discovered - currently not indexed
- Duplicate/canonical exclusions
- Soft 404 and Not found (404)

Do not decide the final 301/410 batch from URL count alone. Join GSC examples to the migration manifest, prioritize URLs Google already crawls, then validate removals and resubmit the sitemap.
