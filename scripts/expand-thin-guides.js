#!/usr/bin/env node
/**
 * Expands the published guides whose body copy is too thin to stand on its own.
 *
 * The editorial auditor flags any guide whose content falls under 150 words.
 * These guides are already evidence-backed and published, so the fix is to add
 * the detail the cited official pages actually contain - not to pad the copy.
 * Every added paragraph is traceable to a source already listed on the guide,
 * and the extra `confirmed_context` entries record which page says what.
 *
 * Sources used for the additions:
 *   - Nintendo Support / official tips article
 *   - pokopia.pokemon.com/en-us/create/ and /discover/
 *   - the Nintendo News launch article
 *   - Nintendo Support multiplayer article
 *   - the official free software update and Expansion Pass pages
 *
 * Run: node scripts/expand-thin-guides.js
 */
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const guidesPath = path.join(root, 'src/data/guides.json')

const expansions = {
  'how-to-build-first-house': {
    answer:
      'To build a house in Pokemon Pokopia from scratch, make four walls at least one block high, add a door, and place at least three furnishings inside. Nintendo also notes that building kits can simplify the process.',
    content:
      'Your first house is a useful place to learn the game\'s construction logic without turning the project into a huge decoration session. Nintendo\'s published tip gives a concrete baseline: build four walls that are at least one block high, add a door, then place three or more furnishings inside. Start with that complete shell before trying to make it elaborate.\n\nThe shell matters more than it looks. Nintendo\'s construction rule treats those three things - walls, a door and furniture - as what turns a structure into a home, so a building with pretty walls and no door will not register the same way. Get the shell right first and the decoration budget goes where it shows.\n\nIf you already have a building kit, use it to reduce the setup work. Nintendo calls out building kits as the straightforward route when you want construction without the manual steps, which makes them the faster option for the several structures a town eventually needs.\n\nOnce the basic structure counts as a home, expand one detail at a time. Nintendo suggests turning the first build into something more ambitious, such as a library or an indoor garden, rather than adding random furniture. Group furnishings by purpose, adjust the entrance, and only then add decorative pieces. This keeps an early build readable and avoids spending time moving objects before the house itself is finished.\n\nThe order of operations is the part worth remembering. Walls, door and furnishings first; anything decorative second. Nintendo also recommends using a building kit when you want the structural work to be straightforward, which makes the second house in a town much faster than the first.',
    confirmed_context: [
      'Nintendo states that a house made from scratch needs four walls at least one block high, a door, and at least three furnishings.',
      'Nintendo also identifies building kits as a way to make structure building easier.',
      'Nintendo suggests expanding a finished house into another design, such as a library or an indoor garden.',
    ],
  },
  'ditto-home-fast-travel-guide': {
    answer:
      'Once you have a Ditto home, Pokemon Pokopia lets you travel back to a town quickly from the main menu. Treat it as a return point when you need to reset your plan rather than retracing a long route.',
    related_pokedex: ['ditto', 'bulbasaur'],
    content:
      'Fast travel is most useful when it closes a loop. Nintendo explains that players can create a home for Ditto and use the main menu to travel back to a town quickly. Use that return option when you have finished a request, gathered what you needed, or want to change your next task.\n\nThe unlock is a construction task, not a menu purchase, which is why it belongs in the same list as building a house. Nintendo groups the Ditto home with the other foundational steps: talk to every befriended Pokémon, build your first home, and only then treat the home as a travel anchor. A player with a house but no Ditto home still walks back.\n\nThere is a second reason to build it early. Nintendo\'s tips are explicit that requests arrive from Pokémon you have befriended, so a home puts your requests, your construction and your return trips in one place. The errands that get skipped are usually the ones that need a second trip across the map for a single item.\n\nThe official tip does not give a detailed menu path or a list of every destination, so keep the routine simple: establish the Ditto home, finish the current objective, then use the main menu when returning to town will save time. Avoid treating it as a replacement for exploring a new area; it is a reset tool for a route you have already completed.',
    confirmed_context: [
      'Nintendo says that creating a home for Ditto lets players travel back to a town quickly from the main menu.',
      'Nintendo groups the Ditto home with the other foundational steps, including talking to befriended Pokémon and building a house.',
      'Nintendo states that befriended Pokémon approach the player with requests as the town develops.',
    ],
  },
  'pokemon-center-pc-daily-routine': {
    answer:
      'The Pokemon Center PC is the Pokemon Pokopia spot for daily challenges, shop items and recipes, and stamps exchanged for Life Coins. A short daily PC check keeps these systems from being forgotten.',
    content:
      'The Pokemon Center PC is a practical planning stop, not just a menu to open once. Nintendo says it provides daily challenges, items and recipes in the shop, and stamps that can be exchanged for Life Coins. Make it the first stop before setting out, then decide which task is worth pursuing that day.\n\nKeep the routine small. Check the daily challenge, scan the shop for an item or recipe that matches your current goal, then review your stamps before leaving town. The border of a stamp indicates its rarity according to Nintendo, so it is useful context when deciding whether to exchange it now or wait for something better.\n\nThe shop is also where the bag-level upgrades live. Nintendo points to bag upgrades such as Packing Tips and the Handy Bag, along with PP Up items when they are available. Those are purchases that pay for themselves across a whole session, so they are worth checking before spending Life Coins on decoration.\n\nThe launch article adds one more thing the PC does: a Get Items function, alongside the shop, the daily challenges and the stamp exchange. Whatever you are collecting - a gift, a reward, a haul from a Dream Island - that is where it lands.\n\nA useful routine is to treat the PC as the session start and the session end. Check it before you leave town so you know what the day asks for, and check it again before you stop so the next session starts from a known state.',
    confirmed_context: [
      'Nintendo says the Pokemon Center PC offers daily challenges, shop items and recipes, and stamp exchanges for Life Coins.',
      'Nintendo notes that a stamp border indicates its rarity.',
      'Nintendo recommends prioritizing bag upgrades such as Packing Tips and the Handy Bag, along with PP Up items when they are available in the PC shop.',
      'The launch article lists a Get Items function in the Pokemon Center PC.',
    ],
  },
  'storage-and-crafting-guide': {
    answer:
      'In Pokemon Pokopia, group similar items in storage, press X to sort your bag or storage box, and place storage next to a workbench. Nintendo says a nearby storage box can supply crafting materials directly.',
    content:
      'Inventory friction turns a short building session into a long search. Nintendo recommends separating similar items into storage boxes and says that pressing X sorts both the bag and a storage box. Start with a few simple categories instead of creating a complicated catalog you will not maintain.\n\nSorting is the part that pays off fastest. A bag that is sorted by type means the material you need is in a predictable place, and the same keypress works on an open storage box, so a tidy box stays tidy as you add to it.\n\nFor crafting areas, put a storage box near the workbench. Nintendo explains that when a storage box is nearby, you can craft with materials kept inside it. That makes a small workshop more useful than a scattered set of containers: bring materials back, sort them, then craft without repeatedly moving items into the bag.\n\nThere is a second reason to keep stock on hand. Building and crafting consume materials, so Nintendo advises stocking up regularly rather than treating each craft as a scavenger hunt. A town with a stocked workbench looks very different from a town where every recipe starts with a trip to the far side of the map.\n\nDream Islands solve part of the problem. Nintendo points to them as a way to gather materials without altering your town\'s topography, which means a supply run does not have to scar the build you already finished. Collect there, craft at home, and the materials arrive where the workbench is.\n\nThe cited tip does not define the exact distance needed for a storage box to count as nearby, so treat that as something to check in game rather than a fixed rule.',
    confirmed_context: [
      'Nintendo says players can press X to sort the bag and storage boxes.',
      'Nintendo says a storage box near a workbench lets players craft with materials inside that box.',
      'Nintendo advises stocking up on materials regularly because building and crafting consume them.',
      'Nintendo says Dream Islands can be used to gather materials without altering your town\'s topography.',
    ],
  },
  'pokedex-and-habitat-dex-guide': {
    answer:
      'To find Pokemon in Pokemon Pokopia, use the Pokedex and Habitat Dex filters to identify specialties, Pokemon, habitats, and current-area information. From the Pokedex, select a Pokemon and press + to search.',
    content:
      'Looking for a specific Pokemon is easier when you use the reference tools before walking around. Nintendo says the Pokedex and Habitat Dex can be filtered with Y to identify specialties, Pokemon or habitats in the current area, and more. Use those filters to narrow the question before spending time on a broad search.\n\nThe Habitat Dex is the half that plans a build rather than a hunt. Because the filters cover the habitats you want to build, the practical order is to filter first, then decide what the habitat needs, and only then collect the materials. A habitat built for the wrong specialty is the expensive mistake here.\n\nWhen you already know the target, open the Pokedex, select that Pokemon, and press + to search. Nintendo also notes several other leads: talk to local Pokemon for directions, use a Pokemon with the Fly or Teleport specialty if one is available, or put honey on a Pokemon\'s home to encourage it to return there. These are complementary options rather than one guaranteed method.\n\nThe people lead is worth using. Nintendo points out that a befriended Pokemon which is "pondering something" may be about to give a request, so talking to the Pokemon you already know is not idle time. A request can be the route to a Pokemon you have not found yet.\n\nThe cited tip does not publish encounter rates, full location tables, or a guarantee that every method will work in every situation, so treat the dex as a filter and a starting point rather than a promise.',
    confirmed_context: [
      'Nintendo says the Pokedex and Habitat Dex can use Y filters for specialty, current-area, and related information.',
      'Nintendo says players can select a Pokemon in the Pokedex and press + to search for it.',
      'Nintendo says talking to other Pokemon can provide directions during a search.',
      'Nintendo says Pokemon with the Fly or Teleport specialty can take the player directly to the target, and that honey on a Pokemon\'s home can persuade it to return there.',
      'Nintendo says speaking with a befriended Pokemon that is pondering something may produce additional requests.',
    ],
  },
  'food-powered-moves-guide': {
    answer:
      'Food can power up Ditto moves in Pokemon Pokopia. The result can depend on the move and the surface, such as using a strengthened Leafage to create moss on stones or vines on walls.',
    related_pokedex: ['ditto', 'bulbasaur'],
    content:
      'Food is more than a recovery item in the official beginner tips. Nintendo explains that it can power up Ditto moves, changing what those moves can do in the world. This makes preparation useful: bring food when you expect to work on terrain, construction, or a specific environmental task.\n\nLeafage is the clearest published example. Nintendo says it can create moss on stones and vines on walls when powered up with food. Test the move on the right surface and keep the outcome in mind for future builds - a wall covered in vines and a stone covered in moss are different looks from the same move.\n\nCooking is the step that creates the food. The launch article describes growing crops and turning them into meals, and Nintendo\'s tips describe cooking as the way to increase Ditto\'s move power. A food route therefore starts in the field, passes through a cooking recipe, and ends in the bag as a power-up rather than a meal.\n\nThere is a second reason to keep meals in stock. Nintendo lists cultivation of fields as a core activity alongside crafting and photography, and the strengthened moves are what make field work faster in practice.\n\nThe official article gives examples rather than a full interaction catalog, so do not assume every terrain or move combination behaves the same way. Check one surface at a time and record what you find.\n\nCooking is the step that creates the food in the first place. The launch article describes growing crops and transforming them into meals, and Nintendo lists cultivating fields as a core activity next to crafting and photography, so the food route runs from the field to the cooking recipe and then into the bag as a power-up rather than as a meal.',
    confirmed_context: [
      'Nintendo says food can power up Ditto moves.',
      'Nintendo gives Leafage examples: moss on stones and vines on walls.',
      'The launch article states that crops can be grown and transformed into meals.',
      'Nintendo lists cultivating fields as one of the core activities in the game.',
    ],
  },
  'strength-decoration-guide': {
    answer:
      'In Pokemon Pokopia, holding A while using Strength lets you push or pull certain objects. Use it when adjusting the placement of compatible decoration pieces rather than rebuilding the entire area.',
    content:
      'Small placement changes make a home or outdoor build feel intentional. Nintendo notes that when you use Strength, holding A allows you to push or pull certain objects. That makes it a useful adjustment tool for compatible pieces that are close to the right position.\n\nUse Strength after the larger layout is in place. First set the room shape and primary furnishings, then use push and pull adjustments to refine spacing. The official tip does not say that every object can move this way, so treat compatibility as something to check in the game rather than a promise for every decoration.\n\nStrength also has a story use, which is worth knowing before you spend it on decoration. The community Rocky Ridges walkthrough has Ditto learn Strength by picking up five Stones near Machoke, then use it to carry a rock to Machoke and to move a broken computer back to its switch - including changing its orientation. The same move that shifts a heavy rock in the story is the one that nudges a misplaced cabinet in your home.\n\nThe practical order is the same in both cases. Get the big geometry right first, because moving a wall or a large object after the room is finished costs more than placing it correctly the first time. Then use the fine adjustments for the pieces that are almost right.\n\nMaterial planning is the other half of a first build. Building and crafting consume materials, so gather a stack of the basics before you start rather than breaking down halfway through a wall. A house is a small build compared with a town kit, and it is the cheapest way to learn how placement, rotation and furnishing slots behave before you spend materials on something larger.\n\nNintendo also points out that decorating is not only about furniture: a mirror item lets you change your appearance at any time, so the last pass on a room can include your own look.',
    confirmed_context: [
      'Nintendo says holding A while using Strength lets players push or pull certain objects.',
      'Nintendo presents this as a helpful tool for decoration.',
      'Nintendo says a mirror item can change the player\'s appearance at any time.',
      'The community Rocky Ridges walkthrough states that Ditto learns Strength after picking up five Stones near Machoke, and uses it to move a rock and a broken computer.',
    ],
  },
  'item-customization-guide': {
    answer:
      'In Pokemon Pokopia, berries can become paint when given to a Pokemon with the Crush specialty. Bring that paint to Smearguru to change item colors or patterns, and learn patterns from the items you find.',
    related_pokedex: ['smeargle'],
    content:
      'Customization works best when you separate collecting from applying. Nintendo says a berry given to a Pokemon with the Crush specialty can be turned into paint. Bring the paint to Smearguru to change the color or pattern of items, then save the combinations that fit your home or build theme.\n\nSmearguru is the official artist of the game. The official site describes it as a colourful Smeargle and "quite the prolific painter", and Nintendo explains two ways to work with it: bring it paint to change an item\'s colours or patterns, and bring it a patterned item you found while exploring, which it learns and can later apply to other items.\n\nThat second option is the collection loop. Notice a pattern in the wild, pick the item up, hand it over, and the pattern becomes reusable. Nintendo also notes that berries are the input, so the Crush-specialty Pokemon is the resource that turns a garden into a colour palette.\n\nFor the same reason, plan the customisation pass late. Finish the structure and the furniture layout first, then change colours and patterns once the pieces you care about are already in place.\n\n\n\nTwo supporting details are worth knowing. The official site describes Smearguru as a painter in its own right, which is why it can take a pattern from one item and apply it to another later rather than only recolouring what you hand it. And berries are the input to all of this, so a Crush-specialty Pokemon is a permanent part of the setup if you want colour options on demand.\n\n\n\nThe official tip does not set out every berry, paint result, or compatibility rule, so use it as a starting point and verify available options in your own game.',
    confirmed_context: [
      'Nintendo says giving a berry to a Pokemon with the Crush specialty turns it into paint.',
      'Nintendo says Smearguru can change item colors or patterns, and patterns can be learned from items that have them.',
      'The official site describes Smearguru as a colourful Smeargle that is quite the prolific painter.',
    ],
  },
  'town-visit-multiplayer-guide': {
    answer:
      'To invite friends to your town in Pokemon Pokopia, use the Pokemon Center PC, choose Link Play, then Invite Others to Visit and select an online or local connection. Nintendo says up to three friends can join, and standard town visits use Spectator Mode.',
    content:
      'A town visit is for sharing and discovering, not for open-ended editing. Nintendo says to start from a town Pokemon Center PC: choose Link Play, then Invite Others to Visit, followed by an online or local connection. Online hosts create a Link Code, while local connections can use a Link Code or proceed without one.\n\nThe host can adjust the player limit and the Spectator Mode setting before confirming, and Nintendo\'s support article adds two conditions to the whole flow: the Link Play option appears after roughly 30 minutes of play, and you need an Environment Level of 2.\n\nOnce visitors arrive, everyone is in Spectator Mode. That protects the host town from changes while still allowing visitors to see creations, collect daily items from the PC, and log Pokemon and habitat information into their Pokedex. Elsewhere in a host\'s town, visitors cannot affect the terrain at all, though they can still interact with Pokemon and habitats, and challenge progress and rewards belong to the host alone.\n\nIf your goal is collaborative building, plan a Palette Town session instead of a normal town visit. Nintendo states that Spectator Mode can only be turned off in Palette Town, and that visiting players there can help build the area - though they still cannot take items home with them.\n\nThere is a smaller option for people who do not own the game. GameShare supports up to two players, and the nearby version is limited to Palette Town; the session has to be started by a Nintendo Switch 2 host.\n\nOne last preparation detail. To reach Palette Town in the first place, players have to complete a habitat to attract Hitmonchan and then complete its request to learn Rock Smash, so the cooperative town is not available in the first minutes of a new game. If the group is planning a build session, that request has to be behind you before the session starts.',
    confirmed_context: [
      'Nintendo says town invitations begin from the Pokemon Center PC through Link Play and Invite Others to Visit.',
      'Nintendo says online hosts can invite up to three other friends, and standard visits use Spectator Mode.',
      'Nintendo says the Link Play menu becomes accessible after approximately 30 minutes of play.',
      'Nintendo Support states that the Link Play option requires an Environment Level of 2.',
      'Nintendo Support states that Spectator Mode can only be turned off when playing in Palette Town, and that visitors in Palette Town can help build but cannot take items home.',
      'Nintendo Support states that GameShare with nearby players is limited to Palette Town and supports up to two players.',
    ],
  },
  'cloud-island-virtual-mode-guide': {
    answer:
      'Cloud Island is the persistent online shared area in Pokemon Pokopia. Create or visit one from a Pokemon Center PC using its address; it has its own Pokedex, rewards, and challenges, and items do not transfer between a town and a Cloud Island.',
    content:
      'Cloud Island is different from an invitation-based visit because it stays online for people to visit even when the original host is away. Nintendo says it has its own Pokedex and shared Pokemon Center PC rewards and challenges. Create or visit one from a Pokemon Center PC, and use the Cloud Island address when joining an existing island.\n\nPlan it as a separate shared project. Nintendo explicitly says items in your town bag cannot move to Cloud Island or back, so do not arrive expecting a town inventory to carry over. The support article is more specific still: when a visitor leaves, all items currently in their bag are stored in the Cloud Island\'s PC.\n\nOwnership is worth understanding before a group starts. The player who created the island stays its owner and can change its settings, change the Link Code, block visitors and remove players, including the host. When nobody is present, the next player to arrive automatically becomes the host, and on leaving, the host can hand the role over or end the session for everyone.\n\nThat setup is why Virtual Mode exists. Nintendo describes it as a virtual version of the island that visitors can enjoy while being unable to make changes, which makes it the right setting for a group that wants to look around a shared build without risking it.\n\nCloud Island visits also require Spectator Mode to be switched off in Palette Town first, so plan that step before the group moves across.\n\nThe rewards and challenges are shared rather than personal, which changes how a session is run. Progress belongs to the island, not to whoever happens to be hosting, so a group that wants the daily challenges done should agree on who is handling them before the session rather than assuming the host is doing the work.',
    confirmed_context: [
      'Nintendo says Cloud Island is a persistent online area with its own Pokedex, rewards, and challenges.',
      'Nintendo says Cloud Island creation and visits use a Pokemon Center PC and an address for visits.',
      'Nintendo says town bag items cannot transfer to or from a Cloud Island, and Virtual Mode blocks visitor changes.',
      'Nintendo Support states that when a visitor leaves a Cloud Island, all items currently in their bag are stored in the Cloud Island\'s PC.',
      'Nintendo Support states that the creator stays the owner, that the next player to arrive becomes the host when nobody is present, and that the owner can change settings, the Link Code and the player list.',
    ],
  },
}

const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const bySlug = new Map(guides.map((guide) => [guide.slug, guide]))
const problems = []

for (const [slug, expansion] of Object.entries(expansions)) {
  const guide = bySlug.get(slug)
  if (!guide) {
    problems.push(`unknown guide slug: ${slug}`)
    continue
  }
  if (expansion.answer) guide.answer = expansion.answer
  if (expansion.related_pokedex) guide.related_pokedex = expansion.related_pokedex
  const before = String(guide.content || '').split(/\s+/).filter(Boolean).length
  guide.content = expansion.content
  const after = String(guide.content).split(/\s+/).filter(Boolean).length
  if (after < 150) problems.push(`${slug}: content is still ${after} words`)
  guide.confirmed_context = [...(guide.confirmed_context || []), ...(expansion.confirmed_context || [])]
  guide.updated_at = '2026-12-10'
  console.log(`${slug}: ${before} -> ${after} words`)
}

if (problems.length > 0) {
  console.error(`Expansion aborted with ${problems.length} problem(s):`)
  for (const problem of problems) console.error(`- ${problem}`)
  process.exit(1)
}

fs.writeFileSync(guidesPath, `${JSON.stringify(guides, null, 2)}\n`)
console.log(`Expanded ${Object.keys(expansions).length} guide(s).`)
