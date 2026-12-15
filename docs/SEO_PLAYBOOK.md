# SEO Playbook

This is the operating manual for writing and releasing pages on Pokopia Portal.
It explains what the SEO work actually consists of here, why each rule exists,
and exactly what to run before a page is allowed to ship.

Read `docs/CONTENT_VERIFICATION_WORKFLOW.md` as well: the evidence rules there
are not optional, and a page that breaks them does not get published no matter
how good its keywords are. `docs/CODEX_TASKS.md` contains ready-to-run task
packets for each recurring job.

---

## 1. The diagnosis: why the site was getting few clicks and few recommendations

The site was not suffering from a keyword problem. It was suffering from an
**index quality** problem, and index quality is what decides both rankings and
"related" surfaces.

| Symptom | Real cause | Fix now in place |
| --- | --- | --- |
| Pages exist but never rank | 107 of 147 guides were quarantined (`noindex`, planning drafts, or near-verbatim copies). Google sees a large site with almost nothing indexable. | Fail-closed gate (`src/lib/indexing.ts`) + the release scripts. 309 guides are indexable now, and no near-verbatim copy is left in the set. |
| Search console shows the right pages but no impressions | Titles and descriptions were missing or duplicated, and several pages targeted the same query (`pokopia` was used as a `seo_keyword` by more than one page), so Google picked one and dropped the rest. | One long-tail query per page, enforced by the cannibalization check. |
| "Related" recommendations were empty or wrong | The internal link graph was built on `pkm###` records that are quarantined, so indexable pages linked to pages that cannot be indexed. | Indexable guides link the verified Pokédex (`related_pokedex`) and sibling guides that share a source URL. |
| Crawlers wasted budget | The sitemap and the exported HTML disagreed about what was indexable. | The sitemap is generated from the same gate as the pages, and `check:postbuild` fails on any mismatch. |
| Clicks that came in bounced | Pages labelled themselves "Official source guide" while the content came from a community wiki. Trust collapsed after the click. | The reader-facing wording is driven by `verification_status`, and the label is written on the page. |
| Pages ranked but never reached "top 3" | Thin bodies (100-200 words), no answer block, no FAQ, no schema. | 250+ words, a 30-80 word answer, 3+ steps, 3+ FAQs, JSON-LD. |
| Old pages looked fresh | `lastmod` values in the future and stale review dates. | Date gates in `scripts/lib/dates.js` and `check-indexing-quality.js`. |

The ordering matters: **indexability → uniqueness → internal links → on-page
craft → trust labels**. Crafting keywords on a page that cannot be indexed, or
on a page that duplicates another one, produces nothing.

---

## 2. The operating method

Work in this order. Do not start at step 4.

### Step 0 - One question per page

A page answers exactly one query. If two pages answer the same question, one
of them is redundant and they will cannibalize each other.

Write the question first, as a sentence a player would type:

- Good: "How do I unlock the Dive move in Pokemon Pokopia?"
- Good: "How do I move large boulders in Pokemon Pokopia?"
- Bad: "Pokemon Pokopia guide" - nobody searches that, and it competes with
  every other page on the site.

### Step 1 - Pick the long-tail query

The target query lives in `seo_keyword`. Rules enforced by
`scripts/check-guide-editorial.js`:

- Long tail. `pokemon pokopia how to move rocks with strength` is fine;
  `pokopia` is not. A keyword shared by 5+ guides is a CRITICAL finding.
- The **keyword head** (first two words) must appear in `title` + `seo_title`
  and in the first 100 words of the body.
- The head is matched **without diacritic folding**, so write
  `Pokemon Pokopia`, not `Pokémon Pokopia`, in the keyword, the title and the
  opening.
- Exact-match density stays at or below 3% of the body. Two to four exact
  placements, synonyms everywhere else.
- `seo_title` is at most 70 characters. `seo_description` is 55-160 characters.

### Step 2 - Gather evidence before writing a word

The site is fail-closed on purpose. A guide is publishable only when:

- `data_status` ends in "guide" (for example `Source-backed guide`,
  `Community source guide`),
- `verification_status` is `official-confirmed` or `community-confirmed`,
- `verified_at` and a review date are valid calendar dates,
- `sources` holds real, typed HTTP(S) URLs,
- `related_pokemon` holds no quarantined `pkm###` id.

Fetch and read every source you cite. Write down what the source *does not*
say, and put that in `editorial_limits`. Where two official pages disagree,
publish both and say which one you follow. Official facts that are too thin
for a full page go to `src/data/verified-intake.json`, never into an inference.

**Never** invent a source, an item, a drop table, a spawn window or a reward.
A wrong page costs more than a missing page: it is the fastest way to lose a
domain.

### Step 3 - Shape the page for the query

Structure that works on this site, in this order:

1. `answer` - 30 to 80 words, resolves the question in the first sentence.
   This is the snippet and the featured-snippet candidate.
2. `content` - 250 words minimum (the corpus median is ~320). Open with the
   direct answer, then what the cited source actually says, in the source's
   own wording, then the practical consequence.
3. `steps` - 3 or more concrete steps for procedural questions.
4. `recommended_setup` / `common_mistakes` - operational detail.
5. `faqs` - 3 or more questions with answers of 10 words or more. These also
   feed the FAQ JSON-LD.
6. `confirmed_context` - what the sources confirm, in the source's scope.
7. `editorial_limits` - what no source publishes, and what is editorial advice.
8. `source_notes` - how the evidence was gathered and on what date.

### Step 4 - Wire the page into the link graph

The site has no authority to waste, so internal links are the main lever:

- `related_pokedex` - at least 2 slugs from `src/data/pokedex-verified.json`,
  and every Pokémon named in the body should be linked (more than 2 unlinked
  named Pokémon is a finding).
- Sibling guides - the template links indexable guides that cite the same
  source URLs, so reusing a source URL with another guide is how a new page
  gets discovered. Many guides cite the same official pages, so the shared
  source count alone ties; the template breaks the tie on topical overlap
  between the two guides' wording, which keeps the closest guide at the top
  of the list.
- Hub pages - `/guides/`, `/pokedex/`, `/tags/<key>/`, `/official/` all list
  their members; a page that is not listed on a hub must still be reachable
  from at least one exported page (`check-orphan-pages.js` fails the build
  otherwise). The guide and habitat indexes are paginated: `/guides/` and
  `/habitat/` hold the first 24 records and the rest live on
  `/guides/page/N/` and `/habitat/page/N/`. A new guide lands on whichever
  page its position falls in, so the page count in the sitemap grows with
  the record count and the sitemap `lastmod` of each numbered page is the
  newest review date of the records on it.
- Sibling guides - a material guide also lists the other material guides
  next to it under "More material routes", so an item route is never
  reachable only from its own page of the index.
- Never link a quarantined route from an indexable page. `pkm###` records and
  the `/wiki/(pokemon|recipe)/:id/` pages are quarantined; the
  `check-indexing-link-boundaries.js` gate fails the build if you do. The
  `/wiki/habitat/:id/` pages were retired with a 301 to `/habitat/<slug>/`,
  which now carry the Habitat Dex reading.

### Step 5 - Give it media and structured data

- One original editorial cover per guide slug at
  `public/images/guides/<slug>.svg`, credited, with rights recorded
  (`image_rights_status`, `image_usage_basis`). `scripts/generate-guide-covers.js`
  writes the missing ones.
- The guide template already emits `Article`, `Breadcrumb`, `FAQ` and `HowTo`
  JSON-LD. Filling `faqs` and `steps` is what makes that schema meaningful.

### Step 6 - Ship through the gates

```bash
node scripts/check-guide-editorial.js --slug=<slug>   # writing quality, advisory
node scripts/check-guide-provenance.js                # not a copy of scraped_data
npm run validate:evidence                            # evidence and dates
npm run check:prebuild                               # all prebuild gates
npm run build                                        # build + postbuild gates
```

`npm run build` runs `check:postbuild`, which covers the sitemap, the orphan
check, the link-boundary check, rendered SEO, media rights, consent and the
publisher policy checks. A page is not released until all of them pass.

---

## 3. Field reference for `src/data/guides.json`

| Field | What it must contain | Why |
| --- | --- | --- |
| `slug` | Stable, lowercase, hyphenated. The URL. | Changing it loses the URL and its links. |
| `title` | The H1. Answers the question. Contains the keyword head. | The strongest relevance signal on the page. |
| `seo_title` | ≤ 70 chars, keyword head inside, no "complete/ultimate guide". | Controls the SERP line. |
| `seo_description` | 55-160 chars, states the value of the page. | The snippet. Do not fall back to `answer` if you can avoid it. |
| `seo_keyword` | One long-tail query, unique across the corpus. | The page's search intent, and the cannibalization key. |
| `answer` | 30-80 words. | Snippet and quick-answer panel. |
| `content` | 250+ words, original prose. | Depth, and the input to the provenance check. |
| `steps` | 3+ for procedural pages. | Also becomes HowTo schema. |
| `faqs` | 3+ with 10-word answers. | FAQ schema and long-tail coverage. |
| `confirmed_context` | What the sources confirm. | Separates sourced facts from inference. |
| `editorial_limits` | What no source publishes; what is editorial. | The honesty contract with the reader. |
| `source_notes` | How the evidence was gathered, and when. | Reproducibility. |
| `sources[]` | `{ label, url, type: official\|community }`, real URLs. | The provenance of the whole page. |
| `verification_status` | `official-confirmed` or `community-confirmed`. | Drives the on-page wording. |
| `data_status` | `Source-backed guide` or `Community source guide`. | Must end in "guide" to be indexable. |
| `data_status_note` | 60+ chars explaining the status. | Reader-facing provenance. |
| `game_version` | The version the claims come from. | Freshness for a live-service game. |
| `updated_at`, `verified_at` | `YYYY-MM-DD`, calendar day, never in the future. | Review dates and sitemap `lastmod`. |
| `related_pokedex[]` | 2+ verified Pokédex slugs. | The only Pokémon links an indexable page may use. |
| `related_pokemon` | Leave empty on indexable pages (`pkm###` is quarantined). | A quarantined link fails the boundary gate. |
| `related_habitat_slugs[]` | Habitat slugs from `src/data/habitat-details.json`. | The guide links the habitat page it discusses, and the habitat page links the guide back. |
| `material_slug`, `material_name` | The material the guide covers, on the material guides only. | Lets the habitat pages link the guide for a build requirement by name. |

---

## 4. Gate reference

`npm run build` runs every gate below: `check:prebuild` first, then the
export, then `check:postbuild`. A page is only released when the whole build
is green.

### Prebuild gates

| Script | Fails when | Fix |
| --- | --- | --- |
| `generate-og-image.js` | The raster og:image cannot be rendered from its SVG, is not 1200x630, or is over 100 kB | Fix the SVG or the encoder settings. It writes `public/og-image.png` and `public/og-tier-list.png`. |
| `check-meta-quality.js` | A title is too short or too long, a description is too short or too long, or the site identity asset is over the size cap | Fix the metadata. |
| `check-image-credits.js` | A media file has no recorded credit, or the credit names a source that is not on file | Record the credit, or remove the asset. |
| `check-pokedex-image-quality.js` | A Pokédex image is missing, is suspiciously small, or does not match the manifest URL | Re-fetch the artwork or fix the manifest. |
| `check-guide-provenance.js` | The body is a near-verbatim copy of something in `scraped_data/` | Rewrite in site wording from the same source. |
| `validate-content-evidence.js` | Missing or future dates, no `game_version`, untyped sources, self-citations, publishable status that fails the gate | Fill the record, or move it out of the index. |
| `check-adsense-identity.js` | `public/ads.txt` does not match the account-readiness record, or the publisher id is not in `pub-################` form | Fix the record or `public/ads.txt`. |
| `check-ad-program-policy.js` | Ad-click encouragement copy, ad code while ad code is disabled, or a placement scope that disagrees with the readiness profile | Fix the copy or the profile. |
| `check-privacy-audience.js` | Precise-location APIs, cookie writes on a Google domain, or targeting the readiness profile does not permit | Remove the code or narrow the profile. |
| `check-consent-management.js` | A tracking or advertising tag is present before the CMP is configured, or the configuration and the profile disagree | Configure the CMP, or record it as not configured. |
| `check-adsense-audit-completeness.js` | The exhaustive checklist is missing a row, has a duplicate row, or cannot be found | Update `docs/ADSENSE_FINAL_AUDIT.md`. |

`check-guide-editorial.js` is advisory, not a build gate. It reports a missing
title or keyword, a keyword absent from the title or the first 100 words,
keyword density over 3%, an answer under 25 words, content under 250 words,
fewer than 3 FAQs, an unlinked named Pokémon, repeated sentence openings,
mechanical phrasing, a shared `seo_keyword`, and a duplicate title. The
finding text says what and why.

### Postbuild gates

| Script | Fails when | Fix |
| --- | --- | --- |
| `check-indexing-quality.js` | A sitemap `lastmod` is in the future, disagrees with the review date the data supports, is missing, or names a page that is not published | Fix the metadata or the date, not the checker. |
| `check-indexing-link-boundaries.js` | An indexable page links a quarantined route | Remove the link or verify and publish the target. |
| `check-crawl-links.js` | A sitemap URL is blocked by robots.txt, `/ads.txt` or `/sitemap.xml` is blocked, a sitemap URL has no `lastmod`, an exported page links a slash-less route, or anything links to the retired domain | Fix the link, the robots rule, or the sitemap. |
| `check-rss-feed.js` | The feed is missing, is not RSS 2.0, does not advertise itself as the self link, lists a different number of items than there are published articles, points at an article that is not published or has been redirected, or the site does not advertise the feed | Fix the feed route or the data it reads. |
| `check-search-date-quality.js` | A date in the future, an invalid date, or a date on a page with no page-specific evidence | Fix the date or remove it. |
| `check-content-quality.js` | A sitemap page has no h2, is too short, or a news record is missing its source label, its verified status, or its review date | Write the section or fill the record. |
| `check-orphan-pages.js` | A sitemap page has no inbound link | Link it from a hub or a sibling guide. |
| `check-html-structure.js` | Nested anchor tags, or a document that does not parse | Fix the markup. |
| `check-rendered-seo.js` | Missing title, title under 12 chars, duplicate titles, description under 50 chars, wrong or duplicate canonical, an og:image that is not a raster file, or an og:image that is not in the export | Fix the page metadata. |
| `check-rendered-media-rights.js` | Media referenced without a recorded rights status | Record the rights or remove the asset. |
| `check-pokedex-detail-quality.js` | A published Pokédex page is missing, too short, has the wrong canonical, is noindex, or disagrees with its detail record | Fix the page or the record. |
| `check-habitat-detail-quality.js` | A published habitat page is missing, too short, has the wrong canonical, is noindex, or is not linked from a page of the habitat index | Fix the page, the record, or the index. |
| `audit-rendered-image-usage.js` | A public image is not referenced by any exported page | Use it or remove it. `--fail-unused` makes it a build gate. |
| `check-consent-management.js` | The rendered pages carry a tracking or advertising tag that the configuration does not allow | Fix the configuration or the page. |
| `check-publisher-identity.js` | A rendered page is missing the site-wide non-affiliation disclosure, or the About page does not identify the publisher | Add the disclosure. |
| `check-crawler-readiness.js` | A sitemap URL is invalid, does not use the canonical HTTPS domain, carries user-specific state, or has no exported page | Fix the sitemap entry. |
| `check-navigation-trust.js` | A page is missing the global navigation or the trust routes, or links to an internal target that does not exist | Add the link or fix the href. |
| `check-publisher-content-policy.js` | Advertising on a route that must stay ad-free, an unreviewed external host, a credential, upload or payment flow, a download, an embed, or an external script | Remove it. |
| `check-publisher-restrictions.js` | A readiness field contradicts the AdSense profile, or the restricted inventory (weapon sales, tobacco, alcohol, gambling, prescription drugs, video) appears on the site | Remove it or narrow the profile. |
| `check-adsterra-integration.js` | An ad placement is not on the permitted list, names an unknown ad unit, or uses an intrusive format | Fix the placement or the configuration. |
| `check-analytics-consent.js` | The consent configuration does not record Clarity as the analytics provider, or analytics is not opt-in | Fix `config/consent-management.json`. |

Dates are calendar days, not instants: `scripts/lib/dates.js` compares
`YYYY-MM-DD` values in the local frame. Do not "fix" a date error by moving
the date into the past - fix the record.

---

## 5. What to work on next, and in what order

`npm run audit:content` writes `reports/content-inventory.json` (584 URLs, all
indexable) and `reports/url-migration-manifest.json`.

1. **Finish the indexable set first.** No near-verbatim copy is left in the
   set: every one has been rewritten from a fetched source or retired with a
   301 to an indexable guide. No guide is quarantined any more - all 309 are
   indexable, 26 of them read as "Source-backed guide" and 283 as "Community
   source guide". A guide added from here on is written from a fetched
   source, not paraphrased from a copy already in the repo.
2. **Then the database pages.** The `/wiki/*` Pokédex and recipe pages are
   quarantined. The Pokédex was published as `/pokedex/<slug>/` and the
   habitat pages as `/habitat/<slug>/`, both read from the community
   references the site already cites: 385 Pokédex records and 275 habitat
   records, each with its own source, review date and verification status.
   The Pokédex records are split across the four lists the game keeps, so
   read section 5a before publishing one.
3. **The material family is published.** 219 material guides answer "where do
   I get X" for the things a habitat is built from, each linked to the
   habitat page that asks for it, and each habitat page links the material
   guides it names. See section 5b before adding one.
4. **The human record family is published.** 157 human records now have
   pages: one per record type and an index page for the collection. See
   section 5c before adding one.
5. **One cluster at a time.** A cluster is a hub page plus its member pages
   (for example the type and specialty tags under `/tags/`). Members link up
   to the hub, the hub links down to the members, and the member pages link to
   each other through the shared source rule.

---

## 5a. The four Pokédex lists

The game keeps four separate Pokédex lists, and each one numbers its own
Pokémon from one. The community Pokédex states this on its list pages:

| List | Rows | `dex_group` | Where the list is described |
| --- | --- | --- | --- |
| Pokopia Pokédex (base game) | 300 | `standard` | `availablepokemon.shtml` |
| Basin Pokédex (Bubbly Basin) | 50 | `basin` | `basinpokedex.shtml` |
| Dazzling Pokédex (Dazzling Decorations) | 20 | `dazzling` | `dazzlingpokedex.shtml` |
| Event Pokédex (special events) | 15 | `event` | `eventpokedex.shtml` |

A Pokédex number is only meaningful inside its own list. "Basin #014" and
"Pokopia #014" are different Pokémon, so the site never prints a bare number
without the list it belongs to.

Three separate numbers can appear on one record, and each is labelled:

- the **list number** — `Pokopia Pokédex #014`, `Basin Pokédex #014`. Stored
  as `number` together with `dex_group` in `src/data/pokedex-verified.json`.
- the **National Pokédex number** — the number the species has in the main
  Pokémon Pokédex. Read from the PokeAPI species index, and labelled as
  `National #0258` so it is never confused with a list number.
- nothing else. There is no global "Pokopia #014", and the site does not
  invent one.

The rules that follow from this:

1. A row in `src/data/pokedex-verified.json` names its list in `dex_group`.
   The scripts read the list page of that group, so the number is always the
   number printed in that list.
2. Two entries with the same number in the same list are two forms of one
   Pokémon (Frillish Male Form and Frillish Female Form share Basin #028).
   They become one row with a `forms` list, so the row count matches the list.
3. `scripts/validate-content-evidence.js` checks number uniqueness and
   sequential numbering **per list**, not across the whole roster.
4. The Pokédex index filters by list, because a search for "14" cannot tell
   the four lists apart on its own. The list name is part of the searchable
   number on each card.
5. The DLC numbers are read twice. The community Pokédex prints the number
   each list holds, and the Pokopia Guide Pokédex prints the same number for
   the same Pokémon in its `dlcDexNumber` field. All 70 Basin and Dazzling
   rows agree across the two references, and
   `scripts/validate-content-evidence.js` fails the build when they do not.
   The event list has no second reading — Pokopia Guide gives the event
   Pokémon no list number — so those 15 numbers rest on the community
   Pokédex alone.
6. `scripts/lib/pokedexDetails.js` and `pokedexDetailDescription` in
   `src/lib/pokedexPublishing.ts` are twins. The search index entry and the
   rendered page have to say the same thing, and the gate compares them
   exactly, so a change to one has to be made in the other.

---

## 5b. The habitat material guides

The site has a page per Pokémon and a page per habitat, but the things a
habitat is built from had no pages of their own. The habitat pages list
their build requirements by name, and only a handful of materials had a
guide. The rest — 219 of them — were named across 275 habitat pages with
nowhere to send the reader.

The material list gives the route for each one, and the route is what makes
the page worth writing: it is concrete and it differs from material to
material.

| The route the source prints | What the guide says |
| --- | --- |
| "Dig glowing ground with Dowsing Machine in Rocky Ridges" | dig the glowing spots in the ground with the Dowsing Machine in Rocky Ridges |
| "Duplicate with 3D Printer at Pokémon Center" | duplicate it with the 3D Printer in a Pokémon Center |
| "Random trade with Vespiquen" | trade with a Vespiquen, which hands over a random item |
| "Appraise a Large Lost Item" | appraise large lost items until one of them identifies as the item |
| "Purchase from Shop (Bleak Beach Town Lv.2)" | buy it from the Bleak Beach Town shop once that town reaches level 2 |

The rules that follow from this:

1. A material with no recorded route is not published. The source list has
   346 materials; 55 of those pages no longer exist and 71 of the remaining
   pages record no way to obtain the item. Neither group is published, and
   neither is filled in from memory.
2. The body is written in the site's own words. The source line is quoted in
   `confirmed_context` and not copied into the body, because the provenance
   gate fails the build when a published guide copies a third-party page.
3. No source gives a drop rate, so the page gives none. The material list
   carries no rarity label for the item either, so the page says that rather
   than borrowing the rarity of the Pokémon that live in the habitat.
4. The page names the habitat it belongs to and the Pokémon that habitat
   records, and every Pokémon it names is linked through `related_pokedex`.
   The habitat is linked back through `related_habitat_slugs`, and the
   habitat pages link the material guides through `src/lib/materialGuides.ts`.
   The two directions keep each other from becoming orphans.
5. A material that already has a guide keeps that guide. The release script
   skips it rather than publishing a second page for the same question,
   because two pages for one question cannibalize each other.
6. These pages are community-confirmed, like every other material page on
   the site. Nintendo publishes no per-item table for Pokémon Pokopia, and
   the label on the page says so.

---

## 5c. The human record pages

Pokémon Pokopia has a collectible set that no page on the site covered: the
human records. They are the newspapers, diaries, magazines, memos, letters,
papers and photos that sit around the map, and the community reference lists
all 157 of them with the type, the number inside that type, the title, the
place and the reward.

One page is published per type, plus one page for the collection as a whole.
The type pages carry the long-tail queries a player actually types - "where
are the newspaper records", "where are the photo records" - and the index
page answers "how many are there and where do I start".

The rules that follow from this:

1. The location keeps the source's own words, because it names a place and
   there is no second way to say where a thing is. The sentences around it
   are the site's own.
2. The numbering restarts inside each type, and the DLC records are numbered
   separately from the base-game ones. Every page says so, because a reader
   who treats "Newspaper 3" as the third record of the whole collection will
   look in the wrong place.
3. No source describes how a record is picked up in the world, so no page
   describes a pickup rule. No source publishes a marker or a coordinate, so
   the locations stay as directions.
4. A reward is printed only where the reference names one. Most of them are
   outfits, hairstyles and emotes, and a record with no reward line on the
   source is left unmarked rather than given a guess.
5. Every Pokémon named in the body is linked through `related_pokedex`, and
   the Pokémon come from the habitat records, which record the regions each
   Pokémon is found in.
6. The pages are community-confirmed. Nintendo publishes no human record
   table for the game, and the label on the page says so.

---

## 6. Rules that are not negotiable

1. No source is never cited unless it was fetched and read. No invented URLs.
2. No page claims to be official when its evidence is community material.
   The label on the page has to match `verification_status`.
3. No page states a drop, spawn rate, appearance percentage, rarity, food,
   habitat or reward that a cited source does not state. Unknown means
   unknown. A field a source does print may be published, but only as that
   source states it: the Habitat Dex's time and weather cells are published
   because the source prints them, and a cell that lists every option records
   no restriction.
4. No page is published with a copy of someone else's prose.
5. One question per page, one long-tail keyword per page.
6. No indexable page links a quarantined route, and no sitemap page is an
   orphan.
7. The gates are the release process. Do not weaken a gate to make a page
   ship; fix the page.
8. Ads stay disabled until `config/adsense-account-readiness.json` says the
   account is ready.
