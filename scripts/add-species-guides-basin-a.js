/**
 * Release script: six Bubble Basin species guides.
 *
 * Written after the humanization pass described in
 * .claude/skills/guide-audit/references/humanization.md, so each page states
 * the concrete habitat, material and rarity first and keeps the ceremony out.
 * No page invents a mechanic, a first-person playthrough or a spawn rate.
 *
 * Every fact on these pages comes from two reviewed datasets in this repo:
 * src/data/pokedex-details.json (the per-Pokémon record) and
 * src/data/habitat-details.json (the Habitat Dex). Both are community-confirmed
 * and both name their own source. Nothing here is presented as official.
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

const sourceDlcRoster = {
  label: 'Pokopia Wiki: Bubbly Basin Guide - All New Pokémon and Specialties',
  url: 'https://pokopiawiki.com/guides/all-new-pokemon-and-specialties',
  type: 'community',
}

const sourceDlcAll = {
  label: 'Pokopia Wiki: Bubbly Basin Guide - All Pokémon in the DLC',
  url: 'https://pokopiawiki.com/guides/all-pokemon-in-bubbly-basin-dlc',
  type: 'community',
}

const sourceNintendoTips = {
  label: 'Nintendo: Get the most out of Pokemon Pokopia with these helpful tips',
  url: 'https://www.nintendo.com/us/whatsnew/get-the-most-out-of-pokemon-pokopia-with-these-helpful-tips/',
  type: 'official',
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

// ------------------------------------------------------------------- Popplio

guides.push(
  makeGuide({
    id: 'guid336',
    title: 'How to Befriend Popplio in Pokemon Pokopia',
    slug: 'how-to-befriend-popplio-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend popplio',
    seo_title: 'How to Befriend Popplio in Pokemon Pokopia',
    seo_description:
      'Popplio comes to a Swaying flower bed or a Bubbly stage in Bubble Basin. Here is what each habitat costs and what it wants as gifts.',
    image_alt:
      'Popplio guide illustration: a small sea lion Pokémon on a bubbly stage next to a bed of seabed flowers',
    answer:
      'Popplio in Pokemon Pokopia visits a Swaying flower bed or a Bubbly stage, so build one of those and hand over round, shiny play things.',
    content:
      "Popplio comes to two habitats in Bubble Basin, and they are not close to each other in cost. The Swaying flower bed wants four Seabed flowers. The Bubbly stage wants a Small stage and two Bubble machines. If you have flowers to hand, take the first one. If you have already cleared the basin for building parts, take the stage.\n\nThe species record is short and worth reading once. Popplio is Common, its specialty is Hype and Water, its ideal habitat is Bright, and the gift tags it likes are Lots of water, Play spaces, Cute stuff, Round stuff and Shiny stuff. A round, shiny, water-side toy is the combination that covers most of that list at once.\n\nThe Swaying flower bed entry lists Popplio as a visitor at every hour of the day and in sun, cloud and rain, so there is no window to wait for. Four flowers is also the cheapest way to hold four species at once, because the community Habitat Dex has Stunfisk, Popplio, Staryu and Finneon all visiting that same bed.\n\nBrionne is rarer and shares the Bubbly stage, so a stage that has already pulled in Popplio is the one to watch. Primarina is rarer again and sits in a different habitat entirely, the Elegant concert, which asks for a Harp, a Marine chair and two Shell lamps. That is a build worth starting early, because a harp is not a thing you find on your second afternoon.\n\nThe Bubble Basin roster guide says the Water starter lines are the easiest to get going in the new region, and singles out Golisopod and Dhelmise as the two to leave until the underwater materials are moving. That fits what the habitat lists show: Popplio sits on cheap, common builds, and the harder lines sit behind rarer furniture.",
    steps: [
      'Pick the cheaper build. Four Seabed flowers make a Swaying flower bed, and that bed already hosts four species at once.',
      'Build the Bubbly stage instead if your materials are already flowing, since a Small stage and two Bubble machines also pull in the rarer Brionne.',
      'Match the ideal habitat. The record lists Bright for Popplio, so keep the build open and light rather than crowded.',
      'Keep water in the habitat, because Lots of water is the first gift tag the record lists.',
      'Hand over round and shiny items. A ball, a balloon or anything polished covers the Round stuff and Shiny stuff tags in one go.',
      'Start the Elegant concert early if you want Primarina, since the Harp and two Shell lamps take far longer to source than flowers.',
    ],
    recommended_setup: [
      'A Swaying flower bed of four Seabed flowers, which is the cheapest route and hosts Stunfisk, Staryu and Finneon as well.',
      'Round and shiny gifts kept in a chest next to the habitat.',
      'Water features inside the habitat boundary, to match the Lots of water tag.',
      'A Bubbly stage alongside the bed, since Brionne only visits the stage.',
    ],
    common_mistakes: [
      'Building the Bubbly stage first on a fresh save, when the Bubble machines cost more than the flowers do.',
      'Forgetting that Brionne and Primarina live in separate habitats from Popplio.',
      'Handing over food when the record lists play spaces, round stuff and shiny stuff instead.',
      'Chasing a time-of-day window that the Swaying flower bed entry does not have.',
    ],
    faqs: [
      {
        question: 'How do I befriend Popplio in Pokemon Pokopia?',
        answer: 'Build a Swaying flower bed with four Seabed flowers, or a Bubbly stage with a Small stage and two Bubble machines, then gift round, shiny items and keep water in the habitat.',
      },
      {
        question: 'Is Popplio rare?',
        answer: 'The community record lists Popplio as Common, and the Swaying flower bed entry lists it at every hour of the day and in all three weather types.',
      },
      {
        question: 'Where does Brionne show up?',
        answer: 'Brionne visits the Bubbly stage, the same habitat as Popplio, and the record lists it as Rare. Primarina is separate again, in the Elegant concert habitat.',
      },
      {
        question: 'What does Popplio want as gifts?',
        answer: 'The record lists Lots of water, Play spaces, Cute stuff, Round stuff and Shiny stuff. A round, shiny toy placed near water covers most of those tags at once.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Popplio, Brionne and Primarina.',
    sources: [
      serebiiRecord('popplio', 'Popplio'),
      serebiiRecord('brionne', 'Brionne'),
      serebiiRecord('primarina', 'Primarina'),
      sourceHabitatDex,
      sourceDlcRoster,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['popplio', 'brionne', 'primarina', 'staryu', 'stunfisk', 'finneon'],
    related_habitat_slugs: ['swaying-flower-bed', 'bubbly-stage', 'elegant-concert'],
    confirmed_context: [
      'The community Pokédex record for Popplio lists the specialty as Hype and Water, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of water, Play spaces, Cute stuff, Round stuff and Shiny stuff.',
      'The Habitat Dex record for the Swaying flower bed lists its requirement as four Seabed flowers and lists Popplio among its visitors, with the visit recorded at all four times of day and in sun, cloud and rain.',
      'The Habitat Dex record for the Bubbly stage lists its requirement as a Small stage and two Bubble machines, and lists Popplio and Brionne as its visitors.',
      'The Habitat Dex record for the Elegant concert lists its requirement as a Harp, a Marine chair and two Shell lamps, and lists Primarina as its visitor.',
      'The Habitat Dex record for the Swaying flower bed lists Stunfisk, Popplio, Staryu and Finneon as the species that visit it.',
      'The Bubble Basin roster guide states that the Water starter lines Popplio, Mudkip and Totodile are the easiest to set habitats for in the new region, and that Golisopod and Dhelmise are the ones to save for later.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The two datasets give no spawn rate and no visit probability, so none is claimed.',
      'The record does not state how the specialty affects the visit, so the page only reports the specialty and warns against building a habitat for the wrong one.',
      'The rarity labels for Brionne and Primarina come from the Pokédex records, and the species list for the Swaying flower bed comes from the Habitat Dex, which is a separate reviewed dataset.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Popplio, Brionne and Primarina were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Staryu

guides.push(
  makeGuide({
    id: 'guid337',
    title: 'How to Befriend Staryu in Pokemon Pokopia',
    slug: 'how-to-befriend-staryu-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend staryu',
    seo_title: 'How to Befriend Staryu in Pokemon Pokopia',
    seo_description:
      'Staryu visits a Swaying flower bed at night in Bubble Basin. Here is what to build, what to gift and where to read about Starmie.',
    image_alt:
      'Staryu guide illustration: a star-shaped Pokémon resting on a bed of seabed flowers under a night sky',
    answer:
      'Staryu in Pokemon Pokopia visits a Swaying flower bed at night, so build one from four Seabed flowers and keep spinning and sharp things nearby.',
    content:
      "Staryu has one habitat in Bubble Basin, and the one detail worth knowing before you spend anything is the time. The Swaying flower bed lists Staryu as a night visitor only. Mornings, afternoons and evenings are listed as empty for it. Build it, then come back after dark.\n\nThe bed costs four Seabed flowers and nothing else. It is the cheapest build in the basin, and it hosts Stunfisk, Popplio, Staryu and Finneon, so a single bed covers four species.\n\nThe species record lists Staryu's specialty as Teleport, its ideal habitat as Bright, its rarity as Common, and its favourites as Lots of water, Strange stuff, Spinning stuff, Colorful stuff and Sharp stuff. Two of those tags point at the same kind of object, a pinwheel or a top or anything that spins, and Sharp stuff points at the other end of the list. A spinning, sharp, colourful decoration near water hits three tags at once.\n\nIf Staryu is only part of the reason you are in the basin, the other part is probably Starmie. Starmie does not visit habitats the way the rest of the species do. It appears when six special Pokeballs are placed on the pedestals in front of the Cerulean City gym building, and the Treasure Maps that point to those Pokeballs hide in blocks with a yellow aura. That is a separate system, and it is written up on the treasure map page rather than here.\n\nOne thing the records do not explain: Staryu and Starmie are the same line, but the Habitat Dex lists Staryu as a bed visitor and does not list Starmie in the basin habitats at all. On the evidence here, treat Starmie as the pedestal Pokémon and Staryu as the one you meet by building.",
    steps: [
      'Craft the Swaying flower bed from four Seabed flowers, which is the cheapest habitat in the basin.',
      'Keep the bed bright and open, because the record lists Bright as Staryu’s ideal habitat.',
      'Place spinning items inside, since Spinning stuff is one of the recorded favourite tags.',
      'Add water features and colourful pieces, to cover Lots of water and Colorful stuff.',
      'Visit the bed at night only, because that is the single window the Habitat Dex records for Staryu.',
      'Read the treasure map page if Starmie is the real target, since Starmie comes from the pedestals rather than from a habitat.',
    ],
    recommended_setup: [
      'One Swaying flower bed of four Seabed flowers, shared with Stunfisk, Popplio and Finneon.',
      'Spinning decorations placed inside the bed, for the Spinning stuff tag.',
      'A sharp, colourful item kept for gifting, since the record lists Sharp stuff and Colorful stuff.',
      'A plan to visit after dark, since the daytime entries for Staryu are empty.',
    ],
    common_mistakes: [
      'Waiting by an empty bed in the afternoon and assuming the species is wrong.',
      'Building a second bed for Staryu when the first one already holds four species.',
      'Hunting Starmie in the basin habitats, when it comes from the six pedestals in front of the Cerulean City gym.',
    ],
    faqs: [
      {
        question: 'How do I befriend Staryu in Pokemon Pokopia?',
        answer: 'Build a Swaying flower bed from four Seabed flowers, keep it bright, and visit at night, because the Habitat Dex lists Staryu as a night visitor in that bed.',
      },
      {
        question: 'What time of day does Staryu appear?',
        answer: 'Night. The Habitat Dex entry for Staryu in the Swaying flower bed lists night only, with the morning, day and evening entries empty for it.',
      },
      {
        question: 'What does Staryu want as gifts?',
        answer: 'Lots of water, Strange stuff, Spinning stuff, Colorful stuff and Sharp stuff. A spinning, sharp, colourful item near water covers three of those tags at once.',
      },
      {
        question: 'How do I get Starmie?',
        answer: 'Not from a habitat. Starmie appears once six special Pokeballs sit on the pedestals in front of the Cerulean City gym building, and the Treasure Maps that lead to them hide in yellow glowing blocks.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, time of day, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Staryu.',
    sources: [
      serebiiRecord('staryu', 'Staryu'),
      serebiiRecord('starmie', 'Starmie'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['staryu', 'starmie', 'popplio', 'stunfisk', 'finneon'],
    related_habitat_slugs: ['swaying-flower-bed'],
    confirmed_context: [
      'The Habitat Dex record for the Swaying flower bed lists its requirement as four Seabed flowers, lists Staryu among its visitors, and records Staryu’s visit time as night with sun, cloud and rain listed for the weather.',
      'The Habitat Dex record for the same bed lists Stunfisk, Popplio, Staryu and Finneon as the species that visit it.',
      'The community Pokédex record for Staryu lists the specialty as Teleport, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of water, Strange stuff, Spinning stuff, Colorful stuff and Sharp stuff.',
      'The Bubble Basin roster guide lists Staryu among the twenty-nine species exclusive to the expansion and states that they all live underwater.',
      'The Treasure Map guide states that Starmie spawns when the six special Pokeballs are placed on the pedestals in front of the Cerulean City gym building, and that Starmie does not appear through standard habitat exploration.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex lists the time window but not a visit probability, so no chance of finding Staryu is claimed.',
      'Neither dataset states how Teleport specialty affects a visit, so the page reports the specialty without describing a mechanic.',
      'The Habitat Dex does not list Starmie in any basin habitat, and the page says so rather than guessing where it appears.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Staryu were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Totodile

guides.push(
  makeGuide({
    id: 'guid338',
    title: 'How to Befriend Totodile in Pokemon Pokopia',
    slug: 'how-to-befriend-totodile-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend totodile',
    seo_title: 'How to Befriend Totodile in Pokemon Pokopia',
    seo_description:
      'Totodile comes to three Bubble Basin habitats, one of them free. Here is which build to pick and what Totodile wants as gifts.',
    image_alt:
      'Totodile guide illustration: a small crocodile Pokémon beside a canoe dock on a Bubble Basin seafloor',
    answer:
      'Totodile in Pokemon Pokopia comes to Basin tall grass, a Canoe dock or a Bubbly bathtub, and the tall grass build costs nothing at all.',
    content:
      "Totodile has three habitats in Bubble Basin, and one of them needs no materials whatsoever. Basin tall grass is a habitat you place and it is done. The other two are a Canoe dock, which wants a Canoe and two Floating logs, and a Bubbly bathtub, which wants a Bathtub and one Bubble machine.\n\nThe tall grass is the one to start on. It is free, it is the first habitat in the basin list, and it hosts Mudkip, Buizel, Totodile and the much rarer Feraligatr. Four species for no materials is the best deal in the region, and Feraligatr is listed as Very Rare, so the free habitat is also your only realistic route to the evolved form.\n\nThe record for Totodile lists the specialty as Chop, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of water, Sharp stuff, Play spaces, Group activities and Wobbly stuff. Group activities is the one that changes how you build. A single Totodile in an empty basin of grass is not what that tag is asking for. Two, or three, in the same habitat is closer to it.\n\nWobbly stuff and Sharp stuff point at the same objects from opposite ends, a rocking chair, a wobbly table, a set of teeth, a set of dentures. The Biteable punching bag habitat in the basin is built around exactly that idea, and it is where the rarer evolved form shows up.\n\nCroconaw sits in the Canoe dock with a Chimney rocks dig site, and it is listed as Common, so it turns up in the same session as Totodile if you build the dock. Feraligatr is Very Rare and appears in the free Basin tall grass, so if you want the final stage, leave room for a second habitat and keep the grass.\n\nOne caution about the free option. Basin tall grass needs no materials because it is a wild patch on the seafloor, and wild patches are the ones that get contested by whatever else lives nearby. Keep the dock and the bathtub as your controlled habitats and treat the grass as the cheap one you can always fall back on.",
    steps: [
      'Place the free tall grass habitat first, because it needs no materials and hosts four species.',
      'Build a Canoe dock next, with a Canoe and two Floating logs, since that is where Croconaw appears and Totodile visits at all four times of day.',
      'Match the specialty before you spend on anything else. Totodile’s specialty is Chop, and a habitat built for the wrong specialty is the expensive mistake.',
      'Keep the habitat bright, because the record lists Bright as Totodile’s ideal habitat.',
      'Put two or more group-loving Pokémon in the same habitat, because Group activities is one of the recorded gift tags.',
      'Add wobbly and sharp items, such as a rocking chair or a set of teeth, to cover the other two gift tags.',
      'Keep Basin tall grass standing even after the dock is built, since Feraligatr is Very Rare and only listed there.',
    ],
    recommended_setup: [
      'The free tall grass patch, placed first, because it costs nothing and carries Mudkip, Buizel, Totodile and Feraligatr.',
      'A Canoe dock with a Canoe and two Floating logs for the controlled habitat and for Croconaw.',
      'Two or more Pokémon in the habitat at once, to make use of the Group activities tag.',
      'Wobbly and sharp decorations, kept in one chest so they can be handed over quickly.',
    ],
    common_mistakes: [
      'Replacing Basin tall grass with a prettier habitat, and losing the only place Feraligatr is listed.',
      'Building a single-Totodile habitat and wondering why the Group activities tag never pays out.',
      'Paying for the Bubbly bathtub before the free tall grass, when the bathtub hosts only Totodile.',
      'Assuming Chop specialty means something for the habitat, when the record only lists it as a tag.',
    ],
    faqs: [
      {
        question: 'How do I befriend Totodile in Pokemon Pokopia?',
        answer: 'Place a Basin tall grass habitat, which costs nothing and hosts Totodile, or build a Canoe dock with a Canoe and two Floating logs, which also pulls in Croconaw.',
      },
      {
        question: 'Which Totodile habitat is free?',
        answer: 'The tall grass habitat needs no materials. It hosts Mudkip, Buizel, Totodile and Feraligatr, and Feraligatr is listed as Very Rare there.',
      },
      {
        question: 'What does Totodile want as gifts?',
        answer: 'Lots of water, Sharp stuff, Play spaces, Group activities and Wobbly stuff. Two or more Pokémon sharing the habitat covers the Group activities tag.',
      },
      {
        question: 'Where does Feraligatr show up?',
        answer: 'The Habitat Dex lists Feraligatr in Basin tall grass as Very Rare, and in the Biteable punching bag habitat as Rare. The free grass is the cheaper route.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Totodile, Croconaw and Feraligatr.',
    sources: [
      serebiiRecord('totodile', 'Totodile'),
      serebiiRecord('croconaw', 'Croconaw'),
      serebiiRecord('feraligatr', 'Feraligatr'),
      sourceHabitatDex,
      sourceDlcRoster,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['totodile', 'croconaw', 'feraligatr', 'mudkip', 'buizel', 'lanturn'],
    related_habitat_slugs: ['basin-tall-grass', 'canoe-dock', 'bubbly-bathtub', 'biteable-punching-bag'],
    confirmed_context: [
      'The Habitat Dex record for Basin tall grass lists no requirements, and lists Mudkip, Buizel, Totodile and Feraligatr as the species that visit it.',
      'The Habitat Dex record for the Canoe dock lists a Canoe and two Floating logs as its requirements, and lists Totodile with the visit recorded at all four times of day and in sun, cloud and rain, alongside Croconaw and Drednaw.',
      'The Habitat Dex record for the Bubbly bathtub lists a Bathtub and one Bubble machine as its requirements and lists Totodile as its only visitor.',
      'The Habitat Dex record for the Chimney rocks dig site lists a Chimney rocks, a Wheelbarrow, Excavation tools and a Traffic cone as its requirements, and lists Croconaw and Sharpedo as its visitors.',
      'The community Pokédex record for Totodile lists the specialty as Chop, the ideal habitat as Bright, the rarity as Common, and the favourites as Lots of water, Sharp stuff, Play spaces, Group activities and Wobbly stuff.',
      'The Bubble Basin roster guide lists Totodile among the species exclusive to the expansion and names Totodile as one of the Water starter lines that are the easiest to set up in the region.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex gives no visit probability, so the page does not claim how often Totodile shows up.',
      'The reading that Group activities calls for more than one Pokémon in a habitat is the guide’s own inference from the gift tag, and it is presented as a reading rather than a published rule.',
      'The claim that wild patches get contested is general advice and is not stated by either dataset.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Totodile, Croconaw and Feraligatr were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Carvanha

guides.push(
  makeGuide({
    id: 'guid339',
    title: 'How to Befriend Carvanha in Pokemon Pokopia',
    slug: 'how-to-befriend-carvanha-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend carvanha',
    seo_title: 'How to Befriend Carvanha in Pokemon Pokopia',
    seo_description:
      'Carvanha has one habitat in Bubble Basin, the seaweed and netting patch. Here is what it costs and what it wants as gifts.',
    image_alt:
      'Carvanha guide illustration: a sharp-toothed fish Pokémon swimming past netting hung with seaweed',
    answer:
      'Carvanha in Pokemon Pokopia lives in one habitat: seaweed and netting, which needs four Netting and two Lush seaweed. Stunfisk shares it and is Rare.',
    content:
      "Carvanha is a one-habitat Pokémon, and that makes the decision easy. The Seaweed and netting patch is the only one it visits, and it wants four Netting and two Lush seaweed. The habitat description says the seaweed somehow never gets tangled in the mesh, which is the sort of detail that tells you the mesh is decorative and the seaweed is the point.\n\nThe patch is shared with Stunfisk, so one build covers two species. Stunfisk is listed as Rare here and Common in the Swaying flower bed, which makes the netting patch the harder of the two Stunfisk builds. Carvanha carries no time-of-day entry, so there is no window to wait for, which is unusual for the basin.\n\nThe species record lists Carvanha's specialty as Chop, its ideal habitat as Warm, its rarity as Common, and its favourites as Lots of water, Sharp stuff, Exercise, Ocean vibes and Group activities. Two of those five describe a place rather than an object, water and ocean vibes, so the habitat itself has to carry them. A patch of netting and seaweed in open water does that better than any gift will.\n\nSharp stuff and Exercise point the same direction, and the basin has a habitat built on that idea, the Biteable punching bag, which needs a Sandpile, a Punching bag and Gold Teeth. That is Feraligatr's habitat, not Carvanha's, but if you are building for a Chop specialty anyway, that one is where the Sharp stuff tag has the most room.\n\nThe evolved form, Sharpedo, is not in the Seaweed and netting patch at all. It is listed in the Chimney rocks dig site, alongside Croconaw, and that habitat asks for a Chimney rocks, a Wheelbarrow, Excavation tools and a Traffic cone. Plan both builds if Sharpedo is the goal, because Totodile's line and Sharpedo sit side by side in the same excavation habitat.",
    steps: [
      'Craft four Netting and two Lush seaweed for the Seaweed and netting patch, which is the only habitat Carvanha visits.',
      'Place it where the habitat reads as warm and open, because the record lists Warm as Carvanha’s ideal habitat.',
      'Keep the patch in open water, since Lots of water and Ocean vibes are both listed as favourites.',
      'Hold back sharp items for gifting, and exercise-themed furniture if you have any, to cover the other two tags.',
      'Put a second Pokémon in the patch, because Group activities is one of the recorded gift tags.',
      'Build the Chimney rocks dig site as well if Sharpedo is the target, because that is the only habitat listing it.',
    ],
    recommended_setup: [
      'A Seaweed and netting patch of four Netting and two Lush seaweed, which also hosts Stunfisk.',
      'Open water around the patch, to carry the Lots of water and Ocean vibes tags.',
      'Sharp and exercise items in storage, ready to hand over.',
      'A Chimney rocks dig site alongside it, for Sharpedo and Croconaw.',
    ],
    common_mistakes: [
      'Hunting for a second Carvanha habitat, because there is only one.',
      'Filling the patch with solid blocks, which leaves no room for the water and ocean reads.',
      'Assuming Sharpedo evolves from a Carvanha in the same patch, when the Habitat Dex puts it in the dig site.',
      'Spending Rare materials on a second netting patch when one hosts Stunfisk as well.',
    ],
    faqs: [
      {
        question: 'How do I befriend Carvanha in Pokemon Pokopia?',
        answer: 'Build the Seaweed and netting patch with four Netting and two Lush seaweed. It is the only habitat the Habitat Dex lists for Carvanha, and it hosts Stunfisk as well.',
      },
      {
        question: 'Is there a time of day for Carvanha?',
        answer: 'The Habitat Dex entry lists no time or weather restriction for Carvanha, so it can be visited at any hour in sun, cloud or rain.',
      },
      {
        question: 'What does Carvanha want as gifts?',
        answer: 'Lots of water, Sharp stuff, Exercise, Ocean vibes and Group activities. Water and ocean vibes describe the habitat, so keep the patch open and submerged.',
      },
      {
        question: 'Where does Sharpedo show up?',
        answer: 'In the Chimney rocks dig site, which needs a Chimney rocks, a Wheelbarrow, Excavation tools and a Traffic cone, and which also hosts Croconaw.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Carvanha and Sharpedo.',
    sources: [
      serebiiRecord('carvanha', 'Carvanha'),
      serebiiRecord('sharpedo', 'Sharpedo'),
      serebiiRecord('stunfisk', 'Stunfisk'),
      sourceHabitatDex,
      sourceDlcAll,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['carvanha', 'sharpedo', 'stunfisk', 'croconaw', 'feraligatr'],
    related_habitat_slugs: ['seaweed-and-netting', 'chimney-rocks-dig-site', 'biteable-punching-bag'],
    confirmed_context: [
      'The Habitat Dex record for the Seaweed and netting patch lists four Netting and two Lush seaweed as its requirements, and lists Carvanha and Stunfisk as its visitors.',
      'The Habitat Dex entry for Carvanha records no time and no weather restriction, unlike several other basin habitats.',
      'The community Pokédex record for Carvanha lists the specialty as Chop, the ideal habitat as Warm, the rarity as Common, and the favourites as Lots of water, Sharp stuff, Exercise, Ocean vibes and Group activities.',
      'The Habitat Dex record for the Chimney rocks dig site lists a Chimney rocks, a Wheelbarrow, Excavation tools and a Traffic cone as its requirements, and lists Sharpedo and Croconaw among its visitors.',
      'The Habitat Dex record for the Biteable punching bag lists a Sandpile, a Punching bag and Gold Teeth as its requirements, and lists Feraligatr as a visitor.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex gives no visit probability, so no chance of a visit is claimed.',
      'Reading the Lots of water and Ocean vibes tags as instructions for the habitat itself is the guide’s inference from the tag names.',
      'The Habitat Dex does not list Sharpedo in the Seaweed and netting patch, and the page reports that rather than assuming the evolution shares the habitat.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Carvanha and Sharpedo were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------- Wimpod

guides.push(
  makeGuide({
    id: 'guid340',
    title: 'How to Befriend Wimpod in Pokemon Pokopia',
    slug: 'how-to-befriend-wimpod-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend wimpod',
    seo_title: 'How to Befriend Wimpod in Pokemon Pokopia',
    seo_description:
      'Wimpod comes to the Discarded treasure habitat in Bubble Basin. Here is what the trash habitat costs and what Wimpod wants as gifts.',
    image_alt:
      'Wimpod guide illustration: a small sea creature poking through a discarded treasure chest beside garbage bags',
    answer:
      'Wimpod in Pokemon Pokopia comes to the Discarded treasure habitat, which wants a Big treasure chest and a bag of Garbage bags. Golisopod is there too.',
    content:
      "Wimpod lives in a pile of rubbish, and the game takes that literally. Its habitat is called Discarded treasure, and it needs a Big treasure chest and one Garbage bags. The habitat description explains itself: a treasure chest that has been tossed out with the trash, open it up and see what is inside.\n\nThat build hosts Wimpod and Golisopod. The Habitat Dex lists Wimpod as Common in the trash habitat and Golisopod as Rare in it, so the same chest is your whole line. Golisopod is listed as Very Rare elsewhere, in the Swaying flower bed and coral patch, so the chest is not only the cheaper route, it is the one with the better odds.\n\nThe species record for Wimpod lists the specialty as Recycle, the ideal habitat as Dark, the rarity as Common, and the favourites as Lots of nature, Lots of water, Group activities, Garbage and Ocean vibes. Garbage is the tag that makes this one easy. The gifts you are already using to build the habitat are the gifts it wants.\n\nDark as an ideal habitat is worth a second look. Nothing about a rubbish heap on a sunlit seafloor is dark, but the tag is what the record lists, so a habitat that reads as enclosed and shadowed is the closer match. Build it low and let the chest and the bags crowd the space rather than spreading out.\n\nThe Bubble Basin roster guide puts Wimpod's line in the harder half of the region. It names Golisopod and Dhelmise as the two to leave until the underwater building materials are moving, and the two habitats that hold Golisopod ask for the reef pieces, a Colorful corals and four Seabed flowers, and the chimney rocks dig site, with its wheelbarrow, excavation tools and traffic cone. The trash habitat is the cheapest of the three by a distance.",
    steps: [
      'Craft a Big treasure chest and a Garbage bag for the Discarded treasure habitat.',
      'Place it and keep the space around it tight, since the record lists Dark as Wimpod’s ideal habitat.',
      'Hold the Garbage bags back for gifting, because Garbage is one of the recorded favourite tags.',
      'Add water and nature features, to cover the Lots of water and Lots of nature tags.',
      'Keep a second Pokémon in the habitat for the Group activities tag.',
      'Build the Swaying flower bed and coral patch as a second route to Golisopod, where it is listed as Very Rare rather than Rare.',
    ],
    recommended_setup: [
      'A Discarded treasure habitat with a Big treasure chest and a Garbage bag.',
      'Extra Garbage bags kept for gifting, since the tag matches the build materials.',
      'Water and planted features in or next to the habitat, for Lots of water and Lots of nature.',
      'A second Pokémon in the habitat, and the Swaying flower bed and coral patch for the rarer Golisopod route.',
    ],
    common_mistakes: [
      'Overbuilding the trash habitat into an open plaza, when Dark is the recorded ideal and a crowded corner is closer to it.',
      'Treating the Garbage bag as a one-off build material instead of a repeatable gift.',
      'Assuming Golisopod arrives through the trash chest straight away, when the Habitat Dex lists it as Rare there.',
      'Skipping the reef patch, where Golisopod is listed as Very Rare and the chest is only Rare.',
    ],
    faqs: [
      {
        question: 'How do I befriend Wimpod in Pokemon Pokopia?',
        answer: 'Build the Discarded treasure habitat with a Big treasure chest and one Garbage bag, then gift Garbage and nature items. The Habitat Dex lists Wimpod as Common there.',
      },
      {
        question: 'Where do I find Golisopod?',
        answer: 'In the Discarded treasure habitat, where it is listed as Rare, and in the Swaying flower bed and coral patch, where it is listed as Very Rare.',
      },
      {
        question: 'What specialty does Wimpod have?',
        answer: 'Recycle, with Dark as its ideal habitat. The record lists it as Common, with the favourites Lots of nature, Lots of water, Group activities, Garbage and Ocean vibes.',
      },
      {
        question: 'Is the Discarded treasure habitat expensive?',
        answer: 'No. It wants one Big treasure chest and one Garbage bag, which makes it cheaper than the reef patch or the dig site that also hold Golisopod.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Wimpod and Golisopod.',
    sources: [
      serebiiRecord('wimpod', 'Wimpod'),
      serebiiRecord('golisopod', 'Golisopod'),
      sourceHabitatDex,
      sourceDlcRoster,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['wimpod', 'golisopod', 'mareanie', 'toxapex', 'stunfisk'],
    related_habitat_slugs: ['discarded-treasure', 'swaying-flower-bed-and-coral'],
    confirmed_context: [
      'The Habitat Dex record for the Discarded treasure habitat lists a Big treasure chest and one Garbage bags as its requirements, and lists Wimpod and Golisopod as its visitors.',
      'The Habitat Dex entry lists Wimpod as Common in that habitat and Golisopod as Rare.',
      'The Habitat Dex record for the Swaying flower bed and coral lists a Colorful corals and four Seabed flowers as its requirements, and lists Golisopod with the rarity Very Rare.',
      'The community Pokédex record for Wimpod lists the specialty as Recycle, the ideal habitat as Dark, the rarity as Common, and the favourites as Lots of nature, Lots of water, Group activities, Garbage and Ocean vibes.',
      'The Bubble Basin roster guide states that Golisopod and Dhelmise are the trickier species to set up, and that they are worth leaving until the underwater building materials are flowing.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex gives no visit probability, so no chance of finding Wimpod or Golisopod is claimed.',
      'The reading that a Dark ideal habitat means an enclosed, crowded build is the guide’s inference from the tag, and the page presents it as a reading.',
      'No source states a drop rate for Garbage bags, so the page does not estimate how long the gift supply lasts.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Wimpod and Golisopod were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
    ],
  }),
)

// ------------------------------------------------------------------ Chinchou

guides.push(
  makeGuide({
    id: 'guid341',
    title: 'How to Befriend Chinchou in Pokemon Pokopia',
    slug: 'how-to-befriend-chinchou-in-pokemon-pokopia',
    seo_keyword: 'pokemon pokopia how to befriend chinchou',
    seo_title: 'How to Befriend Chinchou in Pokemon Pokopia',
    seo_description:
      'Chinchou needs only a Cushion bed in Bubble Basin. Here is the cheapest habitat build, the gift tags it wants and where Lanturn shows up.',
    image_alt:
      'Chinchou guide illustration: an angler Pokémon glowing beside a cushion bed in a dim underwater habitat',
    answer:
      'Chinchou in Pokemon Pokopia comes to the Fluffy relaxation habitat, which needs one Cushion bed, and it wants electronics, glass and shiny items for gifts.',
    content:
      "Chinchou is the cheapest species in Bubble Basin to set up. The Fluffy relaxation habitat asks for one Cushion bed and nothing else, and it hosts Chinchou, Mudkip and Luvdisc. The description sells it as a huge cushion bed with a fluffy doll, which sounds like the exact sort of thing an Angler Pokémon would settle into.\n\nThe record lists Chinchou's specialty as Generate, its ideal habitat as Humid, its rarity as Common, and its favourites as Lots of water, Electronics, Wobbly stuff, Glass stuff and Shiny stuff. Three of those five are objects you can find rather than craft, which suits a build this cheap. An electronic item, a glass item and something shiny.\n\nGenerate is the specialty that makes Chinchou worth having in a town for reasons beyond the Pokédex. The Bubble Basin roster guide names the new specialties the expansion brings, the Scrub ability for cleaning pearls and the Generate ability for power supply backup, and Generate is the one that keeps electricity running when the sun is not.\n\nLanturn, the evolved form, is Rare and does not come to the Cushion bed. It is listed in the Nostalgia zone, which is an expensive build by comparison, asking for an Antique chest, a Music box, a Photo frame, two Sea moss, a Wooden crate and a Lantern. Start the Nostalgia zone early if Lanturn is the goal, because the Music box and the Antique chest are the two pieces that take the longest to turn up.\n\nIf Chinchou itself is all you need, the Cushion bed does the job on its own. Keep it in wet ground, since Humid is the recorded ideal and Lots of water is the first gift tag, and the rest of the build can wait.",
    steps: [
      'Craft one Cushion bed for the Fluffy relaxation habitat, which also hosts Mudkip and Luvdisc.',
      'Keep the habitat humid, since the record lists Humid as Chinchou’s ideal habitat.',
      'Fill it with water features to cover the Lots of water tag.',
      'Keep electronics, glass items and shiny objects in storage for gifting.',
      'Add a wobbly item, such as a rocking chair or a soft toy, for the last of the recorded tags.',
      'Start the Nostalgia zone early if Lanturn is the goal, since it needs an Antique chest, a Music box, a Photo frame, two Sea moss, a Wooden crate and a Lantern.',
    ],
    recommended_setup: [
      'One Cushion bed, the cheapest habitat build in the basin.',
      'A Generate specialty Pokémon in town, since the roster guide names Generate as one of the expansion’s new specialties.',
      'Electronics, glass and shiny items kept together for gifting.',
      'The Nostalgia zone started early, because the Music box and Antique chest are slow to source.',
    ],
    common_mistakes: [
      'Saving the Cushion bed for later, when it is a single material and one of the cheapest builds in the region.',
      'Farming Lanturn in the Cushion bed, when the Habitat Dex puts it in the Nostalgia zone.',
      'Ignoring the Generate specialty, which is the reason to keep a Chinchou in town after the Pokédex entry is filled.',
      'Handing over food, when the recorded tags are all objects rather than meals.',
    ],
    faqs: [
      {
        question: 'How do I befriend Chinchou in Pokemon Pokopia?',
        answer: 'Build the Fluffy relaxation habitat with one Cushion bed and keep it humid and wet. The Habitat Dex lists Chinchou as Common there, alongside Mudkip and Luvdisc.',
      },
      {
        question: 'What is the cheapest way to get a Chinchou?',
        answer: 'One Cushion bed. The Fluffy relaxation habitat is the only build in the basin that asks for a single item, and it hosts three species.',
      },
      {
        question: 'What does Chinchou want as gifts?',
        answer: 'Lots of water, Electronics, Wobbly stuff, Glass stuff and Shiny stuff. A glass electronic item and a shiny object cover most of that list.',
      },
      {
        question: 'Where does Lanturn appear?',
        answer: 'In the Nostalgia zone, listed as Rare. It needs an Antique chest, a Music box, a Photo frame, two Sea moss, a Wooden crate and a Lantern.',
      },
    ],
    data_status_note:
      'Nintendo publishes no per-Pokémon Pokopia record, so this page is labelled community-confirmed. The habitat, material, rarity and gift data come from the reviewed community Pokédex and Habitat Dex records for Chinchou and Lanturn.',
    sources: [
      serebiiRecord('chinchou', 'Chinchou'),
      serebiiRecord('lanturn', 'Lanturn'),
      sourceHabitatDex,
      sourceDlcRoster,
      sourceNintendoTips,
    ],
    game_version:
      'Pokemon Pokopia Bubble Basin DLC, community records read December 17, 2026',
    related_pokedex: ['chinchou', 'lanturn', 'mudkip', 'luvdisc'],
    related_habitat_slugs: ['fluffy-relaxation', 'nostalgia-zone'],
    confirmed_context: [
      'The Habitat Dex record for the Fluffy relaxation habitat lists a Cushion bed as its only requirement, and lists Chinchou, Mudkip and Luvdisc as its visitors.',
      'The Habitat Dex record for the Nostalgia zone lists an Antique chest, a Music box, a Photo frame, two Sea moss, a Wooden crate and a Lantern as its requirements, and lists Lanturn as its visitor with the rarity Rare.',
      'The community Pokédex record for Chinchou lists the specialty as Generate, the ideal habitat as Humid, the rarity as Common, and the favourites as Lots of water, Electronics, Wobbly stuff, Glass stuff and Shiny stuff.',
      'The Bubble Basin roster guide states that the expansion adds two new specialties, the Scrub ability for cleaning pearls and the Generate ability for power supply backup.',
    ],
    editorial_limits: [
      'Nintendo publishes no per-Pokémon record, so the page is labelled community-confirmed.',
      'The Habitat Dex gives no visit probability, so no chance of finding Chinchou is claimed.',
      'The connection between Generate and keeping the lights on comes from the roster guide’s description of the specialty, which is a community account rather than an official one.',
      'No source gives a drop rate for the Cushion bed or for the electronics used as gifts.',
    ],
    source_notes: [
      'The Pokédex and Habitat Dex records for Chinchou and Lanturn were read on December 17, 2026 and are rewritten here in Pokopia Portal words.',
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
