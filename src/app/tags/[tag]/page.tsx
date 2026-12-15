import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'
import { DataStatus } from '@/components/content/DataStatus'
import { pokedexEntryHref } from '@/lib/pokedexPublishing'
import { findTagGroup, publishedTagGroups, pokedexTagsReviewedAt } from '@/lib/pokedexTags'


type PageProps = {
  params: Promise<{ tag: string }>
}

export async function generateStaticParams() {
  // Only the lowercase group keys are published. The old capitalized tag URLs
  // ("/tags/Fire") are not exported: on a case-insensitive filesystem they
  // collide with the canonical slug and overwrite each other.
  return publishedTagGroups.map((group) => ({ tag: group.key }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params
  const group = findTagGroup(tag)
  if (!group) return { title: 'Pokemon Group Not Found' }

  const title = `Pokopia ${group.label} ${group.category} Pokemon: Full List From the Verified Pokédex`
  const description = `Every ${group.label} ${group.category.toLowerCase()} Pokemon in the source-checked Pokopia Pokédex, with types, specialties, and habitat requirements for all ${group.entries.length} entries.`

  return {
    title,
    description,
    keywords: [
      `pokopia ${group.label.toLowerCase()} pokemon`,
      `pokopia ${group.category.toLowerCase()} list`,
      `pokopia ${group.label.toLowerCase()}`,
      'pokopia pokedex',
    ],
    openGraph: {
      title,
      description,
      images: ['/og-image.png'],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
    alternates: { canonical: canonicalUrl(`/tags/${group.key}`) },
  }
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params
  const group = findTagGroup(tag)
  if (!group) notFound()

  const categoryWord = group.category.toLowerCase()
  const relatedGroups = publishedTagGroups
    .filter((entry) => entry.category === group.category && entry.key !== group.key)
    .slice(0, 18)

  return (
    <main className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tags', url: '/tags/' },
          { name: `${group.label} ${group.category}`, url: `/tags/${group.key}/` },
        ]}
      />
      <ItemListJsonLd
        name={`Pokopia ${group.label} ${group.category} Pokemon`}
        description={`Every ${group.label} ${categoryWord} Pokemon in the source-checked Pokopia Pokédex.`}
        url={`/tags/${group.key}/`}
        items={group.entries.map((entry) => ({
          name: entry.name,
          url: pokedexEntryHref(entry.slug),
        }))}
      />

      <section className="page-hero">
        <h1>Pokopia {group.label} {group.category} Pokemon</h1>
        <p>
          {group.category === 'Type'
            ? `This list holds every Pokemon in the source-checked Pokédex that carries the ${group.label} type: ${group.entries.length} entries, with the other type, specialty, and habitat fields recorded for each one.`
            : `This list holds every Pokemon in the source-checked Pokédex whose official specialty is ${group.label}: ${group.entries.length} entries, with the other type, specialty, and habitat fields recorded for each one.`}{' '}
          The counts come from the reviewed Pokédex records, not from an editorial role chart.
        </p>
      </section>

      <DataStatus
        status="Verified Pokédex index"
        note="Every Pokemon on this page comes from the source-checked Pokédex, where the name, type, specialty, and habitat fields were cross-checked against cited references before publication."
        updatedAt={new Date(`${pokedexTagsReviewedAt}T00:00:00`).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
        showPolicyLink
      />

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
          All {group.label} {categoryWord} Pokemon ({group.entries.length})
        </h2>
        <div className="pokemon-grid">
          {group.entries.map((entry) => (
            <Link
              key={entry.slug}
              href={normalizeHref(pokedexEntryHref(entry.slug))}
              className="card"
            >
              <div style={{ width: 64, height: 64, margin: '0 auto', background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <img
                  src={`/images/pokedex/${entry.slug}.webp`}
                  alt={entry.name}
                  width={64}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <h3 className="index-card-title index-card-title-center">{entry.name}</h3>
              <p className="index-card-meta">{entry.types.join(' / ')}</p>
              <p className="index-card-submeta">Specialty: {entry.specialties.join(' / ')}</p>
              <p className="index-card-submeta">Habitat: {entry.habitats.join(' / ')}</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
          More {categoryWord} groups
        </h2>
        <p style={{ marginTop: 0 }}>
          Compare this {group.label} {categoryWord} list with the other {categoryWord} groups built from the same
          reviewed Pokédex records.
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {relatedGroups.map((entry) => (
            <Link
              key={entry.key}
              href={normalizeHref(`/tags/${entry.key}/`)}
              style={{
                display: 'inline-block',
                padding: '0.35rem 0.85rem',
                background: 'var(--color-bg-alt)',
                borderRadius: '4px',
                color: 'var(--color-text)',
                textDecoration: 'none',
                fontSize: '0.9rem',
              }}
            >
              {entry.label} ({entry.entries.length})
            </Link>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Read the source notes</h2>
        <p style={{ marginTop: 0 }}>
          The {group.label} {categoryWord} list is a view over the Pokédex, not a separate database. Each Pokemon opens
          its reviewed record, and the index page lists the references the records were checked against.
        </p>
        <Link href="/pokedex/" style={{ display: 'inline-block', marginTop: '0.5rem' }}>
          Open the verified Pokédex
        </Link>
      </section>
    </main>
  )
}
