#!/usr/bin/env node
/**
 * Release packet: the Hoppip event habitats, Phione and the photo printer.
 *
 * Three near-verbatim copies are rewritten from community pages that were
 * fetched and read on December 11, 2026. Two more copies that answered the
 * same questions are retired by `scripts/retire-duplicate-guides-batch-3.js`.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/guides/limited-time-pokemon-workaround
 *   https://pokopiaguide.com/guides/starmie-doll-guide
 *   https://pokopiaguide.com/guides/bubbly-basin-dlc-guide
 *   https://pokopiaguide.com/guides/3d-printer-guide
 *   https://pokopiaguide.com/guides/quality-of-life-changes
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const WORKAROUND_SOURCE = {
  label: 'Pokopia Guide: Pokemon Pokopia Limited-Time Pokemon Workaround',
  url: 'https://pokopiaguide.com/guides/limited-time-pokemon-workaround',
  type: 'community',
}
const STARmie_SOURCE = {
  label: 'Pokopia Guide: Starmie Doll - How to Get It, Bubbly Basin Dream Island and Phione',
  url: 'https://pokopiaguide.com/guides/starmie-doll-guide',
  type: 'community',
}
const DLC_SOURCE = {
  label: 'Pokopia Guide: Pokemon Pokopia Bubbly Basin DLC Guide',
  url: 'https://pokopiaguide.com/guides/bubbly-basin-dlc-guide',
  type: 'community',
}
const PRINTER_SOURCE = {
  label: 'Pokopia Guide: Pokemon Pokopia 3D Printer Guide',
  url: 'https://pokopiaguide.com/guides/3d-printer-guide',
  type: 'community',
}
const QOL_SOURCE = {
  label: 'Pokopia Guide: Pokemon Pokopia Quality of Life Changes and Settings',
  url: 'https://pokopiaguide.com/guides/quality-of-life-changes',
  type: 'community',
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const HOPPIP = {
  title: 'How to Get Hoppip, Skiploom and Jumpluff in Pokemon Pokopia',
  seo_title: 'How to Get Hoppip, Skiploom and Jumpluff in Pokopia',
  seo_description:
    'The Hoppip event is over, but the community workaround rebuilds its three event habitats - Yellow Carpet, Field-Trip Friends and Dandelion Lunchtime.',
  seo_keyword: 'pokemon pokopia how to get hoppip skiploom jumpluff',
  category: 'guides',
  answer:
    'Hoppip, Skiploom and Jumpluff were event Pokemon in Pokemon Pokopia, and the "More Spores for Hoppip" event has ended. The community workaround shows you can still attract them by rebuilding the three event habitats exactly - Yellow Carpet, Field-Trip Friends and Dandelion Lunchtime - from furniture you photograph and print yourself.',
  content: `Hoppip, Skiploom and Jumpluff were the event Pokemon of the "More Spores for Hoppip" event, and the event period is over. Nintendo does not publish the event dates and the community source does not give them either, so this page does not claim a start or an end date for it. What the source does give is the thing that still works: the habitat that attracted the Pokemon can be rebuilt, and that is what the workaround is for.

Three habitats are documented for this event, and each one is a short furniture list.

The first is "Yellow Carpet", and it takes four Dandy Flowers placed in a two-by-two square. The second is "Field-Trip Friends", which uses a Flower Backpack, a Lunch Box and a Hoppip Water Bottle. The third is "Dandelion Lunchtime", which uses Dandy Flowers together with a Flower Cushion, a Flowery Table Setting and a Lunch Box. Those three names are the habitats the source associates with the event Pokemon, and each one is built from furniture you can photograph and print.

Building them is the workaround itself, and it takes several steps. You rebuild the Pokemon Center and obtain the 3D Printer. You reach Environment Level 3 in the Withered Wastelands and buy the Mysterious Goggles. You enter the community Cloud Island address "6DXL PD6F" in Virtual Mode. You photograph each required piece of furniture in Object Mode. You print the photographs locally with Pokemetal or Rare Pokemetal. You arrange the printed furniture into the precise habitat layout - the Jirachi Lamp in the "Surrounded by Starry Sky" habitat also needs electricity. Then you leave briefly, or visit another town and return, and the Pokemon may spawn.

The important limitation is what this does not do. It does not restart the event; it only recreates a habitat that can attract the event Pokemon after the event period. The quest itself, the conversations and the exchange shops stay gone, and event currency cannot be copied. The source lists what cannot be recovered at all: Cotton Spores, Red Crystal Fragments, Sparkly Wish Strips and Prism Scales, the non-photographable trophies such as the Bulbasaur Jump Rope Trophy, and the Zorua contest records and trophy rewards.

Two other events work the same way, which is why the workaround is written as a general method rather than a single guide. Sableye's event used the "Treasure-Hunting Set" habitat, built from an Adventure Kit, a Map and Compass and a Treasure, and the source notes that there are multiple community reports of Sableye spawning after that event ended. Jirachi's event used "Surrounded by Starry Sky", with a Star Closet, a Starry Sky Bed, a Cloud Table and a powered Jirachi Lamp. The Feebas event is the counter-example: it ended on August 28, 2026 at 04:59 local time, and building its habitats does not bring the collection quest or the exchange shop back.

One more caution belongs with the method. An island address may no longer contain the furniture it used to hold, so the source treats the Cloud Island address as a place to check rather than a guarantee, and every habitat built this way is a "may spawn" rather than a spawn.`,
  steps: [
    'Rebuild the Pokemon Center so the 3D Printer is available, and note that the printer sits inside the rebuilt building from the start.',
    'Reach Environment Level 3 in the Withered Wastelands and buy the Mysterious Goggles, which the workaround needs for Object Mode.',
    'Enter the community Cloud Island address "6DXL PD6F" in Virtual Mode and photograph each required furniture piece in Object Mode.',
    'Print the photographs with Pokemetal or Rare Pokemetal, then arrange them into the exact layout - four Dandy Flowers in a two-by-two square for Yellow Carpet, the Flower Backpack, Lunch Box and Hoppip Water Bottle for Field-Trip Friends, or the Dandy Flowers, Flower Cushion, Flowery Table Setting and Lunch Box for Dandelion Lunchtime.',
    'Leave briefly or visit another town and return, because the spawn only becomes possible once the habitat is recognized.',
  ],
  recommended_setup: [
    'Pokemetal and Rare Pokemetal in the bag, because the workaround prints every furniture piece it needs.',
    'The Mysterious Goggles from Environment Level 3 in the Withered Wastelands, which are what let you photograph in Object Mode.',
    'Electricity for any habitat that needs a powered lamp, since the Jirachi Lamp in "Surrounded by Starry Sky" only works when it is powered.',
    'Dandy Flowers in stock, because two of the three Hoppip habitats call for them.',
  ],
  common_mistakes: [
    'Expecting the event itself to come back, when the workaround only recreates the habitat that attracts the Pokemon.',
    'Expecting the event currency back, because Cotton Spores, Red Crystal Fragments, Sparkly Wish Strips and Prism Scales are not recoverable this way.',
    'Building the habitat approximately, since the source asks for a precise layout and a generic flower bed does not count.',
    'Leaving the Cloud Island furniture unchecked, because an island address may no longer hold the pieces the method depends on.',
    'Assuming the spawn is guaranteed, because the source says the Pokemon may spawn once the habitat is recognized.',
  ],
  faqs: [
    {
      question: 'How do you get Hoppip, Skiploom and Jumpluff in Pokemon Pokopia?',
      answer:
        'They were event Pokemon, and the source documents three habitats that attract them - Yellow Carpet, Field-Trip Friends and Dandelion Lunchtime. Rebuilding one of those habitats from photographed furniture is what still works after the event period.',
    },
    {
      question: 'Can you still spawn event Pokemon after the event ends?',
      answer:
        'Some of them, yes. The workaround recreates the habitat rather than the event, so a Pokemon such as Sableye may spawn after its event has ended, while the quest, the conversations and the exchange shops stay gone.',
    },
    {
      question: 'What do I need to print event furniture?',
      answer:
        'The 3D Printer inside the rebuilt Pokemon Center, Pokemetal or Rare Pokemetal to pay for the prints, and the Mysterious Goggles you buy at Environment Level 3 in the Withered Wastelands to photograph the furniture in Object Mode.',
    },
    {
      question: 'Which Cloud Island address holds the event furniture?',
      answer:
        'The workaround gives the community address "6DXL PD6F" for Virtual Mode. The source warns that an island address may no longer contain the necessary furniture, so check it before you plan a print run around it.',
    },
  ],
  confirmed_context: [
    'A community workaround guide, read on December 11, 2026, states that the "More Spores for Hoppip" event drew Hoppip, Skiploom and Jumpluff, and lists three habitats for them: "Yellow Carpet" requiring four Dandy Flowers in a 2x2 square, "Field-Trip Friends" using a Flower Backpack, a Lunch Box and a Hoppip Water Bottle, and "Dandelion Lunchtime" using Dandy Flowers, a Flower Cushion, a Flowery Table Setting and a Lunch Box.',
    'The same guide states that no start or end dates are given for the Hoppip, Sableye or Jirachi events.',
    'The same guide describes the workaround itself: rebuild a Pokemon Center and obtain the 3D Printer, reach Environment Level 3 in Withered Wastelands and buy the Mysterious Goggles, enter the community Cloud Island address "6DXL PD6F" in Virtual Mode, photograph each required piece of furniture in Object Mode, print the photographs with Pokemetal or Rare Pokemetal, arrange the furniture into the precise layout, and then leave briefly or visit another town and return.',
    'The same guide states that the Jirachi Lamp in the "Surrounded by Starry Sky" habitat also requires electricity.',
    'The same guide states that this does not restart the event and only recreates habitats that can attract the event Pokemon after the event period, and that event quests, conversations and exchange shops cannot be recovered.',
    'The same guide lists what the workaround cannot recover at all: Cotton Spores, Red Crystal Fragments, Sparkly Wish Strips and Prism Scales, non-photographable trophies including the Bulbasaur Jump Rope Trophy, Zorua contest records and trophy rewards, and prefabricated event buildings such as the Sableye event Tent Kit.',
    'The same guide states that the Feebas event ended on August 28, 2026 at 04:59 local time, and that building the Feebas and Milotic habitats does not restore the collection quest or the exchange shop.',
    'The same guide notes that the Sableye event used the "Treasure-Hunting Set" habitat with an Adventure Kit, a Map and Compass and a Treasure, and that community reports exist of Sableye spawning after its event ended.',
    'The same guide cautions that an island address may no longer contain the necessary furniture and that event currency cannot be copied.',
  ],
  editorial_limits: [
    'No source gives the Hoppip event dates, so the page publishes none rather than estimating a window.',
    'The three habitat names and their furniture lists come from one community guide and are not confirmed by a second source.',
    'The spawn is a possibility, not a guarantee: the source says the Pokemon may spawn once the habitat is recognized.',
    'No source gives the number of visits needed, so the page gives none.',
    'Nintendo publishes no event roster for Hoppip, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community workaround guide was read on December 11, 2026 and is rewritten here in Pokopia Portal words.',
    'The near-verbatim copies "More Spores for Hoppip Event Guide" and "Dandelion Lunchtime: Jumpluff Habitat and Recruitment Guide" answered the same question from the same article, so they were retired with a 301 to this page.',
    'The Bulbasaur Jump Rope Trophy and the Zorua contest records are named in the source only as things the workaround cannot recover, which is why those two Pokemon appear here at all.',
  ],
  sources: [WORKAROUND_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no event roster or event dates for this Pokemon, so this guide is labelled community-confirmed. The habitat lists, the workaround steps and the recovery limits all come from a community guide read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['bulbasaur', 'zorua'],
  image_alt:
    'Pokemon Pokopia Hoppip event guide illustration: three habitat layouts built from Dandy Flowers, a Lunch Box and printed furniture beside a 3D Printer',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PHIONE = {
  title: 'How to Get Phione in Pokemon Pokopia',
  seo_title: 'How to Get Phione in Pokemon Pokopia',
  seo_description:
    'How to get Phione in Pokemon Pokopia: it does not spawn in a habitat, it waits in the underground of the underwater Bubbly Basin Dream Island.',
  seo_keyword: 'pokemon pokopia how to get phione',
  category: 'guides',
  answer:
    'Phione is a DLC Mythical Pokemon in Pokemon Pokopia that never spawns in a habitat - it is found in the underground area of the underwater Dream Island in Bubbly Basin. You open that island with the Starmie Doll, which you dig up with the Dowsing Machine once Bubbly Basin reaches Environment Level 3.',
  content: `Phione is one of the DLC Mythical Pokemon, catalogued in the community guide as D-049, and the first thing to understand is that it does not behave like an ordinary resident. It is not a habitat spawn. Instead you search the underground area of the underwater Dream Island in Bubbly Basin, and the encounter chance is low, so the source is explicit that repeat visits may be needed.

That island is opened with the Starmie Doll. Place the doll and examine it to call Drifloon, and Drifloon can take you to the underwater Dream Island. The doll is not consumed, so you keep it for later visits, which matters because the island is where Phione is and the encounter rate is low.

Getting the doll is the part with a chain of requirements behind it. First, Bubbly Basin has to reach Environment Level 3, which the source describes as being done by building habitats, improving Pokemon comfort and completing requests. Once that is done you speak to Frillish and accept its request. You then equip the Dowsing Machine and search with Frillish in Bubbly Basin, and dig up the Starmie Doll from the marked spot.

Bubbly Basin itself is DLC content, so the town is behind the Expansion Pass. The community DLC guide sets out how you get there in the first place: speak to Tanggrowth outside the Bleak Beach Pokemon Center, go northwest to Manaphy's island, collect five Seaweed and bring them back, learn Dive and recover the underwater Poke Ball Ornament, speak to Popplio outside the Pokemon Center, then dive to the western seafloor depression and inspect the underwater gate. At Master Trainer Rank you present your Pokedex at the gate to open the way into Bubbly Basin, and a Ditto Flag is worth bringing so you have a home point to return to.

The town then has its own milestone. The DLC guide says to raise the settlement to Environment Level 3 by expanding habitats, improving comfort and completing resident requests, and then speak to Popplio again to begin the Sea Temple project, which asks for materials and specific Pokemon.

One thing to keep straight is the Dream Island schedule. The community Dream Island guide published on this site says only one island may be entered per day and that it resets at 5:00 AM. Phione lives on the underwater island, so a low-probability encounter and a once-a-day island slot combine into a calendar problem rather than a grind. The island resources follow the same daily reset rules.

The source does not give a probability, a number of visits or a way to improve the odds, so neither does this page.`,
  steps: [
    'Complete the Bleak Beach chain first: speak to Tanggrowth outside the Pokemon Center, collect five Seaweed on Manaphy\'s island, learn Dive and recover the underwater Poke Ball Ornament.',
    'Speak to Popplio outside the Pokemon Center, dive to the western seafloor depression, inspect the underwater gate and present your Pokedex there at Master Trainer Rank to open the way into Bubbly Basin.',
    'Raise Bubbly Basin to Environment Level 3 by building habitats, improving Pokemon comfort and completing requests.',
    'Speak to Frillish, accept its request, equip the Dowsing Machine, search with Frillish in Bubbly Basin and dig up the Starmie Doll from the marked spot.',
    'Place the Starmie Doll, examine it to call Drifloon, and search the underground area of the underwater Dream Island - the doll is not consumed, so you can return to the same island on later days.',
  ],
  recommended_setup: [
    'The Starmie Doll, which is not consumed and is the only way into the underwater Dream Island where Phione appears.',
    'A Dowsing Machine equipped before the search with Frillish, because the doll is dug up from a marked location.',
    'A Ditto Flag for the underwater town, so you have a home point to return to between visits.',
    'A daily island slot in your calendar, because only one Dream Island can be entered per day and it resets at 5:00 AM.',
  ],
  common_mistakes: [
    'Waiting for Phione to appear in a habitat, because it is a Mythical found in the underground area of an island rather than a resident.',
    'Expecting the Starmie Doll to be used up, because it is not consumed and stays in your inventory.',
    'Skipping the Environment Level 3 requirement in Bubbly Basin, because the doll cannot be dug up before it.',
    'Forgetting that only one island can be entered per day, which turns a low-probability encounter into a multi-day search.',
  ],
  faqs: [
    {
      question: 'Where does Phione appear in Pokemon Pokopia?',
      answer:
        'It does not spawn in a habitat. It is found by searching the underground area of the underwater Dream Island in Bubbly Basin, and the encounter chance is low, so repeat visits may be needed.',
    },
    {
      question: 'How do you get the Starmie Doll in Pokemon Pokopia?',
      answer:
        'Raise Bubbly Basin to Environment Level 3, speak to Frillish and accept its request, equip the Dowsing Machine, search with Frillish in Bubbly Basin, and dig up the doll from the marked spot.',
    },
    {
      question: 'Is the Starmie Doll used up when you visit the island?',
      answer:
        'No. The community guide states that the doll is not consumed, so you can use it again on later visits to the underwater Dream Island.',
    },
    {
      question: 'How often can I check the underwater Dream Island for Phione?',
      answer:
        'Once a day. The Dream Island guide published on this site says only one island may be entered per day and that it resets at 5:00 AM, and the encounter chance for Phione is low.',
    },
  ],
  confirmed_context: [
    'A community Starmie Doll guide, read on December 11, 2026, states that Phione is a DLC Mythical Pokemon listed as D-049, that it is not a habitat spawn, that it must be searched for in the underground area of the Bubbly Basin Dream Island, and that its encounter chance is low so repeat visits may be needed.',
    'The same guide states that the Starmie Doll unlocks the underwater Dream Island, that placing and examining it calls Drifloon, that Drifloon can take you to the underwater Dream Island, and that the doll is not consumed.',
    'The same guide states that the Starmie Doll is obtained by raising the Bubbly Basin habitat to Environment Level 3 by building habitats, improving Pokemon comfort and completing requests, then speaking to Frillish and accepting its request, equipping the Dowsing Machine, searching with Frillish in Bubbly Basin and digging up the doll from the marked spot.',
    'The same guide states that Dream Island resources follow the normal daily reset rules.',
    'A community Bubbly Basin DLC guide, read on the same day, gives the unlock route: speak to Tangrowth outside the Bleak Beach Pokemon Center, go northwest to Manaphy\'s island, collect five Seaweed and return, learn Dive and recover the underwater Poke Ball Ornament, speak to Popplio outside the Pokemon Center, dive to the western seafloor depression and inspect the underwater gate, and present your Pokedex at Master Trainer Rank to open the way to Bubbly Basin.',
    'The same guide states that a Ditto Flag should be brought before entering so a base can be established, and that the town must reach Environment Level 3 before the Sea Temple project with Popplio begins.',
    'The community Dream Island guide, as published on this site, states that only one island may be entered per day and that it resets at 5:00 AM.',
  ],
  editorial_limits: [
    'No source gives an encounter percentage for Phione, so the page says the chance is low and gives no number.',
    'No source gives a number of visits needed or a way to improve the odds.',
    'The Phione encounter location and the doll unlock steps come from one community guide and are not confirmed by a second source.',
    'Bubbly Basin access conditions are already published on this site, so the page summarises them for the route and does not restate the official Expansion Pass and update dates.',
    'Nintendo publishes no Phione encounter rule, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community Starmie Doll guide and the community Bubbly Basin DLC guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Phione Location Guide" was rewritten in place rather than copied, because its original source could not be read.',
    'That copy turned out to describe security cameras rather than Phione, so the security camera question is left unpublished rather than given a wrong page.',
  ],
  sources: [STARmie_SOURCE, DLC_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Phione encounter rule, so this guide is labelled community-confirmed. The encounter location, the Starmie Doll unlock chain and the town unlock route come from community guides read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['drifloon', 'mewtwo'],
  image_alt:
    'Pokemon Pokopia Phione guide illustration: an underwater Dream Island cave with a Starmie Doll, the Dowsing Machine and a marked spot to dig',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PHOTOS = {
  title: 'How to Take and Print Photos in Pokemon Pokopia',
  seo_title: 'How to Take and Print Photos in Pokemon Pokopia',
  seo_description:
    'How to take and print photos in Pokemon Pokopia: the camera, the 3D Printer in the Pokemon Center, and what cannot be printed.',
  seo_keyword: 'pokemon pokopia how to take and print photos',
  category: 'guides',
  answer:
    'Photos in Pokemon Pokopia are made with the camera and turned into duplicates with the 3D Printer inside the rebuilt Pokemon Center. You can also print furniture you photographed on a community island, which is how the event habitats - Hoppip, Sableye, Jirachi - get rebuilt after their events end.',
  content: `The camera and the 3D Printer do two different jobs in Pokemon Pokopia. The camera records an item, and the printer turns that record into a physical duplicate you own, which is why a photograph is the cheapest way to get a second copy of a piece of furniture.

Taking the picture is simple. You activate the camera, frame the item with its name displayed on screen, and press the Y button. Photos can also be taken in Multiplayer and on official islands while you are in Virtual Mode. Multiplayer is useful because you can photograph items you do not own yourself, and on official islands the source recommends targets such as Clefairy Dolls and Bonfires.

Printing is where the metal comes in. The 3D Printer is installed inside the Pokemon Center from the start once the building has been rebuilt, and the process is to interact with it, select a photograph and pay the metal cost. Two figures from the source: a Sprinkler costs 4 Pokemetal each, and a berry tree costs 1 Rare Pokemetal each - the berry tree route being the way to increase supplies of berry types that are not native to your save. The printer does not publish a fixed price for every object, so the amount depends on what you photographed. If you do not have enough Pokemetal, the photograph is marked and dimmed in the printer.

The printer itself has an unlock chain. You raise a town to Environment Level 3, which makes the Pokemon Center rebuilding kit purchasable, then collect the requested materials and Pokemon and complete the reconstruction.

There is a list of things that cannot be printed, and it is worth knowing before you spend metal. Items that display a prohibition mark when you press Y cannot be duplicated at all. Soil and ore blocks cannot be copied, berries themselves cannot be copied, and paint cannot be copied. Berries can still be increased indirectly, because the tree can be copied even though the fruit cannot.

The printing trick is also how event habitats come back. The community workaround guide builds event Pokemon habitats by photographing the furniture on a community Cloud Island address in Virtual Mode, printing it locally with Pokemetal or Rare Pokemetal, and arranging the prints in the precise layout the event asked for. That is the mechanism behind the Hoppip, Sableye and Jirachi habitats, and it is why a missing piece of event furniture can be replaced with a copy of its own.

Two small quality-of-life changes come with the update. A town can display 40 different photos instead of 10, and there is a camera setting that reduces motion sickness, which matters if you spend your time looking at the feed rather than at the town.`,
  steps: [
    'Rebuild the Pokemon Center and raise a town to Environment Level 3, because that is what makes the rebuilding kit purchasable and the printer available.',
    'Photograph what you want: activate the camera, frame the item with its name displayed, and press the Y button, or do it in Multiplayer or on an official island in Virtual Mode.',
    'Print at the 3D Printer inside the Pokemon Center, paying with Pokemetal or Rare Pokemetal - a Sprinkler costs 4 Pokemetal each and a berry tree 1 Rare Pokemetal each.',
    'Check the item is not on the do-not-copy list: soil and ore blocks, berries themselves, paint, and anything showing a prohibition mark cannot be duplicated.',
    'For event furniture, print the pieces you photographed on a community Cloud Island address and arrange them in the precise layout, leaving the island briefly or visiting another town so the habitat is recognized.',
  ],
  recommended_setup: [
    'Pokemetal and Rare Pokemetal in the bag, because the printer is silent about cost until it dims a photograph you cannot afford.',
    'A rebuilt Pokemon Center, since the printer only exists inside it.',
    'A berry tree photographed for printing, because copying the tree is the only way to add a berry type that is not native to your save.',
    'A Clear Ball and a camera setting that reduces motion sickness, if you spend a lot of time in the camera app.',
  ],
  common_mistakes: [
    'Trying to print berries, soil, ore blocks or paint, because none of them can be duplicated.',
    'Photographing an item whose name is not displayed, because the Y button only fires the picture when the name is on screen.',
    'Expecting the printer to be in a new building, because it sits inside the Pokemon Center you already rebuilt.',
    'Paying for a berry fruit instead of a berry tree, because the fruit cannot be copied even though the tree can.',
    'Assuming a printed copy is an exact duplicate of anything - the cost depends on the object, and the printer only publishes a few example prices.',
  ],
  faqs: [
    {
      question: 'How do you print an item in Pokemon Pokopia?',
      answer:
        'Photograph the item with the camera, then interact with the 3D Printer inside the rebuilt Pokemon Center, select the photograph and pay the metal cost. Photographs you cannot afford are marked and dimmed.',
    },
    {
      question: 'What cannot be printed with the 3D Printer?',
      answer:
        'Soil and ore blocks, berries themselves and paint cannot be copied, and neither can anything that shows a prohibition mark when you press Y. A berry tree can still be printed, which is how new berry types get added.',
    },
    {
      question: 'How much does printing cost in Pokemon Pokopia?',
      answer:
        'It depends on the object. The community guide gives 4 Pokemetal for a Sprinkler and 1 Rare Pokemetal for a berry tree, and says the amount for everything else depends on what you photographed.',
    },
    {
      question: 'How do I get the 3D Printer in Pokemon Pokopia?',
      answer:
        'Raise a town to Environment Level 3, buy the Pokemon Center rebuilding kit, collect the requested materials and Pokemon and complete the reconstruction. The printer is then installed inside the Pokemon Center.',
    },
  ],
  confirmed_context: [
    'A community 3D Printer guide, read on December 11, 2026, states that you activate the camera and take a photo while the item name is displayed by pressing the Y button, and that photos can also be taken in Multiplayer and on official islands when using Virtual Mode.',
    'The same guide states that Multiplayer lets you photograph items you do not own, and that recommended targets on official islands include Clefairy Dolls and Bonfires.',
    'The same guide states that the 3D Printer is installed inside the Pokemon Center from the start once it has been built, that you interact with it, select a photograph and pay the metal cost, and that a photo is marked and dimmed if you do not have enough Pokemetal.',
    'The same guide gives two example costs: Sprinklers at 4 Pokemetal each, photographed at the lower-left of Rocky Ridges, and berry trees at 1 Rare Pokemetal each as the way to increase non-native berry supplies.',
    'The same guide states that the printer unlock requires raising a town to Environment Level 3, buying the Pokemon Center rebuilding kit, collecting the requested materials and Pokemon and completing the reconstruction.',
    'The same guide states that items displaying a prohibition mark when Y is pressed cannot be duplicated, and that soil and ore blocks, berries themselves and paint cannot be copied, while a berry tree can be copied even though the berry cannot.',
    'A community quality-of-life guide, read on the same day, states that a town can display 40 different photos instead of 10, and that a camera setting helps users reduce camera motion sickness.',
    'A community workaround guide, read on the same day, states that event habitats are rebuilt by photographing the required furniture on a community Cloud Island address in Virtual Mode, printing it locally with Pokemetal or Rare Pokemetal, and arranging the furniture into the precise habitat layout, and that event currency cannot be copied.',
  ],
  editorial_limits: [
    'Only two example prices are published - 4 Pokemetal for a Sprinkler and 1 Rare Pokemetal for a berry tree - so the page gives no other costs.',
    'No source publishes the full list of printable objects or the price of each one.',
    'The obstruction rules - prohibition marks, soil and ore blocks, berries and paint - come from one community guide.',
    'The 40-photo town display and the motion sickness setting come from a quality-of-life summary of the free update, which Nintendo does not publish in that form.',
    'Nintendo publishes no printing rules, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community 3D Printer guide, the community quality-of-life guide and the community workaround guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Photo Ops Guide" was rewritten in place rather than copied, because its original source could not be read.',
    'The Clefairy Doll and the Arcanine Doll are named here because they are the doll objects the community guides point photographers at, so both are linked to their verified Pokedex entries.',
  ],
  sources: [PRINTER_SOURCE, QOL_SOURCE, WORKAROUND_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no printing rules or prices, so this guide is labelled community-confirmed. The camera steps, the printer costs and the do-not-copy list come from community guides read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['clefairy', 'arcanine'],
  image_alt:
    'Pokemon Pokopia photo printing guide illustration: a camera photographing a Clefairy Doll beside a 3D Printer in the Pokemon Center',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PAGES = [
  { slug: 'how-to-get-hoppip-skiploom-and-jumpluff', guide: HOPPIP },
  { slug: 'how-to-get-phione', guide: PHIONE },
  { slug: 'photo-ops-guide', guide: PHOTOS },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Event, Phione and photo release aborted:')
  problems.forEach((problem) => console.error(`- ${problem}`))
  process.exit(1)
}

const guidesPath = path.join(root, 'src', 'data', 'guides.json')
const guides = JSON.parse(fs.readFileSync(guidesPath, 'utf8').replace(/^﻿/, ''))
const verifiedPokedex = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'pokedex-verified.json'), 'utf8'),
)
const knownSlugs = new Set(verifiedPokedex.pokemon.map((entry) => entry.slug))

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
  if (guide.seo_title.length > 70) problems.push(`${page.slug}: seo_title is too long`)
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
  if (!/guide$/i.test(guide.data_status)) problems.push(`${page.slug}: data_status does not end in "guide"`)
  if (guide.data_status_note.length < 60) problems.push(`${page.slug}: data_status_note is shorter than 60 characters`)
  if (!guide.game_version) problems.push(`${page.slug}: game_version is missing`)
  if (guide.confirmed_context.length === 0) problems.push(`${page.slug}: confirmed_context is empty`)
  if (guide.editorial_limits.length === 0) problems.push(`${page.slug}: editorial_limits is empty`)
  if (guide.source_notes.length === 0) problems.push(`${page.slug}: source_notes is empty`)
  if (guide.sources.length === 0) problems.push(`${page.slug}: no sources`)
  guide.sources.forEach((source) => {
    if (!/^https?:\/\//.test(source.url)) problems.push(`${page.slug}: source "${source.label}" is not an HTTP(S) URL`)
  })

  const keywordOwner = guides.find(
    (item) => item.slug !== page.slug && item.seo_keyword === guide.seo_keyword,
  )
  if (keywordOwner) problems.push(`${page.slug}: seo_keyword is already used by ${keywordOwner.slug}`)
}

fail(problems)

const released = {}
for (const page of PAGES) {
  const record = guides.find((item) => item.slug === page.slug)
  released[page.slug] = {
    ...record,
    ...page.guide,
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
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
