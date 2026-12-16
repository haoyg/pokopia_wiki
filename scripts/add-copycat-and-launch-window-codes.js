/**
 * Release script for the December 16, 2026 Copycat Challenge round.
 *
 * The source archive holds seven launch-window records the site never covered,
 * and two pages that cover the ground but stop short of what the sources say.
 *
 * New pages:
 *
 *   news027  the Copycat Challenge archive (April 1, 2026)
 *   guid318  how to win the Copycat Challenge and claim the Inflatable Sudowoodo
 *
 * Enriched pages:
 *
 *   guid105  mystery gift codes: the community launch-window code table, with
 *            the reward, the source and the deadline for each code
 *   guid146  the Inflatable Sudowoodo: the impersonation quiz mechanic, the
 *            3D Printer copy cost, and the console-clock recovery route
 *
 * The tracker gains the six code promotions as archived events, and the April
 * Fools' event it already carried gains the news page and the new guide. The
 * event page on the source calls the same April 1 day the Copycat Challenge
 * while the other community guide calls it the April Fools' Day event, so this
 * script keeps one event and records both names instead of listing it twice.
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

const reviewedAt = '2026-12-16'

// ------------------------------------------------------------------- sources

const copycatSource = {
  label: 'Pokopia Wiki: Copycat Challenge',
  url: 'https://pokopiawiki.com/events/copycat-challenge',
  type: 'community',
}

const sudowoodoGuideSource = {
  label: 'Pokopia Wiki: How to Get Inflatable Sudowoodo',
  url: 'https://pokopiawiki.com/guides/how-to-get-inflatable-sudowoodo',
  type: 'community',
}

const aprilFoolsSource = {
  label: 'Pokopia Guide: Pokemon Pokopia April Fools Day event',
  url: 'https://pokopiaguide.com/events/april-fools-day',
  type: 'community',
}

const codesGuideSource = {
  label: 'Pokopia Guide: Pokopia Mystery Gift Codes and How to Redeem',
  url: 'https://pokopiaguide.com/guides/mystery-gift-codes',
  type: 'community',
}

const officialLaunchSource = {
  label: 'Nintendo News: Shape the world and build a cozy new life in Pokémon Pokopia',
  url: 'https://www.nintendo.com/us/whatsnew/shape-the-world-and-build-a-cozy-new-life-in-pokemon-pokopia-available-now/',
  type: 'official',
}

const officialStoreSource = {
  label: 'Nintendo Store: Pokémon Pokopia (Switch 2)',
  url: 'https://www.nintendo.com/us/store/products/pokemon-pokopia-switch-2/',
  type: 'official',
}

const officialExpansionSource = {
  label: 'Pokémon Pokopia: Expansion Pass',
  url: 'https://pokopia.pokemon.com/en-us/expansion/',
  type: 'official',
}

const eventArchiveSources = {
  'chansey-plan': {
    label: 'Pokopia Wiki: Chansey Plan',
    url: 'https://pokopiawiki.com/events/chansey-plan',
    type: 'community',
  },
  'crafting-set': {
    label: 'Pokopia Wiki: Crafting Set',
    url: 'https://pokopiawiki.com/events/crafting-set',
    type: 'community',
  },
  'crafting-set-2': {
    label: 'Pokopia Wiki: Crafting Set (starter book code)',
    url: 'https://pokopiawiki.com/events/crafting-set-2',
    type: 'community',
  },
  'daily-support-set': {
    label: 'Pokopia Wiki: Daily Support Set',
    url: 'https://pokopiawiki.com/events/daily-support-set',
    type: 'community',
  },
  'furniture-set': {
    label: 'Pokopia Wiki: Furniture Set',
    url: 'https://pokopiawiki.com/events/furniture-set',
    type: 'community',
  },
  'flat-top-tree': {
    label: 'Pokopia Wiki: Flat-Top Tree',
    url: 'https://pokopiawiki.com/events/flat-top-tree',
    type: 'community',
  },
}

// ---------------------------------------------------------------- news record

const copycatNews = {
  id: 'news027',
  title: 'Pokemon Pokopia Copycat Challenge: The April 1 Quiz',
  seo_title: 'Pokopia Copycat Challenge Quiz',
  seo_description:
    'The Pokemon Pokopia Copycat Challenge ran on April 1, 2026. Three correct impersonation answers gave the Inflatable Sudowoodo decoration.',
  slug: 'pokemon-pokopia-copycat-challenge-impersonation-quiz',
  category: 'event',
  excerpt:
    'The Copycat Challenge was a one-day quiz on April 1, 2026, where three correct impersonation answers earned the Inflatable Sudowoodo decoration.',
  content:
    "The Copycat Challenge was a one-day event on April 1, 2026, and it worked like a quiz rather than a costume. The community event page that records it describes a special one-day event in which Pokemon gave a quiz, and says that guessing the Pokemon they were imitating correctly three times earned an Inflatable Sudowoodo decoration. A second community source calls the same day the April Fools' Day event and gives the same period, the same requirement and the same reward, so the two names describe one run rather than two.\n\nThe town was the quiz board. A separate community guide for the same reward fills in the part the event page leaves out: residents in your town imitate another Pokemon and give a quiz, and the ones taking part are the Pokemon with an ellipsis in the speech bubble above their heads. You talk to them, name the Pokemon they are imitating, and three correct answers claim the decoration from the Challenges menu at the Pokemon Center PC. The guide also records the rule that decides how wide the answer pool is - a resident only imitates a species that lives in its own region, so residents in Withered Wastelands copy other Withered Wastelands dwellers rather than Pokemon from elsewhere. That is why a wrong guess is usually a resident from the wrong area rather than a random shot.\n\nThe reward list was short. The event's new-item table carries the Inflatable Sudowoodo and nothing beside it, described as a balloon shaped like Sudowoodo that stands up and dances around just like the real thing. The guide adds two details the event page does not: extra copies can be printed once the first one is unlocked, from the 3D Printer in any Pokemon Center, for 2 Rare Pokemetals each, and a missed one-day event can be recovered because the game runs on the console clock.\n\nThat recovery route needs the caveat it gets elsewhere on this site. The community guide for this event says to save the game, turn off the automatic clock sync in the system settings, set the date to April 1, 2026, relaunch the game and claim the decoration, then turn the sync back on. A separate community guide for the Bulbasaur jump rope contest says the opposite for that event, warning that changing the clock back to an old event date does not start the rerun. The two statements are about different events with different rules, so the clock method is recorded here as something documented for the April Fools' event rather than as a rule of the game.\n\nThe window has closed. The event ran on April 1, 2026 only, the requirement was a rebuilt Pokemon Center in your town, and Cloud Island was listed as unavailable. What the archive is worth now is the record of how it worked: a resident-level impersonation quiz with a regional answer pool, one decoration as the whole reward, and a printing cost of 2 Rare Pokemetals for every copy after the first.",
  source_label: 'Pokopia Wiki: Copycat Challenge',
  source_url: 'https://pokopiawiki.com/events/copycat-challenge',
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  published_at: Date.UTC(2026, 3, 1) / 1000,
  updated_at: reviewedAt,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia Copycat Challenge archive',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides:
    'pokemon-pokopia-copycat-challenge-impersonation-quiz,how-to-get-inflatable-sudowoodo,mystery-gift-codes',
  source_review_notes: [
    'Primary source: the Pokopia Wiki Copycat Challenge event page, read on December 16, 2026.',
    'The second source is the Pokopia Wiki guide for the same reward, which documents the impersonation quiz, the regional rule and the printing cost.',
    'The Pokopia Guide April Fools Day event page was read for the event window, the requirement and the Cloud Island note.',
  ],
  claim_limits: [
    'Do not present this as a running event, because the window was a single day on April 1, 2026.',
    'Do not name the Pokemon that took part, because no source lists them.',
    'Do not present the console-clock recovery as a general rule of the game, because another community guide records the opposite for the Bulbasaur contest.',
    'Do not say the event will run again, because no rerun window has been published.',
  ],
  recheck_triggers: [
    'The source publishes a rerun window for the Copycat Challenge.',
    'The event page adds a date, a requirement or an item to the table.',
    'The community guide revises the regional rule or the printing cost.',
  ],
  confirmed_facts: [
    'The event page describes "a special one-day only event that features Pokémon giving a special quiz" and says that guessing the Pokemon they are imitating correctly three times gives an Inflatable Sudowoodo decoration.',
    'The same page lists the Inflatable Sudowoodo as the only new item in the event, described as "A balloon shaped like Sudowoodo. It stands up and dances around just like a real Sudowoodo too!"',
    'The community guide for the same reward says the impersonators are the Pokemon with "..." in a speech bubble above their heads, and that three correct answers claim the decoration from the Challenges menu at the PC.',
    'The same guide states that a resident only imitates a species that lives in their own region, giving Withered Wasteland residents copying other Withered Wasteland dwellers as the example.',
    'The same guide states that extra copies can be printed with the 3D Printer in any Pokemon Center for 2 Rare Pokemetals each.',
    'The Pokopia Guide event page for the same day gives the period as "April 1, 2026 (one day only)", the requirement "Must have rebuilt a Pokemon Center in your town" and lists Cloud Island as "Not available".',
  ],
  reader_takeaways: [
    'The April 1, 2026 event was a resident impersonation quiz, and the town itself was the board.',
    'The answer pool is regional, because a resident only copies a species that lives in the same region.',
    'The Inflatable Sudowoodo was the only reward, and every copy after the first costs 2 Rare Pokemetals.',
    'Two community sources name the same single day differently, and both point at the same reward.',
  ],
  data_status_note:
    'Community-confirmed archive of a one-day event. The event page, the community guide for the same reward and the second event page were read on December 16, 2026, and Nintendo publishes no event calendar for the game.',
}

// --------------------------------------------------------------- guide records

const copycatGuide = {
  id: 'guid318',
  title: 'How to Win the Pokemon Pokopia Copycat Challenge',
  slug: 'pokemon-pokopia-copycat-challenge-impersonation-quiz',
  category: 'guides',
  seo_keyword: 'pokemon pokopia copycat challenge',
  content:
    "In Pokemon Pokopia, the Copycat Challenge was a one-day event on April 1, 2026, and the reward for getting it right was an Inflatable Sudowoodo decoration. Two community sources cover that day under two names: the Pokopia Wiki event page calls it the Copycat Challenge, and the Pokopia Guide event page calls the same single day the April Fools' Day event. Both give the same reward and the same one-day window, so this guide uses the quiz name and says where the other name comes from.\n\nThe mechanic is a short impersonation quiz, and the town is the quiz board. The community guide for the reward describes Pokemon impersonation quizzes: a resident of your town imitates another Pokemon and gives a quiz, and the Pokemon taking part are the ones with an ellipsis in the speech bubble above their heads. You talk to them, name the Pokemon they are imitating, and three correct answers claim the decoration from the Challenges menu at the Pokemon Center PC. The event page puts the same rule in its own words, describing a one-day event where guessing the imitated Pokemon correctly three times gets you an Inflatable Sudowoodo decoration.\n\nThe regional rule is what decides how wide the answer pool is. The community guide notes that a resident only imitates another species that lives in the same region, so residents in Withered Wastelands copy other Withered Wastelands dwellers and not Pokemon from the other regions. That narrows the possibilities, and it is also why a wrong answer is usually a resident from the wrong area rather than a random guess.\n\nThe reward was a single item. The event's new-item table lists the Inflatable Sudowoodo and nothing beside it, described as a balloon shaped like Sudowoodo that stands up and dances around just like the real thing. The guide adds a detail the event page does not carry: once the first one is unlocked, the 3D Printer in any Pokemon Center can print more, and each extra copy costs 2 Rare Pokemetals.\n\nThe event is over, and that is the honest headline. It ran on April 1, 2026 only, it required a rebuilt Pokemon Center in your town, and Cloud Island was listed as unavailable. The community guide for the April Fools' event says a missed one-day event can still be recovered, because Pokemon runs on the console clock - save the game, open the system settings, turn off the automatic clock sync, set the date to April 1, 2026, relaunch and claim the decoration, then turn the sync back on. Save before touching the clock.\n\nOne caution belongs with that last paragraph. The recovery method comes from the community guide for this event, and a separate community guide for the Bulbasaur jump rope contest states the opposite for that event, warning that changing the clock back to an old date does not start the rerun. The two statements are about different events with different rules, so the clock method is worth treating as something documented for the April Fools' event rather than as a general rule of the game.",
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt:
    'Pokemon Pokopia Copycat Challenge guide illustration: a balloon-shaped Sudowoodo beside a speech bubble and a quiz board',
  answer:
    'Find the Pokemon imitating another one in your town, answer three Copycat Challenge quizzes correctly on April 1, 2026 and claim the Inflatable Sudowoodo prize.',
  steps: [
    'Rebuild the Pokemon Center in your town, because the event page lists that as the requirement and the challenge is opened from the PC.',
    'Open the Pokemon Center and use the PC to start the April Fools challenge, which the community guide calls the Pokemon impersonation quiz.',
    'Walk around the town and look for Pokemon with an ellipsis in the speech bubble above their heads, because those are the impersonators.',
    'Talk to an impersonator and name the Pokemon it is imitating, keeping in mind that residents only copy a species from their own region.',
    'Answer three quizzes correctly, then return to the PC and the Challenges menu to claim the Inflatable Sudowoodo decoration.',
    'Print extra copies from the 3D Printer in any Pokemon Center once the first one is unlocked, at 2 Rare Pokemetals each.',
  ],
  recommended_setup: [
    'A rebuilt Pokemon Center in your town, because the event page lists it as the only requirement.',
    'Your own town rather than a Cloud Island, since the event page lists Cloud Island as unavailable.',
    'A saved game before any console clock change, because the recovery route for a missed one-day event depends on it.',
  ],
  common_mistakes: [
    'Reading the two community names as two different events, when both describe the same single day and the same reward.',
    'Guessing a Pokemon from another region, because a resident only imitates a species that lives in its own region.',
    'Claiming the reward before the third correct answer, since the decoration is handed over from the Challenges menu at the PC.',
    'Assuming the clock recovery applies to every event, when a separate community guide records the opposite rule for the Bulbasaur contest.',
  ],
  faqs: [
    {
      question: 'What was the Copycat Challenge in Pokemon Pokopia?',
      answer: 'It was a one-day event on April 1, 2026 where Pokemon in your town imitated other Pokemon and gave a quiz. Three correct answers claimed an Inflatable Sudowoodo decoration.',
    },
    {
      question: 'How do you win the Copycat Challenge?',
      answer: 'Find the Pokemon with an ellipsis in the speech bubble above their heads, talk to them and name the Pokemon they imitate, then answer three quizzes correctly before claiming the reward from the PC.',
    },
    {
      question: 'Can you still get the Inflatable Sudowoodo?',
      answer: 'The event window has closed. The community guide for the April Fools event says a missed one-day event can be recovered by setting the console clock back to April 1, 2026 after saving.',
    },
    {
      question: 'What does it cost to print more Inflatable Sudowoodo?',
      answer: 'The community guide says the 3D Printer in any Pokemon Center can print copies once the first one is unlocked, and that each extra copy costs 2 Rare Pokemetals.',
    },
    {
      question: 'Why do the two community sources call this event different things?',
      answer: 'The Pokopia Wiki event page calls it the Copycat Challenge and the Pokopia Guide event page calls the same April 1, 2026 day the April Fools Day event. Both point at the same reward.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The event window, the quiz mechanic and the reward come from two community pages read on December 16, 2026, and one of them documents a console-clock route for recovering a missed one-day event.',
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
    'The event page describes "a special one-day only event that features Pokémon giving a special quiz" and says that guessing the Pokémon they are imitating correctly three times gets an Inflatable Sudowoodo decoration.',
    'That page lists the Inflatable Sudowoodo as the only new item in the event, described as "A balloon shaped like Sudowoodo. It stands up and dances around just like a real Sudowoodo too!"',
    'The community guide for the same reward says the impersonators are the Pokemon with "..." in a speech bubble above their heads, and that three correct answers claim the decoration from the Challenges menu at the PC.',
    'The same guide states that a resident only imitates a species that lives in their own region, giving Withered Wasteland residents copying other Withered Wasteland dwellers as the example.',
    'It also states that extra copies can be printed with the 3D Printer in any Pokemon Center for 2 Rare Pokemetals each, and that a missed one-day event can be recovered by setting the console clock back to April 1, 2026 after saving.',
    'The Pokopia Guide event page for the same day gives the period as "April 1, 2026 (one day only)", the requirement "Must have rebuilt a Pokemon Center in your town", and lists Cloud Island as "Not available".',
  ],
  editorial_limits: [
    'Nintendo publishes no event calendar for Pokemon Pokopia, so the dates, the quiz and the reward come from community pages and the page is labelled community-confirmed.',
    'The two community sources use different names for the same day, and this page treats them as one event because both give the same one-day window and the same reward.',
    'The console-clock recovery is the community guide advice for this event, while a separate community guide for the Bulbasaur contest says a clock change did not restart that rerun, so the two rules are kept apart.',
    'No source lists which individual Pokemon took part, only that residents impersonated other species and gave a quiz.',
    'Nothing here says the event will run again, because no rerun window has been published.',
  ],
  source_notes: [
    'The Pokopia Wiki event page and the Pokopia Wiki guide for the same reward were read on December 16, 2026, and the Pokopia Guide April Fools event page was read for the event window and the requirement.',
    'Both community pages are rewritten here in Pokopia Portal words, and the naming difference between them is reported rather than smoothed over.',
  ],
  sources: [copycatSource, sudowoodoGuideSource, aprilFoolsSource],
  seo_title: 'Pokopia Copycat Challenge Guide',
  seo_description:
    'The Pokemon Pokopia Copycat Challenge ran on April 1, 2026. Find the Pokemon imitating another, answer three quizzes right and claim the Inflatable Sudowoodo.',
  game_version:
    'Pokemon Pokopia, April 1, 2026 one-day event; community pages read December 16, 2026',
  related_pokedex: ['sudowoodo', 'ditto'],
  related_habitat_slugs: [],
}

const mysteryGiftGuide = {
  id: 'guid105',
  title: 'Pokemon Pokopia Mystery Gift Codes and What They Gave',
  slug: 'mystery-gift-codes',
  category: 'guides',
  seo_keyword: 'pokemon pokopia mystery gift codes',
  content:
    'The route to any gift is the same. In the Pokemon Center PC, open the Get Items function, find the Mystery Gift option, and choose to receive via the internet. Nintendo notes that it takes approximately 30 minutes of play time before the Mystery Gift feature can be accessed, that your user profile on the system must be linked to a Nintendo Account to connect to the internet, and that a Nintendo Switch Online membership is not required. Individual items can only be redeemed once.\n\nThe first documented gift is the in-game Ditto rug, offered as an early purchase bonus. Nintendo says that purchasing Pokemon Pokopia lets you get an in-game Ditto rug as an early purchase bonus, that you can receive it by choosing Get via Internet from the Mystery Gift feature, and that you can claim it by Sunday, January 31, 2027. The rug is available in either the game-key card or the digital version of the game, and the publisher adds that you can use it to decorate your houses.\n\nThe second documented gift comes with the paid content. Players who purchase the Expansion Pass receive a recipe for dynamic Ditto print blocks and wallpaper, claimed from the main menu under Downloadable Content. Separately, buying the Expansion Pass by August 31, 2027 sends a code for 30 rare Pokemetal ingots to the email address registered to your Nintendo Account. That code is valid through September 30, 2027, and the ingots are received through the Mystery Gift feature in game, with an internet connection required.\n\nThe official record stops at those two gifts, and a community guide fills in the rest. Nintendo never published a general code list, so the launch-window promotions are documented by community sources instead. The Pokopia Guide code list records a Munch Munch Set of two berries, a fresh carrot and beans for interacting with the official Pokemon X post, a Crafting Support Set of building materials in the official Start Book, a Monsterball Set of three furniture pieces in the CoroCoro May issue, a Flat Tree plant decoration in limited retailer packaging, and the Lucky Tree plant code P0K0P1AGARDENS. The Pokopia Wiki event archive covers the same promotions from the other side and adds what each one gave, including the Daily Support Set of a large mirror, a storage box, ten Leppa Berry and ten Tomato Seeds in the CoroCoro April 2026 issue.\n\nThe deadlines are the useful part of that table, and they are not uniform. The Monsterball Set deadline is July 12, 2026, the Lucky Tree code ran to October 7, 2026, the Flat Tree to January 31, 2027, the Munch Munch Set to February 28, 2027, and the Crafting Support Set to March 5, 2027. The event archive gives the day each code first appeared instead: March 5, 2026 for the Flat Topped Tree, March 8 for the Twitter campaign and the Start Book code, March 15 for the Daily Support Set, March 31 for the Chansey Plan and April 15 for the Furniture Set.\n\nTwo naming differences are worth knowing before you go looking. The code P0K0P1AGARDENS is the Chansey Plan in the event archive, where it is described as giving a Chansey Plant, and it is the Lucky Tree in the code list, where the same string is called plant furniture. The CoroCoro May issue promotion is the Furniture Set in the archive, with a Poke Ball Chest, a Poke Ball table and a Poke Ball light, and the Monsterball Set in the code list, with three furniture pieces. The same codes under different names, and this page keeps both so that a search on either one lands here.\n\nThe Daily Support Set is the one row with a release day and no deadline. The event archive gives March 15, 2026 as the release date of the CoroCoro April 2026 issue and names the reward, but neither community source publishes an expiry for it, so no expiry is claimed here. The archive also records the retailers behind the Flat Topped Tree code as Amazon in Japan, ShopTo in the United Kingdom and Best Buy in America, while the code list describes the Flat Tree as coming from limited edition Amazon packaging. The two do not describe the same retail footprint, and the difference is left visible rather than smoothed over.\n\nEntering a code follows the same path as receiving an online gift. The Pokemon Center PC opens the Mystery Gift option from the Get Items function, and the menu offers Receive via Internet for gifts distributed online and Receive via Serial Code for the codes that come from a code. You need the profile linked to a Nintendo Account and an internet connection, the option itself unlocks after roughly 30 minutes of play, and each item can only be redeemed once.',
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt:
    'Pokemon Pokopia mystery gift codes guide illustration: a Pokemon Center PC screen with a serial code entry panel',
  answer:
    'Pokemon Pokopia mystery gift codes include two Nintendo gifts plus launch-window codes, and a community guide lists each code, its reward and its expiry date.',
  steps: [
    'Play for roughly 30 minutes so the Mystery Gift option becomes available.',
    'Link your system user profile to a Nintendo Account so the console can reach the internet.',
    'Open the Pokemon Center PC, choose Get Items, then Mystery Gift, then Get via Internet.',
    'Claim the early-purchase Ditto rug before January 31, 2027 if you bought the game in time.',
    'For the Expansion Pass bonus, read the email registered to your Nintendo Account for the ingot code.',
    'Redeem the code for 30 rare Pokemetal ingots through Mystery Gift before September 30, 2027.',
    'For a launch-window code, open the PC and choose Mystery Gift, then Receive via Serial Code, and type the code exactly as the community source prints it.',
    'Check the code table on this page before you start, because each launch-window promotion had its own deadline and several of them have passed.',
  ],
  recommended_setup: [
    'A Nintendo Account linked to the profile that should receive the gift.',
    'An internet connection, because the Mystery Gift feature needs one even when the gift itself is a serial code.',
    'Roughly 30 minutes of play time before the option unlocks.',
  ],
  common_mistakes: [
    'Looking for an official code list, because Nintendo never published one and only two of the gifts come from Nintendo.',
    'Redeeming a launch-window code after its deadline, because the Monsterball Set closed on July 12, 2026 and the Lucky Tree code on October 7, 2026.',
    'Assuming the P0K0P1AGARDENS code and the Lucky Tree are different promotions, when the code list and the event archive describe the same code under different names.',
    'Trying to claim the same gift twice, since each item can only be redeemed once.',
  ],
  faqs: [
    {
      question: 'How do I access Mystery Gift in Pokemon Pokopia?',
      answer: 'Open the Pokemon Center PC, choose Get Items, then Mystery Gift. The option needs a linked Nintendo Account, an internet connection and about 30 minutes of play time before it unlocks.',
    },
    {
      question: 'Do I need Nintendo Switch Online to claim a gift?',
      answer: 'No. Nintendo says a Nintendo Switch Online membership is not required, but a Nintendo Account linked to the system profile is, because the console needs it to reach the internet.',
    },
    {
      question: 'When does the Ditto rug bonus expire?',
      answer: 'January 31, 2027. Nintendo says the early-purchase Ditto rug can be claimed by that date in either the game-key card or the digital version.',
    },
    {
      question: 'Are there official Pokemon Pokopia mystery gift code lists?',
      answer: 'No. Nintendo publishes no general code list, so the only official gifts documented are the early-purchase Ditto rug and the Expansion Pass Pokemetal code. The launch-window codes come from community sources that name the promotion each one was tied to.',
    },
    {
      question: 'What did the Pokemon Pokopia launch-window codes give?',
      answer: 'The Munch Munch Set gave berries, a fresh carrot and beans, the Crafting Support Set gave building materials in the official Start Book, the Monsterball Set gave three furniture pieces in the CoroCoro May issue, and the Flat Tree gave a plant decoration in retailer packaging.',
    },
    {
      question: 'Is the P0K0P1AGARDENS code still valid?',
      answer: 'The community code list gives October 7, 2026 as its deadline and the event archive gives the same date as the end of the Chansey Plan window, so this page treats it as expired.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'The two official gift routes and their deadlines come from the Nintendo launch article, the Nintendo Store listing and the official Expansion Pass page, and the launch-window code table comes from two community sources read on December 16, 2026. Nintendo publishes no general code list, and this guide says so rather than inventing one.',
  verification_status: 'community-confirmed',
  verified_at: reviewedAt,
  published_at: '2026-12-10',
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
    'Nintendo says the Mystery Gift option is found in the Get Items function of the Pokemon Center PC and that it takes approximately 30 minutes of play time to access it.',
    'A Nintendo Account linked to the system is required to connect to the internet, and no Nintendo Switch Online membership is needed.',
    'Nintendo says the early-purchase Ditto rug can be claimed by January 31, 2027 in either the game-key card or digital version.',
    'Purchasing the Expansion Pass by August 31, 2027 sends a code for 30 rare Pokemetal ingots to the Nintendo Account email, valid through September 30, 2027 and redeemed through Mystery Gift.',
    'The community code list records an active code table whose rows pair each code with its reward, the source it came from and a deadline, and it states that serial codes are tied to specific official sources rather than to one universal list.',
    'That list gives P0K0P1AGARDENS for the Lucky Tree plant with an October 7, 2026 deadline, the Monsterball Set with July 12, 2026, the Flat Tree with January 31, 2027, the Munch Munch Set with February 28, 2027 and the Crafting Support Set with March 5, 2027.',
    'The event archive gives the release day of each promotion, including March 5, 2026 for the Flat Topped Tree, March 8 for the Twitter campaign and the starter book code, March 15 for the Daily Support Set, March 31 for the Chansey Plan and April 15 for the Furniture Set.',
    'The same archive names the Daily Support Set reward as one large mirror, one storage box, ten Leppa Berry and ten Tomato Seeds, and the Chansey Plan code as P0K0P1AGARDENS giving a Chansey Plant in Europe from March 31 to October 7, 2026.',
  ],
  editorial_limits: [
    'No official page publishes a general list of Mystery Gift codes, so the two official gifts come from Nintendo while every launch-window code on this page comes from a community source that names the promotion it was tied to.',
    'The community code list and the community event archive describe the same codes under different names, so the reward behind P0K0P1AGARDENS appears here as both the Lucky Tree and the Chansey Plant.',
    'The Daily Support Set has a release date in the event archive but no deadline in either community source, so no expiry is claimed for it.',
    'The two community sources do not describe the same retail footprint for the Flat Topped Tree code, and this page reports both rather than picking one.',
    'Region-specific eligibility for the early purchase bonus is not described on the cited pages.',
  ],
  source_notes: [
    'The official pages were read on December 10, 2026 and the two community sources were read on December 16, 2026, and the launch-window table is rewritten here in Pokopia Portal words.',
    'Where the community sources name the same promotion differently, both names are kept and the difference is stated on the page.',
  ],
  sources: [
    officialLaunchSource,
    officialStoreSource,
    officialExpansionSource,
    codesGuideSource,
    eventArchiveSources['chansey-plan'],
    eventArchiveSources['crafting-set'],
    eventArchiveSources['crafting-set-2'],
    eventArchiveSources['daily-support-set'],
    eventArchiveSources['furniture-set'],
    eventArchiveSources['flat-top-tree'],
  ],
  seo_title: 'Pokemon Pokopia Mystery Gift Codes',
  seo_description:
    'The Pokemon Pokopia mystery gift codes, what each one gave, the promotion it came from and when it expired, including the launch-window code table.',
  game_version:
    'Version not stated in the cited official pages; community code list last updated June 16, 2026 and read December 16, 2026',
  related_pokedex: ['ditto', 'chansey'],
  related_habitat_slugs: [],
}

const sudowoodoGuide = {
  id: 'guid146',
  title: 'Inflatable Sudowoodo in Pokemon Pokopia: The April Fools Reward',
  slug: 'how-to-get-inflatable-sudowoodo',
  category: 'guides',
  seo_keyword: 'pokemon pokopia inflatable sudowoodo april fools event',
  content:
    "The Inflatable Sudowoodo is a decoration rather than a Pokemon, and it was the reward for a one-day event. The community event page gives the period as 2026-04-01 to 2026-04-01 and describes it as \"April 1, 2026 (one day only)\".\n\nJoining it took three steps and one prerequisite. You had to have rebuilt a Pokemon Center in your town, you logged in on April 1, and then you visited the Pokemon Center and used its PC to claim the gift. The page states the requirement plainly: \"Must have rebuilt a Pokemon Center in your town\". There was no quest to finish and no spore to collect - the page puts it as \"That's it - no quests, no spore collecting, just log in and grab your reward.\"\n\nThe reward itself is a single item, and the page lists nothing else beside it. The Inflatable Sudowoodo is described as \"a fun outdoor decoration shaped like a Sudowoodo balloon\" that \"stands up and dances around, mimicking a real Sudowoodo\". It was also unavailable on Cloud Island, which the page lists as \"Not available\".\n\nThe joke ran through the town as well. The page notes that on April 1 Pokemon in your town will pretend to be other Pokemon as an April Fools' joke, and warns not to be alarmed if the residents look different. Sudowoodo is the featured Pokemon of the event because it is a Rock-type Pokemon that pretends to be a tree, and its name means \"pseudo-wood\".\n\nA second community source fills in the part the event page leaves out, and it is the part that makes the day a quiz rather than only a disguise. The community guide for the same reward describes Pokemon impersonation quizzes: residents of your town imitate another Pokemon and give a quiz, and the Pokemon taking part are the ones with an ellipsis in the speech bubble above their heads. You talk to them, name the Pokemon they are imitating, and three correct answers claim the decoration from the Challenges menu at the PC. The same guide records the rule that decides how wide the answer pool is - a resident only imitates a species that lives in its own region, so residents in Withered Wastelands copy other Withered Wastelands dwellers and not Pokemon from the other regions. That is why a wrong answer is usually a resident from the wrong area rather than a random guess.\n\nThe guide also carries two things the event page does not. The first is the printing cost: once one Sudowoodo is unlocked, the 3D Printer in any Pokemon Center prints more, and each extra copy costs 2 Rare Pokemetals. The second is a recovery route for a missed one-day event, because the game runs on the console clock - save the game, turn off the automatic clock sync in the system settings, set the date to April 1, 2026, relaunch and claim the decoration, then turn the sync back on. Save before touching the clock.\n\nOne caution belongs with that last paragraph. The recovery route is what the community guide for this event documents, and a separate community guide for the Bulbasaur jump rope contest states the opposite for that event, warning that changing the clock back to an old event date does not start the rerun. The two are different events with different rules, so treat the clock method as documented for the April Fools' event rather than as a general rule of the game.\n\nWhat no source settles is the full list of residents that took part, or whether the impersonation quizzes and the town-wide disguise were the same thing. The event page describes the town pretending, the guide describes a quiz, and both name the Inflatable Sudowoodo as the only reward in the event. The community archive also calls that single April 1 day the Copycat Challenge, so both names are in use for one event.",
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt:
    'Inflatable Sudowoodo guide illustration: a balloon-shaped Sudowoodo in a Pokemon town with a speech bubble above a resident',
  answer:
    'The Inflatable Sudowoodo was the April Fools Day reward on April 1, 2026. Three correct answers in the Pokemon quiz claimed the decoration from the PC.',
  steps: [
    'Rebuild the Pokemon Center in your town first, because the event page lists that as the only requirement.',
    'Log in on April 1, which the community page gives as the only day the event ran.',
    'Visit the Pokemon Center, use the PC and open the event or gift section to claim the Inflatable Sudowoodo.',
    'Place the decoration outdoors - it is a balloon-like figure that stands up and dances around, mimicking a real Sudowoodo.',
    'Look for the residents with an ellipsis in the speech bubble above their heads and answer three impersonation quizzes correctly before claiming the reward from the Challenges menu.',
    'Print extra copies from the 3D Printer in any Pokemon Center for 2 Rare Pokemetals each once the first one is unlocked.',
    'If you missed the event, the community page advises changing the Nintendo Switch 2 clock to April 1, remembering that the daily loop follows the same clock and that the game should be saved first.',
  ],
  recommended_setup: [
    'A rebuilt Pokemon Center in your town, because that is the only stated requirement.',
    'Your own town rather than a Cloud Island, since the event page lists Cloud Island as unavailable.',
    'A saved game before any console clock change, because the recovery route for a missed one-day event depends on it.',
  ],
  common_mistakes: [
    'Expecting a quest or spore collection, because the event page says there was neither.',
    'Guessing a Pokemon from another region, because a resident only imitates a species that lives in its own region.',
    'Claiming before the third correct answer, since the decoration is handed over from the Challenges menu at the PC.',
    'Assuming the clock recovery applies to every event, when a separate community guide records the opposite rule for the Bulbasaur contest.',
  ],
  faqs: [
    {
      question: 'How do you get the Inflatable Sudowoodo in Pokemon Pokopia?',
      answer: 'Rebuild the Pokemon Center in your town, log in on April 1, 2026, and use the PC there. Answer three impersonation quizzes correctly to claim the decoration from the Challenges menu.',
    },
    {
      question: 'Is the Inflatable Sudowoodo a Pokemon or a decoration?',
      answer: 'It is a decoration. The event page describes it as an outdoor decoration shaped like a Sudowoodo balloon that stands up and dances around, mimicking the real thing.',
    },
    {
      question: 'Can you still get the Inflatable Sudowoodo?',
      answer: 'The event window has closed. The community guide for the April Fools event says a missed one-day event can be recovered by setting the console clock back to April 1, 2026 after saving the game.',
    },
    {
      question: 'What was the April Fools Day event period?',
      answer: 'April 1, 2026 only. The community event page gives the period as 2026-04-01 to 2026-04-01 and lists Cloud Island as not available.',
    },
    {
      question: 'Can you print more than one Inflatable Sudowoodo?',
      answer: 'Yes. The community guide says the 3D Printer in any Pokemon Center can print copies once the first one is unlocked, at 2 Rare Pokemetals each.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no April Fools event, so this guide is labelled community-confirmed. The event period, the claim steps and the reward description come from a community event page read on December 11, 2026, and the impersonation quiz, the regional rule and the printing cost come from a community guide for the same reward read on December 16, 2026.',
  verification_status: 'community-confirmed',
  verified_at: reviewedAt,
  published_at: '2026-12-11',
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
    'A community event page, read on December 11, 2026, gives the event period as "2026-04-01 ~ 2026-04-01" and describes it as "April 1, 2026 (one day only)".',
    'The same page states the requirement "Must have rebuilt a Pokemon Center in your town", lists Cloud Island as "Not available", and gives the participation steps: log in on April 1, visit the Pokemon Center and access the PC, and claim the Inflatable Sudowoodo from the event/gift section.',
    'The same page states that "That\'s it - no quests, no spore collecting, just log in and grab your reward", and that the Inflatable Sudowoodo is a fun outdoor decoration shaped like a Sudowoodo balloon that stands up and dances around, mimicking a real Sudowoodo.',
    'The same page states that on April 1 Pokemon in your town will pretend to be other Pokemon as an April Fools\' joke, and that Sudowoodo is a Rock-type Pokemon that pretends to be a tree.',
    'The same page states that you can change the Nintendo Switch 2 system clock to April 1 to claim the item retroactively, and that labels use the device clock.',
    'A community guide for the same reward, read on December 16, 2026, says the impersonators are the Pokemon with "..." in a speech bubble above their heads, that three correct answers claim the decoration from the Challenges menu at the PC, and that a resident only imitates a species living in their own region.',
    'That guide also states that extra copies can be printed with the 3D Printer in any Pokemon Center for 2 Rare Pokemetals each, and gives a console-clock route for recovering a missed one-day event.',
    'A community Zorua event page states that "Mimic lets Ditto transform into nearby objects".',
    'A community favorites guide lists a Ditto doll and a Ditto Flag among the items in the game.',
    'A community workaround guide states that this does not restart the event and only recreates habitats that can attract the event Pokemon after the event period.',
  ],
  editorial_limits: [
    'The event dates come from one community event page and are not published by Nintendo.',
    'The event page does not name which residents changed or how the disguise worked, so the impersonation quiz is presented as a separate documented mechanic from a separate community guide rather than as part of the event page.',
    'The system clock method is the community guide own advice, not an official Nintendo method, and it affects the daily loop because the daily requests, shop and island reset follow the same clock.',
    'A separate community guide for the Bulbasaur jump rope contest says a clock change does not restart that rerun, and this page keeps the two rules apart instead of generalising either one.',
    'No source gives the full April Fools item list beyond the single decoration this page names.',
    'Nintendo publishes no April Fools event, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community event page was read on December 11, 2026 and the community guide for the same reward on December 16, 2026, and both are rewritten here in Pokopia Portal words.',
    'Where the two sources use different names for the same day, both names are reported on the page.',
  ],
  sources: [
    aprilFoolsSource,
    sudowoodoGuideSource,
    copycatSource,
    {
      label: 'Pokopia Guide: Pokemon Pokopia Zorua Hide-and-Sneak event',
      url: 'https://pokopiaguide.com/events/zorua-hide-and-sneak-event',
      type: 'community',
    },
    {
      label: 'Pokopia Guide: Pokemon Favorites and Flavor Guide',
      url: 'https://pokopiaguide.com/guides/pokemon-favorites-guide',
      type: 'community',
    },
    {
      label: 'Pokopia Guide: Pokemon Pokopia Limited-Time Pokemon Workaround',
      url: 'https://pokopiaguide.com/guides/limited-time-pokemon-workaround',
      type: 'community',
    },
  ],
  seo_title: 'Inflatable Sudowoodo in Pokemon Pokopia: April Fools Reward',
  seo_description:
    'The Inflatable Sudowoodo in Pokemon Pokopia was the April Fools Day event reward on April 1, 2026: the impersonation quiz, the reward and the printing cost.',
  game_version:
    'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community pages read December 11 and December 16, 2026',
  related_pokedex: ['sudowoodo', 'ditto'],
  related_habitat_slugs: [],
}

// ------------------------------------------------------------------ the events

// The six launch-window code promotions the source archive lists and the site
// did not carry. Each one names the reward, the release day and, where a
// community source publishes one, the deadline the code was valid to.
const codeEvents = [
  {
    id: 'event-flat-top-tree',
    slug: 'flat-top-tree',
    title: 'Flat-Top Tree',
    status: 'archived',
    start_date: '2026-03-05',
    end_date: '',
    deadline: '2027-01-31',
    summary:
      'A serial code in retailer packaging that unlocked the Flat Topped Tree plant decoration.',
    key_facts: [
      'Released on March 5, 2026.',
      'Came with ordering the game from retailers, listed as Amazon in Japan, ShopTo in the United Kingdom and Best Buy in America.',
      'The other community code list records the same promotion as the Flat Tree, with a January 31, 2027 deadline.',
    ],
    source_label: 'Pokopia Wiki: Flat-Top Tree',
    source_url: 'https://pokopiawiki.com/events/flat-top-tree',
    guide_slugs: ['mystery-gift-codes'],
    data_status_note:
      'Archived launch-window promotion. The reward and the release day come from the community event archive, and the deadline comes from the community code list, which describes the retail footprint differently.',
  },
  {
    id: 'event-crafting-set',
    slug: 'crafting-set',
    title: 'Crafting Set',
    status: 'archived',
    start_date: '2026-03-08',
    end_date: '',
    deadline: '2027-02-28',
    summary:
      'A code for two Leppa Berry, two Fresh Carrot and two Beans, handed out by the official Pokemon X post.',
    key_facts: [
      'Released on March 8, 2026.',
      'Came from a campaign on the official Pokemon X account, where interacting with the post handed out the code.',
      'The other community code list records the same promotion as the Munch Munch Set, with a February 28, 2027 deadline.',
    ],
    source_label: 'Pokopia Wiki: Crafting Set',
    source_url: 'https://pokopiawiki.com/events/crafting-set',
    guide_slugs: ['mystery-gift-codes'],
    data_status_note:
      'Archived launch-window promotion. The reward and the release day come from the community event archive, and the deadline comes from the community code list, which names the promotion differently.',
  },
  {
    id: 'event-crafting-set-2',
    slug: 'crafting-set-2',
    title: 'Crafting Set (Starter Book Code)',
    status: 'archived',
    start_date: '2026-03-08',
    end_date: '',
    deadline: '2027-03-05',
    summary:
      'A starter book code for one Workbench, one Storage Box, ten Lumber, five Sturdy Stick and five Stone.',
    key_facts: [
      'Released on March 8, 2026.',
      'Came with the Pokemon Pokopia official starter book sold in Japan.',
      'The other community code list records the same promotion as the Crafting Support Set, with a March 5, 2027 deadline.',
    ],
    source_label: 'Pokopia Wiki: Crafting Set (starter book code)',
    source_url: 'https://pokopiawiki.com/events/crafting-set-2',
    guide_slugs: ['mystery-gift-codes'],
    data_status_note:
      'Archived launch-window promotion. The reward and the release day come from the community event archive, and the deadline comes from the community code list, which names the promotion differently.',
  },
  {
    id: 'event-daily-support-set',
    slug: 'daily-support-set',
    title: 'Daily Support Set',
    status: 'archived',
    start_date: '2026-03-15',
    end_date: '',
    deadline: '',
    summary:
      'A magazine code for one Large Mirror, one Storage Box, ten Leppa Berry and ten Tomato Seeds.',
    key_facts: [
      'Released on March 15, 2026, with the Coro Coro April 2026 issue.',
      'Came with the Coro Coro April 2026 magazine issue.',
      'Neither community source publishes a deadline for this code, so none is claimed here.',
    ],
    source_label: 'Pokopia Wiki: Daily Support Set',
    source_url: 'https://pokopiawiki.com/events/daily-support-set',
    guide_slugs: ['mystery-gift-codes'],
    data_status_note:
      'Archived launch-window promotion. The reward and the release day come from the community event archive, and no community source publishes an expiry for it.',
  },
  {
    id: 'event-chansey-plan',
    slug: 'chansey-plan',
    title: 'Chansey Plan',
    status: 'archived',
    start_date: '2026-03-31',
    end_date: '2026-10-07',
    deadline: '',
    summary:
      'The code P0K0P1AGARDENS, given for the Pokopia Gardens activations in London, Berlin and Paris, for a Chansey Plant.',
    key_facts: [
      'Ran in Europe from March 31 to October 7, 2026.',
      'Came from the Pokopia Gardens live activations in Acton, London, Berlin and Paris.',
      'The code is P0K0P1AGARDENS, and the other community code list calls the same reward the Lucky Tree plant.',
    ],
    source_label: 'Pokopia Wiki: Chansey Plan',
    source_url: 'https://pokopiawiki.com/events/chansey-plan',
    guide_slugs: ['mystery-gift-codes'],
    data_status_note:
      'Archived launch-window promotion. The code, the reward and the European window come from the community event archive, and the community code list records the same code with a different reward name.',
  },
  {
    id: 'event-furniture-set',
    slug: 'furniture-set',
    title: 'Furniture Set',
    status: 'archived',
    start_date: '2026-04-15',
    end_date: '',
    deadline: '2026-07-12',
    summary:
      'A magazine code for one Poke Ball Chest, one Poke Ball table and one Poke Ball light.',
    key_facts: [
      'Released on April 15, 2026, with the Coro Coro May 2026 issue.',
      'Came with the Coro Coro May 2026 magazine issue.',
      'The other community code list records the same promotion as the Monsterball Set, with a July 12, 2026 deadline.',
    ],
    source_label: 'Pokopia Wiki: Furniture Set',
    source_url: 'https://pokopiawiki.com/events/furniture-set',
    guide_slugs: ['mystery-gift-codes'],
    data_status_note:
      'Archived launch-window promotion. The reward and the release day come from the community event archive, and the deadline comes from the community code list, which names the promotion differently.',
  },
]

// ------------------------------------------------------------------- validation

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

// The meta gate truncates a title at 40 characters before comparing it, so a
// duplicate can only be caught on the truncated form.
function cleanTitle(title, maxLength = 40) {
  const normalized = String(title || '')
    .replace(/\s+\|\s+Pokopia Portal$/i, '')
    .replace(/\bUltimate\b/gi, 'Complete')
    .replace(/\bDefinitive\b/gi, 'Source-Aware')
    .replace(/\bMeta Rankings?\b/gi, 'Priority Index')
    .replace(/\s+/g, ' ')
    .trim()
  if (normalized.length <= maxLength) return normalized
  const candidate = normalized.slice(0, maxLength + 1)
  const lastSpace = candidate.lastIndexOf(' ')
  const boundary = lastSpace >= Math.floor(maxLength * 0.65) ? lastSpace : maxLength
  return candidate.slice(0, boundary).replace(/[,:;|\-]+$/g, '').trim()
}

const newsRecords = [copycatNews]
const guideRecords = [copycatGuide, mysteryGiftGuide, sudowoodoGuide]

for (const record of newsRecords) {
  assertRange(`${record.slug} excerpt`, record.excerpt, 50, 160)
  assertRange(`${record.slug} seo_description`, record.seo_description, 55, 160)
  assertRange(`${record.slug} seo_title`, record.seo_title, 12, 40)
  if (!record.content.includes('\n\n')) throw new Error(`${record.slug} content needs paragraphs`)
  if (!record.confirmed_facts.length) throw new Error(`${record.slug} needs confirmed_facts`)
  if (!record.reader_takeaways.length) throw new Error(`${record.slug} needs reader_takeaways`)
  if (!record.claim_limits.length) throw new Error(`${record.slug} needs claim_limits`)
  if (!record.recheck_triggers.length) throw new Error(`${record.slug} needs recheck_triggers`)
  if (record.data_status_note.length < 60) throw new Error(`${record.slug} needs a longer data_status_note`)
}

for (const record of guideRecords) {
  assertRange(`${record.slug} answer`, record.answer, 50, 160)
  assertRange(`${record.slug} seo_description`, record.seo_description, 55, 160)
  assertRange(`${record.slug} seo_title`, record.seo_title, 12, 70)
  if (wordCount(record.answer) < 20) throw new Error(`${record.slug} answer is too short for the snippet`)
  if (wordCount(record.content) < 250) throw new Error(`${record.slug} content is under 250 words`)
  if (record.steps.length < 4) throw new Error(`${record.slug} needs at least four steps`)
  if (record.faqs.length < 4) throw new Error(`${record.slug} needs at least four faqs`)
  if (!record.confirmed_context.length) throw new Error(`${record.slug} needs confirmed_context`)
  if (!record.editorial_limits.length) throw new Error(`${record.slug} needs editorial_limits`)
  if (!record.source_notes.length) throw new Error(`${record.slug} needs source_notes`)
  if (!record.sources.length) throw new Error(`${record.slug} needs sources`)
  if (record.data_status_note.length < 60) throw new Error(`${record.slug} needs a longer data_status_note`)
}

const existingNews = readJson(path.join(dataDir, 'news.json'))
const existingGuides = readJson(path.join(dataDir, 'guides.json'))
const pokedex = readJson(path.join(dataDir, 'pokedex-verified.json'))
const habitatDetails = readJson(path.join(dataDir, 'habitat-details.json'))

const pokedexSlugs = new Set(pokedex.pokemon.map((entry) => entry.slug))
const habitatSlugs = new Set(Object.keys(habitatDetails.records || {}))
const guideSlugs = new Set(existingGuides.map((guide) => guide.slug))
for (const record of guideRecords) guideSlugs.add(record.slug)

for (const record of [...newsRecords, ...guideRecords]) {
  for (const slug of (record.related_guides || '').split(',').filter(Boolean)) {
    if (!guideSlugs.has(slug)) throw new Error(`${record.slug} links a missing guide: ${slug}`)
  }
}
for (const record of guideRecords) {
  for (const slug of record.related_pokedex || []) {
    if (!pokedexSlugs.has(slug)) throw new Error(`${record.slug} links a missing Pokemon: ${slug}`)
  }
  for (const slug of record.related_habitat_slugs || []) {
    if (!habitatSlugs.has(slug)) throw new Error(`${record.slug} links a missing habitat: ${slug}`)
  }
}

const titleOwner = new Map()
for (const guide of existingGuides) titleOwner.set(cleanTitle(guide.title).toLowerCase(), `guide:${guide.slug}`)
for (const item of existingNews) titleOwner.set(cleanTitle(item.title).toLowerCase(), `news:${item.slug}`)
for (const record of [...newsRecords, ...guideRecords]) {
  const key = cleanTitle(record.title).toLowerCase()
  const owner = titleOwner.get(key)
  if (owner && owner !== `news:${record.slug}` && owner !== `guide:${record.slug}`) {
    throw new Error(`duplicate title after truncation: "${cleanTitle(record.title)}" is already used by ${owner}`)
  }
  titleOwner.set(key, `news:${record.slug}`)
}

// The guide keyword is the cannibalization key, so it has to stay unique.
const keywordOwner = new Map(existingGuides.map((guide) => [guide.seo_keyword, guide.slug]))
for (const record of guideRecords) {
  const owner = keywordOwner.get(record.seo_keyword)
  if (owner && owner !== record.slug) {
    throw new Error(`${record.slug} reuses the seo_keyword of ${owner}`)
  }
  keywordOwner.set(record.seo_keyword, record.slug)
}

// ------------------------------------------------------------------- publishing

const newsPath = path.join(dataDir, 'news.json')
const news = readJson(newsPath)
const newsIndex = news.findIndex((item) => item.slug === copycatNews.slug)
if (newsIndex === -1) {
  // The archive pages sit under the four newest published pages.
  news.splice(4, 0, copycatNews)
} else {
  news[newsIndex] = copycatNews
}
writeJson(newsPath, news)

const guidesPath = path.join(dataDir, 'guides.json')
const guides = readJson(guidesPath)
const addedGuides = []
for (const record of guideRecords) {
  const index = guides.findIndex((guide) => guide.slug === record.slug)
  if (index === -1) {
    guides.push(record)
    addedGuides.push(record.slug)
    continue
  }
  guides[index] = record
}
writeJson(guidesPath, guides)

// The tracker gains the six launch-window code promotions, and the April Fools
// event it already carried gains the news page and the new guide.
const eventsPath = path.join(dataDir, 'events.json')
const events = readJson(eventsPath)
// Every event carries a deadline field so the tracker template can read it
// without a missing-key guard, and the code promotions carry the day their
// code was valid to as well as the day it was released.
for (const event of events) {
  if (event.deadline === undefined) event.deadline = ''
  if (event.end_date === undefined) event.end_date = ''
}
for (const record of codeEvents) {
  const event = {
    ...record,
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: '',
    reviewed_at: reviewedAt,
  }
  const index = events.findIndex((item) => item.slug === record.slug)
  if (index === -1) events.push(event)
  else events[index] = { ...events[index], ...event }
}

const aprilFools = events.find((event) => event.slug === 'april-fools-day')
if (aprilFools) {
  aprilFools.news_slug = 'pokemon-pokopia-copycat-challenge-impersonation-quiz'
  aprilFools.guide_slugs = [
    'pokemon-pokopia-copycat-challenge-impersonation-quiz',
    'how-to-get-inflatable-sudowoodo',
  ]
  aprilFools.key_facts = [
    'Ran on April 1, 2026 only.',
    'Required a rebuilt Pokemon Center.',
    'Residents gave an impersonation quiz and three correct answers claimed the Inflatable Sudowoodo.',
    'The community archive calls the same single day the Copycat Challenge.',
  ]
  aprilFools.reviewed_at = reviewedAt
  aprilFools.data_status_note =
    'Archived after the April 1, 2026 end date. The community archive calls the same day the Copycat Challenge and records the impersonation quiz, and the two names are kept together here.'
}
writeJson(eventsPath, events)

// The tracker is a hand-written page, so its review day is declared here.
const reviewDatesPath = path.join(dataDir, 'page-review-dates.json')
const reviewDates = readJson(reviewDatesPath)
reviewDates['/news/weekly-event-tracker/'] = reviewedAt
writeJson(reviewDatesPath, reviewDates)

console.log(`News published: ${copycatNews.slug}`)
console.log(`Guides added: ${addedGuides.length ? addedGuides.join(', ') : 'none (already published)'}`)
console.log('Guides enriched: mystery-gift-codes, how-to-get-inflatable-sudowoodo')
console.log(`Events added: ${codeEvents.length} launch-window code promotions`)
console.log('Events linked: the April Fools event now points at the Copycat news page and the new guide.')
