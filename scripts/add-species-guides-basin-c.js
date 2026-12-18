/**
 * Release script: twelve species guides for the Bubble Basin roster species
 * that had no guide page yet (Seadra, Kingdra, Corsola, Corphish, Crawdaunt,
 * Floatzel, Jellicent, Malamar, Bruxish, Dhelmise, Chewtle, Pincurchin).
 *
 * Species facts come from the reviewed community records in
 * src/data/pokedex-details.json and src/data/habitat-details.json, and the
 * basin spawn list and specialty notes are cross-checked against the
 * community Bubbly Basin guides.
 *
 * Idempotent: re-running upserts by slug.
 */

const {
  serebiiRecord,
  sourceHabitatDex,
  sourceDlcAll,
  sourceDlcRoster,
  sourceDlcHabitats,
  sourceNintendoTips,
  makeGuide,
  release,
} = require('./lib/speciesGuideRelease')

const guides = []

// -------------------------------------------------------------------- Seadra

guides.push(
  makeGuide({
    id: 'guid358',
    title: 'How to Befriend Seadra in Pokemon Pokopia',
    slug: 'how-to-befriend-seadra-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend seadra',
    seo_title: 'How to Befriend Seadra in Pokemon Pokopia',
    seo_description:
      'Seadra visits the Coral congregation in Pokemon Pokopia. Here is what the coral habitat costs, who shares it and what the seahorse wants.',
    image_alt:
      'Seadra guide illustration: a seahorse Pokémon curled around a piece of coral in an underwater habitat',
    answer:
      'Seadra in Pokemon Pokopia visits the Coral congregation, so place one Colorful coral, one Small coral and one Tall coral, then offer watery and sharp gifts.',
    content:
      'The Coral congregation is the only habitat in the basin where the whole seahorse line sits at once, and it costs three pieces of coral rather than a bundle of grass.\n\nThe habitat record lists one Colorful corals, one Small coral and one Tall coral. Its description says that Pokémon who are coral connoisseurs find them irresistible, which is a narrower description than most and explains why the residents are all water types.\n\nHorsea is listed as Common, Seadra as Common, Corsola as Rare and Kingdra as Very Rare. Two Common entries and a Rare one mean the patch is busy even on an ordinary visit.\n\nThe Seadra record gives the classification Dragon Pokémon, the specialties Water and Litter, and Humid as its ideal habitat. The gift list runs to Lots of water, Slender objects, Spinning stuff, Ocean vibes and Sharp stuff.\n\nSlender objects and Sharp stuff sit in the same cupboard, since a thin pointed object answers both tags at once. Spinning stuff asks for something that turns.\n\nHorsea, the smaller form, shares three of the five tags and adds Play spaces and Group activities where Seadra lists Sharp stuff and Ocean vibes, so one mixed chest covers the pair.\n\nLocations cover all six base regions and Bubbly Basin, so the seahorse line is one of the easier families to finish once the coral is in place.\n\nThe reef is also one of the cheapest patches in the basin, since three coral pieces and nothing else are all the record asks for, and it holds four species at once.',
    steps: [
      'Craft one Colorful corals, one Small coral and one Tall coral, which is the whole Coral congregation requirement.',
      'Place the three corals so the habitat reads as a reef rather than three loose pieces.',
      'Hand over a thin pointed object, which covers the Slender objects and Sharp stuff tags together.',
      'Add something that turns, since Spinning stuff is the tag with no substitute in the list.',
      'Keep the patch wet and open, because Humid is the ideal habitat on the Seadra record.',
      'Remember Horsea as well, since the same reef lists it as Common with a similar gift set.',
    ],
    recommended_setup: [
      'A Coral congregation built from one Colorful corals, one Small coral and one Tall coral.',
      'A thin pointed object for the Slender objects and Sharp stuff tags.',
      'A spinning toy for the Spinning stuff tag.',
      'A shared chest for Horsea, since the two forms want three of the same tags.',
    ],
    common_mistakes: [
      'Building the reef out of grass, when the habitat requirement is coral.',
      'Bringing only round or soft objects, when the record asks for slender and sharp ones.',
      'Expecting the Rare residents to arrive on the first visit, since the record gives no visit probability.',
      'Overlooking Horsea, which shares the patch and is the easier of the two forms.',
    ],
    faqs: [
      {
        question: 'How do I befriend Seadra in Pokemon Pokopia?',
        answer:
          'Build the Coral congregation from one Colorful corals, one Small coral and one Tall coral, and gift water, slender, spinning, ocean and sharp items.',
      },
      {
        question: 'Which Pokemon share the Seadra habitat?',
        answer:
          'Horsea and Seadra as Common, Corsola as Rare and Kingdra as Very Rare, all on the same three-piece coral patch.',
      },
      {
        question: 'Is Seadra rare?',
        answer:
          'It is listed as Common in the Coral congregation, and its locations field covers all six base regions as well as Bubbly Basin.',
      },
      {
        question: 'What does Seadra want as gifts?',
        answer:
          'Lots of water, Slender objects, Spinning stuff, Ocean vibes and Sharp stuff. One thin pointed object covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Seadra, Horsea, Corsola and Kingdra.',
    sources: [
      serebiiRecord('seadra', 'Seadra'),
      serebiiRecord('horsea', 'Horsea'),
      serebiiRecord('corsola', 'Corsola'),
      serebiiRecord('kingdra', 'Kingdra'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcRoster,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['seadra', 'horsea', 'corsola', 'kingdra'],
    related_habitat_slugs: ['coral-congregation'],
    confirmed_context: [
      'The community Pokédex record for Seadra lists the classification as Dragon Pokémon, the specialty as Water and Litter, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of water, Slender objects, Spinning stuff, Ocean vibes and Sharp stuff.',
      'The Habitat Dex record for the Coral congregation lists its requirement as one Colorful corals, one Small coral and one Tall coral, and describes it as colourful corals of various sizes that coral connoisseurs find irresistible.',
      'The same habitat record lists Horsea as Common, Corsola as Rare, Seadra as Common and Kingdra as Very Rare.',
      'The community Pokédex record for Horsea lists the specialty as Water, the ideal habitat as Humid and the rarity as Common, with favourites that include Lots of water, Slender objects and Spinning stuff.',
      'The community Bubbly Basin guide lists Horsea, Seadra and Kingdra among the confirmed basin spawns.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The relationship between the seahorse forms is taken from the shared habitat list and the consecutive Pokédex numbers, not from a stated evolution rule.',
      'The gift tags are treated as tags on gifts, and the record does not state how many items have to be handed over at once.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Seadra, Horsea, Corsola, Kingdra and the Coral congregation were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Kingdra

guides.push(
  makeGuide({
    id: 'guid359',
    title: 'How to Befriend Kingdra in Pokemon Pokopia',
    slug: 'how-to-befriend-kingdra-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend kingdra',
    seo_title: 'How to Befriend Kingdra in Pokemon Pokopia',
    seo_description:
      'Kingdra visits the Coral congregation and the Marine makeup stand in Pokemon Pokopia. Here is what each habitat costs and what it wants.',
    image_alt:
      'Kingdra guide illustration: a seahorse Pokémon in a shell and pearl dressing room under the sea',
    answer:
      'Kingdra in Pokemon Pokopia visits the Marine makeup stand and the Coral congregation, so build a marine dressing room and offer water and luxury gifts.',
    content:
      'Kingdra has two habitats, and the second one holds nobody else, which makes it the cheapest route in the basin for a Very Rare species.\n\nThe Marine makeup stand asks for a Marine closet, a Marine dresser and a Marine chair. Its description calls it an elegant space adorned with shell and pearl furniture, and the habitat record lists Kingdra as its only visitor.\n\nThe other habitat is the Coral congregation, built from one Colorful corals, one Small coral and one Tall coral. There the record lists Kingdra as Very Rare, alongside Horsea and Seadra as Common and Corsola as Rare.\n\nThe species record gives the classification Dragon Pokémon, the specialties Water and Litter, and Dark as its ideal habitat. The gift list runs to Lots of water, Slender objects, Luxury, Exercise and Nice breezes.\n\nTwo of those five describe the room rather than a gift. Luxury and Nice breezes both ask for elegance and open air, and a shell-and-pearl dressing room with a view answers both at once.\n\nDark is the part that separates Kingdra from Seadra, whose record lists Humid. The same patch, lit differently, is the whole difference between the two forms.\n\nExercise and Slender objects are the two tags the room cannot answer, and both need something from the chest rather than from the build.\n\nLocations cover all six base regions and Bubbly Basin, so the line is available as soon as the basin is open.\n\nThe dressing room also gives the line a second route, which matters when a Very Rare label means fewer visits than a Common one.',
    steps: [
      'Craft a Marine closet, a Marine dresser and a Marine chair for the Marine makeup stand.',
      'Keep that habitat dim, because the Kingdra record lists Dark as its ideal habitat.',
      'Leave the room open to the water view, since Nice breezes and Luxury are both on the gift list.',
      'Hand over a slender object and a play object, because those two tags are not answered by the furniture.',
      'Add the Coral congregation as a second route, since the record lists Kingdra as Very Rare there too.',
      'Check both patches rather than one, since the record does not tie the species to a single habitat.',
    ],
    recommended_setup: [
      'A Marine makeup stand built from a Marine closet, a Marine dresser and a Marine chair.',
      'A dim corner of the base, matching the Dark ideal habitat on the record.',
      'A slender object and a play object for the two tags the room does not answer.',
      'A Coral congregation as the second route for a Very Rare species.',
    ],
    common_mistakes: [
      'Spending the reef materials first, when the marine dressing room is the cheaper of the two habitats.',
      'Leaving the room brightly lit, which works against the Dark ideal habitat.',
      'Assuming the reef is required, since the record lists two separate habitats for the same species.',
      'Reading Very Rare as a promise, since neither record gives a visit probability.',
    ],
    faqs: [
      {
        question: 'How do I befriend Kingdra in Pokemon Pokopia?',
        answer:
          'Build the Marine makeup stand from a Marine closet, Marine dresser and Marine chair, keep it dim, and gift water, slender, luxury, exercise and breeze items.',
      },
      {
        question: 'Which Kingdra habitat is cheaper?',
        answer:
          'The Marine makeup stand. It needs three marine furniture items and holds Kingdra alone, while the Coral congregation needs coral and also hosts Horsea, Seadra and Corsola.',
      },
      {
        question: 'Is Kingdra rare?',
        answer:
          'It is listed as Very Rare in the Coral congregation and as Rare in the Marine makeup stand, so the dressing room is the softer of the two routes.',
      },
      {
        question: 'What does Kingdra want as gifts?',
        answer:
          'Lots of water, Slender objects, Luxury, Exercise and Nice breezes. A elegant marine room covers the luxury and breeze tags on its own.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Kingdra, Seadra, Horsea and Corsola.',
    sources: [
      serebiiRecord('kingdra', 'Kingdra'),
      serebiiRecord('seadra', 'Seadra'),
      serebiiRecord('horsea', 'Horsea'),
      serebiiRecord('corsola', 'Corsola'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['kingdra', 'seadra', 'horsea', 'corsola'],
    related_habitat_slugs: ['marine-makeup-stand', 'coral-congregation'],
    confirmed_context: [
      'The community Pokédex record for Kingdra lists the classification as Dragon Pokémon, the specialty as Water and Litter, the ideal habitat as Dark, the rarity as Very Rare, and the favourites as Lots of water, Slender objects, Luxury, Exercise and Nice breezes.',
      'The Habitat Dex record for the Marine makeup stand lists its requirement as a Marine closet, a Marine dresser and a Marine chair, and describes it as an elegant space adorned with shell and pearl furniture.',
      'The same habitat record lists Kingdra as its only visitor, at Rare.',
      'The Habitat Dex record for the Coral congregation lists Kingdra as Very Rare, alongside Horsea as Common, Corsola as Rare and Seadra as Common.',
      'The community Bubbly Basin guide lists Kingdra among the confirmed basin spawns and names the lampion as an item several habitats share.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Dark ideal habitat is applied to the lighting of a habitat, so the page describes the room and leaves the lighting judgement to the reader.',
      'The two habitats are reported separately because the record lists both, and the page does not claim one is more reliable than the other.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Kingdra, Seadra, Horsea, Corsola, the Marine makeup stand and the Coral congregation were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Corsola

guides.push(
  makeGuide({
    id: 'guid360',
    title: 'How to Befriend Corsola in Pokemon Pokopia',
    slug: 'how-to-befriend-corsola-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend corsola',
    seo_title: 'How to Befriend Corsola in Pokemon Pokopia',
    seo_description:
      'Corsola visits the Basin tall grass and coral and the Coral congregation in Pokemon Pokopia. Here is what both habitats cost and the gifts it wants.',
    image_alt:
      'Corsola guide illustration: a white coral Pokémon resting on a patch of seabed grass and coral',
    answer:
      'Corsola in Pokemon Pokopia visits the Basin tall grass and coral and the Coral congregation, so build both and offer stone, glass and nature gifts.',
    content:
      'Corsola is the Grow specialist in the basin. The community roster guide calls it the dedicated Grow Pokémon and says no other Grow specialty is confirmed in the basin list, which makes it worth building early if you are short on production.\n\nThe Coral congregation asks for one Colorful corals, one Small coral and one Tall coral, and its description says that Pokémon who are coral connoisseurs find them irresistible. The habitat record lists Horsea and Seadra as Common, Corsola as Rare and Kingdra as Very Rare.\n\nThe second habitat is the Basin tall grass and coral, built from four Seabed tall grass with one Small coral and one Tall coral. Its description calls it bushy tall grass and a variety of corals, a perfect resting spot for Pokémon, and it lists Corsola as Common, Shellder as Common and Swampert as Very Rare.\n\nThe species record gives the classification Coral Pokémon, the specialty Grow, and Warm as its ideal habitat. The gift list runs to Lots of water, Stone stuff, Lots of nature, Glass stuff and Cleanliness.\n\nGlass stuff and Cleanliness are the two tags a coral patch answers by itself, since a glass ornament in a tidy reef covers both. Lots of nature and Lots of water are the other pair, and Stone stuff is the odd one out.\n\nBoth habitats sit in the first half of the basin region list, so this is an early basin build rather than a late one.\n\nLocations cover all six base regions and Bubbly Basin, so the species is not tied to the new area alone.',
    steps: [
      'Craft four Seabed tall grass with one Small coral and one Tall coral for the Basin tall grass and coral habitat.',
      'Add the Coral congregation as well, since the record lists Corsola Rare there and Common in the grass.',
      'Hand over a glass ornament, which covers the Glass stuff tag.',
      'Keep the reef tidy, because Cleanliness is on the same list as the glass tag.',
      'Place a stone and a natural object in the habitat as well, for Stone stuff and Lots of nature.',
      'Keep the patch warm rather than shaded, because the Corsola record lists Warm as its ideal habitat.',
    ],
    recommended_setup: [
      'A Basin tall grass and coral habitat from four Seabed tall grass, one Small coral and one Tall coral.',
      'A Coral congregation from one Colorful corals, one Small coral and one Tall coral as the second route.',
      'A glass ornament kept in the chest for the Glass stuff tag.',
      'A stone and a natural object, covering the Stone stuff and Lots of nature tags.',
    ],
    common_mistakes: [
      'Building only the reef, when the grass habitat lists Corsola as Common and the reef as Rare.',
      'Leaving clutter inside the habitat, which works against the Cleanliness tag.',
      'Reading Grow as a claim about yield, since the record lists the specialty and nothing more.',
      'Saving the coral for later, even though both habitats sit early in the basin region list.',
    ],
    faqs: [
      {
        question: 'How do I befriend Corsola in Pokemon Pokopia?',
        answer:
          'Build the Basin tall grass and coral habitat from four Seabed tall grass and two corals, and gift water, stone, nature, glass and clean items.',
      },
      {
        question: 'Which Corsola habitat is easier?',
        answer:
          'The Basin tall grass and coral habitat, which lists Corsola as Common, while the Coral congregation lists it as Rare alongside the seahorse line.',
      },
      {
        question: 'What specialty does Corsola have?',
        answer:
          'Grow. The community basin roster guide describes it as the dedicated Grow Pokémon and says no other Grow specialty is confirmed in the basin list.',
      },
      {
        question: 'What does Corsola want as gifts?',
        answer:
          'Lots of water, Stone stuff, Lots of nature, Glass stuff and Cleanliness. A glass ornament and a tidy habitat cover two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Corsola and its two habitats.',
    sources: [
      serebiiRecord('corsola', 'Corsola'),
      serebiiRecord('horsea', 'Horsea'),
      serebiiRecord('seadra', 'Seadra'),
      serebiiRecord('kingdra', 'Kingdra'),
      serebiiRecord('shellder', 'Shellder'),
      serebiiRecord('swampert', 'Swampert'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcRoster,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['corsola', 'horsea', 'seadra', 'kingdra', 'shellder', 'swampert'],
    related_habitat_slugs: ['basin-tall-grass-and-coral', 'coral-congregation'],
    confirmed_context: [
      'The community Pokédex record for Corsola lists the classification as Coral Pokémon, the specialty as Grow, the ideal habitat as Warm, the rarity as Common, and the favourites as Lots of water, Stone stuff, Lots of nature, Glass stuff and Cleanliness.',
      'The Habitat Dex record for the Basin tall grass and coral habitat lists its requirement as four Seabed tall grass, one Small coral and one Tall coral, and lists Corsola as Common, Shellder as Common and Swampert as Very Rare.',
      'The Habitat Dex record for the Coral congregation lists its requirement as one Colorful corals, one Small coral and one Tall coral, and lists Corsola as Rare.',
      'The community Bubbly Basin roster guide describes Corsola as the dedicated Grow Pokémon and states that no other Grow specialty is confirmed in the basin list.',
      'The community Bubbly Basin guide lists Corsola among the confirmed basin spawns.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The claim that Corsola is the only Grow specialty in the basin comes from the community roster guide and is reported as that guide states it, not as a verified count.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The two habitats give different rarity labels for the same species, and the page reports both without choosing between them.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Corsola, its two habitats and the basin roster guide were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Corphish

guides.push(
  makeGuide({
    id: 'guid361',
    title: 'How to Befriend Corphish in Pokemon Pokopia',
    slug: 'how-to-befriend-corphish-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend corphish',
    seo_title: 'How to Befriend Corphish in Pokemon Pokopia',
    seo_description:
      'Corphish visits the Sandy basin tall grass and the Sandy digging spot in Pokemon Pokopia. Here is what both habitats cost and the gifts it wants.',
    image_alt:
      'Corphish guide illustration: a small red crab Pokémon beside a sandpit in the basin',
    answer:
      'Corphish in Pokemon Pokopia visits the Sandy digging spot and the Sandy basin tall grass, so add a Sandpile and offer construction and play gifts.',
    content:
      'Corphish has two habitats, one of them a sandpit and the other a patch of basin grass with a sandpile on the side.\n\nThe Sandy digging spot asks for one Sandpile and one Sandtoys, and its description tells you to get a rake and shovel and start digging until you find what you are after. The habitat record lists Shellder as Common, Corphish as Common and Crawdaunt as Rare.\n\nThe Sandy basin tall grass habitat costs one Sandpile and four Seabed tall grass. Its description says that both the basin tall grass and the pile of sand are hiding spots for Pokémon, and it lists Corphish as its only visitor.\n\nThe species record gives the classification Ruffian Pokémon, the specialty Build, and Humid as its ideal habitat. The gift list runs to Lots of water, Construction, Exercise, Lots of nature and Play spaces.\n\nConstruction and Exercise are the two tags that fit the dig site, since a building project and something to play with sit well next to a sandpit full of toys. Play spaces also answers the Sandtoys requirement directly.\n\nThe evolved form on the same patch adds Crush to the specialty list, along with Luxury and Healing on the gift list, so a chest aimed at Corphish is not a chest aimed at Crawdaunt.\n\nLocations cover all six base regions and Bubbly Basin, so the line is available as soon as the basin is unlocked.\n\nThe two habitats also sit close together in the region list, so one trip to the basin covers both patches.',
    steps: [
      'Craft one Sandpile and one Sandtoys for the Sandy digging spot.',
      'Place a rake and shovel inside the habitat, since the description asks for them.',
      'Hand over construction materials, because Construction is the first tag on the Corphish record.',
      'Add a play object as well, which covers Exercise and Play spaces at the same time.',
      'Build the Sandy basin tall grass as a second route, from one Sandpile and four Seabed tall grass.',
      'Keep the patch wet, because the record lists Humid as the ideal habitat for the crab.',
    ],
    recommended_setup: [
      'A Sandy digging spot built from one Sandpile and one Sandtoys.',
      'A Sandy basin tall grass habitat from one Sandpile and four Seabed tall grass as the second route.',
      'Construction materials kept in the chest for the Construction tag.',
      'A toy and something to play with, covering Exercise and Play spaces together.',
    ],
    common_mistakes: [
      'Filling the sandpit with what you want to dig out, since the habitat record lists Shellder there as well.',
      'Skipping the play object, because the record asks for Exercise and Play spaces rather than food.',
      'Assuming one habitat covers the line, when the two records give different gift lists.',
      'Waiting for a Rare visitor at a habitat that lists the species as Common, which usually means looking elsewhere.',
    ],
    faqs: [
      {
        question: 'How do I befriend Corphish in Pokemon Pokopia?',
        answer:
          'Build the Sandy digging spot from one Sandpile and one Sandtoys, keep the patch humid, and gift water, construction, exercise, nature and play items.',
      },
      {
        question: 'Which Corphish habitat is cheapest?',
        answer:
          'The dig site needs one Sandpile and one Sandtoys. The grassy patch needs one Sandpile and four Seabed tall grass.',
      },
      {
        question: 'Does the dig site also hold Crawdaunt?',
        answer:
          'Yes. The habitat record lists Shellder as Common, Corphish as Common and Crawdaunt as Rare in the same sandy digging spot.',
      },
      {
        question: 'What does Corphish want as gifts?',
        answer:
          'Lots of water, Construction, Exercise, Lots of nature and Play spaces. One building item and one toy cover three of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Corphish, Crawdaunt and their two habitats.',
    sources: [
      serebiiRecord('corphish', 'Corphish'),
      serebiiRecord('crawdaunt', 'Crawdaunt'),
      serebiiRecord('shellder', 'Shellder'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['corphish', 'crawdaunt', 'shellder'],
    related_habitat_slugs: ['sandy-digging-spot', 'sandy-basin-tall-grass'],
    confirmed_context: [
      'The community Pokédex record for Corphish lists the classification as Ruffian Pokémon, the specialty as Build, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of water, Construction, Exercise, Lots of nature and Play spaces.',
      'The Habitat Dex record for the Sandy digging spot lists its requirement as one Sandpile and one Sandtoys, describes it as a place to dig until you find what you are after, and lists Shellder as Common, Corphish as Common and Crawdaunt as Rare.',
      'The Habitat Dex record for the Sandy basin tall grass lists its requirement as one Sandpile and four Seabed tall grass and lists Corphish as its only visitor.',
      'The community Bubbly Basin guide lists Corphish and Crawdaunt among the confirmed basin spawns.',
      'The community Pokédex record for Crawdaunt lists the specialty as Build and Crush and a gift list that includes Luxury and Healing, which the Corphish record does not.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The relationship between the two crab forms is taken from the shared habitat list and the consecutive Pokédex numbers, not from a stated evolution rule.',
      'The gift tags are treated as tags on gifts, and the record does not state how many items have to be handed over at once.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Corphish, Crawdaunt, Shellder and the two sandy habitats were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ----------------------------------------------------------------- Crawdaunt

guides.push(
  makeGuide({
    id: 'guid362',
    title: 'How to Befriend Crawdaunt in Pokemon Pokopia',
    slug: 'how-to-befriend-crawdaunt-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend crawdaunt',
    seo_title: 'How to Befriend Crawdaunt in Pokemon Pokopia',
    seo_description:
      'Crawdaunt visits the Sandy digging spot in Pokemon Pokopia. Here is what the sandpit costs, who shares it and what the rogue crab wants.',
    image_alt:
      'Crawdaunt guide illustration: a large dark crab Pokémon standing in a sandpit with sand toys',
    answer:
      'Crawdaunt in Pokemon Pokopia visits the Sandy digging spot, so add a Sandpile and Sandtoys, then hand over construction, healing, play and luxury gifts there.',
    content:
      'Crawdaunt shares its habitat with the form it grows from, so one sandpit covers the whole line.\n\nThe Sandy digging spot asks for one Sandpile and one Sandtoys. Its description tells you to get a rake and shovel, then start digging until you find what you are after, and the habitat record lists Shellder as Common, Corphish as Common and Crawdaunt as Rare.\n\nThat makes it the cheapest way to see a Rare species in the basin. One sandpit and one set of sand toys brings in three species at once, and only Crawdaunt among them is Rare.\n\nThe species record gives the classification Rogue Pokémon, the specialties Build and Crush, and Humid as its ideal habitat. The gift list runs to Lots of water, Construction, Exercise, Healing and Luxury.\n\nCrush is the specialty the smaller form does not carry, and it arrives alongside the Luxury and Healing tags that the Corphish record does not ask for, so the two forms need slightly different gifts from the same chest.\n\nHealing is also the tag that fits the sandpit better than any other, since the dig site is where the reward comes out of the ground.\n\nThe habitat record lists no time-of-day or weather restriction for the dig site, so the patch can be dug once and then checked whenever you are on the island.\n\nLocations cover all six base regions and Bubbly Basin.\n\nOne sandpit therefore covers three species, which is the best return on materials anywhere in the basin.',
    steps: [
      'Craft one Sandpile and one Sandtoys for the Sandy digging spot.',
      'Put a rake and shovel inside, since the habitat description asks for both.',
      'Hand over construction materials and a play object, covering Construction and Exercise.',
      'Add something healing as well, because Healing is on the record and nothing else answers it.',
      'Save one luxurious item for the evolved form, since the smaller record does not ask for Luxury.',
      'Check the same patch as Corphish and Shellder, because all three are listed there.',
    ],
    recommended_setup: [
      'A Sandy digging spot built from one Sandpile and one Sandtoys.',
      'A rake and shovel placed in the habitat, as the description asks.',
      'Construction materials and a play object for the two activity tags.',
      'A healing item and a luxury item kept aside for the tags only the evolved form asks for.',
    ],
    common_mistakes: [
      'Chasing Crawdaunt without Shellder and Corphish, since the same patch lists all three.',
      'Gifting only food, when the record asks for construction, healing and luxury instead.',
      'Looking for a second habitat, because the record lists only the sandy digging spot for this species.',
      'Expecting the Rare label to arrive on the first dig, since the record gives no visit probability.',
    ],
    faqs: [
      {
        question: 'How do I befriend Crawdaunt in Pokemon Pokopia?',
        answer:
          'Build the Sandy digging spot from one Sandpile and one Sandtoys, add a rake and shovel, and gift water, construction, exercise, healing and luxury items.',
      },
      {
        question: 'Which Pokemon share the Crawdaunt habitat?',
        answer:
          'Shellder as Common, Corphish as Common and Crawdaunt as Rare, all listed in the Sandy digging spot.',
      },
      {
        question: 'Is Crawdaunt rare?',
        answer:
          'It is listed as Rare in the sandy digging spot, and its locations field covers all six base regions as well as Bubbly Basin.',
      },
      {
        question: 'What does Crawdaunt want as gifts?',
        answer:
          'Lots of water, Construction, Exercise, Healing and Luxury. Building materials and a play object cover three of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Crawdaunt, Corphish and Shellder.',
    sources: [
      serebiiRecord('crawdaunt', 'Crawdaunt'),
      serebiiRecord('corphish', 'Corphish'),
      serebiiRecord('shellder', 'Shellder'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['crawdaunt', 'corphish', 'shellder'],
    related_habitat_slugs: ['sandy-digging-spot'],
    confirmed_context: [
      'The community Pokédex record for Crawdaunt lists the classification as Rogue Pokémon, the specialty as Build and Crush, the ideal habitat as Humid, the rarity as Rare, and the favourites as Lots of water, Construction, Exercise, Healing and Luxury.',
      'The Habitat Dex record for the Sandy digging spot lists its requirement as one Sandpile and one Sandtoys, describes it as a place to dig until you find what you are after, and lists Shellder as Common, Corphish as Common and Crawdaunt as Rare.',
      'The community Pokédex record for Corphish lists the specialty as Build and a gift list without Luxury or Healing.',
      'The community Bubbly Basin guide lists Crawdaunt and Corphish among the confirmed basin spawns.',
      'The community guide that lists every new basin species names the Sandy digging spot as the habitat for both crab forms.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The relationship between the two crab forms is taken from the shared habitat list and the consecutive Pokédex numbers, not from a stated evolution rule.',
      'The habitat record lists no time-of-day or weather restriction, which is reported as an absence in the record.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Crawdaunt, Corphish, Shellder and the Sandy digging spot were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Floatzel

guides.push(
  makeGuide({
    id: 'guid363',
    title: 'How to Befriend Floatzel in Pokemon Pokopia',
    slug: 'how-to-befriend-floatzel-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend floatzel',
    seo_title: 'How to Befriend Floatzel in Pokemon Pokopia',
    seo_description:
      'Floatzel visits the Marine shop in Pokemon Pokopia. Here is what the cash register costs, what the record lists and what the weasel wants.',
    image_alt:
      'Floatzel guide illustration: a sea weasel Pokémon behind a shop counter in an underwater store',
    answer:
      'Floatzel in Pokemon Pokopia visits the Marine shop, so place one Cash register on the counter and offer soft, spinning, healing and clean gifts for it.',
    content:
      'The Marine shop is a single-item habitat, and the item is a Cash register. That makes this one of the cheapest species in the basin to go after, because one register is the whole requirement.\n\nThe habitat description says to power up the cash register and you will be ready for business in no time, even underwater, and the habitat record lists Floatzel as its only visitor.\n\nThe species record gives the classification Sea Weasel Pokémon, the specialties Trade and Build, and Bright as its ideal habitat. The gift list runs to Lots of water, Soft stuff, Spinning stuff, Healing and Cleanliness.\n\nSpinning stuff and Healing are the pair that need thought, because the register is a shop counter rather than a play area, and the record does not say which object answers either tag. Soft stuff and Cleanliness are easier to place, since a tidy counter with a soft item on it covers both.\n\nTrade is the specialty worth noting. It marks this as the species to swap with rather than the one to catch, and the community basin guide lists both Floatzel and the smaller Buizel among the confirmed basin spawns.\n\nLocations are narrow. Floatzel is listed for Cloud Island and Bubbly Basin only, unlike most basin species, which are also listed across the six base regions.\n\nThe habitat record lists no time-of-day or weather restriction, so the shop can be opened once and left running.\n\nA single register for one species is the leanest build in the region, and the shop stays open between checks.',
    steps: [
      'Craft one Cash register and place it as the Marine shop habitat.',
      'Power the register up, since the habitat description asks for it before the shop opens.',
      'Keep the counter tidy, because Cleanliness is on the gift list and the shop is the sort of place to clutter.',
      'Hand over a soft item, which covers the Soft stuff tag.',
      'Find something that turns and something that heals, since those two tags are not answered by the shop itself.',
      'Look in Cloud Island as well as the basin, because the record lists both locations for this species.',
    ],
    recommended_setup: [
      'A Marine shop built from a single Cash register.',
      'A tidy counter area with the storage chest out of sight, to match the Cleanliness tag.',
      'A soft item and a spinning toy for the two easy tags.',
      'A healing item, which the record asks for and the shop does not supply.',
    ],
    common_mistakes: [
      'Building a second habitat, when the record lists only the Marine shop for this species.',
      'Leaving the counter covered in items, which works against the Cleanliness tag.',
      'Searching the base regions, since the locations field lists Cloud Island and Bubbly Basin only.',
      'Expecting the shop to answer the Healing tag, because the counter is not a healing object.',
    ],
    faqs: [
      {
        question: 'How do I befriend Floatzel in Pokemon Pokopia?',
        answer:
          'Build the Marine shop from one Cash register, keep the counter tidy and bright, and gift water, soft, spinning, healing and clean items.',
      },
      {
        question: 'What does the Marine shop cost?',
        answer:
          'One Cash register. It is the only item the habitat record lists, which makes it one of the cheapest habitats in the basin.',
      },
      {
        question: 'Where can Floatzel be found?',
        answer:
          'The record lists Cloud Island and Bubbly Basin for this species, a narrower range than most of the basin roster.',
      },
      {
        question: 'What does Floatzel want as gifts?',
        answer:
          'Lots of water, Soft stuff, Spinning stuff, Healing and Cleanliness. A soft item and a tidy counter cover two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Floatzel and the Marine shop.',
    sources: [
      serebiiRecord('floatzel', 'Floatzel'),
      serebiiRecord('buizel', 'Buizel'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['floatzel', 'buizel'],
    related_habitat_slugs: ['marine-shop'],
    confirmed_context: [
      'The community Pokédex record for Floatzel lists the classification as Sea Weasel Pokémon, the specialty as Trade and Build, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of water, Soft stuff, Spinning stuff, Healing and Cleanliness.',
      'The Habitat Dex record for the Marine shop lists its requirement as one Cash register, describes it as a shop that works even underwater, and names Floatzel as its only visitor.',
      'The community Pokédex locations field for Floatzel lists Cloud Island and Bubbly Basin.',
      'The community Bubbly Basin guide lists both Floatzel and Buizel among the confirmed basin spawns.',
      'The community Pokédex record for Buizel lists the habitat as the Smoothie-making spot and the Basin tall grass, with Buizel numbered immediately before Floatzel in the basin Pokédex.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Trade specialty works in a habitat, so the page reports it and stops there.',
      'The location list is reported as recorded, and the page does not explain why this species has a narrower range than the rest of the basin roster.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Floatzel, Buizel and the Marine shop were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ----------------------------------------------------------------- Jellicent

guides.push(
  makeGuide({
    id: 'guid364',
    title: 'How to Befriend Jellicent in Pokemon Pokopia',
    slug: 'how-to-befriend-jellicent-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend jellicent',
    seo_title: 'How to Befriend Jellicent in Pokemon Pokopia',
    seo_description:
      'Jellicent visits the Marine teatime habitat in Pokemon Pokopia. Here is what the five-item build costs and what the jellyfish wants as gifts.',
    image_alt:
      'Jellicent guide illustration: a jellyfish Pokémon floating above a bottled ship on a chic tea table',
    answer:
      'Jellicent in Pokemon Pokopia visits the Marine teatime habitat, so set a chic table, two chairs, a cart, a tea set and a bottled ship inside.',
    content:
      'The Marine teatime is the most expensive single habitat in the basin, and it is the only place the jellyfish line appears.\n\nThe requirement is one Chic table, two Chic chairs, a Push cart, a Tea set and a Bottled ship. The habitat description calls it a place to relax and enjoy teatime in a chic space while admiring a bottled ship.\n\nBoth forms are listed as Rare there, the female form and the male form, and nothing else visits the patch. A five-item build for two Rare species is not a bargain, but there is no cheaper alternative on the list.\n\nThe species record gives the classification Floating Pokémon, the specialties Search and Burn, and Dark as its ideal habitat. The gift list runs to Lots of water, Spooky stuff, Ocean vibes, Rides and Luxury.\n\nThe bottled ship in the middle of the habitat is the reason two of those tags work without another gift. Luxury and Ocean vibes both fall out of a chic space with a model ship in it, and the push cart doubles as the Rides object.\n\nSpooky stuff is the tag that needs something extra, and Dark is the lighting the record asks for.\n\nSearch and Burn is an unusual pairing. The community basin roster guide notes that Burn appears on Frillish, which also carries Search, so the jellyfish and its ghost cousin are the two lines that hold that combination.\n\nLocations cover all six base regions and Bubbly Basin.\n\nFive items is a heavy ask for a two-species patch, but the record lists no alternative habitat for either form.',
    steps: [
      'Craft a Chic table, two Chic chairs, a Push cart, a Tea set and a Bottled ship for the Marine teatime.',
      'Set the bottled ship in the middle of the table, since the description has you admiring it.',
      'Keep the room dim, because the Jellicent record lists Dark as its ideal habitat.',
      'Leave the push cart in place, since it answers the Rides tag without another gift.',
      'Add a spooky item to the chest, because Spooky stuff is the one tag the room does not cover.',
      'Build both forms at once, since the habitat record lists the female form and the male form as Rare in the same patch.',
    ],
    recommended_setup: [
      'A Marine teatime built from a Chic table, two Chic chairs, a Push cart, a Tea set and a Bottled ship.',
      'A dim corner of the base to match the Dark ideal habitat on the record.',
      'The push cart kept inside the habitat, where it answers the Rides tag.',
      'A spooky item set aside, since the room itself does not supply that tag.',
    ],
    common_mistakes: [
      'Leaving out the Bottled ship, which is the item the habitat is named for and the one that covers the luxury tag.',
      'Building the room brightly, which works against the Dark ideal habitat.',
      'Gifting only the room, and forgetting that Spooky stuff is on the list with nothing in the build behind it.',
      'Splitting the two forms across different habitats, when the record lists both Rare in the same one.',
    ],
    faqs: [
      {
        question: 'How do I befriend Jellicent in Pokemon Pokopia?',
        answer:
          'Build the Marine teatime from a Chic table, two Chic chairs, a Push cart, a Tea set and a Bottled ship, keep it dim, and gift spooky items.',
      },
      {
        question: 'What does the Marine teatime cost?',
        answer:
          'Five items: one Chic table, two Chic chairs, one Push cart, one Tea set and one Bottled ship. It is the heaviest single habitat in the basin roster.',
      },
      {
        question: 'Can both Jellicent forms be caught?',
        answer:
          'The habitat record lists the female form and the male form as Rare in the same Marine teatime, so one build covers both.',
      },
      {
        question: 'What does Jellicent want as gifts?',
        answer:
          'Lots of water, Spooky stuff, Ocean vibes, Rides and Luxury. The bottled ship and the push cart inside the habitat answer three of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Jellicent and the Marine teatime.',
    sources: [
      serebiiRecord('jellicent', 'Jellicent'),
      serebiiRecord('frillish', 'Frillish'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['jellicent', 'frillish'],
    related_habitat_slugs: ['marine-teatime'],
    confirmed_context: [
      'The community Pokédex record for Jellicent lists the classification as Floating Pokémon, the specialty as Search and Burn, the ideal habitat as Dark, the rarity as Rare, and the favourites as Lots of water, Spooky stuff, Ocean vibes, Rides and Luxury.',
      'The Habitat Dex record for the Marine teatime lists its requirement as one Chic table, two Chic chairs, one Push cart, one Tea set and one Bottled ship, and describes it as a chic space for teatime with a bottled ship to admire.',
      'The same habitat record lists the Jellicent female form and the Jellicent male form as Rare, and no other species.',
      'The community Bubbly Basin roster guide notes that Burn is a rare specialty in the basin and appears on Frillish, which also carries Search.',
      'The community Bubbly Basin guide lists Jellicent and Frillish among the confirmed basin spawns.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The two Jellicent forms are listed separately in the habitat record, and the page does not explain how the forms differ in the gift list, because the record does not say.',
      'The community roster guide lists Jellicent among the lines whose final form specialty is still to be confirmed, so the specialty on this page comes from the species record alone.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Jellicent, Frillish and the Marine teatime were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Malamar

guides.push(
  makeGuide({
    id: 'guid365',
    title: 'How to Befriend Malamar in Pokemon Pokopia',
    slug: 'how-to-befriend-malamar-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend malamar',
    seo_title: 'How to Befriend Malamar in Pokemon Pokopia',
    seo_description:
      'Malamar visits the Topsy-turvy habitat in Pokemon Pokopia. Here is what the lampions cost and what the upside-down squid wants as gifts.',
    image_alt:
      'Malamar guide illustration: a squid Pokémon hanging upside down under a row of glowing lanterns',
    answer:
      'Malamar in Pokemon Pokopia visits the Topsy-turvy habitat, so hang three Lampion in a row and offer complicated, colourful, spooky and lettered gifts for it.',
    content:
      'Topsy-turvy is the cheapest Rare species in the basin, because it takes three lamps and nothing else.\n\nThe habitat record lists its requirement as three Lampion. The description says a row of lampions hanging upside down, but that is fine as long as they shine brightly, and the only species listed there is Malamar as Rare.\n\nThe community basin guide makes the same point from the other direction, listing Lampion as the item needed for three habitats in the region and recommending Topsy-turvy first for anyone who wants Malamar soon.\n\nThe species record gives the classification Overturning Pokémon, the specialties Gather and Teleport, and Bright as its ideal habitat. The gift list runs to Complicated stuff, Strange stuff, Colorful stuff, Spooky stuff and Letters and words.\n\nComplicated stuff and Letters and words are the two tags that decide how the habitat is decorated. A clock face or a sign board answers both, and it is also the kind of object a row of hanging lanterns wants beside it.\n\nStrange stuff and Spooky stuff cover the rest of the list, and neither is answered by the lamps themselves.\n\nGather and Teleport is an unusual pair for a single species, and the record does not explain how either one affects the visit.\n\nLocations cover all six base regions and Bubbly Basin, so this is one of the easier Rare species to plan around.\n\nBruxish shares the same Gather and Teleport specialty pair, so the two species are worth checking on the same trip through the basin.',
    steps: [
      'Craft three Lampion and hang them in a row, which is the whole Topsy-turvy requirement.',
      'Turn the row upside down if you can, since the habitat description says the lamps hang that way.',
      'Keep the area bright, because the Malamar record lists Bright as its ideal habitat.',
      'Place a clock or a sign board in the patch, since it covers Complicated stuff and Letters and words.',
      'Add a strange item and a spooky item to the chest for the other two tags.',
      'Build the other lampion habitats later if you like, since they need the same item in larger numbers.',
    ],
    recommended_setup: [
      'A Topsy-turvy habitat built from three Lampion.',
      'A clock face or sign board for the Complicated stuff and Letters and words tags.',
      'A strange item and a spooky item kept in the chest.',
      'A bright patch, matching the Bright ideal habitat on the record.',
    ],
    common_mistakes: [
      'Spending the lamps on a bigger habitat first, when the community guide flags three lampion habitats as competing for the same item.',
      'Leaving the lamps dark, since the description says they have to shine brightly.',
      'Gifting only colourful objects, when the list also asks for complicated, strange and spooky ones.',
      'Expecting a second species in the patch, because the record lists Malamar alone there.',
    ],
    faqs: [
      {
        question: 'How do I befriend Malamar in Pokemon Pokopia?',
        answer:
          'Build the Topsy-turvy habitat from three Lampion, hang them brightly, and gift complicated, strange, colourful, spooky and lettered items.',
      },
      {
        question: 'What does the Topsy-turvy habitat cost?',
        answer:
          'Three Lampion and nothing else. The community basin guide flags Lampion as an item several habitats need, so build this one first.',
      },
      {
        question: 'Is Malamar rare?',
        answer:
          'It is listed as Rare in the Topsy-turvy habitat and as the only species that visits it.',
      },
      {
        question: 'What does Malamar want as gifts?',
        answer:
          'Complicated stuff, Strange stuff, Colorful stuff, Spooky stuff and Letters and words. One clock or sign board covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Malamar and the Topsy-turvy habitat.',
    sources: [
      serebiiRecord('malamar', 'Malamar'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['malamar', 'bruxish'],
    related_habitat_slugs: ['topsy-turvy'],
    confirmed_context: [
      'The community Pokédex record for Malamar lists the classification as Overturning Pokémon, the specialty as Gather and Teleport, the ideal habitat as Bright, the rarity as Rare, and the favourites as Complicated stuff, Strange stuff, Colorful stuff, Spooky stuff and Letters and words.',
      'The Habitat Dex record for the Topsy-turvy habitat lists its requirement as three Lampion, describes it as a row of lampions hanging upside down that shine brightly, and names Malamar as its only visitor at Rare.',
      'The community Bubbly Basin habitat guide notes that Lampion is needed for three habitats in the region and recommends building Topsy-turvy first when you want Malamar sooner, because it needs only three Lampion.',
      'The community Bubbly Basin guide lists Malamar among the confirmed basin spawns.',
      'The community guide that lists every new basin species names the Topsy-turvy habitat as the habitat for Malamar.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Gather and Teleport specialties affect the visit, so the page reports them and stops there.',
      'The lampion sharing note comes from a community guide rather than from the habitat records, and it is reported as that guide states it.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Malamar and the Topsy-turvy habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// -------------------------------------------------------------------- Bruxish

guides.push(
  makeGuide({
    id: 'guid366',
    title: 'How to Befriend Bruxish in Pokemon Pokopia',
    slug: 'how-to-befriend-bruxish-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend bruxish',
    seo_title: 'How to Befriend Bruxish in Pokemon Pokopia',
    seo_description:
      'Bruxish visits the Molten mossy rest spot in Pokemon Pokopia. Here is what the moss and the molten rock cost and what the fish wants.',
    image_alt:
      'Bruxish guide illustration: a sharp-toothed fish Pokémon resting on green moss beside a glowing molten rock',
    answer:
      'Bruxish in Pokemon Pokopia visits the Molten mossy rest spot, so place one Molten rock and four Sea moss, then offer watery, strange and colorful gifts.',
    content:
      'The Molten mossy rest spot is one Molten rock and four Sea moss, and it is the only habitat in the basin where the heat and the water sit right next to each other.\n\nThe description says that even the heat of the molten rock could not stop the thick growth of moss, and the habitat record lists Bruxish as its only visitor.\n\nThe species record gives the classification Gnash Teeth Pokémon, the specialties Gather and Teleport, and Warm as its ideal habitat. The gift list runs to Lots of water, Strange stuff, Colorful stuff, Hard stuff and Watching stuff.\n\nTwo of the five tags are answered by the habitat itself. Lots of water sits under the moss, and Hard stuff fits the molten rock directly. Strange stuff, Colorful stuff and Watching stuff need something else in the box.\n\nGather and Teleport is the same pair Malamar carries, and the two species share a specialty combination rather than a habitat.\n\nWarm is the ideal habitat on the record, and the molten rock is what delivers it, so this patch is worth building even though the moss is the part that takes the materials.\n\nLocations cover all six base regions and Bubbly Basin, so this is a species that can be ticked off early in the basin.\n\nThe patch is also the only habitat in the region where a species asks for Strange stuff, Colorful stuff and Hard stuff on the same list, which makes the gift chest narrower than the build suggests.',
    steps: [
      'Craft one Molten rock and four Sea moss for the Molten mossy rest spot.',
      'Place the rock beside the moss rather than apart from it, since the description depends on the heat meeting the growth.',
      'Hand over a hard object, which answers the Hard stuff tag directly.',
      'Add a strange item and a colourful item for the other two tags on the list.',
      'Keep water flowing over the moss, since Lots of water is the first tag on the record.',
      'Leave something to watch in the habitat, because Watching stuff is on the list too.',
    ],
    recommended_setup: [
      'A Molten mossy rest spot built from one Molten rock and four Sea moss.',
      'A hard object for the Hard stuff tag.',
      'A strange item and a colourful item for the two tags the habitat does not cover.',
      'A water feature across the moss to match the Lots of water tag.',
    ],
    common_mistakes: [
      'Swapping the materials and building four Molten rocks, when the record asks for one rock and four moss.',
      'Placing the rock far from the moss, which breaks the one idea the habitat description offers.',
      'Gifting only soft or food items, when the list asks for strange, colourful and hard ones.',
      'Looking for a second species, because the record names Bruxish alone in this patch.',
    ],
    faqs: [
      {
        question: 'How do I befriend Bruxish in Pokemon Pokopia?',
        answer:
          'Build the Molten mossy rest spot from one Molten rock and four Sea moss, keep water over the moss, and gift water, strange, colourful, hard and watching items.',
      },
      {
        question: 'What does the Molten mossy rest spot cost?',
        answer:
          'One Molten rock and four Sea moss. The habitat record lists Bruxish as its only visitor.',
      },
      {
        question: 'Is Bruxish rare?',
        answer:
          'It is listed as Common, and its locations field covers all six base regions as well as Bubbly Basin.',
      },
      {
        question: 'What does Bruxish want as gifts?',
        answer:
          'Lots of water, Strange stuff, Colorful stuff, Hard stuff and Watching stuff. The mossy water and the rock answer two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Bruxish and the Molten mossy rest spot.',
    sources: [
      serebiiRecord('bruxish', 'Bruxish'),
      serebiiRecord('malamar', 'Malamar'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['bruxish', 'malamar'],
    related_habitat_slugs: ['molten-mossy-rest-spot'],
    confirmed_context: [
      'The community Pokédex record for Bruxish lists the classification as Gnash Teeth Pokémon, the specialty as Gather and Teleport, the ideal habitat as Warm, the rarity as Common, and the favourites as Lots of water, Strange stuff, Colorful stuff, Hard stuff and Watching stuff.',
      'The Habitat Dex record for the Molten mossy rest spot lists its requirement as one Molten rock and four Sea moss, describes it as a place where even the heat of the molten rock could not stop the thick growth of moss, and names Bruxish as its only visitor.',
      'The community Pokédex record for Malamar lists the same two specialties, Gather and Teleport.',
      'The community Bubbly Basin guide lists Bruxish among the confirmed basin spawns.',
      'The community guide that lists every new basin species names the Molten mossy rest spot as the habitat for Bruxish.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Gather and Teleport specialties affect the visit, so the page reports them and stops there.',
      'The gift tags are treated as tags on gifts, and the record does not state whether the habitat itself satisfies a tag.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Bruxish, Malamar and the Molten mossy rest spot were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Dhelmise

guides.push(
  makeGuide({
    id: 'guid367',
    title: 'How to Befriend Dhelmise in Pokemon Pokopia',
    slug: 'how-to-befriend-dhelmise-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend dhelmise',
    seo_title: 'How to Befriend Dhelmise in Pokemon Pokopia',
    seo_description:
      'Dhelmise visits the Playing sailor habitat in Pokemon Pokopia. Here is what the four pirate items cost and what the sea creeper wants.',
    image_alt:
      'Dhelmise guide illustration: a tangle of kelp and coral beside a treasure chest on a ship deck',
    answer:
      'Dhelmise in Pokemon Pokopia visits the Playing sailor habitat, so set a big treasure chest, ship wheel, crate and bottled ship in a dim corner.',
    content:
      'The Playing sailor is the pirate habitat, and it is the only place Dhelmise appears.\n\nThe requirement is a Big treasure chest, a Ship\'s wheel, a Wooden crate and a Bottled ship. The description tells you to turn the ship\'s wheel next to the treasure chest, just like a sea captain, steady as she goes, and the habitat record lists the two Frillish forms as Common and Dhelmise as Rare.\n\nSo the same four items bring in the ghost jellyfish pair for free and the sea creeper as the rare prize.\n\nThe species record gives the classification Sea Creeper Pokémon, the specialties Grow and Litter, and Dark as its ideal habitat. The gift list runs to Spooky stuff, Lots of nature, Wobbly stuff, Symbols and Ocean vibes.\n\nThe habitat answers two of those tags by itself. A ship wheel and a treasure chest are Symbols, and the bottled ship is a piece of Ocean vibes. Spooky stuff and Wobbly stuff need something else in the box.\n\nDark is the ideal habitat on the record, so a dim corner suits this patch better than a bright one.\n\nThe Grow specialty is worth noting. The community Bubbly Basin guide says the sea creeper is one of the lines to leave until the underwater materials are moving, and this habitat is the most expensive of the two that hold it.\n\nLocations cover all six base regions and Bubbly Basin.\n\nFrillish is on the same patch as Common, so the build pays for itself on the ghost jellyfish pair even if the creeper takes several visits.',
    steps: [
      'Craft a Big treasure chest, a Ship\'s wheel, a Wooden crate and a Bottled ship for the Playing sailor.',
      'Place the wheel next to the chest, since the description has you turning it there.',
      'Keep the corner dim, because the Dhelmise record lists Dark as its ideal habitat.',
      'Hand over a spooky item and a wobbly item, since the build answers the other three tags.',
      'Expect the two Frillish forms as well, since the habitat record lists them as Common.',
      'Save the build for later if the underwater materials are still short, because four furniture pieces is a heavy ask.',
    ],
    recommended_setup: [
      'A Playing sailor habitat built from a Big treasure chest, a Ship\'s wheel, a Wooden crate and a Bottled ship.',
      'A dim corner of the base to match the Dark ideal habitat on the record.',
      'A spooky item and a wobbly item for the two tags the build does not answer.',
      'A chest of water and nature items, since the ghost jellyfish on the same patch wants both.',
    ],
    common_mistakes: [
      'Expecting Dhelmise to appear before the Frillish forms, when the record lists the jellyfish as Common and the creeper as Rare.',
      'Building the patch in a bright open area, which works against the Dark ideal habitat.',
      'Gifting only the ship pieces, when Spooky stuff and Wobbly stuff are on the list as well.',
      'Starting the build without the underwater materials to hand, since it takes four separate furniture pieces.',
    ],
    faqs: [
      {
        question: 'How do I befriend Dhelmise in Pokemon Pokopia?',
        answer:
          'Build the Playing sailor habitat from a Big treasure chest, a Ship\'s wheel, a Wooden crate and a Bottled ship, keep it dim, and gift spooky and wobbly items.',
      },
      {
        question: 'Which Pokemon share the Dhelmise habitat?',
        answer:
          'The two Frillish forms as Common and Dhelmise as Rare, all in the same Playing sailor habitat.',
      },
      {
        question: 'Is Dhelmise rare?',
        answer:
          'It is listed as Rare in the Playing sailor habitat, and its locations field covers all six base regions as well as Bubbly Basin.',
      },
      {
        question: 'What does Dhelmise want as gifts?',
        answer:
          'Spooky stuff, Lots of nature, Wobbly stuff, Symbols and Ocean vibes. The treasure chest and the bottled ship answer two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Dhelmise, Frillish and the Playing sailor habitat.',
    sources: [
      serebiiRecord('dhelmise', 'Dhelmise'),
      serebiiRecord('frillish', 'Frillish'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['dhelmise', 'frillish'],
    related_habitat_slugs: ['playing-sailor'],
    confirmed_context: [
      'The community Pokédex record for Dhelmise lists the classification as Sea Creeper Pokémon, the specialty as Grow and Litter, the ideal habitat as Dark, the rarity as Rare, and the favourites as Spooky stuff, Lots of nature, Wobbly stuff, Symbols and Ocean vibes.',
      'The Habitat Dex record for the Playing sailor lists its requirement as a Big treasure chest, a Ship\'s wheel, a Wooden crate and a Bottled ship, and names the Frillish female form and the Frillish male form as Common and Dhelmise as Rare.',
      'The community Bubbly Basin roster guide singles out the sea creeper as one of the lines to leave until the underwater materials are moving.',
      'The community Bubbly Basin guide lists Dhelmise and Frillish among the confirmed basin spawns.',
      'The community guide that lists every new basin species names the Playing sailor habitat as the habitat for the sea creeper.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not explain how the Grow and Litter specialties affect the visit, so the page reports them and stops there.',
      'The advice to leave this build until later comes from a community roster guide rather than from the habitat record, and it is reported as that guide states it.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Dhelmise, Frillish and the Playing sailor habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Chewtle

guides.push(
  makeGuide({
    id: 'guid368',
    title: 'How to Befriend Chewtle in Pokemon Pokopia',
    slug: 'how-to-befriend-chewtle-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend chewtle',
    seo_title: 'How to Befriend Chewtle in Pokemon Pokopia',
    seo_description:
      'Chewtle visits the Smoothie-making spot in Pokemon Pokopia. Here is what the blender costs, when the visit is recorded and what it wants.',
    image_alt:
      'Chewtle guide illustration: a small turtle Pokémon beside a blender on a counter of berries',
    answer:
      'Chewtle in Pokemon Pokopia visits the Smoothie-making spot, so place a Blender in the habitat and offer hard, round, nature and fabric gifts during the day.',
    content:
      'The Smoothie-making spot is one blender, and it is the cheapest habitat in the basin that also comes with a time-of-day window worth planning around.\n\nThe habitat description tells you to grab some berries and a blender and you will be all set to make smoothies. The habitat record lists Buizel as Common at morning, day, evening and night in sun, cloud and rain, and Chewtle as Common at morning, day and evening.\n\nThat difference matters. Chewtle is not listed at night, so a late visit to an otherwise finished base will turn up the weasel and not the turtle.\n\nThe species record gives the classification Snapping Pokémon, the specialty Chop, and Bright as its ideal habitat. The gift list runs to Lots of water, Hard stuff, Round stuff, Lots of nature and Fabric.\n\nRound stuff and Hard stuff are the pair the blender counter can answer, since one hard round object covers both tags. Fabric is the awkward one, because the record does not say where a fabric item comes from in the basin.\n\nThe community basin roster lists both the weasel and the turtle among the confirmed basin spawns, so the blender serves the two of them at once.\n\nLocations cover all six base regions and Bubbly Basin, so the species is not tied to the new area.\n\nThe region guide lists the smoothie spot among the early basin habitats, which need only one item each, so it is worth building before the expensive ones in the region.',
    steps: [
      'Craft one Blender and place it as the Smoothie-making spot.',
      'Put berries and a glass on the counter, since the description has you making smoothies there.',
      'Hand over a hard round object, which covers the Hard stuff and Round stuff tags in one gift.',
      'Add a nature item as well, because Lots of nature is on the record.',
      'Check the patch during the day rather than late at night, since the habitat record does not list a night visit for this species.',
      'Keep the counter bright, because the Chewtle record lists Bright as its ideal habitat.',
    ],
    recommended_setup: [
      'A Smoothie-making spot built from one Blender.',
      'A hard round object kept in the chest for the Hard stuff and Round stuff tags.',
      'A natural item, such as a plant or a piece of wood, for the Lots of nature tag.',
      'A fabric item, which the gift list asks for and the basin does not obviously supply.',
    ],
    common_mistakes: [
      'Checking the patch at night, when the habitat record lists this species at morning, day and evening only.',
      'Bringing soft or shiny objects, when the record asks for hard, round and natural ones.',
      'Skipping Fabric, because it is easy to overlook when the other four tags have obvious objects.',
      'Building a second habitat, since the record lists only the smoothie spot for this species.',
    ],
    faqs: [
      {
        question: 'How do I befriend Chewtle in Pokemon Pokopia?',
        answer:
          'Build the Smoothie-making spot from one Blender, keep it bright, and gift water, hard, round, nature and fabric items during the daytime.',
      },
      {
        question: 'Does Chewtle visit at night?',
        answer:
          'No. The habitat record lists this species at morning, day and evening, while the Buizel on the same patch is listed at night as well.',
      },
      {
        question: 'What does the Smoothie-making spot cost?',
        answer:
          'One Blender. It is the only item the habitat record lists, and it also brings in the weasel line.',
      },
      {
        question: 'What does Chewtle want as gifts?',
        answer:
          'Lots of water, Hard stuff, Round stuff, Lots of nature and Fabric. One hard round object covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Chewtle, Buizel and the Smoothie-making spot.',
    sources: [
      serebiiRecord('chewtle', 'Chewtle'),
      serebiiRecord('buizel', 'Buizel'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['chewtle', 'buizel'],
    related_habitat_slugs: ['smoothie-making-spot'],
    confirmed_context: [
      'The community Pokédex record for Chewtle lists the classification as Snapping Pokémon, the specialty as Chop, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of water, Hard stuff, Round stuff, Lots of nature and Fabric.',
      'The Habitat Dex record for the Smoothie-making spot lists its requirement as one Blender, describes it as a place to grab some berries and a blender, and lists Buizel as Common at all four times of day and Chewtle as Common at morning, day and evening.',
      'The community Bubbly Basin guide lists both Chewtle and Buizel among the confirmed basin spawns.',
      'The community guide that lists every new basin species names the Smoothie-making spot as the habitat for the turtle.',
      'The community Bubbly Basin habitat guide lists the smoothie spot among the early basin habitats, which need only one item each.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The habitat record gives a time range but no visit probability, so the page does not claim the turtle appears on every daytime check.',
      'The record does not name a source for the Fabric tag, and the page does not guess where it comes from.',
      'The record does not explain how the Chop specialty affects the visit, so the page reports it and stops there.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Chewtle, Buizel and the Smoothie-making spot were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ---------------------------------------------------------------- Pincurchin

guides.push(
  makeGuide({
    id: 'guid369',
    title: 'How to Befriend Pincurchin in Pokemon Pokopia',
    slug: 'how-to-befriend-pincurchin-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend pincurchin',
    seo_title: 'How to Befriend Pincurchin in Pokemon Pokopia',
    seo_description:
      'Pincurchin visits the Creepy chimney rocks habitat in Pokemon Pokopia. Here is what the four-item build costs and what it wants as gifts.',
    image_alt:
      'Pincurchin guide illustration: a small spiny sea urchin Pokémon on mossy rocks beside a lantern',
    answer:
      'Pincurchin in Pokemon Pokopia visits the Creepy chimney rocks habitat, so add Chimney rocks, four Sea moss, a Barrel and a Lantern around the moss.',
    content:
      'The Creepy chimney rocks habitat takes four items, and it is one of the two places in the basin where a Generate species appears.\n\nThe requirement is one Chimney rocks, four Sea moss, a Barrel and a Lantern. The description says the creepy chimney rocks are surrounded by sea moss, and tells you to pick up the lantern and take a closer look.\n\nThe habitat record lists Pincurchin as Common and Marshtomp as Rare, so the same build covers a mud fish on the side.\n\nThe species record gives the classification Sea Urchin Pokémon, the specialty Generate, and Humid as its ideal habitat. The gift list runs to Electronics, Round stuff, Sharp stuff, Watching stuff and Ocean vibes.\n\nElectronics is the hard one, because the community roster guide lists Generate as appearing on Chinchou, Lanturn, Stunfisk and Pincurchin, and this is the only one of the four that asks for a device rather than a light.\n\nRound stuff and Sharp stuff are the pair that fit the animal itself, since a rounded spine answers both tags at once. Watching stuff is what the lantern in the habitat is for.\n\nLocations cover all six base regions and Bubbly Basin, so this is not a species that has to wait for a late unlock.\n\nThe moss it needs is the same moss the molten patch uses, so the two materials can be crafted together. Electronics is the tag that needs the most planning, since no other gift tag in the basin answers it.',
    steps: [
      'Craft one Chimney rocks, four Sea moss, a Barrel and a Lantern for the Creepy chimney rocks habitat.',
      'Surround the rocks with the moss, since the description places the moss around the chimney rocks.',
      'Leave the lantern lit inside, which answers the Watching stuff tag with the build itself.',
      'Hand over a rounded spiny object, covering the Round stuff and Sharp stuff tags together.',
      'Find an electronic device for the last tag, because the record asks for Electronics and nothing else covers it.',
      'Keep the patch wet, since the Pincurchin record lists Humid as its ideal habitat.',
    ],
    recommended_setup: [
      'A Creepy chimney rocks habitat from one Chimney rocks, four Sea moss, a Barrel and a Lantern.',
      'A rounded spiny object for the Round stuff and Sharp stuff tags.',
      'An electronic device kept in the chest, since that tag has no stand-in.',
      'A barrel of water nearby, to match the Humid ideal habitat on the record.',
    ],
    common_mistakes: [
      'Leaving out the lantern, which is one of the four required items and the object the habitat is named for.',
      'Gifting a stone rather than a spiny object, since the record asks for round and sharp things.',
      'Reading the Common label as a guarantee, since the habitat record gives no visit probability.',
      'Ignoring Marshtomp on the same patch, which is listed as Rare and comes free with the build.',
    ],
    faqs: [
      {
        question: 'How do I befriend Pincurchin in Pokemon Pokopia?',
        answer:
          'Build the Creepy chimney rocks habitat from one Chimney rocks, four Sea moss, a Barrel and a Lantern, keep it wet, and gift a rounded spiny object.',
      },
      {
        question: 'Which Pokemon share the Pincurchin habitat?',
        answer:
          'Pincurchin as Common and Marshtomp as Rare in the same Creepy chimney rocks habitat.',
      },
      {
        question: 'Is Pincurchin rare?',
        answer:
          'It is listed as Common in the Creepy chimney rocks habitat, and its locations field covers all six base regions as well as Bubbly Basin.',
      },
      {
        question: 'What does Pincurchin want as gifts?',
        answer:
          'Electronics, Round stuff, Sharp stuff, Watching stuff and Ocean vibes. One rounded spiny object covers two of the five tags.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Pincurchin, Marshtomp and the Creepy chimney rocks habitat.',
    sources: [
      serebiiRecord('pincurchin', 'Pincurchin'),
      serebiiRecord('marshtomp', 'Marshtomp'),
      serebiiRecord('chinchou', 'Chinchou'),
      serebiiRecord('lanturn', 'Lanturn'),
      serebiiRecord('stunfisk', 'Stunfisk'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceDlcRoster,
      sourceDlcHabitats,
      sourceNintendoTips,
    ],
    game_version: 'Pokemon Pokopia Bubble Basin DLC, community records read December 18, 2026',
    related_pokedex: ['pincurchin', 'marshtomp', 'chinchou', 'lanturn', 'stunfisk'],
    related_habitat_slugs: ['creepy-chimney-rocks'],
    confirmed_context: [
      'The community Pokédex record for Pincurchin lists the classification as Sea Urchin Pokémon, the specialty as Generate, the ideal habitat as Humid, the rarity as Common, and the favourites as Electronics, Round stuff, Sharp stuff, Watching stuff and Ocean vibes.',
      'The Habitat Dex record for the Creepy chimney rocks lists its requirement as one Chimney rocks, four Sea moss, a Barrel and a Lantern, and names Pincurchin as Common and Marshtomp as Rare.',
      'The community Bubbly Basin roster guide lists Generate as appearing on Chinchou, Lanturn, Stunfisk and Pincurchin.',
      'The community Bubbly Basin guide lists Pincurchin and Marshtomp among the confirmed basin spawns.',
      'The community guide that lists every new basin species names the Creepy chimney rocks habitat as the habitat for the sea urchin.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'Neither dataset gives a spawn rate or a visit probability, so none is claimed.',
      'The record does not name a source for the Electronics tag, and the page does not guess where it comes from.',
      'The other three Generate species are named only to show that the specialty is not unique to this one, and the page does not claim anything further about them.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Pincurchin, Marshtomp and the Creepy chimney rocks habitat were read on December 18, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

release(guides)
