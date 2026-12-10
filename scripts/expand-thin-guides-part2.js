#!/usr/bin/env node
/**
 * Second expansion batch: the last published guides whose body copy was thin
 * (under 150 words) or whose evidence did not hold up.
 *
 * Every source below was fetched and read on December 11, 2026. The claims in
 * the copy are the claims those pages make, quoted where a quote matters:
 *
 *   - pokopia.pokemon.com/en-us/update/      (Dive requirements)
 *   - pokopia.pokemon.com/en-us/expansion/   (Expansion Pass parts and bonus)
 *   - pokopia.pokemon.com/en-us/create/       (Create - Life in Town)
 *   - pokopia.pokemon.com/en-us/discover/     (Discover - A Few Friendly Faces)
 *   - Nintendo News launch article (March 5, 2026)
 *   - Nintendo News tips article (April 30, 2026)
 *   - Nintendo Support update history (a_id/71348), versions 1.0.2, 1.1.0,
 *     2.0.0 (August 4, 2026) and 3.0.0 (December 8, 2026)
 *   - Nintendo Support Expansion Pass article (a_id/71681)
 *   - the community Rocky Ridges walkthrough on pokopiaguide.com
 *   - the community ancient items guide on pokopiaguide.com
 *   - the community materials list on pokopiaguide.com
 *
 * Two guides are relabelled rather than expanded. The DJ Rotom guide cited a
 * community walkthrough while claiming to be official-confirmed, and the
 * boulder guide cited a YouTube video and a Bulbapedia page that could not be
 * verified and asserted a drop claim its sources do not support. Both now say
 * what their sources actually say.
 *
 * Run: node scripts/expand-thin-guides-part2.js
 */
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const guidesPath = path.join(root, 'src/data/guides.json')
const verifiedPokedexPath = path.join(root, 'src/data/pokedex-verified.json')

const OFFICIAL = {
  updatePage: {
    label: 'Pokemon Pokopia: Update - Free Software Update and Dive',
    url: 'https://pokopia.pokemon.com/en-us/update/',
    type: 'official',
  },
  expansionPage: {
    label: 'Pokemon Pokopia: Expansion Pass and Bubbly Basin',
    url: 'https://pokopia.pokemon.com/en-us/expansion/',
    type: 'official',
  },
  createPage: {
    label: 'Pokemon Pokopia: Create - Life in Town',
    url: 'https://pokopia.pokemon.com/en-us/create/',
    type: 'official',
  },
  discoverPage: {
    label: 'Pokemon Pokopia: Discover - A Few Friendly Faces',
    url: 'https://pokopia.pokemon.com/en-us/discover/',
    type: 'official',
  },
  launchArticle: {
    label: 'Nintendo News: Pokemon Pokopia available now on Nintendo Switch 2',
    url: 'https://www.nintendo.com/us/whatsnew/shape-the-world-and-build-a-cozy-new-life-in-pokemon-pokopia-available-now/',
    type: 'official',
  },
  tipsArticle: {
    label: 'Nintendo News: Get the most out of Pokemon Pokopia with these helpful tips',
    url: 'https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/',
    type: 'official',
  },
  updateHistory: {
    label: 'Nintendo Support: Pokemon Pokopia update history',
    url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
    type: 'official',
  },
  dlcSupport: {
    label: 'Nintendo Support: What DLC is Available? (Pokemon Pokopia)',
    url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71681/p/1095/c/120',
    type: 'official',
  },
}

const COMMUNITY = {
  rockyRidges: {
    label: 'Pokopia Guide: Rocky Ridges Town Walkthrough',
    url: 'https://pokopiaguide.com/guides/story-gotsugotsu',
    type: 'community',
  },
  ancientItems: {
    label: 'Pokopia Guide: All Excavation Collectibles - Fossils and CDs',
    url: 'https://pokopiaguide.com/guides/ancient-items-guide',
    type: 'community',
  },
  materials: {
    label: 'Pokopia Guide: Habitat Materials',
    url: 'https://pokopiaguide.com/habitat/materials',
    type: 'community',
  },
}

const REVIEW_DATE = '2026-12-11'

const expansions = {
  'dive-unlock-requirements-guide': {
    title: 'How to Unlock Dive in Pokemon Pokopia',
    seo_title: 'Pokemon Pokopia Dive Unlock Requirements',
    seo_description: 'Unlock Dive in Pokemon Pokopia: finish the Bleak Beach "Raise the environment level!" request, be able to jump, and know Surf. The free update is already live.',
    seo_keyword: 'pokemon pokopia how to unlock dive move requirements',
    answer: `To unlock Dive in Pokemon Pokopia you need three things: the Bleak Beach request "Raise the environment level!", the ability to jump, and the move Surf. Nintendo's update page says the free underwater update is already available to everyone who plays, so those three prerequisites are the whole published list.`,
    content: `Dive is live, and it is free. Nintendo's update page is headed "Free Software Update Available Now" and says the new underwater exploration update is available to everyone who plays Pokemon Pokopia. The same page explains the payoff in one line: by learning Dive, Ditto can move around freely underwater, and towns can be explored beneath the waves. None of this is a preview of a build that has not shipped.

The requirement list is short, and it is published rather than inferred. To learn Dive you have to complete the request "Raise the environment level!" in Bleak Beach, and the page adds that you also need the ability to jump and to know the move Surf. That is the whole list. There is no extra material step, level gate, or gear check on the page, so this guide does not invent one. The launch article ties Surf to a Pokemon you can actually go and find, since it uses Lapras's Surf as its example of crossing water.

The update notes fill in what the move changed. Version 2.0.0, released August 4, 2026, added the move Dive, allowing players to move freely underwater, and it also made the Build specialty usable for building houses underwater. The same version added new items such as the portal pod and safe, and it says Strength can now be used underwater, so a Strength puzzle no longer has to wait until you are back on dry land.

Keep the paid part separate from the free part. The update page points at the Expansion Pass DLC and tells you to use the new move to explore an underwater town called Bubbly Basin. That town is paid content with its own conditions, so learning Dive is the first step of the underwater content and not the last one.

Two things the official pages still do not publish: where the Dive move itself is taught, and what the underwater town contains. Neither is on the update page or in the update history, so check the page again when Nintendo changes the wording.`,
    steps: [
      'Open the official Pokemon Pokopia update page and confirm the free underwater update is installed on the account you play on.',
      'Complete the request "Raise the environment level!" in Bleak Beach.',
      'Confirm that Ditto can jump; the official page lists jumping as its own requirement.',
      'Make sure Ditto knows Surf before you go looking for the Dive move.',
      'Learn Dive and test the underwater movement in a shallow spot first.',
      'Treat Bubbly Basin as paid Expansion Pass DLC and plan that purchase separately.',
    ],
    recommended_setup: [
      'The Bleak Beach request completed, so the environment level is already high enough for the unlock.',
      'Surf known and jumping confirmed before you spend an afternoon searching for the move.',
      'The free update installed, checked on the official page rather than assumed from a friend.',
    ],
    common_mistakes: [
      'Assuming Dive is still locked behind an unreleased update window.',
      'Reading the Bleak Beach request as optional when the page names it as a requirement.',
      'Treating the Bubbly Basin town as part of the free update.',
      'Expecting the paid town to open the moment Dive is learned.',
    ],
    confirmed_context: [
      'The update page says the new underwater exploration update is available to everyone who plays Pokemon Pokopia.',
      'That page says that to learn Dive you must complete the request "Raise the environment level!" in Bleak Beach.',
      'It also lists the ability to jump and the move Surf as requirements.',
      'Learning Dive is what lets Ditto move around freely underwater, the page says.',
      'The version 2.0.0 update notes say the Build specialty can now be used to build houses underwater and that Strength can now be used underwater.',
    ],
    editorial_limits: [
      'The official pages do not state where the Dive move is taught, which underwater routes exist, or what the DLC town contains.',
      'The order of the checklist is editorial planning advice; only the named requirements are official.',
      'Part 2 of the Expansion Pass is a separate release with its own conditions and is not covered here.',
    ],
    faqs: [
      {
        question: 'Is Dive part of a free update?',
        answer: 'Yes. The update page says the new underwater exploration update is available to everyone who plays Pokemon Pokopia.',
      },
      {
        question: 'What do I need before learning Dive?',
        answer: 'That page lists three things: the Bleak Beach request "Raise the environment level!", the ability to jump, and the move Surf.',
      },
      {
        question: 'Does learning Dive unlock Bubbly Basin?',
        answer: 'Not on its own. Bubbly Basin is paid Expansion Pass DLC, and the official Expansion Pass page requires the same Bleak Beach request plus the free Dive move before you can enter it.',
      },
      {
        question: 'Can you build underwater after learning Dive?',
        answer: 'Yes. The version 2.0.0 update notes say the Build specialty can now be used to build houses underwater.',
      },
    ],
    sources: [OFFICIAL.updatePage, OFFICIAL.expansionPage, OFFICIAL.updateHistory],
    verification_status: 'official-confirmed',
    data_status: 'Source-backed guide',
    data_status_note:
      'This guide reflects the official update page, the official Expansion Pass page, and the Nintendo Support update history, all read on December 11, 2026. The free Dive unlock is a live path rather than a pre-release checklist. The DLC town is described only as far as the official pages describe it.',
    source_notes: [
      'Primary evidence comes from the official update page and the Nintendo Support update history.',
      'The checklist order is editorial planning advice; the three named requirements are the official ones.',
    ],
    game_version: 'Version 2.0.0 (August 4, 2026) update notes; update page reviewed December 11, 2026',
    related_pokedex: ['ditto', 'lapras'],
  },

  'bubbly-basin-expansion-access-guide': {
    title: 'Bubbly Basin Expansion Pass Access Guide for Pokemon Pokopia',
    seo_title: 'Pokemon Pokopia Bubbly Basin Access Guide',
    seo_description: 'How to reach Bubbly Basin in Pokemon Pokopia: buy the Expansion Pass, finish the Bleak Beach request, learn Dive, and check the Part 2 conditions.',
    seo_keyword: 'pokemon pokopia bubbly basin expansion pass part 1 access',
    answer: `Bubbly Basin is Part 1 of the paid Pokemon Pokopia Expansion Pass, and the official Expansion Pass page lists it as available now. Access needs the Bleak Beach request "Raise the environment level!" plus the free Dive move, and Part 2 stacks a second set of conditions on top of that.`,
    content: `Bubbly Basin is the underwater half of a paid package, not a free update area. Nintendo's Expansion Pass page is headed "Pokemon Pokopia Expansion Pass Paid DLC Is Available on Nintendo eShop!" and describes Part 1 as available now, with the thing you develop being the underwater town of Bubbly Basin.

Two conditions gate the entrance, and both are published. The Expansion Pass page says you need to complete the request "Raise the environment level!" in Bleak Beach and to learn the newly added move Dive that comes with the free update. The update page gives the same facts from the other side: complete that Bleak Beach request, be able to jump, and know Surf, then use the new move to explore an underwater town called Bubbly Basin in the DLC.

The published dates differ by one day, so keep both in mind. Nintendo Support dates Part 1 to August 4, 2026, which is the same day the version 2.0.0 update shipped with Dive and underwater house building. The store listing shows the same part on its DLC page as 8/5/26. Neither page says the other is wrong, so this guide publishes both dates rather than picking one.

Part 2 changes the conditions rather than the town count. Dazzling Decorations is dated December 9, 2026 and needs the version 3.0.0 free software update in place before you play it, plus the requests "Raise the environment level!" and "Rebuild the Pokemon Center!" in Withered Wasteland, plus Drifloon's request "Find a doll!". The same official page says no new town is introduced in Part 2, which is why it reads as a furniture and accessories drop rather than another area to rebuild.

Part 3 is only a year. The Expansion Pass page says Part 3 is coming in 2027 and that it comes with a new town to explore and rebuild. No month has been published for it.

The purchase bonus is handled separately from the parts. Expansion Pass buyers can receive a recipe for dynamic Ditto print blocks and wallpaper, claimed from the main menu by opening Downloadable Content, choosing Check Items, and selecting Receive. The pass also comes with a code for 30 rare Pokemonmetal ingots, emailed to the address on your Nintendo Account and redeemed through the in-game Mystery Gifts feature on an internet-connected Nintendo Switch 2. The pass has to be bought by August 31, 2027, and the code is valid through September 30, 2027.

What the official pages do not publish: a request list or item table for the underwater town, a completion estimate, or a separate price for one part on its own, because the parts are sold together as one pass.`,
    steps: [
      'Buy the Expansion Pass for the Nintendo Account and region you play on.',
      'Complete the request "Raise the environment level!" in Bleak Beach.',
      'Learn Dive from the free underwater update, which needs jumping and Surf first.',
      'Open Bubbly Basin and work through the underwater town once both conditions are met.',
      'Apply the version 3.0.0 update before you plan on Part 2, Dazzling Decorations.',
      'Claim the purchase bonus from the main menu under Downloadable Content, then Check Items, then Receive.',
    ],
    recommended_setup: [
      'The free update installed, so Dive and the version 3.0.0 update are both ready.',
      'Bleak Beach environment level raised before you buy, so the DLC gate opens cleanly.',
      'A note of the two Withered Wasteland requests and the Drifloon request, because Part 2 checks all three.',
    ],
    common_mistakes: [
      'Buying the pass before the Bleak Beach request is done and then wondering why the gate stays shut.',
      'Expecting Part 2 to add a new town; the official page says it does not.',
      'Starting Part 2 without the version 3.0.0 update installed.',
      'Forgetting to claim the dynamic Ditto print recipe, which is collected from the menu rather than delivered automatically.',
    ],
    confirmed_context: [
      'The official Expansion Pass page lists Part 1, Bubbly Basin, as available now and identifies the Expansion Pass as paid DLC.',
      'The official page requires the Bleak Beach request "Raise the environment level!" and the free Dive move before the underwater town can be entered.',
      'The official update page says Dive itself needs that Bleak Beach request, the ability to jump, and the move Surf.',
      'Nintendo Support dates Part 1 to August 4, 2026, Part 2, Dazzling Decorations, to December 9, 2026, and Part 3 to 2027.',
      'The official Expansion Pass page says no new town is introduced in Part 2 and that Part 3 comes with a new town to explore and rebuild.',
      'The official page lists the purchase bonus as a recipe for dynamic Ditto print blocks and wallpaper and a code for 30 rare Pokemonmetal ingots.',
    ],
    editorial_limits: [
      `Nintendo's own pages disagree by one day on the Part 1 date: the Support article says August 4, 2026 and the Store listing shows 8/5/26.`,
      'The official pages do not publish a request list, item table, or completion estimate for the underwater town.',
      'The parts are sold as one pass, so this page does not list a separate price for Part 1 on its own.',
    ],
    faqs: [
      {
        question: 'Is Bubbly Basin free?',
        answer: `No. Nintendo's Expansion Pass page describes the pass as paid DLC available on the Nintendo eShop.`,
      },
      {
        question: 'What do I need to enter Bubbly Basin?',
        answer: 'Access requires the Bleak Beach request "Raise the environment level!" and the free Dive move, and Dive itself needs jumping and Surf.',
      },
      {
        question: 'When does Part 2, Dazzling Decorations, arrive?',
        answer: `December 9, 2026, and it needs the version 3.0.0 update plus two Withered Wasteland requests and Drifloon's request "Find a doll!".`,
      },
      {
        question: 'Does Part 2 add a new town?',
        answer: `No. No new town is introduced in Part 2, according to Nintendo's Expansion Pass page; Part 3 in 2027 is the part that adds one.`,
      },
    ],
    sources: [OFFICIAL.expansionPage, OFFICIAL.updatePage, OFFICIAL.dlcSupport, OFFICIAL.updateHistory],
    verification_status: 'official-confirmed',
    data_status: 'Source-backed guide',
    data_status_note:
      'This guide reflects the official Expansion Pass page, the official update page, the Nintendo Support Expansion Pass article, and the update history, all read on December 11, 2026. Access conditions and dates come from those pages, and the one-day difference between the Support date and the Store listing is published here rather than hidden.',
    source_notes: [
      'Primary evidence comes from the official Expansion Pass and update pages plus the Nintendo Support Expansion Pass article.',
      'The DLC is sold as one pass, so no per-part price is published on this page.',
    ],
    game_version: 'Version 2.0.0 and 3.0.0 update notes; Expansion Pass pages reviewed December 11, 2026',
    related_pokedex: ['ditto', 'drifloon'],
  },

  'pokemon-request-planning-guide': {
    title: 'Pokemon Request Planning Guide for Pokemon Pokopia',
    seo_title: 'Pokemon Pokopia Requests Guide',
    seo_description: 'Plan Pokemon requests in Pokemon Pokopia with an official-source method: find them through conversations, read the condition, and check the request area.',
    seo_keyword: 'pokemon pokopia request planning order town development',
    answer: `Pokemon requests are the task list of a Pokemon Pokopia town. Nintendo's launch article says Pokemon come to you with requests to solve their problems, and the official tips article says to talk to every Pokemon you have befriended, especially one that seems to be pondering something, because that is where new requests start.`,
    content: `Requests are how the town asks for something. Nintendo's launch article describes Pokemon coming to you with requests, and the Create page says Pokemon might ask for your help and that working with them takes you one step closer to a cozy Pokemon utopia. Each request is a small job with a stated goal, and the completion conditions are what the update notes call the request area.

Finding requests is a conversation habit. Nintendo's tips article says to talk to all the Pokemon you have befriended, especially if they seem to be pondering something, and that this may lead to additional requests. The version 2.0.0 notes, released August 4, 2026, explain why that habit pays: they reduced the ordinary conversation indicators so that special Pokemon conversations and requests directed at Ditto stand out more clearly. In practice that means a Pokemon with a speech bubble is worth stopping for.

The changelog names more requests than the marketing pages do, which makes it the best published source for request names. Version 1.1.0 lists the request "Place the Ditto flag!" and the important request "Yawn up a storm!" in Withered Wasteland, along with "Flowers in the planter!" and "Help fix up a home!" in Bleak Beach. Version 1.0.2 lists "Rock Smash your way to treasure!" near Hitmonchan in Withered Wasteland, "To Snorlax!" in Bleak Beach, and "Help make a home!" in Withered Wasteland, where a Squirtle may climb a tree and block your progress. Version 3.0.0 adds that Pokemon without a home may sometimes request that items be placed in their home.

Version 3.0.0 also changed the request screen itself. For certain requests you can now press the Right Stick while viewing the request screen to check the area covered by the completion conditions, which is the quickest way to see where a request wants the work done before you start hauling materials.

Track what you have finished. Version 1.1.0 notes say the Environment Level details screen shows which comfort level requests you fulfilled that day. That screen is the closest thing Nintendo publishes to a request log, and it is where you should look before taking on the next request.

The planning method that fits all of this is small: take one request at a time, read the stated condition before you gather anything, use the request area preview when the version 3.0.0 update is installed, and check the Environment Level screen at the end of the day. No reward table, difficulty ranking, or fixed order is published, so any list you build from them is a personal one.`,
    steps: [
      'Walk the town and talk to the Pokemon you have befriended, especially any with a speech bubble.',
      'Read the request condition on the screen before you gather a single material.',
      'Press the Right Stick on the request screen to check the covered area if you are on version 3.0.0 or later.',
      'Complete the request and report back to the Pokemon who asked for it.',
      'Check the Environment Level details screen to see which comfort level requests you fulfilled that day.',
      'Take one request at a time instead of collecting materials for several at once.',
    ],
    recommended_setup: [
      'The version 3.0.0 update installed, so the request area preview is available.',
      'A habit of stopping for speech bubbles, since requests hide inside conversations.',
      'A sorted bag and storage box before a material request, so you can see what you already have.',
    ],
    common_mistakes: [
      'Gathering materials before reading the completion condition on the request screen.',
      'Treating the request list as a fixed order, which Nintendo does not publish.',
      'Missing a request because a Pokemon with a speech bubble was never spoken to.',
      'Starting a large build while an active request sits unfinished.',
    ],
    confirmed_context: [
      'The official launch article says Pokemon may come to you with requests to solve their problems.',
      `Nintendo's tips article says to talk to all the Pokemon you have befriended, especially if they seem to be pondering something, and that this may lead to additional requests.`,
      'The version 2.0.0 notes say ordinary conversation indicators were reduced so that special Pokemon conversations and requests directed at Ditto stand out more clearly.',
      'The version 3.0.0 notes say that for certain requests you can press the Right Stick while viewing the request screen to check the area covered by the completion conditions.',
      `The version 1.1.0 notes say the Environment Level details screen shows which Pokemon's comfort level requests you fulfilled that day.`,
    ],
    editorial_limits: [
      'The changelog names only the requests it had to mention, so it is not a complete request list.',
      'No official source publishes request rewards, difficulty ratings, or a completion order.',
      'The one-request-at-a-time workflow is editorial planning advice rather than an official rule.',
    ],
    faqs: [
      {
        question: 'Where do Pokemon requests come from?',
        answer: `They come out of conversations. Nintendo's tips article says to talk to all the Pokemon you have befriended, especially one that seems to be pondering something.`,
      },
      {
        question: 'How do I see the area a request covers?',
        answer: 'On version 3.0.0 or later, press the Right Stick while the request screen is open to check the area covered by the completion conditions.',
      },
      {
        question: 'Which requests are named in the official notes?',
        answer: 'The update history names requests such as "To Snorlax!" in Bleak Beach, "Rock Smash your way to treasure!" near Hitmonchan, and "Help make a home!" in Withered Wasteland.',
      },
      {
        question: 'Is there an official request order?',
        answer: 'No. Individual requests are named in the sources, but no fixed order, reward table, or difficulty ranking is published.',
      },
    ],
    sources: [OFFICIAL.launchArticle, OFFICIAL.tipsArticle, OFFICIAL.createPage, OFFICIAL.updateHistory],
    verification_status: 'official-confirmed',
    data_status: 'Source-backed guide',
    data_status_note:
      'This guide reflects the official launch article, the official tips article, the official Create page, and the Nintendo Support update history, all read on December 11, 2026. Request names come from the published update history, and the page does not invent request rewards, thresholds, or an order.',
    source_notes: [
      'Primary evidence comes from Nintendo News and the Nintendo Support update history.',
      'The request names quoted here are the ones the published changelog mentions, not a complete list.',
    ],
    game_version: 'Version 1.0.2, 1.1.0, 2.0.0 and 3.0.0 update notes reviewed December 11, 2026',
    related_pokedex: ['ditto', 'snorlax', 'hitmonchan', 'squirtle'],
  },

  'materials-crops-cooking-guide': {
    title: 'Materials, Crops, and Cooking Loop Guide for Pokemon Pokopia',
    seo_title: 'Pokemon Pokopia Materials Crops and Cooking Guide',
    seo_description: 'A Pokemon Pokopia materials, crops, and cooking loop built on official pages: gather, craft, grow, cook, and put storage next to the workbench.',
    seo_keyword: 'pokemon pokopia materials crops cooking workbench loop',
    answer: `In Pokemon Pokopia the official loop is gather, craft, grow, cook. Nintendo says you can gather materials to craft items and furniture and till fields to grow crops and cook them into meals, and cooking is what powers up Ditto's moves. Put a storage box next to the workbench and the loop stops costing you trips.`,
    content: `Nintendo describes one connected loop rather than four separate chores. The launch article says you can gather materials to craft items and furniture and till the fields to grow crops and cook them into delicious meals. The Create page repeats the loop from the building side: craft items and furniture, then decorate your space however you want.

Storage placement decides how fast the loop runs. Nintendo's tips article says to place a storage box right next to a workbench to use the materials in that box while crafting, and the version 2.0.0 notes say that during crafting, materials in the storage box next to the workbench are consumed before materials in the bag. The same version added a function to move items in bulk between the storage box and bag, which is the cleanup tool for a box that has drifted out of order.

Sorting is the other half of that arrangement. The tips article says to hold the X Button when your bag is open to sort your items, and that you can sort the items in your storage boxes the same way.

Cooking is a move upgrade, not a side activity. The tips article says to cook up some food to power up Ditto's moves, and that powering up Leafage, for example, leads to effects such as moss on stone or vines on walls. The same article tells you not to forget about Strength once you learn it, because holding the A Button uses it to push and pull certain objects, which is very handy while decorating. Version 2.0.0 notes add that Leafage can now be used on farm soil to revert it to a normal soil block, which is how you undo a field you planted for a single request.

Two update notes matter before you commit to a large build. Version 3.0.0 corrects the crafting materials required for blocks of rectangle tiling and rolls of starry-sky wall, and it records that liquids can be obtained as items by following certain steps. Version 2.0.0 raised the placement limit for power generators, excluding furnaces, from 64 to 128, and it lets you appraise lost relics in batches of up to 10 at a time, which matters when you are collecting several dig finds in one trip.

What Nintendo does not publish: a complete material list, crop growth times, yield values, or a recipe table with effects. The loop above is the official shape of the systems, and the specific numbers have to come from the game itself or from a community guide that says so.`,
    steps: [
      'Place a storage box next to the workbench so its materials are usable while crafting.',
      'Sort the bag and the storage box with the X Button before a crafting session.',
      'Gather only the materials the current build needs.',
      'Till a small field, plant a crop you can cook, and keep the patch manageable.',
      'Cook the crop and use the powered-up move where it actually helps.',
      'Revert a field with Leafage once the request that needed the crop is finished.',
    ],
    recommended_setup: [
      'A storage box placed beside the workbench, not across town.',
      'A small crop patch that you can cook through before it piles up.',
      'A current build list, so materials are gathered for one project rather than by category.',
    ],
    common_mistakes: [
      'Keeping the storage box away from the workbench and walking back for every craft.',
      'Planting more crops than you can cook or need.',
      'Treating an unverified recipe effect as a confirmed benefit.',
      'Leaving a field in place once the request that needed the crop is done.',
    ],
    confirmed_context: [
      'The official launch article says players can gather materials to craft items and furniture and till the fields to grow crops and cook them into meals.',
      'The official tips article says to place a storage box right next to a workbench to use the materials in that box while crafting.',
      'The official tips article says to hold the X Button when your bag is open to sort your items, and that storage boxes sort the same way.',
      `The official tips article says to cook up some food to power up Ditto's moves.`,
      'The version 2.0.0 notes say materials in the storage box next to the workbench are consumed before materials in the bag.',
    ],
    editorial_limits: [
      'The official pages publish no material table, crop timings, yield values, or recipe list.',
      'The loop order on this page is editorial planning advice built on published features.',
      'The version 3.0.0 notes record a correction to the crafting materials for two wall blocks, so check those recipes in game.',
    ],
    faqs: [
      {
        question: 'Can I craft furniture in Pokemon Pokopia?',
        answer: `Yes. Nintendo's launch article says you can gather materials to craft items and furniture.`,
      },
      {
        question: 'Can I grow and cook crops?',
        answer: 'Yes. The same article says you till the fields to grow crops and cook them into delicious meals.',
      },
      {
        question: 'Why put a storage box next to the workbench?',
        answer: `Box materials can be used while crafting, according to Nintendo's tips article, and the version 2.0.0 notes say they are consumed before the ones in your bag.`,
      },
      {
        question: 'What does cooking actually change?',
        answer: 'The official tips article says food powers up Ditto moves, and that a powered-up Leafage can put moss on stone or vines on walls.',
      },
    ],
    sources: [OFFICIAL.launchArticle, OFFICIAL.tipsArticle, OFFICIAL.updateHistory],
    verification_status: 'official-confirmed',
    data_status: 'Source-backed guide',
    data_status_note:
      'This guide reflects the official launch article, the official tips article, and the Nintendo Support update history, all read on December 11, 2026. It keeps the published shape of the gathering, crafting, farming, and cooking systems without inventing crop timings, yields, or a recipe table.',
    source_notes: [
      'Primary evidence comes from the Nintendo News launch and tips articles.',
      'The loop order is editorial organisation of published features rather than an official checklist.',
    ],
    game_version: 'Version 2.0.0 and 3.0.0 update notes; launch and tips articles reviewed December 11, 2026',
    related_pokedex: ['ditto', 'bulbasaur'],
  },

  'comfortable-pokemon-spaces-guide': {
    title: 'How to Build Comfortable Pokemon Spaces in Pokemon Pokopia',
    seo_title: 'Pokemon Pokopia Comfortable Spaces Guide',
    seo_description: 'Build comfortable Pokemon spaces in Pokemon Pokopia with official guidance on habitats, furniture, requests, comfort level, and the version 3.0.0 update.',
    seo_keyword: 'pokemon pokopia comfortable pokemon spaces habitat rebuild',
    answer: `Nintendo describes comfort as a build rather than a score. Its Create page says you restore the land, craft furniture and decorate your space, and that your Pokemon help you build houses to welcome more friends. Build one Pokemon Pokopia space that works, then let the requests and the comfort level tell you what to fix next.`,
    content: `Several official pages describe the same idea in a few sentences. The Create page says to make the most of your world by restoring and cultivating its natural beauty, to craft items and furniture and then decorate your space however you want, and that your Pokemon neighbors are excited to join you, helping you build houses to welcome even more friends. The launch article adds that you can rebuild an entire town, show off your interior decorating skills, and eventually build a nice big home of your own and invite Pokemon to visit.

Comfort is tracked through requests. Version 1.1.0 notes say the Environment Level details screen shows which comfort level requests you fulfilled that day. A comfort request is therefore a small, named job with a visible result, and that screen is the closest thing Nintendo publishes to a progress list. Professor Tangrowth's request to find the Pokemon Center in Bleak Beach is one of the named examples in the version 1.0.2 notes, and it is the kind of town job a rebuilt space feeds into.

Rebuilding counts. Version 2.0.0 notes say that even if a Pokemon's habitat is destroyed, it will move back in if the same habitat is rebuilt within a certain area, and that a Pokemon who is sad because furniture was removed notices more quickly when the same furniture is replaced. Both are reasons to repair a space rather than leave a cleared patch beside it.

Version 3.0.0 gives you more to work with. It added the ability to decorate photos, a drone camera for taking photos in the air, an industrial shelf, a simple curtain (rod) that lets curtains be extended, more wall and roof attachment options in certain houses, and the ability to copy certain building kits and buildings with the 3D printer.

The order that works with these systems is small: pick one space with a single purpose, give it structure, add the furniture that makes it usable, then watch for the requests that point at the next problem. Fan-made layouts are worth reading as ideas, but the official sources publish no per-Pokemon furniture checklist, no comfort score formula, and no required piece count, so this page does not present one as if it did.

What is still not published: which Pokemon prefer which furniture, how a comfort score is calculated, and where each new decoration can be placed. Those have to be observed in game.`,
    steps: [
      'Choose one space and give it a single purpose.',
      'Restore the ground and lay the structure that purpose needs.',
      'Add the furniture that makes the space usable before decorative extras.',
      'Complete the comfort level requests in the area, then check the Environment Level details screen.',
      'Rebuild or replace furniture a Pokemon is unhappy about rather than leaving a cleared patch.',
      'Use the version 3.0.0 extras, such as the drone camera and the 3D printer, once the base layout works.',
    ],
    recommended_setup: [
      'One focused build area instead of several half-finished habitats.',
      'Furniture chosen for a visible purpose before decorative additions.',
      'A storage box next to the workbench so refits do not need a supply run.',
    ],
    common_mistakes: [
      'Decorating until the space has no clear purpose left.',
      'Assuming an official comfort formula exists for every Pokemon.',
      'Leaving a destroyed habitat unrebuilt when a Pokemon would move back in.',
      'Copying a community layout as a requirement instead of reading the request in the area.',
    ],
    confirmed_context: [
      'The official Create page says to restore and cultivate the natural beauty of the world, craft items and furniture, and decorate your space however you want.',
      'The official launch article says you can rebuild an entire town, show off your interior decorating skills, and eventually build a home and invite Pokemon to visit.',
      `The version 1.1.0 notes say the Environment Level details screen shows which Pokemon's comfort level requests you fulfilled that day.`,
      'The version 2.0.0 notes say a Pokemon will move back into a habitat that is rebuilt within a certain area, and that a sad Pokemon notices the same furniture being replaced more quickly.',
      'The version 3.0.0 notes say certain building kits and buildings can be copied using the 3D printer.',
    ],
    editorial_limits: [
      'No official page publishes a per-Pokemon furniture list, a comfort score, or a required piece count for a habitat.',
      'The build order on this page is editorial advice built on published features.',
      'The version 3.0.0 notes describe the new decoration features without a list of where each one can be placed.',
    ],
    faqs: [
      {
        question: 'Can Pokemon visit my home?',
        answer: `Yes. Nintendo's launch article says you will eventually be able to build a nice big home of your own and invite Pokemon to visit.`,
      },
      {
        question: 'How do I know a space is comfortable?',
        answer: `Comfort is tied to requests: the Environment Level details screen shows which Pokemon's comfort level requests you fulfilled that day.`,
      },
      {
        question: 'Does a destroyed habitat matter?',
        answer: 'It can. Version 2.0.0 notes say a Pokemon will move back in if the same habitat is rebuilt within a certain area.',
      },
      {
        question: 'What furniture should I place?',
        answer: 'No official page publishes a per-Pokemon furniture list, so the request in the area is the better guide to what a space needs.',
      },
    ],
    sources: [OFFICIAL.createPage, OFFICIAL.launchArticle, OFFICIAL.updateHistory],
    verification_status: 'official-confirmed',
    data_status: 'Source-backed guide',
    data_status_note:
      'This guide reflects the official Create page, the official launch article, and the Nintendo Support update history, all read on December 11, 2026. It describes the published comfort and habitat systems without inventing a furniture checklist or a comfort score.',
    source_notes: [
      'Primary evidence comes from the official Create page and the Nintendo News launch article.',
      'The build order is editorial interpretation of the published features.',
    ],
    game_version: 'Version 1.0.2, 1.1.0, 2.0.0 and 3.0.0 update notes reviewed December 11, 2026',
    related_pokedex: ['ditto', 'tangrowth'],
  },

  'movement-and-terrain-moves-guide': {
    title: 'Pokemon Pokopia Movement and Terrain Moves Guide',
    seo_title: 'Pokemon Pokopia Leafage, Rock Smash, Surf and Glide',
    seo_description: 'Official Pokemon Pokopia move examples: Leafage grows plants, Rock Smash breaks walls, Surf crosses seas, Glide crosses mountains, Strength pushes objects.',
    seo_keyword: 'pokemon pokopia movement terrain moves leafage rock smash',
    answer: `Four Pokemon Pokopia terrain and travel examples come from the official Create page: Leafage grows plants, Rock Smash breaks walls, Surf crosses open seas, and Glide moves between mountains. Match the move to the obstacle, then confirm your save actually has it, because the pages publish no learning order.`,
    content: `Moves are framed on the official Create page as tools for changing the land rather than as combat labels. Its four published examples are use Leafage to grow plants, break walls with Rock Smash, surf upon the open seas, or glide between mountains, and the same page tells you that you learn useful moves from other Pokemon and that you may discover how to transform into Graveler and Magnemite.

The launch article ties two of them to Pokemon you can go and find. It says you can learn Bulbasaur's Leafage to make wild grass grow, and it uses Lapras's Surf as its example of crossing water, so those two moves come from the Pokemon that know them rather than from a menu.

Strength is the fourth tool, and it is the one that moves the world. Nintendo's tips article says not to forget about Strength once you learn it, because holding the A Button uses it to push and pull certain objects, which is very handy while decorating.

Version 2.0.0, released August 4, 2026, widened what the moves can do. Pokemon companions can now follow you while moving with Surf, Glide, Rollout, or Magnet Rise. Rollout can now destroy certain natural objects such as large boulders. Surf can now be activated on land by pressing the Surf button while holding the focus button. Leafage can now be used on farm soil to revert it to a normal soil block, and Strength can now be used underwater. The same version adds an option in Settings that allows movement while the move wheel is open.

Version 3.0.0 added photography to the move list: fixed-camera photography is now possible while using Rollout, Surf, or Glide, and photography with the handheld, selfie, and fixed cameras is possible while using Magnet Rise. Version 2.0.0 notes also record a fix where using Rock Smash while falling may cause Ditto's position or height to become significantly displaced, which is worth remembering before you swing at something from a height.

What is not published: a complete move list, a learning order, a cost for any move, or a table of which terrain each move accepts. The plan that fits these pages is to identify the obstacle first, confirm the move is in your save, and only then make the trip.`,
    steps: [
      'Name the obstacle in front of you: plants, a wall, open water, a mountain route, or a heavy object.',
      'Pick the published example for that obstacle: Leafage, Rock Smash, Surf, Glide, or Strength.',
      'Check that Ditto actually knows the move in your save.',
      'Use the move on the terrain the official page describes.',
      'On version 2.0.0 or later, try Rollout or Magnet Rise on the obstacles the update notes describe.',
      'If the move is missing, look for the Pokemon that knows it rather than assuming an unlock order.',
    ],
    recommended_setup: [
      'One clear travel or terrain goal per session.',
      'A companion Pokemon that knows the move you need, such as Lapras for Surf.',
      'Version 2.0.0 or later installed, since several of the update note changes are version-gated.',
    ],
    common_mistakes: [
      'Assuming the four published examples are the only moves in the game.',
      'Claiming an unlock order the official pages do not state.',
      'Using Rock Smash from a fall, when the version 2.0.0 notes record position displacement.',
      'Walking a long route to an obstacle your save cannot clear yet.',
    ],
    confirmed_context: [
      'The official Create page says Leafage grows plants, Rock Smash breaks walls, Surf travels on open seas, and Glide moves between mountains.',
      'The official Create page says you learn useful moves from other Pokemon and may discover how to transform into Graveler and Magnemite.',
      `The official launch article says you can learn Bulbasaur's Leafage to make wild grass grow and cross water with Lapras's Surf.`,
      'Holding the A Button uses Strength to push and pull certain objects, according to the official tips article.',
      'The version 2.0.0 notes say Rollout can destroy certain natural objects such as large boulders and that Strength can be used underwater.',
    ],
    editorial_limits: [
      'The official pages give no complete move list, learning sequence, cost, or terrain interaction table.',
      'The moves named in the update notes are the same moves the Create page uses as examples, not a separate move catalog.',
      'Obstacle-first planning is editorial advice rather than an official requirement.',
    ],
    faqs: [
      {
        question: 'What does Leafage do in Pokemon Pokopia?',
        answer: `Leafage grows plants, according to the official Create page, and the launch article says Bulbasaur's Leafage makes wild grass grow.`,
      },
      {
        question: 'Which move breaks walls?',
        answer: 'Rock Smash is the wall-breaking example the official Create page uses, and the update notes use it on ore blocks.',
      },
      {
        question: 'Which moves help with travel?',
        answer: 'Surf for the open seas and Glide between mountains, according to the official Create page.',
      },
      {
        question: 'Can Strength move objects?',
        answer: 'Yes. Holding the A Button uses Strength to push and pull certain objects, according to the official tips article.',
      },
    ],
    sources: [OFFICIAL.createPage, OFFICIAL.launchArticle, OFFICIAL.tipsArticle, OFFICIAL.updateHistory],
    verification_status: 'official-confirmed',
    data_status: 'Source-backed guide',
    data_status_note:
      'This guide reflects the official Create page, the official launch and tips articles, and the Nintendo Support update history, all read on December 11, 2026. It limits itself to the published move examples and the version changes that mention them, without inventing an unlock order or a move catalog.',
    source_notes: [
      'Primary evidence comes from the official Create page, the Nintendo News articles, and the update history.',
      'The route advice turns published move examples into an obstacle-first checklist.',
    ],
    game_version: 'Version 2.0.0 and 3.0.0 update notes; official pages reviewed December 11, 2026',
    related_pokedex: ['ditto', 'bulbasaur', 'lapras', 'graveler', 'magnemite'],
  },

  'dj-rotom-music-guide': {
    title: 'Pokemon Pokopia DJ Rotom Music Guide: CDs and the CD Player',
    seo_title: 'Pokemon Pokopia DJ Rotom Music Guide',
    seo_description: 'How DJ Rotom works in Pokemon Pokopia: the official mini-stereo description, the community CD count and dig method, and the CD Player option.',
    seo_keyword: 'pokemon pokopia dj rotom cd player music',
    answer: `Nintendo describes the character: the official Discover page says DJ Rotom is a Rotom that inhabits a mini stereo and liven things up with a variety of music when you give it CDs. The rest, namely where CDs come from and the two ways to use one in Pokemon Pokopia, comes from community guides.`,
    content: `Nintendo's description is short. Nintendo's Discover page says of DJ Rotom: "This Rotom inhabits a mini stereo. If you give it some CDs, it will liven things up with a variety of music." That is the whole of the official claim, and it is enough to say that music in Pokemon Pokopia is item-driven rather than a setting you toggle.

The CD list comes from the community ancient items guide. It counts 53 CDs among the excavation collectibles, alongside 22 fossils, and it describes the dig method: look for glowing spots, use Rock Smash to open them, and you receive an unidentified relic. A Dowsing specialty Pokemon finds the hidden spots more reliably, and the guide adds that the spots respawn when the time of day changes. Relics are identified by Professor Tangrowth, and the guide states that the CDs are music tracks from classic Pokemon games.

The same guide gives a CD two uses: give them to DJ Rotom in Rocky Ridges Town to play background music, or craft a CD Player so you can take the music anywhere. That is the real difference between the options. A CD handed to DJ Rotom stays in the plaza, and a CD Player is the portable version that travels with you.

The Rocky Ridges walkthrough shows one CD request in practice. It states that there is a "Mt. Moon" CD in the bookshelf on the right side of the stage in the plaza where Agerotom is located, that you talk to Agerotom and select "About the CD..." to give him the disc, and that giving one CD clears the request.

One naming point, stated plainly rather than smoothed over. The walkthrough on pokopiaguide.com calls the plaza Rotom "Agerotom", while the Nintendo page calls the mini-stereo Rotom "DJ Rotom". Linking DJ Rotom to Rocky Ridges Town is the community ancient items guide's claim, and no page states that the two names are the same Pokemon. Check the character in your save before you plan a route around it.

What no source publishes: an official track list, where each of the 53 CDs is found, whether every track plays in every area, or the recipe for a CD Player.`,
    steps: [
      'Learn Rock Smash, which is the move that opens the glowing excavation spots.',
      'Keep a Dowsing specialty Pokemon nearby so the hidden spots are easier to find.',
      'Dig up an unidentified relic at a glowing spot, then bring it to Professor Tangrowth for appraisal.',
      'Collect the CDs the community guide counts as 53, and remember that the spots respawn when the time of day changes.',
      'Give a CD to DJ Rotom in Rocky Ridges Town to play background music there.',
      'Craft a CD Player if you would rather carry the music with you.',
    ],
    recommended_setup: [
      'Rock Smash known before you start looking for glowing spots.',
      'A Dowsing specialty Pokemon for reliable spot finding.',
      'Appraisal trips batched, so you are not walking back to Professor Tangrowth after every dig.',
    ],
    common_mistakes: [
      'Digging without Rock Smash and finding that the spot does not open.',
      'Farming one patch of ground instead of rotating with the time of day, because the spots respawn.',
      'Treating the community CD count as an official list; there is no official list.',
      'Reading the walkthrough name for the plaza Rotom as a different character without checking your save.',
    ],
    confirmed_context: [
      'The official Discover page says DJ Rotom is a Rotom that inhabits a mini stereo, and that giving it CDs makes it liven things up with a variety of music.',
      'The community ancient items guide says CDs are music tracks from classic Pokemon games, that they are dug from glowing spots with Rock Smash, and that the collection includes 53 CDs.',
      'The community ancient items guide says CDs can be given to DJ Rotom in Rocky Ridges Town to play background music, or used to craft a CD Player.',
      'The community Rocky Ridges walkthrough says a "Mt. Moon" CD is in the bookshelf on the right side of the stage in the plaza, and that giving one CD to the Rotom there clears the request.',
    ],
    editorial_limits: [
      'The CD count, the dig method, and the CD Player come from community guides read on December 11, 2026, not from Nintendo.',
      'The community walkthrough calls the plaza Rotom "Agerotom" while the official page names the mini-stereo Rotom "DJ Rotom"; no page states that the two are the same Pokemon.',
      'No source publishes a track list, a per-CD location list, or the CD Player recipe.',
    ],
    faqs: [
      {
        question: 'What is DJ Rotom?',
        answer: `Nintendo's Discover page describes DJ Rotom as a Rotom that inhabits a mini stereo and plays a variety of music when given CDs.`,
      },
      {
        question: 'How do I get CDs?',
        answer: 'Dig at glowing spots with Rock Smash, use a Dowsing Pokemon to find hidden spots, and have Professor Tangrowth appraise the relic, according to the community ancient items guide.',
      },
      {
        question: 'How many CDs are there?',
        answer: 'A count of 53 CDs appears among the excavation collectibles in the community guide. Nintendo publishes no CD list, so that number is community-reported.',
      },
      {
        question: 'Do I need DJ Rotom to play music?',
        answer: 'No. A second option in the community guide is to craft a CD Player, which lets you play the music away from the plaza.',
      },
    ],
    sources: [OFFICIAL.discoverPage, COMMUNITY.ancientItems, COMMUNITY.rockyRidges],
    verification_status: 'community-confirmed',
    data_status: 'Community source guide',
    data_status_note:
      'Nintendo publishes the DJ Rotom description but no CD list, dig method, or CD Player recipe, so the mechanics on this page come from community guides read on December 11, 2026. The guide is labelled community-confirmed rather than official-confirmed for that reason, and the official paragraph says only what Nintendo says.',
    source_notes: [
      'The official Discover page covers the character description only; the community guides cover the collectibles and the music items.',
      'The community guide naming the plaza Rotom differently from the official page is recorded rather than resolved.',
    ],
    game_version: 'Community guides do not display a publication date; reviewed December 11, 2026',
    related_pokedex: ['stereo-rotom', 'tangrowth', 'ditto'],
  },

  'official-pokopia-characters-guide': {
    title: 'Official Pokemon Pokopia Characters Guide',
    seo_title: 'Pokemon Pokopia Characters: Official Guide',
    seo_description: 'Meet confirmed Pokemon Pokopia characters: Professor Tangrowth, Peakychu, Mosslax, Smearguru, DJ Rotom, and Chef Dente, with their official descriptions.',
    seo_keyword: 'pokemon pokopia official characters list peakychu mosslax',
    answer: `Nintendo's Discover page gives each Pokemon Pokopia character one clear line. Professor Tangrowth is a vital guide, Peakychu is an unusually pale Pikachu, Mosslax is a Snorlax covered in moss, Smearguru is a prolific painter, DJ Rotom is a mini-stereo Rotom, and Chef Dente is a Greedent with kitchen tools.`,
    content: `Nintendo's Discover page introduces the characters with short, exact descriptions. Professor Tangrowth is described as a vital guide to you and all the Pokemon you meet. Peakychu is "what an unusually pale Pikachu". Mosslax is the one where "Moss has grown all over this Snorlax, and a flower sways atop its head". Smearguru is "what a colorful chum! It looks like quite the prolific painter!". DJ Rotom is "this Rotom inhabits a mini stereo", and Chef Dente is "this Greedent likes to store kitchen tools all over its body and treat everyone to its delicious dishes".

The update notes add the mechanics that the character page leaves out. Version 2.0.0 says the new pattern, dynamic Ditto print, can be obtained by talking to Smearguru after acquiring the diploma, and version 3.0.0 adds a new item, Smearguru's signature jam, which allows you to summon Smearguru anywhere. The same version says that after Smearguru and Tinkmaster gain the ability to move underwater, they can now remain active underwater at all times, even when they are not accompanied.

Version 1.0.2 notes record a Rotom encounter in Rocky Ridges, where a specific sequence of actions can prevent the event in which the player meets Rotom from occurring. That is worth knowing if a Rotom request in that town never starts.

Two other official mentions place these characters in the systems rather than in a list. The launch article says you will eventually be able to build a nice big home of your own and invite Pokemon to visit, and the official Create page says your Pokemon neighbors help you build houses to welcome even more friends. The characters above are the neighbors you are building for.

What the official pages do not publish: full quest chains, friendship requirements, item rewards, or unlock conditions for these characters. The names and one-line descriptions are confirmed, and the update notes confirm a few individual mechanics. The routes between them are not published, so this page stops where the sources stop.`,
    steps: [
      'Use the official names when you write about a character, so the record matches the game.',
      'Recognize Peakychu and Mosslax by their published descriptions rather than by species alone.',
      'Treat Professor Tangrowth as a guidance character and look for his request in town.',
      'Check the update notes for character mechanics, such as the Smearguru pattern and signature jam.',
      'Expect the Rotom event in Rocky Ridges to be sequence sensitive, as the version 1.0.2 notes record.',
      'Check in game before you publish a claimed quest, reward, or unlock condition.',
    ],
    recommended_setup: [
      'Official character names used consistently across site content.',
      'A separate note for anything observed in game but not yet confirmed from a source.',
      'A link to the official Discover page for readers who want the original introductions.',
    ],
    common_mistakes: [
      'Treating a one-line character description as proof of a mechanical specialty.',
      'Inventing named quest chains or rewards for an official character.',
      'Reading Smearguru painting role as a full paint quest; the update notes only cover the pattern and the jam.',
      'Mixing official character names with the community walkthrough names for the same Pokemon.',
    ],
    confirmed_context: [
      'The official Discover page identifies Professor Tangrowth as a vital guide to you and all the Pokemon you meet.',
      'The official page introduces Peakychu as an unusually pale Pikachu, and Mosslax as a Snorlax with moss over it and a flower on its head.',
      'The official page describes Smearguru as a prolific painter, DJ Rotom as a Rotom that inhabits a mini stereo, and Chef Dente as a Greedent with kitchen tools.',
      `The version 2.0.0 notes say the dynamic Ditto print pattern can be obtained by talking to Smearguru after acquiring the diploma, and the version 3.0.0 notes add Smearguru's signature jam, which summons Smearguru anywhere.`,
    ],
    editorial_limits: [
      'The Discover page publishes no quest chains, friendship requirements, rewards, or unlock conditions for these characters.',
      'The update notes mention individual character mechanics, not a full character roster.',
      'Recognition and theme advice on this page is editorial interpretation of the official descriptions.',
    ],
    faqs: [
      {
        question: 'Who is Professor Tangrowth?',
        answer: `Nintendo's Discover page describes Professor Tangrowth as a vital guide to you and all the Pokemon you meet.`,
      },
      {
        question: 'What is Mosslax?',
        answer: 'Mosslax is a Snorlax with moss grown all over it and a flower swaying atop its head, according to the official page.',
      },
      {
        question: 'Who is Chef Dente?',
        answer: 'Chef Dente is a Greedent that stores kitchen tools over its body and treats everyone to its dishes, according to the official page.',
      },
      {
        question: 'What does Smearguru do in Pokemon Pokopia?',
        answer: 'Smearguru is a prolific painter according to the official page, and the version 2.0.0 notes add the dynamic Ditto print pattern, obtained from Smearguru after the diploma.',
      },
    ],
    sources: [OFFICIAL.discoverPage, OFFICIAL.updateHistory, OFFICIAL.createPage],
    verification_status: 'official-confirmed',
    data_status: 'Source-backed guide',
    data_status_note:
      'This guide reflects the official Discover page, the official Create page, and the Nintendo Support update history, all read on December 11, 2026. It collects the published character descriptions and the character mechanics the update notes mention, without inventing quest chains or rewards.',
    source_notes: [
      'Primary evidence comes from the official Discover page and the Nintendo Support update history.',
      'Theme and recognition advice is editorial interpretation of the official descriptions.',
    ],
    game_version: 'Version 2.0.0 and 3.0.0 update notes; Discover page reviewed December 11, 2026',
    related_pokedex: ['pikachu', 'snorlax', 'greedent', 'tangrowth', 'stereo-rotom'],
  },

  'how-to-break-and-move-large-boulder-rocks': {
    title: 'How to Break and Move Large Boulders in Pokemon Pokopia',
    seo_title: 'Pokemon Pokopia: Move Rocks and Break Boulders',
    seo_description: 'Move the Rocky Ridges quest rock with Strength, restore the broken computer, and break harder ore with a strengthened Rock Smash in Pokemon Pokopia.',
    seo_keyword: 'pokemon pokopia how to move rocks with strength',
    answer: `In Pokemon Pokopia the rocks you are meant to move go with Strength, and the objects you are meant to break go with a strengthened Rock Smash. Pick up five Stones near Machoke to learn Strength, carry a rock to him, and eat a Plain Hamburger before you hit harder ore.`,
    content: `Two different jobs hide behind the word rock, and the Rocky Ridges community walkthrough keeps them apart. A rock that a quest wants relocated is moved with Strength. A block that a quest wants cleared is broken with Rock Smash, and only the strengthened version of that move handles the harder material.

Strength comes from collecting Stones. The walkthrough states that once you finish collecting the five Stones lying around the area, Ditto learns the move Strength, and that since you can now move rocks, you carry one to where Machoke is located. It adds a detail that saves a retry: the rock only has to be in Machoke's vicinity, so it does not need to land on an exact tile.

The broken computer is the second Strength job. The walkthrough says to return to where the broken PC is and use Strength to move it to the switch's location, that the PC needs to be placed facing away from the Pokemon Center, and that you change its orientation while you are using Strength. Once it is placed correctly, the PC is restored and ready for use.

Rock Smash is the breaking job, and it has a stronger form. The walkthrough says that once you have a Frying Pan and 4 Beans, you go to where Chef Baris is located, and that you can cook by placing the Frying Pan on the stove and adding the 4 Beans to make a Plain Hamburger. Eating it strengthens Rock Smash, which allows you to break harder ores and other objects. The same move opens the blocks where brown ore is embedded and the gray blocks with ore inside them, and it is what clears the rocks blocking the cave on the west side of the map.

There is also a Large boulder you can use as a building material. Among the building materials on the community materials page is the Large boulder, with the obtaining method given as destroying it with Magnet Rise, and it is used by three habitats: Boulder-shaded Tall Grass, Pointy tree-shaded rocky tall grass, and Nature's market. That is a different item from the quest rock, and this guide does not claim that it drops Stones.

The official update notes explain why two different moves keep showing up in Rocky Ridges. Version 2.0.0 says Rollout can now destroy certain natural objects such as large boulders, that Strength can now be used underwater, and it records a fix where using Rock Smash while falling may cause Ditto's position or height to become significantly displaced. Version 3.0.0 records that some Pokemon may react incorrectly when hit by a powered-up Rock Smash.

What changed on this page: an earlier version cited a Bulbapedia article and a video that could not be verified, and it asserted that breaking a Large Boulder yields Stones. The reachable sources do not support that claim, so it was removed. Stones around Machoke are picked up to learn Strength, according to the community walkthrough, and the materials page treats the Large boulder as a building material obtained with Magnet Rise.`,
    steps: [
      'Reach Rocky Ridges Town and find Machoke near the tracks.',
      'Pick up the five Stones lying around the area; Ditto learns Strength once you have them.',
      `Use Strength to carry a rock to Machoke's location; being in his vicinity is enough.`,
      'Use Strength to move the broken computer to the switch, turning it so it faces away from the Pokemon Center.',
      'Cook a Plain Hamburger with a Frying Pan and 4 Beans, and eat it to strengthen Rock Smash.',
      'Use the strengthened Rock Smash on the ore blocks, and Magnet Rise if you want the Large boulder as a building material.',
    ],
    recommended_setup: [
      'The five Stones collected, because Strength is the move the rest of the sequence needs.',
      'A Plain Hamburger cooked and eaten before you attempt harder ore.',
      'Magnet Rise known if you want the Large boulder as a habitat material.',
    ],
    common_mistakes: [
      'Breaking the rock that the quest wants moved, instead of carrying it.',
      'Leaving the moved computer facing the Pokemon Center, which does not restore it.',
      'Using an unstrengthened Rock Smash on harder ore and waiting for a result that never comes.',
      'Expecting the Large boulder to break into Stones; the reachable sources do not say that.',
    ],
    confirmed_context: [
      `The community Rocky Ridges walkthrough says Ditto learns Strength after the fifth Stone is collected near Machoke, and that a rock can then be carried to Machoke's location.`,
      'It says the broken computer is moved to the switch with Strength and has to face away from the Pokemon Center.',
      'It says cooking a Plain Hamburger from a Frying Pan and 4 Beans strengthens Rock Smash so it can break harder ores and other objects.',
      'The community materials page lists the Large boulder as a building material obtained with Magnet Rise and used by three habitats.',
      'The version 2.0.0 update notes say Rollout can now destroy certain natural objects such as large boulders.',
    ],
    editorial_limits: [
      'The quest mechanics come from a community walkthrough read on December 11, 2026; Nintendo does not publish a quest-by-quest breakdown.',
      'An earlier version of this page cited a Bulbapedia article and a YouTube video that could not be verified, and asserted that a Large Boulder breaks into Stones. Those sources were removed and that claim is not made here.',
      'The community materials page lists a second obtaining method for the Large boulder that it does not explain, so only the Magnet Rise method is published here.',
    ],
    faqs: [
      {
        question: 'How do I learn Strength in Pokemon Pokopia?',
        answer: 'In Rocky Ridges, pick up the five Stones lying around the area near Machoke. Ditto learns Strength once the fifth Stone is collected.',
      },
      {
        question: 'Do I have to push the rock onto an exact spot?',
        answer: `No. The rock only has to end up in Machoke's vicinity, according to the community walkthrough, so it does not need to land on a precise tile.`,
      },
      {
        question: 'How do I restore the broken computer?',
        answer: `Use Strength to move it to the switch's location and turn it while using Strength so it faces away from the Pokemon Center.`,
      },
      {
        question: 'What does a Large boulder drop when destroyed?',
        answer: 'The reachable sources do not say it drops Stones. It is listed as a building material on the community materials page, obtained by destroying it with Magnet Rise.',
      },
    ],
    sources: [COMMUNITY.rockyRidges, COMMUNITY.materials, OFFICIAL.updateHistory],
    verification_status: 'community-confirmed',
    data_status: 'Community source guide',
    data_status_note:
      'Nintendo does not publish quest walkthroughs or material tables, so the mechanics on this page come from community guides read on December 11, 2026. The guide is labelled community-confirmed rather than official-confirmed for that reason, and the sources it could not verify were removed rather than kept.',
    source_notes: [
      'The mechanics on this page were read from the community guides listed below on December 11, 2026 and rewritten in Pokopia Portal words.',
      'The official update history is cited only for the move changes it states, not for the quest itself.',
    ],
    game_version: 'Community guides do not display a publication date; update notes version 2.0.0 and 3.0.0',
    related_pokedex: ['machoke', 'ditto'],
    image_alt: 'Pokemon Pokopia guide illustration: moving a rock with Strength and breaking harder ore with Rock Smash',
  },
}

function wordCount(text) {
  return String(text || '').split(/\s+/).filter(Boolean).length
}

const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const verifiedPokedex = JSON.parse(fs.readFileSync(verifiedPokedexPath, 'utf8').replace(/^﻿/, ''))
const knownSlugs = new Set(verifiedPokedex.pokemon.map((entry) => entry.slug))
const bySlug = new Map(guides.map((guide) => [guide.slug, guide]))
const problems = []

const FIELDS = [
  'title',
  'seo_title',
  'seo_description',
  'seo_keyword',
  'answer',
  'content',
  'steps',
  'recommended_setup',
  'common_mistakes',
  'confirmed_context',
  'editorial_limits',
  'faqs',
  'sources',
  'verification_status',
  'data_status',
  'data_status_note',
  'source_notes',
  'game_version',
  'related_pokedex',
  'image_alt',
]

for (const [slug, expansion] of Object.entries(expansions)) {
  const guide = bySlug.get(slug)
  if (!guide) {
    problems.push(`unknown guide slug: ${slug}`)
    continue
  }

  const before = wordCount(guide.content)
  for (const field of FIELDS) {
    if (expansion[field] !== undefined) guide[field] = expansion[field]
  }
  const after = wordCount(guide.content)

  if (after < 250) problems.push(`${slug}: content is ${after} words, expected at least 250`)
  const answerWords = wordCount(guide.answer)
  if (answerWords < 30 || answerWords > 80) problems.push(`${slug}: answer is ${answerWords} words, expected 30-80`)
  if (!guide.steps || guide.steps.length < 3) problems.push(`${slug}: needs at least 3 steps`)
  if (!guide.faqs || guide.faqs.length < 3) problems.push(`${slug}: needs at least 3 FAQs`)
  for (const faq of guide.faqs || []) {
    if (wordCount(faq.answer) < 10) problems.push(`${slug}: FAQ "${faq.question}" has a ${wordCount(faq.answer)} word answer`)
  }
  if (!guide.related_pokedex || guide.related_pokedex.length < 2) problems.push(`${slug}: needs at least 2 verified Pokedex links`)
  for (const pokedexSlug of guide.related_pokedex || []) {
    if (!knownSlugs.has(pokedexSlug)) problems.push(`${slug}: related_pokedex has unknown slug ${pokedexSlug}`)
  }
  if (!/pokemon pokopia/i.test(`${guide.title} ${guide.seo_title}`)) problems.push(`${slug}: title is missing the ASCII keyword head`)
  const opening = wordCount(`${guide.answer} ${guide.content}`) >= 100
    ? `${guide.answer} ${guide.content}`.split(/\s+/).slice(0, 100).join(' ')
    : `${guide.answer} ${guide.content}`
  if (!/pokemon pokopia/i.test(opening)) problems.push(`${slug}: the keyword head is missing from the first 100 words`)
  const descriptionLength = String(guide.seo_description || '').length
  if (descriptionLength < 55 || descriptionLength > 160) problems.push(`${slug}: seo_description is ${descriptionLength} chars`)
  if (!/guide$/i.test(String(guide.data_status || ''))) problems.push(`${slug}: data_status must end in "guide"`)
  if (String(guide.data_status_note || '').length < 60) problems.push(`${slug}: data_status_note is under 60 characters`)
  if (!guide.game_version) problems.push(`${slug}: game_version is missing`)

  guide.updated_at = REVIEW_DATE
  guide.verified_at = REVIEW_DATE
  console.log(`${slug}: ${before} -> ${after} words`)
}

if (problems.length > 0) {
  console.error(`Expansion aborted with ${problems.length} problem(s):`)
  for (const problem of problems) console.error(`- ${problem}`)
  process.exit(1)
}

fs.writeFileSync(guidesPath, `${JSON.stringify(guides, null, 2)}\n`)
console.log(`Expanded ${Object.keys(expansions).length} guide(s).`)
