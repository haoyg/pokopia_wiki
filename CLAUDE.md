# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Pokopia Portal is an AI-driven gaming content platform (GameWith + IGN + Pokédex hybrid) built on Cloudflare's edge infrastructure. The goal is SEO-driven content at scale with AI-assisted content generation.

**Tech Stack**: Cloudflare Pages + Next.js 15 static export (frontend) | Cloudflare Pages Functions (redirect and gone handling) | Cloudflare Workers (the legacy domain redirect) | JSON content files in `src/data/` (content database)

**Content Priority**: Content > Data > SEO > Tools > Community

---

## Architecture

```
Users → Cloudflare CDN → Cloudflare Pages (static export of `out/`)
                              ↓
                    Pages Functions (410 for retired paths)
```

The site is built with `output: 'export'`: every route is prerendered to
static HTML, and `npm run build` is the gate that keeps the export honest.
Content lives in the JSON files under `src/data/` and in the checked-in
media under `public/`.

---

## Content Data

The site is a static export: every page is built from the JSON files in
`src/data/`. There is no runtime database. Each file carries the evidence
behind the page, and the build gates check the rendered output against it.

- `pokedex-verified.json`: the reviewed Pokédex roster, its scope, and its sources
- `pokedex-details.json`: one record per Pokémon, each with its own `reviewed_at`
- `pokedex-tags.json`: the type and specialty groups published under `/tags/`
- `habitat-details.json`: the Habitat Dex, one record per habitat
- `guides.json`: guide records, each with `answer`, `steps`, sources, and review dates
- `news.json`: news articles, each with its source label and review dates
- `official.json`: official source roundups
- `page-review-dates.json`: the review day of each hand-written page
- `hub-pagination.json`: how many records one numbered page of a hub carries

---

## Site Structure

```
/                  - Portal homepage (Hero, Latest News, Trending, Events, Tier List)
/news              - News index
/news/:slug        - News articles (fast-moving, SEO lifecycle短)
/news/weekly-event-tracker - Weekly event tracker
/guides            - Guide index, page 1
/guides/page/:n   - Guide index, pages 2 and up
/guides/:slug      - Guide pages (SEO core, one question per page)
/pokedex           - Pokédex index with the type and list filters
/pokedex/:slug     - Pokédex detail pages
/tags              - Type and specialty index
/tags/:tag         - One type or specialty group
/habitat           - Habitat index, page 1
/habitat/page/:n   - Habitat index, pages 2 and up
/habitat/:slug     - Habitat detail pages
/official          - Official source roundup index
/official/:slug    - Official source roundups
/features          - IGN-style deep features
/features/:slug    - One feature
/tools             - Habitat Planner, Recipe Calculator, Spawn Tracker, Team Builder
/tools/:slug       - One planning tool
/tier-list         - Type and specialty index (no invented rankings)
/builds            - User-submitted builds
/community         - Community hub
/search            - Search results
/feed.xml          - RSS feed of the news articles
```

**Internal Linking Rule**: Every page must link Related Pokémon, Guides, Builds, and News.


---

## Content System

AI content generation workflow:
```
Database → AI生成初稿 → 人工审核 → SEO优化 → 发布
```

AI generates: Pokémon intros, Best Builds, Farming suggestions, Guide drafts, Patch analysis.

---

## SEO Strategy

- Target long-tail keywords first (not "pokopia", but "pokopia best habitat", "pokopia farming guide")
- Scale: 100 → 1000 → 10000 pages
- One question per guide page (GameWith model)
- All pages must have Related Content sections

---

## Development

```bash
# Local development with Cloudflare
npm run dev          # Start Next.js dev server
npx wrangler dev     # Run Workers locally
npx wrangler d1 execute DB --local   # Run D1 migrations locally

# Deployment
npm run deploy        # Deploy to Cloudflare Pages
npx wrangler deploy   # Deploy Workers
```

---

## Key Principles

1. **Everything structured** - AI generation depends on structured database data
2. **Page scale matters** - Gaming SEO is a page quantity game
3. **Internal linking** - Every page links to related pages (SEO network effect)
4. **MVP first** - Launch with: 1 homepage + News + 30 guides + 50 Pokémon + 20 habitats + basic search
5. **Media on R2** - No egress fees, critical for media-heavy site

---

## Content Release Rules

Before writing or releasing any page, read:

- `docs/SEO_PLAYBOOK.md` - the method (question → keyword → evidence → page
  shape → internal links → gates), the field reference for `guides.json`, and
  the gate-to-fix table.
- `docs/CONTENT_VERIFICATION_WORKFLOW.md` - the evidence and indexing rules.
- `docs/CODEX_TASKS.md` - ready-to-run task packets for each recurring job.

Releasing a page means `npm run build` passes: `check:prebuild`,
`check:postbuild`, `validate:evidence` and the provenance gate all run there.
