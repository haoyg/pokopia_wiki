/**
 * Release script: three more species guides (Finneon, Froakie, Rowlet), the
 * Phione Dream Island page, and two build pages (sprinkler farming, base layouts).
 *
 * Written after the humanization pass described in
 * .claude/skills/guide-audit/references/humanization.md. Each page answers its
 * title question in the first sentence, names the exact materials or the exact
 * layout rule, and stops on a specific next action rather than a summary.
 *
 * Species facts come from src/data/pokedex-details.json and
 * src/data/habitat-details.json. The Phione, sprinkler and base-layout pages
 * come from community guides on pokopiawiki.com and are labelled as such.
 *
 * Idempotent: re-running upserts by slug.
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

const reviewedAt = '2026-12-17'

function serebiiRecord(slug, name) {
  return {
    label: `Serebii: Pokémon Pokopia Pokédex entry for ${name}`,
    url: `https://www.serebii.net/pokemonpokopia/pokedex/${slug}.shtml`,
    type: 'community',
  }
}

const sourceHabitatDex = {
  label: 'Serebii: Pokémon Pokopia Habitat Dex',
  url: 'https://www.serebii.net/pokemonpokopia/habitats.shtml',
  type: 'community',
}

const sourceDlcAll = {
  label: 'Pokopia Wiki: Bubbly Basin Guide - All Pokémon in the DLC',
  url: 'https://pokopiawiki.com/guides/all-pokemon-in-bubbly-basin-dlc',
  type: 'community',
}

const sourceDlcRoster = {
  label: 'Pokopia Wiki: Bubbly Basin Guide - All New Pokémon and Specialties',
  url: 'https://pokopiawiki.com/guides/all-new-pokemon-and-specialties',
  type: 'community',
}

const sourceNintendoTips = {
  label: 'Nintendo: Get the most out of Pokemon Pokopia with these helpful tips',
  url: 'https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/',
  type: 'official',
}

const sourcePhioneGuide = {
  label: 'Pokopia Wiki: How to Get Phione',
  url: 'https://pokopiawiki.com/guides/how-to-get-phione',
  type: 'community',
}

const sourceBerryGuide = {
  label: 'Pokopia Wiki: Advanced Berry Tree and Sprinkler Crop Automation Layouts',
  url: 'https://pokopiawiki.com/guides/berry-tree-sprinkler-crop-automation-layouts',
  type: 'community',
}

const sourcePrinterGuide = {
  label: 'Pokopia Wiki: 3D Printer Guide',
  url: 'https://pokopiawiki.com/guides/3d-printer-guide',
  type: 'community',
}

const sourceBuildsGuide = {
  label: 'Pokopia Wiki: Best Builds Guide - Early, Mid and Late Game Base Layouts',
  url: 'https://pokopiawiki.com/guides/best-builds-guide',
  type: 'community',
}

function makeGuide(spec) {
  return {
    id: spec.id,
    title: spec.title,
    slug: spec.slug,
    category: 'guides',
    seo_keyword: spec.seo_keyword,
    content: spec.content,
    related_pokemon: '',
    related_items: '',
    related_habitats: '',
    image_url: '',
    image_alt: spec.image_alt,
    answer: spec.answer,
    steps: spec.steps,
    recommended_setup: spec.recommended_setup,
    common_mistakes: spec.common_mistakes,
    faqs: spec.faqs,
    published_at: reviewedAt,
    updated_at: reviewedAt,
    image_source: 'Pokopia Portal original editorial illustration',
    image_source_url: '',
    data_status: 'Community source guide',
    data_status_note: spec.data_status_note,
    image_license_note: 'Original editorial illustration created for Pokopia Portal',
    image_original_media: '',
    index_status: 'indexable',
    image_rights_status: 'site_original',
    image_usage_basis: 'site-owned original work',
    image_rights_reviewed_at: reviewedAt,
    sources: spec.sources,
    seo_title: spec.seo_title,
    seo_description: spec.seo_description,
    confirmed_context: spec.confirmed_context,
    editorial_limits: spec.editorial_limits,
    source_notes: spec.source_notes,
    verification_status: 'community-confirmed',
    game_version: spec.game_version,
    related_pokedex: spec.related_pokedex,
    related_habitat_slugs: spec.related_habitat_slugs,
    verified_at: reviewedAt,
  }
}

const guides = []

// ------------------------------------------------------------------- Finneon

guides.push(
  makeGuide({
    id: 'guid342',
    title: 'How to Befriend Finneon in Pokemon Pokopia',
    slug: 'how-to-befriend-finneon-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend finneon',
    seo_title: 'How to Befriend Finneon in Pokemon Pokopia',
    seo_description:
      'Finneon visits a Swaying flower bed and a Marine mossy rest spot in Bubble Basin. Here is what each habitat costs and what Finneon wants.',
    image_alt:
      'Finneon guide illustration: a small neon fish Pokémon beside a bright pink mossy patch under blue water',
    answer:
      'Finneon in Pokemon Pokopia visits a Swaying flower bed and a Marine mossy rest spot, and the rest spot costs just one Sea moss to build.',
    content:
      "Finneon is one of the few Bubble Basin species with two habitats, and the cheaper of the two is a single Sea moss.\n\nThe Marine mossy rest spot is that one. Its requirement is one Sea moss, and it hosts Finneon, Veluza and Lumineon, the evolved form. The habitat description explains the appeal, fluffy pink moss that aquatic Pokémon evidently cannot resist.\n\nThe other habitat is the Swaying flower bed, which wants four Seabed flowers and also holds Stunfisk, Popplio and Staryu. Finneon is listed as Rare in both, at every hour of the day and in sun, cloud and rain.\n\nThe record itself is thinner than the habitat data. Finneon carries the Hype specialty, Bright as its ideal habitat, and a gift list of Lots of water, Colorful stuff, Shiny stuff, Glass stuff and Fabric. Colorful and Shiny are the same objects read two ways, so one bright ornament covers them together. Fabric is the awkward entry, since nothing in the basin obviously produces cloth.\n\nLumineon adds Group activities to that list and switches the ideal habitat to Dark, so the evolved form wants a shadier rest spot than Finneon does. The Swaying flower bed and seaweed habitat, which asks for a Chimney rocks, four Seabed flowers and two Lush seaweed, lists Lumineon alongside Cloyster.\n\nThe record classifies Finneon as a Wing Fish Pokémon, which suits a species that turns up in both a swaying flower bed and a patch of pink moss.\n\nVeluza shares the mossy rest spot and is listed as Common there while Finneon is Rare, so the one-moss build is where you will see the habitat busy before Finneon itself turns up.",
    steps: [
      'Craft one Sea moss for the Marine mossy rest spot, which also hosts Veluza and Lumineon.',
      'Keep the moss patch bright and open, because the record lists Bright as Finneon’s ideal habitat.',
      'Hold back colourful and shiny objects, since those two gift tags are covered by the same ornament.',
      'Look for a fabric item as well, because Fabric is on the recorded gift list and nothing else covers it.',
      'Build the Swaying flower bed from four Seabed flowers as a second route, sharing that patch with Stunfisk, Popplio and Staryu.',
      'Keep the rest spot shaded if Lumineon is the target, since its record lists Dark as the ideal habitat.',
    ],
    recommended_setup: [
      'One Marine mossy rest spot, built from a single Sea moss.',
      'A Swaying flower bed of four Seabed flowers as a second Finneon route, sharing the patch with three other species.',
      'Colourful and shiny ornaments kept in one chest for gifting.',
      'A fabric item, which the gift list asks for and which the basin does not obviously supply.',
    ],
    common_mistakes: [
      'Spending four Seabed flowers before checking the one-moss rest spot.',
      'Treating Colorful stuff and Shiny stuff as two separate gift requirements when one bright object covers both.',
      'Building a wide-open bright patch for Lumineon, whose record asks for a Dark ideal habitat.',
      'Ignoring Veluza, which is Common in the same rest spot and is the easier catch of the two.',
    ],
    faqs: [
      {
        question: 'How do I befriend Finneon in Pokemon Pokopia?',
        answer: 'Build the Marine mossy rest spot from one Sea moss, or the Swaying flower bed from four Seabed flowers. Finneon is listed as Rare in both, at every hour and in all three weather types.',
      },
      {
        question: 'Which Finneon habitat is cheapest?',
        answer: 'The Marine mossy rest spot. It needs a single Sea moss and also hosts Veluza and Lumineon, so one build covers the family.',
      },
      {
        question: 'What does Finneon want as gifts?',
        answer: 'Lots of water, Colorful stuff, Shiny stuff, Glass stuff and Fabric. A colourful, shiny, glass ornament covers three of the five tags at once.',
      },
      {
        question: 'Where does Lumineon appear?',
        answer: 'In the Marine mossy rest spot and in the Swaying flower bed and seaweed habitat, the latter built from a Chimney rocks, four Seabed flowers and two Lush seaweed.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Finneon and Lumineon.',
    sources: [
      serebiiRecord('finneon', 'Finneon'),
      serebiiRecord('lumineon', 'Lumineon'),
      serebiiRecord('veluza', 'Veluza'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['finneon', 'lumineon', 'veluza', 'popplio', 'staryu', 'stunfisk'],
    related_habitat_slugs: [
      'marine-mossy-rest-spot',
      'swaying-flower-bed',
      'swaying-flower-bed-and-seaweed',
    ],
    confirmed_context: [
      'The Habitat Dex record for the Marine mossy rest spot lists one Sea moss as its requirement, and lists Finneon, Veluza and Lumineon as its visitors, with Finneon at all four times of day and in sun, cloud and rain.',
      'The Habitat Dex record for the Swaying flower bed lists four Seabed flowers as its requirement, and lists Finneon as Rare there alongside Stunfisk, Popplio and Staryu.',
      'The Habitat Dex record for the Swaying flower bed and seaweed lists a Chimney rocks, four Seabed flowers and two Lush seaweed as its requirements, and lists Lumineon alongside Cloyster.',
      'The community Pokédex record for Finneon lists the specialty as Hype, the ideal habitat as Bright, the rarity as Rare, and the favourites as Lots of water, Colorful stuff, Shiny stuff, Glass stuff and Fabric.',
      'The community Pokédex record for Lumineon lists the ideal habitat as Dark and adds Group activities to the Finneon gift list.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex gives no visit probability, so no chance of finding Finneon is claimed.',
      'The Habitat Dex lists no time or weather entry for the two Lumineon habitats, and the page does not imply one.',
      'The claim that nothing in the basin obviously produces fabric is an observation about the recorded materials, not a drop-rate claim.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Finneon and Lumineon were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Froakie

guides.push(
  makeGuide({
    id: 'guid343',
    title: 'How to Befriend Froakie in Pokemon Pokopia',
    slug: 'how-to-befriend-froakie-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend froakie',
    seo_title: 'How to Befriend Froakie in Pokemon Pokopia',
    seo_description:
      'Froakie lives in the Hydrated pink tall grass, a four-Pink-tall-grass habitat, and the community record does not place it in Bubble Basin.',
    image_alt:
      'Froakie guide illustration: a small blue frog Pokémon standing in wet pink tall grass beside blue water',
    answer:
      'Froakie in Pokemon Pokopia comes to the Hydrated pink tall grass habitat, which wants four Pink tall grass, and it is not found in Bubble Basin at all.',
    content:
      "Froakie is one of the starters that the community record does not place in the new region. Its locations are listed as the Withered Wastelands, Bleak Beach, Rocky Ridges, Sparkling Skylands, Palette Town and Cloud Island. Bubbly Basin is not among them, and no source puts Froakie in the expansion.\n\nThat leaves one habitat, and it holds the whole line. The Hydrated pink tall grass asks for four Pink tall grass, sits in the main group rather than the basin group, and hosts Froakie, Frogadier and Greninja. One patch covers the first stage and the last.\n\nThe record lists the specialty as Water, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of water, Ocean vibes, Cleanliness, Watching stuff and Containers. Two of those describe the habitat rather than the gift. Water and ocean vibes, in other words, and the habitat description already does part of that work, since the pink of the tall grass is set against the blue of the water.\n\nContainers is the entry that takes planning. A chest, a jar, anything with a lid, sitting in the wet grass. Watching stuff wants something in view, so a seat that looks out over the water does more work than one turned toward a wall.\n\nThe record classifies Froakie as a Bubble Frog Pokémon, which matches a habitat made of wet pink grass set against blue water.\n\nWet, open and with a container in it. That is the whole brief, and four pieces of Pink tall grass is a cheap way to satisfy it.",
    steps: [
      'Craft four Pink tall grass for the Hydrated pink tall grass habitat, which hosts Froakie, Frogadier and Greninja.',
      'Keep the patch wet, because the record lists Humid as Froakie’s ideal habitat.',
      'Place a container in the grass, since Containers is on the recorded gift list and needs a real object.',
      'Add a seat with a view of the water, to cover the Watching stuff tag.',
      'Build the habitat in one of the six listed regions rather than in the basin, since the record does not place Froakie there.',
      'Leave the patch unblocked, because ocean vibes and lots of water both depend on the water being visible.',
    ],
    recommended_setup: [
      'One Hydrated pink tall grass patch built from four Pink tall grass.',
      'A chest or jar placed in the grass for the Containers tag.',
      'A seat facing the water rather than the wall, for the Watching stuff tag.',
      'A Grow or Water specialist kept nearby, since Froakie’s specialty is listed as Water.',
    ],
    common_mistakes: [
      'Spending basin materials on a Froakie habitat, when the community record does not list the basin as a Froakie location.',
      'Building a second patch for Frogadier or Greninja, when the same four pieces of Pink tall grass host all three.',
      'Placing the container outside the grass, where it does nothing for the recorded gift tag.',
      'Leaving the grass dry, which misses both the Humid ideal habitat and the water-related gift tags.',
    ],
    faqs: [
      {
        question: 'How do I befriend Froakie in Pokemon Pokopia?',
        answer: 'Build the Hydrated pink tall grass habitat from four Pink tall grass, keep it wet, and put a container in it. The same patch also hosts Frogadier and Greninja.',
      },
      {
        question: 'Can you find Froakie in Bubble Basin?',
        answer: 'The community record lists Froakie in the Withered Wastelands, Bleak Beach, Rocky Ridges, Sparkling Skylands, Palette Town and Cloud Island, and does not list the basin.',
      },
      {
        question: 'What does Froakie want as gifts?',
        answer: 'Lots of water, Ocean vibes, Cleanliness, Watching stuff and Containers. The water and ocean reads belong to the habitat; a lidded container and a seat with a view cover the rest.',
      },
      {
        question: 'Is the Froakie habitat expensive?',
        answer: 'Four Pink tall grass is the whole requirement, and one patch holds Froakie, Frogadier and Greninja together.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, region and gift data come from the reviewed community Pokédex and Habitat Dex records for Froakie.',
    sources: [
      serebiiRecord('froakie', 'Froakie'),
      serebiiRecord('frogadier', 'Frogadier'),
      serebiiRecord('greninja', 'Greninja'),
      sourceHabitatDex,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia community records read December 17, 2026, before and after the Bubble Basin DLC',
    related_pokedex: ['froakie', 'frogadier', 'greninja', 'totodile', 'rowlet'],
    related_habitat_slugs: ['hydrated-pink-tall-grass'],
    confirmed_context: [
      'The Habitat Dex record for the Hydrated pink tall grass lists four Pink tall grass as its requirement, and lists Froakie, Frogadier and Greninja as its visitors.',
      'The Habitat Dex places that habitat in the main group rather than the basin group.',
      'The community Pokédex record for Froakie lists the specialty as Water, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of water, Ocean vibes, Cleanliness, Watching stuff and Containers.',
      'The community Pokédex record for Froakie lists its locations as the Withered Wastelands, Bleak Beach, Rocky Ridges, Sparkling Skylands, Palette Town and Cloud Island, and does not list Bubbly Basin.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex gives no visit probability, so no chance of finding Froakie is claimed.',
      'No source describes a starter-choice mechanic, so the page does not claim the player picks a starter at the start.',
      'The Habitat Dex lists no time-of-day or weather entry for Froakie, so the page does not describe a visit window.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Froakie were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Rowlet

guides.push(
  makeGuide({
    id: 'guid344',
    title: 'How to Befriend Rowlet in Pokemon Pokopia',
    slug: 'how-to-befriend-rowlet-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend rowlet',
    seo_title: 'How to Befriend Rowlet in Pokemon Pokopia',
    seo_description:
      'Rowlet comes to the Fresh Veggie Field, a habitat that needs no materials, and the community record limits it to Palette Town and Cloud Island.',
    image_alt:
      'Rowlet guide illustration: a small round owlet Pokémon standing in a field of wild vegetables',
    answer:
      'Rowlet in Pokemon Pokopia comes to the Fresh Veggie Field, a habitat with no material cost at all, and it only appears in Palette Town and Cloud Island.',
    content:
      "Rowlet has the cheapest habitat in the game and the narrowest range, and those two facts belong together.\n\nThe Fresh Veggie Field requires nothing. No materials, no crafting, no hauling. Its description says vegetables growing in a wild field, and that the field seems likely to attract Pokémon who enjoy farming. It hosts Drilbur, Rowlet and Excadrill, all three listed as Common with no time-of-day entry.\n\nThe narrowness is what you plan around. The community record lists Rowlet's locations as Palette Town and Cloud Island and nowhere else, and it also marks Rowlet as one that does not go underwater. So the field is worth building in one of those two places and not somewhere else.\n\nThe record lists the specialty as Grow, the ideal habitat as Dark, and the favourites as Lots of nature, Wooden stuff, Nice breezes, Containers and Spinning stuff. Grow is the one worth holding onto after the Pokédex entry is filled, since it is the specialty that speeds up crop growth. Dark as the ideal sits oddly against a vegetable field, but a plot hemmed in by tall crops and tree shade is closer to it than a flat open one.\n\nFor the gifts, a wooden planter and a basket cover Wooden stuff and Containers in one object, and a windmill or a pinwheel covers Spinning stuff and Nice breezes together. Lots of nature is the field doing its own work.\n\nBuild it in Palette Town or Cloud Island, shadow one end of the plot, and put a spinning ornament where the breeze comes through.",
    steps: [
      'Place the Fresh Veggie Field in Palette Town or Cloud Island, because the record lists no other location for Rowlet.',
      'Reserve it for nothing else, since it requires no materials and can be built immediately.',
      'Shadow one end of the plot with tall crops or trees, because the record lists Dark as Rowlet’s ideal habitat.',
      'Keep a wooden planter and a basket in storage for the Wooden stuff and Containers tags.',
      'Place a windmill or a pinwheel in the breeze for the Spinning stuff and Nice breezes tags.',
      'Hold a Grow specialist in town, since Grow is the specialty that speeds up crop growth.',
    ],
    recommended_setup: [
      'A Fresh Veggie Field, which needs no materials and hosts Drilbur, Rowlet and Excadrill.',
      'A shaded edge on the plot, to get closer to the recorded Dark ideal habitat.',
      'Wooden planters, a basket and a spinning ornament kept for gifting.',
      'A Grow specialty Pokémon, so the field works harder once the entry is filled.',
    ],
    common_mistakes: [
      'Building the field in a region the record does not list for Rowlet, and waiting for a visit that the data does not support.',
      'Treating the no-cost field as a reason to ignore the Dark ideal habitat, since an open plot is the opposite of it.',
      'Splitting Wooden stuff, Containers, Spinning stuff and Nice breezes across four gift types when two objects cover all four.',
      'Leaving the Grow specialty behind, since that is the part of the entry that keeps paying out.',
    ],
    faqs: [
      {
        question: 'How do I befriend Rowlet in Pokemon Pokopia?',
        answer: 'Place a Fresh Veggie Field, which needs no materials at all. The record limits Rowlet to Palette Town and Cloud Island, and the field also hosts Drilbur and Excadrill.',
      },
      {
        question: 'What specialty does Rowlet have?',
        answer: 'Grow, with Dark as its ideal habitat. The record lists it as Common, with the favourites Lots of nature, Wooden stuff, Nice breezes, Containers and Spinning stuff.',
      },
      {
        question: 'Can Rowlet be found underwater?',
        answer: 'No. The community record marks Rowlet as one that does not go underwater, and lists its locations as Palette Town and Cloud Island only.',
      },
      {
        question: 'Is the Fresh Veggie Field free to build?',
        answer: 'It lists no requirements, so there is nothing to craft. It is the cheapest habitat in the dataset, and it hosts three species at once.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, location, specialty and gift data come from the reviewed community Pokédex and Habitat Dex records for Rowlet.',
    sources: [
      serebiiRecord('rowlet', 'Rowlet'),
      serebiiRecord('drilbur', 'Drilbur'),
      serebiiRecord('excadrill', 'Excadrill'),
      sourceHabitatDex,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia community records read December 17, 2026, before and after the Bubble Basin DLC',
    related_pokedex: ['rowlet', 'dartrix', 'drilbur', 'excadrill', 'torkoal'],
    related_habitat_slugs: ['fresh-veggie-field'],
    confirmed_context: [
      'The Habitat Dex record for the Fresh Veggie Field lists no requirements, and lists Drilbur, Rowlet and Excadrill as its visitors with the rarity Common and no time entry.',
      'The Habitat Dex description for that habitat states that vegetables grow in a wild field and that the field seems likely to attract Pokémon who enjoy farming.',
      'The community Pokédex record for Rowlet lists the specialty as Grow, the ideal habitat as Dark, the rarity as Common, and the favourites as Lots of nature, Wooden stuff, Nice breezes, Containers and Spinning stuff.',
      'The community Pokédex record for Rowlet lists its locations as Palette Town and Cloud Island, and records that it does not go underwater.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex gives no visit probability, so no chance of finding Rowlet is claimed.',
      'The reading that a shaded edge suits a Dark ideal habitat is the guide’s inference from the tag, and the page presents it as a reading.',
      'No source describes a starter-choice mechanic, so the page does not claim the player picks a starter at the start.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Rowlet were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Phione

guides.push(
  makeGuide({
    id: 'guid345',
    title: 'How to Befriend Phione in Pokemon Pokopia',
    slug: 'how-to-befriend-phione-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend phione',
    seo_title: 'How to Befriend Phione in Pokemon Pokopia',
    seo_description:
      'Phione has no habitat. You find it on the Bubbly Basin Dream Island with a Starmie Doll, and you get one visit a day.',
    image_alt:
      'Phione guide illustration: a pale sea drifter Pokémon inside a brick room with dark pink accents on a dream island',
    answer:
      'Phione in Pokemon Pokopia never visits a habitat. You find it on the Bubbly Basin Dream Island, reached with a Starmie Doll, one visit a day.',
    content:
      "Phione is the only species in Bubble Basin that habitat building cannot reach, and the reason is simple. It does not live in a habitat. The community Pokédex lists no habitat for Phione at all.\n\nThe route runs through the Dream Island. You need the Starmie Doll first, which is a side quest of its own. Once you have it, place the doll on your island and interact with it. Drifloon appears and carries you to the Dream Island tied to the doll. One visit a day, and Phione is not guaranteed to be there when you land.\n\nThe community guide gives one check that saves the whole trip. Open your Pokédex the moment you arrive. If the list of entities on the island shows only you and Drifloon, Phione did not spawn and you should leave. If there is a question mark icon in that list, it is on the island and worth looking for.\n\nWhere to look when it is there. Phione does not roam. It sits inside a walled room built from dark grey and tan brick with solid dark pink blocks as accents, and that combination looks unlike anything else on the island. The room usually turns up deep inside the underwater caves, and sometimes rocks block the entrance and need Rock Smash. The room moves between visits, so there is no coordinate worth writing down, only the colour scheme to recognise.\n\nWhen you reach the room, the scene plays out on its own. Phione asks whether you can help it find a new place to live, and agreeing brings it along to your island. No battle, no menu.\n\nAfter that, the record gives Phione the Trade specialty and a gift list of Lots of water, Cute stuff, Ocean vibes, Soft stuff and Round stuff, so a round, soft, sea-side toy is what it wants. Get the Starmie Doll first; the Dream Island route does not open without it.",
    steps: [
      'Track down the Starmie Doll, since nothing on the Dream Island route works without it.',
      'Place the doll on your island and interact with it, which summons Drifloon and takes you to the Dream Island.',
      'Open the Pokédex on arrival and check for the question mark icon, which tells you Phione spawned.',
      'Leave at once if the list shows only you and Drifloon, because you get one visit a day.',
      'Search the underwater caves for a walled room in dark grey and tan brick with dark pink accent blocks.',
      'Use Rock Smash if rocks block the entrance, then talk to Phione and agree to give it a new home.',
    ],
    recommended_setup: [
      'The Starmie Doll, which is the only entry point to the Bubbly Basin Dream Island.',
      'A round, soft, sea-side item ready to gift, matching the recorded Phione gift tags.',
      'A Pokémon with Rock Smash, or room to bring it along, in case rocks block the room.',
      'A clear end-of-day slot, since the Dream Island can be visited only once a day.',
    ],
    common_mistakes: [
      'Wandering the whole island before opening the Pokédex, which is the check that tells you whether to bother.',
      'Spending the daily visit on a spawn that was never there.',
      'Looking for a fixed room location across visits, when the position changes each time.',
      'Assuming Phione appears in a habitat build, which the community Pokédex does not record.',
    ],
    faqs: [
      {
        question: 'How do I befriend Phione in Pokemon Pokopia?',
        answer: 'Use the Starmie Doll to reach the Bubbly Basin Dream Island, check the Pokédex on arrival for a question mark icon, and find the brick room where Phione waits.',
      },
      {
        question: 'Does Phione live in a habitat?',
        answer: 'No. The community Pokédex lists no habitat for Phione, which is why the Dream Island route is the only way to reach it.',
      },
      {
        question: 'How often can you visit the Dream Island?',
        answer: 'Once a day. Phione is also not guaranteed to spawn, so the Pokédex check on arrival decides whether the trip was worth making.',
      },
      {
        question: 'What does Phione want as gifts?',
        answer: 'Lots of water, Cute stuff, Ocean vibes, Soft stuff and Round stuff, so a round, soft, sea-side toy covers most of the list.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record and no Phione habitat, so this page is labelled community-confirmed. The record fields come from the reviewed community Pokédex entry and the Dream Island procedure comes from a community guide.',
    sources: [
      serebiiRecord('phione', 'Phione'),
      sourcePhioneGuide,
      sourceDlcAll,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['phione', 'starmie', 'drifloon'],
    related_habitat_slugs: ['swaying-flower-bed'],
    confirmed_context: [
      'The community Pokédex record for Phione lists no habitats, and the reviewed Pokédex entry for Phione states on its face that no habitat is listed for it.',
      'The community Pokédex record for Phione lists the specialty as Trade, the ideal habitat as Warm, and the favourites as Lots of water, Cute stuff, Ocean vibes, Soft stuff and Round stuff.',
      'The community Phione guide states that Phione only appears on the Bubbly Basin Dream Island, that the Starmie Doll is the only way to reach it, and that placing and interacting with the doll summons Drifloon.',
      'The same guide states that the Dream Island can be visited once per day and that Phione is not guaranteed to appear on a given visit.',
      'The same guide states that the Pokédex entity list shows only the player and Drifloon when Phione has not spawned, and a question mark icon when it has.',
      'The same guide describes the room as dark grey and tan brick with solid dark pink accent blocks, usually deep inside underwater caves, sometimes blocked by rocks that require Rock Smash, and changing position between visits.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The community guide does not give a spawn percentage for Phione, so the page says only that the visit is not guaranteed.',
      'The guide describes the room position as changing between visits, and the page does not claim a fixed location.',
      'The page does not describe a starter-choice mechanic, since no source documents one.',
    ],
    source_notes: [
      'The Pokédex record for Phione was read on December 17, 2026, and the Dream Island procedure comes from a community guide dated August 8, 2026. Both are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// --------------------------------------------------- Sprinkler and berry trees

guides.push(
  makeGuide({
    id: 'guid346',
    title: 'Sprinkler Farming in Pokemon Pokopia',
    slug: 'sprinkler-and-berry-tree-farming-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia sprinkler and berry tree farming',
    seo_title: 'Sprinkler Farming in Pokemon Pokopia',
    seo_description:
      'Sprinklers pull water from five blocks away and print berry trees cost one Poke Metal. Here is the layout order that keeps the corners wet.',
    image_alt:
      'Sprinkler farming guide illustration: a sprinkler mounted on a plank over a water hole, watering rows of berry trees',
    answer:
      'Sprinklers draw water from up to five blocks away and water a diamond of soil, and printed berry trees fruit fast for one Poke Metal each.',
    content:
      "Sprinkler farming in Pokemon Pokopia is mostly layout work. Sprinklers turn the watering can into scenery, and printed berry trees turn the farm into a shelf. Both unlock early, and both are about layout rather than skill.\n\nSprinklers appear around Bleak Beach and Rocky Ruins. Photograph one, then print copies at the 3D Printer in the Pokémon Center using Pokémetal.\n\nThe placement rule is specific. Dig a water hole, put a plank or a bridge over it, and mount the sprinkler on top. From there it pulls water from as far as five blocks away and sprays a diamond pattern over the tilled soil below. Flatten the ground, centre the setup, and till in that pattern.\n\nCorners are where this goes wrong. Get the spacing wrong and the edges of the diamond stay dry, so prototype one sprinkler on a small plot first. Once it runs, grid more of them out with the edges overlapping rather than butting up side by side.\n\nBerry trees go into the watered ground. Photograph a mature tree, print it at the same 3D Printer, and each copy costs one Pokémetal. Printed trees fruit quickly, which is the whole point of them. Leave a path between rows so you can pick without trampling the plants, and keep the rows apart, because crowding them makes every harvest slow.\n\nSpecialties do the rest of the work. Grow specialists, the Bulbasaur line among them, speed up growth. Gather specialists collect once the crop is ready.\n\nA workable order: one sprinkler over a small plot, check that the corners are wet, widen into a grid of four to nine, then add two to four printed berry trees along the edge.",
    steps: [
      'Find a sprinkler around Bleak Beach or Rocky Ruins and photograph it.',
      'Print a copy at the 3D Printer in the Pokémon Center with Pokémetal.',
      'Dig a water hole, cover it with a plank or a bridge, and mount the sprinkler on top.',
      'Flatten the ground and till in the diamond spray pattern, checking that the corners stay wet.',
      'Expand into a grid of four to nine sprinklers with the edges overlapping rather than touching.',
      'Photograph a mature berry tree, print copies at one Pokémetal each, and plant them in rows with paths between.',
      'Keep Grow and Gather specialists in town so the crops mature and the harvests get collected.',
    ],
    recommended_setup: [
      'One sprinkler over a small plot as a prototype, before any grid is laid out.',
      'A grid of four to nine sprinklers with overlapping edges once the prototype corners are wet.',
      'Two to four printed berry trees, one Pokémetal each, in rows with a path between them.',
      'A Grow specialist for faster ripening and a Gather specialist for collection.',
    ],
    common_mistakes: [
      'Building the full grid before testing one sprinkler, and discovering dry corners across the whole field.',
      'Butting sprinklers edge to edge instead of overlapping, so the seam between them never gets wet.',
      'Cram berry trees together and losing time to every harvest.',
      'Spending Pokémetal on printed trees before the sprinkler layout is proven, since the fruit goes nowhere useful.',
    ],
    faqs: [
      {
        question: 'How do sprinklers work in Pokemon Pokopia?',
        answer: 'Dig a water hole, put a plank or bridge over it and mount the sprinkler on top. It draws water from up to five blocks out and sprays a diamond pattern over the tilled soil.',
      },
      {
        question: 'Where do you find sprinklers?',
        answer: 'Around Bleak Beach and Rocky Ruins. Photograph one and print copies at the 3D Printer in the Pokémon Center using Pokémetal.',
      },
      {
        question: 'How much does a printed berry tree cost?',
        answer: 'One Pokémetal per copy. Photograph a mature tree and print it, and the copies fruit quickly once they are in watered ground.',
      },
      {
        question: 'How many sprinklers should a field have?',
        answer: 'The community layout guide lists a single centre sprinkler for an early start, a grid of four to nine for a full crop operation, and two to four printed trees for a berry orchard.',
      },
    ],
    data_status_note:
      'Nintendo publishes no layout guide, so this page is labelled community-confirmed. The sprinkler placement rule, the berry tree printing cost and the setup sizes come from a community guide on pokopiawiki.com and are rewritten here.',
    sources: [sourceBerryGuide, sourcePrinterGuide, sourceNintendoTips],
    game_version: 'Pokemon Pokopia community guide dated March 23, 2026',
    related_pokedex: ['bulbasaur', 'ivysaur', 'venusaur', 'turtwig', 'charmander'],
    related_habitat_slugs: ['fresh-veggie-field'],
    confirmed_context: [
      'The community berry and sprinkler guide states that sprinklers are found around Bleak Beach and Rocky Ruins, and that they are photographed and then printed with Pokémetal at the Pokémon Center 3D printer.',
      'The same guide states that a sprinkler is mounted on a plank or bridge over a dug water hole, draws water from up to five blocks out, and sprays a diamond pattern over tilled soil.',
      'The same guide states that spacing mistakes leave corners dry, and recommends prototyping small before gridding sprinklers out with overlapping edges.',
      'The same guide states that berry trees are printed from a photo of a mature tree for one Pokémetal apiece, fruit quickly after printing, and should be planted in rows with paths between them.',
      'The same guide names Grow specialists such as the Bulbasaur line for faster growth and Gather specialists for collection, and lists the setups as a single centre sprinkler, an overlap grid of four to nine, and a berry orchard of two to four.',
    ],
    editorial_limits: [
      'Nintendo publishes no layout guide, so the page is labelled community-confirmed.',
      'The community guide gives no growth-time numbers or harvest yields, so the page does not estimate them.',
      'The community guide does not state a Pokémetal price for a sprinkler, so only the berry tree price is stated.',
      'The page does not claim a fixed number of blocks for the berry row spacing, because the source gives none.',
    ],
    source_notes: [
      'The community guide is dated March 23, 2026. Its instructions are rewritten here in Pokopia Portal words and reorganised into a build order.',
    ],
  }),
)

// ---------------------------------------------------------------- base layouts

guides.push(
  makeGuide({
    id: 'guid347',
    title: 'Base Layouts That Work in Pokemon Pokopia',
    slug: 'base-layouts-that-work-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia base layouts that work',
    seo_title: 'Base Layouts That Work in Pokemon Pokopia',
    seo_description:
      'Early, mid and late base layouts for Pokemon Pokopia, with the tile counts, zone rules and four mistakes that cost the most time.',
    image_alt:
      'Base layout guide illustration: a top-down view of a divided base with farming, crafting, habitat and utility zones',
    answer:
      'Early on, cluster storage, workbench and campfire in a 3x3 core; later, split the base into farming, crafting, habitat and utility zones that do not overlap.',
    content:
      "Base layouts in Pokemon Pokopia are easier to get right than to redesign. The community layout guide splits the game into three stages with specific tile counts: 10×10 early, 20×15 in the middle, 30×20 or more late.\n\nEarly, hours zero to ten, the guide calls for a clustered core. Storage, Workbench and Campfire in a 3×3 square, with the campfire in the centre so it can feed the cooking pot and the furnace. One habitat slot, placed away from the work area so the Pokémon do not interfere with crafting. Everything within a tile or two of everything else. The specialties to get first are Chop for wood and Burn for fuel. The mistake here is over-building. Decoration, several habitats, a careful arrangement, all of it gets rearranged by hour fifteen anyway.\n\nMid-game, hours ten to forty, is where the decision pays. Cooking, electricity and more habitats turn the camp into a workshop. Split it into four zones: farming for crops and crop skips, crafting for the cooking pot and workbench, a habitat zone, and a utility zone for the generator and storage. The guide's rules are that no zone sits more than five tiles from Storage, that each habitat gets one or two dedicated exits so the paths do not clog, and that the crafting stations stand one or two tiles apart. Build, Collect and Generate are the specialties that unlock in this window. By hour twenty or twenty-five you can cook and craft at the same time, queuing recipes in the Cooking Pot while you make tools at the Workbench. Put the production buildings at the edges rather than the middle, so Pokémon and dropped items stay out of the main paths.\n\nLate, hours forty onward, the base becomes modular: farming, processing, habitat modules specialised by type, and a utility and reserve area for overflow. Grouping habitats by type compounds the Comfort bonus, and the guide puts it at twenty percent per matched type. Splitting storage into daily items and a reserve for overflow stops the main chest filling with things you will not use this week.\n\nFour mistakes run through all three stages: habitats crammed together with no breathing room, one shared exit path for every habitat, production clustered into one corner, and generator placement left until the power lines need rerouting.",
    steps: [
      'Start with a 10×10 base and cluster Storage, Workbench and Campfire in a 3×3 core.',
      'Add one habitat slot away from the work area, and defer decoration until past hour fifteen.',
      'Take Chop and Burn first, then Build, Collect and Generate as the mid-game window opens.',
      'Expand to 20×15 and split the base into farming, crafting, habitat and utility zones, keeping every zone within five tiles of Storage.',
      'Give each habitat one or two dedicated exits and keep the crafting stations one or two tiles apart.',
      'Move production buildings to the edges of the base so the main paths stay clear.',
      'At 30×20 and beyond, group habitats by type for the Comfort bonus and split storage into daily and reserve.',
    ],
    recommended_setup: [
      'A 3×3 core of Storage, Workbench and Campfire for the first ten hours.',
      'Four zones by the mid-game, with no zone further than five tiles from Storage.',
      'One or two dedicated exits per habitat rather than a shared path.',
      'A reserve storage area once the main chest fills daily, and generator placement planned before the power lines are run.',
    ],
    common_mistakes: [
      'Spending the first ten hours on decoration and several habitats, since the layout gets rebuilt by hour fifteen anyway.',
      'Putting more than one habitat on a single exit path, which the guide links to odd Pokémon behaviour in a crowded base.',
      'Clustering the Workbench, Cooking Pot, Furnace and Crafting Table into one corner, which creates a choke point.',
      'Leaving generator and power line placement until the late game, when rerouting them is expensive.',
    ],
    faqs: [
      {
        question: 'What is the optimal base size in Pokemon Pokopia?',
        answer: 'The community layout guide gives 10×10 for the early game, 20×15 for the mid-game, and 30×20 or more for the late game, scaling as habitats and production chains come online.',
      },
      {
        question: 'How many habitats should I build early?',
        answer: 'One or two in the early game while you focus on the story, three to five in the mid-game, and six to ten type-specialised habitats late.',
      },
      {
        question: 'Should I rebuild my base mid-game?',
        answer: 'Only if the current layout bottlenecks progression, with too much backtracking or production delay. Minor inefficiencies are worth tolerating, real gridlock is not.',
      },
      {
        question: 'Which specialties matter most for a base?',
        answer: 'The guide puts Collect and Chop first, since they enable the resource farming that feeds construction, and Build second for speed. Generate becomes important once electricity is in play.',
      },
    ],
    data_status_note:
      'Nintendo publishes no base layout guide, so this page is labelled community-confirmed. The zone rules, tile counts, timing windows and Comfort bonus come from a community guide on pokopiawiki.com and are rewritten here.',
    sources: [sourceBuildsGuide, sourceNintendoTips],
    game_version: 'Pokemon Pokopia community guide dated April 6, 2026',
    related_pokedex: ['bulbasaur', 'charmander', 'squirtle', 'torkoal', 'psyduck'],
    related_habitat_slugs: ['fresh-veggie-field', 'hydrated-pink-tall-grass'],
    confirmed_context: [
      'The community best builds guide gives the early game as hours zero to ten with a 10×10 base and a clustered core of Storage, Workbench and Campfire in a 3×3 square, plus one habitat slot placed away from the work zones.',
      'The same guide gives the mid-game as hours ten to forty at 20×15, split into a farming zone, a crafting zone, a habitat zone and a utility zone, and states that no zone should be more than five tiles from Storage, that habitats should have one or two dedicated exits, and that crafting station clusters should be one or two tiles apart.',
      'The same guide lists Build, Collect and Generate as the mid-game specialties, and states that parallel cooking and crafting should be running by hour twenty to twenty-five, with production buildings placed at the edges of the base.',
      'The same guide gives the late game as hours forty onward at 30×20 or more, arranged as farming, processing, type-specialised habitat and utility and reserve modules, and states that grouping habitats by type gives twenty percent more Comfort per matched type.',
      'The same guide lists four common mistakes: underestimating habitat space, ignoring traffic flow, centralising production too much, and forgetting about power lines.',
    ],
    editorial_limits: [
      'Nintendo publishes no base layout guide, so the page is labelled community-confirmed.',
      'The community guide gives no per-zone tile counts beyond the overall base sizes, so the zone breakdown is not quantified further.',
      'The guide links gridlock to odd Pokémon behaviour without explaining the cause, and the page reports the link without adding a mechanism.',
      'The page does not claim the hour thresholds are measured, since the source gives them as guidance windows.',
    ],
    source_notes: [
      'The community guide is dated April 6, 2026. Its recommendations are rewritten here in Pokopia Portal words and reorganised by stage.',
    ],
  }),
)

// ------------------------------------------------------------------ validation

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

for (const guide of guides) {
  assertRange(`${guide.slug} answer`, guide.answer, 50, 160)
  assertRange(`${guide.slug} seo_description`, guide.seo_description, 55, 160)
  assertRange(`${guide.slug} seo_title`, guide.seo_title, 12, 70)
  if (wordCount(guide.answer) < 25) throw new Error(`${guide.slug} answer is under 25 words`)
  if (wordCount(guide.content) < 250) throw new Error(`${guide.slug} content is under 250 words`)
  if (guide.steps.length < 4) throw new Error(`${guide.slug} needs at least four steps`)
  if (guide.faqs.length < 4) throw new Error(`${guide.slug} needs at least four faqs`)
  if (!guide.confirmed_context.length) throw new Error(`${guide.slug} needs confirmed_context`)
  if (!guide.editorial_limits.length) throw new Error(`${guide.slug} needs editorial_limits`)
  if (!guide.source_notes.length) throw new Error(`${guide.slug} needs source_notes`)
  if (!guide.sources.length) throw new Error(`${guide.slug} needs sources`)
  if (!guide.recommended_setup.length) throw new Error(`${guide.slug} needs recommended_setup`)
  if (!guide.common_mistakes.length) throw new Error(`${guide.slug} needs common_mistakes`)
  if (guide.data_status_note.length < 60) throw new Error(`${guide.slug} needs a longer data_status_note`)
  if (guide.related_pokedex.length < 2) throw new Error(`${guide.slug} needs related_pokedex`)
  if (!guide.related_habitat_slugs.length) throw new Error(`${guide.slug} needs related_habitat_slugs`)
}

const existingGuides = readJson(path.join(dataDir, 'guides.json'))
const pokedex = readJson(path.join(dataDir, 'pokedex-verified.json'))
const pokedexSlugs = new Set(pokedex.pokemon.map((entry) => entry.slug))
const habitatDetails = readJson(path.join(dataDir, 'habitat-details.json'))
const habitatSlugs = new Set(Object.keys(habitatDetails.records))

for (const guide of guides) {
  for (const slug of guide.related_pokedex) {
    if (!pokedexSlugs.has(slug)) throw new Error(`${guide.slug} links a missing Pokemon: ${slug}`)
  }
  for (const slug of guide.related_habitat_slugs) {
    if (!habitatSlugs.has(slug)) throw new Error(`${guide.slug} links a missing habitat: ${slug}`)
  }
}

const titleOwner = new Map()
for (const guide of existingGuides) titleOwner.set(cleanTitle(guide.title).toLowerCase(), `guide:${guide.slug}`)
const news = readJson(path.join(dataDir, 'news.json'))
for (const item of news) titleOwner.set(cleanTitle(item.title).toLowerCase(), `news:${item.slug}`)
for (const guide of guides) {
  const key = cleanTitle(guide.title).toLowerCase()
  const owner = titleOwner.get(key)
  if (owner && owner !== `guide:${guide.slug}`) {
    throw new Error(`duplicate title after truncation: "${cleanTitle(guide.title)}" is already used by ${owner}`)
  }
  titleOwner.set(key, `guide:${guide.slug}`)
}

const keywordOwner = new Map(existingGuides.map((guide) => [guide.seo_keyword, guide.slug]))
for (const guide of guides) {
  const owner = keywordOwner.get(guide.seo_keyword)
  if (owner && owner !== guide.slug) throw new Error(`${guide.slug} reuses the seo_keyword of ${owner}`)
  keywordOwner.set(guide.seo_keyword, guide.slug)
}

const guidesPath = path.join(dataDir, 'guides.json')
const allGuides = readJson(guidesPath)
const added = []
for (const guide of guides) {
  const index = allGuides.findIndex((entry) => entry.slug === guide.slug)
  if (index === -1) {
    allGuides.push(guide)
    added.push(guide.slug)
    continue
  }
  allGuides[index] = guide
}
writeJson(guidesPath, allGuides)

console.log(`Guides added: ${added.length ? added.join(', ') : 'none (already published)'}`)
console.log(`Guides total: ${allGuides.length}`)
