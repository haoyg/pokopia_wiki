# Codex Task Packets

Copy-paste prompts for the recurring jobs on Pokopia Portal. Each packet is
self-contained: paste the block, let the agent work, then check the result
against the definition of done.

**Read first:** `docs/SEO_PLAYBOOK.md` (method, field reference, gate table) and
`docs/CONTENT_VERIFICATION_WORKFLOW.md` (evidence and indexing rules).

**Standing constraint, in every packet:** the release decision must rest on
real, verifiable evidence. No fabricated sources, no invented item/drop/spawn
data, and no status label that the evidence does not support. A gate failure is
a defect in the page, not a gate to be relaxed.

---

## Where the site stands (2026-12-15)

Read this before picking a packet. Several packets describe work that is
already finished, and the numbers in the older packets were written when the
site was a fraction of its current size.

| Packet | State |
| --- | --- |
| 0 - pick the next work | Live. This is how the next release is chosen. |
| A - release one guide | Rewritten. No planning draft or copied guide is left to rewrite: all 309 guides are indexable. Use it as the workflow for a guide written from scratch. |
| B - release one database page | Mostly spent. The `/wiki/*` records are quarantined; the Pokédex and habitats were published as `/pokedex/<slug>/` and `/habitat/<slug>/`. |
| C - build a cluster | Live. |
| D - triage a gate failure | Live. |
| E - audit only | Live. |
| F - URL retirement | Live. |
| G - publish a news item | Live, and it is the packet that matters most now: the site has 17 published news articles, so freshness is the weakest signal it sends. |
| D - refresh the data layer | Live and recurring. |
| H - deploy and notify | Live. |
| I - extend the Pokédex roster | Done. All four lists are published: 300 base, 50 Basin, 20 Dazzling, 15 event. |
| J - publish the material guides | Done. 219 material guides are published. |
| K - publish the human record pages | Done. 157 records, published as 8 guide pages (one per record type plus the index). |

Current size: 1073 indexable pages, 1066 search-index entries, 309 guides
(26 source-backed, 283 community-confirmed), 385 Pokédex records, 275 habitat
records, 17 published news articles, 5 official roundups.

---

## Packet 0 - Pick the next work

```text
You are working in the pokopia_wiki repository (Next.js static export on
Cloudflare Pages). Read docs/SEO_PLAYBOOK.md and
docs/CONTENT_VERIFICATION_WORKFLOW.md first.

Task: decide which page to release next, and report the choice with reasons.

Steps:
1. Run `npm run audit:content` and read reports/content-inventory.json
   (584 URLs: 309 guides and 275 habitats, all indexable) and
   reports/guide-originality.json (309 guides classified as original, 0 as
   near-verbatim-copy). The site publishes 1073 indexable pages in total and
   the search index holds 1066 entries.
2. The backlog is: no guide is quarantined any more. All 309 guides are
   indexable - 283 read as "Community source guide" and 26 as "Source-backed
   guide" - and no near-verbatim copy is left in the set: each one has been
   rewritten from a fetched source or retired with a 301 to an indexable
   guide. The /wiki/pokemon and /wiki/recipe pages are quarantined as well,
   and the /wiki/habitat pages were retired with a 301 to the habitat pages
   read from the community Habitat Dex.
3. Propose the next 5 pages to work on, ordered by (a) search demand for the
   question, (b) whether a reachable official or community source exists to
   verify the claims, (c) how many other pages could link to it.
4. For each proposal give: slug, the exact question the page answers, the
   candidate source URLs you would verify, the seo_keyword you would target,
   and the pages that would link to it.
5. Do not write or edit any content in this task. Report only.

Output: a ranked list of 5 proposals plus the reasoning for the top choice.
```

**Definition of done:** a ranked list with sources, keywords and link paths.
No files changed.

---

## Packet A - Release one guide from a copy or a planning draft

This is the main production packet. It is how a guide written from a fetched
source becomes an indexable page, and how a copied page that still has no
source is retired with a 301 to one that does. No planning draft is left to
rewrite: every guide in the set is indexable now.

```text
You are working in the pokopia_wiki repository (Next.js static export on
Cloudflare Pages). Read docs/SEO_PLAYBOOK.md and
docs/CONTENT_VERIFICATION_WORKFLOW.md before you start.

Task: release the guide "<SLUG>" as an indexable page.

Step 1 - Evidence.
  Fetch and read every source you intend to cite, with WebFetch. Use:
  - official: https://pokopia.pokemon.com/en-us/{update,expansion,create,discover}/
  - official: https://www.nintendo.com/us/whatsnew/... (launch and tips articles)
  - official: https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/...
    and .../a_id/71681/... (update history and DLC support)
  - community: pokopiaguide.com pages, each one you must read in full.
  You may not cite a URL you have not read. Do not paraphrase
  scraped_data/guides_pokopiawiki.json or scraped_data/guides_pokopiaguide.json:
  those files are the near-verbatim copies the provenance gate rejects, and
  they are not a source. Write the page from the pages you fetched.
  Note what each source does NOT publish; that belongs in editorial_limits.

Step 2 - Write the page.
  - One question per page. Title answers that question.
  - seo_keyword: one long-tail query, ASCII "Pokemon Pokopia", unique across
    src/data/guides.json (check first: no other guide may use it).
  - seo_title <= 70 chars with the keyword head inside.
  - seo_description 55-160 chars.
  - answer 30-80 words that resolves the question in the first sentence.
  - content 250+ words in original prose.
  - steps 3+ for procedural pages. faqs 3+ with 10+ word answers.
  - confirmed_context: what the sources confirm, in the source's scope.
  - editorial_limits: what no source publishes, and what is editorial advice.
  - source_notes: how the evidence was gathered and on what date.
  - sources[]: { label, url, type: "official" | "community" } for each page you
    actually read.
  - verification_status: "official-confirmed" only if every claim is supported
    by Nintendo pages. Otherwise "community-confirmed".
  - data_status: "Source-backed guide" or "Community source guide".
  - data_status_note: 60+ characters, honest about what the page rests on.
  - game_version: the version the claims come from.
  - updated_at and verified_at: today's calendar date, YYYY-MM-DD.
  - related_pokedex: at least 2 slugs from src/data/pokedex-verified.json that
    the body actually names. Leave related_pokemon empty (pkm### records are
    quarantined).
  - Keep the numeric and date claims traceable to a cited source.

Step 3 - Release through the gates. Do not edit the gate scripts.
  node scripts/check-guide-editorial.js --slug=<SLUG>
  node scripts/check-guide-provenance.js
  npm run validate:evidence
  npm run build
  Fix the page until every gate passes. If the editorial audit reports a
  finding, its "fix" field says what to change.

Step 4 - Report what you changed, the sources you read, every claim you
  deliberately did not make, and the final gate output.
```

**Definition of done**

- `npm run build` is green (that includes `check:prebuild`, `check:postbuild`,
  `validate:evidence`, the provenance gate, the orphan check and the link
  boundary check).
- `node scripts/check-guide-editorial.js --slug=<SLUG>` reports no findings.
- The guide appears in `out/sitemap.xml` and has at least one inbound link
  from an exported page.
- The rendered page shows the wording that matches `verification_status`:
  "Official Baseline for This Guide" only for `official-confirmed`, "Sources"
  (not "Official sources") unless every source is official.

---

## Packet B - Release one database page

```text
You are working in the pokopia_wiki repository. Read docs/SEO_PLAYBOOK.md and
docs/CONTENT_VERIFICATION_WORKFLOW.md first.

Task: make the "<TYPE> <ID>" page indexable (for example pkm123 in
src/data/pokemon.json, hab012 in src/data/habitats.json, rec007 in
src/data/recipes.json).

Rules:
- The record needs verification_status "official-confirmed" or
  "community-confirmed", a valid verified_at and review date, a non-empty
  game_version, and at least one typed external HTTP(S) source that you
  fetched and read.
- Official facts that are not enough to populate a full page go to
  src/data/verified-intake.json. Never infer favorite food, spawn window,
  drops, rarity, habitat or encounter availability from a trailer, a
  screenshot or an incidental mention.
- If the record cannot be filled honestly, leave it quarantined and say so in
  the report. A missing page is acceptable; a wrong page is not.
- When it does pass, check that the page is listed in out/sitemap.xml, that it
  has an inbound link, that it links nothing quarantined, and that the hub
  pages (/pokedex/, /tags/, /guides/) link to it.

Run: npm run validate:evidence && npm run build, then report the evidence you
verified and what you still could not confirm.
```

**Definition of done:** the record passes the shared indexing gate, appears in
the sitemap, is reachable from an exported page, and every populated field
traces to a cited source - or the record stays quarantined with a written
reason.

---

## Packet C - Build a cluster

A cluster is a hub page plus member pages that link to each other. The type
and specialty hubs under `/tags/` are the current example.

```text
You are working in the pokopia_wiki repository. Read docs/SEO_PLAYBOOK.md
first.

Task: build the "<CLUSTER>" cluster - the hub page and the member pages for
one topic, for example all guides and Pokédex entries about requests, or
about building and decorating.

Steps:
1. List the existing pages that already answer a question in this cluster,
   and list the questions in it that have no page yet.
2. For every new page, follow Packet A: evidence first, one question, one
   long-tail keyword, the standard field set.
3. Wire the cluster: the hub links down to every member; members link up to
   the hub; members link to each other by sharing a source URL, which is how
   the "Related source-backed guides" block is built.
4. Never link a quarantined route (/wiki/pokemon/pkm### and friends) from an
   indexable page.
5. Run npm run build. The orphan check must pass for every new page.

Report: the cluster map, the pages created, the keyword set (all unique), and
the link paths that make each member reachable.
```

**Definition of done:** every member is in the sitemap, reachable from the hub
and from at least one sibling, and no keyword is shared inside the cluster.

---

## Packet D - Triage a gate failure

```text
You are working in the pokopia_wiki repository.

Task: fix the failing build gate reported below.

Failure: <PASTE THE GATE OUTPUT>

Rules:
- The gate is right; the page is wrong. Do not relax, skip or edit the gate
  script, and do not add a page to an allowlist to silence it.
- Read the finding's "why" and "fix" fields in scripts/check-guide-editorial.js,
  or the gate script's own assertion message, and apply that fix.
- Keep every claim on the page traceable to a cited source. If a finding can
  only be resolved by removing an unsourced claim, remove the claim and record
  the limit in editorial_limits.
- Review dates are calendar days, not instants: scripts/lib/dates.js compares
  them in the local frame. Do not move a date into the past to silence a date
  error; fix the record it belongs to.

Run the failing gate again, then npm run build, and report what you changed
and why.
```

**Definition of done:** the failing gate passes, the full build is green, and
the report explains the fix in terms of the page, not the tooling.

---

## Packet E - Audit only, change nothing

```text
You are working in the pokopia_wiki repository.

Task: produce a status report on the site's index health. Do not edit any
file and do not run any release script.

Collect:
- npm run audit:content, then reports/content-inventory.json (indexed vs
  noindex, by type).
- npm run audit:guide-originality, then reports/guide-originality.json: how
  many guides are near-verbatim copies, which scraped source each one came
  from, and the similarity score.
- reports/url-migration-manifest.json and reports/url-redirect-map.json: what
  is retired, what has a 301, what is pending a 410 review.
- From src/data/guides.json: the seo_keyword list, with any keyword used by
  more than one page, and any page whose verification_status does not match
  its data_status.

Report as a short table: what is published, what is blocked and why, the
largest remaining clusters of work by count, and the three highest-impact
next actions with their expected effect on index coverage.
```

**Definition of done:** a report with numbers that come from the report
files, and no file modified.

---

## Packet F - URL retirement (301 / 410)

```text
You are working in the pokopia_wiki repository. Read
docs/CONTENT_VERIFICATION_WORKFLOW.md first.

Task: review retired URLs and apply the redirect policy.

Rules:
- A 301 needs an evidence-backed equivalent page. Check that the replacement
  exists, is indexable, and answers the same question.
- A 410 is only allowed after manual review confirms there is no replacement
  and the subject is fictional or invalid. 410 cannot go in public/_redirects;
  retired URLs are answered by functions/[[path]].js, and
  functions/_routes.json keeps the Worker to those paths only.
- Never redirect an unrelated removed page to the homepage.
- records go in reports/url-redirect-map.json: "redirect" entries in
  public/_redirects, "gone" entries in the Function, "unclear" entries stay
  404 until an editor decides.
- Do not decide from URL counts alone. Join the Bing Webmaster Tools examples
  to the migration manifest and prioritize URLs the search engines already
  crawl.

After the change: npm run build, then run `npm run notify:bing:removed` for
retirements and `npm run notify:bing` for anything else that changed.
```

**Definition of done:** every changed URL is either in `_redirects`, in the
Function, or explicitly listed as unclear; the build is green; the map file
records the decision.

---

## Packet G - Publish a news item

```text
You are working in the pokopia_wiki repository.

Task: publish the news item about "<EVENT>".

Rules:
- A news item needs a source you read (an official announcement, a Nintendo
  Support article, a dated post). Record it in sources[] with its type.
- Keep the item short-lived and dated: news pages have a short SEO lifecycle,
  and they carry an updated_at that the sitemap and the search index read.
- An event that has ended stays as an archive. Say plainly that it has ended,
  and do not promise a rerun.
- Do not present community information as official. If a mechanic comes from
  a community guide, label it that way in the body.
- Do not quote a source you have not read, and do not summarise a Nintendo
  announcement from memory.

Run npm run build, then report the source, the date, and what the page
deliberately does not claim.
```

**Definition of done:** the item is in `out/sitemap.xml`, the build is green,
and every factual sentence maps to a cited source.

---

## Packet D - Refresh the habitat and Pokedex data layer

The habitat pages, the Pokedex detail pages and the time and weather guide
are all generated from two community readings. This packet re-reads those
readings and keeps every published page in step with the data.

```text
You are working in the pokopia_wiki repository (Next.js static export on
Cloudflare Pages). Read docs/SEO_PLAYBOOK.md and
docs/CONTENT_VERIFICATION_WORKFLOW.md first.

Task: refresh the habitat and Pokedex data layer, and publish whatever the
refresh makes publishable.

Steps:
1. node scripts/scrape-serebii-habitats.js - reads the Habitat Dex index
   and every habitat page into scraped_data/habitats_serebii.json. The four
   groups (main, basin, dazzling, event) each number their habitats from
   one, so the group comes from the anchor that precedes the row, not from
   the number.
2. node scripts/build-habitat-details.js - joins the Habitat Dex rows with
   src/data/pokedex-details.json and writes src/data/habitat-details.json.
   It reports every habitat where the Habitat Dex and the Pokedex pages
   disagree about the Pokemon list. Both readings stay published: the
   habitat page prints them side by side rather than dropping one.
3. node scripts/fetch-habitat-images.js - downloads the habitat pictures and
   writes src/data/habitat-image-manifest.json. Two habitats have empty
   source images; they are skipped and their pages carry no picture.
4. node scripts/release-guide-time-and-weather-windows.js - regenerates the
   time and weather guide from the habitat records.
5. npm run build, then commit.

Rules:
- A time or weather cell that lists every option records no restriction. A
  cell that lists fewer is a restriction. Never publish a window the
  reference does not print, and never turn a full cell into a window.
- The Habitat Dex numbers its habitats from one in each group. Match a
  retired /wiki/habitat/<id>/ URL to a habitat page by that number, not by
  name: #044 "Crazy log handicrafts" is "Cozy log handicrafts".
- Never publish a spawn rate, an appearance percentage, a difficulty or an
  unlock condition. No source prints them.
- The next and previous links on a habitat page stay inside the same group,
  so the groups keep the order main, basin, dazzling, event.
```

**Definition of done:** the rebuilt data files are committed, every habitat
page and Pokedex page that the refresh touched is in `out/sitemap.xml`, the
build is green, and the guide lists match the rows in the habitat records.

---

## Packet I - Extend the Pokédex roster with the DLC and event lists

The game keeps four Pokédex lists and the roster only held the base-game
list. This packet adds the rows the other three lists hold, so every Pokémon
the Habitat Dex names has a real page instead of a dead `/pokedex/#slug`
anchor.

```text
You are working in the pokopia_wiki repository (Next.js static export on
Cloudflare Pages). Read docs/SEO_PLAYBOOK.md, section 5a, and
docs/CONTENT_VERIFICATION_WORKFLOW.md first.

Task: extend the reviewed Pokédex roster with the Bubbly Basin, Dazzling
Decorations and event lists, and publish the pages they add.

Steps:
1. node scripts/fetch-pokopiaguide-pokedex.js - reads the Pokopia Guide
   Pokédex, which prints the number each DLC list holds, into
   scraped_data/pokopiaguide_pokedex.json. This is the second reading of the
   DLC numbers.
2. node scripts/expand-pokedex-roster.js - reads the four community list
   pages and every per-Pokémon page on them, then writes the rows into
   src/data/pokedex-verified.json and the readings into
   scraped_data/pokemon_serebii.json. It reads the National Pokédex number
   from the PokeAPI species index, checks each DLC number against the
   Pokopia Guide reading, and it reports every entry it could not read
   rather than filling it in.
3. node scripts/build-pokedex-details.js - rebuilds
   src/data/pokedex-details.json from the two readings and reports every
   field where they disagree.
4. The image manifest and the artwork are rebuilt by the prebuild step, and
   node scripts/generate-pokedex-tags.js and
   node scripts/generate-search-index.js rebuild the tag pages and the
   search index.
5. npm run build.

Rules:
- A number is only meaningful inside its own list. Every row names its list
  in `dex_group`, and the page prints the list next to the number.
- The National Pokédex number is a different number again, and it is
  labelled as such.
- Two entries with the same number in one list are two forms of one
  Pokémon. They become one row with a `forms` list.
- A Pokémon the community Pokédex records without a habitat gets a note
  that says so. Never invent a habitat to fill the field.
- The DLC numbers are read from two community references, and they have to
  agree. A Pokémon where the community Pokédex and Pokopia Guide print
  different numbers is reported and left out, not published.
- scripts/lib/pokedexDetails.js and pokedexDetailDescription in
  src/lib/pokedexPublishing.ts are twins. A change to one has to be made in
  the other, or the detail quality gate fails on the description.
```

**Definition of done:** every row of the four lists has a detail page in
`out/sitemap.xml`, no `/pokedex/#slug` anchor on a habitat page or in the
planner is dead, the build is green, and every new row carries its own
source.

---

## Packet J - Publish the habitat material guides

The site had a page per Pokémon and a page per habitat, but nothing for the
things a habitat is built from. The habitat pages list their build
requirements, and the guides answered "how do I get copper ore" for a
handful of materials. This packet publishes the rest of the material
family.

```text
You are working in the pokopia_wiki repository (Next.js static export on
Cloudflare Pages). Read docs/SEO_PLAYBOOK.md, section 5b, and
docs/CONTENT_VERIFICATION_WORKFLOW.md first.

Task: publish a guide for every material the game asks for and the
material list gives a route to.

Steps:
1. node scripts/fetch-habitat-materials.js - reads the Pokopia Guide
   material pages into scraped_data/habitat_materials_pokopiaguide.json.
   Each record keeps the route lines, the habitats that need the material
   and the quantity each of them asks for. A page that no longer exists is
   recorded as missing rather than dropped.
2. node scripts/release-material-guides.js --tranche=all - writes the
   guides into src/data/guides.json. Add --dry-run to see what it would
   publish. The default tranche publishes only the materials whose habitat
   records a rare Pokémon; --tranche=all publishes every material with a
   route.
3. npm run build. The editorial audit is advisory:
   node scripts/check-guide-editorial.js --strict --min=high.

Rules:
- A material with no recorded way to obtain it is not published. Neither is
  a material whose page no longer exists. Never fill a route in from memory.
- The route is written in the site's own words. The source line is quoted in
  `confirmed_context`, not copied into the body, because the provenance
  gate fails the build when a published guide copies a third-party page.
- No source gives a drop rate, so the page gives none. The material list
  carries no rarity label for the item, and the page says so rather than
  borrowing the rarity of the Pokémon that live in the habitat.
- The habitat and the Pokémon are named because they are in the reading, and
  every Pokémon named in the body is linked through `related_pokedex`.
- The guide points back at the habitat pages through
  `related_habitat_slugs`, and the habitat pages link the material guides
  through `src/lib/materialGuides.ts`. Keep both directions.
- A material that already has a guide is skipped rather than duplicated.
```

**Definition of done:** every material with a route has a guide in
`out/sitemap.xml`, each guide links the habitat it belongs to and the
Pokémon that habitat records, each habitat page links the material guides
it names, the build is green, and no guide carries a rate the source does
not publish.

---

## Packet K - Publish the human record pages

Pokémon Pokopia has a collectible set that no page covered: the human
records - newspapers, diaries, magazines, memos, letters, papers and photos.
The community reference lists all 157 with the type, the number inside that
type, the title, the place and the reward. This packet publishes them as one
page per type plus an index page for the collection.

```text
You are working in the pokopia_wiki repository (Next.js static export on
Cloudflare Pages). Read docs/SEO_PLAYBOOK.md, section 5c, and
docs/CONTENT_VERIFICATION_WORKFLOW.md first.

Task: publish a guide for every type of human record, plus an index page
for the collection.

Steps:
1. node scripts/fetch-human-records.js - reads the Pokopia Guide human
   records collection into scraped_data/human_records_pokopiaguide.json.
   Each record keeps its type, its number, its title, its location, its
   reward and whether it is marked DLC.
2. node scripts/release-human-record-guides.js - writes the guides into
   src/data/guides.json. Add --dry-run to see what it would publish, and
   --dry-run --print to read the pages.
3. npm run build. The editorial audit is advisory:
   node scripts/check-guide-editorial.js --strict --min=high.

Rules:
- The location keeps the source's own wording, because it names a place. The
  sentences around it are the site's own.
- The numbering restarts inside each type, and the DLC records are numbered
  separately. Every page says so.
- No source describes how a record is picked up, so no page describes a
  pickup rule, and no page gives a marker or a coordinate the source does
  not publish.
- A reward is printed only where the reference names one. A record with no
  reward line is left unmarked rather than given a guess.
- Every Pokémon named in the body is linked through `related_pokedex`, and
  the names come from the habitat records, which record where each Pokémon
  is found.
- These pages are community-confirmed. Nintendo publishes no human record
  table for Pokémon Pokopia, and the label on the page says so.
```

**Definition of done:** all 157 records appear on the site, each type has a
page in `out/sitemap.xml` with its own query, the index page links every
type, the build is green, and no page states a pickup rule or a reward the
source does not publish.

---

## Packet H - Deploy and notify

```text
You are working in the pokopia_wiki repository.

Task: release the current build.

Steps:
1. npm run build - it must be green, including check:prebuild and
   check:postbuild.
2. npm run deploy - builds, uploads the Cloudflare Pages deployment and then
   notifies Bing.
3. If URLs were added, changed or retired in this task, run
   `npm run notify:bing` (and `npm run notify:bing:removed` for retirements)
   rather than waiting for the next crawl.
4. Report the deployment URL, the sitemap URL count, and the URLs pushed to
   Bing.

Do not enable ad code. Ads stay disabled until
config/adsense-account-readiness.json says the account is ready.
```

**Definition of done:** the deployment succeeded, the sitemap count matches
`out/sitemap.xml`, and the IndexNow push ran for every changed URL.

---

## Appendix - Writing a new release script

When a batch of pages ships together, put the changes in a re-runnable script
under `scripts/` instead of editing `src/data/guides.json` by hand, so the
evidence trail can be re-checked at any time. The existing examples are
`scripts/rewrite-guides-batch-official.js`,
`scripts/rewrite-guides-batch-community.js`,
`scripts/rewrite-guides-batch-official-update.js`,
`scripts/rewrite-guides-batch-legendary.js`,
`scripts/rewrite-guides-batch-materials.js`,
`scripts/rewrite-guides-batch-paint.js`,
`scripts/rewrite-guides-batch-team-initiation.js`, `expand-thin-guides.js`,
`expand-thin-guides-part2.js`, `scripts/build-habitat-details.js` and
`scripts/release-guide-time-and-weather-windows.js`.

A release script must:

1. declare the source constants (label, url, type) and the review date in one
   block at the top, with a comment stating that every source was fetched and
   read on that date,
2. apply only the fields it owns, and leave everything else alone,
3. validate its own output before writing - word counts, field presence,
   keyword uniqueness, slugs that exist in `src/data/pokedex-verified.json` -
   and abort with a list of problems if anything fails,
4. print what it changed, one line per guide.

After running it: `node scripts/check-guide-provenance.js`, then
`node scripts/check-guide-editorial.js --slug=<slug>` per guide, then
`npm run build`.
