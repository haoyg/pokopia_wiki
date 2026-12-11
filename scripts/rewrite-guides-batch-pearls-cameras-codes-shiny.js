#!/usr/bin/env node
/**
 * Release packet: the pearls, the security camera, the showcase island codes
 * and the meaning of "shiny".
 *
 * Four near-verbatim copies are rewritten from pokopiaguide.com pages and
 * from Nintendo's own pages that were fetched and read on December 11, 2026.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/items?q=Dirty%20Pearl
 *   https://pokopiaguide.com/pokedex/specialty/polish
 *   https://pokopiaguide.com/guides/how-to-craft-all-recipes
 *   https://pokopiaguide.com/guides/starmie-doll-guide
 *   https://pokopiaguide.com/guides/all-crafting-materials
 *   https://pokopiaguide.com/guides/pokopia-walkthrough
 *   https://pokopiaguide.com/guides/bubbly-basin-habitats-guide
 *   https://pokopiaguide.com/items?q=Security%20Camera
 *   https://pokopiaguide.com/guides/3d-printer-guide
 *   https://pokopiaguide.com/guides/developer-island-guide
 *   https://pokopiaguide.com/guides/public-island-codes-guide
 *   https://pokopiaguide.com/guides/pokopia-overview
 *   https://pokopiaguide.com/pokedex/favorites/shiny-stuff
 *   https://pokopiaguide.com/guides/pokemon-favorites-guide
 *
 * Official source, read on December 11, 2026:
 *   https://www.nintendo.com/us/whatsnew/heres-how-multiplayer-works-in-pokemon-pokopia/
 *   https://pokopia.pokemon.com/en-us/discover/
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const source = (label, url, type = 'community') => ({ label, url, type })

const DIRTY_PEARL_ITEM = source(
  'Pokopia Guide item catalogue: Dirty Pearl and Sparkling Pearl',
  'https://pokopiaguide.com/items?q=Dirty%20Pearl',
)
const POLISH_SPECIALTY = source(
  'Pokopia Guide: Polish specialty Pokemon',
  'https://pokopiaguide.com/pokedex/specialty/polish',
)
const CRAFTING = source(
  'Pokopia Guide: How to Craft All Recipes in Pokemon Pokopia',
  'https://pokopiaguide.com/guides/how-to-craft-all-recipes',
)
const STARMIE_DOLL = source(
  'Pokopia Guide: Starmie Doll - How to Get It, Bubbly Basin Dream Island and Phione',
  'https://pokopiaguide.com/guides/starmie-doll-guide',
)
const MATERIALS = source(
  'Pokopia Guide: Pokopia Materials Guide - How to Get Brick, Twine, Concrete and More',
  'https://pokopiaguide.com/guides/all-crafting-materials',
)
const WALKTHROUGH = source(
  'Pokopia Guide: Pokemon Pokopia Walkthrough - All Towns and Story Chapters',
  'https://pokopiaguide.com/guides/pokopia-walkthrough',
)
const BUBBLY_BASIN_HABITATS = source(
  'Pokopia Guide: Bubbly Basin Habitats - How to Unlock Every DLC Pokemon Habitat',
  'https://pokopiaguide.com/guides/bubbly-basin-habitats-guide',
)
const SECURITY_CAMERA_ITEM = source(
  'Pokopia Guide item catalogue: Security camera',
  'https://pokopiaguide.com/items?q=Security%20Camera',
)
const PRINTER_GUIDE = source(
  'Pokopia Guide: Pokopia 3D Printer Guide - How to Copy Items',
  'https://pokopiaguide.com/guides/3d-printer-guide',
)
const DEVELOPER_ISLAND_GUIDE = source(
  'Pokopia Guide: Pokopia Official Showcase Islands - Furniture Photos and Expired Codes',
  'https://pokopiaguide.com/guides/developer-island-guide',
)
const PUBLIC_ISLAND_CODES = source(
  'Pokopia Guide: Pokopia Public and Cloud Island Codes - All Official Addresses',
  'https://pokopiaguide.com/guides/public-island-codes-guide',
)
const NINTENDO_MULTIPLAYER = source(
  'Nintendo News: Here is how multiplayer works in Pokemon Pokopia',
  'https://www.nintendo.com/us/whatsnew/heres-how-multiplayer-works-in-pokemon-pokopia/',
  'official',
)
const OFFICIAL_DISCOVER = source(
  'Pokemon Pokopia: Discover - A Few Friendly Faces',
  'https://pokopia.pokemon.com/en-us/discover/',
  'official',
)
const POKOPIA_OVERVIEW = source(
  'Pokopia Guide: Pokemon Pokopia - Gameplay, Features and Everything You Need to Know',
  'https://pokopiaguide.com/guides/pokopia-overview',
)
const SHINY_STUFF_FAVORITES = source(
  'Pokopia Guide: Shiny Stuff favorite category',
  'https://pokopiaguide.com/pokedex/favorites/shiny-stuff',
)
const FAVORITES_GUIDE = source(
  'Pokopia Guide: Pokemon Favorites and Flavor Guide - All 48 Likes in Pokopia',
  'https://pokopiaguide.com/guides/pokemon-favorites-guide',
)

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community and official pages read December 11, 2026'

// ---------------------------------------------------------------------------
// 1. Sparkling Pearls
// ---------------------------------------------------------------------------

const PEARLS = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'How to Get Sparkling Pearls in Bubbly Basin in Pokemon Pokopia',
  image_alt:
    'Pokemon Pokopia Sparkling Pearl guide illustration: a raw dirty pearl on a beach beside a polished white pearl and a Pokémon polishing it',
  seo_title: 'How to Get Sparkling Pearls in Pokemon Pokopia',
  seo_description:
    'A Sparkling Pearl in Pokemon Pokopia starts as a Dirty Pearl. Here is where the Dirty Pearl comes from, who can polish it, and what you can build with it.',
  seo_keyword: 'pokemon pokopia sparkling pearl',
  category: 'guides',
  answer:
    'The pearl you want in Pokemon Pokopia is the Sparkling Pearl, and it is not something you pick up from the seabed. You collect a Dirty Pearl in Bubbly Basin and then ask a Pokemon with the Polish specialty to clean it. The catalogue lists Dirty Pearls on the Undersea Dream Islands, inside Bubbly Basin and from the Bubbly Basin shop at Environment Level 3.',
  content: `Two names for the same idea cause most of the confusion here, and neither the item catalogue nor the crafting list is wrong on its own terms.

The item catalogue has a material called the Dirty Pearl. Its description is an instruction rather than a flavour line: "Ask a Pokemon skilled at Polish to clean off the dirt." Three obtain notes hang off it, "Found on Undersea Dream Islands", "Found in Bubbly Basin" and "Buy from the shop in Bubbly Basin at Environment Level 3".

The result of that cleaning is a second material, the Sparkling Pearl, described as "A brilliant white pearl that can be used to make furniture", with the single obtain note "Ask a Pokemon to polish a Dirty Pearl". The chain is therefore two steps. Collect the Dirty Pearl, then find a Pokemon whose specialty is Polish.

That specialty has its own page, and it lists five Pokemon. Shellder and Cloyster carry Polish and Litter, Sharpedo carries Crush and Polish, Alomomola carries Water and Polish, and Primarina carries Hype and Polish. Their habitats are Underwater Coral Tall Grass, Search in the Sand, Swaying Seaweed Flower Field, Digging Around the Chimney, Treasures of the Sea and Elegant Concert, so the polish set is spread across the expansion instead of sitting in one place.

What you build with the finished pearl is where the second name turns up. The crafting list never writes Sparkling Pearl, it writes the material as "Shiny pearl". Shiny pearl appears in the Marine chest, the Marine closet and the Marine dresser alongside Star-spotted rock and Seashell, in the Seashell seat and the Marine sofa with Fluff or Twine, in the Ornate decorative shelf, in Sparkling jewelry, in the Pearl streetlight and the Lampion, and in Seashell fencing.

The Undersea Dream Islands are worth building early, because that is one of the three places a Dirty Pearl comes from. The Starmie Doll guide shows that the underwater Dream Island is opened with a Starmie Doll that you dig up with the Dowsing Machine once Bubbly Basin reaches Environment Level 3. A Dream Island run is also the fastest way to bring back shells: the materials guide records that giving a Pikachu Doll to Drifloon opens an Ocean Dream Island where you can farm Twine with Sea Glass and Seashells in one trip. Bubbly Basin itself is reached from Bleak Beach, the town where the story has you rescue Vaporeon.

Two things this page will not claim. No source states that "Shiny pearl" and "Sparkling Pearl" are the same material, so read the name your own recipe list uses. And the catalogue records no recipe and no price for either pearl, so there is nothing to craft and nothing to buy but the Dirty Pearl itself.`,
  steps: [
    'Buy the Dirty Pearl from the Bubbly Basin shop once the town reaches Environment Level 3, or pick one up inside Bubbly Basin, or bring one back from an Undersea Dream Island.',
    'Find a Pokemon with the Polish specialty, because the catalogue says a Sparkling Pearl is made by asking a Pokemon to polish a Dirty Pearl.',
    'Check the habitats of the five Polish Pokemon, which are Underwater Coral Tall Grass, Search in the Sand, Swaying Seaweed Flower Field, Digging Around the Chimney, Treasures of the Sea and Elegant Concert.',
    'Hand the Dirty Pearl to that Pokemon to have it polished into a Sparkling Pearl.',
    'Spend the pearl on a recipe such as the Marine chest, the Marine dresser, the Seashell seat, the Marine sofa, Sparkling jewelry, the Pearl streetlight or the Lampion.',
  ],
  recommended_setup: [
    'A Pokemon with the Polish specialty, since no other Pokemon can clean a Dirty Pearl.',
    'A Dream Island route ready, because one of the three Dirty Pearl sources is the Undersea Dream Island and the Ocean Dream Island also pays out Seashells.',
    'Bubbly Basin raised to Environment Level 3, because the town shop only sells the Dirty Pearl from that level and the Dowsing Machine needs the same level for the Starmie Doll.',
  ],
  common_mistakes: [
    'Looking for a pearl lying on the seabed, when the catalogue says the polished pearl only exists as the result of asking a Pokemon with the Polish specialty to clean a Dirty Pearl.',
    'Assuming one Pokemon can do everything, because each of the five polish Pokemon carries a second specialty and lives in its own habitat.',
    'Forgetting that the crafting list writes the material as Shiny pearl while the catalogue calls it a Sparkling Pearl.',
    'Waiting for a recipe, because the catalogue records no recipe and no price for either pearl.',
  ],
  faqs: [
    {
      question: 'What is the difference between a Dirty Pearl and a Sparkling Pearl?',
      answer:
        'The Dirty Pearl is the raw material you collect in Bubbly Basin, and the Sparkling Pearl is the cleaned version a Pokemon with the Polish specialty produces from it.',
    },
    {
      question: 'Where do I find a Dirty Pearl?',
      answer:
        'The item catalogue lists Dirty Pearls on the Undersea Dream Islands, inside Bubbly Basin, and from the Bubbly Basin shop once the town reaches Environment Level 3.',
    },
    {
      question: 'Which Pokemon can polish a pearl?',
      answer:
        'The Polish specialty page lists five: Shellder, Cloyster, Sharpedo, Alomomola and Primarina, each with a second specialty and its own habitat.',
    },
    {
      question: 'Does the game call it a Shiny Pearl?',
      answer:
        'The crafting list writes the material as Shiny pearl while the item catalogue calls the polished pearl a Sparkling Pearl, and no source reconciles the two names.',
    },
    {
      question: 'What can I build with a Sparkling Pearl?',
      answer:
        'The crafting list uses Shiny pearl in the Marine chest, Marine closet, Marine dresser, Seashell seat, Marine sofa, Ornate decorative shelf, Sparkling jewelry, Pearl streetlight, Lampion and Seashell fencing.',
    },
  ],
  confirmed_context: [
    'The item catalogue entry for the Dirty Pearl reads "Ask a Pokemon skilled at Polish to clean off the dirt." with the obtain notes "Found on Undersea Dream Islands", "Found in Bubbly Basin" and "Buy from the shop in Bubbly Basin at Environment Level 3".',
    'The catalogue entry for the Sparkling Pearl reads "A brilliant white pearl that can be used to make furniture." with the obtain note "Ask a Pokemon to polish a Dirty Pearl".',
    'The Polish specialty page lists Shellder with Polish and Litter in Underwater Coral Tall Grass and Search in the Sand, Cloyster with Polish and Litter in Swaying Seaweed Flower Field, Sharpedo with Crush and Polish in Digging Around the Chimney, Alomomola with Water and Polish in Treasures of the Sea, and Primarina with Hype and Polish in Elegant Concert.',
    'The community crafting list records "Marine chest - How to Make Marine chest - Materials: Star-spotted rock + Shiny pearl + Seashell", "Seashell seat - Materials: Fluff + Seashell + Shiny pearl", "Marine sofa - Materials: Seashell + Shiny pearl + Twine", "Ornate decorative shelf - Materials: Lumber + Gold ingot + Shiny pearl", "Sparkling jewelry - Materials: Shiny pearl + Seashell", "Pearl streetlight - Materials: Shiny pearl + Iron ore", "Lampion - Materials: Shiny pearl + Lumber" and "Seashell fencing - Materials: Star-spotted rock + Shiny pearl".',
    'The Starmie Doll guide states that the underwater Dream Island is opened with a Starmie Doll dug up with the Dowsing Machine once Bubbly Basin reaches Environment Level 3.',
    'The community materials guide states that giving a Pikachu Doll to Drifloon opens an Ocean Dream Island where you can farm Twine along with Sea Glass and Seashells once per day.',
  ],
  editorial_limits: [
    'Nintendo publishes no item catalogue and no specialty table, so the pearl names, the obtain notes and the list of Polish Pokemon come from community pages and the guide is labelled community-confirmed.',
    'The catalogue calls the polished pearl a Sparkling Pearl while the crafting list writes the material as Shiny pearl, and no source states that the two names are the same material.',
    'No source gives a price for either pearl, and the catalogue records no recipe for either one.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot described a raw material called Grubby Pearl, a processing specialty called Scrub, a Mareanie request and a Cerulean City rebuild. No readable source uses those names: the catalogue says Dirty Pearl and Polish, so the page follows the catalogue and drops the copy.',
    'All community pages behind this guide were read on December 11, 2026.',
  ],
  sources: [
    DIRTY_PEARL_ITEM,
    POLISH_SPECIALTY,
    CRAFTING,
    STARMIE_DOLL,
    MATERIALS,
    WALKTHROUGH,
    BUBBLY_BASIN_HABITATS,
  ],
  data_status_note:
    'Nintendo publishes no item catalogue and no specialty table, so this guide is labelled community-confirmed. The Dirty Pearl and Sparkling Pearl entries, the Polish specialty list and the recipe list all come from community pages read on December 11, 2026.',
  related_pokedex: ['drifloon', 'vaporeon'],
}

// ---------------------------------------------------------------------------
// 2. Security cameras
// ---------------------------------------------------------------------------

const CAMERAS = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'Security Camera in Pokemon Pokopia: Where to Buy It and What It Does',
  image_alt:
    'Pokemon Pokopia Security camera guide illustration: a small camera on a stand in a town square watching a habitat and a lit streetlight',
  seo_title: 'Security Camera in Pokemon Pokopia: Where to Buy It',
  seo_description:
    'The Security camera is a utility item in Pokemon Pokopia that you place to watch your surroundings. Here is where to get it and what the catalogue says.',
  seo_keyword: 'pokemon pokopia security camera',
  category: 'guides',
  answer:
    'The Security camera in Pokemon Pokopia is a utility item you place in your town to watch the area around it. The item catalogue gives two ways to own one, obtaining it in the Withered Wastelands or buying it at the Withered Wastelands shop at Environment Level 2. It has no recipe and no materials.',
  content: `The Security camera is one of the small utility objects that fill a town in Pokemon Pokopia, and the honest description of it is short. The item catalogue lists it in the utility category with the line "A camera that watches the surroundings. Place it wherever you want to keep an eye on things."

Two obtain notes are attached to it. The first is "Obtain in Withered Wastelands", the second is "Buy at Shop (Withered Wastelands Lv. 2)". So the route is the Withered Wastelands town itself, either by finding one there or by buying one once the town reaches Environment Level 2. No recipe and no materials are listed for the camera, which means there is nothing to craft and no crafting chain to finish first.

The town it comes from is the one where the game teaches you its whole loop. The community walkthrough for that chapter has you revive grasslands, learn Water Gun, build a Green Grassland and a Lush Grassland, rescue Onix in a cave and create a pond so Drilbur can teach you Cultivate. That is the same town whose shop sells the camera, so the camera arrives during a stretch of the story when you are already rebuilding.

One other utility entry is worth knowing about: the Sensor, described as "When it detects movement, things around it react nicely". Its recipe note is "Buy at Shop (Rocky Ridges Lv. 6)" and its materials are one Pokemetal and one Iron ingot, so unlike the camera it does have a cost you can read off a recipe.

What the camera is not is the in-game camera. The community 3D Printer guide describes a separate system: you activate the camera, frame the item so its name is on screen, press the Y button to take a photo, and then select that photo at the 3D Printer inside the Pokemon Center to buy a copy with Pokemetal. The Security camera is a placed object in your town, not a menu you open to photograph things.

One limit is worth stating plainly. The readable catalogue entry for the Security camera gives its description, its category and its two obtain notes, and nothing else. It records no price, and no source we could read documents a live monitoring feed, a camera app in the Pokedex menu, on-screen angle or zoom controls, spawn notifications or any bonus to harvesting while you are away. The older copy of this page described all of those, including a price of 100 Life Coins, and none of them can be traced to a readable source, so this page does not repeat them. Treat the camera as a placeable utility object until a source says otherwise.`,
  steps: [
    'Reach the Withered Wastelands, the town the catalogue lists as a place where the Security camera can be obtained.',
    'Raise the town to Environment Level 2 and buy the camera from the shop, which the catalogue records as "Buy at Shop (Withered Wastelands Lv. 2)".',
    'Place the camera where you want to keep an eye on the area, since the catalogue describes it as a camera you put wherever you want to watch things.',
    'Do not budget for a recipe, because the catalogue lists no recipe and no materials for the Security camera.',
    'Photograph furniture with the in-game camera and duplicate it at the 3D Printer in the Pokemon Center, because that is a different system from the placed Security camera.',
  ],
  recommended_setup: [
    'The Withered Wastelands raised to Environment Level 2, because that is the level at which the catalogue lists the shop route for the camera.',
    'A town plan for where you want the camera to sit, because the catalogue description is about placement rather than configuration.',
    'Pokemetal and Rare Pokemetal to hand, because a copy of a photographed object is bought at the 3D Printer in the Pokemon Center, not from the camera.',
  ],
  common_mistakes: [
    'Expecting a priced item in the catalogue, because the Security camera entry records no price and the earlier copy of this page quoted a price that no readable source supports.',
    'Waiting for a crafting recipe, because the catalogue lists neither a recipe nor materials for the camera.',
    'Treating the camera as the photographing tool, because the in-game camera and the 3D Printer are a separate pair of systems.',
    'Buying several and expecting a feed to switch between, because no readable source documents a live feed, a camera app or a notification system.',
  ],
  faqs: [
    {
      question: 'How do I get a Security camera in Pokemon Pokopia?',
      answer:
        'The item catalogue gives two routes: finding one in the Withered Wastelands, or buying one from the Withered Wastelands shop once that town reaches Environment Level 2.',
    },
    {
      question: 'What does the Security camera actually do?',
      answer:
        'Its catalogue description calls it a camera that watches the surroundings and that you place wherever you want to keep an eye on things, and it lists no other function.',
    },
    {
      question: 'Can I craft a Security camera?',
      answer:
        'No. Nothing in the catalogue lists a recipe or materials for the camera, so the shop and the Withered Wastelands are the only documented routes.',
    },
    {
      question: 'How much does a Security camera cost?',
      answer:
        'No price is recorded for the Security camera, so this page does not quote one. Check the shop counter for the current figure.',
    },
    {
      question: 'Is the Security camera the same as the in-game camera?',
      answer:
        'No. The in-game camera photographs an object and the 3D Printer buys a copy, while the Security camera is a utility object you place in your town.',
    },
  ],
  confirmed_context: [
    'The item catalogue entry for the Security camera reads "A camera that watches the surroundings. Place it wherever you want to keep an eye on things." with the category utility, the obtain notes "Obtain in Withered Wastelands" and "Buy at Shop (Withered Wastelands Lv. 2)", and no recipe and no materials.',
    'The catalogue entry for the Sensor reads "When it detects movement, things around it react nicely." with the recipe note "Buy at Shop (Rocky Ridges Lv. 6)" and the materials "Pokemetal x1, Iron ingot x1".',
    'The community walkthrough for the Withered Wastelands describes reviving the grasslands, learning Water Gun, building Green Grassland and Lush Grassland, rescuing Onix and creating a pond so Drilbur can teach Cultivate.',
    'The community 3D Printer guide states that you rebuild the Pokemon Center, activate the camera, take a photo while the item name is displayed by pressing the Y button, and then select that photo at the 3D Printer to copy it with Pokemetal or Rare Pokemetal.',
  ],
  editorial_limits: [
    'Nintendo publishes no item catalogue, so the camera description, its category and its obtain notes come from the community catalogue and the guide is labelled community-confirmed.',
    'The catalogue records no price for the Security camera, so the page quotes none.',
    'No readable source documents a live feed, a camera app in the Pokedex menu, angle or zoom controls, spawn notifications or an away-from-island harvesting bonus, so the page makes no claim about them.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot described a live monitoring feed, a security camera menu with angle and zoom controls, spawn notifications and a price of 100 Life Coins. None of that can be traced to a readable source, so the page is rebuilt around the catalogue entry alone.',
    'All community pages behind this guide were read on December 11, 2026.',
  ],
  sources: [SECURITY_CAMERA_ITEM, PRINTER_GUIDE, WALKTHROUGH],
  data_status_note:
    'Nintendo publishes no item catalogue, so this guide is labelled community-confirmed. The Security camera entry, the Sensor entry and the town walkthrough come from community pages read on December 11, 2026.',
  related_pokedex: ['onix', 'drilbur'],
}

// ---------------------------------------------------------------------------
// 3. Showcase island codes
// ---------------------------------------------------------------------------

const ISLAND_CODES = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'Pokemon Pokopia Developer Island Codes: How to Visit the Showcase Islands',
  image_alt:
    'Pokemon Pokopia showcase island guide illustration: a Cloud Island address code on a screen next to a pair of Mysterious Goggles and a photographed display',
  seo_title: 'Pokemon Pokopia Developer Island Codes and Showcase Islands',
  seo_description:
    'The developer-made Cloud Island in Pokemon Pokopia is opened with the Mysterious Goggles. Here are the official showcase island codes and what to photograph.',
  seo_keyword: 'pokemon pokopia developer island codes',
  category: 'guides',
  answer:
    'The developer-made Cloud Island in Pokemon Pokopia is opened with the Mysterious Goggles and the address code PXQC G03S. Nintendo publishes that code itself. Several other showcase addresses also work, and the community code list records which of them have already expired.',
  content: `Nintendo publishes one of these islands itself. The official multiplayer article explains that virtual versions of Cloud Islands are reached with Mysterious Goggles, an item you get from the Pokemon Center PC in the Withered Wasteland, and it ends with the line "To try it out, here is a Cloud Island which was made by the developers of Pokemon Pokopia. Cloud Island Address: PXQC G03S". That address is the developer island.

The showcase guide gives the same requirement list and adds the practical steps: buy the Mysterious Goggles from the Withered Wastelands shop, open your Bag, use the goggles, type the island address code, and explore with no time limit. It also states that a Nintendo Switch Online subscription is needed. The item catalogue puts the goggles at Environment Level 3 in the Withered Wastelands, and the official article says the same item comes from the Pokemon Center PC there, so there are two ways to reach it.

The reason to visit is the furniture. Reference photos are the reason to go: you photograph anything you want and then use the 3D Printer at your Pokemon Center to duplicate it, which is the main reason these islands are worth a visit. At the Pokemon Info Bureau Town island the furniture list includes a Firepit that Ninetales, Ceruledge and Armarouge appear in, a Bike for Beldum, an Inflatable boat for Blastoise, an Arcade machine for Magneton, Magnezone and Porygon-Z, a Punching game for Magneton, Raboot and Cinderace, a Poke Ball light for Tangela, a Berry table and a Berry bed for Goodra, and a Berry basket for Pidgeot and Charizard.

A wider official set of addresses exists, and the code list is careful about dates. Pokemon Info Bureau Town, PXQC G03S, was announced on March 6, 2026 and has no announced end date. PokemonXP and Worlds, JW7M XKP2, has no announced end date either. EIKO City, QBRK 7FVM, ended on August 12, 2026, and IKEA Island, 0SJ8 5TRX, ended on June 30, 2026. The other addresses in that list are さしはら島 with code MGL4 83P4, からぴちとう with 0XGP 4N31, ドズルじま with BVLC 8WX6, はなちゃんじま with MYRS 615H, YUMMYYUMMY島 with 03X3 H83D and CoroCoro Island with MJ6X PRMQ.

For EIKO City the guide keeps a separate archive, because its furniture list is still a useful reference even though the address is dead: a Shield Fossil for Bastiodon, a Headbutt Fossil for Rampardos, a Naptime bed for Snorlax and Munchlax, a Gaming PC for Metagross, a Luxury bed for Gholdengo and Persian, a Team Rocket Wall Hanging for Persian and a Photo cutout board for Plusle and Minun.

Two limits are worth keeping in view. No announced end date is not a promise that an island stays online, and the community code list says so in as many words. And because Virtual Mode is a visit rather than a move, you cannot carry an island's objects home; you photograph them and print them yourself with Pokemetal, and soil blocks, ore blocks, berries and paint cannot be copied at all.`,
  steps: [
    'Get the Mysterious Goggles from the Pokemon Center PC in the Withered Wasteland, as Nintendo describes, or buy them at the Withered Wastelands shop once the town reaches Environment Level 3.',
    'Have a Nintendo Switch Online subscription ready, because the community showcase guide lists it as a requirement for visiting a public island.',
    'Open your Bag, use the Mysterious Goggles and enter the island address code.',
    'Start with PXQC G03S for the Pokemon Info Bureau Town island, the developer-made Cloud Island Nintendo publishes, and check JW7M XKP2 for the PokemonXP and Worlds showcase.',
    'Photograph anything you want to own, then select the photo at the 3D Printer inside your Pokemon Center and pay with Pokemetal or Rare Pokemetal to duplicate it.',
  ],
  recommended_setup: [
    'The Mysterious Goggles, because they are the only way in and the official article says they come from the Pokemon Center PC in the Withered Wasteland.',
    'A Nintendo Switch Online subscription, because the community guide lists it as a requirement for reaching a public island.',
    'Pokemetal and Rare Pokemetal in your bag, because the objects on these islands cannot be carried home and have to be printed.',
  ],
  common_mistakes: [
    'Trying an expired address, because EIKO City and IKEA Island both ended in 2026 and the community list marks them as expired.',
    'Expecting to carry an object home from a visit, because Virtual Mode lets you photograph and print objects but not collect them.',
    'Expecting an island to stay online because no end date was announced, which the community code list explicitly warns is not a guarantee.',
    'Trying to print a block or a berry, because the community printer guide lists soil blocks, ore blocks, berries and paint as things that cannot be copied.',
  ],
  faqs: [
    {
      question: 'What is the Pokemon Pokopia developer island code?',
      answer:
        'Nintendo publishes PXQC G03S as the Cloud Island made by the developers of Pokemon Pokopia, and the community code list records it as the Pokemon Info Bureau Town island.',
    },
    {
      question: 'How do I use the Mysterious Goggles?',
      answer:
        'Open your Bag, use the goggles and type the island address code, then explore the island in Virtual Mode without a time limit.',
    },
    {
      question: 'Which showcase island codes have expired?',
      answer:
        'The code list marks IKEA Island, 0SJ8 5TRX, as ended on June 30, 2026, and EIKO City, QBRK 7FVM, as ended on August 12, 2026.',
    },
    {
      question: 'Why do I visit these islands?',
      answer:
        'To photograph furniture you do not own, because the 3D Printer in your Pokemon Center can duplicate a photographed object for Pokemetal.',
    },
    {
      question: 'Can I take an item off a showcase island?',
      answer:
        'No. Virtual Mode is a visit, so you photograph the object and print it yourself, and the printer cannot copy blocks, berries or paint.',
    },
  ],
  confirmed_context: [
    'The Nintendo multiplayer article states that virtual versions of Cloud Islands are accessed by using Mysterious Goggles, an item obtainable from the Pokemon Center PC in the Withered Wasteland, and gives "Cloud Island Address: PXQC G03S" for a Cloud Island made by the developers of Pokemon Pokopia.',
    'The community showcase guide lists the requirements as Mysterious Goggles, purchased from the Withered Wastelands shop at Environment Level 3, and a Nintendo Switch Online subscription, with the steps of buying the goggles, opening the Bag, using them, entering the island address code and exploring without a time limit.',
    'The same guide states that the main reason to visit a showcase island is to take reference pictures of furniture and then use the 3D Printer at your Pokemon Center to duplicate them.',
    'The community code list records Pokemon Info Bureau Town as PXQC G03S with no announced end date, PokemonXP and Worlds as JW7M XKP2 with no announced end date, EIKO City as QBRK 7FVM ended on August 12, 2026, and IKEA Island as 0SJ8 5TRX ended on June 30, 2026.',
    'The item catalogue entry for the Mysterious goggles reads "Goggles with a mysterious power. Wearing them lets you peek into someone\'s cloud island." with the obtain note "Buy at Shop (Withered Wastelands Lv. 3)".',
    'The community 3D Printer guide states that items showing a prohibition mark when you press the Y button cannot be copied, and that soil blocks, ore blocks, berries and paint are all on that list.',
  ],
  editorial_limits: [
    'Nintendo publishes only the developer Cloud Island address, so the wider code list and the furniture lists come from community guides and the page is labelled community-confirmed.',
    'The community code list states that no announced end date does not guarantee that an island stays available, so the page repeats that warning rather than calling an island permanent.',
    'The community showcase guide prices the Mysterious Goggles at 100 without naming a currency, so the page does not quote a price.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot described hidden manholes that drop into underground secret bases and late-game items scattered across the island. No readable source describes either, so the page is rebuilt from the official address, the community code list and the furniture tables.',
    'The official article, the community showcase guide, the community code list and the community printer guide were all read on December 11, 2026.',
  ],
  sources: [
    NINTENDO_MULTIPLAYER,
    DEVELOPER_ISLAND_GUIDE,
    PUBLIC_ISLAND_CODES,
    PRINTER_GUIDE,
    SECURITY_CAMERA_ITEM,
  ],
  data_status_note:
    'Nintendo publishes only the developer Cloud Island address, so this guide is labelled community-confirmed. The wider address list, the expiry dates and the furniture tables come from community guides read on December 11, 2026.',
  related_pokedex: [
    'ninetales',
    'ceruledge',
    'armarouge',
    'beldum',
    'blastoise',
    'magneton',
    'magnezone',
    'porygon-z',
    'raboot',
    'cinderace',
    'tangela',
    'goodra',
    'pidgeot',
    'charizard',
    'bastiodon',
    'rampardos',
    'snorlax',
    'munchlax',
    'metagross',
    'gholdengo',
    'persian',
    'plusle',
    'minun',
  ],
}

// ---------------------------------------------------------------------------
// 4. Shiny hunting
// ---------------------------------------------------------------------------

const SHINY = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'Shiny Hunting in Pokemon Pokopia: Shinies or Unique Variants?',
  image_alt:
    'Pokemon Pokopia shiny hunting guide illustration: a pale Peakychu beside a moss covered Mosslax and a row of glowing favourite items',
  seo_title: 'Shiny Hunting in Pokemon Pokopia: Shinies or Variants?',
  seo_description:
    'Pokemon Pokopia has no random shiny system. Here is what shiny hunting means in the game: the unique Pokemon variants and the Shiny Stuff favourite category.',
  seo_keyword: 'pokemon pokopia shiny hunting',
  category: 'guides',
  answer:
    'Pokemon Pokopia has no random shiny system. The community overview states that the game does not feature the traditional shiny system from the mainline games, and instead a handful of Pokemon have unique appearances, such as Peakychu and Mosslax. The word shiny also survives in the item data, as the Shiny Stuff favourite category.',
  content: `The shortest honest answer is that there is nothing to hunt. The community overview page asks the question directly under the heading "Does Pokopia have shiny Pokemon?" and answers it plainly: "Pokopia does not feature the traditional shiny system from mainline Pokemon games. However, some Pokemon have unique appearances, such as Peakychu (a pale Pikachu) and Mosslax (a moss-covered Snorlax)."

That leaves two different things people mean when they say shiny, and it is worth keeping them apart.

The first is the unique variants, and Nintendo describes those itself. The official Discover page gives one line per character: Professor Tangrowth is "a vital guide", Peakychu is "an unusually pale Pikachu", Mosslax is a Snorlax "with moss grown all over" it and a flower swaying on its head, Smearguru "looks like quite the prolific painter", DJ Rotom "inhabits a mini stereo" and lives on CDs, and Chef Dente is a Greedent that stores kitchen tools all over its body and cooks for everyone. Each of those is a single named Pokemon, not a colour roll on a species.

The second is the item data. All 48 likes are grouped into seven categories in the favourites guide, one of which is Appearance, and the Shiny Stuff page is the Appearance category for the things that catch the light: a gaming fridge that Ice-type Pokemon seem to love, a luxury chair studded with gems, a Raichu sign whose neon light flashes, a gaming PC you can display photos on, a Nugget of pure gold and a small stage with working lights. The category page lists Shiny Stuff with a count of 58 and 78 matching items and foods, and it says plainly that the list is not complete and that unverified new items are excluded.

That last point is the practical method for the whole game. You do not grind for odds, you read what a Pokemon likes. Every Pokemon has a set of favourites that influences its mood and the bond you build with it, the flavour group covers the five tastes from sweet to dry, and the gift or placed item is what changes how a Pokemon feels in its habitat.

So the route that actually works in Pokemon Pokopia is a schedule rather than a grind. Events bring limited Pokemon that can disappear, request chains hand out moves and rewards that you only get once, and habitat milestones raise comfort and open the next tier of requests. If you want a Pokemon that only appears during an event, watch the event pages, and if you missed one, the community workaround guide shows how to rebuild the event habitat from photographed furniture so the Pokemon can be logged again.

What this page will not do is give you a rate to chase. There is no encounter table to reset, no probability to improve and no chain to grind, because there is no random shiny system in the game to improve.`,
  steps: [
    'Stop looking for an encounter table, because the community overview states that Pokemon Pokopia does not feature the traditional shiny system from the mainline games.',
    'Collect the unique variants instead, which are the Peakychu, the Mosslax, the Smearguru, the DJ Rotom and the Chef Dente described on the official Discover page.',
    'Read each Pokemon profile before you gift anything, because the favourite set on the profile is what decides the mood and the bond.',
    'Open the Shiny Stuff category when you are looking for the word shiny in the item data, since it is the Appearance group of the favourite list.',
    'Plan around events, requests and habitat milestones, because those are what actually add Pokemon to your log in this game.',
  ],
  recommended_setup: [
    'The favourites list open on the side, because matching a Pokemon one of its listed likes is what moves its comfort and your bond forward.',
    'An event calendar, because limited Pokemon only appear while their event runs.',
    'A comfortable habitat, since habitat progress is what unlocks the request chains that hand out moves and rewards.',
  ],
  common_mistakes: [
    'Resetting for odds that do not exist, because the game has no random shiny system and no encounter table to improve.',
    'Reading the Shiny Stuff favourite category as a shiny variant system, when it is a list of items and foods that Pokemon like.',
    'Treating a unique variant as a rare spawn, because Peakychu, Mosslax, Smearguru, DJ Rotom and Chef Dente are named characters with their own appearances.',
    'Ignoring requests and habitat milestones, which is where the collection progress in this game actually comes from.',
  ],
  faqs: [
    {
      question: 'Are there shiny Pokemon in Pokemon Pokopia?',
      answer:
        'No. No random shiny roll runs in the game according to the overview page, and none is documented anywhere else.',
    },
    {
      question: 'What is the closest thing to a shiny in Pokemon Pokopia?',
      answer:
        'A handful of unique Pokemon with their own appearance, such as Peakychu, Mosslax, Smearguru, DJ Rotom and Chef Dente, each described on the official Discover page.',
    },
    {
      question: 'What does Shiny Stuff mean then?',
      answer:
        'It is one of the in-game favourite groups, sitting in the Appearance category, and the community page lists the items and foods that match it.',
    },
    {
      question: 'How do I raise a Pokemon mood?',
      answer:
        'Match the item or food you offer to the likes listed on that Pokemon profile, because the favourite set is what influences its mood and your bond.',
    },
    {
      question: 'Is there any way to grind for a rare variant?',
      answer:
        'Not through encounter odds, because no random shiny system exists. Events, request chains and habitat milestones are the routes that add Pokemon to your log.',
    },
  ],
  confirmed_context: [
    'The community overview page carries the question "Does Pokopia have shiny Pokemon?" and the answer "Pokopia does not feature the traditional shiny system from mainline Pokemon games. However, some Pokemon have unique appearances, such as Peakychu (a pale Pikachu) and Mosslax (a moss-covered Snorlax)."',
    'The official Discover page describes Professor Tangrowth as "a vital guide", Peakychu as "an unusually pale Pikachu", Mosslax as a Snorlax with moss grown all over it and a flower swaying atop its head, Smearguru as looking like "quite the prolific painter", DJ Rotom as "a Rotom that inhabits a mini stereo" that lives on CDs, and Chef Dente as a Greedent that "likes to store kitchen tools all over its body".',
    'The community favourites guide states that every Pokemon has a set of favourites that influence its mood and the bond you build together, and that all 48 favourites are grouped into 7 categories.',
    'The community Shiny Stuff page lists the category under Appearance with a count of 58 and 78 matching items and foods, and states that the list is not complete and that unverified new items are excluded.',
    'The Shiny Stuff page lists a gaming fridge, a luxury chair, a gaming chair, a gaming bed, a gaming PC, a Nugget, a small stage, a Raichu sign, a mushroom streetlight, a town streetlight, a mushroom lamp, a plain lamp, a Poke Ball light and a berry table lamp among the matching items.',
  ],
  editorial_limits: [
    'Nintendo publishes the characters on the Discover page but no statement about a shiny system, so the no-shiny-system statement comes from the community overview and the page is labelled community-confirmed.',
    'The Shiny Stuff page states that its list of matched items and foods is not complete, so the page does not present the category as exhaustive.',
    'No source gives a spawn rate or a percentage for any Pokemon, so the page quotes none.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot gave a one in 4096 chance, compared shiny hunting with the mainline games, and described a Professor Tangrowth appearance that the official page does not mention. The rewrite drops the invented rate and keeps only what the official and community pages say.',
    'The official Discover page and the community pages behind this guide were read on December 11, 2026.',
  ],
  sources: [POKOPIA_OVERVIEW, OFFICIAL_DISCOVER, SHINY_STUFF_FAVORITES, FAVORITES_GUIDE],
  data_status_note:
    'Nintendo publishes the characters but no statement about a shiny system, so this guide is labelled community-confirmed. The no-shiny-system statement and the favourite category lists come from community pages read on December 11, 2026.',
  related_pokedex: ['pikachu', 'snorlax', 'smeargle', 'stereo-rotom', 'tangrowth'],
}

const PAGES = [
  { slug: 'how-to-get-shiny-pearls-in-bubbly-basin', guide: PEARLS },
  { slug: 'how-to-use-security-cameras', guide: CAMERAS },
  { slug: 'cloud-islands-secret-developer-island-exploration', guide: ISLAND_CODES },
  { slug: 'shiny-hunting', guide: SHINY },
]

// ---------------------------------------------------------------------------
// validation and write
// ---------------------------------------------------------------------------

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Pearls, cameras, island codes and shiny release aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const guidesPath = path.join(root, 'src', 'data', 'guides.json')
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const verifiedPokedex = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-verified.json'), 'utf8'),
)
const knownSlugs = new Set(verifiedPokedex.pokemon.map((entry) => entry.slug))
const verifiedNames = verifiedPokedex.pokemon.map((entry) => ({
  name: entry.name,
  slug: entry.slug,
}))

const problems = []

for (const page of PAGES) {
  const guide = page.guide
  const record = guides.find((item) => item.slug === page.slug)
  if (!record) {
    problems.push(`${page.slug} is missing from src/data/guides.json`)
    continue
  }
  const status = String(record.data_status || '').toLowerCase()
  if (!status.includes('community guide copy') && !status.includes('community source guide')) {
    problems.push(`${page.slug} has data_status "${record.data_status}", expected a community guide copy`)
  }

  const answerWords = wordCount(guide.answer)
  if (answerWords < 30 || answerWords > 80) {
    problems.push(`${page.slug}: answer is ${answerWords} words, expected 30-80`)
  }
  const contentWords = wordCount(guide.content)
  if (contentWords < 250) problems.push(`${page.slug}: content is ${contentWords} words, expected at least 250`)
  if (!/pokemon pokopia/i.test(`${guide.title} ${guide.seo_title}`)) {
    problems.push(`${page.slug}: the keyword head "pokemon pokopia" is missing from the title and seo_title`)
  }
  const opening = `${guide.answer} ${guide.content}`.split(/\s+/).slice(0, 100).join(' ')
  if (!/pokemon pokopia/i.test(opening)) {
    problems.push(`${page.slug}: the keyword head "pokemon pokopia" is missing from the first 100 words`)
  }
  if (guide.seo_title.length > 70) problems.push(`${page.slug}: seo_title is ${guide.seo_title.length} characters, too long`)
  if (guide.seo_title.length < 25) problems.push(`${page.slug}: seo_title is only ${guide.seo_title.length} characters`)
  const descriptionLength = guide.seo_description.length
  if (descriptionLength < 55 || descriptionLength > 160) {
    problems.push(`${page.slug}: seo_description is ${descriptionLength} characters, expected 55-160`)
  }
  if (guide.steps.length < 3) problems.push(`${page.slug}: fewer than 3 steps`)
  if (guide.faqs.length < 3) problems.push(`${page.slug}: fewer than 3 FAQs`)
  guide.faqs.forEach((faq, index) => {
    if (wordCount(faq.answer) < 10) problems.push(`${page.slug}: FAQ ${index + 1} answer is under 10 words`)
    if (faq.answer.trim() === guide.answer.trim()) problems.push(`${page.slug}: FAQ ${index + 1} repeats the answer block`)
  })
  if (guide.related_pokedex.length < 2) problems.push(`${page.slug}: fewer than 2 verified Pokedex links`)
  guide.related_pokedex.forEach((slug) => {
    if (!knownSlugs.has(slug)) problems.push(`${page.slug}: related_pokedex entry "${slug}" is not in the verified Pokedex`)
  })

  const prose = `${guide.answer} ${guide.content} ${guide.steps.join(' ')} ${guide.faqs
    .map((faq) => `${faq.question} ${faq.answer}`)
    .join(' ')}`
  const linked = new Set(guide.related_pokedex)
  const unlinked = verifiedNames.filter((entry) => {
    if (linked.has(entry.slug)) return false
    const escaped = entry.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`\\b${escaped}\\b`, 'i').test(prose)
  })
  if (unlinked.length > 2) {
    problems.push(
      `${page.slug}: names ${unlinked.length} unlinked verified Pokemon (${unlinked.map((entry) => entry.name).join(', ')})`,
    )
  }

  if (!/guide$/i.test(guide.data_status)) problems.push(`${page.slug}: data_status does not end in "guide"`)
  if (guide.data_status_note.length < 60) problems.push(`${page.slug}: data_status_note is shorter than 60 characters`)
  if (!guide.game_version) problems.push(`${page.slug}: game_version is missing`)
  if (!Array.isArray(guide.recommended_setup) || guide.recommended_setup.length === 0) {
    problems.push(`${page.slug}: recommended_setup is empty`)
  }
  if (!Array.isArray(guide.common_mistakes) || guide.common_mistakes.length === 0) {
    problems.push(`${page.slug}: common_mistakes is empty`)
  }
  if (guide.confirmed_context.length === 0) problems.push(`${page.slug}: confirmed_context is empty`)
  if (guide.editorial_limits.length === 0) problems.push(`${page.slug}: editorial_limits is empty`)
  if (guide.source_notes.length === 0) problems.push(`${page.slug}: source_notes is empty`)
  if (guide.sources.length === 0) problems.push(`${page.slug}: no sources`)
  guide.sources.forEach((item) => {
    if (!/^https?:\/\//.test(item.url)) problems.push(`${page.slug}: source "${item.label}" is not an HTTP(S) URL`)
  })

  const keywordOwner = guides.find(
    (item) => item.slug !== page.slug && item.seo_keyword === guide.seo_keyword,
  )
  if (keywordOwner) problems.push(`${page.slug}: seo_keyword is already used by ${keywordOwner.slug}`)

  const titleWords = guide.title.toLowerCase().match(/[a-z0-9]+/g) || []
  const repeatedTitleWord = titleWords.find((word, index) => word.length > 2 && titleWords[index + 1] === word)
  if (repeatedTitleWord) problems.push(`${page.slug}: title repeats the word "${repeatedTitleWord}"`)
}

fail(problems)

const released = {}
for (const page of PAGES) {
  const record = guides.find((item) => item.slug === page.slug)
  released[page.slug] = {
    ...record,
    ...page.guide,
    index_status: 'indexable',
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    image_rights_status: 'site_original',
    image_rights_reviewed_at: REVIEW_DATE,
    image_usage_basis: 'site-owned original work',
    image_original_media: '',
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    published_at: REVIEW_DATE,
    updated_at: REVIEW_DATE,
    verified_at: REVIEW_DATE,
  }
}

const nextGuides = guides.map((item) => released[item.slug] || item)
fs.writeFileSync(guidesPath, `${JSON.stringify(nextGuides, null, 2)}\n`)

for (const page of PAGES) {
  console.log(
    `Released ${page.slug}: ${wordCount(page.guide.content)} words, ${page.guide.faqs.length} FAQs, ${page.guide.related_pokedex.length} Pokedex links.`,
  )
}
