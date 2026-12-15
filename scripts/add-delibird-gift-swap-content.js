const fs = require('fs')
const path = require('path')

/**
 * Adds the Delibird's Gift Swap coverage: one news article, three guides, and
 * the curated event dataset the weekly event tracker renders.
 *
 * The event is live. It runs from December 11, 2026 to January 10, 2027, so
 * the dates in this file are the source's dates and every claim carries the
 * community source that made it.
 */

const root = path.join(__dirname, '..')

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8').replace(/^﻿/, ''))
}

function writeJson(file, data) {
  fs.writeFileSync(path.join(root, file), `${JSON.stringify(data, null, 2)}\n`)
}

const REVIEWED_AT = '2026-12-15'
const PUBLISHED_AT = Math.floor(Date.UTC(2026, 11, 15) / 1000)

const EVENT_SOURCE = {
  label: "Pokopia Guide: Delibird's Gift Swap: Dates, All Rewards & Habitat",
  url: 'https://pokopiaguide.com/events/delibirds-gift-swap',
  type: 'community',
}

const UPDATE_HISTORY_SOURCE = {
  label: 'Nintendo Support: How to Update Pokemon Pokopia',
  url: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71348/p/1095/c/120',
  type: 'official',
}

const newsAddition = {
  id: 'news020',
  title: "Pokemon Pokopia Delibird's Gift Swap: Dates, Gift Box Budget and the New Year Fireworks",
  seo_title: "Pokemon Pokopia Delibird's Gift Swap: Dates and Rewards",
  seo_description:
    "Delibird's Gift Swap runs in Pokemon Pokopia from December 11, 2026 to January 10, 2027. Here are the two event phases, the gift box budget, and how to get the New Year fireworks launcher.",
  slug: 'pokemon-pokopia-delibirds-gift-swap-event',
  category: 'event',
  excerpt:
    "Delibird's Gift Swap runs from December 11, 2026 at 5:00 a.m. until January 10, 2027 at 4:59 a.m. local time. The event splits into two phases on December 26, and the currency and reward list change at that boundary.",
  content:
    "Delibird's Gift Swap is running now. The community event guide gives the schedule as December 11, 2026 at 5:00 a.m. to January 10, 2027 at 4:59 a.m., timed to the console's local clock. It is a free event, and the paid Dazzling Decorations pass is not required for it.\n\nTaking part takes a rebuilt Pokemon Center and the current software. The guide asks for version 3.0.0 or later, an internet connection for the first start of the event, and a town where the Pokemon Center has been rebuilt. Cloud Islands and Bubbly Basin do not host this event, and talking to Delibird near the Center registers it in the event Pokedex. A Nintendo Switch Online membership is not needed for solo play.\n\nThe event has two phases, and December 26 is the line between them. Phase 1 runs from December 11 at 5:00 a.m. until December 26 at 4:59 a.m. Phase 2 runs from December 26 at 5:00 a.m. until January 10 at 4:59 a.m. The currency you can spend and the rewards on offer change at that boundary, so white boxes should be spent before it. The guide states that Phase 2's full exchange list is not confirmed yet, so the Phase 1 table is the one with a published price list.\n\nThe boxes come from a Dream Island. You show Drifloon a doll, travel to the island, and pick up the gift boxes scattered around it. Ordinary dolls work; the Butterfree doll is optional and belongs to the paid DLC. Phase 1 provides both white and red boxes and Phase 2 provides red boxes, and the amount varies from visit to visit, so the guide recommends spreading the collection over several days rather than assuming a fixed yield. One trap is worth knowing: boxes moved intact with Magnet Rise are decorative objects, not exchange currency, so the collectible gifts have to be picked up by hand.\n\nThe Phase 1 prices are published. One of each exchange bundle costs 75 white boxes, and the habitat needs a second Ornamental Stantler on top of that, so the guide budgets 85 white boxes for everything, or 25 for the habitat alone. The bundle covers the special platter, decorated tree, presents, jukebox, Delibird clock, stocking, festive awning, sleigh, snowflake party cooking pot, one Ornamental Stantler, and the festive wall decoration, which gives 10 pieces per exchange.\n\nDelibird's habitat is two Ornamental Stantler placed in front of one Sleigh, and the furnishings stay in the town after the event ends. During the event Delibird remains at the exchange counter, so an empty-looking habitat is not a bug.\n\nThe New Year fireworks are the reason to start early. You receive the Snowflake party cooking pot from Delibird, add 20 Red gift boxes and assign five Pokemon to the party including a Build helper, finish the party, and speak to Delibird for the Countdown fireworks launcher. Placed in town, its lights start counting down on December 26 and it launches fireworks at the New Year transition according to the console clock. White boxes are for the Part 1 exchanges and are not the party ingredient.\n\nEvery date and quantity above comes from one community event guide read on December 15, 2026. Nintendo does not publish a running event calendar for Pokemon Pokopia, so this page is community-confirmed rather than official-confirmed, and the guide itself flags the Phase 2 exchange list as unconfirmed.",
  source_label: EVENT_SOURCE.label,
  source_url: EVENT_SOURCE.url,
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  published_at: PUBLISHED_AT,
  updated_at: REVIEWED_AT,
  image_url: '',
  image_alt:
    'Editorial cover card for the Pokemon Pokopia Delibird Gift Swap event source roundup',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides:
    'how-to-get-new-year-fireworks-launcher,how-to-get-delibirds-gift-boxes,how-to-build-delibirds-habitat,pokemon-center-pc-daily-routine',
  source_review_notes: [
    'Primary source: the Pokopia Guide Delibird’s Gift Swap event page, read on December 15, 2026.',
    'The schedule, phase boundary, exchange prices, habitat recipe and party steps are taken from that page.',
    'The version requirement is cross-checked against the official Nintendo update history, which lists ver. 3.0.0 as the December 8, 2026 update.',
  ],
  claim_limits: [
    'Do not describe this as an official Nintendo event announcement; Nintendo publishes no event calendar for Pokemon Pokopia.',
    'Do not publish a Phase 2 exchange list; the source says that list is not confirmed yet.',
    'Do not carry the Phase 1 prices into Phase 2, because the currency and rewards change on December 26.',
    'Do not add drop rates or a fixed box yield, because the source records that the amount varies.',
  ],
  recheck_triggers: [
    'The source publishes the Phase 2 exchange list or a revised Phase 2 reward table.',
    'The event is extended, rerun, or replaced with a different event.',
    'The source corrects the phase boundary dates, the exchange prices, or the party requirements.',
  ],
  confirmed_facts: [
    'The community event guide gives the event period as December 11, 2026 at 5:00 a.m. through January 10, 2027 at 4:59 a.m. local time.',
    'The event is free and does not require the paid Dazzling Decorations pass.',
    'Participation needs version 3.0.0 or later, an internet connection for the first start, and a town with a rebuilt Pokemon Center.',
    'Cloud Islands and Bubbly Basin do not host the event.',
    'Phase 1 runs until December 26 at 4:59 a.m. and Phase 2 runs from December 26 at 5:00 a.m. until January 10 at 4:59 a.m.',
    'Gift boxes are collected on a Dream Island reached by showing Drifloon a doll.',
    'One of each Phase 1 exchange bundle costs 75 white boxes, and 85 white boxes covers the bundles plus the habitat.',
    'Delibird’s habitat takes two Ornamental Stantler in front of one Sleigh, and the furnishings stay in the town after the event.',
    'The party takes 20 Red gift boxes and five Pokemon including a Build helper, and the Countdown fireworks launcher is the reward.',
    'The launcher lights start counting down on December 26 and it launches fireworks at the New Year transition.',
  ],
  reader_takeaways: [
    'Start collecting white boxes now, because the accepted currency changes on December 26.',
    'The New Year fireworks need 20 Red gift boxes and a party of five Pokemon with a Build helper, which is the part with a deadline inside the event.',
    'Pick up the collectible boxes by hand; boxes moved intact with Magnet Rise are decoration and cannot be exchanged.',
    'Every date here is from a community guide, so check the source page before planning around a reward that is still unconfirmed.',
  ],
  data_status_note:
    'Community-confirmed live event coverage. The dates, prices and party steps come from one community event guide read on December 15, 2026, and the Phase 2 exchange list is not confirmed by that source.',
}

const guides = [
  {
    id: 'guid310',
    title: 'How to Get the New Year Fireworks Launcher in Pokemon Pokopia',
    slug: 'how-to-get-new-year-fireworks-launcher',
    category: 'guides',
    seo_keyword: 'pokemon pokopia new year fireworks launcher',
    content:
      "The Countdown fireworks launcher is the reward for finishing Delibird's party during Delibird's Gift Swap. The community event guide gives the event as running from December 11, 2026 at 5:00 a.m. to January 10, 2027 at 4:59 a.m. on the console's local clock, and the launcher itself is tied to the New Year countdown rather than to the end of the event.\n\nThe party has four ingredients and they are all counted. You need 20 Red gift boxes, you need five Pokemon assigned to the party, one of those five has to be a Build helper, and the party has to be finished before you talk to Delibird again. The launcher is what Delibird hands over when the party is done.\n\nThe boxes are the part that takes planning. Red gift boxes are picked up on a Dream Island, which you reach by showing Drifloon a doll. The guide warns that the amount varies between visits, so the 20 boxes are a budget spread over several days rather than a single trip. It also warns that a box moved intact with Magnet Rise is a decorative object and not exchange currency, so the party boxes have to be collected by hand.\n\nThe snowflake party cooking pot comes from the same counter as the Phase 1 exchanges. The first pot is given to you; a second one costs 10 white boxes. The guide is explicit that white boxes are the Part 1 exchange currency and are not the party ingredient, so mixing them up will stall the party.\n\nThe timing is what makes this item different from every other reward in the event. Once the launcher is placed in your town, its lights start counting down on December 26, and it launches fireworks at the New Year transition according to the console clock. That countdown starts on its own, so the launcher does not need to be placed before December 26, but the party that earns it has to be finished while the event is running.\n\nThe event splits in two on December 26, and Phase 2 provides red boxes while Phase 1 provides both colours. That boundary matters for this page in one specific way: the party is a Phase 2 ingredient, so the red boxes need to be collected after December 26, and the guide's Phase 2 exchange list is not confirmed yet.\n\nEverything here is from one community event guide read on December 15, 2026. Nintendo publishes no event calendar for Pokemon Pokopia, so the page is community-confirmed rather than official-confirmed, and the launcher, the box counts and the party steps are the source's figures rather than Nintendo's.",
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt:
      'Pokemon Pokopia New Year fireworks guide illustration: a countdown launcher lighting up over a snowy town',
    answer:
      'To get the New Year fireworks launcher in Pokemon Pokopia, finish Delibird’s party during Delibird’s Gift Swap. The party needs 20 Red gift boxes and five Pokemon including a Build helper, and Delibird hands over the launcher once the party is complete. Its lights count down from December 26 and it fires at the New Year transition.',
    steps: [
      'Update to version 3.0.0 or later and rebuild the Pokemon Center, because the event needs both and it does not run on Cloud Islands or in Bubbly Basin.',
      'Show Drifloon a doll and travel to a Dream Island to start collecting Red gift boxes, budgeting several days because the amount varies.',
      'Pick the boxes up by hand, because a box moved intact with Magnet Rise is decoration and cannot be spent on the party.',
      'Take the Snowflake party cooking pot from Delibird, adding 20 Red gift boxes to it.',
      'Assign five Pokemon to the party and make sure one of them has the Build specialty, then finish the party.',
      'Talk to Delibird again to receive the Countdown fireworks launcher, and place it in your town before the New Year.',
    ],
    recommended_setup: [
      'A party of five Pokemon with a Build helper among them, because the guide counts both the number of Pokemon and the helper.',
      'A stock of Red gift boxes banked across several visits, because the source records that the yield varies.',
      'A free outdoor spot in town for the launcher, since its lights count down in place and it fires at the transition.',
    ],
    common_mistakes: [
      'Spending white boxes on the party, because the guide states that the party ingredient is 20 Red gift boxes and that white boxes are the Part 1 exchange currency.',
      'Collecting boxes with Magnet Rise and expecting to spend them, because a box moved intact is a decorative object.',
      'Assigning five Pokemon but leaving out a Build helper, which stops the party from progressing.',
      'Expecting the Phase 2 exchange list to be the same as Phase 1, because the currency and the rewards change on December 26.',
      'Looking for the launcher before the party is finished, since Delibird gives it over only after the party is complete.',
    ],
    faqs: [
      {
        question: 'How do you get the New Year fireworks in Pokemon Pokopia?',
        answer:
          'You finish Delibird’s party during Delibird’s Gift Swap. The party takes 20 Red gift boxes and five Pokemon including a Build helper, and Delibird hands over the Countdown fireworks launcher once it is done.',
      },
      {
        question: 'When does the countdown start?',
        answer:
          'The guide says the launcher’s lights start counting down on December 26, when the event moves into its second phase, and that it launches fireworks at the New Year transition according to the console clock.',
      },
      {
        question: 'Do I need the paid Expansion Pass for the fireworks?',
        answer:
          'No. The guide states the event is free and that the paid Dazzling Decorations pass is not required. The optional Butterfree doll for reaching the Dream Island is part of that paid content, but an ordinary doll works.',
      },
      {
        question: 'Can I still get the launcher after January 10, 2027?',
        answer:
          'The event period given by the source ends on January 10, 2027 at 4:59 a.m. The guide says the event does not restart and that only event habitats can be rebuilt afterwards, so a rerun would need a new announcement.',
      },
      {
        question: 'Is the launcher an official Nintendo reward?',
        answer:
          'It is community-confirmed. Nintendo publishes no event calendar for Pokemon Pokopia, so the launcher, the box counts and the party steps come from one community event guide read on December 15, 2026.',
      },
    ],
    data_status:
      'Community source guide',
    data_status_note:
      'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The launcher, the 20 Red gift boxes, the five-Pokemon party with a Build helper and the December 26 countdown come from a community event guide read on December 15, 2026.',
    verification_status: 'community-confirmed',
    verified_at: REVIEWED_AT,
    published_at: REVIEWED_AT,
    updated_at: REVIEWED_AT,
    image_rights_status: 'site_original',
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    image_rights_reviewed_at: REVIEWED_AT,
    image_usage_basis: 'site-owned original work',
    image_original_media: '',
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    index_status: 'indexable',
    confirmed_context: [
      'The community event guide, read on December 15, 2026, gives the event period as "2026-12-11 ~ 2027-01-10" and states that the event runs from "December 11, 2026 at 05:00 to January 10, 2027 at 04:59" on the console’s local clock.',
      'The same guide states that the party needs "20 Red gift boxes" and "five Pokémon", that one of them must be a "Build" helper, and that finishing the party and speaking to Delibird gives "the first-party Countdown fireworks launcher reward".',
      'The same guide states that the launcher’s lights "start counting down on December 26" and that it "launches fireworks at the New Year transition, according to the console clock".',
      'The same guide states that the Snowflake party cooking pot is received from Delibird, that "additional pots cost 10 white boxes", and that "White boxes are for Part 1 exchanges, not the party ingredient".',
      'The same guide states that gift boxes are collected by showing Drifloon a doll and visiting a Dream Island, that "the amount varies", and that "Boxes moved intact with Magnet Rise are decorative objects, not exchange currency".',
      'The same guide states that "Part 1 provides both colors; Part 2 provides red boxes" and that "Part 2’s full exchange list is not confirmed in this guide yet".',
      'The official Nintendo update history, read on the same day, lists ver. 3.0.0 as the update released on December 8, 2026, which is the version the event guide asks for.',
    ],
    editorial_limits: [
      'The event dates, the party requirements and the launcher come from one community event guide, not from Nintendo.',
      'The guide says the Phase 2 exchange list is not confirmed yet, so this page does not publish one.',
      'The launcher is described as a party reward and a countdown decoration; the source does not say the launcher can be obtained again after the event, and this page does not claim it can.',
      'No source gives a fixed number of gift boxes per island visit, so the page gives a budget and not a yield.',
    ],
    source_notes: [
      'The community event guide was read on December 15, 2026 and is rewritten here in Pokopia Portal words.',
      'The official update history was read on the same day and is cited only for the ver. 3.0.0 requirement and its date.',
    ],
    sources: [EVENT_SOURCE, UPDATE_HISTORY_SOURCE],
    seo_title: 'How to Get the New Year Fireworks Launcher in Pokemon Pokopia',
    seo_description:
      'The New Year fireworks launcher in Pokemon Pokopia comes from Delibird’s party: 20 Red gift boxes, five Pokemon including a Build helper, and a countdown that starts on December 26.',
    common_mistakes: [
      'Spending white boxes on the party instead of 20 Red gift boxes.',
      'Collecting gift boxes with Magnet Rise and then trying to spend them.',
      'Leaving out the Build helper from the five-Pokemon party.',
      'Assuming the Phase 1 exchange prices still apply after December 26.',
    ],
    game_version:
      'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community event guide read December 15, 2026',
    related_pokedex: ['delibird', 'drifloon'],
  },
  {
    id: 'guid311',
    title: 'How to Get White and Red Gift Boxes in Pokemon Pokopia',
    slug: 'how-to-get-delibirds-gift-boxes',
    category: 'guides',
    seo_keyword: 'pokemon pokopia white gift boxes red gift boxes',
    content:
      "White and Red gift boxes are the currency of Delibird's Gift Swap, and they are collected on a Dream Island rather than bought. The community event guide gives the event as running from December 11, 2026 at 5:00 a.m. to January 10, 2027 at 4:59 a.m. on the console's local clock.\n\nThe route is short. You show Drifloon a doll, which opens the way to a Dream Island, and you pick up the gift boxes lying around the island. Ordinary dolls work. The Butterfree doll is an optional extra that belongs to the paid DLC, and the guide says so plainly: it is not required.\n\nTwo things decide whether a visit is productive. The first is the phase. Phase 1, which runs until December 26 at 4:59 a.m., provides both white and red boxes. Phase 2, from December 26 at 5:00 a.m. until January 10, 2027, provides red boxes. The second is how the box is picked up. The guide warns that \"Boxes moved intact with Magnet Rise are decorative objects, not exchange currency\", so a box that is lifted and carried with Magnet Rise is scenery rather than a resource, and the collectible gift has to be picked up directly.\n\nThere is no fixed yield. The guide says the amount varies and recommends planning across several days instead of assuming a fixed number per island. The Phase 1 prices give a way to turn that into a target. One of each exchange bundle costs 75 white boxes, and Delibird's habitat needs a second Ornamental Stantler on top of the bundle, so the guide budgets 85 white boxes for the full set, or 25 white boxes for the habitat alone.\n\nWhat the 75 white boxes buy is a fixed list in Phase 1: the special platter, decorated tree, presents and stocking at 5 boxes each, the jukebox, Delibird clock, Ornamental Stantler and snowflake party cooking pot at 10 boxes each, the festive awning and the sleigh at 5 boxes each, and the festive wall decoration at 5 boxes for 10 pieces. Those prices are Phase 1 prices, and the currency and the reward list both change at the December 26 boundary, so the page does not carry them into the second phase.\n\nRed boxes have their own use rather than a shop price. The party that earns the New Year fireworks launcher takes 20 Red gift boxes, and that is a Phase 2 ingredient, so the red boxes that matter for the fireworks are the ones you collect after December 26.\n\nEvery date, price and rule on this page comes from one community event guide read on December 15, 2026. Nintendo publishes no event calendar for Pokemon Pokopia, so the page is community-confirmed, and the guide's own Phase 2 exchange list is still unconfirmed.",
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt:
      'Pokemon Pokopia gift box guide illustration: white and red gift boxes on a Dream Island beside Drifloon',
    answer:
      'To get white and Red gift boxes in Pokemon Pokopia, show Drifloon a doll, travel to a Dream Island and pick the boxes up by hand. Phase 1, which ends on December 26, 2026, gives both colours and Phase 2 gives red boxes only. One of each exchange bundle costs 75 white boxes.',
    steps: [
      'Update to version 3.0.0 or later, rebuild the Pokemon Center, and make sure you are in a town rather than on a Cloud Island or in Bubbly Basin, because the event does not run in those places.',
      'Show Drifloon a doll to reach a Dream Island; an ordinary doll works and the paid Butterfree doll is optional.',
      'Walk the island and pick the collectible gift boxes up directly, because a box moved intact with Magnet Rise cannot be spent.',
      'Spend white boxes before December 26 at 4:59 a.m., because the accepted currency and the reward list change at the phase boundary.',
      'Plan the Phase 1 bundle at 75 white boxes, or 85 if Delibird’s habitat is included, and spread the collection over several days because the yield varies.',
      'Keep collecting Red gift boxes after December 26, because the New Year party takes 20 of them.',
    ],
    recommended_setup: [
      'A doll you can show Drifloon, since that is the route onto the Dream Island where the boxes are.',
      'Room in the handy bag for the boxes you collect, since the amount varies and the total for the full set is 85.',
      'A date in mind before December 26, because the white boxes you are holding cannot be spent after the phase change.',
    ],
    common_mistakes: [
      'Using Magnet Rise to carry the boxes, which turns them into decorative objects that cannot be exchanged.',
      'Saving white boxes past December 26, when the currency and the available rewards change.',
      'Expecting the same box yield on every island visit, because the guide records that the amount varies.',
      'Looking for the boxes on a Cloud Island or in Bubbly Basin, neither of which hosts the event.',
      'Buying a paid doll to reach the island, when the guide says an ordinary doll is enough.',
    ],
    faqs: [
      {
        question: 'How do you get gift boxes in Pokemon Pokopia?',
        answer:
          'Show Drifloon a doll to travel to a Dream Island, then pick up the boxes around the island. An ordinary doll works, and the paid Butterfree doll is optional.',
      },
      {
        question: 'How many white gift boxes do I need?',
        answer:
          'One of each Phase 1 exchange bundle costs 75 white boxes. Delibird’s habitat needs a second Ornamental Stantler as well, so the guide budgets 85 white boxes for the full set, or 25 for the habitat alone.',
      },
      {
        question: 'Can I use Magnet Rise to collect the boxes?',
        answer:
          'Not for spending. The guide states that boxes moved intact with Magnet Rise are decorative objects rather than exchange currency, so the collectible gifts have to be picked up by hand.',
      },
      {
        question: 'What is the difference between the two phases?',
        answer:
          'Phase 1 runs until December 26 at 4:59 a.m. and provides both white and red boxes. Phase 2 runs from December 26 at 5:00 a.m. and provides red boxes. The accepted currency and the reward list change at that boundary.',
      },
      {
        question: 'Are these prices official?',
        answer:
          'No. Nintendo publishes no event calendar for Pokemon Pokopia. The prices, the phase dates and the collection rules come from one community event guide read on December 15, 2026.',
      },
    ],
    data_status:
      'Community source guide',
    data_status_note:
      'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The Phase 1 prices, the phase boundary and the collection rules come from a community event guide read on December 15, 2026.',
    verification_status: 'community-confirmed',
    verified_at: REVIEWED_AT,
    published_at: REVIEWED_AT,
    updated_at: REVIEWED_AT,
    image_rights_status: 'site_original',
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    image_rights_reviewed_at: REVIEWED_AT,
    image_usage_basis: 'site-owned original work',
    image_original_media: '',
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    index_status: 'indexable',
    confirmed_context: [
      'The community event guide, read on December 15, 2026, gives the event period as "2026-12-11 ~ 2027-01-10" and states that "Phase 1" runs "2026-12-11 05:00 → 2026-12-26 04:59" and "Phase 2" runs "2026-12-26 05:00 → 2027-01-10 04:59".',
      'The same guide states that gift boxes are collected by showing Drifloon a doll and visiting a Dream Island, that "Ordinary dolls work; Butterfree doll is optional and requires the paid DLC", and that "Part 1 provides both colors; Part 2 provides red boxes".',
      'The same guide states that "Boxes moved intact with Magnet Rise are decorative objects, not exchange currency" and that "The amount varies, so plan across several days instead of assuming a fixed yield".',
      'The same guide gives the Phase 1 prices and states that "One of each exchange bundle costs 75 White gift boxes", that "Festive wall decoration gives 10 pieces per exchange", and that the habitat needs a second Ornamental Stantler, so "budget 85 white boxes for all bundles plus the habitat, or 25 for the habitat alone".',
      'The same guide states that the party takes "20 Red gift boxes" and "five Pokémon, including a Build helper".',
      'The same guide states that the event is free, that "the paid Dazzling Decorations pass is not required", and that "Cloud Islands and Bubbly Basin do not host this event".',
    ],
    editorial_limits: [
      'The prices, the phase dates and the collection rules come from one community event guide, not from Nintendo.',
      'The guide says the Phase 2 exchange list is not confirmed yet, so this page publishes no Phase 2 prices.',
      'No source gives a per-visit box yield, so the page gives a budget and not a yield.',
      'The Magnet Rise warning is about spending the boxes, and the guide does not say that a carried box disappears or cannot be collected another way.',
    ],
    source_notes: [
      'The community event guide was read on December 15, 2026 and is rewritten here in Pokopia Portal words.',
      'The exchange table was read from the same page, and the currency change at the phase boundary is stated there rather than inferred here.',
    ],
    sources: [EVENT_SOURCE],
    seo_title: 'How to Get White and Red Gift Boxes in Pokemon Pokopia',
    seo_description:
      'Gift boxes in Pokemon Pokopia come from Dream Islands: show Drifloon a doll, pick the boxes up by hand, and spend 75 white boxes for one of each Phase 1 exchange bundle.',
    common_mistakes: [
      'Carrying the boxes with Magnet Rise, which makes them decoration rather than currency.',
      'Holding white boxes past the December 26 phase change.',
      'Assuming a fixed number of boxes per island visit.',
    ],
    game_version:
      'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community event guide read December 15, 2026',
    related_pokedex: ['delibird', 'drifloon'],
  },
  {
    id: 'guid312',
    title: "How to Build Delibird's Habitat in Pokemon Pokopia",
    slug: 'how-to-build-delibirds-habitat',
    category: 'guides',
    seo_keyword: 'pokemon pokopia delibird habitat',
    content:
      "Delibird's habitat is two Ornamental Stantler placed in front of one Sleigh, and it is part of Delibird's Gift Swap rather than a habitat you find in the wild. The community event guide gives the event as running from December 11, 2026 at 5:00 a.m. to January 10, 2027 at 4:59 a.m. on the console's local clock.\n\nThe recipe is short and the price is fixed in Phase 1. The Ornamental Stantler costs 10 white boxes and the Sleigh costs 5, so the habitat alone takes 25 white boxes. The guide also notes that the habitat needs a second Ornamental Stantler on top of the standard exchange bundle, which is why a full set of exchanges plus the habitat is budgeted at 85 white boxes rather than 75.\n\nThe placement matters. The two Ornamental Stantler go in front of one Sleigh. That arrangement is what makes the habitat read as Delibird's home rather than as three loose decorations in a row, and it is the only layout the source gives.\n\nOne thing can look broken when it is not. During the event, Delibird stays at the exchange counter where the white and red box exchanges happen, so the habitat can stand empty for the whole event. The guide says plainly not to mistake that for a broken habitat. The furniture is yours to keep once the event ends, which means the habitat is worth building for the town rather than for the event itself.\n\nThe event still has to be running. It needs version 3.0.0 or later, an internet connection for the first start, and a town where the Pokemon Center has been rebuilt, and it does not run on Cloud Islands or in Bubbly Basin. The white boxes come from Dream Islands reached by showing Drifloon a doll, and the prices above are Phase 1 prices, which stop applying when the currency changes on December 26.\n\nEvery figure on this page comes from one community event guide read on December 15, 2026. Nintendo publishes no event calendar for Pokemon Pokopia, so the page is community-confirmed rather than official-confirmed.",
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt:
      "Pokemon Pokopia Delibird habitat guide illustration: two Ornamental Stantler standing in front of a Sleigh",
    answer:
      "To build Delibird's habitat in Pokemon Pokopia, place two Ornamental Stantler in front of one Sleigh during Delibird's Gift Swap. In Phase 1 the furniture costs 25 white boxes, and the furnishings stay in your town after the event ends.",
    steps: [
      'Update to version 3.0.0 or later and rebuild the Pokemon Center, because the event does not run in a town without a rebuilt Center.',
      'Show Drifloon a doll and visit a Dream Island to collect white gift boxes.',
      'Exchange 10 white boxes for the Ornamental Stantler and 5 white boxes for the Sleigh, which is the habitat’s own cost.',
      'Place the two Ornamental Stantler in front of one Sleigh, which is the arrangement the source gives.',
      'Exchange a second Ornamental Stantler as part of the full bundle if you want the complete set rather than the habitat alone.',
      'Keep the furnishings after the event ends, because the guide says they remain in the town.',
    ],
    recommended_setup: [
      'A free outdoor space in your town, because the habitat is built outdoors in front of a Sleigh.',
      '25 white boxes for the habitat alone, or 85 if you are taking one of every exchange as well.',
      'A date before December 26, 2026, because the white box prices belong to Phase 1.',
    ],
    common_mistakes: [
      'Reading the empty habitat as a bug, because Delibird stays at the exchange counter for the duration of the event.',
      'Placing the Stantler beside the Sleigh instead of in front of it, which is not the layout the source describes.',
      'Building it after December 26, when the accepted currency and the reward list change.',
      'Buying the paid DLC expecting it to be needed, because the event itself is free.',
    ],
    faqs: [
      {
        question: 'What does it take to build Delibird’s habitat?',
        answer:
          'Two Ornamental Stantler placed in front of one Sleigh. In Phase 1 the Ornamental Stantler costs 10 white boxes and the Sleigh costs 5, so 25 white boxes covers the habitat.',
      },
      {
        question: 'Why is Delibird not in the habitat during the event?',
        answer:
          'The guide says Delibird remains at the exchange counter during the event and warns against mistaking that for a broken habitat.',
      },
      {
        question: 'Do I keep the furniture after the event?',
        answer:
          'Yes. The guide says to keep the furnishings for its home after the event, so the habitat stays in your town once the event is over.',
      },
      {
        question: 'Can I build it on a Cloud Island?',
        answer:
          'No. The event does not run on Cloud Islands or in Bubbly Basin, so the white boxes are not available there either.',
      },
      {
        question: 'Is the 25 box price still valid in the second phase?',
        answer:
          'Not according to the source. The white box prices are Phase 1 prices, and the accepted currency and the reward list change when Phase 2 begins on December 26, 2026.',
      },
    ],
    data_status:
      'Community source guide',
    data_status_note:
      'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The habitat recipe, the Phase 1 prices and the note about keeping the furnishings come from a community event guide read on December 15, 2026.',
    verification_status: 'community-confirmed',
    verified_at: REVIEWED_AT,
    published_at: REVIEWED_AT,
    updated_at: REVIEWED_AT,
    image_rights_status: 'site_original',
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    image_rights_reviewed_at: REVIEWED_AT,
    image_usage_basis: 'site-owned original work',
    image_original_media: '',
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    index_status: 'indexable',
    confirmed_context: [
      'The community event guide, read on December 15, 2026, gives the event period as "2026-12-11 ~ 2027-01-10".',
      'The same guide states the habitat recipe as "Place two Ornamental Stantler in front of one Sleigh" and lists the Ornamental Stantler at 10 white boxes and the Sleigh at 5.',
      'The same guide states that "Delibird remains at the exchange counter during the event; do not mistake this for a broken habitat" and that "Keep these furnishings for its home after the event".',
      'The same guide states that the habitat needs "a second Ornamental Stantler", which is why the budget is "85 white boxes for all bundles plus the habitat, or 25 for the habitat alone".',
      'The same guide states that the event is free, that "Cloud Islands and Bubbly Basin do not host this event", and that it needs "3.0.0 or later" with a rebuilt Pokemon Center.',
    ],
    editorial_limits: [
      'The habitat recipe and the prices come from one community event guide, not from Nintendo.',
      'The white box prices are Phase 1 prices and the guide records that the currency changes on December 26, so this page does not extend them into Phase 2.',
      'The guide does not say the habitat can be rebuilt after the event, only that the furnishings are kept, so the page does not claim a later rebuild route.',
      'The page does not state whether Delibird returns to the habitat after the event.',
    ],
    source_notes: [
      'The community event guide was read on December 15, 2026 and is rewritten here in Pokopia Portal words.',
      'The Ornamental Stantler and the Sleigh have no separate pages of their own yet, so the exchange prices are quoted here rather than linked.',
    ],
    sources: [EVENT_SOURCE],
    seo_title: "How to Build Delibird's Habitat in Pokemon Pokopia",
    seo_description:
      "Delibird's habitat in Pokemon Pokopia takes two Ornamental Stantler in front of one Sleigh, for 25 white boxes in Phase 1. The furnishings stay in your town after the event.",
    common_mistakes: [
      'Mistaking the empty habitat for a bug while Delibird is at the exchange counter.',
      'Placing the Stantler beside the Sleigh rather than in front of it.',
      'Assuming the Phase 1 white box prices still apply after December 26.',
    ],
    game_version:
      'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community event guide read December 15, 2026',
    related_pokedex: ['delibird'],
  },
]

/**
 * The curated event dataset the weekly event tracker renders. The importer
 * writes its raw scrape to src/data/scraped-events.json so it cannot
 * overwrite this file.
 */
const events = [
  {
    id: 'event-delibird-gift-swap',
    slug: 'delibirds-gift-swap',
    title: "Delibird's Gift Swap",
    status: 'live',
    start_date: '2026-12-11',
    end_date: '2027-01-10',
    start_time: '05:00',
    end_time: '04:59',
    summary:
      'Collect white and Red gift boxes on a Dream Island, build Delibird’s habitat, and finish the party for the New Year fireworks launcher.',
    key_facts: [
      'Runs December 11, 2026 at 5:00 a.m. to January 10, 2027 at 4:59 a.m. on the console clock.',
      'Free event; the paid Dazzling Decorations pass is not required.',
      'Needs version 3.0.0 or later, an internet connection for the first start, and a rebuilt Pokémon Center. Not on Cloud Islands or in Bubbly Basin.',
      'Two phases. Phase 1 runs until December 26 at 4:59 a.m. and gives both box colours; Phase 2 gives Red boxes and its exchange list is not confirmed yet.',
      'The New Year party needs 20 Red gift boxes and five Pokémon including a Build helper.',
    ],
    source_label: EVENT_SOURCE.label,
    source_url: EVENT_SOURCE.url,
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: 'pokemon-pokopia-delibirds-gift-swap-event',
    guide_slugs: [
      'how-to-get-new-year-fireworks-launcher',
      'how-to-get-delibirds-gift-boxes',
      'how-to-build-delibirds-habitat',
    ],
    reviewed_at: REVIEWED_AT,
    data_status_note:
      'Live community-confirmed event. The dates, prices and party steps come from one community event guide read on December 15, 2026.',
  },
  {
    id: 'event-apples-to-applin',
    slug: 'apples-to-applin',
    title: 'Apples to Applin',
    status: 'archived',
    start_date: '2026-11-16',
    end_date: '2026-12-01',
    summary:
      'Five Pokémon, three habitat recipes and seven exchanges costing 80 Syrupy Apples.',
    key_facts: ['Ran from November 16 to December 1, 2026.'],
    source_label: 'Pokopia Guide: Apples to Applin: All Habitats, Rewards & Event Dates',
    source_url: 'https://pokopiaguide.com/events/apples-to-applin',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: '',
    guide_slugs: [],
    reviewed_at: REVIEWED_AT,
    data_status_note: 'Archived after the December 1, 2026 end date.',
  },
  {
    id: 'event-halloween-habitats',
    slug: 'pumpkaboo-halloween-event',
    title: 'Halloween Habitats and Pumpkin Candy',
    status: 'archived',
    start_date: '2026-10-17',
    end_date: '2026-11-01',
    summary:
      'Build Pumpkaboo and Gourgeist habitats, scare Pokémon, and plan a candy budget.',
    key_facts: ['Ran from October 17 to November 1, 2026.'],
    source_label: 'Pokopia Guide: Pokopia Halloween Habitats & Pumpkin Candy',
    source_url: 'https://pokopiaguide.com/events/pumpkaboo-halloween-event',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: '',
    guide_slugs: [],
    reviewed_at: REVIEWED_AT,
    data_status_note: 'Archived after the November 1, 2026 end date.',
  },
  {
    id: 'event-bulbasaur-jump-rope',
    slug: 'bulbasaur-jump-rope',
    title: 'Bulbasaur Jump Rope Contest',
    status: 'archived',
    start_date: '2026-09-20',
    end_date: '2026-09-28',
    summary:
      'A Star Piece at 11 jumps and a Jump Rope Trophy at 51 jumps, with the host taking the prize in another player’s town.',
    key_facts: [
      'Ran from September 20 to September 28, 2026.',
      'Needed version 2.0.1 and a request completed in Withered Wastelands.',
      'The event did not run in Bubbly Basin.',
    ],
    source_label: 'Pokopia Guide: Pokopia Jump Rope Contest: September 2026',
    source_url: 'https://pokopiaguide.com/events/bulbasaur-jump-rope',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: '',
    guide_slugs: ['how-to-get-hoppip-skiploom-and-jumpluff'],
    reviewed_at: REVIEWED_AT,
    data_status_note:
      'Archived after the September 28, 2026 end date. The Jump Rope Trophy is recorded as one of the items that cannot be recovered.',
  },
  {
    id: 'event-feebas',
    slug: 'feebas-beautiful-scale-collection',
    title: 'Feebas and Milotic',
    status: 'archived',
    start_date: '2026-08-13',
    end_date: '2026-08-28',
    summary:
      'Prism Scale farming and the habitat recipes for Feebas and Milotic.',
    key_facts: [
      'Ran from August 13 to August 28, 2026.',
      'Needed version 2.0.0.',
    ],
    source_label: 'Pokopia Guide: Feebas Event & Milotic Habitat',
    source_url: 'https://pokopiaguide.com/events/feebas-beautiful-scale-collection',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: '',
    guide_slugs: [],
    reviewed_at: REVIEWED_AT,
    data_status_note: 'Archived after the August 28, 2026 end date.',
  },
  {
    id: 'event-zorua',
    slug: 'zorua-hide-and-sneak-event',
    title: 'Zorua Hide-and-Sneak',
    status: 'archived',
    start_date: '2026-07-19',
    end_date: '2026-07-27',
    summary:
      'A timed challenge with multiplayer rewards and its own Cloud Island rules.',
    key_facts: ['Ran from July 19 to July 27, 2026.'],
    source_label: 'Pokopia Guide: Pokopia Zorua Hide-and-Sneak Event',
    source_url: 'https://pokopiaguide.com/events/zorua-hide-and-sneak-event',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: '',
    guide_slugs: ['zorua-hide-and-sneak-contest-guide'],
    reviewed_at: REVIEWED_AT,
    data_status_note: 'Archived after the July 27, 2026 end date.',
  },
  {
    id: 'event-jirachi',
    slug: 'jirachi-event',
    title: 'Jirachi Tanabata Wish-Strip Collection',
    status: 'archived',
    start_date: '2026-06-23',
    end_date: '2026-07-08',
    summary:
      'Befriend Jirachi, craft Wish Strips, collect Sparkly Wish Strips and trade for starry-sky furniture.',
    key_facts: ['Ran from June 23 to July 8, 2026.'],
    source_label: 'Pokopia Guide: Pokopia Jirachi Event',
    source_url: 'https://pokopiaguide.com/events/jirachi-event',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: 'pokemon-pokopia-wish-upon-a-jirachi-event',
    guide_slugs: [],
    reviewed_at: REVIEWED_AT,
    data_status_note: 'Archived after the July 8, 2026 end date.',
  },
  {
    id: 'event-sableye',
    slug: 'sableye-event',
    title: 'Sableye Gem Hunt',
    status: 'archived',
    start_date: '2026-04-29',
    end_date: '2026-05-14',
    summary:
      'Collect Red Crystal Fragments on Dream Islands, buy all 10 shop items and build the Treasure-Hunting Set habitat.',
    key_facts: ['Ran from April 29 to May 14, 2026.'],
    source_label: 'Pokopia Guide: Pokopia Sableye Event',
    source_url: 'https://pokopiaguide.com/events/sableye-event',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: 'pokemon-pokopia-sableye-gem-hunt-archived',
    guide_slugs: [],
    reviewed_at: REVIEWED_AT,
    data_status_note: 'Archived after the May 14, 2026 end date.',
  },
  {
    id: 'event-april-fools',
    slug: 'april-fools-day',
    title: "April Fools' Day: Inflatable Sudowoodo",
    status: 'archived',
    start_date: '2026-04-01',
    end_date: '2026-04-01',
    summary:
      'A one-day event where Pokémon give a quiz and three correct guesses earn the Inflatable Sudowoodo decoration.',
    key_facts: [
      'Ran on April 1, 2026 only.',
      'Required a rebuilt Pokémon Center.',
    ],
    source_label: 'Pokopia Guide: Pokemon Pokopia April Fools Day event',
    source_url: 'https://pokopiaguide.com/events/april-fools-day',
    source_type: 'Community guide',
    verified_status: 'Community-confirmed event guide',
    news_slug: '',
    guide_slugs: ['how-to-get-inflatable-sudowoodo'],
    reviewed_at: REVIEWED_AT,
    data_status_note: 'Archived after the April 1, 2026 end date.',
  },
]

const news = readJson('src/data/news.json')
const newsExists = news.some((item) => item.slug === newsAddition.slug)
const updatedNews = newsExists ? news : [newsAddition, ...news]
if (!newsExists) {
  writeJson('src/data/news.json', updatedNews)
  writeJson('public/data/news.json', updatedNews)
}

const guideList = readJson('src/data/guides.json')
const existingGuideSlugs = new Set(guideList.map((item) => item.slug))
const newGuides = guides.filter((guide) => !existingGuideSlugs.has(guide.slug))
if (newGuides.length > 0) {
  writeJson('src/data/guides.json', [...guideList, ...newGuides])
}

writeJson('src/data/events.json', events)

console.log(
  `Added ${newsExists ? 0 : 1} news article, ${newGuides.length} guides and ${events.length} event records.`,
)
