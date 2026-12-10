const fs = require('fs')
const path = require('path')

/**
 * Rewrites the two Expansion Pass and Dive update articles against the
 * official pages as they read on 2026-12-10, adds the Part 2 article, and
 * fixes the duplicated news ids.
 *
 * The earlier versions of these articles were written in July 2026, before the
 * Dive update and Bubbly Basin shipped, and described the development team's
 * intent rather than what the official pages state. The replacements below
 * keep only claims the linked official pages support.
 */

const root = path.join(__dirname, '..')
const newsPath = path.join(root, 'src/data/news.json')

const REVIEWED_AT = '2026-12-10'
const PART2_PUBLISHED_AT = Math.floor(Date.parse('2026-12-09T00:00:00Z') / 1000)

const diveUpdate = {
  title: 'Pokopia Dive Update: How to Unlock the Dive Move and What It Opens Up',
  seo_title: 'Pokopia Dive Update',
  seo_description:
    'The free Pokemon Pokopia Dive update is available now. Learning Dive needs the Bleak Beach request, the ability to jump, and Surf, and it lets Ditto move underwater.',
  excerpt:
    'The free Pokemon Pokopia Dive update is available now. Learning Dive requires the Bleak Beach request, the ability to jump, and the Surf move.',
  content: [
    "The official Pokemon Pokopia update page now reads \"Free Software Update Available Now\" and states that the underwater update is available to everyone who plays Pokemon Pokopia. That means Dive is not part of the paid Expansion Pass, and it does not need a purchase or a pre-order to reach.",
    "The update page states the effect plainly: \"By learning Dive, Ditto can move around freely underwater!\" Dive is a move that Ditto learns, and the pages about it treat it as a single unlock with three conditions: completing the request \"Raise the environment level!\" in Bleak Beach, having the ability to jump, and knowing the move Surf.",
    "Those three conditions are the whole checklist. The Bleak Beach request is the narrative gate, the jump ability is a movement requirement, and Surf is the move you already need for water. Because the update page does not describe underwater spawn tables, item lists, or specific routes, this article does not add them. When the official pages describe what sits underwater, that material belongs in a separate guide with its own source check.",
    "The underwater town is a separate purchase. The Expansion Pass DLC page lists Bubbly Basin as the paid part that develops an underwater town, and it lists the same Bleak Beach request plus the Dive move as its access conditions. In other words, the free update supplies the move, and the paid pass supplies the town. Players who want the town still need the Expansion Pass; players who only want Dive do not.",
    "For anyone who looked at this update before it shipped and set it aside, the practical order is short: apply the free update, clear the Bleak Beach request, make sure Ditto can jump and knows Surf, and then decide whether the paid Expansion Pass is worth it for your playstyle. Regional eShop pages may add their own pricing and eligibility details, so check the store page for your region before buying.",
  ].join('\n\n'),
  confirmed_facts: [
    'The official Pokemon Pokopia update page lists a free software update that is available now to everyone who plays Pokemon Pokopia.',
    'By learning Dive, Ditto can move around freely underwater.',
    'Learning Dive requires completing the request "Raise the environment level!" in Bleak Beach.',
    'Learning Dive also requires the ability to jump and knowing the move Surf.',
  ],
  reader_takeaways: [
    'Dive is free and live now, so there is no reason to wait for a launch window before applying it.',
    'The Bleak Beach request, the jump ability, and Surf are the three conditions the official page lists.',
    'The underwater town in the Expansion Pass is a separate paid purchase from the Dive update.',
  ],
  claim_limits: [
    'Do not describe Dive as part of the paid Expansion Pass; the update page lists it separately from the Expansion Pass DLC.',
    'Do not add underwater spawn tables, item lists, or route details that the update page does not state.',
    'Do not present the underwater town from the paid Expansion Pass as free content.',
  ],
  recheck_triggers: [
    'The official update page changes the availability wording or the Dive unlock conditions.',
    'A future official page lists underwater locations, spawns, or items.',
    'The Expansion Pass page changes what the Dive update unlocks on its own.',
  ],
  related_guides: 'dive-unlock-requirements-guide,how-to-build-first-house',
}

const expansionPass = {
  title: 'Pokopia Expansion Pass Bubbly Basin: What Part 1 Ships and What Comes Next',
  seo_title: 'Pokopia Expansion Pass Bubbly Basin',
  seo_description:
    'Pokemon Pokopia Expansion Pass Part 1, Bubbly Basin, is available now and needs the free Dive update plus the Bleak Beach request. Part 2 shipped December 9, 2026 and Part 3 is listed for 2027.',
  excerpt:
    'Expansion Pass Part 1, Bubbly Basin, is available now and needs the free Dive update plus the Bleak Beach request. Part 2, Dazzling Decorations, arrived December 9, 2026, and Part 3 is listed for 2027.',
  content: [
    "The official Pokemon Pokopia Expansion Pass page states that the paid expansion is available on the Nintendo eShop, and it now lists every part by name. Part 1, Bubbly Basin, is available; Part 2, Dazzling Decorations, is available from December 9, 2026; and Part 3 is listed as coming in 2027 with a new town to explore and rebuild.",
    "Part 1 is the underwater town. The page describes it as content where players develop the underwater town of Bubbly Basin, and it lists the access conditions: complete the request \"Raise the environment level!\" in Bleak Beach and learn the Dive move from the free update. Both conditions have to be met before the town is available, which is why the free Dive update is the practical first step for any player who plans to buy the pass.",
    "The pass also carries purchase bonuses. The official page lists a recipe for dynamic Ditto print blocks and wallpaper, plus a code for 30 rare Pokemon ingots. The page states a purchase deadline of August 31, 2027 and code validity through September 30, 2027. Those are the dates the page prints, and they are the dates to plan around if the ingot code matters to you.",
    "Part 2 is the decoration and friend update. The official page describes it as adding Pokemon accessories, new friends, new furniture, and additional Pokemon, and it is explicit about the limit: \"No new town will be introduced in Part 2.\" Part 2 also requires the ver. 3.0.0 free software update before the paid content can be played, along with the \"Raise the environment level!\" and \"Rebuild the Pokemon Center!\" requests in Withered Wasteland and Drifloon's \"Find a doll!\" request.",
    "Part 3 is announced but not detailed. The official page says Part 3 is coming in 2027 and that it brings a new town to explore and rebuild, and it gives no name, date, or content list. This article does not guess at those details; the expansion page is the source to recheck when Nintendo publishes more.",
    "For readers deciding what to buy, the honest summary is that Part 1 and Part 2 are both available now, Part 2 is the cheaper-feeling content set because it adds items and friends rather than a town, and Part 3 is the next town-sized release. Regional eShop listings can add pricing and bundle terms that the expansion page does not state, so read your region's store page before purchase.",
  ].join('\n\n'),
  confirmed_facts: [
    'Pokemon Pokopia Expansion Pass is paid DLC available on the Nintendo eShop.',
    'Part 1, Bubbly Basin, is listed as available, and players develop the underwater town of Bubbly Basin.',
    'Starting Bubbly Basin requires the "Raise the environment level!" request in Bleak Beach and the Dive move from the free update.',
    'The Expansion Pass includes a recipe for dynamic Ditto print blocks and wallpaper.',
    'Purchase bonuses include a code for 30 rare Pokemon ingots, with a purchase deadline of August 31, 2027 and code validity through September 30, 2027.',
    'Part 2, Dazzling Decorations, is available from December 9, 2026 and requires the ver. 3.0.0 free software update.',
    'The official page lists Part 3 for 2027 with a new town to explore and rebuild.',
  ],
  reader_takeaways: [
    'The free Dive update is the first gate for Bubbly Basin, so update before buying.',
    'Bubbly Basin and Dazzling Decorations have separate unlock conditions, so clearing one does not open the other.',
    'Bonus code deadlines are printed on the official page: purchase by August 31, 2027, redeem by September 30, 2027.',
  ],
  claim_limits: [
    'Do not describe paid Expansion Pass content as part of the free Dive update or the base game.',
    'Do not generalize purchase bonuses, code deadlines, or rare ingot availability across all regions without regional support.',
    'Do not add item, Pokemon, or town details beyond the official expansion page wording.',
  ],
  recheck_triggers: [
    'The official Expansion Pass page changes release timing, bonus terms, eligibility, or regional availability.',
    'Nintendo eShop pages add pricing, bundle, or purchase-condition details.',
    'Part 3 receives a name or a release date.',
  ],
  related_guides: 'bubbly-basin-expansion-access-guide,expansion-pass-bonus-claim-guide,dive-unlock-requirements-guide',
}

const partTwoArticle = {
  id: 'news019',
  title: 'Pokopia Expansion Pass Part 2: Dazzling Decorations Arrives December 9, 2026',
  seo_title: 'Pokopia Expansion Pass Part 2: Dazzling Decorations',
  seo_description:
    'Pokemon Pokopia Expansion Pass Part 2, Dazzling Decorations, is available from December 9, 2026 and needs the ver. 3.0.0 free software update. Here is what the official page confirms.',
  slug: 'pokopia-expansion-pass-part-2-dazzling-decorations',
  category: 'official',
  excerpt:
    'The official Pokemon Pokopia Expansion Pass page lists Part 2, Dazzling Decorations, as available from December 9, 2026, requiring the ver. 3.0.0 free software update and three unlock conditions.',
  content: [
    "The official Pokemon Pokopia Expansion Pass page carries the heading \"Pokemon Pokopia Expansion Pass - Part 2: Dazzling Decorations Available December 9, 2026\", and it states that the ver. 3.0.0 free software update must be applied before the paid content can be played. The version requirement is the first thing to check, because it is free and it gates everything else in Part 2.",
    "What Part 2 adds is listed on the same page: Pokemon accessories, new friends, new furniture, and additional Pokemon. The page is equally clear about what it does not add: \"No new town will be introduced in Part 2.\" That is the sharpest difference from Part 1, Bubbly Basin, which is the town-building part of the pass.",
    "Access is gated by three conditions in total. Beyond the ver. 3.0.0 update, the page lists completing the \"Raise the environment level!\" and \"Rebuild the Pokemon Center!\" requests in Withered Wasteland, and clearing Drifloon's \"Find a doll!\" request. These are separate from the Part 1 conditions, so a player who has already started Bubbly Basin still has work to do for Part 2.",
    "Part 1 remains available. The official page lists Bubbly Basin as available and states its access conditions as the \"Raise the environment level!\" request in Bleak Beach and learning the Dive move from the free update. The same page lists the Expansion Pass purchase bonuses: a recipe for dynamic Ditto print blocks, wallpaper, and a code for 30 rare Pokemon ingots, with a purchase deadline of August 31, 2027 and code validity through September 30, 2027.",
    "Part 3 is the announced next step. The official page states that Part 3 is coming in 2027 and that it comes with a new town to explore and rebuild. It gives no part name, no release date, and no content list, so the details of Part 3 are not known yet and this article does not speculate about them.",
    "The practical order for a player who wants everything is short. Apply the free ver. 3.0.0 update, then clear the Withered Wasteland requests and Drifloon's request for Part 2, and the Bleak Beach request for Part 1. After that, the only remaining decisions are which part to buy and when. Regional Nintendo eShop pages can add pricing and eligibility details that the expansion page does not list, so read your region's store page before purchasing.",
  ].join('\n\n'),
  source_label: 'Official Pokemon Pokopia Expansion Pass Page',
  source_url: 'https://pokopia.pokemon.com/en-us/expansion/',
  source_type: 'Official',
  verified_status: 'Official DLC page',
  published_at: PART2_PUBLISHED_AT,
  updated_at: REVIEWED_AT,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia Expansion Pass Part 2 Dazzling Decorations source roundup',
  related_pokemon: '',
  related_habitats: '',
  related_guides: 'bubbly-basin-expansion-access-guide,expansion-pass-bonus-claim-guide,dive-unlock-requirements-guide',
  source_review_notes: [
    'Primary source: Official Pokemon Pokopia Expansion Pass Page, read on December 10, 2026.',
    'Part status, version requirement, and request conditions are quoted from that page.',
    'This article summarizes the linked source and links readers to the official page for exact wording.',
  ],
  claim_limits: [
    'Do not describe Part 2 as adding a town; the official page states that no new town is introduced in Part 2.',
    'Do not treat the ver. 3.0.0 free software update as part of the paid Expansion Pass.',
    'Do not add item names, prices, or regional bonus eligibility beyond the official expansion page wording.',
  ],
  recheck_triggers: [
    'The official Expansion Pass page changes Part 2 content, the version requirement, or the unlock conditions.',
    'Nintendo eShop pages add pricing, bundle, or purchase-condition details for Part 2.',
    'Part 3 receives a name or a release date.',
  ],
  confirmed_facts: [
    'Pokemon Pokopia Expansion Pass Part 2, Dazzling Decorations, is available from December 9, 2026.',
    'The ver. 3.0.0 free software update must be applied before playing Part 2.',
    'Part 2 adds Pokemon accessories, new friends, new furniture, and additional Pokemon.',
    "The official page states that no new town is introduced in Part 2.",
    "Part 2 access also requires the \"Raise the environment level!\" and \"Rebuild the Pokemon Center!\" requests in Withered Wasteland and Drifloon's \"Find a doll!\" request.",
    'Part 1, Bubbly Basin, is listed as available and requires the "Raise the environment level!" request in Bleak Beach and the Dive move from the free update.',
    'The official page lists Part 3 for 2027 with a new town to explore and rebuild.',
  ],
  reader_takeaways: [
    'Apply the free ver. 3.0.0 update before checking Part 2 content; it is the first gate and it costs nothing.',
    'Bubbly Basin and Dazzling Decorations have different unlock conditions, so clearing one does not open the other.',
    'Bonus code deadlines are printed on the official page: purchase by August 31, 2027, redeem by September 30, 2027.',
  ],
  data_status_note:
    'This is a reviewed official-source summary of Expansion Pass Part 2. Content lists, the version requirement, and request conditions must be rechecked against the official Expansion Pass page before purchase.',
}

function main() {
  const news = JSON.parse(fs.readFileSync(newsPath, 'utf8').replace(/^﻿/, ''))
  const bySlug = new Map(news.map((item) => [item.slug, item]))

  const dive = bySlug.get('pokopia-dive-update-how-to-unlock-dive')
  const expansion = bySlug.get('pokopia-expansion-pass-bubbly-basin-bonuses')

  Object.assign(dive, diveUpdate, { updated_at: REVIEWED_AT })
  Object.assign(expansion, expansionPass, { updated_at: REVIEWED_AT })

  // The archived event announcements reused the ids of newer articles, which
  // broke the search index keys and the "more news" list.
  const idFixes = {
    'pokemon-pokopia-sableye-gem-hunt-archived': 'news017',
    'pokemon-pokopia-more-spores-for-hoppip-archived': 'news018',
  }
  for (const [slug, id] of Object.entries(idFixes)) {
    const item = bySlug.get(slug)
    if (item) item.id = id
  }

  const existing = news.filter((item) => item.slug !== partTwoArticle.slug)
  existing.unshift(partTwoArticle)
  existing.sort((a, b) => (b.published_at || 0) - (a.published_at || 0))

  const seen = new Set()
  for (const item of existing) {
    if (seen.has(item.id)) throw new Error(`Duplicate news id after migration: ${item.id}`)
    seen.add(item.id)
  }

  fs.writeFileSync(newsPath, `${JSON.stringify(existing, null, 2)}\n`)
  console.log(`News migration complete: ${existing.length} articles, ${existing[0].slug} leads.`)
}

main()
