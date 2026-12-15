/**
 * Release script for the December 16, 2026 event-archive backfill.
 *
 * Four community events were documented by the source but had no page on the
 * site. This script adds them:
 *
 *   news023  the Feebas and Milotic Prism Scale event archive (August 2026)
 *   news024  the Zorua hide-and-sneak contest archive (July 2026)
 *   news025  the Pumpkaboo Sweet Surprises Halloween archive (October 2026)
 *   news026  the Bulbasaur jump rope contest archive (September 2026)
 *
 * It also adds the three guides the archive needs, because a record of an
 * event with no recipe, no price table and no step order is thin:
 *
 *   guid315  how to get Feebas and Milotic: Prism Scale costs and habitats
 *   guid316  how to build the Pumpkaboo and Gourgeist Halloween habitats
 *   guid317  how to win the Bulbasaur jump rope contest
 *
 * Finally it wires src/data/events.json: the four archived events gain a news
 * slug and a real guide, the Bulbasaur event loses a guide link that pointed
 * at the March Hoppip event, and the missing More Spores for Hoppip record is
 * added so the file carries every community event the source lists.
 *
 * The script is idempotent: running it twice does not duplicate anything.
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

const reviewedAt = '2026-12-16'

const feebasSource = {
  label: 'Pokopia Guide: Feebas Event & Milotic Habitat',
  url: 'https://pokopiaguide.com/events/feebas-beautiful-scale-collection',
  type: 'community',
}

const zoruaSource = {
  label: 'Pokopia Guide: Pokopia Zorua Hide-and-Sneak Event',
  url: 'https://pokopiaguide.com/events/zorua-hide-and-sneak-event',
  type: 'community',
}

const halloweenSource = {
  label: 'Pokopia Guide: Pokopia Halloween Habitats & Pumpkin Candy',
  url: 'https://pokopiaguide.com/events/pumpkaboo-halloween-event',
  type: 'community',
}

const jumpRopeSource = {
  label: 'Pokopia Guide: Pokopia Jump Rope Contest: September 2026',
  url: 'https://pokopiaguide.com/events/bulbasaur-jump-rope',
  type: 'community',
}

const hoppipSource = {
  label: 'Pokopia Guide: More Spores for Hoppip',
  url: 'https://pokopiaguide.com/events/more-spores-for-hoppip',
  type: 'community',
}

// ---------------------------------------------------------------- news records

const feebasNews = {
  id: 'news023',
  title: 'Pokemon Pokopia Feebas and Milotic Event: Prism Scales and Habitats',
  seo_title: 'Feebas Event: Prism Scales',
  seo_description:
    'The Feebas and Milotic event ran August 13 to 28, 2026, with two habitat recipes, Prism Scale exchange prices and a Dream Island farming route.',
  slug: 'pokemon-pokopia-feebas-milotic-event-prism-scales',
  category: 'event',
  excerpt:
    'The Feebas and Milotic event ran August 13 to 28, 2026, with Prism Scale prices, two habitat recipes and a Dream Island farming route.',
  content: [
    'Feebas\'s Beautiful Scale Collection ran in Pokemon Pokopia from August 13, 2026 at 5:00 a.m. to August 28, 2026 at 4:59 a.m., and the window was tied to the console clock rather than to one global release moment. The community event guide that documents it calls the run limited and states the aftermath plainly: building the habitat furniture afterwards does not reopen the collection quest or the exchange shop. What is left is a record, and a set of recipes that still work.',
    'The entry conditions were ordinary. The guide asks for version 2.0.0, a town with at least one rebuilt Pokemon Center, and a console clock set to the real time. The event did not run in Bubbly Basin or on a Cloud Island, and Nintendo Switch Online was not needed. You spoke to Feebas outside the Pokemon Center, showed Drifloon a doll to reach a Dream Island, and came back to exchange what you had collected.',
    'The currency was the Prism Scale. The guide puts a normal Dream Island visit at roughly 40 to 50 scales, and says that the DLC Starmie Doll opens an underwater Dream Island where one visit can provide roughly 100. It also gives the budget rule that matters most: 60 Prism Scales buys one of every item in the event exchange. Dream Island travel is limited to one destination per day, so the underwater island is the one to pick when you are close to the full set. One naming wrinkle is worth flagging, because the same page titles the collection around Beautiful Scales and prices the exchange in Prism Scales.',
    'The exchange itself was short. A Swim ring cost 5 scales, a Sand bed 10, a Big swim ring 10, a Cooler 10, a Floating lantern 10 and a Beach volleyball set 15. Those five pieces are exactly the furniture the two habitats need, which is why the guide tells you to buy them before spending on anything else.',
    'The habitats are where the event leaves something usable. Feebas appears in Exciting beach, which needs a Sand bed and a Big swim ring, and Milotic appears in Marine leisure activities, which needs a Swim ring, a Cooler and a Beach volleyball set. Both work in any area, at any time of day, in sun, cloud or rain, and both are listed as common spawns. Feebas shows up outside the Pokemon Center when the event opens, so its habitat is not needed to start; Milotic arrives once its habitat is built.',
    'That is the part that survives the deadline. The guide states that once you own the required furniture, Feebas and Milotic can still appear from those habitats after the collection period closes. It also warns against the obvious shortcut: do not manually change the console clock, because an incorrect date can stop the event from appearing at all.',
  ].join('\n\n'),
  source_label: 'Pokopia Guide: Feebas Event & Milotic Habitat',
  source_url: 'https://pokopiaguide.com/events/feebas-beautiful-scale-collection',
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  published_at: Date.UTC(2026, 7, 13) / 1000,
  updated_at: reviewedAt,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia Feebas and Milotic event archive',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides:
    'how-to-get-feebas-and-milotic-prism-scales,how-to-get-apples-to-applin-rewards,how-to-build-delibirds-habitat,habitats-building',
  source_review_notes: [
    'Primary source: the Pokopia Guide Feebas event and Milotic habitat page, read on December 16, 2026.',
    'The dates, the exchange prices, the two habitat recipes and the after-event rules are taken from that page.',
    'Nintendo publishes no event calendar, so the page is cited as a community guide rather than as an official announcement.',
  ],
  claim_limits: [
    'Do not present this as a running event, because the window closed on August 28, 2026.',
    'Do not quote a fixed daily scale yield, because the guide gives ranges rather than guaranteed numbers.',
    'Do not rename the currency. The source titles the event around Beautiful Scales and prices the exchange in Prism Scales.',
    'Do not claim that the quest or the exchange shop reopen after the deadline.',
  ],
  recheck_triggers: [
    'The source publishes a rerun window for the Feebas and Milotic collection.',
    'The source revises the exchange prices or the two habitat recipes.',
    'The source adds a first-encounter rule for Milotic after the deadline.',
  ],
  confirmed_facts: [
    'The guide gives the event period as "August 13, 2026, 5:00 AM to August 28, 2026, 4:59 AM" and the time basis as "Your Nintendo Switch 2 system time".',
    'The same guide lists "Required version Ver. 2.0.0", "Prerequisite: Rebuild at least one Pokemon Center" and "Nintendo Switch Online: Not required".',
    'It states "Where it occurs: A town with a rebuilt Pokemon Center; not Bubbly Basin or a Cloud Island".',
    'It lists the event Pokemon as "Feebas; Milotic appears as the event progresses".',
    'It gives the recipes as "Exciting beach - Sand bed x1, Big swim ring x1" for Feebas and "Marine leisure activities - Swim ring x1, Cooler x1, Beach volleyball set x1" for Milotic, both "Any area, any time, any weather; common".',
    'It records that "A normal Dream Island visit yields roughly 40-50 scales" and that with the Starmie Doll "one visit can provide roughly 100 scales".',
    'It states "You need 60 Prism Scales to exchange for one of every event item" and that "Dream Island travel is limited to one destination per day".',
    'It prices the exchange at Swim ring 5, Sand bed 10, Big swim ring 10, Cooler 10, Floating lantern 10 and Beach volleyball set 15.',
    'It states that building the furniture "does not reopen the collection quest or exchange shop" and that Feebas and Milotic "can still appear from these habitats after the collection period closes".',
    'It warns: "Do not manually change the console clock: an incorrect date can prevent the event from appearing."',
  ],
  reader_takeaways: [
    'The exchange is closed, but the two habitats are not. Own the five pieces and both Pokemon can still appear.',
    'Sixty Prism Scales covers one of every item, and a normal Dream Island visit yields roughly 40 to 50.',
    'Buy the Sand bed, Big swim ring, Swim ring, Cooler and Beach volleyball set first, because they are the habitats.',
    'Never move the console clock. An incorrect date on its own is enough to hide the event.',
  ],
  data_status_note:
    'Community-confirmed archive of a finished event. The dates, the Prism Scale prices and the two habitat recipes come from one community event guide read on December 16, 2026, and that guide states the exchange shop closed with the August 28 end date.',
}

const zoruaNews = {
  id: 'news024',
  title: 'Pokemon Pokopia Zorua Hide-and-Sneak Contest: How It Worked',
  seo_title: 'Zorua Hide-and-Sneak Contest',
  seo_description:
    'The Zorua Hide-and-Sneak Contest ran July 19 to 27, 2026. Here are the version, the unlock steps and the multiplayer prize rules.',
  slug: 'pokemon-pokopia-zorua-hide-and-sneak-contest-archive',
  category: 'event',
  excerpt:
    'The Zorua Hide-and-Sneak Contest ran July 19 to 27, 2026, with speed-based rewards, its own multiplayer prize rules and a Cloud Island record.',
  content: [
    'Zorua\'s Hide-and-Sneak Contest ran from July 19, 2026 at 5:00 a.m. to July 27, 2026 at 4:59 a.m. local time. The community guide that records it describes a competition with no event currency and no habitat to build: the only thing that mattered was a clock. Your best recorded time decided your reward tier, and a trophy was part of the ladder.',
    'The entry steps are short. You needed version 1.1.1, and the prerequisite was not a rebuild but a request: complete Zorua\'s request in Bleak Beach to unlock hide-and-sneak. After that you spoke to Zorua outside a Pokemon Center to take the challenge. The guide is explicit that the flow required the real system date, and that Nintendo\'s event notice said the event would not occur outside its official dates.',
    'Multiplayer is where the rules get odd enough to be worth reading twice. In another player\'s town, host and guests all played, and the fastest time any participant set became that town\'s record, but only the host received the prize for it. Spectator mode could not be used for the event at all. On a Cloud Island every player on the island could take part, the fastest participant set the island record, and again only that fastest player was paid. For multiplayer from your own town, the official instructions specified Palette Town and required the host to speak to Zorua and receive the event details before starting.',
    'The tool that made the challenge playable was Ditto. Mimic lets Ditto transform into nearby objects, and the guide calls that the key movement tool for avoiding detection during hide-and-sneak, so a group that wants a clean run needs a Ditto that can copy the right furniture.',
    'The contest is over and cannot be reopened through the official flow. The guide records that it ended on July 27, 2026 and that the event required the system date to sit inside the official window and match real-world time. Zorua\'s request and the hide-and-sneak mechanic itself are still part of the game, which is why the separate Zorua guide is still worth reading.',
  ].join('\n\n'),
  source_label: 'Pokopia Guide: Pokopia Zorua Hide-and-Sneak Event',
  source_url: 'https://pokopiaguide.com/events/zorua-hide-and-sneak-event',
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  published_at: Date.UTC(2026, 6, 19) / 1000,
  updated_at: reviewedAt,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia Zorua hide-and-sneak contest archive',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides:
    'zorua-hide-and-sneak-contest-guide,multiplayer-guide,palette-town-gameshare-guide,cloud-island-virtual-mode-guide',
  source_review_notes: [
    'Primary source: the Pokopia Guide Zorua hide-and-sneak event page, read on December 16, 2026.',
    'The dates, the version requirement, the unlock prerequisite and the multiplayer prize rules are taken from that page.',
    'The page states that Nintendo\'s event notice required the system clock to use the real-world time, and that notice is reported here as the guide reports it.',
  ],
  claim_limits: [
    'Do not present this as a running contest, because the source marks the event as ended.',
    'Do not quote a reward threshold in seconds, because the source describes reward tiers without printing a full time table.',
    'Do not describe a rerun, because none is confirmed.',
    'Do not say the event was open to spectators, because the source states that spectator mode could not be used.',
  ],
  recheck_triggers: [
    'The source publishes a rerun window for the hide-and-sneak contest.',
    'The source adds the full time-to-reward table.',
    'Nintendo reopens the event outside the original dates.',
  ],
  confirmed_facts: [
    'The guide gives "Start July 19, 2026, 5:00 AM (local time)" and "End July 27, 2026, 4:59 AM (local time)".',
    'It lists "Game Version: Ver. 1.1.1" and "Prerequisite: Complete Zorua\'s request in Bleak Beach and unlock hide-and-sneak".',
    'It records "Where to Start: Talk to Zorua outside a Pokemon Center" and "Current Status: Ended".',
    'It states that "Your best recorded time determined your reward tier, including a trophy reward" and that the objective was speed rather than collecting event currency or building a habitat.',
    'On multiplayer in another town it states that "Only the host received prizes for the town record" and that "Spectator mode could not be used for the event".',
    'On a Cloud Island it states that "The fastest participant set the island record" and that "Only the player who set that fastest time received prizes".',
    'For multiplayer from your own town it says the official instructions specified Palette Town and required the host to speak to Zorua and receive the event details before starting multiplayer.',
    'It notes that "Mimic lets Ditto transform into nearby objects, which is the key movement tool for avoiding detection during hide-and-sneak".',
    'It reports that the event "would not occur outside its official dates" while the system clock used the real-world time.',
  ],
  reader_takeaways: [
    'Speed was the whole event: no currency, no habitat, just your best time.',
    'In another town the host takes the prize, and on a Cloud Island the fastest player takes it, so plan for who needs it.',
    'Spectator mode was not usable for the event.',
    'Ditto\'s Mimic is what makes hide-and-sneak practical.',
  ],
  data_status_note:
    'Community-confirmed archive of a finished contest. The dates, the unlock prerequisite and the multiplayer prize rules come from one community event guide read on December 16, 2026, and that guide records the contest as ended.',
}

const halloweenNews = {
  id: 'news025',
  title: 'Pokemon Pokopia Pumpkaboo Sweet Surprises: Halloween Event',
  seo_title: 'Pumpkaboo Sweet Surprises Event',
  seo_description:
    'Pumpkaboo Sweet Surprises ran October 17 to November 1, 2026. The candy prices, the scare loop and both Halloween habitats are listed.',
  slug: 'pokemon-pokopia-pumpkaboo-halloween-event-candy-and-habitats',
  category: 'event',
  excerpt:
    'Pumpkaboo Sweet Surprises ran October 17 to November 1, 2026, with a candy exchange, a Camouflage scare loop and two Halloween habitats.',
  content: [
    'Pumpkaboo\'s Sweet Surprises ran from October 17 at 05:00 to November 1, 2026 at 04:59 local time. The community guide that documents it treats the event as two separate builds, and that is the first thing to understand: Pumpkaboo and Gourgeist each have their own habitat recipe, and finishing one does not finish the other.',
    'The requirements were specific. The guide asks for version 2.0.1, finishing the town\'s important request, a rebuilt Pokemon Center, and Camouflage learned from Zorua in Bleak Beach. The game has to be launched with an internet connection for the first activation and the console clock has to be on the real date; if the requirements were finished after the event had already started, the fix is to visit another town once or to save, quit and relaunch. The event did not run on Cloud Islands or in Bubbly Basin, and for multiplayer the guide points at Palette Town, talking to Pumpkaboo before Link Play, and normal play rather than Spectator Mode.',
    'Candy came from surprises. The loop is: talk to Pumpkaboo before you start, choose a piece of furniture or a toy that the target Pokemon likes, use Camouflage and move where that Pokemon can see you, wait for a speech bubble reacting to the object you have become, and only then change back to startle it and take the candy. When a scare fails, the guide\'s advice is to pick another liked object or move rather than reveal yourself immediately, to remember that a Pokemon already in conversation may ignore you, and to leave time after a successful scare instead of retrying the same Pokemon straight away.',
    'The exchange is priced in candy and the whole set is small. An Eerie statue cost 3, a Cofagrigus locker 3, a Candy bucket 2, a Trevenant streetlight 2, a Pumpkin lantern 2, a Pumpkin lantern tower 2, a Ghost smoke projector 3, a Huge table 1 and Fun balloons 2, so one of each of the nine items costs 20 candy. The guide adds the budget note that makes the choice easier: the two habitats together need 11 candy plus a table you already own, or 12 candy if you also buy the Huge table.',
    'The two recipes are the part that survives. Pumpkaboo\'s Give me something good to eat is a Table of any kind, a Ghost smoke projector and a Candy bucket, which is 5 candy for the two event pieces if you already own a table. Gourgeist\'s Creepy pumpkins is a Trevenant streetlight, a Pumpkin lantern and a Pumpkin lantern tower, 6 candy, with the tower placed on top of the lantern.',
    'After the event, the Pokemon you befriended stay, so the exchange is best finished while the shop is still open. The guide is careful about one point: meeting Pumpkaboo does not automatically complete Gourgeist\'s separate habitat, so a town with one Halloween set is only half done.',
    'The guide also lists which object each Pokemon reacts to, which is the practical starting point for a scare: Bulbasaur likes a log table, Eevee a simple cushion, Squirtle a water basin, Gastly a gravestone, Scyther a pencil holder and Meowth a tablet. A preference match is a starting point rather than a guarantee, because a busy Pokemon, the position you take or a recent scare can still stop the reaction bubble from appearing.',
  ].join('\n\n'),
  source_label: 'Pokopia Guide: Pokopia Halloween Habitats & Pumpkin Candy',
  source_url: 'https://pokopiaguide.com/events/pumpkaboo-halloween-event',
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  published_at: Date.UTC(2026, 9, 17) / 1000,
  updated_at: reviewedAt,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia Pumpkaboo Halloween event archive',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides:
    'how-to-build-pumpkaboo-and-gourgeist-halloween-habitats,how-to-get-apples-to-applin-rewards,how-to-build-delibirds-habitat,habitats-building',
  source_review_notes: [
    'Primary source: the Pokopia Guide Halloween habitats and pumpkin candy page, read on December 16, 2026.',
    'The dates, the requirements, the scare loop, the exchange prices and the two recipes are taken from that page.',
    'The layout proposal on the same page is the author\'s own decoration idea, and nothing from it is presented here as a game requirement.',
  ],
  claim_limits: [
    'Do not present this as a running event, because the window closed on November 1, 2026.',
    'Do not promise a candy amount per scare, because the source gives the exchange prices and not a drop rate.',
    'Do not say a liked object guarantees a reaction bubble, because the guide calls it a starting point.',
    'Do not treat the two habitat recipes as interchangeable, because each Pokemon has its own.',
  ],
  recheck_triggers: [
    'The source publishes a rerun window for the Halloween event.',
    'The source changes the candy prices or either habitat recipe.',
    'The source adds a first-encounter rule for Pumpkaboo or Gourgeist after the deadline.',
  ],
  confirmed_facts: [
    'The guide states the event "runs from October 17 at 05:00 to November 1, 2026 at 04:59, in local time".',
    'It requires "Ver. 2.0.1", the town\'s important request, a rebuilt Pokemon Center and Camouflage learned from Zorua in Bleak Beach, plus an internet connection at first activation and the real date on the console clock.',
    'It states that "The event itself does not run on Cloud Islands or in Bubbly Basin" and that multiplayer uses Palette Town, talking to Pumpkaboo before Link Play, and normal play rather than Spectator Mode.',
    'The scare loop is described as choosing a liked object, using Camouflage where the Pokemon can see you, waiting for a reaction bubble and then changing back to startle it and collect the candy.',
    'The exchange table prices an Eerie statue at 3, a Cofagrigus locker at 3, a Candy bucket at 2, a Trevenant streetlight at 2, a Pumpkin lantern at 2, a Pumpkin lantern tower at 2, a Ghost smoke projector at 3, a Huge table at 1 and Fun balloons at 2, so "One of each of the nine furniture items costs 20 candy".',
    'The guide states that "The two habitats together need 11 candy plus a table you already own, or 12 candy if you also buy Huge table".',
    'It gives the Pumpkaboo habitat as "Table (any) x1 + Ghost smoke projector x1 + Candy bucket x1" and the Gourgeist habitat as "Trevenant streetlight x1 + Pumpkin lantern x1 + Pumpkin lantern tower x1", with the tower placed on top of the lantern.',
    'It states that "Pokemon you have befriended remain after the event" and that "Having met Pumpkaboo does not automatically complete Gourgeist\'s separate habitat".',
  ],
  reader_takeaways: [
    'Two habitats and two recipes, and meeting Pumpkaboo does not finish Gourgeist.',
    'Budget 11 candy for both habitats if you own a table, or 12 if you buy the Huge table as well.',
    'A failed scare usually means the wrong object, the wrong position or a Pokemon that is busy.',
    'Finish the exchanges while the event shop is open, because the Pokemon stay and the shop does not.',
  ],
  data_status_note:
    'Community-confirmed archive of a finished event. The dates, the candy prices and the two Halloween habitat recipes come from one community event guide read on December 16, 2026, and that guide states the event shop closed with the November 1 end date.',
}

const jumpRopeNews = {
  id: 'news026',
  title: 'Pokemon Pokopia Bulbasaur Jump Rope Contest: Reward Thresholds',
  seo_title: 'Bulbasaur Jump Rope Contest Rewards',
  seo_description:
    'The Bulbasaur jump rope contest ran September 20 to 28, 2026. The reward table by jump count, the trophy threshold and the multiplayer rules.',
  slug: 'pokemon-pokopia-bulbasaur-jump-rope-contest-rewards',
  category: 'event',
  excerpt:
    'The Bulbasaur jump rope contest ran September 20 to 28, 2026, and its reward table runs from a Leppa Berry at 2 jumps to Rare PokeMetal at 141.',
  content: [
    'Bulbasaur\'s September contest ran from September 20 at 5:00 a.m. through September 28 at 4:59 a.m. local time, and the reward table was replaced rather than extended: the April thresholds were gone and the September ones applied. The community guide that records it summarises the two headline prizes, a Star Piece at 11 jumps and a Jump Rope Trophy at 51.',
    'Joining it took a specific order of operations. The guide asks for version 2.0.1, an internet connection at launch, and the Switch 2 clock on the real local date and time, with the warning that changing the clock back to an old event date will not start the rerun. You also had to complete Yawn up a Storm! in Withered Wastelands, and if you finished that request during the event, you had to travel to another town or restart the game to trigger it. After that you talked to Bulbasaur outside a Pokemon Center and set your best consecutive jump count. The contest did not take place in Bubbly Basin.',
    'Multiplayer splits the prize in two ways. In another player\'s town both host and guests can jump, but only the host receives the prize for that town\'s best score. On a Cloud Island the prize goes only to the player who set the best score, and to join on a Cloud Island you must already be friends with its Bulbasaur.',
    'The reward table itself is where the sourcing matters, and the guide is careful about it. The September table follows the GameWith event guide updated on September 26, Bulbapedia independently lists the same first major rewards through 101 jumps, and The Pokemon Company confirms score-based prizes but does not publish every threshold. The five Rare PokeMetal awards through 141 jumps are listed by GameWith and total 50. Reading that as one table is convenient; attributing every row to Nintendo would be wrong.',
    'The rewards run from small to considerable: 2 jumps for a Leppa Berry x3, 6 for Honey x3, 11 for a Star Piece, 21 for Large Lost Relic x3, 31 for Rainbow Feather x3, 41 for Silver Feather x3, 51 for the Jump Rope Trophy, 76 for PokeMetal x30, 101 for Rare PokeMetal x10, and a further Rare PokeMetal x10 at 111, 121, 131 and 141.',
    'The contest is over, and the trophy stays a record of it. The practical value of the table now is planning: it shows which score was worth chasing and how closely spaced the Rare PokeMetal steps were, and it shows why the 51-jump trophy was the real target in a contest that lasted eight days.',
  ].join('\n\n'),
  source_label: 'Pokopia Guide: Pokopia Jump Rope Contest: September 2026',
  source_url: 'https://pokopiaguide.com/events/bulbasaur-jump-rope',
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  published_at: Date.UTC(2026, 8, 20) / 1000,
  updated_at: reviewedAt,
  image_url: '',
  image_alt: 'Editorial cover card for the Pokemon Pokopia Bulbasaur jump rope contest archive',
  image_source: '',
  image_source_url: '',
  related_pokemon: '',
  related_habitats: '',
  related_guides:
    'how-to-win-bulbasaur-jump-rope-contest,multiplayer-guide,town-visit-multiplayer-guide,palette-town-gameshare-guide',
  source_review_notes: [
    'Primary source: the Pokopia Guide September 2026 jump rope contest page, read on December 16, 2026.',
    'The dates, the entry steps, the multiplayer rules and the reward table are taken from that page, and the page itself names GameWith as the origin of the thresholds.',
    'The Bulbapedia and The Pokemon Company references are reported as the source reports them, and no other reward table was consulted.',
  ],
  claim_limits: [
    'Do not present this as a running contest, because the window closed on September 28, 2026.',
    'Do not attribute every reward threshold to Nintendo, because The Pokemon Company confirms score-based prizes without publishing the thresholds.',
    'Do not present the Rare PokeMetal steps beyond 101 jumps as independently confirmed.',
    'Do not describe the Jump Rope Trophy as recoverable after the deadline.',
  ],
  recheck_triggers: [
    'The source publishes a rerun window for the jump rope contest.',
    'GameWith or Bulbapedia revise the reward table.',
    'The source corrects a threshold or a reward name.',
  ],
  confirmed_facts: [
    'The guide states the event "runs September 20 at 5:00 a.m. through September 28 at 4:59 a.m. local time" and that "The April table has been replaced with September thresholds".',
    'It awards "a Star Piece at 11 jumps and a Jump Rope Trophy at 51 jumps".',
    'It requires "Ver. 2.0.1", an internet connection at launch and the real local date and time, and warns that "Changing the clock to an old event date will not start this rerun".',
    'It requires completing "Yawn up a Storm! in Withered Wastelands" and says that finishing it during the event means travelling to another town or restarting the game to trigger it.',
    'It states that the event "does not take place in Bubbly Basin".',
    'On multiplayer it says "both host and guests can jump, but only the host receives the prize for that town\'s best score", while on a Cloud Island "the prize goes only to the player who set the best score" and joining requires being friends with its Bulbasaur.',
    'It attributes the table to the GameWith event guide updated September 26, notes that Bulbapedia lists the same first major rewards through 101 jumps, and that The Pokemon Company confirms score-based prizes without publishing every threshold.',
    'The table lists Leppa Berry x3 at 2 jumps, Honey x3 at 6, Star Piece x1 at 11, Large Lost Relic x3 at 21, Rainbow Feather x3 at 31, Silver Feather x3 at 41, Jump Rope Trophy x1 at 51, PokeMetal x30 at 76 and Rare PokeMetal x10 at 101, 111, 121, 131 and 141.',
  ],
  reader_takeaways: [
    'The Star Piece at 11 jumps is the early goal and the Jump Rope Trophy at 51 is the real one.',
    'The host takes the prize in another town, while on a Cloud Island the fastest player takes it.',
    'The reward table is a community table with an official confirmation of score-based prizes, not an official Nintendo table.',
    'The event is over, so the table is a record now rather than a target.',
  ],
  data_status_note:
    'Community-confirmed archive of a finished contest. The dates, the entry steps and the reward table come from one community event guide read on December 16, 2026, and that guide names the GameWith table as the origin of the thresholds.',
}

// ---------------------------------------------------------------- guide records

const feebasGuide = {
  id: 'guid315',
  title: 'How to Get Feebas and Milotic in Pokemon Pokopia',
  slug: 'how-to-get-feebas-and-milotic-prism-scales',
  category: 'guides',
  seo_keyword: 'pokemon pokopia feebas milotic prism scale event',
  content: [
    'In Pokemon Pokopia, the Feebas and Milotic event is over, but the part worth keeping is not the event itself. It is the two habitats. Once you own a Sand bed, a Big swim ring, a Swim ring, a Cooler and a Beach volleyball set, Feebas can still appear from Exciting beach and Milotic from Marine leisure activities, because the community guide that covered the run states plainly that the two Pokemon keep appearing from those habitats after the collection period closes. The collection quest and the exchange shop do not reopen, and this guide does not pretend otherwise.',
    'For the record, the window ran from August 13, 2026 at 5:00 a.m. to August 28, 2026 at 4:59 a.m. on the console clock, and it needed version 2.0.0, a rebuilt Pokemon Center and a regular town. Bubbly Basin and Cloud Islands did not host it, and Nintendo Switch Online was not required. The scales came from Dream Island beaches: roughly 40 to 50 per normal visit, roughly 100 on the underwater island opened by the DLC Starmie Doll, with one Dream Island destination per day.',
    'The exchange prices were short enough to memorise. A Swim ring cost 5 Prism Scales, a Sand bed 10, a Big swim ring 10, a Cooler 10, a Floating lantern 10 and a Beach volleyball set 15. One of every event item cost 60 in total, and the Floating lantern is the one piece that belongs to the event set without being part of either habitat.',
    'The two recipes are what to build first, because they are what keeps the Pokemon appearing. Exciting beach, for Feebas, is a Sand bed and a Big swim ring. Marine leisure activities, for Milotic, is a Swim ring, a Cooler and a Beach volleyball set. Both work in any area, at any time of day, in sun, cloud or rain, and the guide lists both as common spawns. Feebas appears outside the Pokemon Center while the event is running, so its habitat is not needed to start; Milotic needs its arrangement built before it arrives.',
    'Two warnings are worth keeping. Do not move the console clock, because an incorrect date can stop the event from appearing at all, which is how a lot of people convinced themselves they had missed it. And the same page names the collection around Beautiful Scale while pricing the exchange in Prism Scales, so searching for either term points at the same currency.',
  ].join('\n\n'),
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt: 'Pokemon Pokopia Feebas and Milotic guide illustration: a summer beach habitat with a sand bed and a big swim ring',
  answer:
    'Collect Prism Scales from a Dream Island, exchange them with Feebas for summer furniture, and build Exciting beach and Marine leisure habitats for both Pokemon.',
  steps: [
    'Buy the five habitat pieces first: a Sand bed, a Big swim ring, a Swim ring, a Cooler and a Beach volleyball set, priced at 10, 10, 5, 10 and 15 Prism Scales.',
    'Build Exciting beach with the Sand bed and the Big swim ring. That is Feebas\'s habitat.',
    'Build Marine leisure activities with the Swim ring, the Cooler and the Beach volleyball set. That is Milotic\'s habitat.',
    'If the event is running again, update to version 2.0.0, rebuild a Pokemon Center and talk to Feebas outside it. The event does not run in Bubbly Basin or on Cloud Islands.',
    'Show Drifloon a doll to reach a Dream Island and collect Prism Scales from the beach. A normal visit yields roughly 40 to 50, and the DLC Starmie Doll opens the underwater island worth roughly 100.',
    'Exchange 60 Prism Scales for one of every event item, and never change the console clock, because an incorrect date can stop the event from appearing.',
  ],
  recommended_setup: [
    'The DLC Starmie Doll if you own it, because the underwater Dream Island roughly doubles a single visit\'s scale yield.',
    'An empty inventory space plan for the event furniture, since the two habitats need five pieces between them.',
    'A real-time console clock, because a wrong date hides the event rather than delaying it.',
  ],
  common_mistakes: [
    'Buying the Floating lantern first, when it is the only exchange piece that no habitat needs.',
    'Moving the console clock to reach an old event window, which stops the event from appearing at all.',
    'Expecting the exchange shop to reopen after the deadline, which the source says it does not.',
  ],
  faqs: [
    {
      question: 'How do I get Feebas and Milotic in Pokemon Pokopia?',
      answer:
        'Build Exciting beach with a Sand bed and a Big swim ring for Feebas, and Marine leisure activities with a Swim ring, a Cooler and a Beach volleyball set for Milotic. The source says both Pokemon can still appear from those habitats after the August 28, 2026 deadline.',
    },
    {
      question: 'Where do Prism Scales come from?',
      answer:
        'From Dream Island beaches during the event. The guide puts a normal visit at roughly 40 to 50 scales and the underwater island reached with the Starmie Doll at roughly 100 per visit.',
    },
    {
      question: 'How many Prism Scales do I need for every event item?',
      answer:
        '60. The guide states that 60 Prism Scales exchanges for one of every item in the event set, and it also notes that Dream Island travel is limited to one destination per day.',
    },
    {
      question: 'Can I still get the summer furniture after the Feebas event ended?',
      answer:
        'The exchange shop closed with the event. The furniture stays useful because the two habitats still work with it, and the guide says building them does not reopen the exchange.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The dates, the Prism Scale prices and the two habitat recipes come from a community event guide read on December 16, 2026, and the event itself has ended.',
  verification_status: 'community-confirmed',
  verified_at: reviewedAt,
  published_at: reviewedAt,
  updated_at: reviewedAt,
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_rights_reviewed_at: reviewedAt,
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  index_status: 'indexable',
  confirmed_context: [
    'The community event guide gives the event period as "August 13, 2026, 5:00 AM to August 28, 2026, 4:59 AM" with the time basis given as "Your Nintendo Switch 2 system time".',
    'The same guide lists "Required version Ver. 2.0.0", "Prerequisite: Rebuild at least one Pokemon Center", "Nintendo Switch Online: Not required" and "Where it occurs: A town with a rebuilt Pokemon Center; not Bubbly Basin or a Cloud Island".',
    'It records that "A normal Dream Island visit yields roughly 40-50 scales" and that with the Starmie Doll "one visit can provide roughly 100 scales", and that "You need 60 Prism Scales to exchange for one of every event item".',
    'It gives the habitat recipes as "Sand bed x1, Big swim ring x1" for Feebas in Exciting beach and "Swim ring x1, Cooler x1, Beach volleyball set x1" for Milotic in Marine leisure activities, both "Any area, any time, any weather; common".',
    'It prices the exchange at Swim ring 5, Sand bed 10, Big swim ring 10, Cooler 10, Floating lantern 10 and Beach volleyball set 15.',
    'It states that building the furniture "does not reopen the collection quest or exchange shop" and that Feebas and Milotic "can still appear from these habitats after the collection period closes".',
  ],
  editorial_limits: [
    'The prices, the dates and the recipes come from one community event guide, not from Nintendo, and the event has already ended.',
    'The scale yield is given as a range because that is how the source states it, not as a guaranteed daily number.',
    'The source names the collection Beautiful Scale and the currency Prism Scales, so this page keeps both words rather than choosing one.',
    'This page does not claim that a first encounter with either Pokemon is possible after the deadline, only that they can still appear from the habitats.',
  ],
  source_notes: [
    'The community event guide was read on December 16, 2026 and is rewritten here in Pokopia Portal words.',
    'The exchange table and the two habitat recipes are read from the same page rather than reconstructed from the game.',
  ],
  sources: [feebasSource],
  seo_title: 'Feebas and Milotic Prism Scales',
  seo_description:
    'How to collect Prism Scales, what the exchange costs and the two habitat recipes for Feebas and Milotic from the August 2026 event.',
  game_version:
    'Pokemon Pokopia, August 13-28, 2026 Feebas event on required version 2.0.0; community event guide read December 16, 2026',
  related_pokedex: ['feebas', 'milotic', 'drifloon'],
  related_habitat_slugs: ['exciting-beach', 'marine-leisure-activities'],
}

const halloweenGuide = {
  id: 'guid316',
  title: 'How to Build Pumpkaboo and Gourgeist Habitats in Pokemon Pokopia',
  slug: 'how-to-build-pumpkaboo-and-gourgeist-halloween-habitats',
  category: 'guides',
  seo_keyword: 'pokemon pokopia pumpkaboo gourgeist halloween habitat',
  content: [
    'In Pokemon Pokopia, Pumpkaboo\'s Sweet Surprises closed on November 1, 2026, but the two Halloween habitats it handed out are still the easiest way to see the pair in your town. The community guide that covered the run is clear that the event was two builds rather than one: Pumpkaboo\'s Give me something good to eat and Gourgeist\'s Creepy pumpkins are separate arrangements, and meeting Pumpkaboo at the Pokemon Center does not complete Gourgeist\'s habitat.',
    'Pumpkaboo\'s habitat is small: a Table of any kind, a Ghost smoke projector and a Candy bucket. The two event pieces cost 5 candy, and the table is expected to be one you already own, which is why a town without a table has to add either a Huge table at 1 candy or another table from somewhere else.',
    'Gourgeist\'s habitat is the three-piece set: a Trevenant streetlight, a Pumpkin lantern and a Pumpkin lantern tower, 6 candy in total. The stacking matters. The Pumpkin lantern tower goes on top of the Pumpkin lantern, and the guide says that if the habitat is not recognised, that stacking requirement and keeping all three pieces together are the two things to check first.',
    'The candy budget is short enough to plan. One of each of the nine exchange items costs 20 candy, and the two habitats together need 11 candy plus a table you already own, or 12 candy if you also buy the Huge table. The individual prices are 3 for an Eerie statue, 3 for a Cofagrigus locker, 2 for a Candy bucket, 2 for a Trevenant streetlight, 2 for a Pumpkin lantern, 2 for a Pumpkin lantern tower, 3 for a Ghost smoke projector, 1 for a Huge table and 2 for Fun balloons.',
    'If you ever see this event run again, the scare loop is the part worth rehearsing. Talk to Pumpkaboo before you start collecting, pick a piece of furniture or a toy that the target Pokemon likes, use Camouflage and position yourself where that Pokemon can see you, wait for the speech bubble that reacts to the object you have become, and only then change back to startle it and take the candy. A failed scare usually means a different object, a different position or a Pokemon that is busy talking to someone else, and the guide advises waiting after a successful scare instead of retrying the same Pokemon immediately.',
    'For the record, the guide lists which object each Pokemon reacts to: a log table for Bulbasaur, a simple cushion for Eevee, a water basin for Squirtle, a gravestone for Gastly, a pencil holder for Scyther and a tablet for Meowth. That is a starting point rather than a guarantee, because a busy Pokemon, your position or a recent scare can still stop the reaction.',
  ].join('\n\n'),
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt: 'Pokemon Pokopia Halloween habitat guide illustration: a candy bucket and ghost smoke projector beside a stacked pumpkin lantern',
  answer:
    'Build the Pumpkaboo habitat with a table, a ghost smoke projector and a candy bucket, and the Gourgeist habitat with a streetlight and two stacked lanterns.',
  steps: [
    'Build the Pumpkaboo habitat first: a Table of any kind, a Ghost smoke projector and a Candy bucket, grouped together so the habitat hint appears.',
    'Stack the Pumpkin lantern tower on top of the Pumpkin lantern for the Gourgeist habitat, and keep the Trevenant streetlight with the same group.',
    'Check the habitat hint in game after each build. If it does not register, check the stacking and that all three pieces are together.',
    'Count the candy before you spend it. The two habitats need 11 candy with a table you already own, or 12 if you also buy the Huge table.',
    'Remember which object each Pokemon reacts to when the event runs again: a log table for Bulbasaur, a simple cushion for Eevee, a water basin for Squirtle and a gravestone for Gastly.',
    'If a scare does not produce a reaction bubble, change the object or your position rather than revealing yourself, and let time pass after a successful scare.',
  ],
  recommended_setup: [
    'A table you already own, because the Pumpkaboo habitat takes a Table of any kind and the Huge table costs extra candy.',
    'Camouflage learned from Zorua in Bleak Beach, which the event requires before any scare is possible.',
    'A quiet corner of the town to work in, because a Pokemon already talking to another Pokemon may ignore you entirely.',
  ],
  common_mistakes: [
    'Placing the Pumpkin lantern tower beside the Pumpkin lantern instead of on top of it, which stops the Gourgeist habitat from registering.',
    'Treating the two habitats as one, and assuming that meeting Pumpkaboo finishes Gourgeist as well.',
    'Retrying the same Pokemon immediately after a successful scare instead of rotating to another resident.',
  ],
  faqs: [
    {
      question: 'What does the Gourgeist Creepy pumpkins habitat need?',
      answer:
        'A Trevenant streetlight, a Pumpkin lantern and a Pumpkin lantern tower, which cost 6 candy together. The tower has to be placed on top of the Pumpkin lantern, and all three pieces need to be grouped together for the habitat to register.',
    },
    {
      question: 'What does the Pumpkaboo habitat need?',
      answer:
        'A Table of any kind, a Ghost smoke projector and a Candy bucket. The two event pieces cost 5 candy, and the table is expected to be one you already own.',
    },
    {
      question: 'How much candy do I need for both Halloween habitats?',
      answer:
        '11 candy if you already own a table, or 12 candy if you also buy the Huge table. One of each of the nine exchange items costs 20 candy in total.',
    },
    {
      question: 'Can I still get Pumpkaboo and Gourgeist after the event ended?',
      answer:
        'The Pokemon you befriended stay in your town. The exchange shop closed with the event, so the route to a first meeting now is the habitat itself, and the guide says meeting Pumpkaboo does not complete Gourgeist\'s separate habitat.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The dates, the candy prices and the two habitat recipes come from a community event guide read on December 16, 2026, and the event itself has ended.',
  verification_status: 'community-confirmed',
  verified_at: reviewedAt,
  published_at: reviewedAt,
  updated_at: reviewedAt,
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_rights_reviewed_at: reviewedAt,
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  index_status: 'indexable',
  confirmed_context: [
    'The community event guide states the event "runs from October 17 at 05:00 to November 1, 2026 at 04:59, in local time" and requires version 2.0.1, a rebuilt Pokemon Center and Camouflage from Zorua in Bleak Beach.',
    'The same guide states that "The event itself does not run on Cloud Islands or in Bubbly Basin" and that multiplayer uses Palette Town and normal play rather than Spectator Mode.',
    'It gives the Pumpkaboo habitat as "Table (any) x1 + Ghost smoke projector x1 + Candy bucket x1" and the Gourgeist habitat as "Trevenant streetlight x1 + Pumpkin lantern x1 + Pumpkin lantern tower x1", with the tower placed on top of the lantern.',
    'It prices the exchange at Eerie statue 3, Cofagrigus locker 3, Candy bucket 2, Trevenant streetlight 2, Pumpkin lantern 2, Pumpkin lantern tower 2, Ghost smoke projector 3, Huge table 1 and Fun balloons 2.',
    'It states that "One of each of the nine furniture items costs 20 candy" and that "The two habitats together need 11 candy plus a table you already own, or 12 candy if you also buy Huge table".',
    'It states that "Pokemon you have befriended remain after the event" and that "Having met Pumpkaboo does not automatically complete Gourgeist\'s separate habitat".',
  ],
  editorial_limits: [
    'The prices, the recipes and the scare steps come from one community event guide, not from Nintendo, and the event has already ended.',
    'The guide gives the liked object for each Pokemon as a starting point, so this page does not promise a reaction bubble.',
    'No candy drop rate is given, because the source does not give one.',
    'The decoration layout on the same page is the author\'s own proposal and is not repeated here as a requirement.',
  ],
  source_notes: [
    'The community event guide was read on December 16, 2026 and is rewritten here in Pokopia Portal words.',
    'The exchange table, the two recipes and the scare loop are read from the same page rather than reconstructed from the game.',
  ],
  sources: [halloweenSource],
  seo_title: 'Pumpkaboo and Gourgeist Habitats',
  seo_description:
    'The two Halloween habitat recipes for Pumpkaboo and Gourgeist, the pumpkin candy prices and how the scare loop actually works.',
  game_version:
    'Pokemon Pokopia, October 17 - November 1, 2026 Sweet Surprises event on required version 2.0.1; community event guide read December 16, 2026',
  related_pokedex: ['pumpkaboo', 'gourgeist', 'zorua', 'bulbasaur', 'eevee', 'squirtle', 'gastly', 'scyther', 'meowth'],
  related_habitat_slugs: ['give-me-something-good-to-eat', 'creepy-pumpkins'],
}

const jumpRopeGuide = {
  id: 'guid317',
  title: 'How to Win the Bulbasaur Jump Rope Contest in Pokemon Pokopia',
  slug: 'how-to-win-bulbasaur-jump-rope-contest',
  category: 'guides',
  seo_keyword: 'pokemon pokopia bulbasaur jump rope contest rewards',
  content: [
    'In Pokemon Pokopia, Bulbasaur\'s jump rope contest ran from September 20 to September 28, 2026, and the reward table below is a record of what a run was worth rather than a target. The community guide that covered it is careful about the sourcing: the September thresholds follow the GameWith event guide updated on September 26, Bulbapedia independently lists the same first major rewards through 101 jumps, and The Pokemon Company confirms score-based prizes without publishing every threshold.',
    'The two headline rewards set the shape of the contest. A Star Piece arrives at 11 consecutive jumps, and the Jump Rope Trophy needs 51. Between them sit the consumables and the small hardware: 2 jumps for a Leppa Berry x3, 6 for Honey x3, 21 for Large Lost Relic x3, 31 for Rainbow Feather x3 and 41 for Silver Feather x3. The upper half is metal: 76 jumps for PokeMetal x30, then Rare PokeMetal x10 at 101, and again at 111, 121, 131 and 141, which the GameWith table totals at 50 across the five awards.',
    'Joining the contest had a fixed order. Update to version 2.0.1, launch with an internet connection, keep the Switch 2 clock on the real local date and time, and complete Yawn up a Storm! in Withered Wastelands. If you finish that request while the event is live, travel to another town or restart the game so the contest triggers. Then talk to Bulbasaur outside a Pokemon Center and set your best consecutive jump count. Bubbly Basin does not host it.',
    'Multiplayer decides who gets paid, and the two settings pay different people. In another player\'s town, host and guests can both jump, but only the host receives the prize for that town\'s best score. On a Cloud Island the prize goes only to the player who set the best score, and joining on an island requires you to already be friends with its Bulbasaur. That makes the Cloud Island version the cleanest way to be the one who is paid.',
    'One warning is worth keeping: changing the console clock back to an old event date does not start the rerun. The guide is explicit that the clock has to be on the real local date and time, so a rerun only ever happens when Nintendo runs the event again.',
  ].join('\n\n'),
  related_pokemon: '',
  related_items: '',
  related_habitats: '',
  image_url: '',
  image_alt: 'Pokemon Pokopia jump rope contest guide illustration: Bulbasaur beside a jump rope counter and a trophy',
  answer:
    'The Bulbasaur jump rope contest awards a Leppa Berry at 2 jumps, a Star Piece at 11 and the Jump Rope Trophy at 51 consecutive jumps.',
  steps: [
    'Update the game to version 2.0.1 and launch it with the console connected to the internet.',
    'Keep the Switch 2 date and time on the real local date and time, because setting the clock back to an old event date will not start the contest.',
    'Complete Yawn up a Storm! in Withered Wastelands. If you finish it while the contest is running, travel to another town or restart the game so the event triggers.',
    'Talk to Bulbasaur outside a Pokemon Center and set your best consecutive jump count. The contest does not run in Bubbly Basin.',
    'Know who gets paid in multiplayer: the host takes the town prize, while on a Cloud Island only the player with the best score is rewarded.',
    'Aim for the two milestones that matter, the Star Piece at 11 jumps and the Jump Rope Trophy at 51.',
  ],
  recommended_setup: [
    'A completed Yawn up a Storm! request in Withered Wastelands, because the contest only triggers after it.',
    'A real-time console clock, since a wrong date does not shift the event window.',
    'Friends on the same Cloud Island if you want the prize, because on an island only the best score is paid.',
  ],
  common_mistakes: [
    'Setting the console clock back to the original event date, which the guide says will not start the rerun.',
    'Finishing Yawn up a Storm! during the event and waiting in place, when a town change or a restart is what triggers the contest.',
    'Assuming the guest who jumps best in another town gets the prize, because only the host is paid there.',
  ],
  faqs: [
    {
      question: 'How many jumps do I need for the Jump Rope Trophy?',
      answer:
        '51 consecutive jumps, according to the reward table the community guide reproduces from the GameWith event guide updated on September 26.',
    },
    {
      question: 'Is the Bulbasaur jump rope reward table official?',
      answer:
        'Partly. The Pokemon Company confirms score-based prizes, but it does not publish every threshold, and the table itself follows the GameWith event guide. Bulbapedia independently lists the same first major rewards through 101 jumps.',
    },
    {
      question: 'Can I join the jump rope contest on a Cloud Island?',
      answer:
        'Yes, if you are already friends with the Cloud Island\'s Bulbasaur, and on a Cloud Island only the player who sets the best score receives the prize.',
    },
    {
      question: 'Does the contest run in Bubbly Basin?',
      answer:
        'No. The community guide states that the event does not take place in Bubbly Basin, and that the clock has to be on the real local date and time for the contest to appear.',
    },
  ],
  data_status: 'Community source guide',
  data_status_note:
    'Nintendo publishes no event calendar for Pokemon Pokopia, so this guide is labelled community-confirmed. The dates, the entry steps and the reward table come from a community event guide read on December 16, 2026, and that guide names the GameWith table as the origin of the thresholds.',
  verification_status: 'community-confirmed',
  verified_at: reviewedAt,
  published_at: reviewedAt,
  updated_at: reviewedAt,
  image_rights_status: 'site_original',
  image_source: 'Pokopia Portal original editorial illustration',
  image_source_url: '',
  image_rights_reviewed_at: reviewedAt,
  image_usage_basis: 'site-owned original work',
  image_original_media: '',
  image_license_note: 'Original editorial illustration created for Pokopia Portal',
  index_status: 'indexable',
  confirmed_context: [
    'The community event guide states the event "runs September 20 at 5:00 a.m. through September 28 at 4:59 a.m. local time" and that "The April table has been replaced with September thresholds".',
    'The same guide awards "a Star Piece at 11 jumps and a Jump Rope Trophy at 51 jumps".',
    'It requires "Ver. 2.0.1", an internet connection at launch and the real local date and time, and warns that "Changing the clock to an old event date will not start this rerun".',
    'It requires completing "Yawn up a Storm! in Withered Wastelands", says the event "does not take place in Bubbly Basin", and that finishing the request during the event means travelling to another town or restarting the game.',
    'On multiplayer it states that "both host and guests can jump, but only the host receives the prize for that town\'s best score", while on a Cloud Island "the prize goes only to the player who set the best score" and joining requires being friends with its Bulbasaur.',
    'The same guide attributes the reward table to the GameWith event guide updated September 26, notes that Bulbapedia lists the same first major rewards through 101 jumps, and that The Pokemon Company confirms score-based prizes without publishing every threshold.',
  ],
  editorial_limits: [
    'The reward thresholds come from a community event guide that names GameWith as its source, and the event has already ended.',
    'The Pokemon Company confirms score-based prizes but not each threshold, so no row on this page is presented as an official Nintendo list.',
    'The Rare PokeMetal steps beyond 101 jumps are the part of the table with only one named source, and this page says so.',
    'This page does not claim that the Jump Rope Trophy can still be won after the contest closed.',
  ],
  source_notes: [
    'The community event guide was read on December 16, 2026 and is rewritten here in Pokopia Portal words.',
    'The reward table is reproduced as the guide reproduces it, and the guide\'s own attribution to GameWith and Bulbapedia is kept rather than dropped.',
  ],
  sources: [jumpRopeSource],
  seo_title: 'Bulbasaur Jump Rope Rewards',
  seo_description:
    'The Bulbasaur jump rope reward table by jump count, the Star Piece and Jump Rope Trophy thresholds, and who wins the prize in multiplayer.',
  game_version:
    'Pokemon Pokopia, September 20-28, 2026 jump rope contest on required version 2.0.1; community event guide read December 16, 2026',
  related_pokedex: ['bulbasaur'],
  related_habitat_slugs: [],
}

// ------------------------------------------------------------------- validation

function assertRange(label, value, min, max) {
  const length = String(value || '').length
  if (length < min || length > max) {
    throw new Error(`${label} is ${length} characters; expected ${min}-${max}`)
  }
}

// The meta gate truncates a title at 40 characters before comparing it, so a
// duplicate can only be caught on the truncated form.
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

const newsRecords = [feebasNews, zoruaNews, halloweenNews, jumpRopeNews]
const guideRecords = [feebasGuide, halloweenGuide, jumpRopeGuide]

for (const record of newsRecords) {
  assertRange(`${record.slug} excerpt`, record.excerpt, 50, 160)
  assertRange(`${record.slug} seo_description`, record.seo_description, 55, 160)
  assertRange(`${record.slug} seo_title`, record.seo_title, 12, 40)
  if (!record.content.includes('\n\n')) throw new Error(`${record.slug} content needs paragraphs`)
  if (!record.confirmed_facts.length) throw new Error(`${record.slug} needs confirmed_facts`)
  if (!record.reader_takeaways.length) throw new Error(`${record.slug} needs reader_takeaways`)
  if (!record.claim_limits.length) throw new Error(`${record.slug} needs claim_limits`)
  if (!record.recheck_triggers.length) throw new Error(`${record.slug} needs recheck_triggers`)
  if (record.data_status_note.length < 60) throw new Error(`${record.slug} needs a longer data_status_note`)
}

for (const record of guideRecords) {
  assertRange(`${record.slug} answer`, record.answer, 50, 160)
  assertRange(`${record.slug} seo_description`, record.seo_description, 55, 160)
  assertRange(`${record.slug} seo_title`, record.seo_title, 12, 40)
  if (record.steps.length < 4) throw new Error(`${record.slug} needs at least four steps`)
  if (record.faqs.length < 4) throw new Error(`${record.slug} needs at least four faqs`)
  if (!record.confirmed_context.length) throw new Error(`${record.slug} needs confirmed_context`)
  if (!record.editorial_limits.length) throw new Error(`${record.slug} needs editorial_limits`)
  if (record.data_status_note.length < 60) throw new Error(`${record.slug} needs a longer data_status_note`)
}

const existingNews = readJson(path.join(dataDir, 'news.json'))
const existingGuides = readJson(path.join(dataDir, 'guides.json'))
const pokedex = readJson(path.join(dataDir, 'pokedex-verified.json'))
const habitatDetails = readJson(path.join(dataDir, 'habitat-details.json'))

const pokedexSlugs = new Set(pokedex.pokemon.map((entry) => entry.slug))
const habitatSlugs = new Set(Object.keys(habitatDetails.records || {}))
const guideSlugs = new Set(existingGuides.map((guide) => guide.slug))
for (const record of guideRecords) guideSlugs.add(record.slug)

for (const record of [...newsRecords, ...guideRecords]) {
  for (const slug of (record.related_guides || '').split(',').filter(Boolean)) {
    if (!guideSlugs.has(slug)) throw new Error(`${record.slug} links a missing guide: ${slug}`)
  }
}
for (const record of guideRecords) {
  for (const slug of record.related_pokedex || []) {
    if (!pokedexSlugs.has(slug)) throw new Error(`${record.slug} links a missing Pokemon: ${slug}`)
  }
  for (const slug of record.related_habitat_slugs || []) {
    if (!habitatSlugs.has(slug)) throw new Error(`${record.slug} links a missing habitat: ${slug}`)
  }
}

const titleOwner = new Map()
for (const guide of existingGuides) titleOwner.set(cleanTitle(guide.title).toLowerCase(), `guide:${guide.slug}`)
for (const item of existingNews) titleOwner.set(cleanTitle(item.title).toLowerCase(), `news:${item.slug}`)
for (const record of [...newsRecords, ...guideRecords]) {
  const key = cleanTitle(record.title).toLowerCase()
  const owner = titleOwner.get(key)
  if (owner && owner !== `news:${record.slug}` && owner !== `guide:${record.slug}`) {
    throw new Error(`duplicate title after truncation: "${cleanTitle(record.title)}" is already used by ${owner}`)
  }
  titleOwner.set(key, `news:${record.slug}`)
}

// -------------------------------------------------------------------- publishing

const newsPath = path.join(dataDir, 'news.json')
const news = readJson(newsPath)
// The hub leads with the four newest published pages. The archive pages sit
// under them, ordered by the event each one covers.
const hubOrder = [halloweenNews, jumpRopeNews, feebasNews, zoruaNews]
const backfilledSlugs = new Set(hubOrder.map((record) => record.slug))
for (const record of hubOrder) {
  const index = news.findIndex((item) => item.slug === record.slug)
  if (index === -1) continue
  news[index] = record
}
const remainingNews = news.filter((item) => !backfilledSlugs.has(item.slug))
remainingNews.splice(4, 0, ...hubOrder)
writeJson(newsPath, remainingNews)

const guidesPath = path.join(dataDir, 'guides.json')
const guides = readJson(guidesPath)
const addedGuides = []
for (const record of guideRecords) {
  const index = guides.findIndex((guide) => guide.slug === record.slug)
  if (index === -1) {
    guides.push(record)
    addedGuides.push(record.slug)
    continue
  }
  guides[index] = record
}
writeJson(guidesPath, guides)

// The archived events now point at the pages that cover them. The Bulbasaur
// event also loses a guide link that pointed at the March Hoppip event.
const eventsPath = path.join(dataDir, 'events.json')
const events = readJson(eventsPath)
const eventLinks = {
  'feebas-beautiful-scale-collection': {
    news_slug: 'pokemon-pokopia-feebas-milotic-event-prism-scales',
    guide_slugs: ['how-to-get-feebas-and-milotic-prism-scales'],
  },
  'zorua-hide-and-sneak-event': {
    news_slug: 'pokemon-pokopia-zorua-hide-and-sneak-contest-archive',
    guide_slugs: ['zorua-hide-and-sneak-contest-guide'],
  },
  'pumpkaboo-halloween-event': {
    news_slug: 'pokemon-pokopia-pumpkaboo-halloween-event-candy-and-habitats',
    guide_slugs: ['how-to-build-pumpkaboo-and-gourgeist-halloween-habitats'],
  },
  'bulbasaur-jump-rope': {
    news_slug: 'pokemon-pokopia-bulbasaur-jump-rope-contest-rewards',
    guide_slugs: ['how-to-win-bulbasaur-jump-rope-contest'],
  },
}
for (const event of events) {
  const link = eventLinks[event.slug]
  if (!link) continue
  event.news_slug = link.news_slug
  event.guide_slugs = link.guide_slugs
  event.reviewed_at = reviewedAt
}

const hoppipEvent = {
  id: 'event-more-spores-for-hoppip',
  slug: 'more-spores-for-hoppip',
  title: 'More Spores for Hoppip',
  status: 'archived',
  start_date: '2026-03-09',
  end_date: '2026-03-24',
  start_time: '13:00',
  end_time: '12:59',
  summary: 'The first limited-time event, with cotton spores on Dream Islands and three habitats to build.',
  key_facts: [
    'Ran from March 9 to March 24, 2026.',
    'Needed a rebuilt Pokemon Center and roughly 30 minutes of play before the event content opened.',
    'The event did not run on Cloud Islands.',
  ],
  source_label: 'Pokopia Guide: More Spores for Hoppip',
  source_url: 'https://pokopiaguide.com/events/more-spores-for-hoppip',
  source_type: 'Community guide',
  verified_status: 'Community-confirmed event guide',
  news_slug: 'pokemon-pokopia-more-spores-for-hoppip-archived',
  guide_slugs: ['how-to-get-hoppip-skiploom-and-jumpluff'],
  reviewed_at: reviewedAt,
  data_status_note:
    'Archived after the March 24, 2026 end date. The source gives the start and end times in Pacific time, and the three Pokemon can still spawn from recreated habitats.',
}
if (!events.some((event) => event.slug === hoppipEvent.slug)) {
  events.push(hoppipEvent)
}
writeJson(eventsPath, events)

// The tracker is a hand-written page, so its review day is declared here.
const reviewDatesPath = path.join(dataDir, 'page-review-dates.json')
const reviewDates = readJson(reviewDatesPath)
reviewDates['/news/weekly-event-tracker/'] = reviewedAt
writeJson(reviewDatesPath, reviewDates)

console.log(`News published: ${hubOrder.map((record) => record.slug).join(', ')}`)
console.log(`Guides added: ${addedGuides.length ? addedGuides.join(', ') : 'none (already published)'}`)
console.log('Events linked: Feebas, Zorua, Halloween and Bulbasaur now point at their own pages.')
console.log('Events added: More Spores for Hoppip, the tenth community event.')
console.log(`Tracker review day: ${reviewedAt}`)
