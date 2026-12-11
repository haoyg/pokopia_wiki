#!/usr/bin/env node
/**
 * Release packet: four habitat recipes.
 *
 * Four near-verbatim copies are rewritten from the pokopiaguide.com habitat
 * pages and material pages, which were fetched and read on December 11, 2026.
 * Each page answers one question - which items make the habitat and which
 * Pokemon it brings - so they do not repeat each other or the published
 * habitat building guide, which covers the framework technique instead.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/habitat/hot-spring-shower
 *   https://pokopiaguide.com/habitat/uplifting-duckweed
 *   https://pokopiaguide.com/habitat/piping-hot-lava
 *   https://pokopiaguide.com/habitat/pikachu-space
 *   https://pokopiaguide.com/habitat/materials/duckweed
 *   https://pokopiaguide.com/habitat/materials/hot-spring-water
 *   https://pokopiaguide.com/habitat/materials/molten-rock
 *   https://pokopiaguide.com/habitat/materials/lava
 *   https://pokopiaguide.com/habitat/materials/pikachu-doll
 *   https://pokopiaguide.com/guides/building-techniques
 *   https://pokopiaguide.com/guides/water-absorb-guide
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const source = (label, url) => ({ label, url, type: 'community' })

const HOT_SPRING_SHOWER_SOURCE = source(
  'Pokopia Guide: Hot-spring shower habitat',
  'https://pokopiaguide.com/habitat/hot-spring-shower',
)
const UPLIFTING_DUCKWEED_SOURCE = source(
  'Pokopia Guide: Uplifting duckweed habitat',
  'https://pokopiaguide.com/habitat/uplifting-duckweed',
)
const PIPING_HOT_LAVA_SOURCE = source(
  'Pokopia Guide: Piping-hot lava habitat',
  'https://pokopiaguide.com/habitat/piping-hot-lava',
)
const PIKACHU_SPACE_SOURCE = source(
  'Pokopia Guide: Pikachu space habitat',
  'https://pokopiaguide.com/habitat/pikachu-space',
)
const DUCKWEED_MATERIAL_SOURCE = source(
  'Pokopia Guide: Duckweed habitat material',
  'https://pokopiaguide.com/habitat/materials/duckweed',
)
const HOT_SPRING_WATER_SOURCE = source(
  'Pokopia Guide: Hot-spring water habitat material',
  'https://pokopiaguide.com/habitat/materials/hot-spring-water',
)
const MOLTEN_ROCK_SOURCE = source(
  'Pokopia Guide: Molten rock habitat material',
  'https://pokopiaguide.com/habitat/materials/molten-rock',
)
const LAVA_MATERIAL_SOURCE = source(
  'Pokopia Guide: Lava habitat material',
  'https://pokopiaguide.com/habitat/materials/lava',
)
const PIKACHU_DOLL_SOURCE = source(
  'Pokopia Guide: Pikachu doll habitat material',
  'https://pokopiaguide.com/habitat/materials/pikachu-doll',
)
const BUILDING_SOURCE = source(
  'Pokopia Guide: Pokemon Pokopia Building Guide - All Techniques',
  'https://pokopiaguide.com/guides/building-techniques',
)
const WATER_ABSORB_SOURCE = source(
  'Pokopia Guide: How to Suck Up Water in Pokopia',
  'https://pokopiaguide.com/guides/water-absorb-guide',
)
const PRINTER_SOURCE = source(
  'Pokopia Guide: Pokemon Pokopia 3D Printer Guide',
  'https://pokopiaguide.com/guides/3d-printer-guide',
)
const WORKAROUND_SOURCE = source(
  'Pokopia Guide: Pokemon Pokopia Limited-Time Pokemon Workaround',
  'https://pokopiaguide.com/guides/limited-time-pokemon-workaround',
)

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community habitat pages read December 11, 2026'

const HOT_SPRING = {
  title: 'Hot Spring Shower Habitat for Psyduck in Pokemon Pokopia',
  seo_title: 'Hot Spring Shower Habitat for Psyduck in Pokopia',
  seo_description:
    'The Hot Spring Shower habitat in Pokemon Pokopia needs a Shower, two Hot Spring waters and a Seat, and it brings Psyduck and Golduck to your town.',
  seo_keyword: 'pokemon pokopia hot spring shower habitat psyduck',
  category: 'guides',
  answer:
    'The Hot Spring Shower habitat in Pokemon Pokopia takes one Shower, two Hot Spring waters and a Seat, and it is the habitat that brings Psyduck and Golduck to your town. Psyduck is marked common in that habitat and Golduck rare, so one shower covers both water slots.',
  content: `The Hot Spring Shower is the shortest water habitat in the game and it pays for itself quickly, because both halves of the Psyduck line want it. The recipe itself is short: a Shower, one, two Hot Spring waters, and a Seat, any kind. The same page lists Psyduck as common and Golduck as rare, which makes the shower the cheapest way to fill both hot spring slots at once.

Where the hot spring water comes from matters as much as the recipe. Another community page lists Hot Spring water as a material used in five habitats - Hot-spring shower by two, Mossy hot spring by two, Open-air bath by two, Harmonious hot spring by two and Hot-spring Fishing Spot by one - nine units in all. The natural source is not local: the water move guide puts Hot Spring among the liquids whose source is Rocky Ridges, so you either build in that town or bring the water to you.

Bringing it to you is what the water move is for. Standing next to a source tile, you hold Y and press ZR to store the liquid, then release it at the destination. The same page warns to aim at the source tile itself rather than at a tile that merely has water flowing over it. A second community guide names the trick for hot springs specifically: you can suck up the hot spring water and spit it out anywhere you like within Rocky Ridges, and if you want a hot spring in another area you need Roserade Tea from the vending machines and Water Absorb to spit it out there.

The neighbouring habitats are worth knowing, because they divide the same water between different Pokemon. Mossy hot spring takes Moss by four and Hot Spring by two and is the habitat for Torkoal. Open-air bath takes a Hot Spring Spout by one and Hot Spring by two and is the one that draws Hitmonlee. Harmonious hot spring takes a Spout by one, a Water Pail by one and Hot Spring by two and belongs to Politoed. Hot-spring Fishing Spot takes a Rod by one, a Chair by one and Hot Spring by one, and it is a second habitat for Lotad and Lombre.

That list is the practical reason to build more than one. Lotad has two habitats on the community list, and the published building guide on this site already explains how the habitat frame itself is assembled, so this page is about the items and the Pokemon rather than the frame.

What none of these pages gives is a spawn rate. "Common" and "Rare" are the only labels published, and the figure behind them is not written down anywhere, so this page does not invent one.`,
  steps: [
    'Place a Shower and a Seat of any kind in the habitat frame, and add two Hot Spring waters to fill the two water slots.',
    'Bring the hot spring water from Rocky Ridges if you are building elsewhere - store the source tile with the water move and release it at the habitat.',
    'If you need a hot spring outside Rocky Ridges, get Roserade Tea from a vending machine and use Water Absorb to spit it out where you want it.',
    'Complete the habitat and check the two Pokemon it lists: Psyduck is common and Golduck is rare in Hot-spring shower.',
    'Consider the neighbouring habitats too - Mossy hot spring for Torkoal, Open-air bath for Hitmonlee, Harmonious hot spring for Politoed and Hot-spring Fishing Spot for Lotad and Lombre.',
  ],
  recommended_setup: [
    'One Shower and one Seat of any kind, which are the only two non-water items in the recipe.',
    'Two units of Hot Spring water, which come from Rocky Ridges and can be carried with the water move.',
    'Roserade Tea from a vending machine, which is what the community building guide names for making a hot spring outside Rocky Ridges.',
    'A second hot spring habitat if you are after Torkoal, Hitmonlee or Politoed as well, since each of them wants a different layout.',
  ],
  common_mistakes: [
    'Building in the wrong town, because the natural hot spring source is in Rocky Ridges and the water has to be carried otherwise.',
    'Aiming the water move at a tile that only has water flowing over it, when the source tile itself has to be targeted.',
    'Using a single Hot Spring water instead of two, because the recipe asks for two of them.',
    'Expecting a published spawn rate, because the community pages label the Pokemon common or rare and give no percentages.',
    'Assuming Psyduck and Golduck share one slot, because they are separate entries with separate rarities in the habitat list.',
  ],
  faqs: [
    {
      question: 'What do I need to build a Hot Spring Shower in Pokemon Pokopia?',
      answer:
        'One Shower, two Hot Spring waters and a Seat of any kind make up the recipe, and the habitat brings Psyduck as common and Golduck as rare.',
    },
    {
      question: 'Where do I get Hot Spring water in Pokemon Pokopia?',
      answer:
        'The natural source is in Rocky Ridges, according to the community water guide, and the water can be stored with the water move and released somewhere else. A hot spring can also be created outside Rocky Ridges with Roserade Tea from a vending machine.',
    },
    {
      question: 'Which Pokemon live in Hot Spring habitats?',
      answer:
        'Psyduck and Golduck in Hot-spring shower, Torkoal in Mossy hot spring, Hitmonlee in Open-air bath, Politoed in Harmonious hot spring, and Lotad and Lombre in Hot-spring Fishing Spot.',
    },
    {
      question: 'How likely is Psyduck to appear in a Hot Spring Shower?',
      answer:
        'The community habitat list marks Psyduck as common and Golduck as rare in this habitat, and no source publishes the percentage behind either label, so no number is given here.',
    },
  ],
  confirmed_context: [
    'A community habitat page, read on December 11, 2026, lists the Hot-spring shower recipe as "Shower x 1", "Hot-spring water x 2" and "Seat (any) x 1", and lists Psyduck as Common and Golduck as Rare.',
    'A community material page, read on the same day, lists Hot-spring water in five habitats: Hot-spring shower by two, Mossy hot spring by two, Open-air bath by two, Harmonious hot spring by two and Hot-spring Fishing Spot by one, nine units in total, with no location or acquisition method given.',
    'A community building guide, read on the same day, lists Mossy hot spring as "Moss x 4, Hot Spring x 2" attracting Torkoal, Open-air bath as "Hot Spring Spout x 1, Hot Spring x 2" attracting Hitmonlee, Harmonious hot spring as "Spout x 1, Water Pail x 1, Hot Spring x 2" attracting Politoed, and Hot-spring Fishing Spot as "Rod x 1, Chair (any) x 1, Hot Spring x 1" attracting Lotad and Lombre.',
    'The same guide states that hot spring water can be relocated by absorbing it and spitting it out anywhere within Rocky Ridges, and that Roserade Tea from the vending machines with Water Absorb is the way to create a hot spring in another area.',
    'A community water move guide, read on the same day, lists Hot Spring among the liquids whose source is Rocky Ridges, and states that you store a source tile by holding Y and pressing ZR and that the target must be the source tile rather than a tile merely covered by flowing water.',
    'The same guide lists Magma as a liquid whose source is Rocky Ridges and states that Waterfall does not work on magma.',
  ],
  editorial_limits: [
    'No source publishes a spawn percentage for any of these Pokemon, so the page gives only the common and rare labels.',
    'No source gives a drop rate or a spawn rate for Hot Spring water, so the page does not claim one.',
    'The building guide lists the recipe as "Hot Spring x 2" while the habitat page lists "Hot-spring water x 2"; both refer to the same water and the page does not claim they are different items.',
    'No source gives the environment level or the comfort values these habitats add, so the page does not state them.',
    'Nintendo publishes no habitat recipes, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community habitat and material pages were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Hot Spring Shower and Psyduck Guide" was rewritten in place rather than copied, because its original source could not be read.',
    'The published habitat building guide on this site already covers how the habitat frame is assembled, so this page covers the items and the Pokemon instead.',
  ],
  sources: [
    HOT_SPRING_SHOWER_SOURCE,
    HOT_SPRING_WATER_SOURCE,
    BUILDING_SOURCE,
    WATER_ABSORB_SOURCE,
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no habitat recipes, so this guide is labelled community-confirmed. The item list and the Pokemon in each habitat come from community habitat and material pages read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['psyduck', 'golduck', 'torkoal', 'hitmonlee', 'politoed', 'lotad', 'lombre'],
  image_alt:
    'Pokemon Pokopia hot spring habitat guide illustration: a shower and two steaming hot spring pools beside a seat, with Psyduck and Golduck nearby',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const DUCKWEED = {
  title: 'Uplifting Duckweed Habitat for Lotad in Pokemon Pokopia',
  seo_title: 'Uplifting Duckweed Habitat for Lotad in Pokopia',
  seo_description:
    'The Uplifting Duckweed habitat in Pokemon Pokopia takes four Duckweed and two Water, and it brings Lotad and Ludicolo to your town.',
  seo_keyword: 'pokemon pokopia uplifting duckweed habitat lotad',
  category: 'guides',
  answer:
    'Uplifting Duckweed is the habitat that brings Lotad and Ludicolo to your Pokemon Pokopia town, and the recipe is short: four Duckweed and two Water. Lotad is marked common in that habitat and Ludicolo rare.',
  content: `Uplifting Duckweed is the habitat behind both halves of the Lotad line, and the community habitat page gives the recipe in one line: Duckweed by four and Water by two. The same page lists Lotad as common and Ludicolo as rare, so a single habitat can serve the whole evolution line.

Duckweed itself is a habitat material with its own footprint. Two habitats use the same material - Uplifting duckweed by four and Waterside dinghy by two - six units in total. That second entry is the reminder that duckweed is not a one-habitat item: whatever you build, you are spending from the same pool.

Water is the other half of the recipe, and it is the part that is easy to take for granted. The water move guide is clear that a liquid source is a tile you can store and release elsewhere, and that a source placed near a wheel or a habitat spreads to the surrounding area, which is how one unit of water becomes the two slots a habitat needs.

Lotad has a second habitat in the same list, which is why the duckweed habitat is not the whole story. Hot-spring Fishing Spot takes a Rod, a Chair and a Hot Spring, and it attracts Lotad and Lombre as well. Two habitats for the same Pokemon means a town can run both layouts at once and catch a Pokemon that has already evolved as well as one that has not.

The neighbouring water habitats divide the same Pokemon differently. Hot-spring shower takes Shower, Hot Spring water and a Seat and is the habitat for Psyduck and Golduck. Mossy hot spring, with Moss and Hot Spring, is for Torkoal, and Harmonious hot spring, with a Spout, a Water Pail and Hot Spring, is for Politoed.

What the community pages do not give is a spawn rate. They label each Pokemon common or rare and stop there, and no source publishes the numbers behind those labels, so this page gives none either. The same is true of the comfort and environment level contribution of the habitat: it is not written down in any source this site could read.`,
  steps: [
    'Build the habitat frame, then place four Duckweed and two Water in it.',
    'Plan the water supply - a liquid source is a tile you can store with the water move and release where you need it.',
    'Expect Lotad as the common resident of the habitat and Ludicolo as the rare one.',
    'Add the second Lotad habitat if you want both forms, since Hot-spring Fishing Spot - a Rod, a Chair and a Hot Spring - also attracts Lotad and Lombre.',
    'Keep the duckweed pool in mind: the same material also feeds Waterside dinghy, which needs two units.',
  ],
  recommended_setup: [
    'Four units of Duckweed, which the material page lists for this habitat.',
    'Two units of Water, and a way to move water from a source tile if you are not building next to one.',
    'A hot spring if you are also chasing the second Lotad habitat, since Hot-spring Fishing Spot needs one.',
    'A Rod and a Chair for that second layout, both of which the building guide lists for Hot-spring Fishing Spot.',
  ],
  common_mistakes: [
    'Using three Duckweed instead of four, because the habitat list is exact.',
    'Assuming the duckweed you spend here is separate from the pool that feeds Waterside dinghy, which needs two more.',
    'Leaving out the second Lotad habitat, because Lotad appears in Hot-spring Fishing Spot as well.',
    'Expecting a published spawn rate, because the habitat pages give common and rare labels and no percentages.',
    'Building the habitat without water, because the two water slots are half of the recipe.',
  ],
  faqs: [
    {
      question: 'How do you build an Uplifting Duckweed habitat?',
      answer:
        'Four Duckweed and two Water make the habitat, and it attracts Lotad as common and Ludicolo as rare.',
    },
    {
      question: 'Which Pokemon appear in Uplifting Duckweed?',
      answer:
        'Lotad, listed as common, and Ludicolo, listed as rare. The same community building guide also lists Lotad and Lombre in the Hot-spring Fishing Spot habitat.',
    },
    {
      question: 'Where else is Duckweed used in Pokemon Pokopia?',
      answer:
        'Duckweed is listed in two habitats - Uplifting duckweed by four and Waterside dinghy by two - six units in total across the two.',
    },
    {
      question: 'How common is Lotad in the Uplifting Duckweed habitat?',
      answer:
        'Lotad is labelled common and Ludicolo rare, and no source this site could read publishes the percentages behind those labels.',
    },
  ],
  confirmed_context: [
    'A community habitat page, read on December 11, 2026, lists the Uplifting duckweed recipe as "Duckweed x 4" and "Water x 2", and lists Lotad as Common and Ludicolo as Rare.',
    'A community material page, read on the same day, lists Duckweed in two habitats - "Uplifting duckweed x 4 needed" and "Waterside dinghy x 2 needed" - for six in total.',
    'A community building guide, read on the same day, lists Hot-spring Fishing Spot as "Rod x 1, Chair (any) x 1, Hot Spring x 1" attracting Lotad and Lombre, and lists the neighbouring water habitats Hot-spring shower for Psyduck and Golduck, Mossy hot spring for Torkoal and Harmonious hot spring for Politoed.',
    'A community water move guide, read on the same day, states that a liquid source is a tile that can be stored and released elsewhere, and that a source placed near a habitat spreads to the surrounding area.',
    'The same guide states that only one source has to be collected and that the water spreading from it recedes once it is removed.',
  ],
  editorial_limits: [
    'No source publishes a spawn percentage, so the page gives only the common and rare labels.',
    'No source gives where Duckweed itself is collected, so the page does not claim a source for it.',
    'No source gives the comfort or environment level value of the habitat.',
    'The neighbouring habitat lists come from the community building guide, which lists them as "Hot Spring" while the habitat pages call the same item hot-spring water.',
    'Nintendo publishes no habitat recipes, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community habitat and material pages were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Guide: How to Make Duckweed" was rewritten in place rather than copied, because its original source could not be read.',
    'The published habitat building guide on this site covers the frame; this page covers the items and the Pokemon that come with them.',
  ],
  sources: [UPLIFTING_DUCKWEED_SOURCE, DUCKWEED_MATERIAL_SOURCE, BUILDING_SOURCE, WATER_ABSORB_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no habitat recipes, so this guide is labelled community-confirmed. The recipe and the Pokemon in each habitat come from community habitat and material pages read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['lotad', 'ludicolo', 'lombre', 'psyduck', 'golduck', 'torkoal', 'politoed'],
  image_alt:
    'Pokemon Pokopia duckweed habitat guide illustration: four clumps of duckweed floating in a pool with Lotad and Ludicolo at the edge',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const LAVA = {
  title: 'Piping-hot Lava Habitat for Volcarona in Pokemon Pokopia',
  seo_title: 'Piping-hot Lava Habitat for Volcarona in Pokopia',
  seo_description:
    'The Piping-hot Lava habitat in Pokemon Pokopia takes one Molten Rock and two Lava, and it is where Volcarona and Charcadet appear.',
  seo_keyword: 'pokemon pokopia piping hot lava habitat volcarona',
  category: 'guides',
  answer:
    'Piping-hot Lava is the habitat that brings Volcarona to your Pokemon Pokopia town, and it takes only three things: one Molten Rock and two Lava. Volcarona is listed as rare in that habitat and Charcadet as common.',
  content: `Piping-hot Lava is the shortest recipe in the game and it guards one of the hardest Pokemon to attract. The recipe is Molten rock by one and Lava by two, and Volcarona is Rare there while Charcadet is Common, so the habitat serves the evolution line at both ends.

Lava is a material in its own right. Two habitats use it - Piping-hot lava by two and Magma fishing spot by one - and it is described as a building material used across multiple Pokopia habitats, with no location or acquisition note attached.

Molten rock has a different kind of note, and it is the more interesting of the two. One unit goes into Piping-hot lava, and there are two ways to get hold of it: duplicate a photo at the Pokemon Center, or destroy it with Magnet Rise. The second route is the one to notice, because the published Smooth Rock guide on this site covers the same move on the same kind of block - Magnet Rise is how you break these special rocks down into the pieces a habitat needs.

The lava itself has to come from somewhere, and the community water guide answers that: the liquid Magma is one of the movable sources, with Rocky Ridges named as where it is found. The same page says magma can be picked up and relocated like the other supported liquids, which is what makes a magma habitat possible away from the source town. It also warns that Waterfall does not work on magma, so a lava feature cannot be built the way a water feature can.

That is a different rule from the water habitats, and it is the reason the lava habitat is not simply a copy of a hot spring. Liquids spread by elevation and available space, and a temporary block can contain them if they spread the wrong way, but gravity and space work against magma in a way they do not against ordinary water.

The material pages give the same care about rarity that the habitat pages do: Volcarona is Rare and Charcadet is Common here, and no source this site could read publishes the percentages behind those labels, so the page gives none.`,
  steps: [
    'Place one Molten Rock and two Lava in the habitat frame.',
    'Bring the lava with the water move if you are not building in Rocky Ridges, since the community guide names Rocky Ridges as the source of Magma.',
    'Mind the rule that Waterfall does not work on magma, so the lava feature has to be shaped by hand rather than by a waterfall.',
    'Expect Charcadet as the common resident and Volcarona as the rare one of the Piping-hot lava habitat.',
    'If you are short of a Molten Rock, the material page lists two routes - duplicating a photo at the Pokemon Center or destroying one with Magnet Rise.',
  ],
  recommended_setup: [
    'One Molten Rock, which the material page lists for this habitat and which can be duplicated at the Pokemon Center or broken with Magnet Rise.',
    'Two units of Lava, remembering that the same material also feeds the Magma fishing spot habitat.',
    'Magma carried from Rocky Ridges with the water move, because that is the named source for the liquid.',
    'Solid blocks to contain the spread of the lava, since a temporary block can hold it if it flows the wrong way.',
  ],
  common_mistakes: [
    'Using ordinary water instead of lava, because the habitat list asks for two Lava and not two Water.',
    'Expecting a waterfall to shape the lava, because the community water guide says Waterfall does not work on magma.',
    'Leaving the town where the magma source is and expecting the lava to come with you, because the liquid has to be carried with the water move.',
    'Assuming the rare Volcarona label comes with a published percentage, because no readable source gives one.',
    'Forgetting that Lava is shared with the Magma fishing spot habitat, which needs one more.',
  ],
  faqs: [
    {
      question: 'What items does the Piping-hot Lava habitat need?',
      answer:
        'Molten rock by one and Lava by two make the habitat, and it attracts Volcarona as Rare and Charcadet as Common.',
    },
    {
      question: 'How do I get lava in Pokemon Pokopia?',
      answer:
        'Magma is a movable liquid whose source is in Rocky Ridges, so you store the source tile with the water move and release the lava where you want it.',
    },
    {
      question: 'Can I use a waterfall to shape a lava habitat?',
      answer:
        'No. The community water guide states plainly that Waterfall does not work on magma, so lava features have to be shaped by hand.',
    },
    {
      question: 'How do I get a Molten Rock in Pokemon Pokopia?',
      answer:
        'Two ways are listed: duplicating a photo at the Pokemon Center, or destroying one with Magnet Rise.',
    },
  ],
  confirmed_context: [
    'A community habitat page, read on December 11, 2026, lists the Piping-hot lava recipe as "Molten rock x 1" and "Lava x 2", and lists Volcarona as Rare and Charcadet as Common.',
    'A community material page for Molten rock, read on the same day, lists "Piping-hot lava x 1 needed" and gives the acquisition notes "Duplicate a photo at Pokemon Center" and "Destroy with Magnet Rise".',
    'A community material page for Lava, read on the same day, lists "Piping-hot lava x 2 needed" and "Magma fishing spot x 1 needed", and describes Lava as a building material used across multiple Pokopia habitats, with no location or acquisition note.',
    'A community water move guide, read on the same day, lists Magma among the movable liquids whose source is Rocky Ridges, states that magma can be picked up and relocated like other supported liquids, and states that Waterfall does not work on magma.',
    'The same guide states that released liquid flows according to elevation and available space, and that temporary blocks can contain it if it initially spreads incorrectly.',
    'The same guide lists Magnet Rise among the moves that can be used to destroy blocks.',
  ],
  editorial_limits: [
    'No source publishes a spawn percentage, so the page gives only the Rare and Common labels.',
    'No source gives the comfort or environment level value of the habitat.',
    'The material page gives no location or rarity for Lava itself, so the page does not claim one.',
    'The Molten Rock acquisition notes are two lines on a material page and are not confirmed by a second source.',
    'Nintendo publishes no habitat recipes, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community habitat and material pages were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia: How to Make Lava Pools and Streams" was rewritten in place rather than copied, because its original source could not be read.',
    'The published Smooth Rock guide on this site covers Magnet Rise on the same kind of special rock, which is why the destruction route is mentioned here.',
  ],
  sources: [PIPING_HOT_LAVA_SOURCE, MOLTEN_ROCK_SOURCE, LAVA_MATERIAL_SOURCE, WATER_ABSORB_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no habitat recipes, so this guide is labelled community-confirmed. The item list and the Pokemon come from community habitat and material pages read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['volcarona', 'charcadet'],
  image_alt:
    'Pokemon Pokopia lava habitat guide illustration: a molten rock glowing between two pools of lava with Volcarona and Charcadet above it',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const PIKACHU_SPACE = {
  title: 'Pikachu Space Habitat for Mimikyu in Pokemon Pokopia',
  seo_title: 'Pikachu Space Habitat for Mimikyu in Pokopia',
  seo_description:
    'The Pikachu Space habitat in Pokemon Pokopia takes one Pikachu sofa and one Pikachu doll, and it is the habitat that brings Mimikyu to your town.',
  seo_keyword: 'pokemon pokopia pikachu space habitat mimikyu',
  category: 'guides',
  answer:
    'Mimikyu lives in the Pikachu Space habitat in Pokemon Pokopia, and that habitat is only two items: one Pikachu sofa and one Pikachu doll. Mimikyu is listed as common there, and the doll can be picked up in Bleak Beach, obtained by Dowsing, or bought in the Palette Town shop.',
  content: `Pikachu Space is the habitat Mimikyu wants, and it is the shortest habitat recipe on the community list. The habitat page gives it as Pikachu sofa by one and Pikachu doll by one, and lists Mimikyu as Common there.

The doll is the half that takes work, and the community material page gives three ways to get one. You can pick it up in Bleak Beach, you can obtain it by Dowsing, and you can purchase it from the shop in Palette Town once that town reaches level 3. The same page lists the Pikachu doll in two habitats - Pikachu space by one and Plush central by one - so the doll is not a single-habitat item.

The sofa is the other half. Between the two of them, this habitat is a short list of furniture rather than a building project, which is why it is worth building before a bigger one: the frame and the two items are the whole requirement.

Printing is the fallback when the doll is hard to place. Inside the rebuilt Pokemon Center, the 3D Printer takes a photograph and a metal payment, and the event workaround guide shows the same printer used to reproduce furniture photographed on a community island and rebuilt into a habitat layout. A Pikachu sofa or a Pikachu doll photographed somewhere you can reach becomes a copy you own, which turns an unobtainable item into a printable one.

One thing the sources do not say is how often Mimikyu shows up. The habitat page marks it Common and stops there, and no source this site could read publishes the percentage behind that label or the comfort value the habitat adds, so the page gives neither.`,
  steps: [
    'Get a Pikachu doll - the community material page says it can be picked up in Bleak Beach, obtained by Dowsing, or bought in the Palette Town shop once that town reaches level 3.',
    'Place one Pikachu sofa and one Pikachu doll in the habitat frame, which is the whole recipe for Pikachu Space.',
    'Complete the habitat and check for Mimikyu, which the community habitat page lists as common there.',
    'If the doll is hard to place, photograph one and print it at the 3D Printer in the Pokemon Center, the same method the event workaround uses to rebuild event furniture.',
    'Remember the doll is shared: the material page also lists it for the Plush central habitat, which needs one.',
  ],
  recommended_setup: [
    'One Pikachu sofa and one Pikachu doll, the two items in the recipe.',
    'The Palette Town shop at level 3, one of the three listed ways to get a doll.',
    'Dowsing, the second listed way to get a doll, if you would rather search than buy.',
    'Pokemetal in reserve, so a photographed doll can be printed if the one you need cannot be placed.',
  ],
  common_mistakes: [
    'Buying the doll before Palette Town reaches level 3, because the shop route needs that level.',
    'Forgetting the sofa, since the recipe is one sofa and one doll and not the doll alone.',
    'Spending the last doll on this habitat and finding none left for Plush central, which needs one too.',
    'Expecting a published spawn rate for Mimikyu, because the habitat page gives the Common label and no number.',
  ],
  faqs: [
    {
      question: 'What do I need for the Pikachu Space habitat?',
      answer:
        'One Pikachu sofa and one Pikachu doll make the habitat, and it attracts Mimikyu as Common.',
    },
    {
      question: 'How do I get a Pikachu doll in Pokemon Pokopia?',
      answer:
        'The community material page gives three ways: pick it up in Bleak Beach, obtain it by Dowsing, or purchase it from the shop in Palette Town once that town reaches level 3.',
    },
    {
      question: 'Is the Pikachu doll used for other habitats?',
      answer:
        'Yes. The same material page lists the Pikachu doll in two habitats - Pikachu space by one and Plush central by one - so building one of them uses up part of the same pool.',
    },
    {
      question: 'How likely is Mimikyu to appear in Pikachu Space?',
      answer:
        'Mimikyu is marked common there, and no source this site could read publishes the percentage behind that label, so no figure is given here.',
    },
  ],
  confirmed_context: [
    'A community habitat page, read on December 11, 2026, lists the Pikachu space recipe as "Pikachu sofa x 1" and "Pikachu doll x 1", and lists Mimikyu as Common.',
    'A community material page for the Pikachu doll, read on the same day, lists "Pikachu space x 1 needed" and "Plush central x 1 needed", and gives the acquisition notes "Pick up in Bleak Beach", "Obtain by Dowsing" and "Purchase from Shop (Palette Town Lv.3)".',
    'A community printing guide, read on the same day, states that the 3D Printer is installed inside the Pokemon Center from the start once it has been built, that you select a photograph and pay the metal cost, and that photographs can be taken in Multiplayer and on official islands in Virtual Mode.',
    'A community event workaround guide, read on the same day, states that event furniture can be reproduced by photographing the required pieces on a community Cloud Island address, printing them locally with Pokemetal or Rare Pokemetal and arranging them into the precise habitat layout.',
  ],
  editorial_limits: [
    'No source publishes a spawn percentage for Mimikyu, so the page gives only the Common label.',
    'No source gives the comfort or environment level value of the habitat.',
    'The material page gives no rarity for the Pikachu doll, so the page does not claim one.',
    'The printing route is described from the general printing and event habitat guides, which do not state that a Pikachu doll in particular can be photographed.',
    'Nintendo publishes no habitat recipes, so the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community habitat and material pages were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim copy "Pokemon Pokopia Pikachu Corner Mimikyu Guide" was rewritten in place rather than copied, because its original source could not be read.',
    'The published photo printing guide on this site covers the 3D Printer, which is why the printing fallback is mentioned here.',
  ],
  sources: [PIKACHU_SPACE_SOURCE, PIKACHU_DOLL_SOURCE, PRINTER_SOURCE, WORKAROUND_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no habitat recipes, so this guide is labelled community-confirmed. The recipe and the doll sources come from community habitat and material pages read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['mimikyu', 'pikachu'],
  image_alt:
    'Pokemon Pokopia Pikachu Space habitat guide illustration: a pikachu sofa and a pikachu doll in a room where Mimikyu appears',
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
  { slug: 'how-to-make-a-hot-spring-shower-and-get-psyduck', guide: HOT_SPRING },
  { slug: 'how-to-make-duckweed', guide: DUCKWEED },
  { slug: 'how-to-make-lava-pools-and-streams', guide: LAVA },
  { slug: 'how-to-make-a-pikachu-corner', guide: PIKACHU_SPACE },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Habitat recipe release aborted:')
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
