/**
 * Release script: fourteen species guides for the Dazzling Decorations roster
 * (Caterpie, Metapod, Doduo, Dodrio, Granbull, Delcatty, Grotle, Petilil,
 * Lilligant, Fennekin, Braixen, Delphox, Milcery, Alcremie) plus the
 * Cresselia page.
 *
 * Facts come from the reviewed community records in
 * src/data/pokedex-details.json and src/data/habitat-details.json, with the
 * Dazzling Decorations walkthrough used to cross-check the habitat recipes
 * and the Part 2 story order.
 *
 * Idempotent: re-running upserts by slug.
 */

const {
  serebiiRecord,
  sourceHabitatDex,
  sourceDazzling,
  sourceNintendoTips,
  makeGuide,
  release,
} = require('./lib/speciesGuideRelease')

const guides = []

// ------------------------------------------------------------------ Caterpie

guides.push(
  makeGuide({
    id: 'guid370',
    title: 'How to Befriend Caterpie in Pokemon Pokopia',
    slug: 'how-to-befriend-caterpie-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend caterpie',
    seo_title: 'How to Befriend Caterpie in Pokemon Pokopia',
    seo_description:
      'Caterpie visits the Stylish flower bed in Pokemon Pokopia. Here is what the four-flower build costs, who shares it and what it wants.',
    image_alt:
      'Caterpie guide illustration: a green caterpillar Pokémon on a bed of colourful flowers',
    answer:
      'Caterpie in Pokemon Pokopia visits the Stylish flower bed, so place four Lovely flowers in the patch and hand over nature, wooden and food-like gifts.',
    content:
      'The Stylish flower bed is four Lovely flowers, and it is one of the cheapest habitats in the Dazzling Decorations set.\n\nThe habitat description calls it a colorful field full of lots of lovely flowers, and the record lists two residents for it: Turtwig as Common and Caterpie as Common.\n\nThat makes this the one patch in the group where both visitors are ordinary, and it is also the habitat the Part 2 story asks for first among the three species it wants you to build for.\n\nThe species record gives the classification Worm Pokémon, the specialty Litter, Bright as its ideal habitat, and Common as the rarity. The gift list runs to Lots of nature, Wooden stuff, Watching stuff, Lots of dirt and Looks like food.\n\nLots of nature and Lots of dirt are the pair that a flower bed answers without any extra gift, since the flowers and the soil are already there. Wooden stuff wants a stick or a branch, and Looks like food is the tag that surprises people, because the record plainly asks for something that looks edible rather than something that is.\n\nWatching stuff is the remaining tag, and a quiet corner with a view answers it.\n\nMetapod is the cocoon form in the same set, and it sits in the tree-shaded version of this bed.\n\nThe locations field lists every region on the island, so this species is not tied to one corner of the map.\n\nBuild it early in the set, because four flowers is a short shopping list and the story asks for a habitat for Turtwig as well, so the same bed gets built twice over.',
    steps: [
      'Craft four Lovely flowers for the Stylish flower bed.',
      'Plant them in an open, bright patch, because the record lists Bright as the ideal habitat.',
      'Hand over something made of wood, for the Wooden stuff tag.',
      'Offer something that only looks edible, since Looks like food is on the record.',
      'Leave a spot with a view and something to watch, for the Watching stuff tag.',
      'Keep the bed planted and the soil open, because Lots of nature and Lots of dirt are both on the list.',
    ],
    recommended_setup: [
      'A Stylish flower bed built from four Lovely flowers.',
      'A wooden object, such as a branch, for the Wooden stuff tag.',
      'A decorative item that resembles food, for the Looks like food tag.',
      'A viewing spot with a view for the Watching stuff tag.',
    ],
    common_mistakes: [
      'Reading Looks like food as a request for actual food, when the record asks for something that resembles it.',
      'Skipping the wooden item, because the flower bed seems to cover nature and dirt on its own.',
      'Expecting a Rare visitor, since both residents on this patch are Common.',
      'Placing the bed in a shaded corner, when the record asks for a Bright habitat.',
    ],
    faqs: [
      {
        question: 'How do I befriend Caterpie in Pokemon Pokopia?',
        answer:
          'Build the Stylish flower bed from four Lovely flowers, keep it bright, and gift nature, wooden, watching, dirt and food-like items.',
      },
      {
        question: 'Which Pokemon share the Caterpie habitat?',
        answer:
          'Turtwig as Common and Caterpie as Common in the same Stylish flower bed.',
      },
      {
        question: 'Is Caterpie rare?',
        answer:
          'It is listed as Common, and its locations field lists every region on the island.',
      },
      {
        question: 'What does Caterpie want as gifts?',
        answer:
          'Lots of nature, Wooden stuff, Watching stuff, Lots of dirt and Looks like food. The planted bed answers two of the five tags by itself.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Caterpie and Turtwig.',
    sources: [
      serebiiRecord('caterpie', 'Caterpie'),
      serebiiRecord('turtwig', 'Turtwig'),
      serebiiRecord('metapod', 'Metapod'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['caterpie', 'turtwig', 'metapod'],
    related_habitat_slugs: ['stylish-flower-bed'],
    confirmed_context: [
      'The community Pokédex record for Caterpie lists the classification as Worm Pokémon, the specialty as Litter, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of nature, Wooden stuff, Watching stuff, Lots of dirt and Looks like food.',
      'The Habitat Dex record for the Stylish flower bed lists its requirement as four Lovely flowers and describes it as a colorful field full of lots of lovely flowers.',
      'The same habitat record lists Turtwig as Common and Caterpie as Common.',
      'The Dazzling Decorations walkthrough lists the Stylish flower bed among the seventeen new habitat recipes, with Lovely flowers times four as the materials.',
      'The community Pokédex locations field for Caterpie lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The relationship between the caterpillar and the cocoon is taken from the shared roster order, not from a stated evolution rule.',
      'The gift tags are treated as tags on gifts, and the record does not state how many items have to be handed over at once.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Caterpie, Turtwig, Metapod and the Stylish flower bed were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Metapod

guides.push(
  makeGuide({
    id: 'guid371',
    title: 'How to Befriend Metapod in Pokemon Pokopia',
    slug: 'how-to-befriend-metapod-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend metapod',
    seo_title: 'How to Befriend Metapod in Pokemon Pokopia',
    seo_description:
      'Metapod visits the Tree-shaded stylish flower bed in Pokemon Pokopia. Here is what the habitat needs, why it is a one-species patch and what it wants.',
    image_alt:
      'Metapod guide illustration: a green cocoon Pokémon resting in shaded flowers under a tree',
    answer:
      'Metapod in Pokemon Pokopia visits the Tree-shaded stylish flower bed, so plant Lovely flowers under a tree and offer nature, wooden and blocky gifts for it.',
    content:
      'The Tree-shaded stylish flower bed holds one species, and the record is clear about it: Metapod, listed as Common, and nobody else.\n\nThe habitat description says the lovely flowers bloom stylishly beneath the shade of a tree, and the Serebii record lists the requirement as four Lovely flowers.\n\nThe community walkthrough gives a slightly longer recipe for the same habitat, adding a Berry Tree to the four flowers. The two lists disagree, and the page reports both rather than picking one.\n\nThe species record gives the classification Cocoon Pokémon, the specialty Litter, Bright as its ideal habitat, and Common as the rarity. The gift list runs to Lots of nature, Wooden stuff, Watching stuff, Wobbly stuff and Blocky stuff.\n\nWobbly stuff and Blocky stuff are the pair that needs thought. A soft hanging object answers the wobbly tag, and the blocky tag wants something square and stackable, which is also the sort of thing that sits well under a tree.\n\nLots of nature and Wooden stuff come free with the patch, since a tree and a bed of flowers are both of those things.\n\nCaterpie is the smaller form in the same set, and it holds the open version of this bed.\n\nThe locations field lists every region on the island, so the species is not tied to one corner of the map.\n\nA tree in the middle of the patch does double duty, because the habitat name and the Berry Tree recipe both lean on shade rather than on extra decoration.',
    steps: [
      'Craft four Lovely flowers and place them where a tree shades them.',
      'Add a Berry Tree if the habitat does not register without one, since the two community lists differ on this point.',
      'Hand over a soft hanging object, which covers the Wobbly stuff tag.',
      'Offer something square and stackable, for the Blocky stuff tag.',
      'Put a branch or a stick in the chest for Wooden stuff.',
      'Keep the spot open enough to watch from, because Watching stuff is on the record too.',
    ],
    recommended_setup: [
      'A Tree-shaded stylish flower bed built from four Lovely flowers.',
      'A Berry Tree as the extra item the community walkthrough lists for this habitat.',
      'A soft hanging object for the Wobbly stuff tag.',
      'A blocky toy and a wooden object for the Blocky stuff and Wooden stuff tags.',
    ],
    common_mistakes: [
      'Expecting a second species on the patch, because the record names Metapod alone there.',
      'Building it as a sunlit bed, when the habitat description is about the shade of a tree.',
      'Assuming the four flowers are always enough, since one community recipe adds a Berry Tree.',
      'Leaving the blocky item out, since it is the tag with no obvious object in the habitat.',
    ],
    faqs: [
      {
        question: 'How do I befriend Metapod in Pokemon Pokopia?',
        answer:
          'Build the Tree-shaded stylish flower bed from four Lovely flowers, place it under a tree, and gift nature, wooden, watching, wobbly and blocky items.',
      },
      {
        question: 'What does the Tree-shaded stylish flower bed need?',
        answer:
          'Four Lovely flowers. The community walkthrough lists a Berry Tree as well, so the two published recipes for this habitat do not match exactly.',
      },
      {
        question: 'Which Pokemon share the Metapod habitat?',
        answer:
          'None. Metapod is listed as Common and as the only visitor to the Tree-shaded stylish flower bed.',
      },
      {
        question: 'What does Metapod want as gifts?',
        answer:
          'Lots of nature, Wooden stuff, Watching stuff, Wobbly stuff and Blocky stuff. A soft hanging object and a blocky toy cover two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Metapod.',
    sources: [
      serebiiRecord('metapod', 'Metapod'),
      serebiiRecord('caterpie', 'Caterpie'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['metapod', 'caterpie'],
    related_habitat_slugs: ['tree-shaded-stylish-flower-bed'],
    confirmed_context: [
      'The community Pokédex record for Metapod lists the classification as Cocoon Pokémon, the specialty as Litter, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of nature, Wooden stuff, Watching stuff, Wobbly stuff and Blocky stuff.',
      'The Habitat Dex record for the Tree-shaded stylish flower bed lists its requirement as four Lovely flowers, describes it as flowers blooming stylishly beneath the shade of a tree, and names Metapod as its only visitor.',
      'The Dazzling Decorations walkthrough lists the Tree-shaded stylish flower bed as a Berry Tree times one plus Lovely flowers times four.',
      'The community Pokédex locations field for Metapod lists every region on the island.',
      'The community Pokédex record for Caterpie lists the Stylish flower bed as its habitat, the open counterpart to this one.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two community sources give different recipes for this habitat, and the page states both rather than reconciling them.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The gift tags are treated as tags on gifts, and the record does not state how many items have to be handed over at once.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Metapod, Caterpie and the Tree-shaded stylish flower bed were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// -------------------------------------------------------------------- Doduo

guides.push(
  makeGuide({
    id: 'guid372',
    title: 'How to Befriend Doduo in Pokemon Pokopia',
    slug: 'how-to-befriend-doduo-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend doduo',
    seo_title: 'How to Befriend Doduo in Pokemon Pokopia',
    seo_description:
      'Doduo visits the Balloon art display in Pokemon Pokopia. Here is what the balloon build costs, what the display is for and what the bird wants.',
    image_alt:
      'Doduo guide illustration: a two-headed bird Pokémon among colourful balloons and balloon art',
    answer:
      'Doduo in Pokemon Pokopia visits the Balloon art display, so place two Balloons and a piece of balloon art and offer soft, breezy gifts for it.',
    content:
      'The Balloon art display is a party decoration, and the Serebii record lists two Balloons and one Balloon art for it.\n\nThe habitat description tells you to surround yourself with balloons and try your hand at making different kinds of balloon art, and the only species listed there is Doduo as Common.\n\nThe community walkthrough adds a Table to the same recipe, so the two lists differ by one item. The page reports both.\n\nThe species record gives the classification Twin Bird Pokémon, the specialty Search, Warm as its ideal habitat, and Common as the rarity. The gift list runs to Soft stuff, Nice breezes, Group activities, Round stuff and Rides.\n\nRound stuff and Soft stuff are the pair a balloon display answers, since balloons are both round and soft. Nice breezes is what an outdoor party patch is for, and Rides wants something to sit on or travel by.\n\nGroup activities is the tag that needs thought, because the record is asking for something that suggests a crowd rather than a present.\n\nDodrio is the tripled form in the same set, and it holds the display case instead of this one.\n\nThe locations field lists every region on the island, so the species is not tied to one corner of the map.\n\nBalloons are decoration you may already own for a party or a themed photo, and the Dazzling story asks for a snapshot stage as well, so the same balloons can serve a photo scene and a habitat at once.',
    steps: [
      'Craft two Balloons and one Balloon art for the display.',
      'Add a Table if the habitat does not register without one, since the community walkthrough lists it.',
      'Place the balloons where the wind can reach them, for the Nice breezes tag.',
      'Hand over a soft round object, which covers Soft stuff and Round stuff together.',
      'Put something for a group in the habitat, since Group activities is on the record.',
      'Keep the patch warm, because the record lists Warm as the ideal habitat.',
    ],
    recommended_setup: [
      'A Balloon art display built from two Balloons and one Balloon art.',
      'A Table as the extra item the community walkthrough lists for this habitat.',
      'A soft round object for the Soft stuff and Round stuff tags.',
      'Something that suggests a crowd, for the Group activities tag.',
    ],
    common_mistakes: [
      'Building a balloon arch and nothing else, when the habitat asks for the balloon art itself.',
      'Leaving out the table, since the community recipe lists one and the Serebii record does not.',
      'Gifting hard or shiny objects, when the record asks for soft, round and group things.',
      'Expecting Dodrio on the same patch, since the two birds hold different habitats.',
    ],
    faqs: [
      {
        question: 'How do I befriend Doduo in Pokemon Pokopia?',
        answer:
          'Build the Balloon art display from two Balloons and one Balloon art, keep it warm and breezy, and gift soft, round and group items.',
      },
      {
        question: 'What does the Balloon art display cost?',
        answer:
          'Two Balloons and one Balloon art. The community walkthrough adds a Table to the same recipe.',
      },
      {
        question: 'Which Pokemon share the Doduo habitat?',
        answer:
          'None. Doduo is listed as Common and as the only visitor to the Balloon art display.',
      },
      {
        question: 'What does Doduo want as gifts?',
        answer:
          'Soft stuff, Nice breezes, Group activities, Round stuff and Rides. A soft round object covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Doduo.',
    sources: [
      serebiiRecord('doduo', 'Doduo'),
      serebiiRecord('dodrio', 'Dodrio'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['doduo', 'dodrio'],
    related_habitat_slugs: ['balloon-art-display'],
    confirmed_context: [
      'The community Pokédex record for Doduo lists the classification as Twin Bird Pokémon, the specialty as Search, the ideal habitat as Warm, the rarity as Common, and the favourites as Soft stuff, Nice breezes, Group activities, Round stuff and Rides.',
      'The Habitat Dex record for the Balloon art display lists its requirement as two Balloons and one Balloon art, describes it as a place to surround yourself with balloons and try making balloon art, and names Doduo as its only visitor.',
      'The Dazzling Decorations walkthrough lists the Balloon art display as Balloons times two, a Table times one and Balloon art times one.',
      'The community Pokédex locations field for Doduo lists every region on the island.',
      'The community Pokédex record for Dodrio lists the Accessory exhibition as its habitat, a separate patch from this one.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two community sources give different recipes for this habitat, and the page states both rather than reconciling them.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Search specialty affects the visit, so the page reports it and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Doduo, Dodrio and the Balloon art display were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Dodrio

guides.push(
  makeGuide({
    id: 'guid373',
    title: 'How to Befriend Dodrio in Pokemon Pokopia',
    slug: 'how-to-befriend-dodrio-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend dodrio',
    seo_title: 'How to Befriend Dodrio in Pokemon Pokopia',
    seo_description:
      'Dodrio visits the Accessory exhibition in Pokemon Pokopia. Here is what the display cases cost, why it differs from the smaller bird and what it wants.',
    image_alt:
      'Dodrio guide illustration: a three-headed bird Pokémon in front of a row of accessory display cases',
    answer:
      'Dodrio in Pokemon Pokopia visits the Accessory exhibition, so set out three Accessory displays in the room and offer soft, breezy and round gifts for it.',
    content:
      'The Accessory exhibition is the closest thing in the Dazzling set to a dressing room for visitors.\n\nThe Serebii record lists three Accessory displays as the requirement. The habitat description says to show off your accessories on the displays, and that just looking at them makes you want to dress up.\n\nThe community walkthrough gives the same display case and adds a pedestal or exhibition stand for each one, so the two lists differ by three items. The page reports both recipes.\n\nThe species record gives the classification Triple Bird Pokémon, the specialties Search and Fly, Warm as its ideal habitat, and Rare as the rarity.\n\nThis is the Rare bird, and it sits on a different patch from the smaller form. That means two habitats, two sets of materials and two separate visits for the line.\n\nThe gift list runs to Soft stuff, Nice breezes, Group activities, Round stuff and Gatherings.\n\nFour of those five tags are about the same thing. A display of accessories is soft, it is round in parts, it stands in a group of other objects and it is a gathering place for visitors. Group activities and Gatherings are the two tags the record shares with the smaller bird, and the difference between them is that this one adds Gatherings instead of Rides.\n\nThat is a small change, but it is the change that separates the two chests.\n\nThe locations field lists every region on the island.\n\nThe display cases are also the easiest furniture in the set to reuse, since the same pieces carry accessories anywhere you put them.',
    steps: [
      'Craft three Accessory displays for the exhibition.',
      'Add a pedestal or exhibition stand for each case if the habitat does not register without them.',
      'Dress the displays with soft accessories, for the Soft stuff tag.',
      'Place something round in the room as well, for the Round stuff tag.',
      'Keep the patch warm and open to the air, since the record asks for Warm and Nice breezes.',
      'Treat this as a separate route from the smaller bird, because the two hold different habitats and different gift tags.',
    ],
    recommended_setup: [
      'An Accessory exhibition built from three Accessory displays.',
      'Three pedestals or exhibition stands, which the community walkthrough lists alongside the cases.',
      'Soft accessories for the Soft stuff tag.',
      'A warm, open corner for the Warm and Nice breezes tags.',
    ],
    common_mistakes: [
      'Assuming the smaller bird shares this patch, when the two hold different habitats.',
      'Building only the cases and skipping the pedestals, since one community recipe lists both.',
      'Copying the smaller bird gift list, because this record swaps Rides for Gatherings.',
      'Expecting the Rare label to arrive on the first visit, since no record gives a visit probability.',
    ],
    faqs: [
      {
        question: 'How do I befriend Dodrio in Pokemon Pokopia?',
        answer:
          'Build the Accessory exhibition from three Accessory displays, add pedestals if needed, keep it warm, and gift soft, breezy, group and round items.',
      },
      {
        question: 'What does the Accessory exhibition cost?',
        answer:
          'Three Accessory displays. The community walkthrough lists a pedestal or exhibition stand for each case as well.',
      },
      {
        question: 'Is Dodrio rare?',
        answer:
          'It is listed as Rare in the Accessory exhibition, and its locations field lists every region on the island.',
      },
      {
        question: 'What does Dodrio want as gifts?',
        answer:
          'Soft stuff, Nice breezes, Group activities, Round stuff and Gatherings. A dressed display case answers most of the list on its own.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Dodrio and Doduo.',
    sources: [
      serebiiRecord('dodrio', 'Dodrio'),
      serebiiRecord('doduo', 'Doduo'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['dodrio', 'doduo'],
    related_habitat_slugs: ['accessory-exhibition'],
    confirmed_context: [
      'The community Pokédex record for Dodrio lists the classification as Triple Bird Pokémon, the specialty as Search and Fly, the ideal habitat as Warm, the rarity as Rare, and the favourites as Soft stuff, Nice breezes, Group activities, Round stuff and Gatherings.',
      'The Habitat Dex record for the Accessory exhibition lists its requirement as three Accessory displays, describes it as a place to show off accessories on the displays, and names Dodrio as its only visitor at Rare.',
      'The Dazzling Decorations walkthrough lists the Accessory exhibition as a pedestal or exhibition stand times three plus an Accessory display times three.',
      'The community Pokédex record for Doduo lists Rides on its gift list where this record lists Gatherings.',
      'The community Pokédex locations field for Dodrio lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two community sources give different recipes for this habitat, and the page states both rather than reconciling them.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The relationship between the two birds is taken from the shared roster order, not from a stated evolution rule.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Dodrio, Doduo and the Accessory exhibition were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Granbull

guides.push(
  makeGuide({
    id: 'guid374',
    title: 'How to Befriend Granbull in Pokemon Pokopia',
    slug: 'how-to-befriend-granbull-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend granbull',
    seo_title: 'How to Befriend Granbull in Pokemon Pokopia',
    seo_description:
      'Granbull visits the Breezy relaxation zone in Pokemon Pokopia. Here is what the futon, television and fan cost and what the dog wants.',
    image_alt:
      'Granbull guide illustration: a large blue dog Pokémon lying on a futon in front of a retro television',
    answer:
      'Granbull in Pokemon Pokopia visits the Breezy relaxation zone, so set a Futon, a Retro television and a Fan and offer cute gifts and fabric ones.',
    content:
      'The Breezy relaxation zone is three objects and a change of pace from the flower beds.\n\nThe requirement is a Futon, a Retro television and a Fan. The habitat description tells you to lounge around and enjoy the fan breeze, and warns that Pokémon may be fascinated by the TV.\n\nThe record lists Granbull as Rare there, and it is the only species on the patch. The Serebii recipe and the community walkthrough agree on these three items, which makes it one of the settled habitats in the set.\n\nThe species record gives the classification Fairy Pokémon, the specialties Search and Crush, Bright as its ideal habitat, and Rare as the rarity. The gift list runs to Cute stuff, Colorful stuff, Fabric, Containers and Looks like food.\n\nFabric is the tag that the room already answers, since a futon and a cushion are both fabric. Cute stuff and Looks like food cover the rest of the list easily, and Colorful stuff wants something bright.\n\nContainers is the odd one, and the record does not say which object carries the tag.\n\nSnubbull is the smaller form in the same set, and it holds the night-time habitat rather than this one. The two are worth planning as a pair, because the community walkthrough asks for habitats for both.\n\nThe locations field lists every region on the island.\n\nThe retro television is worth leaving on between visits, because a visitor that stops to watch the screen is a visitor that has settled in, and the description says the television is the point of the room.',
    steps: [
      'Craft a Futon, a Retro television and a Fan for the relaxation zone.',
      'Point the fan at the futon, since the habitat is built around the breeze.',
      'Leave the television on, because the description says Pokémon may be fascinated by it.',
      'Hand over something cute and something that only looks edible, covering two of the five tags.',
      'Offer a container from the chest for the Containers tag.',
      'Keep the corner bright, because the record lists Bright as the ideal habitat.',
    ],
    recommended_setup: [
      'A Breezy relaxation zone built from a Futon, a Retro television and a Fan.',
      'A container kept in the chest for the Containers tag.',
      'A colourful item for the Colorful stuff tag.',
      'A bright, comfortable corner rather than a dim one, matching the ideal habitat on the record.',
    ],
    common_mistakes: [
      'Building the room dark and cosy, when the record asks for Bright.',
      'Forgetting the fan, which is the object the habitat is named after.',
      'Overlooking Snubbull, which the community story asks you to build a habitat for as well.',
      'Reading the Rare label as a guarantee, since no record gives a visit probability.',
    ],
    faqs: [
      {
        question: 'How do I befriend Granbull in Pokemon Pokopia?',
        answer:
          'Build the Breezy relaxation zone from a Futon, a Retro television and a Fan, keep it bright, and gift cute, colourful, fabric, container and food-like items.',
      },
      {
        question: 'What does the Breezy relaxation zone cost?',
        answer:
          'One Futon, one Retro television and one Fan. The two community sources agree on this recipe.',
      },
      {
        question: 'Is Granbull rare?',
        answer:
          'It is listed as Rare in the Breezy relaxation zone, and its locations field lists every region on the island.',
      },
      {
        question: 'What does Granbull want as gifts?',
        answer:
          'Cute stuff, Colorful stuff, Fabric, Containers and Looks like food. The futon itself covers the fabric tag.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Granbull and Snubbull.',
    sources: [
      serebiiRecord('granbull', 'Granbull'),
      serebiiRecord('snubbull', 'Snubbull'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['granbull', 'snubbull'],
    related_habitat_slugs: ['breezy-relaxation-zone'],
    confirmed_context: [
      'The community Pokédex record for Granbull lists the classification as Fairy Pokémon, the specialty as Search and Crush, the ideal habitat as Bright, the rarity as Rare, and the favourites as Cute stuff, Colorful stuff, Fabric, Containers and Looks like food.',
      'The Habitat Dex record for the Breezy relaxation zone lists its requirement as a Futon, a Retro television and a Fan, describes it as a place to lounge and enjoy the fan breeze, and names Granbull as its only visitor at Rare.',
      'The Dazzling Decorations walkthrough lists the same three items for this habitat, so the two published recipes agree.',
      'The community Pokédex record for Snubbull lists the Ready for night-night habitat, a different patch from this one.',
      'The community Pokédex locations field for Granbull lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not name an object for the Containers tag, and the page does not guess which one carries it.',
      'The relationship between the two dog forms is taken from the shared roster order, not from a stated evolution rule.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Granbull, Snubbull and the Breezy relaxation zone were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Delcatty

guides.push(
  makeGuide({
    id: 'guid375',
    title: 'How to Befriend Delcatty in Pokemon Pokopia',
    slug: 'how-to-befriend-delcatty-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend delcatty',
    seo_title: 'How to Befriend Delcatty in Pokemon Pokopia',
    seo_description:
      'Delcatty visits the Fluffy playtime habitat in Pokemon Pokopia. Here is what the bed and toys cost and what the cat wants as gifts.',
    image_alt:
      'Delcatty guide illustration: a cream coloured cat Pokémon playing with soft dice on a cushion bed',
    answer:
      'Delcatty in Pokemon Pokopia visits the Fluffy playtime habitat, so set a Cushion bed, Soft dice and a Poke Toy and offer soft gifts for it.',
    content:
      'The Fluffy playtime habitat is a playroom, and the description is blunt about what happens in it.\n\nThe requirement from the Serebii record is a Cushion bed, a Soft dice and a Poke Toy. The habitat description says Pokémon may sleep on the fluffy bed after they have tired themselves out playing with the toys.\n\nThe community walkthrough lists the same three items and adds a doll of any kind, and that doll is the one that matters for the story, because the Poke Toy in the same list is crafted from cotton and iron ore during the Bleak Beach requests.\n\nThe species record gives the classification Prim Pokémon, the specialties Hype and Search, Bright as its ideal habitat, and Rare as the rarity. The gift list runs to Soft stuff, Cute stuff, Cleanliness, Looks like food and Watching stuff.\n\nTwo of those are answered by the room. Soft dice and a cushion bed are Soft stuff, and Cute stuff is what the toy shelf is for. Cleanliness is the third tag the patch answers, since the description mentions sleep, and a tidy playroom is a tidy playroom.\n\nWatching stuff is the tag for a space with something to look at, and Looks like food wants a decorative item.\n\nSkitty is the smaller form in the same set, and it holds the Heart photo spot.\n\nThe locations field lists every region on the island.\n\nThe same bed and toys also make a good photo set, which is handy while the Dazzling story is asking for themed photographs with accessories.',
    steps: [
      'Craft a Cushion bed, a Soft dice and a Poke Toy for the playtime habitat.',
      'Add a doll of any kind if the habitat does not register without one, since the community recipe lists it.',
      'Hand over the soft dice as a gift as well, since Soft stuff is on the record.',
      'Keep the playroom tidy, because Cleanliness is on the list.',
      'Offer something that only looks edible, for the Looks like food tag.',
      'Leave a spot where the cat can watch the room, for the Watching stuff tag.',
    ],
    recommended_setup: [
      'A Fluffy playtime habitat built from a Cushion bed, a Soft dice and a Poke Toy.',
      'A doll of any kind, which the community walkthrough lists and the story also asks for.',
      'The soft dice kept in the chest for the Soft stuff tag.',
      'A tidy corner with a view, covering Cleanliness and Watching stuff together.',
    ],
    common_mistakes: [
      'Skipping the doll, since the Serebii recipe does not list it and the community recipe does.',
      'Putting the Poke Toy in the habitat and using it up, when the story asks for it by hand.',
      'Leaving the playroom cluttered, which works against the Cleanliness tag.',
      'Expecting the smaller cat on this patch, because the two hold different habitats.',
    ],
    faqs: [
      {
        question: 'How do I befriend Delcatty in Pokemon Pokopia?',
        answer:
          'Build the Fluffy playtime habitat from a Cushion bed, a Soft dice and a Poke Toy, add a doll if needed, and gift soft, cute, clean and food-like items.',
      },
      {
        question: 'What does the Fluffy playtime habitat cost?',
        answer:
          'A Cushion bed, a Soft dice and a Poke Toy. The community walkthrough adds a doll of any kind to the same recipe.',
      },
      {
        question: 'Which Pokemon share the Delcatty habitat?',
        answer:
          'None. Delcatty is listed as Rare and as the only visitor to the Fluffy playtime habitat.',
      },
      {
        question: 'What does Delcatty want as gifts?',
        answer:
          'Soft stuff, Cute stuff, Cleanliness, Looks like food and Watching stuff. The soft dice and the cushion bed cover two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Delcatty and Skitty.',
    sources: [
      serebiiRecord('delcatty', 'Delcatty'),
      serebiiRecord('skitty', 'Skitty'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['delcatty', 'skitty'],
    related_habitat_slugs: ['fluffy-playtime'],
    confirmed_context: [
      'The community Pokédex record for Delcatty lists the classification as Prim Pokémon, the specialty as Hype and Search, the ideal habitat as Bright, the rarity as Rare, and the favourites as Soft stuff, Cute stuff, Cleanliness, Looks like food and Watching stuff.',
      'The Habitat Dex record for the Fluffy playtime lists its requirement as a Cushion bed, a Soft dice and a Poke Toy, describes it as a place where Pokémon may sleep on the fluffy bed after playing with the toys, and names Delcatty as its only visitor.',
      'The Dazzling Decorations walkthrough lists the Fluffy playtime as a Cushion bed, a Soft dice, a doll and a Poke Toy.',
      'The same walkthrough records that the Poke Toy is crafted from cotton and iron ore during the Bleak Beach requests.',
      'The community Pokédex locations field for Delcatty lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two community sources give different recipes for this habitat, and the page states both rather than reconciling them.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Hype and Search specialties affect the visit, so the page reports them and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Delcatty, Skitty and the Fluffy playtime habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Grotle

guides.push(
  makeGuide({
    id: 'guid376',
    title: 'How to Befriend Grotle in Pokemon Pokopia',
    slug: 'how-to-befriend-grotle-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend grotle',
    seo_title: 'How to Befriend Grotle in Pokemon Pokopia',
    seo_description:
      'Grotle visits the Hydrated stylish flowers in Pokemon Pokopia. Here is what the water and flowers cost and what the tree turtle wants.',
    image_alt:
      'Grotle guide illustration: a small tree turtle Pokémon standing among flowers beside a stream',
    answer:
      'Grotle in Pokemon Pokopia visits the Hydrated stylish flowers, so plant four Lovely flowers by the water and offer nature, wooden and dirt gifts for it.',
    content:
      'The Hydrated stylish flowers is the flower bed with water in it, and it is the one most worth building in this group.\n\nThe Serebii record lists four Lovely flowers as the requirement. The community walkthrough adds two pieces of Water to the same recipe, and the habitat description explains the difference, calling it a field of lovely flowers by the water edge and saying it would look great in a picture.\n\nOnly Grotle is listed there, as Common.\n\nThe species record gives the classification Grove Pokémon, the specialties Grow and Crush, Humid as its ideal habitat, and Common as the rarity. The gift list runs to Lots of nature, Wooden stuff, Lots of dirt, Lots of water and Stone stuff.\n\nEvery one of those five tags is answered by the habitat itself. A planted bed by a stream is nature, it is water, the soil is dirt, a branch or a log is wooden and a stone at the edge covers the last tag.\n\nThat makes this the one patch in the Dazzling set where the gift list is really a description of the build.\n\nGrow and Crush is the specialty pair. It is the same pair that appears on the tree line, and the story asks for a habitat for the smaller member of that line as well.\n\nTorterra sits on the Wabi-sabi zone, which needs a bonsai of its own and a pedestal, so the line takes three habitats in total across the set.\n\nThe locations field lists every region on the island.',
    steps: [
      'Craft four Lovely flowers and two Water for the Hydrated stylish flowers.',
      'Place the flowers at the edge of the water, since the description is built around the water edge.',
      'Add a branch or log for the Wooden stuff tag.',
      'Set a stone beside the water for the Stone stuff tag.',
      'Keep the soil visible around the flowers, since Lots of dirt is on the record.',
      'Place the patch in a humid area, because the record lists Humid as the ideal habitat.',
    ],
    recommended_setup: [
      'A Hydrated stylish flowers habitat built from four Lovely flowers and two Water.',
      'A wooden object, such as a log or a branch.',
      'A stone placed at the water edge.',
      'A humid location in the base for the Humid ideal habitat on the record.',
    ],
    common_mistakes: [
      'Building a dry flower bed, when the water is the whole point of this one.',
      'Forgetting the Water pieces, which the community recipe lists and the Serebii record does not.',
      'Gifting soft or shiny objects, when every tag on the list wants something natural.',
      'Assuming one habitat covers the tree line, because the three members sit on three different patches.',
    ],
    faqs: [
      {
        question: 'How do I befriend Grotle in Pokemon Pokopia?',
        answer:
          'Build the Hydrated stylish flowers from four Lovely flowers and two Water, put it in a humid spot, and gift nature, wooden, dirt, water and stone items.',
      },
      {
        question: 'What does the Hydrated stylish flowers cost?',
        answer:
          'Four Lovely flowers. The community walkthrough lists two Water as well, so the two published recipes do not match exactly.',
      },
      {
        question: 'Which Pokemon share the Grotle habitat?',
        answer:
          'None. Grotle is listed as Common and as the only visitor to the Hydrated stylish flowers.',
      },
      {
        question: 'What does Grotle want as gifts?',
        answer:
          'Lots of nature, Wooden stuff, Lots of dirt, Lots of water and Stone stuff. A branch and a stone by the water cover two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Grotle, Turtwig and Torterra.',
    sources: [
      serebiiRecord('grotle', 'Grotle'),
      serebiiRecord('turtwig', 'Turtwig'),
      serebiiRecord('torterra', 'Torterra'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['grotle', 'turtwig', 'torterra'],
    related_habitat_slugs: ['hydrated-stylish-flowers'],
    confirmed_context: [
      'The community Pokédex record for Grotle lists the classification as Grove Pokémon, the specialty as Grow and Crush, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of nature, Wooden stuff, Lots of dirt, Lots of water and Stone stuff.',
      'The Habitat Dex record for the Hydrated stylish flowers lists its requirement as four Lovely flowers, describes it as a field of lovely flowers by the water edge, and names Grotle as its only visitor.',
      'The Dazzling Decorations walkthrough lists the Hydrated stylish flowers as Lovely flowers times four plus Water times two.',
      'The community Pokédex records list the Stylish flower bed for Turtwig and the Wabi-sabi zone for Torterra, so the three members of this line hold three separate habitats.',
      'The community Pokédex locations field for Grotle lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two community sources give different recipes for this habitat, and the page states both rather than reconciling them.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The gift tags are treated as tags on gifts, and the record does not state how many items have to be handed over at once.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Grotle, Turtwig, Torterra and the Hydrated stylish flowers were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Petilil

guides.push(
  makeGuide({
    id: 'guid377',
    title: 'How to Befriend Petilil in Pokemon Pokopia',
    slug: 'how-to-befriend-petilil-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend petilil',
    seo_title: 'How to Befriend Petilil in Pokemon Pokopia',
    seo_description:
      'Petilil visits the Squeezy-horn train tracks in Pokemon Pokopia. Here is what the toy train costs and what the bulb Pokémon wants.',
    image_alt:
      'Petilil guide illustration: a small yellow bulb Pokémon beside a toy train set on a track',
    answer:
      'Petilil in Pokemon Pokopia visits the Squeezy-horn train tracks, so set a toy train, a Squeezy horn and Toy blocks and offer nature gifts for it.',
    content:
      'The Squeezy-horn train tracks are a toy railway, and it is the one habitat in this group where the two published recipes agree exactly.\n\nThe requirement is a Toy train set, a Squeezy horn and Toy blocks. The habitat description says all aboard at the sound of the horn, full steam ahead toward the toy-brick tower, which is the track the blocks are meant to sit at the end of.\n\nPetilil is the only species listed there, as Common.\n\nThe species record gives the classification Bulb Pokémon, the specialty Grow, Humid as its ideal habitat, and Common as the rarity. The gift list runs to Lots of nature, Pretty flowers, Lots of dirt, Lots of water and Round stuff.\n\nPretty flowers and Round stuff are the two tags the patch answers, since the toy blocks and the train wheels are both round, and a flower bed is a short walk from a garden rather than from this room. Lots of nature and Lots of dirt are the other two, and they belong in a greenhouse or a garden corner.\n\nLots of water is the tag with no obvious home, since a toy railway has nothing to do with it.\n\nLilligant is the taller form in the same set, and it holds the Fitting room and clothes instead of this one.\n\nThe locations field lists every region on the island, so this is one of the more portable habitats in the group.\n\nThe train set is a toy you can run anywhere, so this is the easiest habitat here to move if the base layout changes.',
    steps: [
      'Craft a Toy train set, a Squeezy horn and Toy blocks for the train tracks.',
      'Place the blocks at the end of the track, since the description has the train heading toward the toy-brick tower.',
      'Hand over something round, which covers the Round stuff tag.',
      'Offer a flower or a bunch of blooms for the Pretty flowers tag.',
      'Keep the room humid, because the record lists Humid as the ideal habitat.',
      'Put the train set somewhere a garden or a water feature can also be seen from, for the nature and water tags.',
    ],
    recommended_setup: [
      'A Squeezy-horn train tracks habitat built from a Toy train set, a Squeezy horn and Toy blocks.',
      'A round toy kept in the chest for the Round stuff tag.',
      'A bunch of flowers for the Pretty flowers tag.',
      'A humid corner of the base, matching the ideal habitat on the record.',
    ],
    common_mistakes: [
      'Forgetting the Toy blocks, which are the destination the habitat description describes.',
      'Leaving the toy train without a horn, since the Squeezy horn is named in the habitat itself.',
      'Gifting hard or shiny objects, when the record asks for natural and round things.',
      'Expecting the taller form on this patch, because the two hold different habitats.',
    ],
    faqs: [
      {
        question: 'How do I befriend Petilil in Pokemon Pokopia?',
        answer:
          'Build the Squeezy-horn train tracks from a Toy train set, a Squeezy horn and Toy blocks, keep it humid, and gift nature, flower, dirt, water and round items.',
      },
      {
        question: 'What does the Squeezy-horn train tracks cost?',
        answer:
          'One Toy train set, one Squeezy horn and one set of Toy blocks. Both community sources list the same three items.',
      },
      {
        question: 'Which Pokemon share the Petilil habitat?',
        answer:
          'None. Petilil is listed as Common and as the only visitor to the Squeezy-horn train tracks.',
      },
      {
        question: 'What does Petilil want as gifts?',
        answer:
          'Lots of nature, Pretty flowers, Lots of dirt, Lots of water and Round stuff. The toy blocks and the train wheels answer the round tag.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Petilil and Lilligant.',
    sources: [
      serebiiRecord('petilil', 'Petilil'),
      serebiiRecord('lilligant', 'Lilligant'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['petilil', 'lilligant'],
    related_habitat_slugs: ['squeezy-horn-train-tracks'],
    confirmed_context: [
      'The community Pokédex record for Petilil lists the classification as Bulb Pokémon, the specialty as Grow, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of nature, Pretty flowers, Lots of dirt, Lots of water and Round stuff.',
      'The Habitat Dex record for the Squeezy-horn train tracks lists its requirement as a Toy train set, a Squeezy horn and Toy blocks, describes it as a railway heading toward the toy-brick tower, and names Petilil as its only visitor.',
      'The Dazzling Decorations walkthrough lists the same three items for this habitat, so the two published recipes agree.',
      'The community Pokédex record for Lilligant lists the Fitting room and clothes as its habitat, a different patch from this one.',
      'The community Pokédex locations field for Petilil lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Grow specialty affects the visit, so the page reports it and stops there.',
      'The relationship between the two bulb forms is taken from the shared roster order, not from a stated evolution rule.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Petilil, Lilligant and the Squeezy-horn train tracks were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ----------------------------------------------------------------- Lilligant

guides.push(
  makeGuide({
    id: 'guid378',
    title: 'How to Befriend Lilligant in Pokemon Pokopia',
    slug: 'how-to-befriend-lilligant-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend lilligant',
    seo_title: 'How to Befriend Lilligant in Pokemon Pokopia',
    seo_description:
      'Lilligant visits the Fitting room and clothes in Pokemon Pokopia. Here is what the fitting room costs, who shares it and what it wants.',
    image_alt:
      'Lilligant guide illustration: a tall flower dancer Pokémon beside a clothing rack in a fitting room',
    answer:
      'Lilligant in Pokemon Pokopia visits the Fitting room and clothes, so build a fitting room with a clothing rack and offer flower gifts and luxury ones.',
    content:
      'The Fitting room and clothes is the one habitat in the Dazzling set with two species on it, and one of them is Rare.\n\nThe requirement is a Fitting room and a Clothing rack. The habitat description tells you that once you have chosen all the clothes you like, you can try them on in the fitting room.\n\nThe record lists Braixen as Common and Lilligant as Rare on the same patch, so one build covers two members of the flower line and one member of the fox line.\n\nThe species record gives the classification Flowering Pokémon, the specialties Grow and Trade, Humid as its ideal habitat, and Rare as the rarity. The gift list runs to Lots of nature, Pretty flowers, Lots of dirt, Luxury and Cleanliness.\n\nThree of those five are a garden rather than a dressing room, so the practical route is a flower bed next to the fitting room rather than inside it. Pretty flowers and Lots of nature are the easy pair, and Lots of dirt goes with them.\n\nLuxury and Cleanliness are the two tags the room answers. A tidy fitting room with good clothes on the rack covers both, and the Cleanliness tag is the one that decides whether you tidy the room before you visit.\n\nPetilil is the smaller form in the same line, and it holds the toy railway instead of this one.\n\nThe locations field lists every region on the island.\n\nOne of the two rooms on the list, then, does double duty for a Rare visitor and a Common one.',
    steps: [
      'Craft a Fitting room and a Clothing rack.',
      'Hang good clothes on the rack, since Luxury is on the record.',
      'Tidy the room before the visit, because Cleanliness is on the same list.',
      'Put a flower bed beside the fitting room for Pretty flowers and Lots of nature.',
      'Keep a patch of soil in view for the Lots of dirt tag.',
      'Remember the fox on the same patch, since the record lists it as Common here too.',
    ],
    recommended_setup: [
      'A Fitting room and clothes habitat built from a Fitting room and a Clothing rack.',
      'A tidy, well-dressed room to answer the Luxury and Cleanliness tags.',
      'A flower bed next to the room for the Pretty flowers and nature tags.',
      'A visible patch of soil for the Lots of dirt tag.',
    ],
    common_mistakes: [
      'Skipping the fitting room and using only a rack, when the record asks for both.',
      'Leaving the room cluttered, which works against the Cleanliness tag.',
      'Forgetting that a Common fox shares this patch, so one build covers two lines.',
      'Expecting the bulb line here, when the smaller bulb Pokémon holds the toy railway.',
    ],
    faqs: [
      {
        question: 'How do I befriend Lilligant in Pokemon Pokopia?',
        answer:
          'Build the Fitting room and clothes from a Fitting room and a Clothing rack, keep it tidy and well dressed, and gift nature, flower, dirt and luxury items.',
      },
      {
        question: 'Which Pokemon share the Lilligant habitat?',
        answer:
          'Braixen as Common and Lilligant as Rare in the same Fitting room and clothes habitat.',
      },
      {
        question: 'Is Lilligant rare?',
        answer:
          'It is listed as Rare in the Fitting room and clothes, and its locations field lists every region on the island.',
      },
      {
        question: 'What does Lilligant want as gifts?',
        answer:
          'Lots of nature, Pretty flowers, Lots of dirt, Luxury and Cleanliness. A flower bed beside the room covers three of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Lilligant, Braixen and Petilil.',
    sources: [
      serebiiRecord('lilligant', 'Lilligant'),
      serebiiRecord('braixen', 'Braixen'),
      serebiiRecord('petilil', 'Petilil'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['lilligant', 'braixen', 'petilil'],
    related_habitat_slugs: ['fitting-room-and-clothes'],
    confirmed_context: [
      'The community Pokédex record for Lilligant lists the classification as Flowering Pokémon, the specialty as Grow and Trade, the ideal habitat as Humid, the rarity as Rare, and the favourites as Lots of nature, Pretty flowers, Lots of dirt, Luxury and Cleanliness.',
      'The Habitat Dex record for the Fitting room and clothes lists its requirement as a Fitting room and a Clothing rack, describes it as a place to try on the clothes you have chosen, and lists Braixen as Common and Lilligant as Rare.',
      'The Dazzling Decorations walkthrough lists the same two items for this habitat, so the two published recipes agree.',
      'The community Pokédex record for Petilil lists the Squeezy-horn train tracks as its habitat, a different patch from this one.',
      'The community Pokédex locations field for Lilligant lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Grow and Trade specialties affect the visit, so the page reports them and stops there.',
      'The relationship between the two flower forms is taken from the shared roster order, not from a stated evolution rule.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Lilligant, Braixen, Petilil and the Fitting room and clothes were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Fennekin

guides.push(
  makeGuide({
    id: 'guid379',
    title: 'How to Befriend Fennekin in Pokemon Pokopia',
    slug: 'how-to-befriend-fennekin-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend fennekin',
    seo_title: 'How to Befriend Fennekin in Pokemon Pokopia',
    seo_description:
      'Fennekin visits the All-grown-up makeup stand in Pokemon Pokopia. Here is what the handbag costs, why the sources differ and what the fox wants.',
    image_alt:
      'Fennekin guide illustration: a small orange fox Pokémon looking into a mirror at a makeup stand',
    answer:
      'Fennekin in Pokemon Pokopia visits the All-grown-up makeup stand, so set a School handbag in the corner and offer fire, cute and slender gifts for it.',
    content:
      'The All-grown-up makeup stand is a dressing table, and the record puts Fennekin in front of the mirror.\n\nThe Serebii habitat record lists one School handbag as the requirement. The community walkthrough gives a longer recipe for the same habitat, adding a Dresser and a Seat of any kind, and the habitat description is about looking in the mirror and choosing your look for the day.\n\nBoth lists are published and they do not match, so the page reports both.\n\nThe species record gives the classification Fox Pokémon, the specialty Burn, Warm as its ideal habitat, and Common as the rarity. The gift list runs to Lots of fire, Cute stuff, Slender objects, Wooden stuff and Play spaces.\n\nLots of fire and Wooden stuff are the pair the fox line is built on, and a warm room answers the fire tag without a gift at all. Slender objects is the third easy one, since a brush or a pencil is both slender and wooden.\n\nCute stuff and Play spaces are the two that need something else in the box, and Play spaces is the tag that has no obvious object in a dressing table.\n\nBraixen and Delphox are the other two members of the fox line, and the community story asks for a habitat for the middle one of the three, which is the fitting room rather than this one.\n\nThe locations field lists every region on the island.\n\nThe mirror and the handbag are both small purchases, so this is a cheap patch to try first.',
    steps: [
      'Craft one School handbag for the makeup stand.',
      'Add a Dresser and a Seat if the habitat does not register without them, since the community recipe lists all three.',
      'Keep the corner warm and bright enough to use a mirror, because the record asks for Warm.',
      'Hand over a slender wooden object, which covers Slender objects and Wooden stuff together.',
      'Offer something cute and something playful for the other two tags.',
      'Place a flame or a fire-themed object nearby for the Lots of fire tag.',
    ],
    recommended_setup: [
      'An All-grown-up makeup stand built from one School handbag.',
      'A Dresser and a Seat as the extra items the community walkthrough lists.',
      'A slender wooden object such as a brush for the Slender stuff and Wooden stuff tags.',
      'A warm corner, matching the Warm ideal habitat on the record.',
    ],
    common_mistakes: [
      'Building only the handbag and expecting the habitat to register, when the community recipe is longer.',
      'Placing the stand in a cold part of the base, since the record asks for Warm.',
      'Gifting only fire things, when the list also asks for cute and playful ones.',
      'Expecting the other two foxes on this patch, because the middle one holds the fitting room.',
    ],
    faqs: [
      {
        question: 'How do I befriend Fennekin in Pokemon Pokopia?',
        answer:
          'Build the All-grown-up makeup stand from one School handbag, add a dresser and seat if needed, keep it warm, and gift fire, cute, slender, wooden and play items.',
      },
      {
        question: 'What does the All-grown-up makeup stand cost?',
        answer:
          'One School handbag in the Serebii record. The community walkthrough adds a Dresser and a Seat, so the two published recipes do not match.',
      },
      {
        question: 'Which Pokemon share the Fennekin habitat?',
        answer:
          'None. Fennekin is listed as Common and as the only visitor to the All-grown-up makeup stand.',
      },
      {
        question: 'What does Fennekin want as gifts?',
        answer:
          'Lots of fire, Cute stuff, Slender objects, Wooden stuff and Play spaces. A slender wooden object covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Fennekin, Braixen and Delphox.',
    sources: [
      serebiiRecord('fennekin', 'Fennekin'),
      serebiiRecord('braixen', 'Braixen'),
      serebiiRecord('delphox', 'Delphox'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['fennekin', 'braixen', 'delphox'],
    related_habitat_slugs: ['all-grown-up-makeup-stand'],
    confirmed_context: [
      'The community Pokédex record for Fennekin lists the classification as Fox Pokémon, the specialty as Burn, the ideal habitat as Warm, the rarity as Common, and the favourites as Lots of fire, Cute stuff, Slender objects, Wooden stuff and Play spaces.',
      'The Habitat Dex record for the All-grown-up makeup stand lists its requirement as one School handbag, describes it as a place to look in the mirror and choose your look for the day, and names Fennekin as its only visitor.',
      'The Dazzling Decorations walkthrough lists the All-grown-up makeup stand as a School handbag, a Dresser and a Seat.',
      'The community Pokédex record for Braixen lists the Fitting room and clothes as its habitat, a different patch from this one.',
      'The community Pokédex locations field for Fennekin lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two community sources give different recipes for this habitat, and the page states both rather than reconciling them.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Burn specialty affects the visit, so the page reports it and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Fennekin, Braixen, Delphox and the All-grown-up makeup stand were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Braixen

guides.push(
  makeGuide({
    id: 'guid380',
    title: 'How to Befriend Braixen in Pokemon Pokopia',
    slug: 'how-to-befriend-braixen-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend braixen',
    seo_title: 'How to Befriend Braixen in Pokemon Pokopia',
    seo_description:
      'Braixen visits the Fitting room and clothes in Pokemon Pokopia. Here is what the room costs, who shares it and what the fox wants as gifts.',
    image_alt:
      'Braixen guide illustration: an orange fox Pokémon holding a stick beside a clothing rack',
    answer:
      'Braixen in Pokemon Pokopia visits the Fitting room and clothes, so build a fitting room with a Clothing rack and offer fire and slender gifts.',
    content:
      'The Fitting room and clothes is where the fox line turns up, and it shares the patch with a Rare flower Pokémon.\n\nThe requirement is a Fitting room and a Clothing rack. The description says once you have chosen all the clothes you like, try them on in the fitting room.\n\nThe record lists Braixen as Common and Lilligant as Rare on the same habitat, so the same two furniture pieces serve both.\n\nThe species record gives the classification Fox Pokémon, the specialties Burn and Trade, Warm as its ideal habitat, and Common as the rarity. The gift list runs to Lots of fire, Strange stuff, Slender objects, Wooden stuff and Containers.\n\nThe stick is the reason half of this list is easy. A slender wooden branch covers Slender objects and Wooden stuff at once, and the fox in the room is the sort of visitor that will pick it up.\n\nLots of fire is the third easy tag, because a warm room answers it.\n\nStrange stuff and Containers are the two that need a gift from the chest. The record does not say what carries either tag, and the containers are at least obvious objects to look for.\n\nFennekin is the smaller form in the same line and Delphox the larger, and the community story asks for a habitat for this one of the three.\n\nThe locations field lists every region on the island.\n\nBecause the room is shared, one tidy fitting room answers the Cleanliness tag for the Rare visitor on the same patch as well.',
    steps: [
      'Craft a Fitting room and a Clothing rack.',
      'Hang a branch or a stick inside, since Slender objects and Wooden stuff are both on the list.',
      'Keep the room warm, because the record asks for Warm and a warm room answers the fire tag.',
      'Hand over a strange item for the Strange stuff tag.',
      'Offer a container as well, since Containers is on the same list.',
      'Build the room once for both residents, since the flower Pokémon on this patch is Rare.',
    ],
    recommended_setup: [
      'A Fitting room and clothes habitat built from a Fitting room and a Clothing rack.',
      'A branch kept in the chest for the Slender objects and Wooden stuff tags.',
      'A strange item for the Strange stuff tag.',
      'A container for the Containers tag.',
    ],
    common_mistakes: [
      'Gifting only fire items, when the list also asks for strange things and containers.',
      'Building the room cold, when the record asks for Warm.',
      'Leaving out the fitting room itself, since a rack on its own is not the habitat.',
      'Assuming the Rare visitor needs a second habitat, since the record lists both on this patch.',
    ],
    faqs: [
      {
        question: 'How do I befriend Braixen in Pokemon Pokopia?',
        answer:
          'Build the Fitting room and clothes from a Fitting room and a Clothing rack, keep it warm, and gift fire, strange, slender, wooden and container items.',
      },
      {
        question: 'Which Pokemon share the Braixen habitat?',
        answer:
          'Braixen as Common and Lilligant as Rare in the same Fitting room and clothes habitat.',
      },
      {
        question: 'Is Braixen rare?',
        answer:
          'It is listed as Common in the Fitting room and clothes, and its locations field lists every region on the island.',
      },
      {
        question: 'What does Braixen want as gifts?',
        answer:
          'Lots of fire, Strange stuff, Slender objects, Wooden stuff and Containers. A slender branch covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Braixen, Lilligant and Fennekin.',
    sources: [
      serebiiRecord('braixen', 'Braixen'),
      serebiiRecord('lilligant', 'Lilligant'),
      serebiiRecord('fennekin', 'Fennekin'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['braixen', 'lilligant', 'fennekin'],
    related_habitat_slugs: ['fitting-room-and-clothes'],
    confirmed_context: [
      'The community Pokédex record for Braixen lists the classification as Fox Pokémon, the specialty as Burn and Trade, the ideal habitat as Warm, the rarity as Common, and the favourites as Lots of fire, Strange stuff, Slender objects, Wooden stuff and Containers.',
      'The Habitat Dex record for the Fitting room and clothes lists its requirement as a Fitting room and a Clothing rack, describes it as a place to try on the clothes you have chosen, and lists Braixen as Common and Lilligant as Rare.',
      'The Dazzling Decorations walkthrough lists the same two items for this habitat, so the two published recipes agree.',
      'The same walkthrough records that the Part 2 story asks for habitats for Turtwig, Snubbull and Braixen.',
      'The community Pokédex locations field for Braixen lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Burn and Trade specialties affect the visit, so the page reports them and stops there.',
      'The record does not name objects for the Strange stuff and Containers tags, and the page does not guess which ones carry them.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Braixen, Lilligant, Fennekin and the Fitting room and clothes were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Delphox

guides.push(
  makeGuide({
    id: 'guid381',
    title: 'How to Befriend Delphox in Pokemon Pokopia',
    slug: 'how-to-befriend-delphox-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend delphox',
    seo_title: 'How to Befriend Delphox in Pokemon Pokopia',
    seo_description:
      'Delphox visits the Mysterious magic show in Pokemon Pokopia. Here is what the magic box and smoke machines cost and what the fox wants.',
    image_alt:
      'Delphox guide illustration: a tall fox Pokémon with a staff on a stage filled with smoke',
    answer:
      'Delphox in Pokemon Pokopia visits the Mysterious magic show, so set a Magic box and two Smoke machines and offer fire gifts and strange ones for it.',
    content:
      'The Mysterious magic show is the biggest set piece in the Dazzling habitats, and it is the one to build last.\n\nThe requirement is a Magic box and two Smoke machines. The habitat description says that once the smoke starts billowing out, the stage is set for magic tricks, and lets the mysterious show begin.\n\nThe record names Delphox as the only species there, at Rare.\n\nThe species record gives the classification Fox Pokémon, the specialties Burn and Gather, Warm as its ideal habitat, and Rare as the rarity. The gift list runs to Lots of fire, Strange stuff, Slender objects, Wooden stuff and Complicated stuff.\n\nThe smoke machines do half the work here. Warm air and a fire are the same idea on this record, and a magic show is Complicated stuff by nature, so the room answers two of the five tags without a gift.\n\nSlender objects and Wooden stuff are the pair a staff answers, and the staff is what the species is known for. That leaves Strange stuff, which is the one tag the show does not cover on its own.\n\nThe two Smoke machines cost more than the Magic box, which is the practical reason to build this patch once the cheaper habitats are done.\n\nFennekin and Braixen are the smaller members of the same line and hold their own habitats.\n\nThe locations field lists every region on the island.\n\nTwo smoke machines and a magic box is the largest single material list in this set, so it is the one to save for last.',
    steps: [
      'Craft one Magic box and two Smoke machines for the stage.',
      'Set the smoke machines running before you visit, since the description builds the whole idea around the smoke.',
      'Keep the stage warm, because the record asks for Warm and a warm room answers the fire tag.',
      'Place a slender wooden staff in the habitat, covering Slender objects and Wooden stuff together.',
      'Add something complex to the set, since Complicated stuff is on the record.',
      'Save a strange item for the gift chest, because the show does not supply that tag.',
    ],
    recommended_setup: [
      'A Mysterious magic show built from one Magic box and two Smoke machines.',
      'A slender wooden staff for the Slender objects and Wooden stuff tags.',
      'A complex prop for the Complicated stuff tag.',
      'A strange item kept aside, since nothing in the stage answers that tag.',
    ],
    common_mistakes: [
      'Using one Smoke machine, when the record asks for two.',
      'Setting the stage up cold, which works against the Warm ideal habitat.',
      'Gifting only fire items, when the list also asks for strange and complicated ones.',
      'Building this before the cheaper habitats, since two smoke machines are a heavy ask.',
    ],
    faqs: [
      {
        question: 'How do I befriend Delphox in Pokemon Pokopia?',
        answer:
          'Build the Mysterious magic show from one Magic box and two Smoke machines, run the smoke, keep it warm, and gift fire, strange, slender, wooden and complex items.',
      },
      {
        question: 'What does the Mysterious magic show cost?',
        answer:
          'One Magic box and two Smoke machines. Both community sources list the same items.',
      },
      {
        question: 'Which Pokemon share the Delphox habitat?',
        answer:
          'None. Delphox is listed as Rare and as the only visitor to the Mysterious magic show.',
      },
      {
        question: 'What does Delphox want as gifts?',
        answer:
          'Lots of fire, Strange stuff, Slender objects, Wooden stuff and Complicated stuff. A staff covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Delphox, Braixen and Fennekin.',
    sources: [
      serebiiRecord('delphox', 'Delphox'),
      serebiiRecord('braixen', 'Braixen'),
      serebiiRecord('fennekin', 'Fennekin'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['delphox', 'braixen', 'fennekin'],
    related_habitat_slugs: ['mysterious-magic-show'],
    confirmed_context: [
      'The community Pokédex record for Delphox lists the classification as Fox Pokémon, the specialty as Burn and Gather, the ideal habitat as Warm, the rarity as Rare, and the favourites as Lots of fire, Strange stuff, Slender objects, Wooden stuff and Complicated stuff.',
      'The Habitat Dex record for the Mysterious magic show lists its requirement as a Magic box and two Smoke machines, describes it as a stage set for magic tricks once the smoke billows out, and names Delphox as its only visitor.',
      'The Dazzling Decorations walkthrough lists the same three items for this habitat, so the two published recipes agree.',
      'The community Pokédex records for Braixen and Fennekin list two different habitats, neither of them this one.',
      'The community Pokédex locations field for Delphox lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Burn and Gather specialties affect the visit, so the page reports them and stops there.',
      'The record does not name an object for the Strange stuff tag, and the page does not guess which one carries it.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Delphox, Braixen, Fennekin and the Mysterious magic show were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Milcery

guides.push(
  makeGuide({
    id: 'guid382',
    title: 'How to Befriend Milcery in Pokemon Pokopia',
    slug: 'how-to-befriend-milcery-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend milcery',
    seo_title: 'How to Befriend Milcery in Pokemon Pokopia',
    seo_description:
      'Milcery visits the Sweets overload habitat in Pokemon Pokopia. Here is what the sweet furniture costs and what the cream Pokémon wants.',
    image_alt:
      'Milcery guide illustration: a small pink cream Pokémon sitting on a sweet bed beside a sweet table',
    answer:
      'Milcery in Pokemon Pokopia visits the Sweets overload habitat, so set a Sweet bed, table and seat and offer cute, soft and shiny gifts for it.',
    content:
      'The Sweets overload habitat is a room made of dessert, and the record is blunt about what it is for.\n\nThe requirement is a Sweet bed, a Sweet table and a Sweet seat. The habitat description says that being surrounded by all this sweet furniture will make you want to take your sweet time.\n\nThe record names Milcery as the only species there, at Rare, and both published recipes agree on the three items.\n\nThe species record gives the classification Cream Pokémon, the specialty Litter, Bright as its ideal habitat, and Rare as the rarity. The gift list runs to Cute stuff, Soft stuff, Shiny stuff, Looks like food and Glass stuff.\n\nTwo of the five are answered by the room. A cream and a sweet bed are Soft stuff, and the sweet table is Cute stuff in the most literal sense the record allows. Shiny stuff wants a polished or glittering object, and the sweet furniture is a good place to look for one.\n\nGlass stuff and Looks like food are the two that need something from the chest, and the second of them is a joke that the record plainly means.\n\nAlcremie is the other cream Pokémon in the set, and it holds the Accessory shop rather than this one.\n\nThe locations field lists every region on the island, so this room is not tied to one part of the map.\n\nThe sweet furniture is also a ready-made backdrop for the themed photographs the Dazzling story asks for, since it is already photogenic.',
    steps: [
      'Craft a Sweet bed, a Sweet table and a Sweet seat for the room.',
      'Keep the room bright, because the record lists Bright as the ideal habitat.',
      'Hand over the sweet table as a gift, since Soft stuff and Cute stuff are both on the list.',
      'Offer something polished, for the Shiny stuff tag.',
      'Add a glass item from the chest for the Glass stuff tag.',
      'Offer something that only looks edible, since Looks like food is on the record.',
    ],
    recommended_setup: [
      'A Sweets overload habitat built from a Sweet bed, a Sweet table and a Sweet seat.',
      'A polished or glittering item for the Shiny stuff tag.',
      'A glass item for the Glass stuff tag.',
      'A decorative item that resembles food, for the Looks like food tag.',
    ],
    common_mistakes: [
      'Building the room dark and cosy, when the record asks for Bright.',
      'Leaving out the seat, since the habitat needs all three sweet pieces.',
      'Taking Looks like food as a request for real food, when the record asks for a lookalike.',
      'Expecting the other cream Pokémon here, because the two hold different habitats.',
    ],
    faqs: [
      {
        question: 'How do I befriend Milcery in Pokemon Pokopia?',
        answer:
          'Build the Sweets overload habitat from a Sweet bed, a Sweet table and a Sweet seat, keep it bright, and gift cute, soft, shiny, food-like and glass items.',
      },
      {
        question: 'What does the Sweets overload cost?',
        answer:
          'One Sweet bed, one Sweet table and one Sweet seat. Both community sources list the same three items.',
      },
      {
        question: 'Which Pokemon share the Milcery habitat?',
        answer:
          'None. Milcery is listed as Rare and as the only visitor to the Sweets overload habitat.',
      },
      {
        question: 'What does Milcery want as gifts?',
        answer:
          'Cute stuff, Soft stuff, Shiny stuff, Looks like food and Glass stuff. The sweet furniture answers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Milcery and Alcremie.',
    sources: [
      serebiiRecord('milcery', 'Milcery'),
      serebiiRecord('alcremie', 'Alcremie'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['milcery', 'alcremie'],
    related_habitat_slugs: ['sweets-overload'],
    confirmed_context: [
      'The community Pokédex record for Milcery lists the classification as Cream Pokémon, the specialty as Litter, the ideal habitat as Bright, the rarity as Rare, and the favourites as Cute stuff, Soft stuff, Shiny stuff, Looks like food and Glass stuff.',
      'The Habitat Dex record for the Sweets overload lists its requirement as a Sweet bed, a Sweet table and a Sweet seat, describes it as a room of sweet furniture that makes you take your sweet time, and names Milcery as its only visitor.',
      'The Dazzling Decorations walkthrough lists the same three items for this habitat, so the two published recipes agree.',
      'The community Pokédex record for Alcremie lists the Accessory shop as its habitat, a different patch from this one.',
      'The community Pokédex locations field for Milcery lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Litter specialty affects the visit, so the page reports it and stops there.',
      'The record does not name an object for the Glass stuff tag, and the page does not guess which one carries it.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Milcery, Alcremie and the Sweets overload habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Alcremie

guides.push(
  makeGuide({
    id: 'guid383',
    title: 'How to Befriend Alcremie in Pokemon Pokopia',
    slug: 'how-to-befriend-alcremie-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend alcremie',
    seo_title: 'How to Befriend Alcremie in Pokemon Pokopia',
    seo_description:
      'Alcremie visits the Accessory shop in Pokemon Pokopia. Here is what the shop costs, why the story needs it and what the cream Pokémon wants.',
    image_alt:
      'Alcremie guide illustration: a small pink cream Pokémon wearing a sweet hat in a boutique',
    answer:
      'Alcremie in Pokemon Pokopia visits the Accessory shop, so set a School handbag with tables and offer cute, luxury, shiny and group gifts for it.',
    content:
      'The Accessory shop is the first habitat in the Dazzling set, because the Part 2 story starts with it.\n\nThe Serebii record lists one School handbag as the requirement. The community walkthrough gives a longer recipe, adding four Tables of any kind, and it is the version the story asks for: build the Accessory shop, bring the cream Pokémon in, and receive the butterfly doll.\n\nThe habitat description says it is a shop where a Pokémon who likes fashion will show off accessories. The record names Alcremie as the only visitor, as Common.\n\nThe species record gives the classification Cream Pokémon, the specialty Trendsetting, Bright as its ideal habitat, and Common as the rarity. The gift list runs to Cute stuff, Luxury, Group activities, Shiny stuff and Symbols.\n\nA shop answers four of those five by itself. Tables and displays are Symbols, a well-stocked counter is Luxury, and a boutique full of shiny things is Shiny stuff. Cute stuff is the tag the record is really asking about, and Group activities is the one a shop cannot supply alone, since a group needs more than one visitor.\n\nTrendsetting is the only specialty in the Dazzling set with no other holder, and the record does not explain what it does.\n\nMilcery is the other cream Pokémon, and it holds the Sweets overload rather than this room. The story also asks for habitats for Turtwig, Snubbull and Braixen along the way.\n\nThe locations field lists every region on the island.\n\nThe shop is the one habitat the story insists on, so it comes early.',
    steps: [
      'Craft one School handbag and four Tables for the shop, following the community recipe the story uses.',
      'Stock the counter with shiny accessories, for the Shiny stuff tag.',
      'Keep the shop bright and well laid out, because the record asks for Bright and Luxury.',
      'Place a symbol on display, such as a sign or a display piece.',
      'Put something cute in the shop as well, since Cute stuff is the tag the record leans on.',
      'Bring the cream Pokémon to the shop as the story asks, and expect a butterfly doll in return.',
    ],
    recommended_setup: [
      'An Accessory shop built from one School handbag and four Tables.',
      'A bright, tidy counter with good accessories on display.',
      'A shiny item for the Shiny stuff tag and a symbol for the Symbols tag.',
      'A cute item in the shop window, since Cute stuff is the tag the record leads with.',
    ],
    common_mistakes: [
      'Building only the handbag, when the story recipe lists four Tables as well.',
      'Expecting the butterfly doll for free, since the story asks for the habitat to be built and the Pokémon to be brought in.',
      'Leaving the shop dim, which works against the Bright ideal habitat.',
      'Assuming the other cream Pokémon shares this patch, because the two hold different habitats.',
    ],
    faqs: [
      {
        question: 'How do I befriend Alcremie in Pokemon Pokopia?',
        answer:
          'Build the Accessory shop from one School handbag and four Tables, keep it bright and stocked, and gift cute, luxury, group, shiny and symbol items.',
      },
      {
        question: 'Why does the story start with the Accessory shop?',
        answer:
          'The community walkthrough has you build it first at the Withered Wastelands Pokémon Center, bring the cream Pokémon in, and receive the butterfly doll in return.',
      },
      {
        question: 'Which Pokemon share the Alcremie habitat?',
        answer:
          'None. Alcremie is listed as Common and as the only visitor to the Accessory shop.',
      },
      {
        question: 'What does Alcremie want as gifts?',
        answer:
          'Cute stuff, Luxury, Group activities, Shiny stuff and Symbols. A stocked counter answers four of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Alcremie and Milcery.',
    sources: [
      serebiiRecord('alcremie', 'Alcremie'),
      serebiiRecord('milcery', 'Milcery'),
      serebiiRecord('turtwig', 'Turtwig'),
      serebiiRecord('snubbull', 'Snubbull'),
      serebiiRecord('braixen', 'Braixen'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['alcremie', 'milcery', 'turtwig', 'snubbull', 'braixen'],
    related_habitat_slugs: ['accessory-shop'],
    confirmed_context: [
      'The community Pokédex record for Alcremie lists the classification as Cream Pokémon, the specialty as Trendsetting, the ideal habitat as Bright, the rarity as Common, and the favourites as Cute stuff, Luxury, Group activities, Shiny stuff and Symbols.',
      'The Habitat Dex record for the Accessory shop lists its requirement as one School handbag, describes it as a shop where a Pokémon who likes fashion shows off accessories, and names Alcremie as its only visitor.',
      'The Dazzling Decorations walkthrough lists the Accessory shop as a School handbag times one plus a Table times four, and records that the Part 2 story begins by building it and bringing the cream Pokémon in for the butterfly doll.',
      'The same walkthrough records that the story also asks for habitats for Turtwig, Snubbull and Braixen.',
      'The community Pokédex locations field for Alcremie lists every region on the island.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two community sources give different recipes for this habitat, and the page states both rather than reconciling them.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain what the Trendsetting specialty does, so the page reports it and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Alcremie, Milcery and the Accessory shop were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ----------------------------------------------------------------- Cresselia

guides.push(
  makeGuide({
    id: 'guid384',
    title: 'How to Befriend Cresselia in Pokemon Pokopia',
    slug: 'how-to-befriend-cresselia-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend cresselia',
    seo_title: 'How to Befriend Cresselia in Pokemon Pokopia',
    seo_description:
      'Cresselia has no recorded habitat in Pokemon Pokopia yet. Here is what the community records confirm about its specialties, gifts and status.',
    image_alt:
      'Cresselia guide illustration: a crescent moon shaped Pokémon floating over a dark glass display',
    answer:
      'Cresselia in Pokemon Pokopia has no recorded habitat yet, so the page lists its specialties, gifts and what the community records confirm about it today.',
    content:
      'Cresselia is the twentieth and last entry in the Dazzling Decorations Pokédex list, and it is the one entry with no habitat attached to it.\n\nThe community Pokédex record gives the classification Lunar Pokémon, the specialties Gather and Hype, and Dark as its ideal habitat. The gift list runs to Strange stuff, Shiny stuff, Glass stuff, Letters and words and Symbols.\n\nThe habitat field is empty and the locations field is empty, so there is nothing here to build and nowhere to go looking.\n\nThat is a gap rather than a mystery. The Dazzling Decorations walkthrough lists the new entries as a block of twenty and gives a habitat recipe for each one except this, which is consistent with a species that is recorded but not yet placed on the island.\n\nThe gift list is the most useful thing on the record, because it tells you what to prepare ahead of time. Two of the five tags, Shiny stuff and Glass stuff, point at a dark corner with polished objects in it, and Letters and words plus Symbols point at a plaque or a display board. Strange stuff is the odd one out, and the record does not say what carries it.\n\nDark as the ideal habitat is worth taking seriously even now, since a Lunar Pokémon in a bright room would be the wrong room to build first.\n\nAlcremie and Milcery are the other two cream and Lunar-style entries in the same set, and both of them have habitats and gift lists you can act on today.',
    steps: [
      'Watch the community Pokédex for a habitat entry before you spend materials on this species.',
      'Note the gift list now, so the chest is stocked before the habitat appears.',
      'Prepare a polished object for the Shiny stuff tag.',
      'Set aside a glass item and a plaque or display board for the Glass stuff, Letters and words and Symbols tags.',
      'Keep a dark corner of the base ready, since the record lists Dark as the ideal habitat.',
      'Do not expect a spawn rate or a rarity yet, because the record carries neither.',
    ],
    recommended_setup: [
      'No habitat build, because the community record lists none for this species.',
      'A polished object and a glass item, covering the Shiny stuff and Glass stuff tags.',
      'A plaque or display board for the Letters and words and Symbols tags.',
      'A dark corner of the base, ready for the Dark ideal habitat on the record.',
    ],
    common_mistakes: [
      'Building a habitat on guesswork, when the record lists none for this species.',
      'Treating the empty rarity field as a Common or a Rare label.',
      'Expecting it to appear in the Dazzling set alongside the other nineteen entries.',
      'Reading the gift list as a confirmed visit, since the record gives no habitat and no location.',
    ],
    faqs: [
      {
        question: 'How do I befriend Cresselia in Pokemon Pokopia?',
        answer:
          'The community records list no habitat for this species yet, so the page covers its specialties, gift list and ideal habitat instead of a build.',
      },
      {
        question: 'Does Cresselia have a habitat in Pokemon Pokopia?',
        answer:
          'Not in the records reviewed on December 18, 2026. The habitat and locations fields are both empty for it.',
      },
      {
        question: 'What does Cresselia want as gifts?',
        answer:
          'Strange stuff, Shiny stuff, Glass stuff, Letters and words and Symbols. The list is confirmed even though the habitat is not.',
      },
      {
        question: 'Is Cresselia rare?',
        answer:
          'The record carries no rarity value for this species, so the page does not claim one.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The classification, specialties, ideal habitat and gift list come from the reviewed community Pokédex record, which lists no habitat and no locations for this species.',
    sources: [
      serebiiRecord('cresselia', 'Cresselia'),
      serebiiRecord('alcremie', 'Alcremie'),
      serebiiRecord('milcery', 'Milcery'),
      sourceHabitatDex,
      sourceDazzling,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Dazzling Decorations expansion, community records read December 18, 2026',
    related_pokedex: ['cresselia', 'alcremie', 'milcery'],
    related_habitat_slugs: [],
    confirmed_context: [
      'The community Pokédex record for Cresselia lists the classification as Lunar Pokémon, the specialty as Gather and Hype, the ideal habitat as Dark, and the favourites as Strange stuff, Shiny stuff, Glass stuff, Letters and words and Symbols.',
      'The habitat and locations fields on that record are both empty, and the roster record carries a field note saying that no habitat is listed for this species.',
      'The record carries no rarity value for Cresselia.',
      'The Dazzling Decorations walkthrough lists Cresselia as the twentieth new Pokédex entry and gives a habitat recipe for the other entries but not for this one.',
      'The community Pokédex records for Alcremie and Milcery list habitats for both of them in the same set.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'No habitat, location or rarity is claimed, because the records carry none for this species.',
      'The page deliberately does not guess a habitat from the Dark ideal habitat or from the gift list.',
      'The gallery of related species is a reading aid, and the page does not claim the three species share a habitat.',
    ],
    source_notes: [
      'The Pokédex record for Cresselia and the Dazzling Decorations walkthrough were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

release(guides)
