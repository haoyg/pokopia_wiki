#!/usr/bin/env node
/**
 * Release packet: the special rocks, the Waterwheel habitat, the Inkay toy
 * and the doors.
 *
 * Four near-verbatim copies are rewritten from pokopiaguide.com pages that
 * were fetched and read on December 11, 2026.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/items?q=Heat%20Rock
 *   https://pokopiaguide.com/guides/how-to-get-onix
 *   https://pokopiaguide.com/habitat/waterwheel-spot
 *   https://pokopiaguide.com/items?q=Waterwheel%20Kit
 *   https://pokopiaguide.com/guides/pokopia-walkthrough
 *   https://pokopiaguide.com/items?q=Bobbing%20Inkay
 *   https://pokopiaguide.com/habitat/fun-mud-play
 *   https://pokopiaguide.com/pokedex/inkay
 *   https://pokopiaguide.com/guides/how-to-craft-all-recipes
 *   https://pokopiaguide.com/items?q=Open-Sea%20Door
 *   https://pokopiaguide.com/guides/bubbly-basin-habitats-guide
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const source = (label, url, type = 'community') => ({ label, url, type })

const HEAT_ROCK_ITEM = source(
  'Pokopia Guide item catalogue: Heat Rock, Icy Rock, Smooth Rock and Damp Rock',
  'https://pokopiaguide.com/items?q=Heat%20Rock',
)
const ONIX_GUIDE = source(
  'Pokopia Guide: How to Get Onix in Pokemon Pokopia',
  'https://pokopiaguide.com/guides/how-to-get-onix',
)
const WATERWHEEL_HABITAT = source(
  'Pokopia Guide: Waterwheel Spot habitat',
  'https://pokopiaguide.com/habitat/waterwheel-spot',
)
const WATERWHEEL_ITEM = source(
  'Pokopia Guide item catalogue: Waterwheel Kit',
  'https://pokopiaguide.com/items?q=Waterwheel%20Kit',
)
const WALKTHROUGH = source(
  'Pokopia Guide: Pokemon Pokopia Walkthrough - All Towns and Story Chapters',
  'https://pokopiaguide.com/guides/pokopia-walkthrough',
)
const BOBBING_INKAY_ITEM = source(
  'Pokopia Guide item catalogue: Bobbing Inkay',
  'https://pokopiaguide.com/items?q=Bobbing%20Inkay',
)
const FUN_MUD_PLAY = source(
  'Pokopia Guide: Fun Mud Play habitat',
  'https://pokopiaguide.com/habitat/fun-mud-play',
)
const INKAY_DEX = source(
  'Pokopia Guide: Inkay Pokedex entry',
  'https://pokopiaguide.com/pokedex/inkay',
)
const CRAFTING = source(
  'Pokopia Guide: How to Craft All Recipes in Pokemon Pokopia',
  'https://pokopiaguide.com/guides/how-to-craft-all-recipes',
)
const DOOR_ITEM = source(
  'Pokopia Guide item catalogue: Open-Sea Door, Submarine Door, Oriental Door and Room Door',
  'https://pokopiaguide.com/items?q=Open-Sea%20Door',
)
const BUBBLY_BASIN_HABITATS = source(
  'Pokopia Guide: Bubbly Basin Habitats - How to Unlock Every DLC Pokemon Habitat',
  'https://pokopiaguide.com/guides/bubbly-basin-habitats-guide',
)

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community pages read December 11, 2026'

// ---------------------------------------------------------------------------
// 1. The four special rocks
// ---------------------------------------------------------------------------

const HEAT_ROCK = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'Heat Rock in Pokemon Pokopia: How to Get One and Warm a Habitat',
  image_alt:
    'Pokemon Pokopia Heat Rock guide illustration: four glowing special rocks on the ground, one radiating warmth next to a dry patch of grass',
  seo_title: 'Heat Rock in Pokemon Pokopia: How to Get One and Warm a Habitat',
  seo_description:
    'The Heat Rock in Pokemon Pokopia raises the temperature around it and comes from trading with Gimmighoul. Here is how the four special rocks fit together.',
  seo_keyword: 'pokemon pokopia heat rock habitat warmth',
  category: 'guides',
  answer:
    'The Heat Rock in Pokemon Pokopia raises the temperature nearby, and the catalogue lists one way to get it: a random obtain by trading with Gimmighoul. It belongs to a family of four special rocks that also include the Icy, Smooth and Damp Rocks.',
  content: `Four rocks in the item catalogue do the same kind of work, and they are the ones that change the environment around them. The Heat Rock "radiates heat" and "Placing it raises the temperature nearby". The Icy Rock "emits cold air" and lowers the temperature. The Smooth Rock "dries out a wide area around it", and the Damp Rock "moistens a wide area".

All four share one obtain note: "Random obtain by trading with Gimmighoul". That is the whole documented route, and it makes the rocks a pull of the Gimmighoul exchange rather than a shop item. The Smooth Rock has a second route, and it is a specific one: its entry also says "Pick up in Withered Wastelands cave", which is the same cave where the Onix rescue begins, on a grey block on the left wall before the path branches.

The Heat Rock has a companion form. The Cooled Heat Rock is a nature item, and the catalogue describes it as "A hot rock that has been cooled with water. It will become hot again if placed near magma." You collect it by "using Water Gun on a sizzling rock", and it can be duplicated with the 3D Printer at the Pokemon Center.

The Onix guide shows what one of these rocks does for a habitat. The Smooth Rock sits in the cave with Onix, and the guide uses it to restore a habitat: you use Leafage on unwatered dirt to make Dry Tall Grass, arrange four of those blocks in a two-by-two square, place the Smooth Rock beside it, and the game confirms it with "Restored a Smooth Tall Grass habitat". That is the pattern the other rocks follow, and the Heat Rock is the one that warms a dry corner.

One thing this page will not claim. No source gives a temperature value, a radius or a rate at which a rock changes the area around it, and the catalogue lists no recipe for any of the four, so the page gives no crafting route. The older copy of this page described a warm rock found in a Poke Ball in a Bubbly Basin cave; the readable catalogue gives the Gimmighoul trade as the route for the Heat Rock, so that claim is not repeated here.`,
  steps: [
    'Open the Gimmighoul exchange and trade for the random rock draw, because the catalogue lists the Heat, Icy, Smooth and Damp Rocks as random obtains through that exchange.',
    'If you would rather have a certain rock than a random one, take the cave northwest of the Withered Wastelands Pokemon Center and pick the Smooth Rock up from the grey block on the left wall before the path branches.',
    'Place the Heat Rock where you want the temperature raised, since it radiates heat and raises the temperature nearby.',
    'Build the habitat the rock belongs to the way the Onix guide does it: Leafage on unwatered dirt for Dry Tall Grass, four blocks in a two-by-two square, and the rock beside them.',
    'For a cooled version, use Water Gun on a sizzling rock to collect a Cooled Heat Rock and duplicate it at the 3D Printer in the Pokemon Center.',
  ],
  recommended_setup: [
    'A Gimmighoul ready to trade, because the trade is the only documented route to all four rocks.',
    'Leafage ready, because Dry Tall Grass cannot be bought and Leafage is the only way to make it.',
    'Water Gun, for the sizzling rock that yields a Cooled Heat Rock.',
  ],
  common_mistakes: [
    'Looking for the Heat Rock in the Bubbly Basin, when the catalogue gives no expansion source for it and lists trading with Gimmighoul.',
    'Assuming the four rocks are interchangeable: the Heat Rock warms, the Icy Rock cools, the Smooth Rock dries and the Damp Rock moistens.',
    'Forgetting the Smooth Rock has a second route in the Withered Wastelands cave, on a grey block before the path branches.',
    'Expecting a recipe, because the catalogue lists no crafting route for any of the four rocks.',
  ],
  faqs: [
    {
      question: 'How do I get a Heat Rock in Pokemon Pokopia?',
      answer:
        'The item catalogue gives one route, a random obtain by trading with Gimmighoul, and lists neither a recipe nor a shop entry for it.',
    },
    {
      question: 'What does the Heat Rock actually do?',
      answer:
        'It radiates heat and raises the temperature nearby, which is what makes it useful for warming a dry corner of a habitat.',
    },
    {
      question: 'Are there other rocks like the Heat Rock?',
      answer:
        'Yes. The Icy Rock lowers the temperature, the Smooth Rock dries the area and the Damp Rock moistens it, and all four are random obtains through the Gimmighoul exchange.',
    },
    {
      question: 'Can I craft a Heat Rock or cool one down?',
      answer:
        'There is no recipe for any of the four rocks, but a Cooled Heat Rock can be collected by using Water Gun on a sizzling rock and duplicated at the 3D Printer.',
    },
    {
      question: 'Is the Heat Rock a Bubbly Basin item?',
      answer:
        'The catalogue does not tie the four rocks to the expansion, and the Smooth Rock is found in a Withered Wastelands cave, so this page does not call them expansion items.',
    },
  ],
  confirmed_context: [
    'The item catalogue entry for the Heat Rock reads "A mysterious rock that radiates heat. Placing it raises the temperature nearby." with the obtain note "Random obtain by trading with Gimmighoul" and no recipe.',
    'The Icy Rock entry reads "A mysterious rock that emits cold air. Placing it lowers the temperature nearby."',
    'The Smooth Rock entry reads "A mysterious rock with a smooth, silky texture. Placing it dries out a wide area around it." and lists "Pick up in Withered Wastelands cave" alongside the Gimmighoul trade.',
    'The Damp Rock entry reads "A mysterious rock that feels damp to the touch. Placing it moistens a wide area."',
    'The Cooled Heat Rock entry reads "A hot rock that has been cooled with water. It will become hot again if placed near magma." with the obtain notes "Collect by using Water Gun on a sizzling rock" and "Duplicate with 3D Printer at Pokemon Center".',
    'The community Onix guide states that the Smooth Rock "is in the same cave where you freed Onix, on a grey block on the left wall before the path branches".',
    'The same guide states that Leafage applied to unwatered dirt turns it into Dry Tall Grass, that four of those blocks go in a 2x2 square, and that placing the Smooth Rock beside them confirms "Restored a Smooth Tall Grass habitat".',
  ],
  editorial_limits: [
    'Nintendo publishes no item catalogue, so the rock descriptions and the obtain routes come from the community catalogue and the guide is labelled community-confirmed.',
    'No source gives a temperature value, a radius or a duration for what the rocks do to the area around them.',
    'The catalogue does not list which habitat recipes need a warm rock, so the page does not claim the Heat Rock is a habitat material.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot described a warm rock found in a Poke Ball in a Bubbly Basin cave. The readable catalogue gives the Gimmighoul trade as the route for the Heat Rock, so the page follows the catalogue and does not repeat the cave claim.',
    'The four-rock family comes from the community item catalogue and the habitat pattern comes from the community Onix guide, both read on December 11, 2026.',
  ],
  sources: [HEAT_ROCK_ITEM, ONIX_GUIDE],
  data_status_note:
    'Nintendo publishes no item catalogue, so this guide is labelled community-confirmed. The four special rocks, their obtain notes and the Cooled Heat Rock route come from the community item catalogue and the Onix guide read on December 11, 2026.',
  related_pokedex: ['gimmighoul', 'gholdengo', 'onix'],
}

// ---------------------------------------------------------------------------
// 2. Waterwheel Spot
// ---------------------------------------------------------------------------

const WATERWHEEL = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'How to Get Waterwheels and Build Waterwheel Spot in Pokemon Pokopia',
  image_alt:
    'Pokemon Pokopia Waterwheel Spot guide illustration: a wooden waterwheel on a river with a waterfall and Prinplup swimming beside it',
  seo_title: 'How to Get Waterwheels and Build Waterwheel Spot',
  seo_description:
    'The Waterwheel Spot habitat in Pokemon Pokopia needs a Waterwheel, two Water and a Waterfall, and it draws Prinplup and Empoleon. Here is how to get them.',
  seo_keyword: 'pokemon pokopia waterwheel spot habitat materials',
  category: 'guides',
  answer:
    'The Waterwheel Spot habitat in Pokemon Pokopia takes a Waterwheel, two Water and a Waterfall. It is the habitat for Prinplup, which is listed Rare there, and Empoleon, which is listed Very Rare.',
  content: `The water wheel in Pokemon Pokopia is a habitat piece rather than a puzzle, and the habitat page gives the recipe in full: Waterwheel Spot needs "Waterwheel x 1", "Water x 2" and "Waterfall x 1". The species that live there are the water starters you meet early, so this is one of the easier habitats to fill.

The pair is Prinplup and Empoleon. Prinplup is listed Rare in Waterwheel Spot, with the Water and Trade specialties and a preferred environment of Moist, and its card also lists Hydrated yellow tall grass. Empoleon is listed Very Rare in the same habitat, with the Water and Trade specialties and the same Moist preference, and its card lists Tableside delivery cart.

The wheel itself is the part with a story behind it. The item catalogue sells a Waterwheel Kit, described as "Can generate power when built on a river", and its obtain note reads "Purchase at the shop (Requires clearing Piplup's request)". That request belongs to Bleak Beach, and the walkthrough notes that Piplup's request chain in that area also leads to Paldean Wooper and Water Absorb. The kit is therefore a reward for finishing the Piplup line rather than a random shop item.

Bleak Beach is also the town the story asks you to rebuild, since its chapter covers learning Magnet Rise, rescuing Vaporeon, dealing with sandstorms and meeting Suicune, and the walkthrough's advice for that chapter is to stock Lumber, Brick, Iron Bars and Concrete before you start restoring facilities.

Two things this page will not claim. The catalogue lists no standalone Waterwheel item, only the Waterwheel Kit, so the page does not assert that the kit and the habitat material are the same object. And no source gives a spawn percentage, a time of day or a weather condition for Prinplup or Empoleon, so the page gives none.`,
  steps: [
    'Clear Piplup\'s request in Bleak Beach, because the shop sells the Waterwheel Kit only once that request is done.',
    'Buy the Waterwheel Kit from the shop; the catalogue describes it as a kit that can generate power when it is built on a river.',
    'Build the Waterwheel Spot habitat with one Waterwheel, two Water and one Waterfall, and let the water run so the waterfall works.',
    'Wait for Prinplup, which the habitat card lists as Rare there, and keep improving comfort for the Very Rare Empoleon.',
    'Finish the rest of Piplup\'s chain if you want the wider set of water moves, because the walkthrough says it also leads to Paldean Wooper and Water Absorb.',
  ],
  recommended_setup: [
    'A water source you can place high enough to run downhill, since the Waterfall material needs flow.',
    'Two blocks of Water and a Waterfall for the habitat itself.',
    'The Waterwheel Kit, which only unlocks after Piplup\'s request.',
  ],
  common_mistakes: [
    'Buying the Waterwheel Kit before clearing Piplup\'s request, since the catalogue ties the purchase to that request.',
    'Expecting a spawn percentage or a time-of-day window for Prinplup or Empoleon, because the habitat card gives neither.',
    'Reading Rare as common: the card lists Prinplup as Rare and Empoleon as Very Rare.',
    'Forgetting the Waterfall, which is one of the three listed materials and not a decoration.',
  ],
  faqs: [
    {
      question: 'What materials does the Waterwheel Spot habitat need?',
      answer:
        'The habitat page lists Waterwheel x1, Water x2 and Waterfall x1, so the wheel itself, two blocks of Water and a Waterfall.',
    },
    {
      question: 'Which Pokemon appear in Waterwheel Spot?',
      answer:
        'Prinplup is listed Rare there and Empoleon is listed Very Rare, and both carry the Water and Trade specialties.',
    },
    {
      question: 'Where do I get the Waterwheel Kit?',
      answer:
        'The catalogue lists it as a shop purchase that requires clearing Piplup\'s request, so it unlocks with that request in Bleak Beach.',
    },
    {
      question: 'Do I need a humidity or warmth number for this habitat?',
      answer:
        'The habitat card records a preferred environment of Moist for both species but gives no humidity figure, so this page does not print one.',
    },
    {
      question: 'Can Prinplup appear somewhere other than Waterwheel Spot?',
      answer:
        'Yes, the habitat card also lists Hydrated yellow tall grass for Prinplup, while Empoleon is listed in Tableside delivery cart as well.',
    },
  ],
  confirmed_context: [
    'The habitat page lists Waterwheel Spot as number 086 with the required materials "Waterwheel x 1", "Water x 2" and "Waterfall x 1".',
    'The same page lists Prinplup as Rare in that habitat, with the Water and Trade specialties and a preferred environment of Moist, and its other habitat as Hydrated yellow tall grass.',
    'The same page lists Empoleon as Very Rare in Waterwheel Spot, with the Water and Trade specialties and a preferred environment of Moist, and its other habitat as Tableside delivery cart.',
    'The item catalogue entry for the Waterwheel Kit reads "Can generate power when built on a river" with the obtain note "Purchase at the shop (Requires clearing Piplup\'s request)."',
    'The community walkthrough states: "Piplup\'s request chain in this area also leads to Paldean Wooper and Water Absorb."',
    'The same walkthrough describes the Bleak Beach chapter as covering learning Magnet Rise, rescuing Vaporeon, dealing with sandstorms, encountering Spiritomb and progressing to Suicune.',
  ],
  editorial_limits: [
    'Nintendo publishes no habitat table and no item catalogue, so the recipe, the species and the kit route come from community pages and the guide is labelled community-confirmed.',
    'The catalogue lists no standalone Waterwheel item, only the Waterwheel Kit, so the page does not claim the two are the same object.',
    'No source gives the spawn rate, the time of day or the weather condition for Prinplup or Empoleon in this habitat.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot was titled "How to Fix the Withered Wasteland Water Wheels" and described a puzzle that no readable source documents. The readable habitat page and item catalogue give a habitat recipe and a shop kit instead, so the page follows them.',
    'The habitat page, the item catalogue and the walkthrough were read on December 11, 2026.',
  ],
  sources: [WATERWHEEL_HABITAT, WATERWHEEL_ITEM, WALKTHROUGH],
  data_status_note:
    'Nintendo publishes no habitat table and no item catalogue, so this guide is labelled community-confirmed. The Waterwheel Spot recipe, the two species and the Waterwheel Kit route come from the community habitat page, item catalogue and walkthrough read on December 11, 2026.',
  related_pokedex: ['piplup', 'prinplup', 'empoleon', 'paldean-wooper', 'vaporeon', 'suicune'],
}

// ---------------------------------------------------------------------------
// 3. Bobbing Inkay
// ---------------------------------------------------------------------------

const BOBBING_INKAY = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'Bobbing Inkay in Pokemon Pokopia: How to Get the Windup Inkay Toy',
  image_alt:
    'Pokemon Pokopia Bobbing Inkay guide illustration: a small wind-up Inkay toy bobbing in muddy water beside a wall-mounted towel',
  seo_title: 'Bobbing Inkay in Pokemon Pokopia: Where to Get It',
  seo_description:
    'The Bobbing Inkay toy in Pokemon Pokopia comes from the Fun Mud Play habitat and from finds in Bubbly Basin. Here is the documented route to get one.',
  seo_keyword: 'pokemon pokopia bobbing inkay windup inkay item',
  category: 'guides',
  answer:
    'The toy in Pokemon Pokopia is called Bobbing Inkay, not Windup Inkay, and the catalogue gives two ways to get it: found in Bubbly Basin, or one from the Fun Mud Play habitat, which is also where Inkay itself lives.',
  content: `The item that fans call the Windup Inkay toy is listed in the catalogue as Bobbing Inkay, with the description "A bobbing Inkay toy. Turn its key and watch it move." It is a goods item, and its obtain note gives two routes: "Found in Bubbly Basin." and "Get 1 from Fun Mud Play."

Fun Mud Play is a habitat, and the habitat page gives the recipe: floating Inkay x 1, wall-mounted towel x 1 and Muddy Water x 2. Three species live there. Marshtomp and Barboach are listed Common, and Inkay is listed Rare with the Sort Teleport specialty and no other habitat on its card.

Inkay's own Pokedex entry adds what the habitat card leaves out. It is No.334, a Dark and Psychic type, and its specialty is Sort Teleport. It is active from Dawn through Daytime to Dusk and Nighttime, in Sunny, Cloudy or Rainy weather, and its favourites are Complicated Stuff, Strange Stuff, Colorful Stuff, Spinning Stuff, Noisy Stuff and Sweet Flavors. Its related Pokemon are Slowpoke, Slowbro, Slowking and Cacturne, the water and dark types that share its psychic and strange streak.

The catch is that the catalogue records no fixed spawn point for the toy, and the Fun Mud Play card lists no extra condition for the extra Bobbing Inkay. The older copy of this page described a specific crevice path in a cave with an exact spot for the toy. No readable source supports that route, so this page gives the two documented ones and leaves the cave out.`,
  steps: [
    'Get into Bubbly Basin with the Expansion Pass and the ocean door at Bleak Beach, since one obtain route for the toy is a find in that area.',
    'Build the Fun Mud Play habitat with a floating Inkay, a wall-mounted towel and two Muddy Water.',
    'Wait for Inkay, which the habitat card lists as Rare there and the only species in it with the Sort Teleport specialty.',
    'Take the Bobbing Inkay from the habitat, because the catalogue lists one from Fun Mud Play as an obtain route.',
    'Keep the clock in mind for the species as well as the toy, since Inkay is listed as active from Dawn through Nighttime in Sunny, Cloudy and Rainy weather.',
  ],
  recommended_setup: [
    'The Expansion Pass, because one of the two obtain routes is inside Bubbly Basin.',
    'A wall-mounted towel and two Muddy Water for the habitat, plus a floating Inkay.',
    'A time-of-day plan, since the species is listed as active from Dawn through Nighttime.',
  ],
  common_mistakes: [
    'Looking for an item called Windup Inkay, when the catalogue names the toy Bobbing Inkay.',
    'Expecting a fixed cave spot for the toy, because no readable source gives one.',
    'Skipping the habitat route, which is the obtain note that produces the item on demand.',
    'Ignoring the time-of-day list, since Inkay is listed as active from Dawn through Nighttime in three weather types.',
  ],
  faqs: [
    {
      question: 'Is the Windup Inkay toy the same as Bobbing Inkay?',
      answer:
        'The catalogue lists only one Inkay toy, the Bobbing Inkay, described as a bobbing Inkay toy you set going with a key.',
    },
    {
      question: 'Where do you get Bobbing Inkay in Pokemon Pokopia?',
      answer:
        'The catalogue gives two obtain notes, a find in Bubbly Basin and one from the Fun Mud Play habitat, which is where Inkay lives.',
    },
    {
      question: 'What materials does the Fun Mud Play habitat need?',
      answer: 'The habitat card lists floating Inkay x1, wall-mounted towel x1 and Muddy Water x2.',
    },
    {
      question: 'When does Inkay appear?',
      answer:
        'Its Pokedex entry lists Dawn, Daytime, Dusk and Nighttime as the active times and Sunny, Cloudy and Rainy as the weather.',
    },
    {
      question: 'Is there a guaranteed spot for the toy in a cave?',
      answer:
        'No readable source gives one. The catalogue lists only the Bubbly Basin find and the Fun Mud Play habitat, so this page gives those two.',
    },
  ],
  confirmed_context: [
    'The item catalogue entry for Bobbing Inkay reads "A bobbing Inkay toy. Turn its key and watch it move." with the obtain notes "Found in Bubbly Basin." and "Get 1 from Fun Mud Play."',
    'The habitat page lists Fun Mud Play as number 222 with the required materials "floating Inkay x 1", "wall-mounted towel x 1" and "Muddy Water x 2".',
    'The same page lists Marshtomp and Barboach as Common there and Inkay as Rare, with the Sort Teleport specialty.',
    'The Inkay Pokedex entry records No.334, the types Dark and Psychic, the specialty Sort Teleport, the habitat Fun Mud Play and the rarity Rare.',
    'The same entry lists the times of day as Dawn, Daytime, Dusk and Nighttime and the weather as Sunny, Cloudy and Rainy.',
    'The same entry lists the favorites Complicated Stuff, Strange Stuff, Colorful Stuff, Spinning Stuff, Noisy Stuff and Sweet Flavors.',
    'The same entry lists Slowpoke, Slowbro, Slowking and Cacturne as the related Pokemon.',
  ],
  editorial_limits: [
    'Nintendo publishes no item catalogue and no habitat table, so the toy, the recipe and the species details come from community pages and the guide is labelled community-confirmed.',
    'The catalogue records no fixed spawn point for the Bobbing Inkay, and the habitat card gives no condition for the extra one, so the page gives no location for it.',
    'The community walkthrough names an ocean door at Bleak Beach as the way into Bubbly Basin, and no source states whether that is the same object as the buildable Ocean door in the crafting list.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot described a specific crevice path and an exact cave spot for the Windup Inkay toy. The readable item catalogue and habitat page give the Bubbly Basin and Fun Mud Play routes instead, so the page follows them and drops the cave claim.',
    'The item catalogue, the habitat page and the Inkay Pokedex entry were read on December 11, 2026.',
  ],
  sources: [BOBBING_INKAY_ITEM, FUN_MUD_PLAY, INKAY_DEX, BUBBLY_BASIN_HABITATS],
  data_status_note:
    'Nintendo publishes no item catalogue and no habitat table, so this guide is labelled community-confirmed. The Bobbing Inkay toy, the Fun Mud Play recipe and the Inkay spawn details come from the community item catalogue, habitat page and Pokedex entry read on December 11, 2026.',
  related_pokedex: ['slowpoke', 'slowbro', 'slowking', 'cacturne'],
}

// ---------------------------------------------------------------------------
// 4. The doors
// ---------------------------------------------------------------------------

const OCEAN_DOOR = {
  data_status: 'Community source guide',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  title: 'Ocean Door in Pokemon Pokopia: How to Craft and Use It',
  image_alt:
    'Pokemon Pokopia ocean door guide illustration: a large shell-decorated door standing in shallow water with a star-spotted rock and an underwater town beyond it',
  seo_title: 'Ocean Door in Pokemon Pokopia: How to Craft It',
  seo_description:
    'The Ocean door in Pokemon Pokopia is a Building item crafted from a Star-spotted rock, and it is the way into Bubbly Basin. Here is what the sources say.',
  seo_keyword: 'pokemon pokopia ocean door how to craft',
  category: 'guides',
  answer:
    'The Ocean door in Pokemon Pokopia is a Building item, and the recipe list gives one material for it: a Star-spotted rock. A DLC habitats guide also names an ocean door at Bleak Beach as the way into Bubbly Basin.',
  content: `The name covers two things in the sources, and neither source explains the overlap. According to the DLC habitats guide, the entrance to the underwater town needs the Expansion Pass and "access to Bubbly Basin through the ocean door at Bleak Beach". The crafting list describes a buildable item called Ocean door, a Building piece with a Story Unlock and one material, "Star-spotted rock".

The door items around it are documented in the item catalogue. The Open-Sea Door is "A huge door decorated with shells and waves, wide enough for large Pokemon", and its obtain note reads "Found in Bubbly Basin". The Submarine Door is "A heavy metal door. Turn the handle slowly to open it.", found in the deep sea of Bubbly Basin and on Undersea Dream Islands, and bought from the Bubbly Basin shop at Environment Level 8. The Oriental Door is "A vivid, ornate door wide enough for large Pokemon to pass through", found in Bubbly Basin and on Undersea Dream Islands, and sold at Environment Level 6. The Room Door is "A simple wooden door, just right for a room entrance", found in Bubbly Basin and sold from the shop's random daily stock.

The catalogue also renames one material. The crafting list writes the Ocean door material as "Star-spotted rock", while the item catalogue calls the block "Stardust Rock", and the same catalogue lists the marine furniture with Stardust Rock as its material: the Marine chest takes Stardust Rock x1, Sparkling Pearl x1 and Seashell x1, while the crafting list gives Star-spotted rock, Shiny pearl and Seashell for the same item. Two names for one rock is the most likely reading, but no source says so in words.

Getting to the underwater town has its own list of conditions. According to that guide, you need to reach Bubbly Basin and establish a base, to build habitats and complete requests so the Environment Level rises, and to treat Environment Level 3 as the milestone for the late DLC content. It also says to bring a Ditto Flag before entering so you can set up a base and return with Home Navigation. Two of the doors, the Submarine and the Oriental, are also found on Undersea Dream Islands, which you reach by giving a doll to Drifloon.

What the sources do not settle is which door the Bleak Beach entrance is. The DLC habitats guide names an ocean door at Bleak Beach, the catalogue lists an Open-Sea Door found in Bubbly Basin, and no source connects the two. This page keeps them apart rather than merging them into one claim.`,
  steps: [
    'Buy the Expansion Pass and clear the Bleak Beach request, because the DLC habitats guide says Bubbly Basin is reached "through the ocean door at Bleak Beach".',
    'Bring a Ditto Flag before you enter, so you can establish a base and return with Home Navigation.',
    'Raise the Environment Level once you are in, because the same guide marks Environment Level 3 as the milestone for the late DLC content.',
    'If you are after the buildable door, craft it at the workbench; the recipe list gives one material, a Star-spotted rock.',
    'Collect the door pieces the catalogue lists, with the Open-Sea Door found in Bubbly Basin, the Submarine Door in the deep sea or on Undersea Dream Islands, and the Oriental Door from the shop at Environment Level 6.',
  ],
  recommended_setup: [
    'The Expansion Pass, because the entrance to the underwater town is gated on it.',
    'A Ditto Flag, which the DLC guide says to bring before entering.',
    'The materials for the door you are chasing, since the Submarine Door is sold at Environment Level 8 and the Oriental Door at Level 6.',
  ],
  common_mistakes: [
    'Assuming the ocean door and the Open-Sea Door are the same item, since no source connects them.',
    'Turning up at Bleak Beach without the Expansion Pass and the request done, because the entrance is gated on both.',
    'Forgetting the Ditto Flag, which the DLC guide says to bring so you can establish a base.',
    'Buying the Submarine Door too early, because it appears at Environment Level 8 while the Oriental Door appears at Level 6.',
  ],
  faqs: [
    {
      question: 'How do I get the ocean door in Pokemon Pokopia?',
      answer:
        'Two sources answer that question. The DLC habitats guide says Bubbly Basin is reached through the ocean door at Bleak Beach, and the crafting list gives the buildable Ocean door one material, a Star-spotted rock.',
    },
    {
      question: 'Is the ocean door the same as the Open-Sea Door?',
      answer:
        'The catalogue lists the Open-Sea Door as found in Bubbly Basin and the DLC guide names an ocean door at Bleak Beach, but no source links the two, so this page keeps them apart.',
    },
    {
      question: 'What other doors can I find in Bubbly Basin?',
      answer:
        'The Submarine Door, the Oriental Door and the Room Door, with the Submarine and Oriental doors also found on Undersea Dream Islands and sold at Environment Levels 8 and 6.',
    },
    {
      question: 'What do I need before entering Bubbly Basin?',
      answer:
        'The Expansion Pass, the Bleak Beach request and a Ditto Flag, so that you can establish a base and use Home Navigation to get back.',
    },
    {
      question: 'Can I craft the door with a Stardust Rock?',
      answer:
        'The crafting list writes the material as "Star-spotted rock" and the catalogue calls the block "Stardust Rock". No source reconciles the two names, so check which one your recipe list shows.',
    },
  ],
  confirmed_context: [
    'The community crafting list records: "Ocean door - Building - Story Unlock - How to Make Ocean door - Materials: Star-spotted rock."',
    'The same list gives the Marine chest as "Star-spotted rock + Shiny pearl + Seashell", while the item catalogue gives the Marine chest the materials "Stardust Rock x1, Sparkling Pearl x1, Seashell x1".',
    'The item catalogue entry for the Open-Sea Door reads "A huge door decorated with shells and waves, wide enough for large Pokemon." with the obtain note "Found in Bubbly Basin".',
    'The Submarine Door entry reads "A heavy metal door. Turn the handle slowly to open it." with the notes "Found in the deep sea of Bubbly Basin", "Found on Undersea Dream Islands" and "Buy from the Bubbly Basin shop at Environment Level 8".',
    'The Oriental Door entry reads "A vivid, ornate door wide enough for large Pokemon to pass through." with the notes "Found in Bubbly Basin", "Found on Undersea Dream Islands" and "Buy from the Bubbly Basin shop at Environment Level 6".',
    'The Room Door entry reads "A simple wooden door, just right for a room entrance." with the notes "Found in Bubbly Basin" and "After buying the DLC, purchase it from the shop\'s random daily stock".',
    'The DLC habitats guide states: "You need the Expansion Pass and access to Bubbly Basin through the ocean door at Bleak Beach. Bring a Ditto Flag before entering so you can establish a base and return with Home Navigation."',
    'The same guide states that Environment Level 3 is an important milestone for late DLC content.',
  ],
  editorial_limits: [
    'Nintendo publishes no item catalogue and no DLC habitat table, so the door names, the recipes and the entrance route come from community pages and the guide is labelled community-confirmed.',
    'The sources use two different names for the Ocean door material, Star-spotted rock in the crafting list and Stardust Rock in the catalogue, and no source states that they are the same block.',
    'No source states whether the ocean door at Bleak Beach is the same object as the buildable Ocean door, so the page keeps them apart.',
  ],
  source_notes: [
    'The near-verbatim copy in this slot described a specific recipe path and a cave location for the ocean door. The readable crafting list, item catalogue and DLC habitats guide give a material recipe and an entrance route instead, so the page follows them.',
    'All four community pages were read on December 11, 2026.',
  ],
  sources: [CRAFTING, DOOR_ITEM, BUBBLY_BASIN_HABITATS],
  data_status_note:
    'Nintendo publishes no item catalogue and no DLC habitat table, so this guide is labelled community-confirmed. The door names, the Ocean door recipe and the Bleak Beach entrance route come from the community crafting list, item catalogue and DLC habitats guide read on December 11, 2026.',
  related_pokedex: ['drifloon', 'vaporeon'],
}

const PAGES = [
  { slug: 'how-to-make-a-bubbly-basin-habitat-warmer', guide: HEAT_ROCK },
  { slug: 'how-to-fix-the-water-wheels', guide: WATERWHEEL },
  { slug: 'how-to-find-the-windup-inkay', guide: BOBBING_INKAY },
  { slug: 'bubbly-basin-how-to-get-ocean-doors', guide: OCEAN_DOOR },
]

// ---------------------------------------------------------------------------
// validation and write
// ---------------------------------------------------------------------------

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Rocks, waterwheel, Inkay and doors release aborted:')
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
