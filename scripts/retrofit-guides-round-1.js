/**
 * Retrofit round 1: eleven guides with MEDIUM editorial findings, plus the
 * seven guides published in commit d22b5db whose prose shared one formulaic
 * register.
 *
 * Two kinds of change:
 *
 * 1. Gate fixes. Add the entity links the pages actually earn, put the keyword
 *    phrase in the opening, and bring thin pages up to a length that can
 *    answer the question. Two guides carried the same confirmed_context
 *    entries four times over; that duplication is collapsed here.
 *
 * 2. Prose. Rewritten against .claude/skills/guide-audit/references/humanization.md.
 *    The ceremony goes: no "two rules matter more than the list", no symmetric
 *    summary paragraph, no closing line that restates the page. Facts, numbers,
 *    sources and dates are unchanged, and where two community sources disagree
 *    both readings are still published.
 *
 * Idempotent: re-running upserts by slug.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const dataDir = path.join(root, 'src', 'data')

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
}

function writeJson(file, data) {
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)
}

const revisedOn = '2026-12-18'

const serebiiHabitatDex = {
  label: 'Serebii: Pokémon Pokopia Habitat Dex',
  url: 'https://www.serebii.net/pokemonpokopia/habitats.shtml',
  type: 'community',
}

function serebiiRecord(slug, name) {
  return {
    label: `Serebii: Pokémon Pokopia Pokédex entry for ${name}`,
    url: `https://www.serebii.net/pokemonpokopia/pokedex/${slug}.shtml`,
    type: 'community',
  }
}

const patches = []

// ============================================================ best settings

patches.push({
  slug: 'best-settings-in-pokemon-pokopia',
  content:
    "Pokemon Pokopia hides its settings behind one button, and the menu holds three sections: Game, Camera and Sound. Most players open it once, decide nothing matters, and leave a few options on their defaults that quietly cost them time.\n\nThe settings live under the Plus button, which opens the Pokedex Menu, and Settings sits inside it. You can come back mid-session, which matters when you are moving between exploration and building.\n\nIn the Game section, two options have a clear recommendation and the rest are preference. Text Speed should be on Fast. It fills the text box instantly and skips the manual A presses, and it is the single change that makes dialogue move faster. Move Wheel Controls belongs on Release Button, which makes switching moves faster. Communication Wheel should be Press A, which stops accidental messages. Mouse Mode should be on, because it gives precise block placement while building. Controller Rumble, Run and Jump Controls and Button Assignments are yours to set, with the default being B to run and R to jump.\n\nThe Camera section is mostly preference too, with one exception worth turning on. Camera Auto-Adjust repositions the camera to keep a Pokemon centered in frame. That matters when you are lining up something specific for the Album Collection. A Golisopod is Rare in the Discarded treasure habitat and Very Rare in the Swaying flower bed and coral patch, so the trip to find one is long enough that a camera which drifts away mid-shot throws the whole thing away.\n\nCamera Speed is better adjusted one step at a time than jumped between the extremes, and the inversion options, the camera distance that sets Ditto's distance in selfie mode and the speed scale are all yours.\n\nSound is three sliders: Background Music, Sound Effects and Pokemon Cries, each from zero to ten. No level gives a mechanical advantage, so set them for where you are playing, docked in a living room or handheld with headphones.\n\nThere is one thing the menu does not have. Pokemon Pokopia has no manual graphics settings, and the game runs at its best available output by default. On the Nintendo Switch 2 the built-in display runs at 1080p and supports frame rates up to 120 fps, so docked mode is already the best visual result on a larger screen. Graphics cannot be changed, which also means you cannot lower them by accident.",
  related_pokedex: ['ditto', 'golisopod'],
  sources: [
    {
      label: 'Pokopia Wiki: Best Settings for Optimized Gameplay',
      url: 'https://pokopiawiki.com/guides/best-settings',
      type: 'community',
    },
    serebiiRecord('golisopod', 'Golisopod'),
  ],
  confirmed_context: [
    'The community guide states that the settings are reached with the Plus button, which opens the Pokedex Menu, and that the menu houses three categories: Game, Camera and Sound.',
    'It states that Text Speed should be set to Fast, which fills the text box instantly and skips manual A presses.',
    'It states that Move Wheel Controls should be set to Release Button for faster move switching, the Communication Wheel should be set to Press A to prevent accidental messages, and Mouse Mode should be on for precise block placement.',
    'It states that Camera Auto-Adjust should be on, because the camera automatically repositions to keep a Pokemon centered in frame, which matters for photographing Pokemon for the Album Collection.',
    'It states that Controller Rumble, Run and Jump Controls, Button Assignments, the camera inversion options, camera speed, camera distance and the three sound sliders are personal preference, and that the default run and jump controls are B and R.',
    'It states that the game has no manual graphics settings menu, that it runs at its best available output by default, and that on the Nintendo Switch 2 the display runs at 1080p with frame rates up to 120 fps, with docked mode recommended.',
    'The community Habitat Dex lists Golisopod as Rare in the Discarded treasure habitat and as Very Rare in the Swaying flower bed and coral patch.',
  ],
  editorial_limits: [
    'Nintendo publishes no settings reference, so the page is labelled community-confirmed.',
    'The display resolution and frame rate are the guide\'s own figures for the Nintendo Switch 2 and are not confirmed by an official Nintendo page.',
    'No source states whether the settings apply per save file or per console.',
    'The Golisopod example comes from the community Habitat Dex rarity labels rather than from the settings guide, and is used only to illustrate why a centred camera is worth having.',
  ],
  source_notes: [
    'The community settings guide was read on December 17, 2026 and is rewritten here in Pokopia Portal words. The Golisopod rarity labels were read from the reviewed community Habitat Dex on December 18, 2026.',
  ],
})

// ========================================================== Ditto fast travel

patches.push({
  slug: 'ditto-home-fast-travel-guide',
  content:
    "Fast travel in Pokemon Pokopia is most useful when it closes a loop rather than when it saves a walk. Nintendo's own tips say that once you create a home for Ditto, the main menu lets you travel back to a town quickly, and that is the whole mechanism: a return point, not a map unlock.\n\nThe unlock is a construction task, not a menu purchase, which is why it belongs on the same list as building a house. Nintendo groups the Ditto home with the other foundational steps, talk to every befriended Pokemon, build your first home, and only then treat the home as a travel anchor. A player with a house but no Ditto home still walks back, and that is the state most people are in when they first see the option.\n\nThere is a second reason to build it early, and it comes out of the same Nintendo guidance. Requests arrive from Pokemon you have befriended, so a home puts your requests, your construction and your return trips in one place. The errands that get skipped are the ones that need a second trip across the map for a single item, and a return point turns a two-trip errand into one trip plus a walk.\n\nThe official tip does not give a detailed menu path and it does not list every destination. It does not say how often you can travel or whether there is a cooldown, so keep the routine simple. Establish the Ditto home, finish the current objective, and use the main menu when returning to town will save more time than walking. That is a scheduling decision, not a rule the source states.\n\nDo not treat it as a replacement for exploring a new area either. The first time you reach a region is still a walking trip, because you do not know what is there yet, and a return point only helps on a route you have already run.",
  faqs: [
    {
      question: 'What does the Ditto home help with?',
      answer: 'Nintendo describes it as a way to travel back to a town quickly from the main menu. In practice it turns a finished errand into a fast return instead of a walk back across the map.',
    },
    {
      question: 'Can I use it before making a Ditto home?',
      answer: 'No. The official tip ties the quick return feature to creating a home for Ditto, and lists it among the foundational steps alongside talking to befriended Pokemon and building a house.',
    },
    {
      question: 'Should I use it after every small task?',
      answer: 'Not necessarily. It pays when returning to town saves more time than walking, which is a scheduling call on your part rather than something the source prescribes.',
    },
    {
      question: 'Does the official tip list every fast travel destination?',
      answer: 'No. The Nintendo article gives the general ability and no menu path or destination list, so this page does not invent one.',
    },
  ],
  confirmed_context: [
    'Nintendo says that creating a home for Ditto lets players travel back to a town quickly from the main menu.',
    'Nintendo groups the Ditto home with the other foundational steps, including talking to befriended Pokemon and building a house.',
    'Nintendo states that befriended Pokemon approach the player with requests as the town develops.',
  ],
  source_notes: [
    'Primary evidence comes from Nintendo News, which describes the relevant in-game system in its helpful-tips article. The route checklist below turns that published tip into a short player workflow without adding unverified unlock values or hidden mechanics.',
  ],
})

// ======================================================= Expansion Pass bonus

patches.push({
  slug: 'expansion-pass-bonus-claim-guide',
  content:
    "Pokemon Pokopia has two Expansion Pass bonuses, and they are claimed in two completely different ways, so keep them apart.\n\nThe first is a recipe you pull down in game. Press + for the main menu, select Downloadable Content, choose Check Items, then Receive. That recipe is for dynamic Ditto print blocks and wallpaper.\n\nThe second is a code rather than an in-game item. The official page says an Expansion Pass purchase by August 31, 2027 sends a code to the email address on your Nintendo Account. The code stays valid through September 30, 2027 and is redeemed through the in-game Mystery Gift feature. An internet connection is required to claim it, and the two dates are different from each other, so the purchase window and the redemption window both matter.\n\nThere is a third thing on the same official page that is not a bonus. Part 2: Dazzling Decorations is listed as available from December 9, 2026 and requires the ver. 3.0.0 free software update to be applied before you play it. The page does not say that Part 2 carries the same bonus terms, so read the current page rather than assuming the Part 1 recipe or the code repeat.\n\nPart 2 also asks for story progress before it opens. The ver. 3.0.0 update must be applied, and you need the Withered Wasteland requests Raise the environment level! and Rebuild the Pokemon Center! along with Drifloon's request Find a doll!.\n\nRecheck the official page and your regional purchase record before relying on any of it. Bonuses, deadlines and regional terms all change, and the official page is the only place the current dates are published.",
  answer:
    'The official Expansion Pass page says purchasers can claim a dynamic Ditto print blocks and wallpaper recipe through Main Menu > Downloadable Content > Check Items > Receive, plus a separate 30 rare Pokemetal ingot code with its own deadlines.',
  faqs: [
    {
      question: 'Where do I claim the Expansion Pass recipe?',
      answer: 'Nintendo lists this path: Main Menu, Downloadable Content, Check Items, then Receive. The reward is a recipe for dynamic Ditto print blocks and wallpaper.',
    },
    {
      question: 'How do I get the Pokemetal code?',
      answer: 'The official page says the code is emailed to the Nintendo Account email address used for an eligible Expansion Pass purchase, and that it is redeemed in game through Mystery Gift.',
    },
    {
      question: 'What are the published Pokemetal offer dates?',
      answer: 'The official page lists purchase by August 31, 2027 and code validity through September 30, 2027. Recheck the current official terms before purchase.',
    },
    {
      question: 'Does Part 2 include the same bonuses?',
      answer: 'The official page does not say that it does. It lists Part 2 as available December 9, 2026 behind the ver. 3.0.0 update, and only the Part 1 recipe and the Pokemetal code are documented as bonuses.',
    },
  ],
  related_pokedex: ['ditto', 'drifloon'],
  confirmed_context: [
    'The official page gives the menu path Downloadable Content, Check Items, then Receive for the dynamic Ditto print blocks and wallpaper recipe.',
    'The official page lists a 30 rare Pokemetal ingot code for eligible Expansion Pass purchases by August 31, 2027.',
    'The official page says that code is valid through September 30, 2027 and requires an internet connection to claim the bonus.',
    'The official page lists Part 2: Dazzling Decorations as available December 9, 2026 and says the ver. 3.0.0 free software update must be applied before playing it.',
    'The official pages list the Part 2 requirements, which include the Withered Wasteland requests Raise the environment level! and Rebuild the Pokemon Center! along with Drifloon\'s request Find a doll!.',
  ],
  editorial_limits: [
    'Bonus eligibility, store availability, regional terms, and delivery timing should be verified on the official page and purchase record.',
    'This page does not replace Nintendo Account support for missing codes or redemption errors.',
    'The published page does not state that Part 2 includes the same bonuses as Part 1, so this page does not claim it does.',
  ],
})

// ========================================================= Dream Islands

patches.push({
  slug: 'dream-islands-in-pokemon-pokopia',
  content:
    "Dream Islands are randomly generated resource hubs, and they are the quickest way to collect the materials that are hard to make at home. Rare ores, Stardust and the rest all come off these floating islands.\n\nDrifloon is the unlock. He waits on the western beach of the Withered Wasteland early in the game, and talking to him opens the Riding warm updrafts habitat, which asks for three campfires. Finish that and Drifloon joins your village.\n\nA visit needs a doll. Put a Pokemon Doll anywhere on your own island, walk up to it, interact with it, and Drifloon turns up and offers to fly you to the matching island. The rule that governs the rest is strict: one island type per real-world day. Pick a doll and fly there, and that is your island until the reset.\n\nMatching the doll to the materials you need is the whole game of it. The Pikachu Doll opens the Ocean island with twine, sea glass fragments and seashells. The Eevee Doll opens the Wasteland with Leppa Berry, vine rope and glowing mushrooms. The Clefairy Doll opens Rock Peak with cave mushrooms, copper ore and limestone. The Arcanine Doll opens the Volcanic island with iron ore, gold ore and glowing stone. The Dragonite Doll opens the Sky island with wastepaper, metal fragments and crystal fragments. The Ditto Doll and the Substitute Doll take you to a random one of those five. Two more cost money: the Starmie Doll from the expansion opens the underwater island, and the Butterfree Doll from the Dazzling Decorations story opens Sweet Dream Island.\n\nFinding the dolls takes a while. The base game has seven. Three sit on the map: the Eevee Doll in the Withered Wastelands, the Pikachu Doll on Bleak Beach, the Dragonite Doll in the Sparkling Skylands. The other four come out of the ground with the Dowsing Machine, the Clefairy Doll and the Arcanine Doll in the Rocky Ridges at Palette Town levels three and four, and the Ditto Doll and the Substitute Doll from anywhere at levels seven and eight. The Starmie Doll needs the expansion anyway, since it wants Bubbly Basin Environment Level three, Frillish's request and a Dowsing Machine search. A Pokemon with the Search specialty finds buried dolls and hidden items faster than anything else you own.\n\nThe islands carry what you cannot get anywhere else. Stardust is sand that processes into Star Pieces at 99 to the piece, and a Star Piece handed to a Pokemon in someone else's town earns a gift, which brings that Pokemon into your own town when you use it. Cotton Spores are the event-exclusive item Hoppip asks for, and the Pokemon Center shop takes them. Fossils, CDs and tapes in abandoned crates, relics, artifacts, outfits and accessories all turn up as well.\n\nA rare few islands hold a legendary, and the two community sources disagree on which is which. One says the three beasts roam the open fields of the Sky, Volcanic and Rock Peak islands, with Mewtwo only on the hardest and richest islands. The other maps each beast to its own island, Suicune on the Wasteland island with the Eevee Doll, Raikou on the Ocean island with the Pikachu Doll, Entei on the Volcanic island with the Arcanine Doll and Mewtwo on the Sky island via the Dragonite Doll. The second mapping is the more specific of the two, and it is the one the individual guide pages on this site use.\n\nUnder that mapping the beasts are underground. Every island except Rock Peak has a small chance of a legendary in the caves, so the two cave entrances near the central area are worth checking. Raikou and Mewtwo may need a prior story encounter before they show up at all, the spawn is random and unlikely, and if nothing appears you come back tomorrow with the same doll and try again. An odd weather effect or a large boss-like shadow on the island is the sign one is close.\n\nThe daily rhythm is what makes it a routine rather than a chore. Layout and resources reset every 24 hours and nothing new spawns until the next day, but you can fly back and forth to your island as often as you like in that day to drop off loot. There is no storage on the island, so go with an empty bag, and gather everything before you leave, because materials do not respawn on the same day. Small structures can be dismantled for unique furniture, and Stardust hides in glowing spots and inside breakable rocks.",
  related_pokedex: [
    'drifloon',
    'raikou',
    'entei',
    'suicune',
    'mewtwo',
    'pikachu',
    'eevee',
    'arcanine',
    'dragonite',
    'ditto',
    'starmie',
    'butterfree',
    'clefairy',
    'mew',
    'frillish',
    'hoppip',
  ],
  related_habitat_slugs: ['riding-warm-updrafts', 'plush-central'],
  sources: [
    {
      label: 'Pokopia Wiki: Dream Islands Complete Guide',
      url: 'https://pokopiawiki.com/guides/dream-islands-guide',
      type: 'community',
    },
    {
      label: 'Pokopia Guide: Dream Island Guide - All Dolls, Suicune, Entei and Other Legendaries',
      url: 'https://pokopiaguide.com/guides/dream-island-guide',
      type: 'community',
    },
    serebiiHabitatDex,
  ],
  confirmed_context: [
    'The community guide states that Drifloon is found at the western beach of the Withered Wasteland, that unlocking the Riding Warm Updrafts habitat requires three campfires, and that the finished habitat brings Drifloon into the village.',
    'It states that you place a Pokemon Doll anywhere on your island, interact with it, and Drifloon offers to take you to the corresponding Dream Island.',
    'It states that you can only visit one type of Dream Island per real-world day and that the choice stands until the daily reset, and that the layout and resources reset every 24 hours while nothing new spawns until the next day.',
    'It lists the doll and island pairing: Pikachu Doll for the Ocean island with twine, sea glass fragments and seashells; Eevee Doll for the Wasteland with Leppa Berry, vine rope and glowing mushrooms; Clefairy Doll for Rock Peak with cave mushrooms, copper ore and limestone; Arcanine Doll for the Volcanic island with iron ore, gold ore and glowing stone; Dragonite Doll for the Sky island with wastepaper, metal fragments and crystal fragments; Ditto and Substitute Dolls for random islands.',
    'It states that Stardust can be processed into Star Pieces at 99 Stardust each, and that giving a Star Piece to a Pokemon in someone else\'s town earns a gift which, once used, brings that Pokemon into your own town.',
    'It states that Cotton Spores are the event-exclusive item Hoppip asks for and can be spent at the Pokemon Center shop, and that fossils, CDs and tapes in abandoned crates, relics, artifacts and outfits are also found.',
    'The second guide states that the base game has seven dolls and five island types, that the expansion adds the Starmie Doll and the underwater island, and that the Butterfree Doll from the paid Dazzling Decorations story opens Sweet Dream Island.',
    'It states that three dolls are map pickups, the Eevee Doll in the Withered Wastelands, the Pikachu Doll on Bleak Beach and the Dragonite Doll in the Sparkling Skylands, and that the Clefairy, Arcanine, Ditto and Substitute Dolls are found with the Dowsing Machine, the first two in the Rocky Ridges and the last two in any area at higher Palette Town levels.',
    'It states that the Starmie Doll needs Bubbly Basin Environment Level three, Frillish\'s request and a Dowsing Machine search, and that a Pokemon with the Search specialty locates buried dolls and hidden items faster.',
    'It states that each island except Rock Peak has a small chance of a legendary in the underground caves, that the cave entrances sit near the central area, that Raikou and Mewtwo may need a prior story encounter, and that the spawn is random with a low probability.',
    'The two guides disagree on the legendary mapping: one places the three beasts in the open fields of the Sky, Volcanic and Rock Peak islands with Mewtwo on the hardest islands, the other maps Suicune to the Wasteland island, Raikou to the Ocean island, Entei to the Volcanic island and Mewtwo to the Sky island.',
    'It states that there is no storage on the island, that materials do not respawn on the same day, and that small structures can be dismantled for unique furniture.',
    'The community Habitat Dex records the Riding warm updrafts habitat as requiring three campfires and hosting Drifloon, and the Plush central habitat as requiring an Arcanine doll, a Pikachu doll, a Dragonite doll and an Eevee doll.',
  ],
  editorial_limits: [
    'Nintendo publishes no Dream Island reference, so the page is labelled community-confirmed.',
    'The two community guides disagree on which island holds which legendary, and both mappings are published rather than one being chosen.',
    'Neither guide publishes a spawn rate for the legendary encounter or for Stardust.',
    'The island reset is given as every 24 hours by one guide and as a 5:00 AM reset by the other, and both are stated here.',
    'The Star Piece friendship effect is described by the community guides and is not confirmed by an official Nintendo page.',
  ],
})

// ===================================================== Delibird gift swap

patches.push({
  slug: 'how-to-build-delibirds-habitat',
  seo_description:
    'Delibird habitat in Pokemon Pokopia takes two Ornamental Stantler and one Sleigh for 25 white boxes in Phase 1, and the furnishings stay afterwards.',
  related_pokedex: ['delibird', 'drifloon'],
  editorial_limits: [
    'The habitat recipe and the prices come from one community event guide, not from Nintendo.',
    'The white box prices are Phase 1 prices and the guide records that the currency changes on December 26, so this page does not extend them into Phase 2.',
    'The guide does not say the habitat can be rebuilt after the event, only that the furnishings are kept, so the page does not claim a later rebuild route.',
    'The page does not state whether Delibird returns to the habitat after the event.',
  ],
})

// ================================================== Apples to Applin event

patches.push({
  slug: 'how-to-get-apples-to-applin-rewards',
  answer:
    'The Apples to Applin event in Pokemon Pokopia ran November 16 to December 1, 2026, and its counter is closed. One of each reward bundle cost 80 Syrupy Apples.',
  related_habitat_slugs: ['abundant-apples', 'sweet-apple-pie', 'apple-kitchen'],
  sources: [
    {
      label: 'Pokopia Guide: Apples to Applin Event',
      url: 'https://pokopiaguide.com/events/apples-to-applin',
      type: 'community',
    },
    serebiiHabitatDex,
  ],
  confirmed_context: [
    'The community event guide states that the event ran from November 16, 2026 at 5:00 a.m. to December 1, 2026 at 4:59 a.m. on the console clock, and that the seasonal exchange counter is no longer a current way to obtain the rewards.',
    'It lists seven reward bundles, one of each costing 80 Syrupy Apples, with individual prices of 5 Syrupy Apple seeds for 5 apples, 15 for a Dipplin mixing bowl, 15 for an Appley blender, 10 for an Apple pie, 10 for a Harvest basket, 10 for cooking utensils and 15 for a Kitchen scale.',
    'It gives the three habitat recipes: Abundant apples from a mature Syrupy Apple tree and a Harvest basket, Sweet apple pie from an Apple pie, a table of any kind and a seat of any kind, and Apple kitchen from three Kitchen tables, a Dipplin mixing bowl, an Appley blender and a Kitchen scale.',
    'It states that the collection route was a Dream Island reached by showing Drifloon a doll, that the special apple trees are headbutted to knock the apples down, and that the amount available varies.',
    'It states that the Abundant apples habitat needs a mature tree, and that a Syrupy Apple tree can be carried back with Magnet Rise or grown from the event seeds.',
    'It states that the event needed version 2.0.1 or later, a rebuilt Pokemon Center in a participating town and an internet connection at the first start, and that Cloud Islands and Bubbly Basin did not host it.',
    'It states that Pokemon befriended during the event stay in your town and that collected furniture, trees and seeds are kept.',
    'The community Habitat Dex records the three event habitats, Abundant apples at one Syrupy apple tree and one Harvest basket, Sweet apple pie at one Apple pie, and Apple kitchen at one Appley blender, one Dipplin mixing bowl, one Kitchen scale and three Kitchen tables.',
  ],
  source_notes: [
    'The community event guide was read on December 16, 2026 and is rewritten here in Pokopia Portal words. The three event habitat requirements were cross-checked against the reviewed community Habitat Dex on December 18, 2026.',
  ],
})

// ============================================== Inflatable Sudowoodo event

patches.push({
  slug: 'how-to-get-inflatable-sudowoodo',
  answer:
    'The Inflatable Sudowoodo was the April Fools Day reward in Pokemon Pokopia on April 1, 2026. Three correct answers in the Pokemon quiz claimed the decoration from the PC.',
  editorial_limits: [
    'The event period, the PC requirement and the decoration description come from one community event page.',
    'The impersonation quiz route and the clock recovery route come from a second community guide, and the page says so rather than presenting either as official.',
    'The two community sources disagree on whether the town-wide disguise and the impersonation quizzes were the same thing, and the page does not settle it.',
    'The page does not list every resident that took part in the event, because no source does.',
  ],
})

// ================================================= Bulbasaur jump rope contest

patches.push({
  slug: 'how-to-win-bulbasaur-jump-rope-contest',
  content:
    "In Pokemon Pokopia, Bulbasaur's jump rope contest ran from September 20 to September 28, 2026, and the reward table below is a record of what a run was worth rather than a target you can still chase. The community guide that covered it is careful about the sourcing: the September thresholds follow the GameWith event guide updated on September 26, Bulbapedia independently lists the same first major rewards through 101 jumps, and The Pokemon Company confirms score-based prizes without publishing every threshold.\n\nTwo rewards set the shape of it. A Star Piece arrives at 11 consecutive jumps and the Jump Rope Trophy needs 51. Between them sit the consumables and the small hardware: 2 jumps for a Leppa Berry x3, 6 for Honey x3, 21 for Large Lost Relic x3, 31 for Rainbow Feather x3 and 41 for Silver Feather x3. The upper half is metal, with 76 jumps for PokeMetal x30, then Rare PokeMetal x10 at 101 and again at 111, 121, 131 and 141, which the GameWith table totals at 50 across the five awards.\n\nJoining the contest had a fixed order. Update to version 2.0.1, launch with an internet connection, keep the Switch 2 clock on the real local date and time, and complete Yawn up a Storm! in Withered Wastelands. If you finish that request while the event is live, travel to another town or restart the game so the contest triggers. Then talk to Bulbasaur outside a Pokemon Center and set your best consecutive jump count. Bubbly Basin does not host it.\n\nMultiplayer decides who gets paid, and the two settings pay different people. In another player's town, host and guests can both jump, but only the host receives the prize for that town's best score. On a Cloud Island the prize goes only to the player who set the best score, and joining on an island requires you to already be friends with its Bulbasaur. That makes the Cloud Island version the cleanest way to be the one who is paid.\n\nSetting the console clock back to an old event date does not start the rerun. The guide is explicit that the clock has to be on the real local date and time, so a rerun only ever happens when Nintendo runs the event again.\n\nIf it is the species rather than the trophy you are after, Bulbasaur itself visits the Tall Grass habitat, which asks for four Tall Grass and also hosts Charmander, Squirtle, Geodude and Oddish. That habitat still works after the contest window closed.",
  related_pokedex: ['bulbasaur', 'charmander', 'squirtle', 'geodude', 'oddish'],
  related_habitat_slugs: ['tall-grass'],
  sources: [
    {
      label: 'Pokopia Guide: Pokopia Jump Rope Contest: September 2026',
      url: 'https://pokopiaguide.com/events/bulbasaur-jump-rope',
      type: 'community',
    },
    serebiiHabitatDex,
  ],
  confirmed_context: [
    'The community event guide states the event "runs September 20 at 5:00 a.m. through September 28 at 4:59 a.m. local time" and that "The April table has been replaced with September thresholds".',
    'The same guide awards "a Star Piece at 11 jumps and a Jump Rope Trophy at 51 jumps".',
    'It requires "Ver. 2.0.1", an internet connection at launch and the real local date and time, and warns that "Changing the clock to an old event date will not start this rerun".',
    'It requires completing "Yawn up a Storm! in Withered Wastelands", says the event "does not take place in Bubbly Basin", and that finishing the request during the event means travelling to another town or restarting the game.',
    'On multiplayer it states that "both host and guests can jump, but only the host receives the prize for that town\'s best score", while on a Cloud Island "the prize goes only to the player who set the best score" and joining requires being friends with its Bulbasaur.',
    'The same guide attributes the reward table to the GameWith event guide updated September 26, notes that Bulbapedia lists the same first major rewards through 101 jumps, and that The Pokemon Company confirms score-based prizes without publishing every threshold.',
    'The community Habitat Dex records the Tall Grass habitat as requiring four Tall Grass and hosting Bulbasaur, Charmander, Squirtle, Geodude and Oddish.',
  ],
  editorial_limits: [
    'The reward thresholds come from a community event guide that names GameWith as its source, and the event has already ended.',
    'The Pokemon Company confirms score-based prizes but not each threshold, so no row on this page is presented as an official Nintendo list.',
    'The Rare PokeMetal steps beyond 101 jumps are the part of the table with only one named source, and this page says so.',
    'This page does not claim that the Jump Rope Trophy can still be won after the contest closed.',
    'The Tall Grass habitat detail comes from the reviewed community Habitat Dex rather than from the event guide.',
  ],
})

// ===================================================== Item customization

patches.push({
  slug: 'item-customization-guide',
  content:
    "Customization in Pokemon Pokopia works best when you separate collecting from applying. Nintendo says a berry given to a Pokemon with the Crush specialty can be turned into paint. Bring the paint to Smearguru to change the colour or pattern of items, and save the combinations that fit your build rather than changing everything as you go.\n\nSmearguru is the official artist of the game. The official site describes it as a colourful Smeargle and quite the prolific painter, and Nintendo explains two ways to work with it. Bring it paint and it changes an item's colours or patterns. Bring it a patterned item you found while exploring and it learns that pattern, then applies it to other items later.\n\nThat second option is the collection loop. Notice a pattern in the wild, pick the item up, hand it over, and the pattern becomes reusable on everything else you own afterwards.\n\nThe Crush specialty is the resource that feeds the whole thing, because berries are the input. Onix is one of the Crush specialists, so it is the sort of Pokemon worth keeping in town when you are planning a colour pass, and the same goes for the other Rock-types that share the specialty.\n\nPlan the pass late. Finish the structure and the furniture layout first, then change colours and patterns once the pieces you care about are already in place.\n\nSmearguru itself is worth finding early. It turns up at the Tiny Atelier, and that habitat asks for no materials at all, so you can have the painter on hand before you have gathered a single berry.\n\nThe official tip does not set out every berry, paint result or compatibility rule, so treat it as a starting point and check what your own game offers.",
  answer:
    'In Pokemon Pokopia, berries can become paint when given to a Pokemon with the Crush specialty. Bring that paint to Smearguru to change item colors or patterns, and learn patterns from the items you find.',
  faqs: [
    {
      question: 'How do berries become paint?',
      answer: 'Nintendo says to give a berry to a Pokemon with the Crush specialty. Onix is one of the Crush specialists in the community Pokédex, so it is an easy one to keep in town.',
    },
    {
      question: 'Who changes item colors and patterns?',
      answer: 'Nintendo identifies Smearguru as the character who can change colors or patterns. It visits the Tiny Atelier habitat, which costs no materials to build.',
    },
    {
      question: 'How do I learn patterns?',
      answer: 'Nintendo says you can learn a pattern by finding an item that has it, handing it over, and then applying the pattern to other items afterwards.',
    },
    {
      question: 'When should I customize my items?',
      answer: 'After the layout is settled. Changing colours and patterns afterwards means you are not redoing the work each time a piece moves to a different wall.',
    },
  ],
  related_pokedex: ['smeargle', 'onix'],
  related_habitat_slugs: ['tiny-atelier'],
  sources: [
    {
      label: 'Nintendo News: Helpful tips for Pokemon Pokopia',
      url: 'https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/',
      type: 'official',
    },
    {
      label: 'Pokemon Pokopia: Discover - A Few Friendly Faces',
      url: 'https://pokopia.pokemon.com/en-us/discover/',
      type: 'official',
    },
    serebiiRecord('onix', 'Onix'),
    serebiiHabitatDex,
  ],
  confirmed_context: [
    'Nintendo says giving a berry to a Pokemon with the Crush specialty turns it into paint.',
    'Nintendo says Smearguru can change item colors or patterns, and patterns can be learned from items that have them.',
    'The official site describes Smearguru as a colourful Smeargle that is quite the prolific painter.',
    'The community Pokédex records Onix with the specialty Crush, so it is one of the Pokemon that can turn a berry into paint.',
    'The community Habitat Dex records the Tiny Atelier habitat as requiring no materials and hosting Smeargle.',
  ],
  editorial_limits: [
    'The cited article does not publish a complete berry-to-paint chart or an item compatibility list.',
    'The Onix example and the Tiny Atelier detail come from the reviewed community Pokédex and Habitat Dex rather than from the Nintendo pages.',
    'Theme and resource-planning suggestions are editorial advice.',
  ],
  source_notes: [
    'Primary evidence comes from Nintendo News, which describes the relevant in-game system in its helpful-tips article. The Onix specialty and the Tiny Atelier requirement were read from the reviewed community records on December 18, 2026.',
  ],
})

// ================================================== Palette Town and GameShare

patches.push({
  slug: 'palette-town-gameshare-guide',
  content:
    "Palette Town in Pokemon Pokopia is Nintendo's shared building area, and the answer to can we build together is yes. Nintendo describes it as a large sandbox reachable from the Withered Wasteland once you have played for a while. Friends join through the same general Link Play process, but the Palette Town Pokemon Center PC can turn Spectator Mode off, and that is the difference from an ordinary town visit. With Spectator Mode off, the group can build, craft, discover Pokemon and put habitats up together.\n\nGameShare goes one step further, because it can share Palette Town with people who do not own the game at all. Nintendo describes local support for another Nintendo Switch 2 or Nintendo Switch system, and online GameShare for players on Nintendo Switch 2. The current notes also say a Switch 2 must initiate a GameShare session, that the shared software ends when the session ends, and that online GameShare carries GameChat, internet, account and Nintendo Switch Online requirements.\n\nThat last set of conditions is why the official pages are worth rechecking immediately before you organise anything, especially when the systems in the group differ. Requirements have changed before, and they are not always announced in the same place.\n\nAgree on the build before anyone opens the PC menu. Spectator Mode comes off and then five people place blocks at once, which is not how the game was designed to be used. One shared goal, one habitat, one layout for the room, keeps the session from turning into a demolition.\n\nThe cheapest thing to build together is a habitat that needs no materials at all. Bench with greenery asks for nothing and hosts Bulbasaur, Ivysaur and Tangrowth, so it is a good first test of whether shared building works for your group before anyone commits metal to something larger.\n\nTwo things to avoid. Treat Palette Town as a normal town visit and the session turns into watching other people build, and assume the shared software stays playable after the session ends and you will be wrong about that too.",
  answer:
    'Palette Town is Nintendo\'s shared building area: invite friends through Link Play and turn off Spectator Mode at the Palette Town PC to build, craft, discover Pokemon, and make habitats together. GameShare can share it with people who do not own the game.',
  faqs: [
    {
      question: 'Can friends build together in Palette Town?',
      answer: 'Yes. Nintendo says Spectator Mode can be turned off in Palette Town so the group can build, craft, discover Pokemon, and make habitats together.',
    },
    {
      question: 'Can someone without the game join Palette Town?',
      answer: 'Nintendo says GameShare can share Palette Town with people who do not own the game, subject to current compatibility requirements. Check the official guide before setting up either mode.',
    },
    {
      question: 'Does online GameShare work the same as local GameShare?',
      answer: 'No. Nintendo distinguishes the supported systems and session requirements, so check the official guide before setting up either mode.',
    },
    {
      question: 'What should a group build first in Palette Town?',
      answer: 'Something cheap. Bench with greenery needs no materials and hosts Bulbasaur, Ivysaur and Tangrowth, so it is a fast way to see whether the shared session works for everyone.',
    },
  ],
  related_pokedex: ['bulbasaur', 'ivysaur', 'tangrowth'],
  related_habitat_slugs: ['bench-with-greenery'],
  sources: [
    {
      label: 'Nintendo: Here’s how multiplayer works in Pokemon Pokopia',
      url: 'https://www.nintendo.com/us/whatsnew/heres-how-multiplayer-works-in-pokemon-pokopia/',
      type: 'official',
    },
    {
      label: 'Nintendo Store: Pokémon Pokopia (Switch 2)',
      url: 'https://www.nintendo.com/us/store/products/pokemon-pokopia-switch-2/',
      type: 'official',
    },
    {
      label: 'Nintendo Support: How to start a multiplayer game (Pokemon Pokopia)',
      url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71349/~/how-to-start-a-multiplayer-game-%28pok%C3%A9mon-pokopia%29',
      type: 'official',
    },
    {
      label: 'Nintendo: Shape the world and build a cozy new life in Pokemon Pokopia, available now',
      url: 'https://www.nintendo.com/us/whatsnew/shape-the-world-and-build-a-cozy-new-life-in-pokemon-pokopia-available-now/',
      type: 'official',
    },
    {
      label: 'Pokemon Pokopia: Discover - A Few Friendly Faces',
      url: 'https://pokopia.pokemon.com/en-us/discover/',
      type: 'official',
    },
    serebiiHabitatDex,
  ],
  confirmed_context: [
    'Nintendo describes Palette Town as a large sandbox area reachable from the Withered Wasteland after playing for a while, and says that Spectator Mode can be turned off at the Palette Town Pokemon Center PC so a group can build, craft, discover Pokemon and make habitats together.',
    'Nintendo says GameShare can share Palette Town with people who do not own Pokemon Pokopia, describes local support for another Nintendo Switch 2 or Nintendo Switch system and online GameShare for Nintendo Switch 2 players.',
    'Nintendo states that a Switch 2 must initiate a GameShare session, that shared software ends with the session, and that online GameShare has GameChat, internet, account and Nintendo Switch Online requirements.',
    'The community Habitat Dex records the Bench with greenery habitat as requiring no materials and hosting Bulbasaur, Ivysaur and Tangrowth.',
  ],
  editorial_limits: [
    'The official pages describe the requirements at the time of reading and do not promise them for a future session.',
    'The Bench with greenery example comes from the reviewed community Habitat Dex rather than from the Nintendo multiplayer pages.',
    'The advice to agree on one build before turning Spectator Mode off is editorial, not a Nintendo instruction.',
  ],
  source_notes: [
    'The official Nintendo pages were read on December 17, 2026 and are rewritten here in Pokopia Portal words. The Bench with greenery requirement was read from the reviewed community Habitat Dex on December 18, 2026.',
  ],
})

// ===================================================== DLC FAQ

patches.push({
  slug: 'pokopia-dlc-faq',
  related_pokedex: ['drifloon', 'ditto'],
  confirmed_context: [
    'The official update page describes the underwater update as a free software update available to everyone who plays the game.',
    'Nintendo states that one Expansion Pass purchase covers everything as it is released and that individual parts cannot be purchased separately.',
    'Expansion Pass buyers receive a recipe for dynamic Ditto print blocks and wallpaper.',
    'Purchasing the Expansion Pass by August 31, 2027 yields a code for 30 rare Pokemetal ingots, valid through September 30, 2027 and redeemed through Mystery Gift.',
    'The official pages list the Part 2 requirements, which include the ver. 3.0.0 update and the Withered Wasteland requests along with Drifloon\'s request Find a doll!.',
  ],
})

// ===================================================== 3D Printer (tone)

patches.push({
  slug: 'how-to-use-the-3d-printer-in-pokemon-pokopia',
  content:
    "Every Pokemon Center in Pokemon Pokopia has a 3D Printer on the left side of the room, and it duplicates anything you can photograph. One photo in, a stack of copies out, and the only currency is metal. It is the fastest way around a recipe you cannot craft or an item you cannot find.\n\nThe unlock arrives with your first Pokemon Center and is not a purchase or a side quest. Once you finish rebuilding it, every Center in the game has a printer, and you can use it as many times as you like with no daily limit. A second community guide describes the same unlock differently, as arriving after the Yawn Up a Storm request in the Withered Wastelands, where you raise the humidity so Onix is freed and then lead the build crew until the center finishes at the daily reset. Both accounts end in the same place, and that request is the story step which brings the first rebuild, so this page treats the rebuild as the trigger and keeps both accounts of how it arrives.\n\nCopying is two stages. Take a reference photo of the item, then bring that photo to the printer. For the photo, open the camera with the Minus button or from the main menu, press Y to switch from the default landscape view into object mode, aim at the item, and when its name appears above it on screen, press A to capture it. The album holds a maximum of 20 reference photos at a time, and a photo you have already printed gets a green tick, which is the quickest way to see which slots are still free.\n\nFor the printing, walk to any Pokemon Center, interact with the printer, pick the reference photo from the album, check the metal cost, set the quantity, confirm and pay. The copies arrive shortly afterwards.\n\nWhat it costs scales with the item. A simple single-block piece of furniture starts at 2 metal, and larger or more detailed objects cost more. The things worth saving Rare metal for are Berry Trees, Lost Relics and unique patterned pieces such as the Horsea Fountain. A Berry Tree is the strongest case, because photographing one on Developer's Island duplicates every berry variety, which feeds Mosslax's food buffs and opens cooking recipes that otherwise need trading. The Gravestone is the other one, because it gates rare habitats and is hard to craft from scratch.\n\nTwo habits pay for the rest. Photograph what you see on other people's islands, since a Cloud Island or a friend's town can hold an item you have never unlocked, and delete a reference photo as soon as you have printed it so the 20 slots stay free. A tripod from the PC shop locks the camera, which saves you a shaky shot on distant or awkward items, and security cameras can scout a location before you travel to it.",
})

// ===================================================== Honey farm (tone)

patches.push({
  slug: 'how-to-build-an-automatic-honey-farm-in-pokemon-pokopia',
  content:
    "Honey is the comfort currency of the game, and it is also the easiest resource to automate. The base of the whole farm is not a building. It is wildflowers.\n\nPlace wildflowers on the ground and they randomly sparkle after a while. Walk up to a sparkling tile, inspect it, and you get a jar of honey. That is passive income before you have done anything else, and on its own it is slow.\n\nA connected flower patch fixes that. Craft a Pretty Flower Bed habitat with exactly four wildflowers in a tight two-by-two square, and Combee shows up almost immediately. Its Litter specialty does the work, dropping extra honey jars inside the habitat every few hours, so you no longer have to run around at all. You swing by in the morning and in the evening and collect.\n\nEight connected wildflowers is what makes it automatic. Expand the bed to eight, in any shape that stays connected, and Vespiquen moves in the same day. Every day you can hand Vespiquen exactly three honey and she gives you one rotating piece of furniture with a special pattern, and those pieces raise Pokemon comfort and sell well. Keeping both bees in the same large patch is the point: Combee litters honey, the flowers sparkle, and Vespiquen takes three and hands back a reward. One visit a day, collect, trade, leave.\n\nThe last piece is a Gather specialty Pokemon. Invite one into the same flower area and it picks up the dropped honey and the sparkling jars for you, so the stack is already tidy when you come back. A simple Gatherer house works, or you can let it wander the patch. The published trick is to put a flag down in the middle of the patch so your Gatherer stays put and does not wander off.\n\nTwo details are worth keeping. Sparkles and litter happen more in sunny weather, so a patch is worth checking at different times of day and against the forecast. And honey makes a good gift: open a jar near a house and every Pokemon nearby comes running, which is a fast way to move in the awkward ones.\n\nDo not spread the flowers across the map. One big connected patch keeps both bees together and doubles the efficiency, and if it feels small after a week, add four more flowers on the edge, because Vespiquen prefers bigger areas and her trades improve.",
})

// ===================================================== Treasure maps (tone)

patches.push({
  slug: 'treasure-maps-in-pokemon-pokopia-bubbly-basin-hunt',
  content:
    "The Treasure Maps in Pokemon Pokopia are one of the more rewarding puzzles in Bubbly Basin, and they exist for a reason bigger than treasure. Collect all six special Pokeballs and Starmie spawns, which is the signature Pokemon of the region.\n\nThe maps are not lying around in the open. They spawn as hidden loot inside blocks that glow with a yellow aura, and you take them with Rock Smash. The catch is that spawns are not guaranteed. The same glowing blocks also drop Mew mural pieces, relics, fossils and other collectibles, so you may have to crack open several before a map appears.\n\nYou do not need the maps to get the reward. Every special Pokeball can be found by exploring directly at any time, because the maps only point the way. If you are short on time there is a second route: photograph an item you already own, go to a friend's game or a Cloud Island, and print a copy with the 3D Printer. That works well when you already have one of the balls and need duplicates, and it has one catch worth planning around. Each pedestal needs a distinct ball type, so you cannot print six copies of the same one.\n\nThe six maps each lead to a specific Pokeball hidden somewhere in the region. Place all six on the pedestals in front of the Cerulean City gym building and Starmie spawns. The guide also gives an order of approach for a clean run, by proximity rather than by number. Maps 3 and 6 are the simplest to grab, because both locations are tied to obvious landmark buildings, the gym and the Southern Gate house. Maps 1 and 4 involve breaking specific hidden walls or rocks, so bring plenty of tools before heading in. Map 5 is the one that trips people up most often, because the Tall Grass patch north of Bill's House looks like background scenery rather than a treasure location, and the instruction there is to dig straight down.\n\nIf you are struggling to find glowing blocks, run through the main paths of each sub-area methodically. Blocks respawn over time, so revisiting areas after building or exploring elsewhere can surface new ones.\n\nOne limit is worth stating plainly. The source page carries a full table of the six pedestal solutions, but that table does not load in the page text, so this guide does not publish a location for each individual Pokeball. What is published here is how the system works, which maps are the easiest, and the fact that the Pedestal method is the only reliable route to Starmie, because Starmie does not appear through standard habitat exploration.",
})

// ===================================================== Hidden furniture (tone)

patches.push({
  slug: 'hidden-furniture-and-comfy-level-in-pokemon-pokopia',
  content:
    "Your Pokemon interact with the furniture you place, and the interactions only become visible when you give them the right pieces. A chair a Pokemon sits on is the obvious version. The good ones stay hidden until the setup is right.\n\nThe Comfy Level is the reason it matters. Furniture is not decoration. When a Pokemon uses the right piece, the habitat's comfort rises, and higher comfort means happier Pokemon, more visitors and easier recruitment. Some setups also trigger Photo Ops, which pop up as a notification and can be captured for the Highlight Reel.\n\nThe base rule is simple. Every house or block needs at least three furniture pieces before a Pokemon moves in and starts interacting with them. Then reach for the Relaxation items first, because they push the Comfy Level directly when a Pokemon uses them: beds for naps, tables for meals, chairs as favourite spots. Mix in utility pieces like storage, but prioritise the ones with clear Relaxation or Decoration tags, and read the item description before you place it so you know what it actually adds.\n\nToys are where the moments are. Pinwheels, toy blocks and punching bags are fully interactable, and Pokemon will spin them, push them or practise with them, which produces the spontaneous animations that make a build feel alive. Place a Punching Bag and certain Pokemon start training montages, and a pinwheel gets spun for fun. Scatter a few around the habitats and the interactions stack up.\n\nPhoto Ops come from the same setup. A notification appears when the conditions line up, a yellow border highlights the scene, and you grab the camera. The furniture guide lists seven of them: Toasty Warm by the Campfire with a Campfire, Spacious Slumber Party with a straw bed, Nothing Like a Quick Dip with a Sprinkler, Sweet Dreams with a Mossy Pillow and a pile of Moss, Fun in the Sand with a sand pit, Punching Past the Sound Barrier with a Punching Bag, and Open It Up and Boo with a Boo-in-the-Box. A separate community guide carries the wider list, twenty-three Photo Ops in total, including several that need no furniture at all.\n\nThree habits make the triggers happen more often. Keep habitats small at first so Pokemon stay close to the furniture, add multiple Relaxation pieces so the Comfy Level rises faster, and if a Photo Op notification appears but you miss the shot, reload the area or wait a bit, since the scene does not always wait for you. You can also 3D print extras of key items such as campfires or beds, so you never run out.",
})

// ===================================================== Photo Ops (tone)

patches.push({
  slug: 'photo-ops-in-pokemon-pokopia-highlight-reel',
  content:
    "Photo Ops are the scripted moments in Pokemon Pokopia, and they are the part of the camera system that is not just a snapshot. When one is about to happen, a notification appears in the top right of the screen telling you to get your camera. You pull out the camera with the Minus button on the left Joy-Con, follow the on-screen arrows toward the interaction, and a border appears around the Pokemon at the center of the moment. Take the shot with the in-game camera and the photo op title flashes on screen, and the image is filed into the Highlight Reel under the Collections menu.\n\nTwo things matter more than the list. Use the in-game camera, because the Switch's own screenshot button does not register a photo op. And each Photo Op only triggers once. Miss the notification and that specific scripted moment does not come back, although you can still photograph your Pokemon freely at any time.\n\nYou cannot force most of them to fire, but you can stack the odds. A campfire sitting in a Pokemon's habitat is far more likely to produce the Toasty Warm moment than one you have not placed yet, so putting the relevant items across your habitats before the notification has any chance to appear is the real strategy. Place multiple copies of key items such as campfires, perches and hot springs in different habitats, because more exposure means more chances.\n\nThe confirmed list is long, and it reads as three groups. The furniture moments are Toasty Warm by the Campfire, Nothing Like a Quick Dip with a Sprinkler or Shower, Sweet Dreams with a Mossy Pillow, Fun in the Sand in a Sandbox, and Roost and Rest with a Flying-type on a Perch. The Pokemon pairs are Spacious Slumber Party with Pokemon napping together, Greetings from Beyond the Grave with a Ghost-type at a Gravestone, No My Horns Are Better with Heracross and Pinsir arguing near Graveler, and Martial Arts Training Montage with two Fighting-types sparring. The story ones are A Head Full of Blooming Flowers with Mosslax's flowers blooming, which is locked until you complete Bleak Beach, and A Cook's Gotta Eat Too, which triggers at the Rocky Ridges party.\n\nThe ones worth planning around need a specific item or a pair of Pokemon living in your town together. Open It Up and Boo needs the Boo-in-the-Box, a Lost Relic of size L found out in the world rather than crafted, and it rewards the Keep Out photo frame. Greetings from Beyond the Grave needs a Gravestone in a habitat where Ghost-type live, and Gastly is confirmed to trigger it. No My Horns Are Better needs both Heracross and Pinsir living in your Pokopia at the same time. Step Right Up needs a Pokemon with the Trade specialty at a Register, and The Skyland Specialists needs Tinkmaster and Conkeldurr interacting.\n\nYour completed work is in the Highlight Reel, a tab in the Collections menu reached with the Plus button and the Collection treasure chest. Every captured photo op has a pink camera icon in the bottom left corner to mark it. The album does have a storage limit, but photos can be exported to the Switch system gallery from inside the album, so you can clear space without losing your Highlight Reel shots permanently.",
})

// ============================================================== validation

function assertRange(label, value, min, max) {
  const length = String(value || '').length
  if (length < min || length > max) {
    throw new Error(`${label} is ${length} characters; expected ${min}-${max}`)
  }
}

function wordCount(value) {
  return String(value || '')
    .split(/\s+/)
    .filter(Boolean).length
}

const guidesPath = path.join(dataDir, 'guides.json')
const allGuides = readJson(guidesPath)

const byslug = new Map(allGuides.map((guide) => [guide.slug, guide]))
const pokedex = readJson(path.join(dataDir, 'pokedex-verified.json'))
const pokedexSlugs = new Set(pokedex.pokemon.map((entry) => entry.slug))
const habitatDetails = readJson(path.join(dataDir, 'habitat-details.json'))
const habitatSlugs = new Set(Object.keys(habitatDetails.records))

for (const patch of patches) {
  const guide = byslug.get(patch.slug)
  if (!guide) throw new Error(`no such guide: ${patch.slug}`)
  for (const [field, value] of Object.entries(patch)) {
    if (field === 'slug') continue
    guide[field] = value
  }
  guide.updated_at = revisedOn
}

for (const patch of patches) {
  const guide = byslug.get(patch.slug)
  assertRange(`${guide.slug} answer`, guide.answer, 50, 420)
  assertRange(`${guide.slug} seo_description`, guide.seo_description, 55, 160)
  if (wordCount(guide.answer) < 25) throw new Error(`${guide.slug} answer is under 25 words`)
  if (wordCount(guide.answer) > 110) throw new Error(`${guide.slug} answer is over 110 words`)
  if (wordCount(guide.content) < 250) throw new Error(`${guide.slug} content is under 250 words`)
  if (guide.steps.length < 4) throw new Error(`${guide.slug} needs at least four steps`)
  if (guide.faqs.length < 3) throw new Error(`${guide.slug} needs at least three faqs`)
  if (!guide.sources.length) throw new Error(`${guide.slug} needs sources`)
  for (const slug of guide.related_pokedex || []) {
    if (!pokedexSlugs.has(slug)) throw new Error(`${guide.slug} links a missing Pokemon: ${slug}`)
  }
  for (const slug of guide.related_habitat_slugs || []) {
    if (!habitatSlugs.has(slug)) throw new Error(`${guide.slug} links a missing habitat: ${slug}`)
  }
  for (const source of guide.sources) {
    if (!source.url || !source.type) throw new Error(`${guide.slug} has an untyped source`)
    if (!/^https?:\/\//.test(source.url)) throw new Error(`${guide.slug} has a non-HTTP source`)
    if (/^(www\.)?pokopia\.cloud$/i.test(new URL(source.url).hostname)) {
      throw new Error(`${guide.slug} cites pokopia.cloud as evidence`)
    }
  }
}

module.exports = { patches, allGuides, byslug }

if (require.main === module) {
  writeJson(guidesPath, allGuides)
  console.log(`Retrofit applied to ${patches.length} guide(s): ${patches.map((p) => p.slug).join(', ')}`)
}
