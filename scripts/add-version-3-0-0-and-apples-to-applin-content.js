/**
 * Release script for the December 15, 2026 news round.
 *
 * It adds two news articles and two guides:
 *
 *   news021  the official version 3.0.0 update notes (Nintendo support page)
 *   news022  the Apples to Applin event archive (community event guide)
 *   guid313  how to use the drone camera (official update notes)
 *   guid314  how to get the Apples to Applin rewards (community event guide)
 *
 * It also links the archived event in src/data/events.json to the new pages
 * and records the official naming of Smearguru and Tinkmaster in the roster.
 *
 * The script is idempotent: running it twice does not duplicate anything.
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

const reviewedAt = '2026-12-15'

const nintendoSupport = {
  label: 'Nintendo Support: Pokémon Pokopia update history',
  url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
  type: 'official',
}

const applinSource = {
  label: "Pokopia Guide: Apples to Applin: All Habitats, Rewards & Event Dates",
  url: 'https://pokopiaguide.com/events/apples-to-applin',
  type: 'community',
}

// ---------------------------------------------------------------- news records

const versionNews = {
  id: 'news021',
  title: 'Pokemon Pokopia Version 3.0.0 Update: Every New Feature and Fix From December 8, 2026',
  seo_title: 'Pokemon Pokopia Version 3.0.0 Update',
  seo_description:
    'Version 3.0.0 of Pokemon Pokopia landed on December 8, 2026 with photo decoration, a drone camera, item search, a third Cloud Island and a new jam item.',
  slug: 'pokemon-pokopia-version-3-0-0-update-new-features',
  category: 'official',
  excerpt:
    'Pokemon Pokopia version 3.0.0 landed on December 8, 2026 with photo decoration, a drone camera, item search, a third Cloud Island and Smearguru\'s signature jam.',
  content: [
    'Version 3.0.0 is the current software release for Pokemon Pokopia. Nintendo\'s support page lists it as "Latest update: Ver. 3.0.0 (Released December 8, 2026)" and asks players to download and install the update while the Nintendo Switch 2 console is connected to the internet. The same page carries the full list of features, improvements and fixes, and it is the source this article summarises. The official Pokemon Pokopia update page still shows the older underwater update announcement, so the support page is where the 3.0.0 wording actually lives.',
    'Photography takes the largest share of the notes. The update adds the ability to decorate photos, adds a drone camera that can be used to take photos while you are in the air once you buy it from the shop, and adds two new photo frames, Terastallization and Mega Evolution, which can be received from the PC at a Pokemon Center if you have save data for the applicable games. The album grows from 80 photos to 200, and you can now take a photo even when the album is full and delete an older one afterwards.',
    'The camera work goes further than the drone. The notes say that while you are using a fixed camera or the drone camera you can place items such as chairs and beds by pressing the Y Button, that photography with the handheld, selfie and fixed cameras is now possible while using Magnet Rise, and that fixed-camera photography now works during Rollout, Surf or Glide.',
    'Finding things is the other large addition. You can now search for the locations of specific items from the Collection menu of your Pokedex, and the feature becomes available after you buy the item-search upgrade from the shop. Cloud Islands change too: the maximum number of Cloud Islands you can create per user rises to three, you can choose an approximate size or build one from a preset island layout, and Cloud Island settings gain a darkness level for underground and deep sea areas.',
    'The item list adds Smearguru\'s signature jam, which lets you summon Smearguru anywhere, a simple curtain with an adjustable attachment method, and an industrial shelf. Items can now be placed inside the iron rack, 14 new emotes cover Pokemon moves, and spotlights can be painted. The Settings menu gains graphics quality and lighting range options, and the handy bag gains a setting for item storage priority.',
    'The gameplay improvements are worth a separate pass. More Pokemon can appear in a single town, although the number may not rise when many Pokemon are already making requests there. The item line-up in Collect trades with Gimmighoul and Gholdengo has been adjusted, more items can be attached to walls and roofs in certain houses, certain building kits and buildings can be copied with the 3D printer, and you can exchange multiple items at once during in-game events. Smearguru and Tinkmaster, once they can move underwater, can now stay active underwater even when they are not accompanied.',
    'The fix list is long, and a few entries are the kind players notice. The notes record fixes for Bulbasaur and Zorua getting stuck in place, Pokemon freezing during tag, blocks and items left over from a previous Dream Island visit, construction and party cooking that stops progressing, liquids disappearing from Ditto\'s mouth, Surf that cannot be cancelled, unresponsive controls during multiplayer hide-and-sneak contests, and cases where the game itself froze.',
    'One thing the notes do not do is announce an event schedule. There is no event calendar in this update, and the community event guide that tracks the running Delibird\'s Gift Swap asks for version 3.0.0 or later, so the practical order for a player today is to install this version first and then check the running event.',
  ].join('\n\n'),
  source_label: 'Nintendo Support: Pokémon Pokopia update history',
  source_url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
  source_type: 'Official',
  verified_status: 'Official update page',
  published_at: Date.UTC(2026, 11, 8) / 1000,
  updated_at: reviewedAt,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia version 3.0.0 update roundup',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides: 'how-to-use-the-drone-camera-in-pokopia,photo-ops-guide,how-to-use-security-cameras,gimmighoul-trading-framed-items-rare-rewards',
  source_review_notes: [
    'Primary source: the Nintendo support page for the Pokemon Pokopia update history, read on December 15, 2026.',
    'The version number, the release date and every feature, improvement and fix on this page are quoted or paraphrased from that page.',
    'The official Pokemon Pokopia update page was checked on the same day and still shows the older underwater update, so it is not cited here for the 3.0.0 wording.',
  ],
  claim_limits: [
    'Do not add a price, a button sequence or a flight limit for the drone camera, because the update notes do not state them.',
    'Do not present this update as an event announcement; the notes list features rather than an event schedule.',
    'Do not present the community event calendar as an official Nintendo schedule.',
    'Do not imply the new photo frames are available without save data for Pokemon Scarlet, Pokemon Violet or Pokemon Legends: Z-A.',
  ],
  recheck_triggers: [
    'A newer version appears on the Nintendo update history page.',
    'Nintendo rewrites the 3.0.0 notes, or the official Pokemon Pokopia update page replaces the older underwater announcement.',
    'The official pages add event or release information that the update notes do not carry.',
  ],
  confirmed_facts: [
    'Nintendo\'s support page lists "Latest update: Ver. 3.0.0 (Released December 8, 2026)".',
    'The notes list "Added the ability to decorate photos" and "Added the ability to take photos using a drone camera while in the air", with the drone camera bought from the shop.',
    'The notes list "Increased the maximum number of photos that can be stored in the album from 80 to 200" and say that photos can now be taken even when the album is full.',
    'The notes list new photo frames for Terastallization and Mega Evolution that can be received from the PC at a Pokemon Center when the player has save data for the applicable games.',
    'The notes list "Added the ability to search for the locations of specific items from the Collection menu of your Pokedex", available after buying the item-search upgrade from the shop.',
    'The notes list "Increased the maximum number of Cloud Islands that can be created per user to three" and a new darkness level setting for underground and deep sea areas.',
    'The notes list "Added a new item, Smearguru\'s signature jam, which allows you to summon Smearguru anywhere".',
    'The notes list "Added the ability to exchange multiple items at once during in-game events" and that certain building kits and buildings can now be copied using the 3D printer.',
  ],
  reader_takeaways: [
    'Install version 3.0.0 first, because the community event guide for the running Delibird\'s Gift Swap asks for 3.0.0 or later.',
    'The drone camera is a shop purchase rather than a reward, and the notes do not give a price.',
    'The album now holds 200 photos, so the old 80-photo limit is no longer the reason to delete a shot.',
    'The notes are a feature list. They do not announce an event schedule.',
  ],
  data_status_note:
    'Official update notes read from Nintendo\'s support page on December 15, 2026. Every feature on this page is quoted or paraphrased from that page, and where the notes are silent this article stays silent too.',
}

const applinNews = {
  id: 'news022',
  title: 'Pokemon Pokopia Apples to Applin Event: Rewards, Habitat Recipes and the December 1 End Date',
  seo_title: 'Pokemon Pokopia Apples to Applin Event',
  seo_description:
    'The Apples to Applin event ran in Pokemon Pokopia from November 16 to December 1, 2026, with five event Pokemon, three habitat recipes and seven exchanges.',
  slug: 'pokemon-pokopia-apples-to-applin-event-rewards',
  category: 'event',
  excerpt:
    'The Apples to Applin event ran from November 16 to December 1, 2026, with five Pokemon, three habitat recipes and seven exchanges priced in Syrupy Apples.',
  content: [
    'The Apples to Applin event ran in Pokemon Pokopia from November 16, 2026 at 5:00 a.m. to December 1, 2026 at 4:59 a.m., timed to the console\'s local clock. The community event guide that documents it is explicit that the seasonal exchange counter is no longer a current way to obtain the rewards once that window has passed, so this article is a record of a finished event rather than a live one.',
    'Five Pokemon were part of it: Applin, Flapple, Appletun, Dipplin and Hydrapple. The guide records Applin in three habitats, with Abundant apples, Sweet apple pie and Apple kitchen, Flapple in the Apple kitchen, Appletun in the Sweet apple pie habitat, and Dipplin and Hydrapple in the Abundant apples habitat.',
    'The exchange counter sold seven reward bundles, and the guide prices one of each at 80 Syrupy Apples. Five Syrupy Apple seeds cost 5 apples, a Dipplin mixing bowl 15, an Appley blender 15, an Apple pie 10, a Harvest basket 10, cooking utensils 10 and a Kitchen scale 15. Kitchen table is not one of the counter rewards, which matters because the third habitat recipe needs three of them.',
    'The three habitat recipes are the part that survives the event. Abundant apples takes a mature Syrupy Apple tree and a Harvest basket. Sweet apple pie takes an Apple pie, a table of any kind and a seat of any kind, with the pie on the table and the seat kept with the arrangement. Apple kitchen takes three Kitchen tables, a Dipplin mixing bowl, an Appley blender and a Kitchen scale, and the guide is specific that the bowl, blender and scale go on the tables rather than on arbitrary furniture.',
    'The counter itself worked through Applin. After updating to version 2.0.1 or later and rebuilding a participating town\'s Pokemon Center, you speak to Applin nearby. Internet was required at the first start, and Cloud Islands and Bubbly Basin did not host the event.',
    'Syrupy Apples were collected on a Dream Island. You show Drifloon a doll, visit the island, and headbutt the special apple trees to knock down the apples, then collect them. The guide records that the number available varies and warns that a daily yield is not guaranteed. It also warns that the Abundant apples habitat needs a mature Syrupy Apple tree rather than a loose apple or an unripe sapling, which is why the tree can be carried back with Magnet Rise or grown from the event seeds.',
    'What is left after the event is stated as plainly as the rest. Pokemon already befriended during the event remain in your town, and you keep the furniture, trees and seeds you collected. The guide has not independently verified a first encounter with a previously unbefriended event Pokemon after the deadline, and it says that building the furniture alone should not be presented as a guaranteed way to bypass the event. No repeat date is confirmed, and the guide warns against mistaking the December paid DLC for a repeat of this free event.',
  ].join('\n\n'),
  source_label: "Pokopia Guide: Apples to Applin: All Habitats, Rewards & Event Dates",
  source_url: 'https://pokopiaguide.com/events/apples-to-applin',
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  published_at: Date.UTC(2026, 10, 16) / 1000,
  updated_at: reviewedAt,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia Apples to Applin event archive',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides: 'how-to-get-apples-to-applin-rewards,how-to-get-kitchen-table,how-to-unlock-magnet-rise,how-to-get-delibirds-gift-boxes',
  source_review_notes: [
    'Primary source: the Pokopia Guide Apples to Applin event page, read on December 15, 2026.',
    'The dates, the exchange prices, the five Pokemon and the three habitat recipes are taken from that page.',
    'The after-event rules and the warning against a rerun are stated on the same page and are repeated here rather than inferred.',
  ],
  claim_limits: [
    'Do not present this as a running event, because the exchange counter closed with the December 1, 2026 end date.',
    'Do not claim that building the habitat furniture lets you befriend the event Pokemon after the deadline, because the source says that has not been verified.',
    'Do not announce a rerun or a repeat date; none is confirmed.',
    'Do not describe the December paid DLC as a repeat of this free event.',
  ],
  recheck_triggers: [
    'The source publishes a rerun date or a repeat window for the event.',
    'The source revises the exchange prices or the habitat recipes.',
    'The source adds a first-encounter rule for event Pokemon after the deadline.',
  ],
  confirmed_facts: [
    'The community event guide gives the event period as "2026-11-16 ~ 2026-12-01" and states that it ran "November 16 at 05:00 to December 1 at 04:59" on the console clock.',
    'The guide names five event Pokemon, with Applin in three habitats, Flapple in the Apple kitchen, Appletun in the Sweet apple pie habitat, and Dipplin and Hydrapple in the Abundant apples habitat.',
    'The guide prices the exchange bundles at 5 Syrupy Apple seeds for 5 apples, 15 for a Dipplin mixing bowl, 15 for an Appley blender, 10 for an Apple pie, 10 for a Harvest basket, 10 for cooking utensils and 15 for a Kitchen scale, with one of each bundle costing 80 Syrupy Apples.',
    'The guide states that Kitchen table is not one of the counter rewards.',
    'The guide gives the three habitat recipes for Abundant apples, Sweet apple pie and Apple kitchen.',
    'The guide states that the event needed version 2.0.1 or later, a rebuilt Pokemon Center and an internet connection at the first start, and that Cloud Islands and Bubbly Basin did not host it.',
    'The guide states that Syrupy Apples are collected on a Dream Island by showing Drifloon a doll and headbutting the special apple trees, and that the amount varies so a daily yield is not guaranteed.',
    'The guide states that Pokemon already befriended during the event remain in the town and that the collected furniture, trees and seeds are kept.',
  ],
  reader_takeaways: [
    'The prices are a record: one of each exchange bundle cost 80 Syrupy Apples, and the seed exchange gave five seeds for five apples.',
    'The three habitat recipes still work, because they use ordinary furniture and the items you kept from the event.',
    'Collecting happened on a Dream Island with Drifloon and a doll, and the number of apples varied from visit to visit.',
    'Nothing here announces a rerun, and the paid December DLC is not a repeat of this free event.',
  ],
  data_status_note:
    'Community-confirmed archive of a finished event. The dates, prices and recipes come from one community event guide read on December 15, 2026, and the page carries that guide\'s own warning that the exchange counter is closed.',
}

// ---------------------------------------------------------------- guide records

const droneGuide = {
  id: 'guid313',
  title: 'How to Use the Drone Camera in Pokemon Pokopia',
  slug: 'how-to-use-the-drone-camera-in-pokopia',
  category: 'guides',
  seo_keyword: 'pokemon pokopia drone camera',
  content: [
    'The drone camera is a photography tool rather than a piece of furniture. Nintendo\'s version 3.0.0 update notes, released on December 8, 2026, list "Added the ability to take photos using a drone camera while in the air" and state that "The drone camera can be used after purchasing it from the shop." That single sentence answers the two questions readers ask first: it flies, and you buy it.',
    'The route is therefore short. Update the game, open the shop, buy the drone camera, and then use it while you are airborne. The update notes do not describe the shop that stocks it, the price, the controls, or how high the camera climbs, so this guide does not fill those gaps. What the notes do say is enough to plan around: it is a purchase, it is used in the air, and it is part of the December 2026 update rather than an event reward.',
    'The same update made the rest of the photography kit more useful, and that is worth knowing before you spend. The notes say you can place items such as chairs and beds by pressing the Y Button while using a fixed camera or the drone camera, that photography with the handheld, selfie and fixed cameras now works during Magnet Rise, and that fixed-camera photography is possible while using Rollout, Surf or Glide. In other words, the drone is the new viewpoint, and the update loosened the rules for the cameras you already had.',
    'Storage is no longer the constraint either. The album limit rises from 80 photos to 200, and the notes say you can take a photo even when the album is full, then choose an existing photo to delete. The update also adds the ability to decorate photos and two new photo frames, Terastallization and Mega Evolution, which can be received from the PC at a Pokemon Center if you have save data for the applicable games.',
    'Two limits are worth stating plainly. The update notes are a feature list, so they say nothing about where the drone camera is sold, what it costs, or how it handles obstacles, and this guide does not invent any of that. The notes also do not say whether the drone camera can be used on Cloud Islands or in Bubbly Basin, so treat that as unknown until a source says otherwise.',
  ].join('\n\n'),
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt: 'Pokemon Pokopia drone camera guide illustration: a camera view from the air over a town',
  answer:
    'To use the drone camera in Pokemon Pokopia, update to version 3.0.0, buy the drone camera from the shop, and then take photos with it while you are in the air.',
  steps: [
    'Update the game to version 3.0.0, the December 8, 2026 release, because the drone camera is listed among that update\'s new features.',
    'Buy the drone camera from the shop. The update notes say it "can be used after purchasing it from the shop", so it is a purchase rather than an event reward or a gift.',
    'Use it while you are in the air. The notes describe the new ability as taking photos with a drone camera while airborne, which is what separates it from the handheld, selfie and fixed cameras.',
    'Place furniture during the shot if you want it in frame. The same update lets you place items such as chairs and beds by pressing the Y Button while using a fixed camera or the drone camera.',
    'Check the album before you delete anything, because the update raises the limit from 80 to 200 photos and lets you shoot even when the album is full.',
  ],
  recommended_setup: [
    'An updated copy of the game, since the drone camera arrives with version 3.0.0 and does not appear in earlier versions.',
    'Pokemetal to spare if you plan to copy photos at the 3D Printer, which is the usual next step after a photo you like.',
    'A plan for where to shoot from, because the update also loosens the camera rules for Magnet Rise, Rollout, Surf and Glide.',
  ],
  common_mistakes: [
    'Looking for the drone camera in an event or as a gift, when the update notes describe it as a shop purchase.',
    'Deleting photos to make room, when the album now holds 200 photos and can be full when you take a shot.',
    'Expecting the notes to tell you the price or the controls, which they do not state.',
  ],
  faqs: [
    {
      question: 'How do you get the drone camera in Pokemon Pokopia?',
      answer: 'Update to version 3.0.0 and buy it from the shop. The December 8, 2026 update notes say the drone camera can be used after purchasing it from the shop.',
    },
    {
      question: 'What does the drone camera do in Pokemon Pokopia?',
      answer: 'It takes photos while you are in the air. That is the feature the update notes list: the ability to take photos using a drone camera while in the air.',
    },
    {
      question: 'Does the drone camera cost anything?',
      answer: 'The update notes do not give a price for it. They say where you get it, the shop, and not what it costs, so this guide does not quote a figure.',
    },
    {
      question: 'Can I place furniture while using the drone camera?',
      answer: 'Yes. The same update lets you place items such as chairs and beds by pressing the Y Button while using a fixed camera or the drone camera.',
    },
    {
      question: 'Is the drone camera part of a paid pass?',
      answer: 'The notes list it among the features added in version 3.0.0 and describe it as a shop purchase. They do not tie it to the paid Expansion Pass or Dazzling Decorations pass.',
    },
  ],
  data_status: 'Source-backed guide',
  data_status_note:
    'Official update notes read from Nintendo\'s support page on December 15, 2026. The page states what the drone camera does and how you obtain it, but not its price, its controls or how high it flies, so this guide stops at that line.',
  verification_status: 'official-confirmed',
  verified_at: reviewedAt,
  published_at: reviewedAt,
  updated_at: reviewedAt,
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_rights_reviewed_at: reviewedAt,
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  index_status: 'indexable',
  confirmed_context: [
    'The Nintendo support page lists "Latest update: Ver. 3.0.0 (Released December 8, 2026)".',
    'The same page lists "Added the ability to take photos using a drone camera while in the air" and states that "The drone camera can be used after purchasing it from the shop."',
    'The same page lists "While using a fixed camera or the drone camera, players can now place items such as chairs and beds by pressing the Y Button."',
    'The same page lists "Increased the maximum number of photos that can be stored in the album from 80 to 200" and "Photos can now be taken even when the album is full."',
    'The same page lists "Added the ability to decorate photos" and the new Terastallization and Mega Evolution photo frames.',
  ],
  editorial_limits: [
    'The update notes do not give the drone camera\'s price, its controls, or how high it flies, so this guide does not guess at them.',
    'The notes do not name the shop that stocks the drone camera, so the page says only that it is bought from the shop.',
    'The notes do not say whether the drone camera can be used on Cloud Islands or in Bubbly Basin, so the page treats that as unknown.',
    'The notes list the camera as a feature of version 3.0.0 and this guide does not claim it existed in earlier versions.',
  ],
  source_notes: [
    'The update notes were read on December 15, 2026 from Nintendo\'s support page and are rewritten here in Pokopia Portal words.',
    'The wording quoted in confirmed_context is the wording on that page, and nothing is added to it.',
  ],
  sources: [nintendoSupport],
  seo_title: 'Pokemon Pokopia Drone Camera Guide',
  seo_description:
    'The drone camera arrives in Pokemon Pokopia version 3.0.0. Buy it from the shop, shoot from the air, place furniture in frame and keep more photos in the album.',
  game_version: 'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; notes read December 15, 2026',
  related_pokedex: [],
}

const applinGuide = {
  id: 'guid314',
  title: 'How to Get the Apples to Applin Event Rewards in Pokemon Pokopia',
  slug: 'how-to-get-apples-to-applin-rewards',
  category: 'guides',
  seo_keyword: 'pokemon pokopia apples to applin event rewards',
  content: [
    'The Apples to Applin event ran from November 16, 2026 at 5:00 a.m. to December 1, 2026 at 4:59 a.m. on the console clock, and its exchange counter is closed. The community event guide is plain about that: once the window has passed, the seasonal counter is no longer a current way to obtain the rewards. What it keeps is the recipe list and the prices, and those are worth having because the three event habitats can still be built from the items you kept.',
    'The counter sold seven reward bundles. One of each bundle cost 80 Syrupy Apples, and the individual prices were 5 Syrupy Apple seeds for 5 apples, 15 for a Dipplin mixing bowl, 15 for an Appley blender, 10 for an Apple pie, 10 for a Harvest basket, 10 for cooking utensils and 15 for a Kitchen scale. Kitchen table is not one of the counter rewards, and that is the detail that trips people up, because the Apple kitchen habitat needs three Kitchen tables and the tables have to come from somewhere else.',
    'The three habitats are the durable part of the event. Abundant apples is a mature Syrupy Apple tree and a Harvest basket. Sweet apple pie is an Apple pie, a table of any kind and a seat of any kind, with the pie on the table and the seat kept with the arrangement. Apple kitchen is three Kitchen tables, a Dipplin mixing bowl, an Appley blender and a Kitchen scale, and the guide is specific that the bowl, the blender and the scale go on the tables rather than on arbitrary furniture.',
    'The collection route was a Dream Island. You show Drifloon a doll, travel to the island, headbutt the special apple trees to knock the apples down, then collect them. The guide records that the amount available varies, so a daily yield was never guaranteed. It also records that the Abundant apples habitat needs a mature tree, which is why a Syrupy Apple tree can be carried back with Magnet Rise or grown from the event seeds, and why a loose apple or an unripe sapling will not do.',
    'The event itself ran through Applin. You needed version 2.0.1 or later, a rebuilt Pokemon Center in a participating town, and an internet connection at the first start. Cloud Islands and Bubbly Basin did not host it, and five Pokemon were involved: Applin, Flapple, Appletun, Dipplin and Hydrapple.',
    'Two rules came out of the deadline. Pokemon already befriended during the event stay in your town, and the furniture, trees and seeds you collected are kept. The guide has not independently verified that you can befriend an event Pokemon for the first time after the deadline, and it says that building the furniture alone should not be presented as a guaranteed way around that. No repeat date is confirmed either, and the December paid DLC is not a rerun of this free event.',
  ].join('\n\n'),
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt: 'Pokemon Pokopia Apples to Applin guide illustration: an apple tree, a harvest basket and a kitchen habitat',
  answer:
    'The Apples to Applin event ran November 16 to December 1, 2026, and its counter is closed. One of each reward bundle cost 80 Syrupy Apples.',
  steps: [
    'If you played the event, spend the Syrupy Apple seeds on a mature Syrupy Apple tree, because the Abundant apples habitat needs the tree and not a loose apple or an unripe sapling.',
    'Build the Abundant apples habitat from a mature Syrupy Apple tree and a Harvest basket.',
    'Build the Sweet apple pie habitat from an Apple pie, a table of any kind and a seat of any kind, keeping the pie on the table and the seat with the arrangement.',
    'Build the Apple kitchen habitat from three Kitchen tables, a Dipplin mixing bowl, an Appley blender and a Kitchen scale, with the bowl, blender and scale placed on the tables.',
    'Plan for the Kitchen tables separately, because the exchange counter did not sell them and one of each reward bundle cost 80 Syrupy Apples.',
    'Keep the Pokemon you befriended and the items you collected, because both survive the end of the event.',
  ],
  recommended_setup: [
    'A mature Syrupy Apple tree, carried back with Magnet Rise or grown from the event seeds, since the habitat needs the tree itself.',
    'Three Kitchen tables from your own inventory, because the counter did not sell Kitchen table and the Apple kitchen recipe needs three of them.',
    'A seat and a table of any kind for the Sweet apple pie habitat, which uses whatever you already own rather than a named item.',
  ],
  common_mistakes: [
    'Looking for the event counter after December 1, 2026, when the seasonal exchange is closed.',
    'Expecting Kitchen table to come from the exchange, because it was not one of the seven reward bundles.',
    'Using a loose apple or an unripe sapling for the Abundant apples habitat, which needs a mature Syrupy Apple tree.',
    'Reading the paid December DLC as a rerun of this free event.',
  ],
  faqs: [
    {
      question: 'How much did the Apples to Applin event rewards cost?',
      answer: 'One of each of the seven reward bundles cost 80 Syrupy Apples. The individual prices ran from 5 Syrupy Apple seeds for 5 apples to 15 apples for a Dipplin mixing bowl, an Appley blender or a Kitchen scale.',
    },
    {
      question: 'Can you still get the Apples to Applin rewards?',
      answer: 'No. The event ran from November 16 to December 1, 2026 and the community guide states that the seasonal exchange counter is no longer a current way to obtain the rewards.',
    },
    {
      question: 'What are the three event habitats?',
      answer: 'Abundant apples takes a mature Syrupy Apple tree and a Harvest basket. Sweet apple pie takes an Apple pie, a table of any kind and a seat of any kind. Apple kitchen takes three Kitchen tables, a Dipplin mixing bowl, an Appley blender and a Kitchen scale.',
    },
    {
      question: 'Where did the Syrupy Apples come from?',
      answer: 'From a Dream Island. You show Drifloon a doll, visit the island and headbutt the special apple trees to knock down the apples. The guide records that the amount varies, so there was no guaranteed daily yield.',
    },
    {
      question: 'Did the event come back?',
      answer: 'No repeat date is confirmed on the source page, and the guide warns that the paid December DLC is not a repeat of this free event.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The dates, the exchange prices and the habitat recipes come from a community event guide read on December 15, 2026, and the event itself has ended.',
  verification_status: 'community-confirmed',
  verified_at: reviewedAt,
  published_at: reviewedAt,
  updated_at: reviewedAt,
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_rights_reviewed_at: reviewedAt,
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  index_status: 'indexable',
  confirmed_context: [
    'The community event guide gives the event period as "2026-11-16 ~ 2026-12-01" and states that the event ran "November 16 at 05:00 to December 1 at 04:59" on the console clock.',
    'The same guide states that "The 2026 event ran" and that "Once that window has passed, the seasonal exchange counter is no longer a current way to obtain the rewards."',
    'The same guide lists the seven reward bundles and their prices, and states that "One of every reward bundle costs 80 Syrupy Apples" and that "Kitchen table is not one of the counter rewards."',
    'The same guide gives the three habitat recipes for Abundant apples, Sweet apple pie and Apple kitchen, including the note that "an arbitrary table does not replace this specific furniture" in the Apple kitchen.',
    'The same guide states that the event needed "2.0.1 or later" and a rebuilt Pokemon Center, that "Cloud Islands and Bubbly Basin did not host the event", and that Syrupy Apples are collected by showing Drifloon a doll and headbutting the special apple trees, where "The number available varies; a daily yield is not guaranteed."',
    'The same guide states that "Pokemon already befriended during the event remain in your town", that "A first encounter with a previously unbefriended event Pokemon after the deadline has not been independently verified here", and that "No repeat date is confirmed on this page."',
  ],
  editorial_limits: [
    'The prices, the dates and the recipes come from one community event guide, not from Nintendo, and the event has already ended.',
    'The guide does not verify that a first encounter with an event Pokemon is possible after the deadline, so this page does not claim it.',
    'No source gives a daily Syrupy Apple yield, so the page gives no number of apples per visit.',
    'The page does not describe the paid December DLC, and the source warns that it is not a repeat of this free event.',
  ],
  source_notes: [
    'The community event guide was read on December 15, 2026 and is rewritten here in Pokopia Portal words.',
    'The exchange table and the three habitat recipes are read from the same page rather than reconstructed from the game.',
  ],
  sources: [applinSource],
  seo_title: 'Apples to Applin Rewards and Habitats',
  seo_description:
    'The Apples to Applin event ran November 16 to December 1, 2026. One of each reward bundle cost 80 Syrupy Apples, and the three event habitats are listed.',
  game_version: 'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community event guide read December 15, 2026',
  related_pokedex: ['applin', 'flapple', 'appletun', 'dipplin', 'hydrapple', 'drifloon'],
}

// ------------------------------------------------------------------- validation

function assertRange(label, value, min, max) {
  const length = String(value || '').length
  if (length < min || length > max) {
    throw new Error(`${label} is ${length} characters; expected ${min}-${max}`)
  }
}

for (const record of [versionNews, applinNews]) {
  assertRange(`${record.slug} excerpt`, record.excerpt, 50, 160)
  assertRange(`${record.slug} seo_description`, record.seo_description, 55, 160)
  assertRange(`${record.slug} seo_title`, record.seo_title, 12, 40)
  if (!record.content.includes('\n\n')) throw new Error(`${record.slug} content needs paragraphs`)
}

for (const record of [droneGuide, applinGuide]) {
  assertRange(`${record.slug} answer`, record.answer, 50, 160)
  assertRange(`${record.slug} seo_description`, record.seo_description, 55, 160)
  assertRange(`${record.slug} seo_title`, record.seo_title, 12, 40)
  if (record.steps.length < 4) throw new Error(`${record.slug} needs at least four steps`)
  if (record.faqs.length < 4) throw new Error(`${record.slug} needs at least four faqs`)
  if (!record.confirmed_context.length) throw new Error(`${record.slug} needs confirmed_context`)
  if (!record.editorial_limits.length) throw new Error(`${record.slug} needs editorial_limits`)
  if (record.data_status_note.length < 60) throw new Error(`${record.slug} needs a longer data_status_note`)
}

// -------------------------------------------------------------------- publishing

const newsPath = path.join(dataDir, 'news.json')
const news = readJson(newsPath)
const newsSlugs = new Set(news.map((item) => item.slug))
const addedNews = []
for (const record of [versionNews, applinNews]) {
  if (newsSlugs.has(record.slug)) continue
  news.unshift(record)
  addedNews.push(record.slug)
}
writeJson(newsPath, news)

const guidesPath = path.join(dataDir, 'guides.json')
const guides = readJson(guidesPath)
const guideSlugs = new Set(guides.map((guide) => guide.slug))
const addedGuides = []
for (const record of [droneGuide, applinGuide]) {
  if (guideSlugs.has(record.slug)) continue
  guides.push(record)
  addedGuides.push(record.slug)
}
writeJson(guidesPath, guides)

// The archived event points at the pages that now cover it.
const eventsPath = path.join(dataDir, 'events.json')
const events = readJson(eventsPath)
for (const event of events) {
  if (event.slug !== 'apples-to-applin') continue
  event.news_slug = 'pokemon-pokopia-apples-to-applin-event-rewards'
  event.guide_slugs = ['how-to-get-apples-to-applin-rewards']
}
writeJson(eventsPath, events)

// The official update notes use the names Smearguru and Tinkmaster, so the
// roster records them instead of leaving the reader to guess.
const pokedexPath = path.join(dataDir, 'pokedex-verified.json')
const pokedex = readJson(pokedexPath)
for (const pokemon of pokedex.pokemon) {
  if (pokemon.slug === 'smeargle') {
    pokemon.field_notes = {
      ...(pokemon.field_notes || {}),
      official_name:
        'Nintendo calls this Pokemon Smearguru. The version 3.0.0 update notes of December 8, 2026 read "Added a new item, Smearguru\'s signature jam, which allows you to summon Smearguru anywhere" and "After Smearguru and Tinkmaster gain the ability to move underwater, they can now remain active underwater at all times".',
    }
  }
  if (pokemon.slug === 'tinkaton') {
    pokemon.field_notes = {
      ...(pokemon.field_notes || {}),
      forms:
        'Nintendo Life calls the story-specific Tinkaton Tinkmaster, Bulbapedia labels the same Pokopia presentation Supervisor, and Nintendo\'s own version 3.0.0 update notes use Tinkmaster as well. The community Pokedex prints the entry as Tinkaton, which is the name on this page, and all three labels refer to the same Pokemon.',
    }
  }
}
writeJson(pokedexPath, pokedex)

console.log(`News added: ${addedNews.length ? addedNews.join(', ') : 'none (already published)'}`)
console.log(`Guides added: ${addedGuides.length ? addedGuides.join(', ') : 'none (already published)'}`)
console.log('Events linked: Apples to Applin now points at the new news article and guide.')
console.log('Roster notes updated: Smearguru naming and the Tinkmaster wording.')
