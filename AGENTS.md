# AGENTS.md

This file provides guidance to Codex (Codex.ai/code) when working with code in this repository.

## Project Overview

Pokopia Portal is an AI-driven gaming content platform (GameWith + IGN + Pokédex hybrid) built on Cloudflare's edge infrastructure. The goal is SEO-driven content at scale with AI-assisted content generation.

**Tech Stack**: Cloudflare Pages + Next.js (frontend) | Cloudflare Workers (API/AI layer) | Cloudflare D1 (database) | Cloudflare R2 (media storage) | Cloudflare KV (caching) | Cloudflare Vectorize (future AI search)

**Content Priority**: Content > Data > SEO > Tools > Community

---

## Architecture

```
Users → Cloudflare CDN → Cloudflare Pages (Next.js)
                              ↓
                      Cloudflare Workers API
                              ↓
              D1 (DB) | R2 (storage) | KV (cache)
```

---

## Database Schema (Cloudflare D1)

Core tables require structured data as AI generation depends on it:
- `pokemon`: id, name, type, rarity, habitat, favorite_food, spawn_time, weather, specialty, skills, drops, description
- `habitats`: id, name, unlock_condition, spawn_list, recommended_build, weather, difficulty, resource_bonus
- `recipes`: id, name, ingredients, buff, effect_duration, rarity, best_use
- `guides`: id, title, slug, category, seo_keyword, related_pokemon, related_items, related_habitats
- `news`, `items`, `events`, `builds`, `users`

---

## Site Structure

```
/                  - Portal homepage (Hero, Latest News, Trending, Events, Tier List)
/news              - News articles (fast-moving, short SEO lifecycle)
/guides            - Guides (SEO core, one question per page)
/wiki/pokemon/:id  - Pokemon database pages
/wiki/habitat/:id  - Habitat database pages
/wiki/recipe/:id   - Recipe database pages
/wiki/item/:id     - Item database pages
/features          - IGN-style deep features
/tools             - Habitat Planner, Recipe Calculator, Spawn Tracker, Team Builder
/builds            - User-submitted builds
/tier-list         - Meta tier rankings
/community         - Community hub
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

### Read the SEO playbook before writing content

`docs/SEO_PLAYBOOK.md` is the working manual: the diagnosis behind the current
index state, the six-step method for taking a page from question to publish,
the field-by-field reference for `src/data/guides.json`, the gate reference
with the fix for each failure, and the order to work through the backlog in.
`docs/CONTENT_VERIFICATION_WORKFLOW.md` holds the evidence rules that every
release must satisfy. `docs/CODEX_TASKS.md` holds ready-to-run task packets:
pick the next work, release one guide, release one database page, build a
cluster, triage a gate failure, audit only, retire URLs, publish news, deploy.

Non-negotiables:

1. One question per page, one long-tail `seo_keyword` per page. A keyword
   shared by 5+ guides is a CRITICAL finding.
2. Evidence first. Fetch and read every source, publish what it does not say
   in `editorial_limits`, and never cite a URL that was not read.
3. The reader-facing label follows `verification_status`. A community-sourced
   guide is never presented as an official baseline.
4. An indexable guide links the verified Pokédex (`related_pokedex`), never a
   quarantined `pkm###` record, and every sitemap page needs an inbound link.
5. Release through the gates, not around them:

```bash
node scripts/check-guide-editorial.js --slug=<slug>
node scripts/check-guide-provenance.js
npm run validate:evidence
npm run build        # runs check:prebuild and check:postbuild
```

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
