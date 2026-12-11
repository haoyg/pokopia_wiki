#!/usr/bin/env node
/**
 * Release packet: cooking recipes and habitat building.
 *
 * Two near-verbatim pokopiawiki.com copies are rewritten from community
 * pages that were fetched and read on December 11, 2026.
 *
 * Community sources, read on December 11, 2026:
 *   https://pokopiaguide.com/guides/cooking-guide
 *   https://pokopiaguide.com/guides/pokemon-favorites-guide
 *   https://pokopiaguide.com/guides/building-techniques
 *   https://pokopiaguide.com/guides/environment-level-guide
 *
 * The cooking page answers which recipe makes which food and which helper
 * Pokemon is needed; the habitat page answers how a habitat is built and
 * arranged. Neither repeats the published cooking-loop guide or the published
 * comfort guide, which cover the surrounding systems rather than the tables.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')
const REVIEW_DATE = '2026-12-11'

const COOKING_SOURCE = {
  label: 'Pokopia Guide: Pokopia Cooking - Recipes and Food Flavors',
  url: 'https://pokopiaguide.com/guides/cooking-guide',
  type: 'community',
}
const FLAVOR_SOURCE = {
  label: 'Pokopia Guide: Pokemon Favorites and Flavor Guide',
  url: 'https://pokopiaguide.com/guides/pokemon-favorites-guide',
  type: 'community',
}
const BUILDING_SOURCE = {
  label: 'Pokopia Guide: Pokopia Building Guide - All Techniques',
  url: 'https://pokopiaguide.com/guides/building-techniques',
  type: 'community',
}
const LEVEL_SOURCE = {
  label: 'Pokopia Guide: Pokopia Environment Level Guide',
  url: 'https://pokopiaguide.com/guides/environment-level-guide',
  type: 'community',
}

const GAME_VERSION =
  'Pokemon Pokopia, update history through version 3.0.0 of December 8, 2026; community guides read December 11, 2026'

const COOKING = {
  title: 'Pokemon Pokopia Cooking Guide: Recipes, Flavors and Move Buffs',
  seo_title: 'Pokemon Pokopia Cooking Recipes and Buffs Guide',
  seo_description:
    'Pokemon Pokopia cooking guide: the four cooking stations, the salad, soup, steak and bread recipes, the helper specialties and the five flavors.',
  seo_keyword: 'pokemon pokopia cooking recipes and move buffs',
  category: 'guides',
  answer:
    'Cooking in Pokemon Pokopia unlocks when you rescue Chef Dente in Rocky Ridges, and it runs through four stations: a Cutting Board for salads, a Cooking Pot for soups, a Frying Pan for hamburger steaks and a Bread Oven for bread. A helper Pokemon with the right specialty is needed for some recipes, and every dish has a flavor that raises comfort when you give it to a Pokemon that likes that taste.',
  content: `Cooking in Pokemon Pokopia is a craft with four stations, a helper Pokemon on some recipes, and a flavor on every finished dish. The community cooking guide gives the whole table, and it is more detailed than anything Nintendo publishes.

The stations unlock during the Rocky Ridges story, when you rescue Chef Dente. Each is crafted at a workbench, and each makes one category of food: a Cutting Board made from Lumber x2 makes salads, a Cooking Pot made from Copper Bar x2 makes soups, a Frying Pan made from Copper Bar x2 makes hamburger steaks, and a Bread Oven made from Volcanic Ash x4, Stone x2 and Small Log x2 makes bread. The pot, the pan and the oven all need a nearby fire or cooking stove, so a kitchen is part of the recipe rather than a decoration.

What the food does is the same in every case, and it comes in two parts. It fully restores your PP, and it temporarily strengthens one move. The rule for how long the strengthening lasts is exact: the move buff lasts until you use up the powered-up PP.

The recipe list runs to six per category. Salads start with a Leaf, so a Simple Salad is Leaf plus one other ingredient, Seaweed Salad adds Seaweed, Crouton Salad adds Bread, and Leppa Salad adds a Leppa Berry. Shredded Salad needs a Chop helper, and Crushed Berry Salad needs a Chesto Berry and a Crush helper. Soups start with Fresh Water: Simple Soup takes two other ingredients, Seaweed Soup takes Seaweed and one other, Healthy Soup takes a Bean and a Leaf, Mushroom Soup takes a Mushroom and one other, and Juicy Soup takes any hamburger steak plus an Aspear Berry. Electrifying Soup is the odd one out, because it needs a Generate Electricity helper and it strengthens Generate Electricity rather than Water Gun. Hamburger steaks start with a Bean and three other ingredients for the simple version, and the flavored ones add a Tomato, a Potato, a Mushroom, a salad, or a Lum Berry and a Rawst Berry. Bread starts with Wheat, and the recipes add a Carrot, a Leppa Berry, a finished soup, a Pecha Berry or another bread.

The helpers are the part that trips people up. The specialty decides which recipe you get, and the helper has to take part: a Chop helper such as Scyther or Pinsir produces the Shredded Salad, a Crush helper such as Heracross produces the Crushed Berry Salad, a Burn helper such as Charmander or Vulpix produces the Bread Bowl, a Water helper is needed for Fluffy Bread, a Generate Electricity helper is needed for Electrifying Soup, and a Recycle helper is needed for Recycled Bread. The guide adds two practical notes: using two Leaves fills both ingredient slots of a Shredded Salad, which helps prevent a substitute recipe, and if the helper does not participate you can end up with a plain salad instead.

Flavor is the other half of the food system, and it is separate from the buff. Each dish has one of five tastes - Sweet, Sour, Spicy, Bitter or Dry - and giving a matching dish to a Pokemon raises its comfort level in its habitat. The favorites guide says to check the resulting dish rather than assume every bread or salad shares a taste, and it names the Pokemon's preferred tastes under Favorites in the Pokedex. It also draws the line clearly: a food's flavor, move boost and offering effect are separate properties.

What no source publishes is the numbers. There is no published buff duration, no comfort increase per dish, and no list of which individual Pokemon likes which flavor. The favorites guide describes itself as covering all 48 favorites, but the categories it enumerates come to 46 preference groups, so the page here does not repeat a favorite count.`,
  steps: [
    'Rescue Chef Dente during the Rocky Ridges story to unlock cooking.',
    'Craft the stations at a workbench: Cutting Board from Lumber x2, Cooking Pot from Copper Bar x2, Frying Pan from Copper Bar x2 and Bread Oven from Volcanic Ash x4, Stone x2 and Small Log x2.',
    'Place a fire or cooking stove next to the pot, the pan and the oven, because those three stations need one to work.',
    'Cook a dish from the matching station, adding a helper Pokemon with the specialty the recipe calls for - Chop, Crush, Burn, Water, Generate Electricity or Recycle.',
    'Feed the finished dish to a Pokemon whose favorite taste matches the dish to raise its comfort level in its habitat.',
    'Use the food before a field session to restore your PP and strengthen one move until the powered-up PP is used up.',
  ],
  recommended_setup: [
    'A helper Pokemon for each specialty you plan to use, since a recipe without its helper can fall back to a plain dish.',
    'A fire or cooking stove placed next to the pot, pan and oven, because the source says those three stations need one.',
    'Farming for Wheat, Leaf, Fresh Water and Bean, since they are the base ingredient of most recipes.',
    'The favorites list open in the Pokedex while you cook, so you can match a dish to a Pokemon before you cook it rather than after.',
  ],
  common_mistakes: [
    'Cooking without the helper Pokemon standing there, which can leave you with a plain salad instead of the recipe you wanted.',
    'Expecting Electrifying Soup to boost Water Gun, when it is the exception and strengthens Generate Electricity.',
    'Burning your boosted PP without noticing, because the buff lasts only until the powered-up PP is used up.',
    'Assuming every salad or bread shares one taste, when the flavor depends on the resulting dish.',
    'Expecting a published favorite count per Pokemon, because no source gives one.',
  ],
  faqs: [
    {
      question: 'How do you unlock cooking in Pokemon Pokopia?',
      answer:
        'Cooking unlocks during the Rocky Ridges story when you rescue Chef Dente. The four stations - Cutting Board, Cooking Pot, Frying Pan and Bread Oven - are then crafted at a workbench.',
    },
    {
      question: 'What does food do in Pokemon Pokopia?',
      answer:
        'Food fully restores your PP and temporarily strengthens one move. The community guide is exact about the duration: the move buff lasts until you use up the powered-up PP.',
    },
    {
      question: 'Which helper Pokemon do I need to cook in Pokemon Pokopia?',
      answer:
        'It depends on the recipe. Chop helpers such as Scyther or Pinsir make Shredded Salad, a Crush helper such as Heracross makes Crushed Berry Salad, a Burn helper such as Charmander or Vulpix makes Bread Bowl, and Water, Generate Electricity and Recycle helpers cover the rest.',
    },
    {
      question: 'How do you raise a Pokemon comfort level with food?',
      answer:
        'Give the Pokemon a dish whose flavor matches the tastes listed under Favorites in its Pokedex entry. The five flavors are Sweet, Sour, Spicy, Bitter and Dry, and flavor, move boost and offering effect are separate properties.',
    },
  ],
  confirmed_context: [
    'A community cooking guide read on December 11, 2026 states that cooking unlocks during the Rocky Ridges story by rescuing Chef Dente, and that the four stations are crafted at a workbench: Cutting Board from Lumber x2, Cooking Pot from Copper Bar x2, Frying Pan from Copper Bar x2 and Bread Oven from Volcanic Ash x4, Stone x2 and Small Log x2.',
    'The same guide states that the pot, the pan and the oven require a nearby fire or cooking stove, that food fully restores PP and temporarily strengthens one move, and that the move buff lasts until the powered-up PP is used up.',
    'The same guide lists the recipes for each station, including the helper specialties: Chop for Shredded Salad, Crush for Crushed Berry Salad, Burn for Bread Bowl, Water for Fluffy Bread, Generate Electricity for Electrifying Soup and Recycle for Recycled Bread, with Scyther, Pinsir, Heracross, Charmander and Vulpix named as examples.',
    'The same guide notes that Electrifying Soup strengthens Generate Electricity rather than Water Gun, and that using two Leaves fills both ingredient slots of a Shredded Salad.',
    'A second community guide read on the same day states that each dish has a flavor of Sweet, Sour, Spicy, Bitter or Dry, that a matching dish raises a Pokemon comfort level in its habitat, that the preferences are listed under Favorites in the Pokedex, and that flavor, move boost and offering effect are separate properties.',
  ],
  editorial_limits: [
    'No source publishes a buff duration, a comfort increase per dish or a comfort number for any habitat.',
    'No source names which individual Pokemon likes which flavor; the favorites guide says to check each Pokemon Pokedex profile.',
    'The favorites guide describes itself as covering all 48 favorites, but the categories it enumerates come to 46 preference groups, so the page does not repeat a favorite count.',
    'The ingredient shown next to a dish in the favorites guide is not that dish recipe, so the recipe list here comes from the cooking guide only.',
    'Nintendo publishes no recipe table, so every recipe on this page comes from community guides and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community cooking guide and the community favorites and flavor guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Cooking Guide: All Recipes and Buffs" was rewritten in place rather than copied, because its original source could not be read.',
    'The two community pages cover different halves of the system - recipes and helper specialties on one side, flavors and preferences on the other - and the page keeps them apart.',
  ],
  sources: [COOKING_SOURCE, FLAVOR_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no recipe table and no flavor list, so this guide is labelled community-confirmed. The stations, recipes, helper specialties and flavors come from two community guides read on December 11, 2026, and the page says which numbers no source gives.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: ['scyther', 'pinsir', 'heracross', 'charmander', 'vulpix', 'ditto'],
  image_alt:
    'Pokemon Pokopia cooking guide illustration: a Cutting Board, Cooking Pot, Frying Pan and Bread Oven with a bowl of salad and a helper Pokemon beside it',
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  image_rights_reviewed_at: REVIEW_DATE,
  index_status: 'indexable',
}

const HABITATS = {
  title: 'How to Build a Pokemon Habitat in Pokemon Pokopia',
  seo_title: 'Pokemon Pokopia How to Build a Habitat Guide',
  seo_description:
    'How to build a Pokemon habitat in Pokemon Pokopia: the framework technique, the furnishings a habitat needs, and the Pokemon for hot springs and mud.',
  seo_keyword: 'pokemon pokopia how to build a pokemon habitat',
  category: 'guides',
  answer:
    'A habitat in Pokemon Pokopia is built from a block framework and the furnishings and environment its Pokemon want. Build the frame first - Mysterious Stone is recommended because its grid is visible - place the habitat elements such as hot springs or muddy water, then bring in the Pokemon. Group related habitats so one piece of furniture can serve several residents.',
  content: `Building a habitat is the mechanic the whole game sits on: you build a space, a Pokemon moves in, and its requests turn that space into a town. The community building guide gives the technique in enough detail to use it.

Start with the framework, not the decoration. The advice is to build the framework first and fill in the design afterwards, and the block recommended for that job is Mysterious Stone, because its visible grid makes the structure easy to scale. Mysterious Stones are plentiful on Glittering Floating Island, so a large frame is a mining trip rather than a problem.

Even blocks need even placement. The technique is to hold ZL and press A while placing a block, which arranges blocks evenly, and the same button is the safety rule for elevated builds: hold ZL while moving so you do not step off the structure. On a controller with mouse controls you can place or remove blocks across the screen without physically reaching each position, which is what makes a large frame practical.

The habitat itself is assembled from the furnishings and environmental elements its Pokemon want. Hot spring habitats, for example, want a hot spring plus furniture such as chairs, showers, moss, spouts or a water pail. Muddy habitats want muddy water, yellow grass, or a rod and a chair. That list is per habitat, not per Pokemon, so the answer to "what do I build" is always the habitat type first.

Which Pokemon live there depends on the elements. Psyduck, Golduck and Torkoal are the hot spring examples it names, and Clodsire, Grimer and Muk the muddy habitat examples. Gulpin and Swalot are worth noting for a different reason: they give extra storage and can supply items to crafting benches, so they fit a workbench area rather than only a nature area.

Placement matters as much as contents. Related habitats go next to one another next to one another when their Pokemon share environmental preferences, because furnishings and terrain can then improve several habitats at the same time. The environment level guide makes the same point from the comfort side: one piece of furniture can benefit multiple Pokemon if the habitats are grouped near the center. It also suggests building duplicate habitats to attract additional Pokemon.

Two housekeeping rules come from the same source. A home can be relocated to another house or habitat. Houses need at least three furniture types, and a habitat can only be moved into if it is unoccupied and free of disliked nearby features.

Comfort is what makes a habitat work. The environment level guide rates a Pokemon's comfort in six steps - No Home, Iffy, Average, Nice, Great and Awesome - and lists what raises it: suitable furniture, favorite food, temperature and humidity preferences, brighter or darker surroundings, a house upgrade and the daily comfort check. Each town runs its own Environment Level from 1 to 10 based on the summed comfort of its residents, so a good habitat is not decoration for its own sake - it is the thing that raises the level and unlocks the shop.

What no source publishes is a recipe list for every habitat type. The building guide gives the technique and the examples, and the copy this page replaces claimed a complete list of all 209 habitats with full recipes; that list could not be verified, so this page does not repeat the figure or the claim.`,
  steps: [
    'Decide the habitat type first - a hot spring habitat needs a hot spring and its furniture, a muddy habitat needs muddy water, yellow grass, or a rod and a chair.',
    'Mine Mysterious Stone for the framework, since the guide recommends it for its visible grid, and take more than you think you need from Glittering Floating Island.',
    'Build the framework first and fill in the design afterwards, holding ZL and pressing A as you place blocks so the structure stays even.',
    'Hold ZL while moving across the elevated frame so you do not step off it, or place and remove blocks across the screen with mouse controls.',
    'Place the habitat furnishings and environment elements, then bring in the matching Pokemon - Psyduck, Golduck and Torkoal for hot springs, Clodsire, Grimer and Muk for muddy habitats.',
    'Group related habitats next to each other so one piece of furniture can serve several residents, and build a duplicate habitat if you want more Pokemon.',
  ],
  recommended_setup: [
    'A storage box next to a workbench, because Gulpin and Swalot can supply items to a bench and a nearby box keeps the flow short.',
    'A favorite food on hand, since comfort is raised by favorite food as well as by furniture.',
    'A humid or dry plan for the habitat you are building, because temperature and humidity preferences are part of the comfort rating.',
    'Mysterious Stone and a free hand for even placement, since holding ZL with A is what keeps a frame straight.',
  ],
  common_mistakes: [
    'Decorating before the framework is square, which is the reason the guide tells you to build the framework first.',
    'Placing blocks without holding ZL, so the structure comes out uneven.',
    'Scattering habitats across the map, when grouping them lets one piece of furniture raise comfort for several Pokemon.',
    'Expecting a published recipe for every habitat type, because no source on this site carries a complete list.',
    'Leaving a habitat occupied when you meant to move it, because a habitat can only be relocated if it is unoccupied and free of disliked nearby features.',
  ],
  faqs: [
    {
      question: 'How do you build a habitat in Pokemon Pokopia?',
      answer:
        'Build a block framework first, then fill it with the furnishings and environment the habitat type needs. The guide recommends Mysterious Stone for the frame, and holding ZL while pressing A places blocks evenly.',
    },
    {
      question: 'Which Pokemon live in a hot spring habitat in Pokemon Pokopia?',
      answer:
        'The community building guide names Psyduck, Golduck and Torkoal as hot spring examples. A hot spring habitat wants a hot spring plus furniture such as chairs, showers, moss, spouts or a water pail.',
    },
    {
      question: 'What does a Pokemon comfort level depend on in Pokemon Pokopia?',
      answer:
        'On suitable furniture, favorite food, temperature and humidity preferences, the brightness or darkness of the surroundings, a house upgrade and the daily comfort check. The six ratings run from No Home through Iffy, Average, Nice, Great and Awesome.',
    },
    {
      question: 'How many habitats can you build in Pokemon Pokopia?',
      answer:
        'No source on this site publishes a complete list of every habitat and its full recipe. The guide does say you can build duplicate habitats to attract additional Pokemon, and that related habitats placed together can share furnishings.',
    },
  ],
  confirmed_context: [
    'A community building guide read on December 11, 2026 states that a framework should be built before the design is filled in, and that Mysterious Stone is recommended for the framework because its grid pattern is easy to see.',
    'The same guide states that placing blocks while holding ZL and pressing A arranges blocks evenly, that ZL should be held while moving on elevated builds, and that mouse controls allow placing or removing blocks across the screen.',
    'The same guide describes hot spring habitats as needing a hot spring plus chairs, showers, moss, spouts or a water pail, and muddy habitats as needing muddy water, yellow grass, or a rod and a chair.',
    'The same guide names Psyduck, Golduck and Torkoal as hot spring examples, Clodsire, Grimer and Muk as muddy habitat examples, and Gulpin and Swalot as Pokemon that give extra storage and supply items to crafting benches.',
    'A second community guide read on the same day lists the six comfort ratings - No Home, Iffy, Average, Nice, Great and Awesome - the comfort inputs, the Environment Level range of 1 to 10, and the advice to group habitats near the center so one piece of furniture can benefit multiple Pokemon.',
  ],
  editorial_limits: [
    'No source publishes a recipe list for every habitat type, and the "209 habitats" figure in the copy this page replaces could not be verified, so the page states neither the number nor the claim.',
    'The guide gives the technique and worked examples rather than a per-Pokemon furniture table, so the page says which Pokemon are named examples.',
    'No source publishes a comfort number per furniture piece or a duration for a comfort change.',
    'The relocation rules - at least three furniture types for a house, an unoccupied habitat with no disliked nearby features - come from the building guide and are not repeated as official rules.',
    'Nintendo publishes no habitat construction rules, so every step on this page comes from community guides and the page is labelled community-confirmed.',
  ],
  source_notes: [
    'The community building guide and the community environment level guide were read on December 11, 2026 and are rewritten here in Pokopia Portal words.',
    'The near-verbatim page "Pokemon Pokopia Habitat Guide: How to Build Every Habitat" was rewritten in place rather than copied, because its original source could not be read.',
    'The companion copy that claimed a complete list of all 209 habitats was retired with a 301 to this page, because its list could not be verified and this page answers the habitat-building question from sources that could be read.',
  ],
  sources: [BUILDING_SOURCE, LEVEL_SOURCE],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no habitat construction rules, so this guide is labelled community-confirmed. The framework technique, the placement rules, the habitat elements and the comfort inputs come from two community guides read on December 11, 2026.',
  verification_status: 'community-confirmed',
  game_version: GAME_VERSION,
  related_pokedex: [
    'psyduck',
    'golduck',
    'torkoal',
    'clodsire',
    'grimer',
    'muk',
    'gulpin',
    'swalot',
  ],
  image_alt:
    'Pokemon Pokopia habitat guide illustration: a Mysterious Stone framework with a hot spring and a chair, and a Pokemon moving into the finished habitat',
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
  { slug: 'cooking-guide', guide: COOKING },
  { slug: 'habitats-building', guide: HABITATS },
]

function wordCount(text) {
  return (String(text || '').match(/[\p{L}\p{N}'’-]+/gu) || []).length
}

function fail(problems) {
  if (problems.length === 0) return
  console.error('Cooking and habitat release aborted:')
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
