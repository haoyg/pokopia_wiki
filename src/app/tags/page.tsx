import type { Metadata } from 'next'
import Link from 'next/link'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'
import { DataStatus } from '@/components/content/DataStatus'
import { publishedTagGroups, unpublishedTagGroups, pokedexTagsReviewedAt } from '@/lib/pokedexTags'


const typeGroups = publishedTagGroups.filter((group) => group.category === 'Type')
const specialtyGroups = publishedTagGroups.filter((group) => group.category === 'Specialty')
const smallSpecialtyGroups = unpublishedTagGroups.filter((group) => group.category === 'Specialty')

export const metadata: Metadata = {
  title: 'Pokopia Pokemon Types and Specialties: Browse the Verified Pokédex',
  description:
    'Browse Pokopia Pokemon by type and by specialty, using the source-checked Pokédex. Every list links to verified entries instead of invented rarity tiers or editorial roles.',
  keywords: [
    'pokopia pokemon types',
    'pokopia pokemon specialties',
    'pokopia type list',
    'pokopia specialty list',
    'pokopia fire pokemon',
    'pokopia trade pokemon',
    'pokopia pokedex filters',
  ],
  openGraph: {
    title: 'Pokopia Pokemon Types and Specialties: Browse the Verified Pokédex',
    description: 'Browse Pokopia Pokemon by type and by specialty, using the source-checked Pokédex.',
    images: ['/og-image.svg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Pokemon Types and Specialties: Browse the Verified Pokédex',
    description: 'Browse Pokopia Pokemon by type and by specialty, using the source-checked Pokédex.',
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: canonicalUrl('/tags'),
  },
}

function groupHref(key: string) {
  return `/tags/${key}/`
}

export default function TagsPage() {
  return (
    <main className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tags', url: '/tags/' },
        ]}
      />
      <ItemListJsonLd
        name="Pokopia Pokemon Types and Specialties"
        description="Type and specialty groupings from the source-checked Pokopia Pokédex."
        url="/tags/"
        items={publishedTagGroups.map((group) => ({
          name: `${group.label} ${group.category}`,
          url: groupHref(group.key),
        }))}
      />

      <section className="page-hero">
        <h1>Browse Pokemon by Type and Specialty</h1>
        <p>
          Every group below is built from the source-checked Pokédex, where each Pokemon name, type, specialty, and
          habitat was cross-checked before publication. Pick a group to see the full list, then open the Pokemon in
          the Pokédex.
        </p>
      </section>

      <DataStatus
        status="Verified Pokédex index"
        note="Counts come from the source-checked Pokédex, where every record was cross-checked against cited references before publication. Groups with fewer than four Pokemon stay inside the Pokédex instead of getting their own page."
        updatedAt={new Date(`${pokedexTagsReviewedAt}T00:00:00`).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
        showPolicyLink
      />

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Types ({typeGroups.length})</h2>
        <p style={{ marginTop: 0 }}>
          Type is a published Pokemon attribute. These are the counts in the verified Pokédex.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
            gap: '0.75rem',
          }}
        >
          {typeGroups.map((group) => (
            <Link
              key={group.key}
              href={normalizeHref(groupHref(group.key))}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '0.85rem 1rem',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                textDecoration: 'none',
                color: 'var(--color-text)',
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{group.label}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                {group.entries.length} Pokemon
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Specialties ({specialtyGroups.length})</h2>
        <p style={{ marginTop: 0 }}>
          Specialty is the official Pokopia specialty recorded for a Pokemon, not an editorial role label such as
          tank or support.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
            gap: '0.75rem',
          }}
        >
          {specialtyGroups.map((group) => (
            <Link
              key={group.key}
              href={normalizeHref(groupHref(group.key))}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '0.85rem 1rem',
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                textDecoration: 'none',
                color: 'var(--color-text)',
              }}
            >
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{group.label}</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.25rem' }}>
                {group.entries.length} Pokemon
              </span>
            </Link>
          ))}
        </div>
      </section>

      {smallSpecialtyGroups.length > 0 && (
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
            Smaller specialties ({smallSpecialtyGroups.length})
          </h2>
          <p style={{ marginTop: 0 }}>
            These specialties have fewer than four Pokemon, so they are listed inside the Pokédex rather than on a page
            of their own: {smallSpecialtyGroups.map((group) => `${group.label} (${group.entries.length})`).join(', ')}.
          </p>
        </section>
      )}

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Why there is no rarity filter here</h2>
        <p style={{ marginTop: 0 }}>
          No official Nintendo or Pokemon page publishes a rarity tier for Pokopia Pokemon, so this index does not
          print common, uncommon, rare, or legendary labels. The same rule applies to editorial role tags: a Pokemon
          is not listed as a tank or a support class unless a source records that. Browse the full Pokédex instead.
        </p>
        <Link href="/pokedex/" style={{ display: 'inline-block', marginTop: '0.5rem' }}>
          Open the verified Pokédex
        </Link>
      </section>
    </main>
  )
}
