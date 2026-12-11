#!/usr/bin/env node
/**
 * Release packet: Mosslax, the Collect exchanges and the daily routine.
 *
 * Three near-verbatim pokopiawiki.com copies are rewritten from community
 * pages that were fetched and read on December 11, 2026, with the Nintendo
 * Support update history cited where it is the only source for a fact.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/guides/mosslax-guide
 *   https://pokopiaguide.com/guides/beginner-guide
 *
 * Official source:
 *   https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const MOSSLAX_SOURCE = {
  label: 'Pokopia Guide: Pokopia Mosslax Guide - Offering Buffs and Best Food',
  url: 'https://pokopiaguide.com/guides/mosslax-guide',
  type: 'community',
}
const BEGINNER_SOURCE = {
  label: 'Pokopia Guide: Pokopia Beginner Guide - Tips and Daily Tasks',
  url: 'https://pokopiaguide.com/guides/beginner-guide',
  type: 'community',
}
const UPDATE_HISTORY_SOURCE = {
  label: 'Nintendo Support: Pokemon Pokopia update history',
  url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
  type: 'official',
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const MOSSLAX = {
  title: 'Mosslax in Pokemon Pokopia: Daily Buffs and What to Offer',
  seo_title: 'Pokemon Pokopia Mosslax Daily Buff Guide',
  seo_description:
    'Mosslax in Pokemon Pokopia gives a daily buff for one food offering: Dry for Ho-Oh and Lugia, Spicy for spawn rates, Sweet for ancient items.',
  seo_keyword: 'pokemon pokopia mosslax daily buff',
  category: 'guides',
  answer:
    'Mosslax is the moss-covered Snorlax that sleeps in your town in Pokemon Pokopia. It wakes up when you complete the Bleak Beach request "Brighten Things Up!", and then you can put one food offering on its plate each in-game day for a buff that lasts until 5:00 AM the next morning. The flavor of the food decides the buff.',
  content: `Mosslax is a moss-covered Snorlax sleeping in your town in Pokemon Pokopia. It is not a quest-giver and it does not hand out items - what it does is give you one daily buff, and the food you choose decides what that buff does.

It starts asleep. The community Mosslax guide says that once you progress through the Bleak Beach story and complete the request "Brighten Things Up!", which involves making the dark streets bright, Mosslax awakens. When it wakes, a plate appears in front of it.

The daily mechanic is simple and unforgiving. You can place food on the plate once per day to receive a buff. The buff stays active until 5:00 AM the following day and it cannot be changed afterwards, so the choice of food has to be made once, in advance, for the whole day.

The flavor of the offering picks the buff, and the guide gives one effect per flavor. No flavor makes Pokemon come somewhat or much closer to you. Spicy makes Pokemon appear somewhat or much more frequently in habitats. Dry makes Ho-Oh and Lugia somewhat or much more likely to appear. Sweet makes ancient items somewhat or much easier to find. Bitter makes rare items somewhat or much more likely to be found. Sour makes the shop somewhat or much more likely to stock desirable items. Each flavor has a moderate and a strong version, so the strength of the offering matters as much as the flavor.

The guide then gives the recipes it recommends for the three buffs most players care about.

For legendary hunting, the Dry flavor is the one to bring. A strong Ground Salad is the top recommendation for improving how often Ho-Oh and Lugia appear, with Mushroom Soup and Mushroom Hamburger Steak as moderate alternatives. That matters because Ho-Oh and Lugia feathers are needed for crafting the Clear Bell and the Tidal Bell.

For Pokedex completion, the Spicy flavor is the workhorse. A strong Crouton Salad, Herbal Soup or Hot Soup Bread greatly increases habitat spawn rates, and the guide calls this the best daily-use buff for most players.

For finding Mew, the Sweet flavor is the one. A strong Fluffy Bread greatly raises the drop rate for Mysterious Slate in the Withered Wastelands, with Himeri Salad and Potato Hamburger Steak as moderate alternatives. All 27 slates are required to unlock Mew.

What the source does not give is any number behind those words. There is no published percentage for the spawn rate, no definition of what "moderate" and "strong" mean numerically, and no buff duration beyond the reset at 5:00 AM. The daily offering is also one food a day, which is why the choice of flavor matters more than the quantity of food you cook.`,
  steps: [
    'Finish the Bleak Beach story and complete the request "Brighten Things Up!", which makes the dark streets bright and wakes Mosslax.',
    'Cook the food whose flavor matches what you want today - Dry for legendary appearances, Spicy for spawn rates, Sweet for ancient items, Bitter for rare items, Sour for shop stock.',
    'Put one offering on the plate in front of Mosslax before you start your day, because the buff lasts until 5:00 AM and cannot be changed once it is chosen.',
    'Check what the buff did before you leave town: Dry brings Ho-Oh and Lugia out more often, Spicy fills habitats faster, Sweet raises the Mysterious Slate drop rate in the Withered Wastelands.',
    'Repeat the offering each morning, since it is a once-a-day plate rather than a one-time unlock.',
  ],
  recommended_setup: [
    'Strong Dry food for legendary hunting - a strong Ground Salad is the guide top recommendation for Ho-Oh and Lugia appearances.',
    'Strong Spicy food as the everyday default, because the guide calls it the best daily-use buff for most players.',
    'Strong Sweet Fluffy Bread queued for the days you are hunting Mysterious Slate in the Withered Wastelands, since all 27 slates are needed to unlock Mew.',
    'A view of the town clock, because the offering locks in and the buff ends at 5:00 AM.',
  ],
  common_mistakes: [
    'Offering before the Bleak Beach request is done, because Mosslax stays asleep until "Brighten Things Up!" is finished.',
    'Expecting to swap the offering later, because the buff cannot be changed once the food is on the plate.',
    'Offering the same flavor every day, when the flavor is what decides the buff and the daily targets change.',
    'Reading "somewhat" and "much" as published percentages, because no source gives the numbers behind them.',
    'Expecting Mosslax to hand out items, when its function is the temporary daily buff and nothing else.',
  ],
  faqs: [
    {
      question: 'How do you wake up Mosslax in Pokemon Pokopia?',
      answer:
        'Progress through the Bleak Beach story and complete the request "Brighten Things Up!", which involves making the dark streets bright. A plate then appears in front of Mosslax for your daily offering.',
    },
    {
      question: 'What does Mosslax do in Pokemon Pokopia?',
      answer:
        'It gives one food offering per in-game day in exchange for a buff that lasts until 5:00 AM the following day. The flavor of the food decides whether the buff improves spawn rates, legendary appearances, item finds or shop stock.',
    },
    {
      question: 'Which food should you offer Mosslax for Ho-Oh and Lugia?',
      answer:
        'A Dry-flavored offering. The community guide names a strong Ground Salad as the top recommendation for Ho-Oh and Lugia appearances, with Mushroom Soup and Mushroom Hamburger Steak as moderate alternatives.',
    },
    {
      question: 'How do you get Mew in Pokemon Pokopia?',
      answer:
        'Mew needs all 27 Mysterious Slates, and the guide says a strong Sweet Fluffy Bread offered to Mosslax greatly raises the Mysterious Slate drop rate in the Withered Wastelands.',
    },
  ],
  confirmed_context: [
    'A community Mosslax guide read on December 11, 2026 states that Mosslax is a moss-covered Snorlax sleeping in your town, that it awakens after completing the Bleak Beach request "Brighten Things Up!", and that a plate then appears in front of it.',
    'The same guide states that you place food on the plate once per day to receive a buff, that the buff remains active until 5:00 AM the following day, and that it cannot be changed afterwards.',
    'The same guide maps the six flavors to their effects: no flavor brings Pokemon closer, Spicy increases habitat spawn rates, Dry makes Ho-Oh and Lugia more likely to appear, Sweet makes ancient items easier to find, Bitter makes rare items more likely, and Sour makes the shop more likely to stock desirable items, each in a moderate and a strong version.',
    'The same guide recommends a strong Ground Salad as the top Dry offering for Ho-Oh and Lugia appearances, a strong Crouton Salad, Herbal Soup or Hot Soup Bread as the best daily-use Spicy buff for Pokedex completion, and a strong Fluffy Bread as the best Sweet offering for raising the Mysterious Slate drop rate in the Withered Wastelands, noting that all 27 slates are required to unlock Mew.',
    'The same guide states that Mosslax does not hand out items itself and grants a temporary daily buff based on the dominant flavor and strength of the food.',
  ],
  editorial_limits: [
    'No source publishes a percentage for any buff, so the page repeats the guide’s wording - somewhat and much - rather than inventing numbers.',
    'No source defines what a moderate and a strong offering are in numeric terms.',
    'The buff duration is given only as the 5:00 AM reset, not in hours.',
    'The Mosslax guide names the Clear Bell and the Tidal Bell as the crafting goals for Ho-Oh and Lugia feathers, and the page does not add a drop rate for the feathers themselves.',
    'Nintendo publishes no Mosslax buff table, so every effect here comes from a community guide and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community Mosslax guide was read on December 11, 2026 and is rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Mosslax Guide: Location, Wake Up Quest and Boosts List" was rewritten in place rather than copied, because its original source could not be read.',
    'Mosslax is not in the verified Pokedex on this site, so the page names it and links the Pokemon the guide does name - Snorlax, Ho-Oh, Lugia and Mew.',
  ],
  sources: [MOSSLAX_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Mosslax buff table, so this guide is labelled community-confirmed. The wake-up condition, the daily offering rule and the flavor-to-buff table come from a community guide read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['snorlax', 'ho-oh', 'lugia', 'mew'],
  image_alt:
    'Pokemon Pokopia Mosslax guide illustration: a moss-covered Snorlax sleeping beside a plate of food with the five flavor icons above it',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const TRADING = {
  title: 'How to Trade with Gimmighoul and Gholdengo in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia Gimmighoul Trading Guide',
  seo_description:
    'How to trade with Gimmighoul and Gholdengo in Pokemon Pokopia: the Collect exchange, wing items for rare rewards, and the daily exchanges worth doing.',
  seo_keyword: 'pokemon pokopia gimmighoul gholdengo trading',
  category: 'guides',
  answer:
    'Gimmighoul and Gholdengo are the Collect partners in Pokemon Pokopia: you hand over surplus materials and they give items back. The official update history records that the lineup of items you can exchange with both through Collect was adjusted in version 3.0.0, and the community beginner guide says Gimmighoul takes excess wings for rare items.',
  content: `Collect is the exchange system in Pokemon Pokopia, and Gimmighoul and Gholdengo are the Pokemon who run it. You give up materials you have in surplus and they hand back items, and the two sides of that trade are set by a lineup rather than by you.

Nintendo says very little about the exchange, and the update history is the clearest thing it does say. The version 3.0.0 entry of December 8, 2026 records that the lineup of items which can be exchanged with Gimmighoul and Gholdengo through Collect was adjusted. That single line is the whole official record: it names both Pokemon, names the Collect feature, and confirms the exchange lineup can change between versions. No Nintendo page lists the current lineup item by item.

For the practical side, the beginner guide fills in the details. Gimmighoul exchanges excess wings for rare items, and the guide pairs that with a warning about not trading too many: keep at least five of each wing type, because five Rainbow Wings and five Silver Wings are required for the relevant encounters. That is a real tension in the system - the wings you want to trade are the same wings you want to keep.

Where the wings come from is also in the same guide: Ho-Oh and Lugia drop rare wings. They are also the Pokemon the legendary hunting buff in the Mosslax guide is designed to bring out more often.

The other exchange partner in the same game is Vespiquen. Three Honey for Vespiquen, up to four times a day, is what the beginner guide describes, with Combee named alongside it as the Pokemon behind the exchange. That one is a resource swap for furniture rather than a rare-item trade, and it is limited by attempts rather than by a lineup.

What the source does not support is the idea that framed items are the thing to trade. The version 3.0.0 update notes do add new photo frames, including Terastallization and Mega Evolution frames, but no source on this site connects framed items to the Gimmighoul and Gholdengo exchange, so the page does not repeat that claim. It is also worth saying plainly that no source publishes the exchange rates, the full item lineup or the odds of any particular reward, so a trader should plan on the lineup changing between updates rather than on a fixed table.`,
  steps: [
    'Keep spare materials rather than trading everything: the beginner guide advises holding at least five of each wing type, because five Rainbow Wings and five Silver Wings are needed for the relevant encounters.',
    'Collect wings from Ho-Oh and Lugia, which the beginner guide names as the source of rare wings.',
    'Visit Gimmighoul or Gholdengo and use the Collect exchange to trade surplus materials for items.',
    'Check the exchange lineup again after an update, because the official update history records that the lineup of items exchangeable with both Pokemon was adjusted in version 3.0.0.',
    'Use the Vespiquen exchange for furniture as well - three Honey per trade, up to four times a day, with Combee behind it.',
  ],
  recommended_setup: [
    'A surplus pile of wings, because the beginner guide says Gimmighoul exchanges excess wings for rare items.',
    'A separate reserve of five Rainbow Wings and five Silver Wings, because those are needed for the relevant encounters.',
    'Honey for the Vespiquen exchange, since three Honey per trade is the stated cost and you may trade up to four times a day.',
  ],
  common_mistakes: [
    'Trading every wing you have, when the guide advises keeping five of each wing type for the encounters that need them.',
    'Expecting a fixed exchange table, because the official update history records the Collect lineup being adjusted between versions.',
    'Expecting a published rate or reward list, because no source gives the odds for any exchange.',
    'Trading framed items for rewards, because no source on this site connects photo frames to the Collect exchange.',
    'Leaving the Vespiquen exchange for later in the day, because it is limited to four trades a day.',
  ],
  faqs: [
    {
      question: 'What is Collect in Pokemon Pokopia?',
      answer:
        'It is the exchange system where you hand over materials and receive items back. Gimmighoul and Gholdengo are the Pokemon you exchange with through Collect, as the official update history confirms.',
    },
    {
      question: 'What do Gimmighoul and Gholdengo trade for in Pokemon Pokopia?',
      answer:
        'Only the lineup change is on the record: the official update history notes that the items exchangeable with them through Collect were adjusted in version 3.0.0. The beginner guide says Gimmighoul exchanges excess wings for rare items, and no source publishes the full lineup.',
    },
    {
      question: 'Where do rare wings come from in Pokemon Pokopia?',
      answer:
        'Ho-Oh and Lugia drop rare wings, and the beginner guide advises keeping at least five of each wing type because five Rainbow Wings and five Silver Wings are needed for the relevant encounters.',
    },
    {
      question: 'Can you trade with Vespiquen in Pokemon Pokopia?',
      answer:
        'Yes. Three Honey for Vespiquen, up to four times a day, is what the beginner guide describes, and it names Combee as the Pokemon behind the exchange.',
    },
  ],
  confirmed_context: [
    'The Nintendo Support update history, read on December 11, 2026, records in version 3.0.0 of December 8, 2026 that the lineup of items that can be exchanged with Gimmighoul and Gholdengo through Collect was adjusted.',
    'The same update history records in version 3.0.0 that new photo frames were added, including Terastallization and Mega Evolution frames.',
    'A community beginner guide, read on December 11, 2026, states that Gimmighoul exchanges excess wings for rare items, that Ho-Oh and Lugia drop rare wings, and that at least five of each wing type should be kept because five Rainbow Wings and five Silver Wings are required for the relevant encounters.',
    'The same guide states that you can exchange three Honey with Vespiquen up to four times a day, and it names Combee alongside Vespiquen.',
    'The same guide states that most activities reset at 5:00 AM and that daily challenges, shop day items and the stamp rally all renew.',
  ],
  editorial_limits: [
    'No source publishes the current Collect item lineup for Gimmighoul or Gholdengo, and no Nintendo page lists it.',
    'No source publishes an exchange rate, a reward chance or a rarity table for any Collect exchange.',
    'No source connects photo frames or framed items to the Gimmighoul and Gholdengo exchange, so the page does not repeat that claim from the copy it replaces.',
    'The wing names Rainbow Wings and Silver Wings are used in the guide, but the guide does not say which Pokemon drop which of the two.',
    'Nintendo publishes only the adjustment note, so the substance of the trade comes from a community guide and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The Nintendo Support update history and the community beginner guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Gimmighoul Trading: Best Framed Items for Rare Rewards" was rewritten in place rather than copied, because its original source could not be read.',
    'That copy framed the trade around framed items; no source on this site supports that, so the page keeps the exchange system and drops the framed-item framing.',
  ],
  sources: [BEGINNER_SOURCE, UPDATE_HISTORY_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes only one line about the Collect exchange with Gimmighoul and Gholdengo, so this guide is labelled community-confirmed. The official update history is cited for the exchange lineup change, and the community beginner guide for the wings, the rare item rewards and the Vespiquen exchange.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['gimmighoul', 'gholdengo', 'ho-oh', 'lugia', 'vespiquen', 'combee'],
  image_alt:
    'Pokemon Pokopia trading guide illustration: Gimmighoul and Gholdengo at a Collect counter, with rare wings and Honey stacked beside them',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const DAILY = {
  title: 'Pokemon Pokopia Daily Activities: What to Do Each Morning',
  seo_title: 'Pokemon Pokopia Daily Activities Checklist',
  seo_description:
    'The Pokemon Pokopia daily checklist: challenges, shop items, stamp rally, crops, Drifloon and the Dream Island, comfort checks, all resetting at 5 AM.',
  seo_keyword: 'pokemon pokopia daily activities checklist',
  category: 'guides',
  answer:
    'Most Pokemon Pokopia activities reset at 5:00 AM, so the daily loop is short. The community beginner guide lists the morning set: Daily Challenges for Life Coins, Shop Day items, the Stamp Rally stamp, watering and harvesting crops, a Drifloon visit for the Dream Island, collecting glowing blocks and lost items, checking each Pokemon comfort, and offering food to Mosslax.',
  content: `Pokemon Pokopia runs on a daily loop, and the loop resets early. The community beginner guide is blunt about it: most activities reset at 5:00 AM, so the point is to keep up with them every day rather than to catch up at the weekend. The clock that matters is the Switch 2 clock, which is why the reset can fall at an awkward hour in a player's own timezone.

The morning list the guide gives runs in a sensible order, from money to collection to care.

Money first. The Daily Challenges refresh each day and pay in Life Coins, and the guide adds that weekly Challenge Days offer more. Next to that, the shop carries today-only items and special Shop Day items, and the daily Stamp Rally stamp has to be claimed.

Then the field. Watering and harvesting crops comes next, then visiting Drifloon with a Doll to reach the Dream Island, then collecting the things that reset overnight: newly reset glowing blocks, lost items, fossils and tablets. The Dream Island visit is the one with a hard limit - only one island per day - so it belongs near the top of the list rather than the bottom.

Then the residents. Checking each Pokemon's comfort once and fulfilling their requests comes next, because requests renew every day and are the main source of recipes and rewards. The daily exchanges sit here too: three Honey for Vespiquen, up to four times a day, and one food offering for Mosslax. Finally there is the housekeeping: restore PP once at each Pokemon Center if you need to, and check a powered vending machine for a random drink.

Crops have their own small rules. Vegetables growing in the field can be watered once a day, and a Pokemon with the Moisten specialty and a Water Bucket can automate the watering, which is the difference between a daily chore and a permanent setup. It also advises buying seeds early and multiplying them through cultivation, that crops can be fully harvested using Cut, and that flowers can be relocated with Cultivate. Leaves are renewable by cutting grass grown through Leafage, and blocks and other materials can be replenished at Dream Island.

One more standing tip belongs with the loop: natural berry and flower types vary with your save data, and the other seeds come from shops, map exploration or duplication. That is why the seed list a friend gives you is not always the list you have.

Everything above is a repeat-every-day checklist. The parts that are not daily are the stretches of the game that are gated by progress rather than by the clock - the environment level a town has to reach, the requests that unlock new areas, and the DLC parts that arrive on their own dates.`,
  steps: [
    'Check the clock first: most activities reset at 5:00 AM on the Switch 2 clock, so a late session may miss the window.',
    'Clear the Daily Challenges for Life Coins, then check the shop for today-only and Shop Day items, and claim the Stamp Rally stamp.',
    'Visit Drifloon with a Doll early, because only one Dream Island can be entered per day and the island resets at 5:00 AM.',
    'Water and harvest crops, collect the reset glowing blocks, lost items, fossils and tablets, and check each Pokemon comfort once and fulfil their requests.',
    'Run the daily exchanges - three Honey for Vespiquen, up to four times, and one food offering for Mosslax - and restore PP once at each Pokemon Center if you need to.',
    'Set up automation where it pays: a Pokemon with the Moisten specialty and a Water Bucket waters the crops for you.',
  ],
  recommended_setup: [
    'A Pokemon with the Moisten specialty and a Water Bucket, because the guide says that automates the daily watering.',
    'Seeds bought early and multiplied through cultivation, since natural berry and flower types vary with your save data.',
    'A Doll ready for Drifloon, because the Dream Island entry is limited to one island per day.',
    'Honey in the bag for the Vespiquen exchange, and a food cooked for the Mosslax offering, since both reset daily.',
  ],
  common_mistakes: [
    'Leaving the Dream Island visit until the end of the day, when the daily island limit and the 5:00 AM reset can cost you the slot.',
    'Expecting natural seeds to match a friend list, because berry and flower types vary with each save data.',
    'Watering crops twice a day, when crops can be watered once a day.',
    'Skipping the comfort check, since requests renew every day and completing them is where recipes and rewards come from.',
    'Trading every wing and Honey away, because some of those materials are needed for the encounters and the exchanges that use them.',
  ],
  faqs: [
    {
      question: 'What time do Pokemon Pokopia daily tasks reset?',
      answer:
        'Most of them reset at 5:00 AM, according to the community beginner guide, and the game follows the Switch 2 clock, so the advice is to keep up with them every day.',
    },
    {
      question: 'What should I do first each day in Pokemon Pokopia?',
      answer:
        'Daily Challenges, the Shop Day items and the Stamp Rally stamp come first, then the Dream Island visit through Drifloon, then crops, collecting and the comfort checks for each Pokemon.',
    },
    {
      question: 'How do you water crops in Pokemon Pokopia?',
      answer:
        'Crops such as vegetables growing in the field can be watered once a day, and a Pokemon with the Moisten specialty together with a Water Bucket can automate the watering.',
    },
    {
      question: 'How often can you visit a Dream Island in Pokemon Pokopia?',
      answer:
        'Once per day. The community Dream Island guide says you may enter only one island per day with a Doll shown to Drifloon, and the island resets at 5:00 AM.',
    },
  ],
  confirmed_context: [
    'A community beginner guide, read on December 11, 2026, states that most activities reset at 5:00 AM and advises trying to keep up with them every day.',
    'The same guide lists the morning routine: complete the refreshed Daily Challenges for Life Coins with weekly Challenge Days offering more, check today-only and special Shop Day items, claim the daily Stamp Rally stamp, water and harvest crops, visit Drifloon with a Doll to access Dream Island, collect newly reset glowing blocks, lost items, fossils and tablets, check each Pokemon comfort once and fulfil requests, exchange three Honey with Vespiquen up to four times, restore PP once at each Pokemon Center if needed, offer food to Mossy Snorlax after befriending it, and check a powered vending machine for a random drink.',
    'The same guide states that crops such as vegetables growing in the field can be watered once a day, and that a Pokemon with Moisten and a Water Bucket can automate watering.',
    'The same guide states that seeds should be bought early because they can be multiplied through cultivation, that crops can be fully harvested using Cut, that flowers can be relocated with Cultivate, that leaves are renewable by cutting grass grown through Leafage, and that blocks and other materials can be replenished at Dream Island.',
    'The same guide states that natural berry and flower types vary with save data, while other seeds are available through shops, map exploration or duplication.',
    'The community Dream Island guide, as published on this site, states that you may enter only one island per day and that the island resets at 5:00 AM.',
  ],
  editorial_limits: [
    'No source publishes how many Life Coins a Daily Challenge pays, so the page gives no amounts.',
    'No source publishes the exact contents of the Stamp Rally, the today-only shop stock or the vending machine drinks.',
    'The 5:00 AM reset is stated by the community guides and follows the Switch 2 clock; Nintendo does not publish a reset time.',
    'No source publishes a per-request reward table, so the page says where requests pay out without listing amounts.',
    'Nintendo publishes no daily checklist, so every item on this page comes from community guides and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community beginner guide was read on December 11, 2026 and is rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokopia Daily Activities Guide: Your Morning Checklist" was rewritten in place rather than copied, because its original source could not be read.',
    'The Dream Island daily limit is cited from the Dream Island guide already published on this site, so the two pages agree.',
  ],
  sources: [BEGINNER_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no daily checklist or reset time, so this guide is labelled community-confirmed. Every item on the morning list comes from a community beginner guide read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['drifloon', 'vespiquen', 'combee', 'gimmighoul', 'snorlax', 'scyther', 'drilbur'],
  image_alt:
    'Pokemon Pokopia daily checklist illustration: a morning town with a stamp rally, crops, Drifloon with a doll and a plate of food for Mosslax',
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
  { slug: 'mosslax-location-wake-up-guide', guide: MOSSLAX },
  { slug: 'gimmighoul-trading-framed-items-rare-rewards', guide: TRADING },
  { slug: 'daily-activities-guide', guide: DAILY },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Mosslax, trading and daily release aborted:')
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
