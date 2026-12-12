import { Metadata } from 'next'
import { habitatRecords } from '@/lib/databaseRecords'
import guidesData from '@/data/guides.json'
import { canonicalUrl } from '@/lib/site'
import { reviewDateIso } from '@/lib/dates'
import { hasClearedMediaRights } from '@/lib/mediaRights'
import { BreadcrumbJsonLd, WikiPageJsonLd } from '@/components/seo/JsonLd'
import { DataStatus } from '@/components/content/DataStatus'
import { OfficialContext } from '@/components/content/OfficialContext'
import { SourceReview } from '@/components/content/SourceReview'
import { WikiInfobox } from '@/components/content/WikiInfobox'
import { MediaReviewPlaceholder } from '@/components/media/MediaReviewPlaceholder'
import { isIndexableDatabaseEntry, isIndexableGuide, noIndexMetadata } from '@/lib/indexing'
import { habitatImage } from '@/lib/localImages'
import { pokedexEntryHref, pokedexRecordsBySlug } from '@/lib/pokedexPublishing'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return habitatRecords.map((habitat) => ({
    id: habitat.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const habitat = habitatRecords.find((record) => record.id === id)
  const title = habitat ? `${habitat.name} Habitat in Pokémon Pokopia` : 'Habitat Not Found'
  const description = habitat?.description
  return {
    title,
    description,
    robots: habitat && !isIndexableDatabaseEntry(habitat) ? noIndexMetadata : undefined,
    keywords: habitat
      ? ([
          `${habitat.name} Pokopia habitat`,
          `Pokopia habitat ${habitat.name}`,
          'Pokopia habitat list',
        ] as string[])
      : undefined,
    openGraph: {
      title,
      description,
      images:
        habitat && isIndexableDatabaseEntry(habitat) && hasClearedMediaRights(habitat)
          ? [habitat.image_url]
          : ['/og-image.svg'],
    },
    alternates: habitat
      ? {
          canonical: canonicalUrl(`/wiki/habitat/${habitat.id}`),
        }
      : undefined,
  }
}

export default async function HabitatDetailPage({ params }: Props) {
  const { id } = await params
  const habitat = habitatRecords.find((record) => record.id === id)

  if (!habitat) {
    return <p>Habitat not found</p>
  }

  const habitatIsIndexable = isIndexableDatabaseEntry(habitat)

  // The Pokémon list comes from the source-checked Pokédex, so every entry
  // links to its Pokédex page rather than to a retired database record.
  const habitatPokemon = habitat.pokemon_slugs
    .map((slug) => pokedexRecordsBySlug.get(slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))

  // Guides that answer the general habitat and collection questions. The list
  // is fixed rather than matched on the habitat name, because a name match
  // would attach a guide about one habitat variant to every habitat that
  // shares a word with it.
  const habitatGuideSlugs = [
    'habitats-building',
    'pokedex-and-habitat-dex-guide',
    'how-to-get-all-pokemon',
  ]
  const relatedGuides = guidesData
    .filter((guide) => habitatGuideSlugs.includes(guide.slug) && isIndexableGuide(guide))

  const reviewedOn = reviewDateIso(habitat.updated_at)
  const updatedAt = reviewedOn
    ? new Date(reviewedOn).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <main>
      <WikiPageJsonLd
        name={habitat.name}
        description={habitat.overview}
        url={`/wiki/habitat/${habitat.id}/`}
        pageType="Habitat"
        image={habitatIsIndexable && hasClearedMediaRights(habitat) ? habitat.image_url : undefined}
        dateModified={updatedAt ? reviewedOn ?? undefined : undefined}
        properties={[
          { name: 'Habitat', value: habitat.name },
          { name: 'Pokemon in the verified Pokedex', value: String(habitatPokemon.length) },
        ]}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Habitats', url: '/wiki/habitat/' },
          { name: habitat.name, url: `/wiki/habitat/${habitat.id}/` },
        ]}
      />
      <article className="habitat-detail-page wiki-entry-page">
        <div className="habitat-detail-hero">
          <div className="habitat-hero-copy">
            <span className="panel-kicker">Habitat</span>
            <h1>{habitat.name}</h1>
            <p>{habitat.overview}</p>
            <div className="pokemon-tag-row">
              <span className="type-chip">
                {habitatPokemon.length} Pokémon in the verified Pokédex
              </span>
            </div>
            {updatedAt && <p className="updated-note">Updated {updatedAt}</p>}
            <DataStatus
              status={habitat.data_status}
              note={habitat.data_status_note}
              updatedAt={updatedAt}
              showPolicyLink
            />
            <OfficialContext
              title="Official Building and Exploration Context"
              description="Habitat records on this site are community habitat names cross-checked against the source-checked Pokédex. Use the official pages for confirmed systems around building, exploration, Pokémon moves, multiplayer, and world creation."
              links={[
                { href: '/official/gameplay-overview/', label: 'Gameplay overview' },
                { href: '/official/multiplayer-gameshare-cloud-island/', label: 'Multiplayer' },
                { href: '/official/official-beginner-tips/', label: 'Official tips' },
              ]}
            />
          </div>
          <WikiInfobox
            title={habitat.name}
            subtitle="Habitat entry"
            image={{
              withheld: !habitatIsIndexable,
              src: habitat.image_url,
              alt: habitat.image_alt || habitat.name,
              source: habitat.image_source,
              sourceUrl: habitat.image_source_url,
              licenseNote: habitat.image_license_note,
              originalMedia: habitat.image_original_media,
              rightsStatus: habitat.image_rights_status,
              fallbackSrc: habitatImage(habitat.id, habitat.name),
              fallbackAlt: `${habitat.name} habitat illustration`,
            }}
            facts={[
              { label: 'Habitat', value: habitat.name },
              { label: 'Pokémon recorded', value: `${habitatPokemon.length}` },
              { label: 'Source', value: habitat.image_source },
            ]}
            footer={updatedAt ? <>Last reviewed {updatedAt}</> : undefined}
          />
        </div>

        <section className="habitat-spawn-panel">
          <div className="section-title-row">
            <div>
              <span className="panel-kicker">Verified Pokédex</span>
              <h2>Pokémon recorded in {habitat.name}</h2>
            </div>
            <a href="/pokedex/">Open the Pokédex</a>
          </div>
          {habitatPokemon.length > 0 ? (
            <div className="habitat-spawn-grid">
              {habitatPokemon.map((pokemon) => (
                <a
                  key={pokemon.slug}
                  href={pokedexEntryHref(pokemon.slug)}
                  style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}
                >
                  <img
                    src={`/images/pokedex/${pokemon.slug}.webp`}
                    alt={pokemon.name}
                    loading="lazy"
                    width={40}
                    height={40}
                    style={{ width: 40, height: 40, objectFit: 'contain', flexShrink: 0 }}
                  />
                  <div>
                    <strong>{pokemon.name}</strong>
                    <span>{pokemon.types.join(' / ')}</span>
                    <small>{pokemon.specialties.join(' / ')}</small>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p>
              No record in the source-checked Pokédex uses this habitat name, so no Pokémon
              list is shown. The habitat name itself comes from the community habitat index
              that the credited image belongs to.
            </p>
          )}
        </section>

        <section className="habitat-guide-section">
          <h2>What is not recorded for this habitat</h2>
          <ul>
            <li>No source publishes a spawn window, weather window, or spawn rate for this habitat.</li>
            <li>No source publishes a difficulty rating, unlock condition, or resource bonus for it.</li>
            <li>
              The Pokémon list comes from the source-checked Pokédex, which records the
              habitat each Pokémon uses - not the order, rate, or conditions of a spawn.
            </li>
          </ul>
        </section>

        <SourceReview
          className="habitat-guide-section"
          sources={[
            {
              label: 'Pokopia Pokédex (reviewed records)',
              url: '/pokedex/',
            },
            {
              label: habitat.image_source,
              url: habitat.image_source_url,
            },
          ]}
          confirmedFacts={[
            `${habitatPokemon.length} Pokémon in the source-checked Pokédex list ${habitat.name} as a habitat.`,
          ]}
          editorialLimits={[
            'No spawn window, weather window, difficulty rating, or unlock condition is published for this habitat, so none is shown.',
          ]}
        />
      <AdsterraSlot format="rectangle" />
      </article>

      <aside className="related-content-panel">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">Route Network</span>
            <h2>Pokémon, Guides, and the Pokédex</h2>
          </div>
          <a href="/wiki/habitat/">All habitats</a>
        </div>
        <div className="related-content-grid">
          {habitatPokemon.slice(0, 6).map((pokemon) => (
            <a
              key={pokemon.slug}
              href={pokedexEntryHref(pokemon.slug)}
              className="related-content-card"
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: 'var(--color-bg-alt)',
                }}
              >
                <img
                  src={`/images/pokedex/${pokemon.slug}.webp`}
                  alt={pokemon.name}
                  loading="lazy"
                  width={48}
                  height={48}
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
              <div>
                <span
                  style={{
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-secondary)',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                  }}
                >
                  Pokémon
                </span>
                <strong>{pokemon.name}</strong>
                <p>{pokemon.types.join(' / ')}</p>
              </div>
            </a>
          ))}
          {relatedGuides.map((guide) => (
            <a
              key={guide.id}
              href={`/guides/${guide.slug}/`}
              className="related-content-card"
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: 'var(--color-bg-alt)',
                }}
              >
                {guide.image_url && !guide.image_url.startsWith('http') ? (
                  <img
                    src={guide.image_url}
                    alt={guide.title}
                    loading="lazy"
                    width={48}
                    height={48}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <MediaReviewPlaceholder compact />
                )}
              </div>
              <div>
                <span
                  style={{
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-secondary)',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                  }}
                >
                  Guide
                </span>
                <strong>{guide.title}</strong>
                <p>{guide.answer}</p>
              </div>
            </a>
          ))}
        </div>
      </aside>
    </main>
  )
}
