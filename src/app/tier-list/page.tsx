import { Metadata } from 'next'
import Link from 'next/link'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { DataStatus } from '@/components/content/DataStatus'
import { OfficialContext } from '@/components/content/OfficialContext'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'
import { pokedexRecords, pokedexEntryHref } from '@/lib/pokedexPublishing'
import { pokedexTagsReviewedAt } from '@/lib/pokedexTags'


const pokedex = pokedexRecords

const allTypes = [...new Set(pokedex.flatMap((entry) => entry.types))].sort()
const allSpecialties = [...new Set(pokedex.flatMap((entry) => entry.specialties))].sort()

function pokedexHref(slug: string) {
  return pokedexEntryHref(slug)
}

const byType = allTypes.map((type) => ({
  label: type,
  entries: pokedex.filter((entry) => entry.types.includes(type)),
}))

const bySpecialty = allSpecialties.map((specialty) => ({
  label: specialty,
  entries: pokedex.filter((entry) => entry.specialties.includes(specialty)),
}))

export const metadata: Metadata = {
  title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
  description:
    'Pokopia has no official competitive tier list. This index groups every source-checked Pokémon by type and specialty, with links to the verified Pokédex instead of invented rankings.',
  keywords: [
    'pokopia tier list',
    'pokopia best pokemon',
    'pokopia strongest pokemon',
    'pokopia priority index',
    'pokopia pokemon ranking',
    'pokopia pokemon types',
    'pokopia pokemon specialties',
    'pokopia meta pokemon',
  ],
  openGraph: {
    title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    description: 'Every source-checked Pokémon grouped by type and specialty, without inventing a strength ranking.',
    images: ['/og-tier-list.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Pokemon Tier List: Types and Specialties From the Verified Pokédex',
    description: 'Every source-checked Pokémon grouped by type and specialty, without inventing a strength ranking.',
    images: ['/og-tier-list.svg'],
  },
  alternates: {
    canonical: canonicalUrl('/tier-list'),
  },
}

export default function TierListPage() {
  return (
    <main className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Pokemon Priority Index', url: '/tier-list/' },
        ]}
      />
      <ItemListJsonLd
        name="Pokopia Pokemon Priority Index"
        description="Every source-checked Pokopia Pokémon grouped by type and specialty, linked to the verified Pokédex."
        url="/tier-list/"
        items={pokedex.slice(0, 100).map((entry) => ({
          name: entry.name,
          url: pokedexHref(entry.slug),
        }))}
      />
      <section className="page-hero">
        <h1>Pokopia Pokemon Tier List: What the Sources Actually Support</h1>
        <p>
          Pokopia has no official competitive tier list, and this page does not invent one. What the published
          sources do support is a Pokédex index: which Pokémon exist, what type each one is, what specialty it
          has, and where it lives. That index is below.
        </p>
      </section>

      <DataStatus
        status="Verified Pokédex index"
        note="Every entry on this page comes from the source-checked Pokédex, where each name, type, specialty, and habitat was cross-checked against cited references. There is no strength ranking here, because no official or verified source publishes one."
        updatedAt={new Date(`${pokedexTagsReviewedAt}T00:00:00`).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
        showPolicyLink
      />

      <OfficialContext
        title="Check Confirmed Systems First"
        description="Official sources explain the confirmed gameplay loop, moves, food, multiplayer, and beginner systems. This index is a planning aid built on verified Pokédex records."
        links={[
          { href: '/official/gameplay-overview/', label: 'Gameplay overview' },
          { href: '/official/official-beginner-tips/', label: 'Beginner tips' },
          { href: '/features/meta-analysis/', label: 'Systems analysis' },
        ]}
      />

      <section className="index-guide-panel">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">Reading Guide</span>
            <h2>How to Use This Index</h2>
          </div>
          <Link href="/pokedex/">Open the verified Pokédex</Link>
        </div>
        <div className="index-guide-grid">
          <div className="index-guide-card">
            <strong>What this page is</strong>
            <p>
              A complete index of the {pokedex.length} Pokémon in the source-checked Pokédex, grouped by type and by
              specialty so you can narrow the list to the Pokémon you actually need.
            </p>
          </div>
          <div className="index-guide-card">
            <strong>What this page is not</strong>
            <p>
              It is not a strength ranking, a win rate table, a competitive recommendation, or a rarity tier list.
              No official source publishes those numbers, so the page does not print them.
            </p>
          </div>
          <div className="index-guide-card">
            <strong>How the groups are built</strong>
            <p>
              Types and specialties come from the Pokédex records themselves, where each field was cross-checked
              against multiple community references before publication.
            </p>
          </div>
        </div>
      </section>

      <section className="tier-section">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">By Type</span>
            <h2>Every Pokémon by Type</h2>
          </div>
        </div>
        <div className="tier-role-grid">
          {byType.map((group) => (
            <div key={group.label}>
              <h3>
                {group.label} ({group.entries.length})
              </h3>
              <div>
                {group.entries.map((entry) => (
                  <Link key={entry.slug} href={normalizeHref(pokedexHref(entry.slug))}>
                    <img
                      src={`/images/pokedex/${entry.slug}.webp`}
                      alt={entry.name}
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{entry.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="tier-section">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">By Specialty</span>
            <h2>Every Pokémon by Specialty</h2>
          </div>
        </div>
        <div className="tier-role-grid">
          {bySpecialty.map((group) => (
            <div key={group.label}>
              <h3>
                {group.label} ({group.entries.length})
              </h3>
              <div>
                {group.entries.map((entry) => (
                  <Link key={entry.slug} href={normalizeHref(pokedexHref(entry.slug))}>
                    <img
                      src={`/images/pokedex/${entry.slug}.webp`}
                      alt={entry.name}
                      width={24}
                      height={24}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>{entry.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="tier-note-panel">
        <h2>How to Read This Page</h2>
        <ul>
          <li>
            <strong>Type</strong> is a published Pokémon attribute, recorded in the Pokédex after cross-checking
            several references.
          </li>
          <li>
            <strong>Specialty</strong> is the official Pokopia specialty recorded for each Pokémon, not an
            editorial role assignment.
          </li>
          <li>
            <strong>Links</strong> open the matching Pokédex entry, where the habitat requirements and source notes
            are listed.
          </li>
          <li>
            <strong>Ranking</strong> is deliberately absent. It will only appear here if an official source or
            documented playtesting supports it.
          </li>
        </ul>
      </aside>
    </main>
  )
}
