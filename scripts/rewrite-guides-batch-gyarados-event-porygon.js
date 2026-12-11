#!/usr/bin/env node
/**
 * Release packet: Gyarados, the April Fools' reward, Porygon, the Zorua
 * contest, Stardust, Dry flavors and Cotton Spores.
 *
 * Seven near-verbatim copies are rewritten from pokopiaguide.com pages that
 * were fetched and read on December 11, 2026.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/habitat/illuminated-waterfall
 *   https://pokopiaguide.com/pokedex/gyarados
 *   https://pokopiaguide.com/pokedex/magikarp
 *   https://pokopiaguide.com/guides/water-absorb-guide
 *   https://pokopiaguide.com/guides/building-techniques
 *   https://pokopiaguide.com/events/april-fools-day
 *   https://pokopiaguide.com/events/zorua-hide-and-sneak-event
 *   https://pokopiaguide.com/guides/pokemon-favorites-guide
 *   https://pokopiaguide.com/pokedex/porygon
 *   https://pokopiaguide.com/pokedex/porygon2
 *   https://pokopiaguide.com/habitat/breezy-flower-bed
 *   https://pokopiaguide.com/pokedex/zorua
 *   https://pokopiaguide.com/guides/how-to-get-star-piece
 *   https://pokopiaguide.com/guides/dream-island-guide
 *   https://pokopiaguide.com/events/more-spores-for-hoppip
 *   https://pokopiaguide.com/guides/limited-time-pokemon-workaround
 *   https://pokopiaguide.com/guides/mosslax-guide
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const source = (label, url) => ({ label, url, type: 'community' })

const WATERFALL_HABITAT = source(
  'Pokopia Guide: Illuminated waterfall habitat',
  'https://pokopiaguide.com/habitat/illuminated-waterfall',
)
const GYARADOS_DEX = source(
  'Pokopia Guide: Gyarados Pokedex entry',
  'https://pokopiaguide.com/pokedex/gyarados',
)
const MAGIKARP_DEX = source(
  'Pokopia Guide: Magikarp Pokedex entry',
  'https://pokopiaguide.com/pokedex/magikarp',
)
const WATER_ABSORB = source(
  'Pokopia Guide: Pokemon Pokopia Water Absorb Guide',
  'https://pokopiaguide.com/guides/water-absorb-guide',
)
const BUILDING_TECHNIQUES = source(
  'Pokopia Guide: Pokemon Pokopia Building Techniques Guide',
  'https://pokopiaguide.com/guides/building-techniques',
)
const APRIL_FOOLS_EVENT = source(
  'Pokopia Guide: Pokemon Pokopia April Fools Day event',
  'https://pokopiaguide.com/events/april-fools-day',
)
const ZORUA_EVENT = source(
  'Pokopia Guide: Pokemon Pokopia Zorua Hide-and-Sneak event',
  'https://pokopiaguide.com/events/zorua-hide-and-sneak-event',
)
const FAVORITES = source(
  'Pokopia Guide: Pokemon Favorites and Flavor Guide',
  'https://pokopiaguide.com/guides/pokemon-favorites-guide',
)
const PORYGON_DEX = source(
  'Pokopia Guide: Porygon Pokedex entry',
  'https://pokopiaguide.com/pokedex/porygon',
)
const PORYGON2_DEX = source(
  'Pokopia Guide: Porygon2 Pokedex entry',
  'https://pokopiaguide.com/pokedex/porygon2',
)
const BREEZY_BED_HABITAT = source(
  'Pokopia Guide: Breezy flower bed habitat',
  'https://pokopiaguide.com/habitat/breezy-flower-bed',
)
const ZORUA_DEX = source(
  'Pokopia Guide: Zorua Pokedex entry',
  'https://pokopiaguide.com/pokedex/zorua',
)
const STAR_PIECE = source(
  'Pokopia Guide: How to Get Star Piece in Pokopia',
  'https://pokopiaguide.com/guides/how-to-get-star-piece',
)
const DREAM_ISLAND = source(
  'Pokopia Guide: Dream Island Guide - All Dolls and Legendaries',
  'https://pokopiaguide.com/guides/dream-island-guide',
)
const HOPPIP_EVENT = source(
  'Pokopia Guide: Pokemon Pokopia More Spores for Hoppip event',
  'https://pokopiaguide.com/events/more-spores-for-hoppip',
)
const WORKAROUND = source(
  'Pokopia Guide: Pokemon Pokopia Limited-Time Pokemon Workaround',
  'https://pokopiaguide.com/guides/limited-time-pokemon-workaround',
)
const MOSSLAX = source(
  'Pokopia Guide: Pokopia Mosslax Guide - Offering Buffs and Best Food',
  'https://pokopiaguide.com/guides/mosslax-guide',
)

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community pages read December 11, 2026'

const GYARADOS = {
  title: 'Illuminated Waterfall Habitat for Gyarados in Pokemon Pokopia',
  seo_title: 'Illuminated Waterfall Habitat for Gyarados in Pokopia',
  seo_description:
    'The Illuminated Waterfall habitat in Pokemon Pokopia takes three stepping stones, two torches, three Water and a Waterfall, and it is where Gyarados appears.',
  seo_keyword: 'pokemon pokopia illuminated waterfall habitat gyarados',
  category: 'guides',
  answer:
    'Gyarados lives in the Illuminated Waterfall habitat in Pokemon Pokopia, and that habitat takes three Stepping stones, two Torches, three Water and a Waterfall. Gyarados is listed as Common there, and the community Pokedex adds that it can also be obtained by talking to it in Sparkling Skylands.',
  content: `The Illuminated Waterfall is the habitat behind Gyarados, and the community habitat page gives the recipe in full: "Stepping stones x 3", "Torch x 2", "Water x 3" and "Waterfall x 1". Gyarados is listed as Common in it, and there is a second route to the same Pokemon.

That second route is in the community Pokedex entry for Gyarados, which lists "Also obtainable by talking to it in Sparkling Skylands". So a Gyarados can join your town either because the habitat is right or because you walked up to one and asked.

The entry also describes what Gyarados wants. Its types are Water and Flying, its specialty is Water, and its favourites are "Lots of Water", "Ocean Vibes", "Nice Breezes", "Cleanliness", "Slender Objects" and "Spicy Flavors". The preferred environment is given as Moist, and the entry shows Gyarados as available at dawn, during the day, at dusk and at night, in sunny, cloudy and rainy weather alike. In other words, the habitat is the constraint, not the clock.

Water is the ingredient to plan around, and how the water behaves is documented separately from the recipe. The water guide states that "Liquid follows elevation" and that it "spreads across nearby tiles according to the terrain height and available space", and its fix for a spill is to "add temporary blocks to contain it, place the source, and then remove the blocks once the desired area is filled". The same guide explains that a source placed above a drop creates a waterfall, and that after learning Waterfall from Gyarados you can ride the falling water upward as a fast route between elevations.

Two different things are called a waterfall here, and the distinction matters. The habitat recipe counts a Waterfall as a buildable piece of the habitat, while the Waterfall in the quote above is a move that Gyarados teaches. The building guide makes the same split: a gliding platform needs the moves Water Absorb, Glide and Waterfall, and it is built by stacking blocks and pouring water from the top, whereas the habitat recipe for Gyarados needs a Waterfall item placed in the layout.

Magikarp is worth mentioning here because it shares the water habit. Its community Pokedex entry gives the same Water type and the same Water specialty, lists it as Common in the Ocean fishing spot habitat, and gives its own favourites: "Lots of Water", "Ocean Vibes", "Group Activities", "Rides", "Wobbly Stuff" and "Sweet Flavors". That entry also gives it a second route, "Also obtainable by talking to it in Withered Wasteland". Both Pokemon want the same conditions, so one good water feature serves them both.

No source on this site publishes a spawn rate, a spawn time or a probability for this habitat, and none gives the comfort value the waterfall adds to a town, so this page gives neither.`,
  steps: [
    'Build the habitat frame and place three Stepping stones, two Torches, three Water and a Waterfall.',
    'Make sure the water runs where the habitat needs it - liquid follows elevation, so contain it with temporary blocks if it spreads the wrong way.',
    'Complete the habitat and check for Gyarados, which the community habitat list marks as Common.',
    'Look for the second route: the community Pokedex says Gyarados can also be obtained by talking to it in Sparkling Skylands.',
    'Decorate for the favourites - Lots of Water, Ocean Vibes, Nice Breezes, Cleanliness, Slender Objects and Spicy Flavors all raise the mood.',
  ],
  recommended_setup: [
    'Three Stepping stones, two Torches, three Water and a Waterfall, which is the published recipe.',
    'A source of water you can place high enough to run downhill, since liquid follows elevation.',
    'Temporary blocks to contain the water while you fill the area, and then to remove afterwards.',
    'Water-loving furniture for the favourites, and Spicy-flavored food if you want to raise its mood further.',
  ],
  common_mistakes: [
    'Using fewer than three Water, because the recipe asks for three and the waterfall needs the flow.',
    'Expecting a spawn rate or a spawn time, because the community pages give neither for this habitat.',
    'Leaving out the Torch, which is part of the recipe rather than an optional decoration.',
    'Forgetting the Sparkling Skylands route, because talking to a Gyarados there is a second way to get one.',
    'Confusing the Waterfall item in the recipe with the Waterfall move, because the community building guide lists the move as a separate requirement for a gliding platform.',
  ],
  faqs: [
    {
      question: 'How do I get Gyarados in Pokemon Pokopia?',
      answer:
        'Build the Illuminated Waterfall habitat - three Stepping stones, two Torches, three Water and a Waterfall - where the community habitat list marks Gyarados as Common, or talk to a Gyarados in Sparkling Skylands.',
    },
    {
      question: 'What does the Illuminated Waterfall habitat need?',
      answer:
        'The habitat page lists Stepping stones by three, Torch by two, Water by three and Waterfall by one, and lists Gyarados as the Pokemon it attracts.',
    },
    {
      question: 'What does Gyarados like in Pokemon Pokopia?',
      answer:
        'The Pokedex entry lists Lots of Water, Ocean Vibes, Nice Breezes, Cleanliness, Slender Objects and Spicy Flavors as its favourites, with a Moist preferred environment.',
    },
    {
      question: 'When is Gyarados available in Pokemon Pokopia?',
      answer:
        'The Pokedex entry shows Gyarados at dawn, during the day, at dusk and at night, in sunny, cloudy and rainy weather, so the habitat is the constraint rather than the time of day.',
    },
  ],
  confirmed_context: [
    'A community habitat page, read on December 11, 2026, lists the Illuminated waterfall recipe as "Stepping stones x 3", "Torch x 2", "Water x 3" and "Waterfall x 1", and lists Gyarados as Common.',
    'A community Pokedex entry for Gyarados, read on the same day, gives its types as Water and Flying, its specialty as Water, its favourites as "Lots of Water", "Ocean Vibes", "Nice Breezes", "Cleanliness", "Slender Objects" and "Spicy Flavors", its preferred environment as Moist, its availability across all four times of day and all three weather types, its habitat as "Illuminated waterfall" with Common rarity, and states that it is also obtainable by talking to it in Sparkling Skylands.',
    'A community Pokedex entry for Magikarp, read on the same day, gives its type as Water, its specialty as Water, its habitat as "Ocean fishing spot" with Common rarity, its preferred environment as Moist, its favourites as "Lots of Water", "Ocean Vibes", "Group Activities", "Rides", "Wobbly Stuff" and "Sweet Flavors", and states that it is also obtainable by talking to it in Withered Wasteland.',
    'A community water guide, read on the same day, states that "Liquid follows elevation", that it "spreads across nearby tiles according to the terrain height and available space", that temporary blocks can contain it while the source is placed, that a source placed above a drop creates a waterfall, and that after learning Waterfall from Gyarados you can ride the falling water upward.',
    'A community building techniques guide, read on the same day, states that a gliding platform requires the moves Water Absorb, Glide and Waterfall, and is built by stacking blocks and pouring water from the top.',
  ],
  editorial_limits: [
    'No source publishes a spawn rate, a spawn time or a probability for this habitat, so the page gives none.',
    'The community Pokedex entry for Gyarados does not state an evolution line, so the page does not claim that Magikarp evolves into it.',
    'No source gives the comfort or environment level value of the waterfall habitat.',
    'The retired copy of this page claimed that the habitat must be built with fresh water and that the Sparkling Skylands is the most frequent natural spawn; no readable source supports either claim, so neither is repeated.',
    'Nintendo publishes no habitat recipes or Pokedex entries, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community habitat, Pokedex, water and building pages were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Ultimate Pokemon Pokopia Guide: How to Get Gyarados" was rewritten in place rather than copied, because its original source could not be read.',
    'The published habitat building guide on this site covers the frame, so this page covers the items and the Pokemon that come with them.',
  ],
  sources: [WATERFALL_HABITAT, GYARADOS_DEX, MAGIKARP_DEX, WATER_ABSORB, BUILDING_TECHNIQUES],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no habitat recipes or Pokedex entries, so this guide is labelled community-confirmed. The recipe, the favorites and the second route to Gyarados come from community pages read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['gyarados', 'magikarp'],
  image_alt:
    'Pokemon Pokopia Gyarados guide illustration: a lit waterfall with stepping stones and torches, with Gyarados rising from the water',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const APRIL_FOOLS = {
  title: 'Inflatable Sudowoodo in Pokemon Pokopia: The April Fools Reward',
  seo_title: 'Inflatable Sudowoodo in Pokemon Pokopia: April Fools Reward',
  seo_description:
    'The Inflatable Sudowoodo in Pokemon Pokopia was the April Fools Day event reward on April 1, 2026, claimed from the Pokemon Center PC once you had rebuilt it.',
  seo_keyword: 'pokemon pokopia inflatable sudowoodo april fools event',
  category: 'guides',
  answer:
    'The Inflatable Sudowoodo in Pokemon Pokopia was the reward for the April Fools Day event, which ran for one day on April 1, 2026. You claimed it from the PC in a rebuilt Pokemon Center, and no quests or spore collecting were needed.',
  content: `The Inflatable Sudowoodo is a decoration rather than a Pokemon, and it was the reward for a one-day event. The community event page gives the period as 2026-04-01 to 2026-04-01 and describes it as "April 1, 2026 (one day only)".

Joining it took three steps and one prerequisite. You had to have rebuilt a Pokemon Center in your town, you logged in on April 1, and then you visited the Pokemon Center and used its PC to claim the gift. The page states the requirement plainly: "Must have rebuilt a Pokemon Center in your town". There was no quest to finish and no spore to collect - the page puts it as "That's it - no quests, no spore collecting, just log in and grab your reward."

The reward itself is a single item, and the page lists nothing else beside it. The Inflatable Sudowoodo is described as "a fun outdoor decoration shaped like a Sudowoodo balloon" that "stands up and dances around, mimicking a real Sudowoodo". It was also unavailable on Cloud Island, which the page lists as "Not available".

The joke ran through the town as well. The page notes that on April 1 Pokemon in your town will pretend to be other Pokemon as an April Fools' joke, and warns not to be alarmed if the residents look different. Sudowoodo is the featured Pokemon of the event because it is a Rock-type Pokemon that pretends to be a tree, and its name means "pseudo-wood".

What the page does not say is which residents changed or how the disguise worked. The one Pokemon the community pages document as actually transforming is Ditto: the Zorua Hide-and-Sneak event page states that "Mimic lets Ditto transform into nearby objects", and the community favorites guide lists a Ditto doll and a Ditto Flag among the items in the game. Those are separate pages and the April Fools page does not connect the two, so treat the Ditto detail as the documented answer to how a Pokemon changes shape in this game rather than as a claim about the event.

One thing to know if you missed it: the page says you can change the Nintendo Switch 2 system clock to April 1 to claim the item retroactively. That is the community's own advice rather than an official Nintendo method, and it is worth remembering what a changed clock does to the rest of the game - the daily request loop, the daily shop and the daily island reset all follow the system clock, so a clock set a few months back resets them too.

For the wider picture, the community workaround guide covers what an ended event does and does not leave behind: it does not restart the event, it only recreates the habitats that can still attract the event Pokemon. That is the difference between an event reward, which is gone, and an event habitat, which can be rebuilt.`,
  steps: [
    'Rebuild the Pokemon Center in your town first, because the event page lists that as the only requirement.',
    'Log in on April 1, which the community page gives as the only day the event ran.',
    'Visit the Pokemon Center, use the PC and open the event or gift section to claim the Inflatable Sudowoodo.',
    'Place the decoration outdoors - it is a balloon-like figure that stands up and dances around, mimicking a real Sudowoodo.',
    'If you missed the event, the community page advises changing the Nintendo Switch 2 clock to April 1, remembering that the daily loop follows the same clock.',
  ],
  recommended_setup: [
    'A rebuilt Pokemon Center, which is the one stated requirement for the event.',
    'A free outdoor space in your town, because the reward is an outdoor decoration that dances.',
    'A rebuilt town in general, since the event also had residents pretending to be other Pokemon.',
  ],
  common_mistakes: [
    'Expecting a quest or an exchange, because the event reward was claimed directly from the PC.',
    'Looking for the reward on a Cloud Island, because the event page says it was not available there.',
    'Forgetting the Pokemon Center rebuild, which the page lists as the condition for taking part.',
    'Changing the system clock without checking the daily loop, because the requests, shop and island reset all follow the same clock.',
    'Expecting more than one item, because the event page lists the Inflatable Sudowoodo as the only reward.',
  ],
  faqs: [
    {
      question: 'How do you get the Inflatable Sudowoodo in Pokemon Pokopia?',
      answer:
        'It was the reward for the April Fools Day event on April 1, 2026, claimed from the PC of a rebuilt Pokemon Center with no quest to finish.',
    },
    {
      question: 'Is the Inflatable Sudowoodo a Pokemon or a decoration?',
      answer:
        'A decoration. The community event page describes it as an outdoor balloon-like figure that stands up and dances around, mimicking a real Sudowoodo.',
    },
    {
      question: 'Can you still get the Inflatable Sudowoodo?',
      answer:
        'The community page says you can change the Nintendo Switch 2 system clock to April 1 to claim the item retroactively. The daily request loop follows the same clock, so the rest of the game resets with it.',
    },
    {
      question: 'What was the April Fools Day event period?',
      answer:
        'One day: the community event page gives the period as 2026-04-01 to 2026-04-01 and describes it as a one-day event.',
    },
  ],
  confirmed_context: [
    'A community event page, read on December 11, 2026, gives the event period as "2026-04-01 ~ 2026-04-01" and describes it as "April 1, 2026 (one day only)".',
    'The same page states the requirement "Must have rebuilt a Pokemon Center in your town", lists Cloud Island as "Not available", and gives the participation steps: log in on April 1, visit the Pokemon Center and access the PC, and claim the Inflatable Sudowoodo from the event/gift section.',
    'The same page states that "That\'s it - no quests, no spore collecting, just log in and grab your reward", and that the Inflatable Sudowoodo is a fun outdoor decoration shaped like a Sudowoodo balloon that stands up and dances around, mimicking a real Sudowoodo.',
    'The same page states that on April 1 Pokemon in your town will pretend to be other Pokemon as an April Fools\' joke, and that Sudowoodo is a Rock-type Pokemon that pretends to be a tree.',
    'The same page states that you can change the Nintendo Switch 2 system clock to April 1 to claim the item retroactively, and that labels use the device clock.',
    'A community Zorua event page, read on the same day, states that "Mimic lets Ditto transform into nearby objects".',
    'A community favorites guide, read on the same day, lists a Ditto doll and a Ditto Flag among the items in the game.',
    'A community workaround guide, read on the same day, states that this does not restart the event and only recreates habitats that can attract the event Pokemon after the event period.',
  ],
  editorial_limits: [
    'The event dates come from one community event page and are not published by Nintendo.',
    'The April Fools page does not name which residents changed or how the disguise worked, so the Ditto detail is presented as a separate documented mechanic rather than as part of the event.',
    'The system clock method is the community guide own advice, not an official Nintendo method, and it affects the daily loop because the daily requests, shop and island reset follow the same clock.',
    'No source gives the full April Fools item list beyond the single decoration this page names.',
    'Nintendo publishes no April Fools event, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community event page, favorites guide and workaround guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Inflatable Sudowoodo Guide" was rewritten in place rather than copied, because its original source could not be read.',
    'The copy already gave the April 1, 2026 date, and the community event page confirms it, so the page keeps it.',
  ],
  sources: [APRIL_FOOLS_EVENT, ZORUA_EVENT, FAVORITES, WORKAROUND],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no April Fools event, so this guide is labelled community-confirmed. The event period, the claim steps and the reward description come from a community event page read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['sudowoodo', 'ditto'],
  image_alt:
    'Pokemon Pokopia April Fools guide illustration: an inflatable balloon Sudowoodo dancing outside a rebuilt Pokemon Center',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PORYGON = {
  title: "Researcher's Desk Habitat for Porygon in Pokemon Pokopia",
  seo_title: "Researcher's Desk Habitat for Porygon in Pokopia",
  seo_description:
    "Porygon lives in the Researcher's Desk habitat in Pokemon Pokopia, where it is listed as common, with the Recycle specialty and a bright preferred environment.",
  seo_keyword: 'pokemon pokopia researchers desk habitat porygon',
  category: 'guides',
  answer:
    "Porygon lives in the Researcher's Desk habitat in Pokemon Pokopia, and the community Pokedex lists it there as Common. Its specialty is Recycle, its preferred environment is Bright, and its favourites include Construction and Blocky Stuff.",
  content: `Porygon sits at a desk, which is why its habitat is called the Researcher's Desk. That entry gives the habitat as "Researcher's desk" and the rarity as Common, with the obtain method given as "Found in Habitat" and no further unlock condition.

The entry describes a Pokemon with a very particular taste. Its type is Normal, its specialty is Recycle, its preferred environment is Bright, and its favourites are Soft Stuff, Strange Stuff, Blocky Stuff, Construction, Colorful Stuff and Bitter Flavors. Availability is wide - dawn, daytime, dusk and nighttime, in sunny, cloudy and rainy weather - so the desk and the decor around it are what decide whether it turns up.

A second entry completes the picture for anyone chasing the line. Porygon2 is listed in the Work desk habitat at Rare rarity, with the same Normal type and the same Recycle specialty, the same Bright preferred environment, and its own favourites: Soft Stuff, Strange Stuff, Round Stuff, Construction, Colorful Stuff and Sour Flavors. Construction and Blocky Stuff are the two favourites the two entries share, which is the most direct hint about what to put in the habitat.

The favorites guide on this site covers the item side of those preferences. Its Blocky Stuff row runs from storage boxes and office cabinets through appliances and electronics to a laptop, a television and a Control unit, which is a useful shopping list if you want to match the shared preferences without hunting item by item.

One claim from the copy this page replaces is not repeated here. That copy said Porygon's Recycle specialty converts electronic waste into Control Units, and named it as the primary non-purchase source for that item. No source this site could read says that, and the community Pokedex entry says nothing about the specialty producing an item, so the page gives the specialty and the habitat and leaves the crafting claim out.

The same is true of the environment detail. The entry says the preferred environment is Bright, which is a comfort condition rather than a location, and no source gives a comfort value for it, so the page does not attach a number to it.`,
  steps: [
    "Build the Researcher's Desk habitat - the community Pokedex lists Porygon there as Common, with no extra unlock condition.",
    'Fill the room with the favourites it names: Soft Stuff, Strange Stuff, Blocky Stuff, Construction, Colorful Stuff and Bitter Flavors.',
    'Keep the preferred environment Bright, since that is the comfort condition the entry gives.',
    'Set the habitat decor for Construction and Blocky Stuff in particular, because those are the favourites Porygon and Porygon2 have in common.',
    'Look for Porygon2 as well - the community entry lists it in the Work desk habitat at Rare.',
  ],
  recommended_setup: [
    'Construction and Blocky furniture, which are the two favourites Porygon and Porygon2 share.',
    'Colorful Stuff and Soft Stuff, which are the remaining named favourites.',
    'Bitter-flavored food, since Bitter Flavors is on the list and the food route is the easiest to line up.',
    'A bright room, since Bright is the preferred environment the entry gives.',
  ],
  common_mistakes: [
    'Expecting a special unlock, because the entry gives "Found in Habitat" and no condition beyond the habitat.',
    'Believing Porygon converts electronic waste into Control Units, which no source this site could read supports.',
    'Assuming Porygon and Porygon2 share a habitat, because the entries list them in different ones - the Researcher\'s Desk and the Work desk.',
    'Reading Bright as a place rather than a comfort condition.',
    'Expecting a spawn rate, because the entry gives a rarity and no percentage.',
  ],
  faqs: [
    {
      question: 'How do I get Porygon in Pokemon Pokopia?',
      answer:
        "Porygon is listed in the Researcher's Desk habitat with Common rarity and gives the obtain method as found in the habitat, with no further unlock condition.",
    },
    {
      question: 'What does Porygon like in Pokemon Pokopia?',
      answer:
        'Soft Stuff, Strange Stuff, Blocky Stuff, Construction, Colorful Stuff and Bitter Flavors, with a Bright preferred environment, according to the community Pokedex entry.',
    },
    {
      question: 'Where does Porygon2 live in Pokemon Pokopia?',
      answer:
        'Porygon2 is listed in the Work desk habitat at Rare rarity, with the same Normal type and Recycle specialty.',
    },
    {
      question: 'Does Porygon make Control Units in Pokemon Pokopia?',
      answer:
        'No source this site could read says so. Neither entry mentions the specialty producing an item but says nothing about the specialty producing an item, so the page does not repeat the claim.',
    },
  ],
  confirmed_context: [
    'A community Pokedex entry for Porygon, read on December 11, 2026, gives its type as Normal, its specialty as Recycle, its habitat as "Researcher\'s desk" with Common rarity, its preferred environment as Bright, its favourites as "Soft Stuff", "Strange Stuff", "Blocky Stuff", "Construction", "Colorful Stuff" and "Bitter Flavors", its availability across all four times of day and all three weather types, and its obtain method as "Found in Habitat" with no further unlock condition.',
    'A community Pokedex entry for Porygon2, read on the same day, gives its type as Normal, its specialty as Recycle, its habitat as "Work desk" with Rare rarity, its preferred environment as Bright, its availability across all four times of day and all three weather types, and its favourites as "Soft Stuff", "Strange Stuff", "Round Stuff", "Construction", "Colorful Stuff" and "Sour Flavors".',
    'A community favorites guide, read on the same day, lists the Blocky Stuff row as including storage boxes, office cabinets, a gaming fridge, a laptop, a television and a Control unit, among other items.',
  ],
  editorial_limits: [
    'No source publishes a spawn rate, so the page gives only the Common and Rare labels.',
    'No source gives the comfort value of a Bright environment or of the habitat itself.',
    'No source on this site could be read says that the Recycle specialty produces Control Units, so the page does not repeat that claim.',
    'The community Pokedex entries do not state an evolution line, so the page does not claim one.',
    'Nintendo publishes no Pokedex entries, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community Pokedex and favorites pages were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Guide: How to Get Porygon" was rewritten in place rather than copied, because its original source could not be read.',
    'That copy claimed Porygon converts electronic waste into Control Units; nothing readable supports it, so the claim is recorded as unsupported rather than repeated.',
  ],
  sources: [PORYGON_DEX, PORYGON2_DEX, FAVORITES],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Pokedex entries, so this guide is labelled community-confirmed. The habitat, the rarity, the specialty and the favourites come from community Pokedex pages read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['porygon', 'porygon2'],
  image_alt:
    "Pokemon Pokopia Porygon guide illustration: a researcher's desk covered in blocky construction items with Porygon working beside it",
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const ZORUA_CONTEST = {
  title: 'Zorua Hide-and-Sneak Contest in Pokemon Pokopia',
  seo_title: 'Zorua Hide-and-Sneak Contest in Pokemon Pokopia',
  seo_description:
    'The Zorua Hide-and-Sneak Contest in Pokemon Pokopia ran from July 19 to July 27, 2026, with a fastest-time reward tier and a trophy.',
  seo_keyword: 'pokemon pokopia zorua hide and sneak contest',
  category: 'guides',
  answer:
    'The Zorua Hide-and-Sneak Contest in Pokemon Pokopia ran from July 19 to July 27, 2026 and is over. You unlocked the minigame by completing Zorua request in Bleak Beach, entered by talking to Zorua outside a Pokemon Center, and your fastest time decided your reward tier.',
  content: `The Zorua Hide-and-Sneak Contest was a timed minigame rather than a habitat event, and the community event page is explicit that it has ended. The period ran from July 19 to July 27, 2026, starting at 5:00 AM local time and ending on July 27 at 4:59 AM local time. Playing it needed version 1.1.1, an internet connection, and a system clock matching real-world time.

The entry requirements are short. First you complete Zorua request in Bleak Beach, which is what unlocks hide-and-sneak. Then, during the event, you speak to Zorua outside a Pokemon Center - the page puts it as "Talk to Zorua outside a Pokemon Center to enter the challenge". After that it is a race against the clock: "Finish hide-and-sneak as quickly as possible", and replaying the challenge lets you improve your recorded time.

Scoring was speed. There was no currency to collect and no habitat to build - the page states that the core objective was speed rather than collecting event currency or building a habitat, and that "Your best recorded time determined your reward tier, including a trophy reward". It names a trophy but lists no other prize items and no tier thresholds, so no reward table is reproduced here.

Multiplayer worked in two ways, and the rules differ between them. In another player town, the host and the guests could play, the fastest time set by any participant became that town best record, and "Only the host received prizes" for that record. Spectators were not allowed - "Spectator mode could not be used for the event". On a Cloud Island, all players on the island could take part, the quickest participant set the island record, and only the player who set that fastest time received prizes. When hosting a multiplayer game from your own town, the official instructions specified Palette Town and required the host to speak to Zorua and receive the event details before starting.

Ditto is the other Pokemon named, and its role is the trick of the minigame. The event page states that "Mimic lets Ditto transform into nearby objects, which is the key movement tool for avoiding detection during hide-and-sneak".

There is a second way to meet Zorua, outside the contest. The community habitat page for the Breezy flower bed gives the recipe as "Seashore flowers x 4", and lists Zorua as Common there, Zoroark as Rare and Pawmi as Common. The community Pokedex entry adds that Zorua is a Dark type with the Trade specialty, a Dark preferred environment, and favourites including Shiny Stuff, Luxury, Glass Stuff, Cute Stuff, Group Activities and Sour Flavors.

Two things this page does not claim. The contest is over, and the community event page says plainly that it is not playable through the official event flow, because Nintendo stated it only occurred while the system date fell inside the official period and matched real-world time. And the workaround that can rebuild event habitats does not bring this back either: the community workaround guide lists the Zorua Hide-and-Sneak Contest records and trophy rewards among the things it cannot recover.`,
  steps: [
    'Complete Zorua request in Bleak Beach, which is the step that unlocks hide-and-sneak.',
    'Talk to Zorua outside a Pokemon Center during the event period to enter the challenge.',
    'Finish the run as fast as you can and replay it, because your best recorded time is what sets your reward tier.',
    'For multiplayer, host from Palette Town and speak with Zorua for the event details first - the fastest participant sets the town or island record.',
    'Outside the contest, build the Breezy flower bed with four Seashore flowers to attract Zorua, which is listed as Common there.',
  ],
  recommended_setup: [
    'A rebuilt Pokemon Center in your own town, because the event page makes that the condition for the reward.',
    'Version 1.1.1 and an internet connection, both listed as requirements for the event.',
    'A system clock set to real-world time, since the page lists that as a requirement.',
    'Four Seashore flowers, if your goal is Zorua itself rather than the contest - the Breezy flower bed needs exactly that.',
  ],
  common_mistakes: [
    'Waiting for the contest to be playable, because the event page states plainly that this event has ended.',
    'Expecting to be paid in currency or a habitat, because the reward tier came from your fastest time.',
    'Bringing spectators, because spectator mode could not be used for the event.',
    'Expecting guests to receive the town record prize, because only the host received prizes for it.',
    'Hosting from any town, because the official instructions specified Palette Town.',
  ],
  faqs: [
    {
      question: 'When did the Zorua Hide-and-Sneak Contest run?',
      answer:
        'From July 19 to July 27, 2026, starting at 5:00 AM local time and ending on July 27 at 4:59 AM local time. The event page states that the event has ended.',
    },
    {
      question: 'How do you unlock hide-and-sneak in Pokemon Pokopia?',
      answer:
        'Complete the request Zorua gives in Bleak Beach. During the event you then talked to Zorua outside a Pokemon Center to enter the challenge itself.',
    },
    {
      question: 'How was the Zorua contest reward decided?',
      answer:
        'By speed. Your best recorded time determined the reward tier, and the reward included a trophy. The page lists no other prize items and no tier thresholds.',
    },
    {
      question: 'Can I still get Zorua in Pokemon Pokopia?',
      answer:
        'Outside the contest, yes: the community habitat list puts Zorua in the Breezy flower bed at Common rarity, which takes four Seashore flowers.',
    },
  ],
  confirmed_context: [
    'A community event page, read on December 11, 2026, gives the Zorua Hide-and-Sneak Contest period as July 19 to July 27, 2026, starting at 5:00 AM local time and ending July 27 at 4:59 AM local time, and states "This event has ended".',
    'The same page lists the game version as Ver. 1.1.1, the prerequisite as completing Zorua request in Bleak Beach and unlocking hide-and-sneak, and where to start as talking to Zorua outside a Pokemon Center.',
    'The same page states that during the event period the game had to be launched while connected to the internet and using the real-world system date and time.',
    'The same page states that the goal is to finish hide-and-sneak as quickly as possible, that replaying the challenge improved the personal best, that the core objective was speed rather than collecting event currency or building a habitat, and that the best recorded time determined the reward tier, including a trophy reward.',
    'The same page states that in another player town the fastest time set by any participant became that town best record and only the host received prizes, that spectator mode could not be used for the event, that on a Cloud Island all players could participate and only the player who set the fastest time received prizes, and that multiplayer from your own town was specified to Palette Town after the host spoke to Zorua and received the event details.',
    'The same page states that "Mimic lets Ditto transform into nearby objects, which is the key movement tool for avoiding detection during hide-and-sneak", and that the contest is not playable through the official event flow because Nintendo stated it only occurred while the system date was within the official period and matched real-world time.',
    'A community habitat page, read on the same day, lists the Breezy flower bed recipe as "Seashore flowers x 4" and lists Zorua as Common, Zoroark as Rare and Pawmi as Common.',
    'A community Pokedex entry for Zorua, read on the same day, gives its type as Dark, its specialty as Trade, its habitat as "Breezy flower bed" with Common rarity, its preferred environment as Dark, and its favourites as "Shiny Stuff", "Luxury", "Glass Stuff", "Cute Stuff", "Group Activities" and "Sour Flavors".',
    'A community workaround guide, read on the same day, lists Zorua Hide-and-Sneak Contest records and trophy rewards among the things the method cannot recover.',
  ],
  editorial_limits: [
    'No source gives the reward tier thresholds or names the prize items, so the page names only the trophy.',
    'No source publishes a spawn rate for Zorua, so the page gives the Common and Rare labels only.',
    'The event dates and the rules come from one community event page and are not published by Nintendo.',
    'No source gives the record times or the difficulty of the minigame, so the page does not estimate one.',
    'Nintendo publishes no contest, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community event page, habitat page, Pokedex entry and workaround guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Guide: How to Win Hide-and-Sneak" was retired with a 301 to this page, because it answered the same question.',
    'The copy this page replaces claimed a set of mechanics and rewards that no readable source supports; the page publishes only the rules the event page gives.',
  ],
  sources: [ZORUA_EVENT, BREEZY_BED_HABITAT, ZORUA_DEX, WORKAROUND],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no contest details, so this guide is labelled community-confirmed. The dates, the entry steps, the scoring and the multiplayer rules come from a community event page read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['zorua', 'zoroark', 'pawmi', 'ditto'],
  image_alt:
    'Pokemon Pokopia Zorua contest guide illustration: Zorua outside a Pokemon Center with a clock and a trophy beside a Ditto disguised as a chair',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const STARDUST = {
  title: 'Stardust and Star Piece in Pokemon Pokopia',
  seo_title: 'Stardust and Star Piece in Pokemon Pokopia',
  seo_description:
    'Stardust in Pokemon Pokopia comes from Dream Islands, and 99 of it makes one Star Piece, the item used for multiplayer gifts and Souvenirs.',
  seo_keyword: 'pokemon pokopia stardust star piece',
  category: 'guides',
  answer:
    'Stardust in Pokemon Pokopia has one source: Dream Islands. It appears across all island types, refreshes with the daily island reset, and 99 Stardust makes one Star Piece - an item used to give visiting Pokemon a gift that can turn into a Souvenir.',
  content: `Stardust has a single origin in Pokemon Pokopia, and the community Star Piece guide is blunt about it: "The best long-term source is Dream Island." The same guide says "Stardust can appear across all Dream Island types", especially along coastlines, main paths and open ground near the middle of the island, and that "Dream Island resources refresh daily, so Stardust naturally becomes a background farm if you visit consistently". The Dream Island guide says the same in one line: all Dream Islands contain Stardust scattered along coastlines and paths.

That is a route rather than a farm, because the islands are daily objects. You reach an island the ordinary way, by showing a doll to Drifloon, and the Dream Island guide is strict about the limit: "You can only visit one Dream Island per day", resources respawn daily, and the reset is at 5:00 AM.

What Stardust is for is a crafting chain. The Star Piece recipe is one Star Piece for 99 Stardust, and the guide says "One Star Piece costs 99 Stardust." The recipe appears the moment you find your first Stardust, so there is no separate unlock to hunt for; the repeatable route is farming Stardust and crafting Star Pieces when you need them.

The reason to craft them is multiplayer. The main use of a Star Piece is gifting it to a visiting Pokemon, and the guide says the main use of a Star Piece is multiplayer gifting, that giving a visiting Pokemon a Star Piece can reward a Souvenir, and that opening that Souvenir in an empty habitat can make a Pokemon of the same species appear. That is what makes the item worth 99 units of Stardust to someone missing a species.

The guide is also honest about who should bother. A Star Piece is high value if you actually use multiplayer and closer to a reserve item if you mostly play solo, and the advice is to stockpile Stardust during island runs and turn them into Star Pieces when you know you will use them.

There is a shortcut, and it is a limited one. During the Bulbasaur Jump Rope event, one Star Piece is awarded at 11 jumps. The guide treats it as a one-time convenience - useful if you need your first Star Piece right away or have not built an island routine yet - and says plainly that the event reward is a shortcut for your first copy and that it only saves one craft.

Two more things are worth pairing with Stardust hunting. The guide recommends stacking the run with a hunt for Suicune, Entei, Raikou or Mewtwo, since those are the legendaries that spawn in the underground caves of the island types, and picking the island type you already need means one visit serves two purposes. And the practical advice on the route itself is to clear the coastline first, sweep the main road and cave entrances, and pick up every visible Stardust before checking optional side spots.

Nothing on this page rests on an official Nintendo statement, because Nintendo does not publish Stardust or the Star Piece recipe in that form.`,
  steps: [
    'Show a doll to Drifloon to reach a Dream Island - Stardust appears across all island types, near coastlines, main paths and open ground.',
    'Clear the coastline first, then sweep the main road and the cave entrances, picking up visible Stardust before checking optional side spots.',
    'Remember the daily rules: one island visit per day, resources respawn daily, and the reset is at 5:00 AM.',
    'Craft at 99 Stardust for one Star Piece, and hold the pieces rather than crafting a batch you do not need.',
    'Give a Star Piece to a visiting Pokemon for a Souvenir, then open that Souvenir in an empty habitat to attract a Pokemon of the same species.',
  ],
  recommended_setup: [
    'A doll for the island type you need, since Drifloon takes you to the island you show.',
    'A storage plan for Stardust, because the guide recommends stockpiling rather than crafting after every trip.',
    'The island species you are missing, so a Souvenir can be spent where it is needed.',
    'A multiplayer partner if you want Souvenirs, because the Star Piece has its main use in multiplayer gifting.',
  ],
  common_mistakes: [
    'Expecting Stardust to drop in the field, because the community guide says Dream Islands are the source.',
    'Crafting a Star Piece for every Stardust you find, when 99 units make one and the guide recommends saving the material.',
    'Counting on the Jump Rope reward as a supply, because it is a single item from a limited event.',
    'Planning around more than one island a day, because you can only visit one Dream Island per day.',
    'Skipping the surface sweep and checking only the caves, because most of the easy Stardust pickups are on the open routes.',
  ],
  faqs: [
    {
      question: 'Where do you find Stardust in Pokemon Pokopia?',
      answer:
        'On Dream Islands. The community guide says the best long-term source is Dream Island, that Stardust can appear across all island types along coastlines, main paths and open ground, and that resources refresh daily.',
    },
    {
      question: 'How many Stardust do I need for a Star Piece?',
      answer:
        '99. The community Star Piece guide gives the recipe as one Star Piece for 99 Stardust, and says the recipe appears as soon as you obtain Stardust for the first time.',
    },
    {
      question: 'What is a Star Piece used for in Pokemon Pokopia?',
      answer:
        'Multiplayer gifting. Giving a visiting Pokemon a Star Piece can reward a Souvenir, and opening that Souvenir in an empty habitat can make a Pokemon of the same species appear.',
    },
    {
      question: 'Can I get Stardust anywhere other than Dream Islands?',
      answer:
        'Not according to the sources. The community guide names Dream Island as the source, and Stardust appears across all the island types rather than in any one of them.',
    },
  ],
  confirmed_context: [
    'A community Star Piece guide, read on December 11, 2026, states that the best long-term source of Stardust is Dream Island, that "Stardust can appear across all Dream Island types", especially along coastlines, main paths and open ground near the middle of the island, and that "Dream Island resources refresh daily".',
    'The same guide states that you reach the islands by showing a doll to Drifloon, and describes the efficient route as clearing the coastline first, sweeping the main road and cave entrances, and picking up every visible Stardust before checking optional side spots.',
    'The same guide states that the Star Piece recipe is "Star Piece x Stardust x 99", that "One Star Piece costs 99 Stardust", and that the recipe appears as soon as Stardust is obtained for the first time.',
    'The same guide states that the main use of a Star Piece is multiplayer gifting, that giving a visiting Pokemon a Star Piece can reward a Souvenir, and that opening that Souvenir in an empty habitat can make a Pokemon of the same species appear.',
    'The same guide states that one Star Piece is awarded at 11 jumps in the Bulbasaur Jump Rope event, treats it as a shortcut for a first copy, and says the event reward only saves one craft.',
    'The same guide recommends combining Stardust gathering with hunts for Suicune, Entei, Raikou and Mewtwo and says a Star Piece is high value for multiplayer players and closer to a reserve item for solo players.',
    'A community Dream Island guide, read on the same day, states that you can only visit one Dream Island per day, that resources respawn daily, that the reset is at 5:00 AM, that all Dream Islands contain Stardust scattered along coastlines and paths, and that the legendaries Suicune, Entei, Raikou and Mewtwo spawn in the underground caves of the island types.',
  ],
  editorial_limits: [
    'No source gives a Stardust drop rate or how many pieces a single island holds, so the page gives none.',
    'No source publishes a full Souvenir list, so the page describes the mechanic without enumerating what a Souvenir can be.',
    'The Jump Rope event reward is described but its event dates are not given by the source, so the page gives none.',
    'No source ranks island types by how much Stardust they hold, so the page does not rank them.',
    'Nintendo publishes no Stardust or Star Piece page in this form, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community Star Piece guide and the community Dream Island guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Stardust Guide: How to Find and Use It" was rewritten in place rather than copied, because its original source could not be read.',
    'The copy this page replaces claimed that Stardust feeds a chain that expands the Pokedex and unlocks rare materials; the readable source ties Stardust to the Star Piece, the multiplayer gift and the Souvenir instead, so the page follows the source.',
  ],
  sources: [STAR_PIECE, DREAM_ISLAND],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no Stardust or Star Piece page, so this guide is labelled community-confirmed. The source, the recipe cost and the Souvenir mechanic come from community guides read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['drifloon', 'bulbasaur', 'suicune', 'entei', 'raikou', 'mewtwo'],
  image_alt:
    'Pokemon Pokopia Stardust guide illustration: sparkling Stardust on a Dream Island shoreline with a Star Piece and a Souvenir box',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const DRY_FLAVORS = {
  title: 'Dry Flavors in Pokemon Pokopia: Which Foods Count',
  seo_title: 'Dry Flavors in Pokemon Pokopia: Which Foods Count',
  seo_description:
    'The Dry flavor foods in Pokemon Pokopia are Wheat, Cave mushrooms, Chesto Berry, Roserade Tea, Mushroom Hamburger Steak, Mushroom Soup and Crushed-Berry Salad.',
  seo_keyword: 'pokemon pokopia dry flavors foods list',
  category: 'guides',
  answer:
    'The Dry flavor foods in Pokemon Pokopia are Wheat, Cave mushrooms, Chesto Berry, Roserade Tea, Mushroom Hamburger Steak, Mushroom Soup and Crushed-Berry Salad. A Dry-flavored food is also the offering that makes Ho-Oh and Lugia more likely to appear when you give it to Mosslax.',
  content: `Every Pokemon in Pokemon Pokopia has a set of favorites - the guide puts it as likes that influence its mood and the bond you build together - and the community favorites guide lists all 48 of them, grouped into 7 categories, with the matching items in each.

The Dry Flavors row is short and specific: Pokemon that like Dry Flavors respond to Wheat, Cave mushrooms, Chesto Berry, Roserade Tea, Mushroom Hamburger Steak, Mushroom Soup and Crushed-Berry Salad. Those seven items are the Dry list, and a food you cook from any of them carries the Dry flavor. The guide also makes the point that a flavor, a move boost and an offering effect are separate properties of a dish, so you should open a dish for its ingredients and cooking tool rather than assume every bread or salad tastes the same.

The guide does not map a species to a category. It says so itself: check each Pokemon profile in the Pokedex to see which flavor it likes, and the category rows list items rather than Pokemon, although some item names carry a Pokemon name, such as the dolls in the Fabric row or the Horsea fountain in the Lots of Water row. So this page lists the items and leaves each species to its own Pokedex entry.

The neighbouring categories are worth a look for the same reason. Lots of Fire is answered by things like a Stone fireplace, a Campfire, a Torch, a Slender candle, an Eerie Candle, a Wall-Mounted Torch, a Firepit, a Bonfire, a Bread oven and two furnaces, while Lots of Water is answered by a Sink, a Modern sink, a Shower, a Bathtub, a Water basin, a Canoe, an Inflatable boat, a Fishing rod, a Fire hydrant, a Sprinkler and a Mini floodgate. Those lists are examples the guide itself calls non-exhaustive.

Where the Dry flavor has a documented effect in the game is the Mosslax offering. The community Mosslax guide maps the six flavor types to six buffs, and the Dry one makes Ho-Oh and Lugia somewhat more likely to appear on a moderate offering and much more likely to appear on a strong one. Its recommendation for that buff is a Ground Salad as the top choice, with Mushroom Soup and Mushroom Hamburger Steak as moderate alternatives - and two of those three sit on the Dry list above.

The offering is once a day and it locks in: you put one food on the plate in front of Mosslax and the buff lasts until 5:00 AM the following day, with no second choice and no way to change it. So the practical question is which flavor you need today, not which food you like best. The guide own routine is to check your goal first, cook the matching dish, offer it, then play the rest of the day.

Two limits are worth stating. No source publishes a percentage for any buff or a definition of what a moderate and a strong offering are, and no source on this site names which Pokemon like Dry Flavors, so the page gives neither.`,
  steps: [
    'Pick your food from the Dry list - Wheat, Cave mushrooms, Chesto Berry, Roserade Tea, Mushroom Hamburger Steak, Mushroom Soup or Crushed-Berry Salad - if you want a Dry-flavored offering.',
    'Check what the flavor does before you cook: Dry makes Ho-Oh and Lugia more likely to appear, and the community Mosslax guide names a Ground Salad as the top Dry offering for that.',
    'Offer it to Mosslax once, before you start your day - the buff lasts until 5:00 AM and cannot be changed afterwards.',
    'Keep the other categories in mind for the Pokemon you actually want: the favorites guide lists all 48 favorites in 7 categories, from Lots of Fire and Lots of Water to the Dry Flavors row.',
  ],
  recommended_setup: [
    'A Ground Salad for the Dry offering, which the community Mosslax guide names as the top recommendation for Ho-Oh and Lugia appearances.',
    'Mushroom Soup or Mushroom Hamburger Steak as moderate alternatives, and both are on the Dry list.',
    'A view of the town clock, because the offering is once a day and the buff ends at 5:00 AM.',
  ],
  common_mistakes: [
    'Looking for a named Pokemon on the Dry row, because the community favorites guide lists the items and sends readers to each Pokemon own profile.',
    'Offering a Dry food on a day you wanted a spawn-rate buff instead, because the flavor is what decides the buff.',
    'Expecting to change the offering later, because the buff cannot be changed once the food is on the plate.',
    'Reading the six flavor categories as six separate reward tracks, because each offering gives one buff and it lasts until 5:00 AM.',
    'Expecting a published percentage for a buff, because no source gives one.',
  ],
  faqs: [
    {
      question: 'Which foods are Dry Flavors in Pokemon Pokopia?',
      answer:
        'The community favorites guide lists Wheat, Cave mushrooms, Chesto Berry, Roserade Tea, Mushroom Hamburger Steak, Mushroom Soup and Crushed-Berry Salad as the items Pokemon that like Dry Flavors respond to.',
    },
    {
      question: 'What does the Dry flavor do in Pokemon Pokopia?',
      answer:
        'According to the community Mosslax guide, a Dry offering makes Ho-Oh and Lugia somewhat or much more likely to appear, and it names a Ground Salad as the top food for that.',
    },
    {
      question: 'Which Pokemon like Dry Flavors in Pokemon Pokopia?',
      answer:
        'No source this site could read names them. The community favorites guide lists all 48 favorites in 7 categories with their matching items and directs readers to each Pokemon own Pokedex profile.',
    },
    {
      question: 'How long does a Dry offering last?',
      answer:
        'Until 5:00 AM the following day. The offering is once per day and the buff cannot be changed once the food is on the plate in front of Mosslax.',
    },
  ],
  confirmed_context: [
    'A community favorites guide, read on December 11, 2026, states that every Pokemon in Pokopia has a set of favorites - likes that influence its mood and the bond you build together - and lists all 48 favorites grouped into 7 categories with the matching items in each.',
    'The same guide gives the Dry Flavors row as: Pokemon that like Dry Flavors respond to Wheat, Cave mushrooms, Chesto Berry, Roserade Tea, Mushroom Hamburger Steak, Mushroom Soup and Crushed-Berry Salad.',
    'The same guide gives the Lots of Fire row as Stone fireplace, Campfire, Torch, Slender candle, Eerie Candle, Wall-Mounted Torch, Firepit, Bonfire, Bread oven, Smelting furnace and Metallic smelting furnace, and the Lots of Water row as Resort table, Waterproof seat, Deck chair, Beach chair, Sink, Modern sink, Bath Set, Shower, Bathtub, Bouncy blue bathtub, Hot-spring spout, Water basin, Canoe, Inflatable boat, Horsea fountain, Fishing rod, Fire hydrant, Sprinkler and Mini floodgate.',
    'The same guide states that a flavor, a move boost and an offering effect are separate properties of a food, and directs readers to check each Pokemon profile in the Pokedex to see which flavor it likes.',
    'A community Mosslax guide, read on the same day, states that there are 6 flavor types, gives Dry as somewhat more likely to see Ho-Oh and Lugia on a moderate offering and much more likely on a strong one, recommends a Ground Salad as the best Dry choice with Mushroom Soup or Mushroom Hamburger Steak for a moderate boost, and states that the offering is once per in-game day, lasts until 5:00 AM and cannot be changed afterwards.',
  ],
  editorial_limits: [
    'No source names the Pokemon that like Dry Flavors, so the page lists the items and does not attach a species to the category.',
    'No source publishes a percentage for any Mosslax buff or defines a moderate and a strong offering numerically.',
    'The favorites guide gives 48 favorites in 7 categories but no ranking, no weighting and no effect size for any of them, and calls its own item lists examples rather than exhaustive.',
    'The buff duration is given only as the 5:00 AM reset, not in hours.',
    'Nintendo publishes no favorites list in this form, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community favorites guide and the community Mosslax guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokopia Dry Flavors Guide (2026): Flavor System, Pokemon Preferences, and Habitat Strategy" was rewritten in place rather than copied, because its original source could not be read.',
    'That copy named Pokemon for each flavor; no readable source does, so the naming is dropped and recorded here instead.',
  ],
  sources: [FAVORITES, MOSSLAX],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no favorites list in this form, so this guide is labelled community-confirmed. The Dry item list comes from the community favorites guide and the Dry buff effect from the community Mosslax guide, both read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['ho-oh', 'lugia'],
  image_alt:
    'Pokemon Pokopia dry flavors guide illustration: the seven dry-flavor foods on a table with a plate of food ready for Mosslax',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const COTTON_SPORES = {
  title: 'Cotton Spores in Pokemon Pokopia: Where They Came From',
  seo_title: 'Cotton Spores in Pokemon Pokopia: Where They Came From',
  seo_description:
    'Cotton spores in Pokemon Pokopia were the currency of the More Spores for Hoppip event, spawning only on Dream Islands and exchanged for picnic furniture.',
  seo_keyword: 'pokemon pokopia cotton spores where to find',
  category: 'guides',
  answer:
    'Cotton spores in Pokemon Pokopia were the currency of the More Spores for Hoppip event. The event page says they spawned exclusively on Dream Islands while the event was running, and that you traded them at a decorated Pokemon Center for picnic-themed furniture.',
  content: `Cotton spores are not a normal pickup, and the reason is that they belonged to an event. The More Spores for Hoppip event page states that "Cotton spores spawn exclusively on Dream Islands during the event", and that the event ran from March 9 to March 24, 2026, starting March 9 at 1:00 PM PDT and ending March 24 at 12:59 PM PDT.

The route to them was short. You needed a rebuilt Pokemon Center, the page lists "Must have rebuilt a Pokemon Center in your town", and about 30 minutes of gameplay before the content opened. After waking in your town you looked for the notification that a Pokemon is the talk of the town, spoke with Hoppip, who asked you to collect cotton spores, and then went to a Dream Island - "give any doll to Drifloon" - to gather them.

What they were worth is the other half of the story. At the decorated Pokemon Center you could trade your cotton spores for picnic-themed furniture items, which is what made the currency worth collecting. The Ditto Rug from the early-purchase bonus is a separate item and the same page says it is still available via Mystery Gifts until January 31, 2027.

The catch is that none of it comes back. The workaround guide lists cotton spores among the things the method cannot recover, alongside Red Crystal Fragments, Sparkly Wish Strips and Prism Scales, and it is explicit that the workaround does not restart an event - it only recreates a habitat that can attract the event Pokemon afterwards. So the habitats can be rebuilt and the Pokemon can be met, while the currency and the exchange stay in the past.

That is the honest answer to where cotton spores are now: they were an event currency, they came from Dream Islands while the event was live, and no source gives a farm route for them afterwards.`,
  steps: [
    'Have a rebuilt Pokemon Center in your town - the event page lists that as the requirement for the event content.',
    'During the event period, wake in your town and look for the notification that a Pokemon is the talk of the town.',
    'Speak with Hoppip, who asks you to collect cotton spores.',
    'Give any doll to Drifloon and gather cotton spores on the Dream Island, where they spawned exclusively during the event.',
    'Trade the cotton spores at the decorated Pokemon Center for picnic-themed furniture items.',
  ],
  recommended_setup: [
    'A rebuilt Pokemon Center, the stated requirement for the event.',
    'Any doll, because the event page says to give any doll to Drifloon.',
    'About 30 minutes of gameplay, which the event page gives as the time before the content opens.',
    'A calendar note for the event window, March 9 to March 24, 2026, if you are reading this for the record.',
  ],
  common_mistakes: [
    'Looking for cotton spores in the field, because the event page says they spawned exclusively on Dream Islands during the event.',
    'Assuming the exchange shop is still open, because the workaround guide says event quests and exchange shops cannot be recovered.',
    'Expecting the event currency to be farmable, because the workaround lists cotton spores among the items it cannot restore.',
    'Forgetting the Pokemon Center rebuild, which the event page names as the condition for the content.',
  ],
  faqs: [
    {
      question: 'Where do you find Cotton Spores in Pokemon Pokopia?',
      answer:
        'On Dream Islands, and only while the More Spores for Hoppip event was running - the community event page says cotton spores spawned exclusively on Dream Islands during the event.',
    },
    {
      question: 'What are cotton spores used for in Pokemon Pokopia?',
      answer:
        'They were the event currency. The event page says you could trade cotton spores at the decorated Pokemon Center for picnic-themed furniture items.',
    },
    {
      question: 'Can I still get cotton spores in Pokemon Pokopia?',
      answer:
        'Not through the event. The workaround guide lists cotton spores among the things its method cannot recover, along with Red Crystal Fragments, Sparkly Wish Strips and Prism Scales, and says it does not restart the event.',
    },
    {
      question: 'When did the More Spores for Hoppip event run?',
      answer:
        'From March 9 to March 24, 2026, starting at 1:00 PM PDT on March 9 and ending at 12:59 PM PDT on March 24, according to the community event page.',
    },
  ],
  confirmed_context: [
    'A community event page, read on December 11, 2026, gives the More Spores for Hoppip event period as March 9 to March 24, 2026, with a start of March 9, 2026 at 1:00 PM PDT and an end of March 24, 2026 at 12:59 PM PDT, and states that the event is not available on Cloud Islands.',
    'The same page states the requirement "Must have rebuilt a Pokemon Center in your town", that you need approximately 30 minutes of gameplay before the event content becomes accessible, and describes the notification that a Pokemon is the talk of the town upon waking in a town with a rebuilt Pokemon Center.',
    'The same page states that you will find Hoppip nearby, that talking to it asks you to collect cotton spores, and that "To visit a Dream Island, give any doll to Drifloon".',
    'The same page states that "Cotton spores spawn exclusively on Dream Islands during the event" and that you can trade your cotton spores for picnic-themed furniture items at the decorated Pokemon Center.',
    'The same page states that the early-purchase bonus Ditto Rug is still available via Mystery Gifts until January 31, 2027.',
    'A community workaround guide, read on the same day, lists cotton spores among the items the method cannot recover, alongside Red Crystal Fragments, Sparkly Wish Strips and Prism Scales, and states that this does not restart the event and only recreates habitats that can attract the event Pokemon after the event period.',
  ],
  editorial_limits: [
    'No source publishes a spawn rate, a drop rate or a per-island count for cotton spores.',
    'No source gives the full list of the picnic-themed furniture items the currency bought.',
    'The event window comes from one community event page and is not published by Nintendo.',
    'No source describes a way to obtain cotton spores after the event ended, so the page does not claim one.',
    'Nintendo publishes no cotton spore page in this form, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community event page and the community workaround guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Guide: Where to Find Cotton Spores" was rewritten in place rather than copied, because its original source could not be read.',
    'The published Hoppip guide on this site covers the habitats that can still be rebuilt; this page covers the currency that came with the event itself.',
  ],
  sources: [HOPPIP_EVENT, WORKAROUND],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no cotton spore page, so this guide is labelled community-confirmed. The event window, the spawn rule and the exchange come from a community event page read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['drifloon', 'ditto'],
  image_alt:
    'Pokemon Pokopia cotton spores guide illustration: white cotton spores on a Dream Island path beside a decorated Pokemon Center stall',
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
  { slug: 'how-to-get-gyarados', guide: GYARADOS },
  { slug: 'how-to-get-inflatable-sudowoodo', guide: APRIL_FOOLS },
  { slug: 'how-to-get-porygon', guide: PORYGON },
  { slug: 'zorua-hide-and-sneak-contest-guide', guide: ZORUA_CONTEST },
  { slug: 'stardust-guide', guide: STARDUST },
  { slug: 'dry-flavors-guide', guide: DRY_FLAVORS },
  { slug: 'where-to-find-cotton-spores', guide: COTTON_SPORES },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Gyarados, event, Porygon and Stardust release aborted:')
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

  // Every verified Pokemon named in the prose needs a link, so a reader can
  // reach the entry the guide leans on.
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
