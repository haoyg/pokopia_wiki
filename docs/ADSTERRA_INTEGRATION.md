# Adsterra Integration

Pokopia Portal serves display advertising through Adsterra on content pages. This document
covers how the integration is wired, how to change a unit, and what the compliance gates
enforce.

## Current state

Advertising is **live**. `config/adsterra.json` has `enabled: true` and four units, all
served from the Adsterra host `bauval.org`:

| Unit key | Format | Size | Placement |
| --- | --- | --- | --- |
| `native-banner` | Native banner | responsive | guide and Pokémon pages, inside the article |
| `banner-desktop` | Banner | 728×90 | desktop variant of the leaderboard placement |
| `banner-mobile` | Banner | 320×50 | mobile variant of the leaderboard placement |
| `banner-rectangle` | Banner | 300×250 | habitat and recipe pages |

The build gates treat `bauval.org` as an approved host because it is derived from the live
snippets, so the configuration file stays the single source of truth.

## Changing a unit

1. In the Adsterra dashboard open **Websites → pokopia.cloud → All codes → Get code**.
2. Paste the whole code block Adsterra shows into `config/adsterra.json` →
   `units.<key>.snippet`.
3. Run `npm run build`. The build fails if anything about the placement is wrong.

There is no second place to update. Two snippet shapes are supported and both are pasted
verbatim: the classic banner shape (an inline `atOptions` script followed by a loader
script) and the native banner shape (a loader script followed by a container element).

## Where ads appear

| Placement | Route | Unit |
| --- | --- | --- |
| Guide detail pages | `/guides/<slug>` (dynamic) | native banner + banner |
| Static guide pages | `/guides/<slug>` (static ones) | banner |
| News articles | `/news/<slug>` | banner |
| Official source roundups | `/official/<slug>` | banner |
| Pokédex entries | `/pokedex/<slug>` | banner |
| Pokémon pages | `/wiki/pokemon/<id>` | native banner + banner |
| Habitat pages | `/wiki/habitat/<id>` | rectangle |
| Recipe pages | `/wiki/recipe/<id>` | rectangle |
| Feature articles | `/features/<slug>` | banner |

Advertising never appears on the home page, the planning tools, search, the tag and
listing hubs, or the policy, contact, and about pages. The route lists live in
`config/adsterra.json` as `permitted_route_prefixes` and `excluded_routes`.

A placement may name one unit or a group of units. `groups.banner` holds the desktop and
the mobile banner, and only one of the two is visible at a time, switched by a media
query in `src/app/globals.css`.

## Formats

Only **native banner**, **standard banner**, and **rectangle** are permitted.
`permitted_formats` in `config/adsterra.json` and
`scripts/check-adsterra-integration.js` both reject popunder, push, social bar, and
interstitial units.

The reason is Google policy, not a style preference. The site has an AdSense account
(`pub-3274781156049995`) whose review is still in progress, and Google does not approve
sites that run intrusive third-party ad code such as popunders or push notifications.
Display units placed inside the content flow do not interfere with that review. If the
AdSense application is abandoned, the format restriction can be revisited.

## How a unit is rendered

`src/components/ads/AdsterraSlot.tsx` renders a unit:

- Script tags are stripped out of the pasted snippet and re-rendered as real script
  elements. Scripts inserted through `innerHTML` never execute, so the split is required.
- The rest of the snippet markup is rendered in place, so the ad container already exists
  in the exported HTML when the Adsterra script runs.
- The scripts sit inside the sized container of the slot, because the classic loader
  inserts its iframe right after its own script tag.
- `src/app/globals.css` reserves space for every unit type so a late-loading ad does not
  shift the article layout.

To place a unit on another page, add `<AdsterraSlot format="banner" />` to that page and
make sure its route is covered by `permitted_route_prefixes`.

### The shared configuration global

The classic banner loader reads a global `atOptions` object that the inline script right
before it assigns. The global is shared by every unit on the page, so the loaders are
rendered as **blocking** scripts in snippet order: an inline configuration is immediately
followed by its own loader, which therefore always reads its own configuration and never
the one of a later unit.

A script that clears the global runs right after each classic loader. Once the document
has been parsed the global is therefore empty, so the native banner loader, which has no
configuration of its own and is deferred, cannot pick up the configuration of a classic
unit on the same page and render the wrong format.

`scripts/check-adsterra-integration.js` enforces both rules: a loader that has a
configuration of its own must not be deferred, and a loader without one must wait for the
document to be parsed.

## Consent

`config/consent-management.json` records the Google-certified consent management platform
that covers Google tags. It does **not** cover Adsterra tags, because they are not Google
products. Visitors in the European Economic Area, the United Kingdom, and Switzerland may
therefore be served Adsterra advertising without a consent signal.

This gap is deliberate for now and is documented in `non_google_ad_networks` in
`config/consent-management.json` and in the privacy policy. It should be closed with a
certified consent management platform that covers non-Google tags before European traffic
is scaled up.

## Compliance gates

The build runs these checks, and they all fail the build rather than warning:

| Check | What it enforces |
| --- | --- |
| `scripts/check-adsterra-integration.js` | Ads only on approved routes, only approved hosts, every enabled unit actually renders, no asynchronous ad loader, AdSense stays disabled, privacy policy names the provider |
| `scripts/check-publisher-content-policy.js` | No external script or frame outside the approved ad hosts |
| `scripts/check-publisher-restrictions.js` | No video, no audio, no unapproved frames, ad layout review status is current |
| `scripts/check-navigation-trust.js` | No frames outside the approved ad hosts, no advertising on ad-free routes |

`scripts/lib/ad-network.js` holds the shared logic. The approved hosts are derived from
the live unit snippets, so the configuration file is the single source of truth.

## Turning it off

Set `enabled` to `false` in `config/adsterra.json`, or set every unit's `enabled` to
`false`. The ad slots then render nothing and the build produces ad-free pages. No code
changes are needed.
