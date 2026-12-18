/**
 * Release script: ten species guides for the base-game roster species that had
 * no guide page yet (Bellsprout, Tyrogue, Scizor, Cramorant, Farfetch'd,
 * Minccino, Magby, Skwovet, Corvisquire, Wattrel).
 *
 * Species facts come from the reviewed community records in
 * src/data/pokedex-details.json and src/data/habitat-details.json, and the
 * rarity and habitat pairing is cross-checked against the community guide
 * that lists every Pokémon.
 *
 * Idempotent: re-running upserts by slug.
 */

const {
  serebiiRecord,
  sourceHabitatDex,
  sourceEveryPokemon,
  sourceNintendoTips,
  makeGuide,
  release,
} = require('./lib/speciesGuideRelease')

const guides = []

// ---------------------------------------------------------------- Bellsprout

guides.push(
  makeGuide({
    id: 'guid348',
    title: 'How to Befriend Bellsprout in Pokemon Pokopia',
    slug: 'how-to-befriend-bellsprout-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend bellsprout',
    seo_title: 'How to Befriend Bellsprout in Pokemon Pokopia',
    seo_description:
      'Bellsprout visits the Tree-shaded tall grass habitat in Pokemon Pokopia. Here is what the habitat costs, who shares it and what it wants as gifts.',
    image_alt:
      'Bellsprout guide illustration: a small bell-shaped flower Pokémon standing in a shaded patch of tall grass',
    answer:
      'Bellsprout in Pokemon Pokopia visits the Tree-shaded tall grass habitat, so plant four Tall Grass and offer nature, wood, dirt and flower gifts to it.',
    content:
      'Bellsprout is one of the easiest species in the base game to place, because the habitat it wants costs four pieces of Tall Grass and nothing else.\n\nThe Tree-shaded tall grass habitat is the second entry in the main region list. Its requirement is four Tall Grass, and its description explains the appeal as shaded grass that stays cool even in the midday sun, the sort of spot a Flower Pokémon will sit in. The community Pokédex lists Bellsprout as Common there.\n\nThe same patch is busier than the Bellsprout record suggests. Scyther and Scizor are both listed as Common, Bellsprout and Skwovet as well, and Pinsir and Heracross turn up as Rare. Six species on one four-grass habitat means the patch earns its cost before Bellsprout ever walks in.\n\nThe species record itself is short. Bellsprout is classified as the Flower Pokémon, carries the Grow and Litter specialties, and lists Humid as its ideal habitat. Its gift list runs to five tags: Lots of nature, Wooden stuff, Lots of dirt, Lots of water and Pretty flowers.\n\nThat list divides cleanly. Wooden stuff and Lots of dirt are the same idea read from two angles, so a rough log or a plank covers both. Pretty flowers is the tag most likely to be missing from a stock chest, because nothing else on the list supplies it.\n\nBellsprout is listed as available in all six base regions, from the Withered Wastelands through to Cloud Island, so a save that has not opened the basin can still fill this row of the Pokédex. The habitat record lists no time-of-day or weather restriction for this patch, which means there is no window to sit and wait for.',
    steps: [
      'Craft four Tall Grass and place them as the Tree-shaded tall grass habitat, the cheapest route to Bellsprout.',
      'Wait on the six species the patch holds, since Scyther, Scizor, Skwovet, Pinsir and Heracross share it with Bellsprout.',
      'Match the Humid ideal habitat by keeping a water feature close to the grass.',
      'Gather wooden and dirty gifts together, because Wooden stuff and Lots of dirt come from the same objects.',
      'Save one flower for the gift, since Pretty flowers is the one tag nothing else on the list covers.',
      'Check all six base regions, because the record lists Bellsprout in every one of them.',
    ],
    recommended_setup: [
      'A Tree-shaded tall grass habitat built from four Tall Grass.',
      'A chest of rough wood and soil for the Wooden stuff and Lots of dirt tags.',
      'A single flower kept aside for the Pretty flowers tag.',
      'A water feature beside the patch, to match the Humid ideal habitat.',
    ],
    common_mistakes: [
      'Building a fancier habitat first, when the four-grass patch already lists Bellsprout as Common.',
      'Reading Common as a guarantee of an immediate visit, since neither record gives a spawn rate.',
      'Handing over glass or metal instead of the natural and wooden tags the record lists.',
      'Waiting for a time-of-day window, because the habitat record lists none for this patch.',
    ],
    faqs: [
      {
        question: 'How do I befriend Bellsprout in Pokemon Pokopia?',
        answer:
          'Build the Tree-shaded tall grass habitat from four Tall Grass, keep it humid, and gift nature, wood, dirt and flowery items when Bellsprout visits.',
      },
      {
        question: 'Is Bellsprout rare?',
        answer:
          'The community record lists Bellsprout as Common in the Tree-shaded tall grass habitat, which also holds Scyther, Scizor, Skwovet, Pinsir and Heracross.',
      },
      {
        question: 'What does Bellsprout want as gifts?',
        answer:
          'Lots of nature, Wooden stuff, Lots of dirt, Lots of water and Pretty flowers. One flowery log plus nearby water covers most of that list.',
      },
      {
        question: 'Where can Bellsprout be found?',
        answer:
          'The record lists Bellsprout across all six base regions, from the Withered Wastelands to Cloud Island, so it is not tied to one area.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Bellsprout and the Tree-shaded tall grass habitat.',
    sources: [
      serebiiRecord('bellsprout', 'Bellsprout'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['bellsprout', 'scyther', 'scizor', 'skwovet', 'pinsir', 'heracross'],
    related_habitat_slugs: ['tree-shaded-tall-grass'],
    confirmed_context: [
      'The community Pokédex record for Bellsprout lists the classification as Flower Pokémon, the specialty as Grow and Litter, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of nature, Wooden stuff, Lots of dirt, Lots of water and Pretty flowers.',
      'The Habitat Dex record for the Tree-shaded tall grass habitat lists its requirement as four Tall Grass and describes the patch as shaded tall grass that stays cool in the midday sun.',
      'The same habitat record lists Scyther, Scizor, Pinsir, Bellsprout, Skwovet and Heracross as the species that visit it, with Scyther, Scizor, Bellsprout and Skwovet marked Common and Pinsir and Heracross marked Rare.',
      'The community Pokédex locations field for Bellsprout lists all six base regions, from the Withered Wastelands through to Cloud Island.',
      'The community guide that lists every Pokémon gives Bellsprout the Tree-shaded tall grass habitat and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not state how the Grow and Litter specialties affect the visit, so the page reports them and stops there.',
      'The habitat record lists no time-of-day or weather restriction for this patch, which is reported as an absence in the record rather than as a claim that every condition works.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Bellsprout and the Tree-shaded tall grass habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Tyrogue

guides.push(
  makeGuide({
    id: 'guid349',
    title: 'How to Befriend Tyrogue in Pokemon Pokopia',
    slug: 'how-to-befriend-tyrogue-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend tyrogue',
    seo_title: 'How to Befriend Tyrogue in Pokemon Pokopia',
    seo_description:
      'Tyrogue visits the Training waterfall in Pokemon Pokopia. Here is what that habitat needs, what the record lists, and what to hand over.',
    image_alt:
      'Tyrogue guide illustration: a small round fighting Pokémon standing under a waterfall in a training pool',
    answer:
      'Tyrogue in Pokemon Pokopia visits the Training waterfall habitat, which lists no materials at all, so build it and offer exercise, stone and round gifts.',
    content:
      'Tyrogue has the cheapest habitat in the base game, because the Training waterfall entry lists no requirements.\n\nThe record puts Tyrogue at the Training waterfall, the eighteenth habitat in the main region. Its description says that Pokémon who like to train may come here to sit under the waterfall and tone their bodies. Nothing is listed as a cost, which makes it the habitat to build when Tall Grass and Wildflowers are still expensive.\n\nTyrogue is also the only species the habitat record lists as a visitor. There is no second Pokémon to share the spot with, so nothing else can take the attention once the waterfall is up.\n\nThe species record is a fighting record. Tyrogue is the Scuffle Pokémon, its specialty is Trade, its ideal habitat is Bright, and its gift list runs to Exercise, Group Activities, Fabric, Stone stuff and Round stuff.\n\nThat list has a close twin in the region. Hitmonlee and Hitmontop carry the same five tags, the same Trade specialty, the same Bright ideal habitat and the same Common rarity, and both live in their own habitats rather than this one.\n\nFour of the five tags point at objects you can find quickly: a stone for Stone stuff, a ball for Round stuff, a group of items for Group Activities, and something to play with for Exercise. Fabric is the awkward entry, because the base record names no source for cloth.\n\nThe community guide that lists every Pokémon gives Tyrogue the Training waterfall and a Common rarity, matching the habitat record. The raw record string on the Pokédex page reads CommonCommon, which looks like a duplicated value rather than two separate labels, so this page treats it as Common.',
    steps: [
      'Place the Training waterfall, since the habitat record lists no requirement materials for it.',
      'Keep the patch bright and open, because the Tyrogue record lists Bright as its ideal habitat.',
      'Hand over something to play with, since Exercise is the first gift tag on the record.',
      'Set down a stone and a ball as well, covering Stone stuff and Round stuff in one trip.',
      'Look for a fabric item separately, because nothing else in the list covers Fabric.',
      'Check the six base regions, since the record lists Tyrogue in all of them.',
    ],
    recommended_setup: [
      'A Training waterfall habitat, which the record lists with no requirement materials.',
      'A toy or other play object for the Exercise tag.',
      'A stone and a round item ready in the same chest.',
      'A fabric item, which the gift list asks for and the base record does not source.',
    ],
    common_mistakes: [
      'Spending Tall Grass on a patchier habitat when the Training waterfall lists no cost at all.',
      'Assuming a second visitor will arrive, because Tyrogue is the only species the habitat record lists.',
      'Leaving out Exercise, since it is the tag most likely to be skipped in favour of Stone stuff and Round stuff.',
      'Reading the raw CommonCommon rarity string as two separate rarity labels.',
    ],
    faqs: [
      {
        question: 'How do I befriend Tyrogue in Pokemon Pokopia?',
        answer:
          'Build the Training waterfall habitat, which lists no requirement materials, keep it bright, and gift exercise, stone, round and group items.',
      },
      {
        question: 'What does the Training waterfall cost?',
        answer:
          'Nothing is listed as a requirement for that habitat in the community Habitat Dex, so it can be built before you have grass or flowers.',
      },
      {
        question: 'Is Tyrogue rare?',
        answer:
          'It is listed as Common in both community datasets. The raw Pokédex field reads CommonCommon, which appears to be a duplicated value rather than two labels.',
      },
      {
        question: 'What does Tyrogue want as gifts?',
        answer:
          'Exercise, Group Activities, Fabric, Stone stuff and Round stuff. A play object, a stone and a ball cover four of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Tyrogue and the Training waterfall.',
    sources: [
      serebiiRecord('tyrogue', 'Tyrogue'),
      serebiiRecord('hitmonlee', 'Hitmonlee'),
      serebiiRecord('hitmontop', 'Hitmontop'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['tyrogue', 'hitmonlee', 'hitmontop'],
    related_habitat_slugs: ['training-waterfall'],
    confirmed_context: [
      'The Habitat Dex record for the Training waterfall lists its description as a place where Pokémon who like to train may sit under the waterfall and tone their bodies, and lists no requirement materials.',
      'The same habitat record lists Tyrogue as the only species that visits it, and the community Pokédex record lists the same habitat under Tyrogue.',
      'The community Pokédex record for Tyrogue lists the classification as Scuffle Pokémon, the specialty as Trade, the ideal habitat as Bright, and the favourites as Exercise, Group Activities, Fabric, Stone stuff and Round stuff.',
      'The community Pokédex records for Hitmonlee and Hitmontop list the same specialty, the same ideal habitat, the same rarity and the same five gift tags as the Tyrogue record.',
      'The community guide that lists every Pokémon gives Tyrogue the Training waterfall and a Common rarity, matching the habitat record.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The raw rarity field on the Tyrogue record reads CommonCommon, which appears to be a duplicated value, and the page reports Common rather than inventing a second label.',
      'The Training waterfall record lists no requirement materials, which the page reports as an empty requirement rather than as a free build cost in the game economy.',
      'The record does not state how the Trade specialty affects the visit, so the page reports it and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Tyrogue and the Training waterfall were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// -------------------------------------------------------------------- Scizor

guides.push(
  makeGuide({
    id: 'guid350',
    title: 'How to Befriend Scizor in Pokemon Pokopia',
    slug: 'how-to-befriend-scizor-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend scizor',
    seo_title: 'How to Befriend Scizor in Pokemon Pokopia',
    seo_description:
      'Scizor shares the Tree-shaded tall grass habitat in Pokemon Pokopia. Here is the build cost, the residents of that patch and the gift list.',
    image_alt:
      'Scizor guide illustration: a red pincer Pokémon standing in a shaded patch of tall grass',
    answer:
      'Scizor in Pokemon Pokopia visits the Tree-shaded tall grass habitat, so plant four Tall Grass and offer metal, wooden, hard and exercise gifts to it.',
    content:
      'Scizor shares its habitat with the species that eat it. The Tree-shaded tall grass patch is where Scyther, its pre-evolution, sits as well, and the habitat record marks both as Common.\n\nThat patch is one of the cheapest in the main region: four Tall Grass, described as shaded grass that stays cool even at midday. Bellsprout and Skwovet are listed as Common there too, with Pinsir and Heracross turning up Rare.\n\nThe Scizor record calls it the Pincer Pokémon, gives it the Chop specialty, and lists Bright as its ideal habitat. The gift list runs to Lots of nature, Metal stuff, Wooden stuff, Hard stuff and Exercise.\n\nMetal stuff and Hard stuff overlap, so one metal tool covers both tags. Exercise is what separates this record from the plant species on the same patch, because it wants something to play with rather than something to look at.\n\nScyther, the smaller form, shares four of the five tags. Both want Wooden stuff, Hard stuff, Exercise and Lots of nature, and Scyther adds Nice breezes where Scizor adds Metal stuff, so a prepared chest covers the pair.\n\nThe location list is the part worth checking first. Scizor is listed only in Palette Town and Cloud Island, while Scyther is listed across all six base regions. If you have been rebuilding the same grass patch in the Withered Wastelands without a result, that difference is the likely reason.\n\nBright is also worth taking at face value. The habitat description already gives shaded grass that stays cool, so an open patch suits the ideal habitat rather than a crowded one.',
    steps: [
      'Craft four Tall Grass and place them as the Tree-shaded tall grass habitat.',
      'Keep the patch bright, because the Scizor record lists Bright as its ideal habitat.',
      'Hand over a metal tool, which covers the Metal stuff and Hard stuff tags together.',
      'Add a play object, since Exercise appears on the record and nothing else covers it.',
      'Prepare for Scyther as well, because the two forms share most of the same gift tags.',
      'Travel to Palette Town or Cloud Island if the patch in your home region stays empty, since Scizor is only listed there.',
    ],
    recommended_setup: [
      'A Tree-shaded tall grass habitat built from four Tall Grass.',
      'A metal tool and a wooden item for the Metal stuff and Wooden stuff tags.',
      'A play object for the Exercise tag.',
      'A chest shared with Scyther, since the two forms share four of five gift tags.',
    ],
    common_mistakes: [
      'Rebuilding the patch in every region, when the record only lists Scizor in Palette Town and Cloud Island.',
      'Bringing only food, since the record asks for metal, wood and exercise rather than anything edible.',
      'Leaving the patch in shadow, when the ideal habitat on the record is Bright.',
      'Waiting on an evolved form to appear, since Scizor is listed as Common in its own right.',
    ],
    faqs: [
      {
        question: 'How do I befriend Scizor in Pokemon Pokopia?',
        answer:
          'Build the Tree-shaded tall grass habitat from four Tall Grass, keep it bright, and gift metal, wooden, hard and exercise items to Scizor.',
      },
      {
        question: 'Where does Scizor appear?',
        answer:
          'The record lists Scizor in the Tree-shaded tall grass habitat and only in Palette Town and Cloud Island, unlike Scyther, which spans all six base regions.',
      },
      {
        question: 'Is Scizor rare?',
        answer:
          'It is listed as Common in the tree-shaded patch, the same patch where Scyther is also listed as Common, so the two forms share the habitat.',
      },
      {
        question: 'What does Scizor want as gifts?',
        answer:
          'Lots of nature, Metal stuff, Wooden stuff, Hard stuff and Exercise. One metal tool and one play object cover four of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Scizor, Scyther and the Tree-shaded tall grass habitat.',
    sources: [
      serebiiRecord('scizor', 'Scizor'),
      serebiiRecord('scyther', 'Scyther'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['scizor', 'scyther', 'bellsprout', 'skwovet', 'pinsir', 'heracross'],
    related_habitat_slugs: ['tree-shaded-tall-grass'],
    confirmed_context: [
      'The community Pokédex record for Scizor lists the classification as Pincer Pokémon, the specialty as Chop, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of nature, Metal stuff, Wooden stuff, Hard stuff and Exercise.',
      'The Habitat Dex record for the Tree-shaded tall grass habitat lists its requirement as four Tall Grass and names Scyther, Scizor, Pinsir, Bellsprout, Skwovet and Heracross as its visitors.',
      'The community Pokédex locations field for Scizor lists Palette Town and Cloud Island, while the same field for Scyther lists all six base regions.',
      'The community Pokédex record for Scyther lists the specialty as Chop, the ideal habitat as Bright and the favourites as Lots of nature, Nice breezes, Wooden stuff, Sharp stuff and Exercise.',
      'The community guide that lists every Pokémon gives Scizor the Tree-shaded tall grass habitat and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The location lists are taken as recorded, and the page does not explain why Scizor and Scyther differ in region coverage.',
      'The gift tags overlap between species, so the page treats them as tags on a single gift rather than as separate required items.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Scizor, Scyther and the Tree-shaded tall grass habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ----------------------------------------------------------------- Cramorant

guides.push(
  makeGuide({
    id: 'guid351',
    title: 'How to Befriend Cramorant in Pokemon Pokopia',
    slug: 'how-to-befriend-cramorant-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend cramorant',
    seo_title: 'How to Befriend Cramorant in Pokemon Pokopia',
    seo_description:
      'Cramorant visits the Hydrated tall grass habitat in Pokemon Pokopia. Here is the build cost, the residents of that patch and the gift list.',
    image_alt:
      'Cramorant guide illustration: a long-necked bird Pokémon standing in wet grass beside the water',
    answer:
      'Cramorant in Pokemon Pokopia visits the Hydrated tall grass habitat, so plant four Tall Grass and offer breezy, wet, slender and food gifts to it.',
    content:
      'Cramorant has a full-day window and no weather gate, which makes it easier to plan than most species on this list. The Hydrated tall grass habitat records the visit at morning, day, evening and night, in sun, cloud and rain.\n\nThe habitat itself asks for four Tall Grass, the same cost as several cheaper patches, and its description calls it tall grass along the water edge, thriving because of the abundance of water.\n\nThat patch holds the water starter line. Squirtle and Sliggoo are listed as Common, Wartortle as Rare and Blastoise as Very Rare, with Cramorant sitting among them as Common. A family line and a gull in one four-grass habitat.\n\nThe Cramorant record gives the classification Gulp Pokémon, the specialties Fly and Water, and Humid as the ideal habitat. Its gift list is Nice breezes, Lots of water, Ocean vibes, Slender objects and Looks like food.\n\nNice breezes and Ocean vibes are both open-air and water tags, so a wide patch with a water feature in view reads across three of them at once. Slender objects is the specific one: a thin rod, a pole or a length of pipe.\n\nLocations are the catch. Cramorant is listed only in Palette Town and Cloud Island, even though the habitat recipe itself has been in the game since the start. The base regions are where the water starters live, and the gull is not listed among them.\n\nBecause the record carries a visit time of morning, day, evening and night with sun, cloud and rain, there is no reason to wait for nightfall or for a dry spell before checking the patch.',
    steps: [
      'Craft four Tall Grass and place them along the water edge as the Hydrated tall grass habitat.',
      'Leave the patch open to the air, because Nice breezes and Ocean vibes are both on the gift list.',
      'Set a slender object inside the habitat, since Slender objects is the tag nothing else covers.',
      'Add a food item as well, because Looks like food appears on the record next to the three open-air tags.',
      'Keep water running through the patch to match the Humid ideal habitat.',
      'Check Palette Town and Cloud Island if the patch in your own region stays empty, since Cramorant is only listed there.',
    ],
    recommended_setup: [
      'A Hydrated tall grass habitat built from four Tall Grass.',
      'A slender rod or pipe kept in the chest for the Slender objects tag.',
      'A food item for the Looks like food tag.',
      'An open view across the water, which covers Nice breezes and Ocean vibes together.',
    ],
    common_mistakes: [
      'Building the patch in your home region and giving up when the gull does not appear, since the record limits Cramorant to two regions.',
      'Sealing the habitat in, when two of the five gift tags are about open air and views.',
      'Gifting only water and skipping the slender object, which is the only tag with no substitute.',
      'Waiting for a specific weather type, since the habitat record lists sun, cloud and rain for the visit.',
    ],
    faqs: [
      {
        question: 'How do I befriend Cramorant in Pokemon Pokopia?',
        answer:
          'Build the Hydrated tall grass habitat from four Tall Grass near open water, and gift breezy, wet, slender and food items to Cramorant.',
      },
      {
        question: 'Does Cramoront need a particular time of day?',
        answer:
          'No. The habitat record lists the visit at morning, day, evening and night, in sun, cloud and rain, so any check of the patch will do.',
      },
      {
        question: 'Which Pokémon share the Cramorant habitat?',
        answer:
          'Squirtle and Sliggoo as Common, Wartortle as Rare and Blastoise as Very Rare, so the patch also covers the water starter line.',
      },
      {
        question: 'What does Cramorant want as gifts?',
        answer:
          'Nice breezes, Lots of water, Ocean vibes, Slender objects and Looks like food. One slender object and one food item cover the two specific tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Cramorant and the Hydrated tall grass habitat.',
    sources: [
      serebiiRecord('cramorant', 'Cramorant'),
      serebiiRecord('squirtle', 'Squirtle'),
      serebiiRecord('wartortle', 'Wartortle'),
      serebiiRecord('blastoise', 'Blastoise'),
      serebiiRecord('sliggoo', 'Sliggoo'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['cramorant', 'squirtle', 'wartortle', 'blastoise', 'sliggoo'],
    related_habitat_slugs: ['hydrated-tall-grass'],
    confirmed_context: [
      'The community Pokédex record for Cramorant lists the classification as Gulp Pokémon, the specialty as Fly and Water, the ideal habitat as Humid, the rarity as Common, and the favourites as Nice breezes, Lots of water, Ocean vibes, Slender objects and Looks like food.',
      'The Habitat Dex record for the Hydrated tall grass habitat lists its requirement as four Tall Grass and describes it as tall grass along the water edge that thrives because of an abundance of water.',
      'The same habitat record lists Squirtle, Sliggoo, Blastoise, Cramorant and Wartortle as its visitors, with a visit recorded at morning, day, evening and night in sun, cloud and rain for each of them.',
      'The community Pokédex locations field for Cramorant lists Palette Town and Cloud Island.',
      'The community guide that lists every Pokémon gives Cramorant the Hydrated tall grass habitat and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The habitat record gives a time and weather range but no visit probability, so the page does not claim the gull will appear on every check.',
      'The location restriction is reported as recorded, and the page does not explain why the gull is listed in two regions while the starters are listed in all six.',
      'The record does not state how the Fly and Water specialties affect the visit, so the page reports them and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Cramorant and the Hydrated tall grass habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ---------------------------------------------------------------- Farfetch'd

guides.push(
  makeGuide({
    id: 'guid352',
    title: "How to Befriend Farfetch'd in Pokemon Pokopia",
    slug: 'how-to-befriend-farfetchd-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend farfetchd',
    seo_title: "How to Befriend Farfetch'd in Pokemon Pokopia",
    seo_description:
      "Farfetch'd visits the All packed up habitat in Pokemon Pokopia. Here is what the cart and cardboard boxes cost and what the duck wants as gifts.",
    image_alt:
      "Farfetch'd guide illustration: a duck Pokémon with a plant stalk standing on a cart stacked with cardboard boxes",
    answer:
      "Farfetch'd in Pokemon Pokopia visits the All packed up habitat, so stack two Cardboard boxes on a Cart and offer soft, wooden and slender gifts to it.",
    content:
      "Farfetch'd is the rare case where the habitat is a piece of furniture rather than a patch of nature. The All packed up habitat asks for one Cart and two Cardboard boxes, and its description explains the idea plainly: pack some cardboard boxes full of stuff and stack them on a cart.\n\nThe species record gives the classification Wild Duck Pokémon, the specialties Chop and Build, and Warm as its ideal habitat. The gift list runs to Soft stuff, Nice breezes, Wooden stuff, Slender objects and Exercise.\n\nChop and Build are the pair that matters for the habitat itself. The habitat is a construction of boxes on a cart, and the duck wants an axe on the ground next to it.\n\nCo-residents are the two sumo types. Makuhita is listed as Common in the same habitat and Hariyama as Rare, so the cart doubles as a place to put a Bludzoning body if you have not found one elsewhere.\n\nNice breezes and Soft stuff are the two tags that ask for the habitat to feel like a room rather than a construction site. One soft furnishing in the corner and an open side to the weather covers both.\n\nThe sumo pair is worth noting here as well, because Makuhita and Hariyama ask for Exercise, Construction, Fabric, Round stuff and Rides. The same cart that answers the duck's Exercise tag also carries one of those two gift lists.\n\nThe location list covers all six base regions, which makes Farfetch'd one of the species that can be completed early rather than late.\n\nNothing in the habitat record restricts the visit to a time of day or a weather type, so the cart can be built whenever the materials are ready and then left standing without any upkeep.",
    steps: [
      'Craft one Cart and two Cardboard boxes, the two items the All packed up habitat asks for.',
      'Stack the boxes on the cart as the habitat description instructs.',
      'Place an axe in reach of the habitat, because Chop is one of the two specialties on the record.',
      'Hand over a soft item and a slender one, covering Soft stuff and Slender objects with two gifts.',
      'Use the same spot for Makuhita or Hariyama, since the habitat record lists them as Common and Rare visitors.',
      'Keep the area warm and open, since the record lists Warm as the ideal habitat for the duck.',
    ],
    recommended_setup: [
      'An All packed up habitat built from one Cart and two Cardboard boxes.',
      'An axe placed beside the cart, matching the Chop specialty.',
      'A soft item and a slender item for the two specific gift tags.',
      'A clear path around the cart, since the ideal habitat on the record is Warm rather than shaded.',
    ],
    common_mistakes: [
      'Building a nature habitat for a species that the record places on a cart.',
      'Leaving out Exercise, which is on the gift list and is easy to miss behind the wood and soft items.',
      'Expecting a time-of-day window, because the habitat record lists none for this patch.',
      'Overfilling the boxes, since the record does not ask for anything inside them.',
    ],
    faqs: [
      {
        question: "How do I befriend Farfetch'd in Pokemon Pokopia?",
        answer:
          'Build the All packed up habitat from one Cart and two Cardboard boxes, keep an axe beside it, and gift soft, wooden, slender and exercise items.',
      },
      {
        question: 'Where does Farfetchd appear?',
        answer:
          "The record lists Farfetch'd in the All packed up habitat and in all six base regions, from the Withered Wastelands to Cloud Island.",
      },
      {
        question: 'Is Farfetchd rare?',
        answer:
          "It is listed as Common in the All packed up habitat, alongside Makuhita as Common and Hariyama as Rare.",
      },
      {
        question: 'What does Farfetchd want as gifts?',
        answer:
          'Soft stuff, Nice breezes, Wooden stuff, Slender objects and Exercise. One soft object, one pole and a toy cover four of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Farfetch\'d and the All packed up habitat.',
    sources: [
      serebiiRecord('farfetchd', "Farfetch'd"),
      serebiiRecord('makuhita', 'Makuhita'),
      serebiiRecord('hariyama', 'Hariyama'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['farfetchd', 'makuhita', 'hariyama'],
    related_habitat_slugs: ['all-packed-up'],
    confirmed_context: [
      "The community Pokédex record for Farfetch'd lists the classification as Wild Duck Pokémon, the specialty as Chop and Build, the ideal habitat as Warm, the rarity as Common, and the favourites as Soft stuff, Nice breezes, Wooden stuff, Slender objects and Exercise.",
      'The Habitat Dex record for the All packed up habitat lists its requirement as one Cart and two Cardboard boxes and describes the patch as cardboard boxes full of stuff stacked on a cart.',
      'The same habitat record lists Farfetch\'d as Common, Makuhita as Common and Hariyama as Rare.',
      "The community Pokédex locations field for Farfetch'd lists all six base regions, from the Withered Wastelands through to Cloud Island.",
      'The community guide that lists every Pokémon gives Farfetch\'d the All packed up habitat and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The habitat record lists no time-of-day or weather restriction, which is reported as an absence in the record.',
      'The record does not state how the Chop and Build specialties affect the visit, so the page reports them and stops there.',
    ],
    source_notes: [
      "The Pokédex and Habitat Dex records for Farfetch'd, Makuhita and Hariyama were read on December 18, 2026 and are rewritten here in Pokopia Portal words.",
    ],
  }),
)

// ------------------------------------------------------------------ Minccino

guides.push(
  makeGuide({
    id: 'guid353',
    title: 'How to Befriend Minccino in Pokemon Pokopia',
    slug: 'how-to-befriend-minccino-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend minccino',
    seo_title: 'How to Befriend Minccino in Pokemon Pokopia',
    seo_description:
      'Minccino visits the Changing area and the Private makeup stand in Pokemon Pokopia. Here is what each habitat costs and what the chinchilla wants.',
    image_alt:
      'Minccino guide illustration: a small chinchilla Pokémon beside a mirror in a partitioned dressing room',
    answer:
      'Minccino in Pokemon Pokopia visits the Changing area and the Private makeup stand, so build a closet and mirror, then offer soft and fabric gifts to it.',
    content:
      'Minccino is the one species in the base game with two habitats in the same corner of the region, and the second one also holds its evolution.\n\nThe Changing area is built from a Plain closet and a Large mirror. Its description sells it as a place to give your look a once-over and become your ideal self, and Minccino is the only species the habitat record lists there.\n\nThe Private makeup stand costs two Wooden partitions and one Plain closet. It is described as a partition that keeps prying eyes away before you are ready for the public, and it holds Minccino as Common and Cinccino as Rare.\n\nThat second habitat is the better target, because one build covers both stages of the line.\n\nThe species record gives the classification Chinchilla Pokémon, the specialty Gather, and Bright as the ideal habitat. The gift list is Soft stuff, Fabric, Rides, Cute stuff and Cleanliness.\n\nGather is the specialty to keep in mind, and Rides is the hardest of the five to satisfy in the base game, because a ride is furniture you build rather than something you find. Cleanliness points the other way, towards a tidy patch with nothing stored in the open.\n\nThe two habitats lean the same way, both about getting ready away from an audience. Built side by side they cost three Plain closets in total, since each one needs a closet of its own.\n\nCinccino carries the same five gift tags and the same Bright ideal habitat, so a stock prepared for Minccino works unchanged for the evolution. The two records differ in specialty, with Cinccino adding Recycle, and in rarity, where Cinccino is Rare.\n\nNeither habitat record lists a time-of-day or a weather restriction, so both can be built once and then left standing without any upkeep.',
    steps: [
      'Build the Private makeup stand from two Wooden partitions and one Plain closet, since that habitat also holds Cinccino.',
      'Place a Plain closet and a Large mirror as the Changing area if you want the second route.',
      'Keep the partition bright inside, because the Minccino record lists Bright as its ideal habitat.',
      'Set out a soft item and a cute item, covering Soft stuff and Cute stuff in one trip.',
      'Find a ride or something to sit on, because Rides is on the record and nothing else covers it.',
      'Leave the floor of the habitat clear, since Cleanliness is one of the five gift tags.',
    ],
    recommended_setup: [
      'A Private makeup stand built from two Wooden partitions and one Plain closet.',
      'A Changing area of one Plain closet and one Large mirror as the second route.',
      'Soft and cute items kept together for the Soft stuff and Cute stuff tags.',
      'A ride or seated furniture for the Rides tag, which the base region does not hand out.',
    ],
    common_mistakes: [
      'Building only the Changing area, when the Private makeup stand covers Minccino and Cinccino together.',
      'Leaving the storage chest open inside the habitat, which works against the Cleanliness tag.',
      'Skipping Fabric, because it is easy to pass over when the other four tags have obvious objects.',
      'Assuming Cinccino needs a different gift set, when the two records list the same five tags.',
    ],
    faqs: [
      {
        question: 'How do I befriend Minccino in Pokemon Pokopia?',
        answer:
          'Build the Private makeup stand from two Wooden partitions and one Plain closet, keep it bright and tidy, and gift soft, fabric, cute and ride items.',
      },
      {
        question: 'Which Minccino habitat is cheaper?',
        answer:
          'The Changing area needs a Plain closet and a Large mirror. The Private makeup stand needs two Wooden partitions and a Plain closet, but it also holds Cinccino.',
      },
      {
        question: 'Can I get Minccino and Cinccino with one build?',
        answer:
          'Yes. The habitat record lists Minccino as Common and Cinccino as Rare in the Private makeup stand, and the two records share the same gift tags.',
      },
      {
        question: 'Where can Minccino be found?',
        answer:
          'The record lists Minccino in all six base regions, from the Withered Wastelands through to Cloud Island.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Minccino, Cinccino and their two habitats.',
    sources: [
      serebiiRecord('minccino', 'Minccino'),
      serebiiRecord('cinccino', 'Cinccino'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['minccino', 'cinccino'],
    related_habitat_slugs: ['changing-area', 'private-makeup-stand'],
    confirmed_context: [
      'The community Pokédex record for Minccino lists the classification as Chinchilla Pokémon, the specialty as Gather, the ideal habitat as Bright, the rarity as Common, and the favourites as Soft stuff, Fabric, Rides, Cute stuff and Cleanliness.',
      'The Habitat Dex record for the Changing area lists its requirement as one Plain closet and one Large mirror and names Minccino as its only visitor.',
      'The Habitat Dex record for the Private makeup stand lists its requirement as two Wooden partitions and one Plain closet, with Minccino listed as Common and Cinccino as Rare.',
      'The community Pokédex record for Cinccino lists the specialty as Gather and Recycle, the ideal habitat as Bright, the rarity as Rare, and the same five gift tags as the Minccino record.',
      'The community guide that lists every Pokémon gives Minccino both habitats and a Common rarity, and gives Cinccino the Private makeup stand and a Rare rarity.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not name a source for Fabric or Rides in the base region, and the page says so rather than guessing where they come from.',
      'The two habitats sit close together in the region list, and the page does not claim they are adjacent on the island.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Minccino, Cinccino, the Changing area and the Private makeup stand were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// --------------------------------------------------------------------- Magby

guides.push(
  makeGuide({
    id: 'guid354',
    title: 'How to Befriend Magby in Pokemon Pokopia',
    slug: 'how-to-befriend-magby-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend magby',
    seo_title: 'How to Befriend Magby in Pokemon Pokopia',
    seo_description:
      'Magby visits the Pretty flower bed in Pokemon Pokopia. Here is what the wildflowers cost, who else visits and what the little fire lizard wants.',
    image_alt:
      'Magby guide illustration: a small orange lizard with a flame on its head in a bed of wildflowers',
    answer:
      'Magby in Pokemon Pokopia visits the Pretty flower bed, so plant four Wildflowers and offer it fire, stone, watching, cute and wobbly gifts when it visits.',
    content:
      'The Pretty flower bed is four Wildflowers, and it is the busiest patch in the base region. Six species share it, and two of them arrive on a schedule worth knowing before you spend a Wildflower.\n\nPidgey, Combee, Eevee and Magby are all listed as Common, and all four are recorded at morning, day, evening and night in sun, cloud and rain. Hoothoot is listed at night only, and Pidgeotto is listed Rare for morning, day and evening.\n\nSo a flower bed left standing will see most of its residents on an ordinary check, and the two exceptions need their own timing.\n\nThe Magby record calls it the Live Coal Pokémon, gives it the Burn specialty, and lists Warm as its ideal habitat. The gift list is Lots of fire, Stone stuff, Watching stuff, Cute stuff and Wobbly stuff.\n\nLots of fire is the tag that drives the list, and a fire object placed in the bed covers it. Stone stuff needs a second object, so two gifts cover two tags.\n\nThe Burn specialty is the other half of the picture. It marks Magby as a species that works with heat, which suits a Wildflower bed better than the cooler habitats in the region, and it is the reason the ideal habitat on the record is Warm rather than Humid.\n\nWobbly stuff is the awkward one to source, and Watching stuff suggests the patch should hold something to observe rather than only something to smell.\n\nThe birds on the same patch are worth a second look before you spend the flowers. Pidgey wants play spaces, Pidgeotto wants food, Hoothoot wants fabric, and Eevee wants letters and words, so one shared chest answers a good deal for the patch.\n\nLocations are narrow. Magby is listed for Palette Town and Cloud Island only, the same restriction the record gives the other starters in this habitat.',
    steps: [
      'Craft four Wildflowers and place them as the Pretty flower bed habitat.',
      'Keep the patch warm, because the Magby record lists Warm as its ideal habitat.',
      'Place a fire object inside the bed, since Lots of fire is the first tag on the record.',
      'Add a stone as well, because Stone stuff is a separate tag and needs a separate object.',
      'Check the bed at night for Hoothoot, which the habitat record lists only at night.',
      'Return in the morning, day or evening for Pidgeotto, which the record lists Rare in those three periods only.',
    ],
    recommended_setup: [
      'A Pretty flower bed built from four Wildflowers.',
      'A fire object placed inside the bed for the Lots of fire tag.',
      'A stone and a cute item for the Stone stuff and Cute stuff tags.',
      'A wobbly object kept aside, since that tag has no obvious stand-in on the list.',
    ],
    common_mistakes: [
      'Reading the bed as a night-time patch, when four of its six residents visit at all four times of day.',
      'Leaving out the fire object because the habitat is a flower bed, which works against the first gift tag.',
      'Searching for Pidgeotto in the evening after the sun goes down, when the record limits it to the daylight periods.',
      'Building the bed in a home region, since Magby is only listed in Palette Town and Cloud Island.',
    ],
    faqs: [
      {
        question: 'How do I befriend Magby in Pokemon Pokopia?',
        answer:
          'Build the Pretty flower bed from four Wildflowers, keep it warm, place a fire object in it, and gift fire, stone, watching and cute items.',
      },
      {
        question: 'What time of day does Magby visit?',
        answer:
          'The habitat record lists Magby at morning, day, evening and night in sun, cloud and rain, so there is no window to wait for.',
      },
      {
        question: 'Which Pokemon share the Magby habitat?',
        answer:
          'Pidgey, Combee and Eevee as Common at all four times of day, Hoothoot as Common at night only, and Pidgeotto as Rare in the daytime periods.',
      },
      {
        question: 'What does Magby want as gifts?',
        answer:
          'Lots of fire, Stone stuff, Watching stuff, Cute stuff and Wobbly stuff. A fire object, a stone and a toy cover three of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Magby and the Pretty flower bed.',
    sources: [
      serebiiRecord('magby', 'Magby'),
      serebiiRecord('pidgey', 'Pidgey'),
      serebiiRecord('pidgeotto', 'Pidgeotto'),
      serebiiRecord('pidgeot', 'Pidgeot'),
      serebiiRecord('hoothoot', 'Hoothoot'),
      serebiiRecord('combee', 'Combee'),
      serebiiRecord('eevee', 'Eevee'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['magby', 'pidgey', 'pidgeotto', 'pidgeot', 'hoothoot', 'combee', 'eevee'],
    related_habitat_slugs: ['pretty-flower-bed'],
    confirmed_context: [
      'The community Pokédex record for Magby lists the classification as Live Coal Pokémon, the specialty as Burn, the ideal habitat as Warm, the rarity as Common, and the favourites as Lots of fire, Stone stuff, Watching stuff, Cute stuff and Wobbly stuff.',
      'The Habitat Dex record for the Pretty flower bed lists its requirement as four Wildflowers and describes the patch as a beautiful bed of wildflowers with a faint, sweet aroma.',
      'The same habitat record lists Pidgey, Combee, Eevee and Magby as Common at morning, day, evening and night in sun, cloud and rain, Hoothoot as Common at night in the same weather, and Pidgeotto as Rare at morning, day and evening.',
      'The community Pokédex locations field for Magby lists Palette Town and Cloud Island.',
      'The community guide that lists every Pokémon gives Magby the Pretty flower bed and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The habitat record gives time and weather ranges but no visit probability, so the page does not claim Magby appears on every check.',
      'The gift tags are treated as tags on gifts, and the record does not state how many items have to be handed over or in what order.',
      'The record does not name sources for the Wobbly stuff and Watching stuff tags, and the page does not guess where they come from.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Magby and the Pretty flower bed were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Skwovet

guides.push(
  makeGuide({
    id: 'guid355',
    title: 'How to Befriend Skwovet in Pokemon Pokopia',
    slug: 'how-to-befriend-skwovet-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend skwovet',
    seo_title: 'How to Befriend Skwovet in Pokemon Pokopia',
    seo_description:
      'Skwovet visits the Tree-shaded tall grass habitat in Pokemon Pokopia. Here is the build cost, the residents of that patch and the gift list.',
    image_alt:
      'Skwovet guide illustration: a small squirrel Pokémon peeking out of a shaded patch of tall grass',
    answer:
      'Skwovet in Pokemon Pokopia visits the Tree-shaded tall grass habitat, so plant four Tall Grass and offer soft, wooden, food and round gifts to it.',
    content:
      "Skwovet shares the Tree-shaded tall grass patch with Scyther, Scizor, Bellsprout, Pinsir and Heracross, and it is one of the two Common entries there.\n\nThe habitat costs four Tall Grass and nothing else. Its description says the shade keeps the grass cool even in the midday sun, and that Pokémon might stop by to relax.\n\nThe species record gives the classification Cheeky Pokémon, the specialties Search and Hype, and Warm as its ideal habitat. The gift list is Soft stuff, Wooden stuff, Watching stuff, Looks like food and Round stuff.\n\nSearch and Hype together is unusual. The Search specialty marks it as a finder, and Hype asks for something entertaining, so a moving or noisy object suits it better than a decorative one.\n\nRound stuff and Looks like food point at the same objects from two directions, so a ball of food or a food-shaped toy covers both tags with a single gift. Wooden stuff and Soft stuff need different objects.\n\nThe other residents have their own appetites. Scizor wants metal, Heracross wants food, Pinsir wants sharp objects and Bellsprout wants dirt, so a shared chest for the patch covers more species than one built for Skwovet alone.\n\nUnlike Scyther and Bellsprout, Skwovet is only listed for Palette Town and Cloud Island. The tree-shaded patch has been in the game from the start, so this is a location restriction rather than a DLC one.\n\nWarm is the ideal habitat on the record, which argues for leaving the shaded grass open rather than roofing it over. The tree-shaded patch also sits near the start of the region list, so it is one of the first habitats a new island can put up.\n\nNo time-of-day or weather restriction appears in the habitat record for this patch, so there is no window to wait for and no reason to rebuild it for the weather.",
    steps: [
      'Craft four Tall Grass and place them as the Tree-shaded tall grass habitat.',
      'Expect company, since Scyther, Scizor, Bellsprout, Pinsir and Heracross share the patch with Skwovet.',
      'Hand over a food item that is also round, covering Looks like food and Round stuff in one gift.',
      'Add a wooden object and a soft object, since those two tags need separate items.',
      'Put something moving in the habitat, because the Search and Hype specialties point at an entertainer.',
      'Travel to Palette Town or Cloud Island if the patch in your own region stays empty.',
    ],
    recommended_setup: [
      'A Tree-shaded tall grass habitat built from four Tall Grass.',
      'A round food item for the Looks like food and Round stuff tags.',
      'A wooden object and a soft object kept in one chest.',
      'A noisy or moving object, since the record pairs Search with Hype.',
    ],
    common_mistakes: [
      'Choosing a habitat for the wrong specialty, since this record pairs Search with Hype rather than listing one of them.',
      'Gifting a plain round object and missing the Looks like food half of the same tag.',
      'Rebuilding the patch across every region, since the record limits Skwovet to two of them.',
      'Waiting for a weather change, because the habitat record lists no time or weather restriction.',
    ],
    faqs: [
      {
        question: 'How do I befriend Skwovet in Pokemon Pokopia?',
        answer:
          'Build the Tree-shaded tall grass habitat from four Tall Grass and gift soft, wooden, watching, food and round items, with something moving inside.',
      },
      {
        question: 'Which Pokemon share the Skwovet habitat?',
        answer:
          'Scyther, Scizor, Bellsprout and Skwovet are listed as Common there, and Pinsir and Heracross turn up Rare on the same patch.',
      },
      {
        question: 'Is Skwovet rare?',
        answer:
          'It is listed as Common in the tree-shaded patch, and the community guide that lists every Pokémon gives it the same habitat and rarity.',
      },
      {
        question: 'What does Skwovet want as gifts?',
        answer:
          'Soft stuff, Wooden stuff, Watching stuff, Looks like food and Round stuff. One round food item covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Skwovet and the Tree-shaded tall grass habitat.',
    sources: [
      serebiiRecord('skwovet', 'Skwovet'),
      serebiiRecord('scyther', 'Scyther'),
      serebiiRecord('scizor', 'Scizor'),
      serebiiRecord('bellsprout', 'Bellsprout'),
      serebiiRecord('pinsir', 'Pinsir'),
      serebiiRecord('heracross', 'Heracross'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['skwovet', 'scyther', 'scizor', 'bellsprout', 'pinsir', 'heracross'],
    related_habitat_slugs: ['tree-shaded-tall-grass'],
    confirmed_context: [
      'The community Pokédex record for Skwovet lists the classification as Cheeky Pokémon, the specialty as Search and Hype, the ideal habitat as Warm, the rarity as Common, and the favourites as Soft stuff, Wooden stuff, Watching stuff, Looks like food and Round stuff.',
      'The Habitat Dex record for the Tree-shaded tall grass habitat lists its requirement as four Tall Grass and describes the patch as shaded tall grass that stays cool in the midday sun.',
      'The same habitat record lists Scyther, Scizor, Pinsir, Bellsprout, Skwovet and Heracross as the species that visit it.',
      'The community Pokédex locations field for Skwovet lists Palette Town and Cloud Island.',
      'The community guide that lists every Pokémon gives Skwovet the Tree-shaded tall grass habitat and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Search and Hype specialties change the visit, so the page reports them and suggests a use without stating a rule.',
      'The habitat record lists no time-of-day or weather restriction for this patch, which is reported as an absence in the record.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Skwovet and the Tree-shaded tall grass habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ---------------------------------------------------------------- Corvisquire

guides.push(
  makeGuide({
    id: 'guid356',
    title: 'How to Befriend Corvisquire in Pokemon Pokopia',
    slug: 'how-to-befriend-corvisquire-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend corvisquire',
    seo_title: 'How to Befriend Corvisquire in Pokemon Pokopia',
    seo_description:
      'Corvisquire visits the Elevated pink tall grass habitat in Pokemon Pokopia. Here is the build cost, the four bird species on that patch and the gifts.',
    image_alt:
      'Corvisquire guide illustration: a crow Pokémon perched on pink tall grass above the clouds',
    answer:
      'Corvisquire in Pokemon Pokopia visits the Elevated pink tall grass habitat, so plant four Pink tall grass and offer breezy, shiny and container gifts to it.',
    content:
      'The bird line in the pink grass is the only place in the base game where three forms of one family sit in the same four-tile patch, and the fourth is close behind.\n\nThe Elevated pink tall grass habitat asks for four Pink tall grass. Its description says the grass comes from way above the clouds, and that even strong winds cannot stop it growing.\n\nCorvisquire and Wattrel are listed as Common, Kilowattrel as Rare and Corviknight as Very Rare. The three rarer entries are the ones worth planning around.\n\nThe Corvisquire record calls it the Raven Pokémon, gives it the Chop specialty, and lists Bright as its ideal habitat. The gift list is Nice breezes, Shiny stuff, Containers, Slender objects and Wooden stuff.\n\nContainers and Slender objects pair well, since a slim case or a narrow tube covers both. A second object with a reflective finish covers Shiny stuff as well.\n\nNice breezes asks for exposure, so the patch is worth leaving open rather than hemmed in with neighbouring furniture.\n\nThe two rarer birds need nothing extra to construct. Kilowattrel sits in the same patch on the same four Pink tall grass, so there is no second build between the two forms, only time.\n\nChop is the specialty on the record, and the family around it shares it. Kilowattrel adds Generate, which asks for a source of power in the habitat rather than another gift for the bird.\n\nAll four species sit in the same habitat, which makes this a rare case where one build covers a whole evolution line. The locations field lists Corvisquire across all six base regions, so the line can be completed without opening the basin.\n\nNeither the habitat record nor the species record restricts the visit by time of day or by weather, so the patch can be checked whenever the island is next visited.',
    steps: [
      'Craft four Pink tall grass and place them as the Elevated pink tall grass habitat.',
      'Leave the patch open on the exposed side, because Nice breezes is the first gift tag.',
      'Hand over a narrow container, which covers the Containers and Slender objects tags together.',
      'Add a polished object for the Shiny stuff tag, since nothing else in the list is reflective.',
      'Put a wooden item in the habitat as well, because Wooden stuff is the fifth tag on the record.',
      'Keep the same patch for the rest of the line, since Wattrel, Kilowattrel and Corviknight are all listed here.',
    ],
    recommended_setup: [
      'An Elevated pink tall grass habitat built from four Pink tall grass.',
      'A slim container or case for the Containers and Slender objects tags.',
      'A polished item for the Shiny stuff tag.',
      'A wooden object and an axe, since the record lists the Chop specialty and Wooden stuff.',
    ],
    common_mistakes: [
      'Building one patch per bird, when a single habitat holds all four forms of the line.',
      'Surrounding the grass with other furniture, which works against the Nice breezes tag.',
      'Gifting a plain box, which covers Containers but misses the Slender objects half.',
      'Expecting the evolved forms early, since the record marks Kilowattrel Rare and Corviknight Very Rare.',
    ],
    faqs: [
      {
        question: 'How do I befriend Corvisquire in Pokemon Pokopia?',
        answer:
          'Build the Elevated pink tall grass habitat from four Pink tall grass, leave it exposed, and gift breezy, shiny, container, slender and wooden items.',
      },
      {
        question: 'Which birds share the Corvisquire habitat?',
        answer:
          'Wattrel as Common alongside Corvisquire, then Kilowattrel as Rare and Corviknight as Very Rare, all on the same patch of pink grass.',
      },
      {
        question: 'Is Corvisquire rare?',
        answer:
          'It is listed as Common in the Elevated pink tall grass habitat, and the locations field covers all six base regions.',
      },
      {
        question: 'What does Corvisquire want as gifts?',
        answer:
          'Nice breezes, Shiny stuff, Containers, Slender objects and Wooden stuff. One narrow case and one polished item cover three of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Corvisquire, Wattrel, Kilowattrel and Corviknight.',
    sources: [
      serebiiRecord('corvisquire', 'Corvisquire'),
      serebiiRecord('wattrel', 'Wattrel'),
      serebiiRecord('kilowattrel', 'Kilowattrel'),
      serebiiRecord('corviknight', 'Corviknight'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['corvisquire', 'wattrel', 'kilowattrel', 'corviknight'],
    related_habitat_slugs: ['elevated-pink-tall-grass'],
    confirmed_context: [
      'The community Pokédex record for Corvisquire lists the classification as Raven Pokémon, the specialty as Chop, the ideal habitat as Bright, the rarity as Common, and the favourites as Nice breezes, Shiny stuff, Containers, Slender objects and Wooden stuff.',
      'The Habitat Dex record for the Elevated pink tall grass habitat lists its requirement as four Pink tall grass and describes the patch as tall pink grass from way above the clouds that even strong winds cannot stop growing.',
      'The same habitat record lists Corvisquire as Common, Wattrel as Common, Kilowattrel as Rare and Corviknight as Very Rare.',
      'The community Pokédex locations field for Corvisquire lists all six base regions, from the Withered Wastelands through to Cloud Island.',
      'The community guide that lists every Pokémon gives Corvisquire the Elevated pink tall grass habitat and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how rarity labels change the odds of a visit, so the page reports the labels and stops there.',
      'The gift tags are treated as tags on gifts, and the record does not state how many items must be handed over at once.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for the four crow species and the Elevated pink tall grass habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Wattrel

guides.push(
  makeGuide({
    id: 'guid357',
    title: 'How to Befriend Wattrel in Pokemon Pokopia',
    slug: 'how-to-befriend-wattrel-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend wattrel',
    seo_title: 'How to Befriend Wattrel in Pokemon Pokopia',
    seo_description:
      'Wattrel visits the Elevated pink tall grass habitat in Pokemon Pokopia. Here is the build cost, the four birds on that patch and the gift list.',
    image_alt:
      'Wattrel guide illustration: a small storm petrel Pokémon perched on pink tall grass above the clouds',
    answer:
      'Wattrel in Pokemon Pokopia visits the Elevated pink tall grass habitat, so plant four Pink tall grass and offer electronics, breezy and group gifts to it.',
    content:
      'Wattrel sits in the same four-tile patch as Corvisquire, and the gift list is the reason to build it for the small bird rather than for the raven.\n\nThe Elevated pink tall grass habitat asks for four Pink tall grass, described as grass from way above the clouds that even strong winds cannot stop.\n\nCorvisquire and Wattrel are both listed as Common, Kilowattrel as Rare and Corviknight as Very Rare, so the patch is busy even for the common entries.\n\nThe Wattrel record calls it the Storm Petrel Pokémon, gives it the Generate specialty, and lists Bright as its ideal habitat. The gift list is Electronics, Nice breezes, Ocean vibes, Gatherings and Complicated stuff.\n\nElectronics is the tag that carries the page. Nothing else on the record asks for it, so this is the one gift that has to be found rather than substituted, and Complicated stuff asks for something with moving parts or a busy surface.\n\nOcean vibes and Nice breezes are both weather tags, so an open patch near water with a view across the island covers them together.\n\nTwo of the five tags are about other Pokémon rather than objects. Gatherings asks for company, and the habitat is the place to gather them, which is worth considering before building next to a working station.\n\nCorvisquire shares the habitat and asks for Containers and Wooden stuff, so a chest prepared for the raven covers two of the tags on this list as well.\n\nThe locations field lists Wattrel across all six base regions, so the species is not tied to one corner of the island.\n\nGenerate is the specialty to keep in view when choosing the rest of the patch, since it marks the species as one that produces something while it is there.',
    steps: [
      'Craft four Pink tall grass and place them as the Elevated pink tall grass habitat.',
      'Set an electronic device inside the patch, since Electronics is the tag nothing else on the list covers.',
      'Give something complicated as well, because Complicated stuff asks for an object with moving parts.',
      'Leave the patch open to the sky, since Nice breezes and Ocean vibes are both on the gift list.',
      'Place a group of items near the habitat to answer the Gatherings tag.',
      'Keep the same patch for Corvisquire, Kilowattrel and Corviknight, which are all listed there.',
    ],
    recommended_setup: [
      'An Elevated pink tall grass habitat built from four Pink tall grass.',
      'An electronic device kept in the chest for the Electronics tag.',
      'A complicated object, meaning something mechanical rather than decorative.',
      'An exposed patch near water, covering the Nice breezes and Ocean vibes tags together.',
    ],
    common_mistakes: [
      'Substituting a shiny object for the electronics, since the record asks for Electronics specifically.',
      'Building the patch where it cannot be seen from outside, which works against two of the five tags.',
      'Placing a single item and expecting the Gatherings tag to be satisfied, since that tag asks for a group.',
      'Overlooking the evolved forms, since Kilowattrel and Corviknight are listed on the same patch.',
    ],
    faqs: [
      {
        question: 'How do I befriend Wattrel in Pokemon Pokopia?',
        answer:
          'Build the Elevated pink tall grass habitat from four Pink tall grass, keep it exposed near water, and gift electronics, complicated, group and weather items.',
      },
      {
        question: 'What is the hardest gift for Wattrel?',
        answer:
          'Electronics. The other four tags are covered by scenery or by ordinary objects, but the record does not name an easy source for a device.',
      },
      {
        question: 'Which birds share the Wattrel habitat?',
        answer:
          'Corvisquire as Common alongside Wattrel, then Kilowattrel as Rare and Corviknight as Very Rare on the same patch of pink grass.',
      },
      {
        question: 'Is Wattrel rare?',
        answer:
          'It is listed as Common in the Elevated pink tall grass habitat, and the locations field covers all six base regions.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Wattrel, Corvisquire, Kilowattrel and Corviknight.',
    sources: [
      serebiiRecord('wattrel', 'Wattrel'),
      serebiiRecord('corvisquire', 'Corvisquire'),
      serebiiRecord('kilowattrel', 'Kilowattrel'),
      serebiiRecord('corviknight', 'Corviknight'),
      sourceHabitatDex,
      sourceEveryPokemon,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia base game, community records read December 18, 2026',
    related_pokedex: ['wattrel', 'corvisquire', 'kilowattrel', 'corviknight'],
    related_habitat_slugs: ['elevated-pink-tall-grass'],
    confirmed_context: [
      'The community Pokédex record for Wattrel lists the classification as Storm Petrel Pokémon, the specialty as Generate, the ideal habitat as Bright, the rarity as Common, and the favourites as Electronics, Nice breezes, Ocean vibes, Gatherings and Complicated stuff.',
      'The Habitat Dex record for the Elevated pink tall grass habitat lists its requirement as four Pink tall grass and describes the patch as tall pink grass from way above the clouds.',
      'The same habitat record lists Corvisquire as Common, Wattrel as Common, Kilowattrel as Rare and Corviknight as Very Rare.',
      'The community Pokédex locations field for Wattrel lists all six base regions, from the Withered Wastelands through to Cloud Island.',
      'The community guide that lists every Pokémon gives Wattrel the Elevated pink tall grass habitat and a Common rarity, matching the Habitat Dex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not name a source for the Electronics and Complicated stuff tags, and the page does not guess where they come from.',
      'The record does not explain how the Generate specialty affects the visit, so the page reports it and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for the four crow species and the Elevated pink tall grass habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

release(guides)
