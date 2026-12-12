#!/usr/bin/env node
/**
 * Retirement packet: the "Editorial planning guide" backlog.
 *
 * Every one of the 47 records with data_status "Editorial planning guide" was
 * written against entities that do not exist in Pokémon Pokopia:
 *
 *   - 13 catch guides for Pokémon that are not in the game (Voltscale,
 *     Shadowclaw, Primordion, Flamexor, Lunaflare, Leafon, Shados, Crystion,
 *     Bronzorm, Stealthfin, Frostbite, Snorizard, Mysticat).
 *   - 17 habitat and unlock guides for locations that are not in the game
 *     (Volcanic Cave, Shadow Marsh, Thunder Arena, Frost Peak, Sky Isles,
 *     Muddy River, Gemstone Canyon, Crystal Cave, Fairy Glen, Nightmare
 *     Forest, Dragon's Den, Training Grounds, ...).
 *   - 15 team-build and route guides that name the same invented Pokémon and
 *     habitats, and that describe mechanics the game does not have (levels,
 *     combat roles, teams, battles).
 *   - 2 guides that answered a question an indexable guide already answers
 *     (legendary locations, the complete recipe list).
 *
 * The names were checked against the 300-record source-checked Pokédex in
 * src/data/pokedex-verified.json (228 habitat names), against the community
 * legendary roster (Kyogre #289 through Mew #300, plus Cresselia, Phione and
 * Manaphy) and against the community all-Pokémon reference. None of the
 * invented names appears in any of them. The pages also invented a "Crystal"
 * type, combat role classes (Tank, Attacker, Assassin, Support, Defender),
 * spawn windows tied to weather, unlock levels, and items such as Lightning
 * Bug, Void Fruit and Soul Dust.
 *
 * The records are removed from src/data/guides.json. The URLs that have a
 * genuine live equivalent are redirected with a 301; the URLs whose subject
 * does not exist and has no equivalent are retired with a 410, which
 * functions/[[path]].js answers because Cloudflare Pages _redirects ignores
 * 410 responses. Every decision is recorded in reports/url-redirect-map.json.
 *
 * Usage: node scripts/retire-fabricated-planning-guides.js
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

// Evidence used in the rationales. It is stated once so every record in the
// map carries the same, checkable description of the verification.
const POKEMON_EVIDENCE =
  'the 300-record source-checked Pokédex in src/data/pokedex-verified.json, the community legendary roster ' +
  '(Kyogre #289, Raikou #290, Entei #291, Suicune #292, Volcanion #293, Articuno #294, Zapdos #295, ' +
  'Moltres #296, Lugia #297, Ho-Oh #298, Mewtwo #299, Mew #300, plus Cresselia, Phione and Manaphy) or the ' +
  'community all-Pokémon reference'
const HABITAT_EVIDENCE =
  'the 228 habitat names in the source-checked Pokédex or the community all-Pokémon reference, which list ' +
  'furniture and nature habitats (Tall Grass variants, hot-spring and fishing spots) and the real areas ' +
  'Palette Town, Withered Wasteland, Rocky Ridges, Bleak Beach and Sparkling Skylands'
const MECHANIC_EVIDENCE =
  'Pokémon Pokopia has no experience levels, no combat and no team roles; progression is Comfy Level, and ' +
  'Pokémon befriend you and move into your town'

const POKEMON_GONE = (names) =>
  `The subject of this page does not exist in Pokémon Pokopia. ${names.join(', ')} appear nowhere in ` +
  `${POKEMON_EVIDENCE}. The retired copy also stated a spawn window, a weather gate, a route branch, a ` +
  'combat role class and item drops that no source supports, so the page cannot be corrected and must not ' +
  'be published. No live page covers the same ground, so the URL is retired with a 410.'

const HABITAT_GONE = (names) =>
  `The location this page is about does not exist in Pokémon Pokopia. ${names.join(', ')} appear nowhere in ` +
  `${HABITAT_EVIDENCE}. The retired copy stated unlock levels, weather windows and Pokémon spawns that no ` +
  'source supports, so the page cannot be corrected and must not be published. No live page covers the same ' +
  'ground, so the URL is retired with a 410.'

// decision: 'gone' (410) or 'redirect' (301)
const RETIRED = [
  // --- 13 catch guides for Pokémon that are not in the game -------------
  {
    slug: 'voltscale-catch-guide',
    decision: 'gone',
    fabricated: ['Voltscale', 'Mechabit', 'Zaprat'],
    habitatNames: ['Windmill Plains'],
    kind: 'pokemon',
  },
  {
    slug: 'shadowclaw-catch-guide',
    decision: 'gone',
    fabricated: ['Shadowclaw', 'Shados'],
    habitatNames: ['Shadow Marsh'],
    kind: 'pokemon',
  },
  {
    slug: 'primordion-catch-guide',
    decision: 'gone',
    fabricated: ['Primordion', 'Stealthfin', 'Mudkipz'],
    habitatNames: ['Muddy River'],
    kind: 'pokemon',
  },
  {
    slug: 'flamexor-catch-guide',
    decision: 'gone',
    fabricated: ['Flamexor', 'Pikafire'],
    habitatNames: ['Volcanic Cave'],
    kind: 'pokemon',
  },
  {
    slug: 'lunaflare-catch-guide',
    decision: 'gone',
    fabricated: ['Lunaflare', 'Shadowclaw', 'Shados'],
    habitatNames: ['Shadow Marsh'],
    kind: 'pokemon',
  },
  {
    slug: 'leafon-catch-guide',
    decision: 'gone',
    fabricated: ['Leafon', 'Bulbin', 'Pikafire', 'Thornvine'],
    habitatNames: ['Forest Valley'],
    kind: 'pokemon',
  },
  {
    slug: 'shados-catch-guide',
    decision: 'gone',
    fabricated: ['Shados', 'Shadowclaw'],
    habitatNames: ['Shadow Marsh', 'Dark Cavern', 'Nightmare Forest'],
    kind: 'pokemon',
  },
  {
    slug: 'crystion-catch-guide',
    decision: 'gone',
    fabricated: ['Crystion'],
    habitatNames: ['Gemstone Canyon'],
    kind: 'pokemon',
  },
  {
    slug: 'bronzorm-catch-guide',
    decision: 'gone',
    fabricated: ['Bronzorm', 'Ironclaw'],
    habitatNames: ['Ancient Ruins'],
    kind: 'pokemon',
  },
  {
    slug: 'stealthfin-catch-guide',
    decision: 'gone',
    fabricated: ['Stealthfin', 'Primordion', 'Mudkipz'],
    habitatNames: ['Muddy River'],
    kind: 'pokemon',
  },
  {
    slug: 'frostbite-catch-guide',
    decision: 'gone',
    fabricated: ['Frostbite', 'Tidlet'],
    habitatNames: ['Frost Peak'],
    kind: 'pokemon',
  },
  {
    slug: 'snorizard-catch-guide',
    decision: 'gone',
    fabricated: ['Snorizard', 'Frostbite', 'Primordion', 'Tidlet'],
    habitatNames: ['Frost Peak', 'Muddy River'],
    kind: 'pokemon',
  },
  {
    slug: 'mysticat-catch-guide',
    decision: 'gone',
    fabricated: ['Mysticat'],
    habitatNames: ['Ancient Ruins', 'Fairy Glen'],
    kind: 'pokemon',
  },

  // --- 17 habitat and unlock guides for locations that are not in the game
  {
    slug: 'how-to-unlock-volcanic-cave',
    decision: 'gone',
    fabricated: ['Flamexor', 'Aquap', 'Pikafire'],
    habitatNames: ['Volcanic Cave'],
    kind: 'habitat',
  },
  {
    slug: 'shadow-marsh-guide',
    decision: 'gone',
    fabricated: ['Shadowclaw', 'Shados', 'Venomleaf'],
    habitatNames: ['Shadow Marsh'],
    kind: 'habitat',
  },
  {
    slug: 'thunder-arena-guide',
    decision: 'gone',
    fabricated: ['Voltscale', 'Pikafire', 'Stormwing'],
    habitatNames: ['Thunder Arena'],
    kind: 'habitat',
  },
  {
    slug: 'frost-peak-guide',
    decision: 'gone',
    fabricated: ['Snorizard', 'Tidlet'],
    habitatNames: ['Frost Peak'],
    kind: 'habitat',
  },
  {
    slug: 'sky-isles-guide',
    decision: 'gone',
    fabricated: ['Breezel'],
    habitatNames: ['Sky Isles'],
    kind: 'habitat',
  },
  {
    slug: 'muddy-river-guide',
    decision: 'gone',
    fabricated: ['Stealthfin', 'Mudkipz'],
    habitatNames: ['Muddy River', 'Crystal Lake', 'Sunny Beach'],
    kind: 'habitat',
  },
  {
    slug: 'gemstone-canyon-guide',
    decision: 'gone',
    fabricated: ['Crystion', 'Rockler'],
    habitatNames: ['Gemstone Canyon'],
    kind: 'habitat',
  },
  {
    slug: 'crystal-cave-guide',
    decision: 'gone',
    fabricated: ['Crystion'],
    habitatNames: ['Crystal Cave'],
    kind: 'habitat',
  },
  {
    slug: 'fairy-glen-exploration',
    decision: 'gone',
    fabricated: ['Crystion', 'Mysticat'],
    habitatNames: ['Fairy Glen'],
    kind: 'habitat',
  },
  {
    slug: 'nightmare-forest-guide',
    decision: 'gone',
    fabricated: ['Leafon', 'Frostbite'],
    habitatNames: ['Nightmare Forest'],
    kind: 'habitat',
  },
  {
    slug: 'dragons-den-guide',
    decision: 'gone',
    fabricated: ['Voltscale', 'Primordion', 'Snorizard'],
    habitatNames: ["Dragon's Den"],
    kind: 'habitat',
  },
  {
    slug: 'training-grounds-beginners',
    decision: 'gone',
    fabricated: ['Bulbin', 'Tidlet', 'Thornvine'],
    habitatNames: ['Training Grounds', 'Forest Valley', 'Crystal Lake'],
    kind: 'habitat',
  },
  {
    slug: 'how-to-unlock-frost-peak',
    decision: 'gone',
    fabricated: ['Frostbite', 'Snorizard', 'Tidlet'],
    habitatNames: ['Frost Peak', 'Forest Valley', 'Crystal Lake'],
    kind: 'habitat',
  },
  {
    slug: 'how-to-unlock-shadow-marsh',
    decision: 'gone',
    fabricated: ['Shadowclaw', 'Lunaflare', 'Shados'],
    habitatNames: ['Shadow Marsh', 'Frost Peak', 'Thunder Arena'],
    kind: 'habitat',
  },
  {
    slug: 'how-to-unlock-thunder-arena',
    decision: 'gone',
    fabricated: ['Voltscale', 'Zaprat'],
    habitatNames: ['Thunder Arena', 'Windmill Plains', 'Frost Peak'],
    kind: 'habitat',
  },
  {
    slug: 'how-to-unlock-crystal-cave',
    decision: 'gone',
    fabricated: ['Crystion'],
    habitatNames: ['Crystal Cave', 'Forest Valley', 'Crystal Lake', 'Windmill Plains'],
    kind: 'habitat',
  },
  {
    slug: 'how-to-unlock-sky-isles',
    decision: 'gone',
    fabricated: ['Breezel'],
    habitatNames: ['Sky Isles', 'Windmill Plains', 'Frost Peak'],
    kind: 'habitat',
  },

  // --- 2 guides whose subject exists nowhere and whose question has no
  // --- live equivalent either
  {
    slug: 'best-starter-pokemon',
    decision: 'gone',
    kind: 'starter',
    fabricated: ['Bulbin', 'Aquap', 'Pikafire'],
    habitatNames: ['Forest Valley', 'Volcanic Cave', 'Crystal Lake'],
    rationale:
      'This page answered a real question - which Pokémon to start with - with three Pokémon that do not ' +
      `exist in Pokémon Pokopia: Bulbin, Aquap and Pikafire appear nowhere in ${POKEMON_EVIDENCE}. It also ` +
      'compared routes through Forest Valley, Volcanic Cave and Crystal Lake, which are not in the game. ' +
      'No live page answers the starter question, so the URL is retired with a 410. A starter guide can be ' +
      'published later, but only after it is written from a fetched source.',
  },
  {
    slug: 'speed-run-leveling-route',
    decision: 'gone',
    kind: 'leveling',
    fabricated: [],
    habitatNames: ['Training Grounds', 'Forest Valley', 'Volcanic Cave'],
    rationale:
      `Pokémon Pokopia has no experience levels and no route to level through, and ${MECHANIC_EVIDENCE}. The ` +
      'retired copy built a speed-run route around Training Grounds, Forest Valley and Volcanic Cave, none of ' +
      'which are in the game. The question it claimed to answer does not exist, so the URL is retired with a ' +
      '410.',
  },

  // --- 13 guides whose subject is a list of Pokémon or a route, where a
  // --- live index answers the same question honestly
  {
    slug: 'fast-farming-rare-pokemon',
    decision: 'redirect',
    target: '/guides/shiny-hunting/',
    target_title: 'Shiny Hunting in Pokemon Pokopia: Shinies or Unique Variants?',
    kind: 'redirect',
    rationale:
      'This page described a repeatable loop for farming rare Pokémon built on Shadowclaw, Shados and ' +
      'Snorizard, none of which are in the game, and routed through Frost Peak and Shadow Marsh, which are ' +
      'not in the game either. The live shiny-hunting guide answers the same reader question honestly: it ' +
      'states that Pokémon Pokopia has no shiny system and documents the unique-variant Pokémon that do ' +
      'exist (Peakychu and Mosslax).',
  },
  {
    slug: 'best-fire-type-team',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page ranked a fire-type team from Pikafire, Charmuddy and Flamexor, none of which are in ' +
      'the game, and it described combat roles the game does not have. The live type index groups every ' +
      'source-checked Pokémon by type and specialty and says plainly that no official tier list exists, ' +
      'which is the honest answer to a "best fire type" question.',
  },
  {
    slug: 'best-grass-types',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page picked Thornvine and Leafon as grass types; neither is in the game. The live type ' +
      'index lists the grass-type Pokémon that are in the game, grouped by type and specialty, and states ' +
      'that no official ranking exists.',
  },
  {
    slug: 'dragon-type-guide',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page built a dragon team around Voltscale and Snorizard and routed it through Frost Peak, ' +
      'Thunder Arena and Dragon\'s Den, none of which exist in the game. The live type index lists the ' +
      'dragon-type Pokémon that are in the game without inventing a ranking.',
  },
  {
    slug: 'water-type-team-build',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page built a water team from Aquap, Mudkipz and Stealthfin, which are not in the game, and ' +
      'routed it through Crystal Lake and Muddy River, which are not in the game either. The live type index ' +
      'lists the water-type Pokémon that are in the game.',
  },
  {
    slug: 'ghost-type-hunting',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page hunted Shadowclaw and Shados in Shadow Marsh, which are not in the game. The live ' +
      'type index lists the ghost-type Pokémon that are in the game, with their specialties and habitats.',
  },
  {
    slug: 'electric-speed-build',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page built a speed team from Voltscale, Mechabit and Zaprat, which are not in the game, and ' +
      'routed it through Windmill Plains and Thunder Arena, which are not in the game either. The live type ' +
      'index lists the electric-type Pokémon that are in the game.',
  },
  {
    slug: 'poison-type-team',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page built a poison team from Venomleaf and Leafon, which are not in the game, and routed ' +
      'it through Nightmare Forest, which is not in the game. The live type index lists the poison-type ' +
      'Pokémon that are in the game.',
  },
  {
    slug: 'steel-type-build',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page built a steel team from Mechabit, Bronzorm and Ironclaw, none of which are in the ' +
      'game. The live type index lists the steel-type Pokémon that are in the game.',
  },
  {
    slug: 'best-defense-team-pokopia',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page built a defence team from Bulbin, Tidlet and Mechabit, which are not in the game, and ' +
      'routed it through Forest Valley, Windmill Plains and Frost Peak, which are not in the game either. ' +
      `Pokémon Pokopia has no combat, so there is no defence stat to build around; the live type index lists ` +
      'the source-checked Pokémon with their specialties, which is what a reader can act on.',
  },
  {
    slug: 'top-10-powerful-pokemon',
    decision: 'redirect',
    target: '/tier-list/',
    target_title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    kind: 'redirect',
    rationale:
      'The retired page ranked Flamexor, Shadowclaw, Voltscale and Snorizard as the strongest Pokémon. None ' +
      'of them is in the game, and the game has no power stat to rank. The live index groups the ' +
      'source-checked Pokémon by type and specialty and states that no official tier list exists, which is ' +
      'the honest answer to a "most powerful Pokémon" question.',
  },
  {
    slug: 'best-habitat-type-pokopia',
    decision: 'redirect',
    target: '/pokedex/',
    target_title: 'Pokopia Pokédex — Verified Pokémon, Habitats & Specialties',
    kind: 'redirect',
    rationale:
      'The retired page matched each type to Forest Valley, Crystal Lake, Volcanic Cave, Frost Peak and ' +
      'Shadow Marsh, none of which are in the game. The source-checked Pokédex records the habitat ' +
      'requirements for every Pokémon that is in the game, so it answers the same question from verified ' +
      'records.',
  },
  {
    slug: 'endgame-build-guide',
    decision: 'redirect',
    target: '/guides/habitats-building/',
    target_title: 'How to Build a Pokemon Habitat in Pokemon Pokopia',
    kind: 'redirect',
    rationale:
      'The retired page planned a late-game team around Voltscale, Flamexor, Shadowclaw and Primordion, none ' +
      'of which are in the game. The live habitat-building guide covers what the late game of Pokémon ' +
      'Pokopia actually is: expanding the town you have built so that more Pokémon move in.',
  },

  // --- 2 guides that an indexable guide already answers ------------------
  {
    slug: 'legendary-locations-guide',
    decision: 'redirect',
    target: '/guides/how-to-get-legendary-pokemon/',
    target_title: 'How to Befriend Legendary Pokemon in Pokemon Pokopia',
    kind: 'redirect',
    rationale:
      'This page claimed there were four legendaries - Flamexor, Voltscale, Shadowclaw and Primordion - and ' +
      'placed them in Volcanic Cave, Shadow Marsh and Thunder Arena. None of the four is in the game; the ' +
      'legendary roster is Kyogre #289 through Mew #300, plus Cresselia, Phione and Manaphy. The indexable ' +
      'legendary guide documents that roster from Nintendo\'s own update history and community guides, so it ' +
      'answers the same question with evidence.',
  },
  {
    slug: 'complete-recipe-list',
    decision: 'redirect',
    target: '/guides/how-to-craft-all-recipes/',
    target_title: 'How to Craft Every Item in Pokemon Pokopia',
    kind: 'redirect',
    rationale:
      'This page listed recipes by purpose, naming Honey Cake, Lucky Charm, Fire Boost, Steel Shell and Mega ' +
      'Restore. The indexable recipe guide already answers the question of what can be crafted and how the ' +
      'crafting system works, from Nintendo\'s tips article and the community recipe reference.',
  },
]

// Two retired news stubs pointed at unlock guides that are themselves part of
// this backlog. Both stubs announced locations that are not in the game, so
// they cannot keep a redirect either: they are retired with a 410 as well.
const NEWS_GONE = [
  {
    url: '/news/shadow-marsh-release/',
    old_title: 'New Shadow Marsh Habitat Now Available',
    old_summary:
      'Shadow Marsh is open, home of the legendary ghost Pokémon Shadowclaw, with +60% ghost drops, for Level 25+ players only. No source fields recorded.',
    rationale:
      'The stub announced Shadow Marsh, a location that does not exist in Pokémon Pokopia: it appears nowhere in ' +
      `${HABITAT_EVIDENCE}. Its Pokémon, Shadowclaw, is not in the game either, and the "+60% ghost drops" ` +
      'figure and the level gate were never sourced. The unlock guide this URL once redirected to was itself ' +
      'part of the retired planning backlog, so the stub is retired with a 410.',
  },
  {
    url: '/news/thunder-arena-opening/',
    old_title: 'Thunder Arena Grand Opening',
    old_summary:
      'Thunder Arena opens at Level 22, home to the legendary electric dragon Voltscale, with +55% electric drops and the Thunder Strike recipe. No source fields recorded.',
    rationale:
      'The stub announced Thunder Arena, a location that does not exist in Pokémon Pokopia: it appears nowhere ' +
      `in ${HABITAT_EVIDENCE}. Its Pokémon, Voltscale, is not in the game either, and the level gate and ` +
      '"+55% electric drops" figure were never sourced. The unlock guide this URL once redirected to was itself ' +
      'part of the retired planning backlog, so the stub is retired with a 410.',
  },
]

function fail(problems) {
  if (problems.length === 0) return
  console.error('Retirement aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const guidesPath = path.join(root, 'src', 'data', 'guides.json')
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const { isIndexableGuide } = require(path.join(root, 'scripts', 'lib', 'indexing.js'))

const problems = []
const seen = new Set()

for (const entry of RETIRED) {
  if (seen.has(entry.slug)) problems.push(`${entry.slug} is listed twice`)
  seen.add(entry.slug)

  const record = guides.find((item) => item.slug === entry.slug)
  if (!record) {
    // A previous run already retired it.
    continue
  }
  if (record.data_status !== 'Editorial planning guide') {
    problems.push(`${entry.slug} has data_status "${record.data_status}", expected "Editorial planning guide"`)
  }
  if (entry.decision !== 'gone' && !entry.target) {
    problems.push(`${entry.slug} is marked for redirect but has no target`)
  }
  if (entry.decision === 'redirect' && entry.target.startsWith('/guides/')) {
    const targetSlug = entry.target.replace(/^\/guides\//, '').replace(/\/$/, '')
    const target = guides.find((item) => item.slug === targetSlug)
    if (!target) {
      problems.push(`${entry.slug} points at ${entry.target}, which is not in src/data/guides.json`)
    } else if (!isIndexableGuide(target)) {
      problems.push(`${entry.slug} points at ${entry.target}, which is not indexable`)
    }
  }
  if (entry.decision === 'redirect' && !entry.target.startsWith('/guides/')) {
    const pageFile = path.join(root, 'src', 'app', entry.target.replace(/^\//, ''), 'page.tsx')
    if (!fs.existsSync(pageFile)) {
      problems.push(`${entry.slug} points at ${entry.target}, which has no page in src/app`)
    } else if (fs.readFileSync(pageFile, 'utf8').includes('noIndexMetadata')) {
      problems.push(`${entry.slug} points at ${entry.target}, which is noindex`)
    }
  }
}

const draftCount = guides.filter((item) => item.data_status === 'Editorial planning guide').length
if (draftCount !== RETIRED.length) {
  problems.push(
    `the retirement packet lists ${RETIRED.length} guides but ${draftCount} records carry the "Editorial planning guide" status`,
  )
}

fail(problems)

// --- guides.json ---------------------------------------------------------
const retiredSlugs = new Set(RETIRED.map((entry) => entry.slug))
const nextGuides = guides.filter((item) => !retiredSlugs.has(item.slug))
fs.writeFileSync(guidesPath, `${JSON.stringify(nextGuides, null, 2)}\n`)

// --- redirects -----------------------------------------------------------
const redirectsPath = path.join(root, 'public', '_redirects')
let redirects = fs.readFileSync(redirectsPath, 'utf8')
const keptLines = redirects
  .split('\n')
  .filter((line) => {
    const trimmed = line.trim()
    if (!trimmed) return true
    if (trimmed.startsWith('#')) return true
    const source = trimmed.split(/\s+/)[0]
    if (NEWS_GONE.some((entry) => entry.url === source)) return false
    return !RETIRED.some((entry) => source === `/guides/${entry.slug}/`)
  })
const redirectEntries = RETIRED.filter((entry) => entry.decision === 'redirect')
const redirectBlock = [
  '',
  '# Guides from the retired editorial-planning backlog that have a live equivalent.',
  '# Each of these pages described Pokémon, habitats or mechanics that are not in',
  '# the game, so they are sent to the indexable page that answers the same',
  '# question from verified records.',
  ...redirectEntries.map((entry) => `/guides/${entry.slug}/ ${entry.target} 301`),
]
fs.writeFileSync(
  redirectsPath,
  `${keptLines.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\n*$/, '\n')}${redirectBlock.join('\n')}\n`,
)

// --- 410 responses -------------------------------------------------------
// Cloudflare Pages ignores 410 in _redirects, so the gone URLs are answered by
// functions/[[path]].js instead.
const gonePaths = [
  ...RETIRED.filter((entry) => entry.decision === 'gone').map((entry) => `/guides/${entry.slug}`),
  ...NEWS_GONE.map((entry) => entry.url.replace(/\/$/, '')),
]

const functionPath = path.join(root, 'functions', '[[path]].js')
let functionSource = fs.readFileSync(functionPath, 'utf8')
const marker = '  // Retired planning-backlog pages and stubs (fabricated subjects, no live equivalent).'
if (!functionSource.includes(marker)) {
  const block = [
    marker,
    ...gonePaths.map((gonePath) => `  '${gonePath}',`),
    '',
  ].join('\n')
  functionSource = functionSource.replace(
    "  '/guides/bleak-beach-guide',\n])",
    `  '/guides/bleak-beach-guide',\n${block}])`,
  )
  fs.writeFileSync(functionPath, functionSource)
}

const routesPath = path.join(root, 'functions', '_routes.json')
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'))
for (const gonePath of gonePaths) {
  for (const variant of [gonePath, `${gonePath}/`]) {
    if (!routes.include.includes(variant)) routes.include.push(variant)
  }
}
fs.writeFileSync(routesPath, `${JSON.stringify(routes, null, 2)}\n`)

// --- redirect map --------------------------------------------------------
const mapPath = path.join(root, 'reports', 'url-redirect-map.json')
const redirectMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'))
for (const entry of RETIRED) {
  const url = `/guides/${entry.slug}/`
  const record = guides.find((item) => item.slug === entry.slug)
  const rationale =
    entry.rationale ||
    (entry.kind === 'pokemon'
      ? POKEMON_GONE(entry.fabricated)
      : HABITAT_GONE(entry.habitatNames))
  const mapRecord = {
    url,
    kind: 'guide',
    old_title: record ? record.title : null,
    old_summary: record ? String(record.answer || '').slice(0, 220) : null,
    found_in_history: true,
    old_data_status: 'Editorial planning guide',
    recommendation: entry.decision === 'redirect' ? 'redirect' : 'gone',
    target: entry.decision === 'redirect' ? entry.target : null,
    target_title: entry.decision === 'redirect' ? entry.target_title || null : null,
    confidence: 'high',
    rationale,
  }
  const existingIndex = redirectMap.urls.findIndex(
    (item) => item.url === url || item.url.replace(/^\/+/, '/') === url,
  )
  if (existingIndex >= 0) redirectMap.urls[existingIndex] = mapRecord
  else redirectMap.urls.push(mapRecord)
}

for (const entry of NEWS_GONE) {
  const newsRecord = {
    url: entry.url,
    kind: 'news',
    old_title: entry.old_title,
    old_summary: entry.old_summary,
    found_in_history: true,
    old_data_status: 'absent',
    recommendation: 'gone',
    target: null,
    target_title: null,
    confidence: 'high',
    rationale: entry.rationale,
  }
  const existingIndex = redirectMap.urls.findIndex((item) => item.url === entry.url)
  if (existingIndex >= 0) redirectMap.urls[existingIndex] = newsRecord
  else redirectMap.urls.push(newsRecord)
}

// One URL, one record.
const seenUrls = new Set()
redirectMap.urls = redirectMap.urls.filter((item) => {
  const key = String(item.url || '').replace(/^\/+/, '/')
  if (seenUrls.has(key)) return false
  seenUrls.add(key)
  return true
})

fs.writeFileSync(mapPath, `${JSON.stringify(redirectMap, null, 2)}\n`)

for (const entry of RETIRED) {
  console.log(
    entry.decision === 'redirect'
      ? `Retired ${entry.slug} -> ${entry.target}.`
      : `Retired ${entry.slug} -> 410.`,
  )
}

for (const entry of NEWS_GONE) {
  console.log(`Retired ${entry.url} -> 410.`)
}
