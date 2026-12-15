import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BreadcrumbJsonLd, WikiPageJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import {
  habitatDetailDescription,
  habitatDetailFor,
  habitatDetailSources,
  habitatDetailTitle,
  habitatImageFor,
  habitatWindowText,
  publishedHabitatDetails,
} from '@/lib/habitatPublishing'
import { pokedexHrefForSpeciesName } from '@/lib/pokedexPublishing'
import { materialGuideFor } from '@/lib/materialGuides'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

type PageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return publishedHabitatDetails.map((habitat) => ({ slug: habitat.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const habitat = publishedHabitatDetails.find((record) => record.slug === slug)
  if (!habitat) return { robots: { index: false, follow: false } }

  const description = habitatDetailDescription(habitat)
  const title = habitatDetailTitle(habitat)
  const image = habitatImageFor(slug)

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl(`/habitat/${habitat.slug}`) },
    openGraph: {
      title,
      description,
      type: 'article',
      images: image ? [image.image_url] : ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image.image_url] : ['/og-image.png'],
    },
  }
}

// The times and the weather a record gives. When the reference lists every
// option for a Pokémon, it records no restriction, and the page says so
// rather than printing a window that is not one.
const windowText = habitatWindowText

export default async function HabitatDetailPage({ params }: PageProps) {
  const { slug } = await params
  const index = publishedHabitatDetails.findIndex((record) => record.slug === slug)
  if (index < 0) notFound()

  const habitat = publishedHabitatDetails[index]
  const detail = habitatDetailFor(habitat.slug)
  const image = habitatImageFor(habitat.slug)
  const previous = publishedHabitatDetails[index - 1]
  const next = publishedHabitatDetails[index + 1]
  const conflicts = detail?.field_conflicts ?? {}

  const requirementText =
    habitat.requirements.length > 0
      ? habitat.requirements
          .map((requirement) => `${requirement.quantity} ${requirement.item}`)
          .join(', ')
      : 'no build requirement recorded'

  const summary = `${habitat.name} is habitat #${String(habitat.no).padStart(3, '0')} in the community Habitat Dex. The reference lists ${requirementText} to build it, and ${habitat.pokemon_count} Pokémon as recorded for it.`

  return (
    <main className="habitat-detail-page">
      <WikiPageJsonLd
        name={`${habitat.name} habitat`}
        description={summary}
        url={`/habitat/${habitat.slug}/`}
        pageType="Habitat"
        image={image?.image_url}
        dateModified={habitat.reviewed_at}
        properties={[
          { name: 'Habitat', value: habitat.name },
          { name: 'Habitat number', value: String(habitat.no) },
          { name: 'Pokémon recorded', value: String(habitat.pokemon_count) },
          { name: 'Build requirement', value: requirementText },
        ]}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Habitats', url: '/habitat/' },
          { name: habitat.name, url: `/habitat/${habitat.slug}/` },
        ]}
      />

      <nav className="pokedex-detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/habitat/">Habitats</Link>
        <span aria-hidden="true">/</span>
        <span>{habitat.name}</span>
      </nav>

      <header className="pokedex-detail-hero">
        <div className="pokedex-detail-art">
          {image ? (
            <img src={image.image_url} alt={image.image_alt} width={image.width} height={image.height} />
          ) : null}
        </div>
        <div>
          <span className="hero-kicker">Community habitat record</span>
          <h1>{habitat.name} habitat</h1>
          <p>{summary}</p>
          <div className="pokedex-detail-numbers">
            <span>Habitat #{String(habitat.no).padStart(3, '0')}</span>
            <span>{habitat.group === 'main' ? 'Habitat Dex' : `${habitat.group} habitat`}</span>
          </div>
        </div>
      </header>

      <div className="pokedex-detail-layout">
        <article className="pokedex-detail-content">
          <section>
            <h2>What {habitat.name} is</h2>
            <p>{habitat.description || habitat.flavor_text || 'No description is recorded for this habitat.'}</p>
            <p>
              Every field on this page was read from the Habitat Dex page for {habitat.name} on{' '}
              {habitat.reviewed_at}. The record is community-confirmed: no official Nintendo page
              publishes a per-habitat record, so the values here are what the community reference
              states, not an official game database.
            </p>
          </section>

          <section>
            <h2>How to build {habitat.name}</h2>
            <p>
              The reference lists {requirementText}.{' '}
              {habitat.requirements.length > 1
                ? 'Every one of those items is needed, not just one of them.'
                : habitat.requirements.length === 1
                  ? 'One item is needed, in the quantity given.'
                  : 'No item is named for this habitat, so no build recipe can be given from the reference.'}
            </p>
            <ul>
              {habitat.requirements.map((requirement) => {
                // A requirement that has a material guide links to it, so a
                // reader who is short of one item can read how to get it
                // without going back to search.
                const guideSlug = materialGuideFor(requirement.item)
                return (
                  <li key={requirement.item}>
                    <strong>{requirement.quantity}</strong> ×{' '}
                    {guideSlug ? (
                      <Link href={normalizeHref(`/guides/${guideSlug}/`)}>{requirement.item}</Link>
                    ) : (
                      requirement.item
                    )}
                  </li>
                )
              })}
            </ul>
            <p>
              The <Link href="/guides/habitats-building/">habitats guide</Link> covers how a habitat is
              placed and what the game asks of the build, and the{' '}
              <Link href="/tools/habitat-planner/">habitat planner</Link> looks up the Pokémon recorded
              for each habitat.
            </p>
          </section>

          <section>
            <h2>Pokémon recorded in {habitat.name}</h2>
            <p>
              The Habitat Dex lists {habitat.pokemon_count}{' '}
              {habitat.pokemon_count === 1 ? 'Pokémon' : 'Pokémon'} for this habitat. Each one is
              shown with the map locations the record gives and the rarity label the record prints.
              The <Link href="/guides/pokemon-time-and-weather-windows/">time and weather guide</Link>{' '}
              lists every Pokémon the reference records with a restricted window.
            </p>
            <div className="habitat-spawn-grid">
              {habitat.pokemon.map((entry) => (
                <Link
                  key={entry.slug}
                  href={normalizeHref(pokedexHrefForSpeciesName(entry.name))}
                  className="related-content-card"
                >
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
                    <strong>{entry.name}</strong>
                    <p>
                      {entry.rarity ? `${entry.rarity} rarity` : 'No rarity label recorded'} ·{' '}
                      {windowText(entry)}
                    </p>
                    {entry.locations.length > 0 ? (
                      <p>Locations: {entry.locations.join(', ')}</p>
                    ) : null}
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {Object.keys(conflicts).length > 0 ? (
            <section className="pokedex-detail-review-note">
              <h2>Where the two references differ</h2>
              <p>
                The Habitat Dex and the Pokédex pages are two pages of the same community reference, and
                they do not always list a Pokémon in the same habitats. Both readings are given here
                rather than one being dropped.
              </p>
              <dl className="pokedex-detail-facts">
                {Object.entries(conflicts).map(([field, conflict]) => (
                  <div key={field}>
                    <dt>{field === 'pokemon_list' ? 'Pokémon list' : field}</dt>
                    <dd>
                      The Habitat Dex lists{' '}
                      {conflict.read?.length ? conflict.read.join(', ') : 'no Pokémon'} here that the
                      Pokédex pages do not name this habitat for.
                      <br />
                      The Pokédex pages name{' '}
                      {conflict.reviewed?.length ? conflict.reviewed.join(', ') : 'no Pokémon'} for this
                      habitat that the Habitat Dex does not list.
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section>
            <h2>What the sources do not say</h2>
            <p>
              No source publishes a spawn rate, an appearance percentage or a spawn table for{' '}
              {habitat.name}. The Pokémon listed here are the ones the reference records for the
              habitat, not a promise that any of them appears on a given day, and the rarity label is
              the label the reference prints rather than a probability. The{' '}
              <Link href="/guides/how-to-get-all-pokemon/">guide to befriending every Pokémon</Link>{' '}
              covers what the game actually rewards, and the{' '}
              <Link href="/tools/spawn-tracker/">Pokémon tracker</Link> searches the same reviewed
              roster these records are built from.
            </p>
          </section>

          <section>
            <h2>Sources and verification</h2>
            <p>
              This record was read on {habitat.reviewed_at}. The fields above come from the Habitat Dex
              page for {habitat.name}; the roster behind them was reviewed against the references below.
              They are independent community references, not official Nintendo or Pokémon databases.
            </p>
            <ul>
              {habitat.record_url ? (
                <li>
                  <a href={normalizeHref(habitat.record_url)} rel="nofollow noopener noreferrer">
                    Serebii — Pokémon Pokopia Habitat Dex: {habitat.name}
                  </a>
                </li>
              ) : null}
              {habitatDetailSources.map((source) => (
                <li key={source.id}>
                  <a href={normalizeHref(source.url)} rel="nofollow noopener noreferrer">{source.name}</a>
                </li>
              ))}
            </ul>
            <p>
              <Link href="/source-policy/">Read the source policy</Link> or{' '}
              <Link href="/corrections/">report a correction</Link>.
            </p>
          </section>
          <AdsterraSlot format="rectangle" />
        </article>

        <aside className="pokedex-detail-related" aria-label="Related habitat pages">
          <h2>Continue browsing</h2>
          {previous ? <Link href={normalizeHref(`/habitat/${previous.slug}/`)}>← {previous.name}</Link> : null}
          {next ? <Link href={normalizeHref(`/habitat/${next.slug}/`)}>{next.name} →</Link> : null}
          <Link href="/habitat/">All habitats</Link>
          <Link href="/tools/habitat-planner/">Look up habitats</Link>
          <Link href="/guides/habitats-building/">How habitats work</Link>
        </aside>
      </div>
    </main>
  )
}
