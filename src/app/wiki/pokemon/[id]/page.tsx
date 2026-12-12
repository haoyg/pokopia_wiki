import { Metadata } from 'next'
import pokemonData from '@/data/pokemon.json'
import guidesData from '@/data/guides.json'
import newsData from '@/data/news.json'
import habitatsData from '@/data/habitats.json'
import { canonicalUrl } from '@/lib/site'
import { reviewDateIso } from '@/lib/dates'
import { pokemonMetaDescription, pokemonMetaTitle } from '@/lib/seoText'
import { hasClearedMediaRights } from '@/lib/mediaRights'
import { BreadcrumbJsonLd, FAQJsonLd, WikiPageJsonLd } from '@/components/seo/JsonLd'
import { DataStatus } from '@/components/content/DataStatus'
import { OfficialContext } from '@/components/content/OfficialContext'
import { SourceReview } from '@/components/content/SourceReview'
import { WikiInfobox } from '@/components/content/WikiInfobox'
import { MediaReviewPlaceholder } from '@/components/media/MediaReviewPlaceholder'
import { isIndexableDatabaseEntry, noIndexMetadata } from '@/lib/indexing'
import { pokemonImage, habitatImage, guideImage } from '@/lib/localImages'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

type SourceReviewFields = {
  sources?: { label?: string; url?: string }[]
  confirmed_facts?: string[]
  editorial_limits?: string[]
}

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return pokemonData.map((pokemon) => ({
    id: pokemon.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const pokemon = pokemonData.find((p) => p.id === id)
  const title = pokemon ? pokemonMetaTitle(pokemon) : 'Pokemon Not Found'
  const description = pokemon ? pokemonMetaDescription(pokemon) : undefined
  return {
    title,
    description,
    robots: pokemon && !isIndexableDatabaseEntry(pokemon) ? noIndexMetadata : undefined,
    keywords: pokemon
      ? [
          `${pokemon.name} Pokopia`,
          `${pokemon.type} Pokemon Pokopia`,
          `${pokemon.rarity} Pokemon Pokopia`,
          `${pokemon.specialty} Pokopia`,
          `${pokemon.name} habitat`,
          `${pokemon.name} spawn time`,
        ]
      : undefined,
    openGraph: {
      title,
      description,
      images: pokemon && isIndexableDatabaseEntry(pokemon) && hasClearedMediaRights(pokemon) ? [pokemon.image_url] : ['/og-image.svg'],
    },
    alternates: pokemon ? {
      canonical: canonicalUrl(`/wiki/pokemon/${pokemon.id}`),
    } : undefined,
  }
}

export default async function PokemonDetailPage({ params }: Props) {
  const { id } = await params
  const pokemon = pokemonData.find((p) => p.id === id)

  if (!pokemon) {
    return <p>Pokemon not found</p>
  }
  const sourceReview = pokemon as typeof pokemon & SourceReviewFields
  const pokemonIsIndexable = isIndexableDatabaseEntry(pokemon)

  const relatedGuides = guidesData.filter((g) =>
    (g.related_pokemon || '').split(',').includes(id)
  ).slice(0, 3)
  const recentNews = newsData.slice(0, 3)
  const habitat = habitatsData.find((h) => h.id === pokemon.habitat)
  const reviewedOn = reviewDateIso(pokemon.updated_at)
  const updatedAt = reviewedOn ? new Date(reviewedOn).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }) : null
  const modifiedAt = reviewedOn

  return (
    <main>
      <WikiPageJsonLd
        name={pokemon.name}
        description={pokemon.overview || pokemon.description}
        url={`/wiki/pokemon/${pokemon.id}/`}
        pageType="Pokemon"
        image={pokemonIsIndexable && hasClearedMediaRights(pokemon) ? pokemon.image_url : undefined}
        dateModified={modifiedAt}
        properties={[
          { name: 'Type', value: pokemon.type },
          { name: 'Rarity', value: pokemon.rarity },
          { name: 'Habitat', value: habitat?.name || pokemon.habitat },
          { name: 'Favorite Food', value: pokemon.favorite_food },
          { name: 'Spawn Time', value: pokemon.spawn_time },
          { name: 'Weather', value: pokemon.weather },
          { name: 'Specialty', value: pokemon.specialty },
          { name: 'Drops', value: Array.isArray(pokemon.drops) ? pokemon.drops.join(', ') : pokemon.drops },
        ]}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Pokemon Database', url: '/wiki/pokemon/' },
          { name: pokemon.name, url: `/wiki/pokemon/${pokemon.id}/` },
        ]}
      />
      {pokemon.faqs && pokemon.faqs.length > 0 && <FAQJsonLd faqs={pokemon.faqs} title={pokemon.name} />}
      <article className="pokemon-detail-page wiki-entry-page">
        <div className="pokemon-detail-hero">
          <div className="pokemon-hero-copy">
            <span className="panel-kicker">Pokemon Database</span>
            <h1>{pokemon.name}</h1>
            <p>{pokemon.overview || pokemon.description}</p>
            <div className="pokemon-tag-row">
              <span className="type-chip">{pokemon.type}</span>
              <span className={`rarity ${pokemon.rarity}`}>{pokemon.rarity}</span>
              <span className="type-chip">{pokemon.specialty}</span>
            </div>
            {updatedAt && <p className="updated-note">Updated {updatedAt}</p>}
            <DataStatus status={pokemon.data_status} note={pokemon.data_status_note} updatedAt={updatedAt} />
            <OfficialContext
              title="Confirmed Gameplay Context"
              description="Pokémon pages include editorial database notes. Use the official gameplay overview for confirmed systems such as Ditto, moves, crafting, and exploration."
              links={[
                { href: '/official/gameplay-overview/', label: 'Gameplay overview' },
                { href: '/official/official-beginner-tips/', label: 'Official tips' },
              ]}
            />
          </div>
          <WikiInfobox
            title={pokemon.name}
            subtitle="Pokemon entry"
            image={{
              withheld: !pokemonIsIndexable,
              src: pokemon.image_url,
              alt: pokemon.image_alt,
              source: pokemon.image_source,
              sourceUrl: pokemon.image_source_url,
              licenseNote: pokemon.image_license_note,
              originalMedia: pokemon.image_original_media,
              rightsStatus: pokemon.image_rights_status,
              fallbackSrc: pokemonImage(pokemon.name),
              fallbackAlt: `${pokemon.name} Pokemon illustration`,
            }}
            facts={[
              { label: 'Type', value: pokemon.type },
              { label: 'Rarity', value: <span className={`rarity ${pokemon.rarity}`}>{pokemon.rarity}</span> },
              { label: 'Specialty', value: pokemon.specialty },
              { label: 'Habitat', value: <a href={`/wiki/habitat/${pokemon.habitat}/`}>{habitat?.name || pokemon.habitat}</a> },
              { label: 'Favorite food', value: pokemon.favorite_food },
              { label: 'Spawn', value: `${pokemon.spawn_time} / ${pokemon.weather}` },
              { label: 'Drops', value: pokemon.drops },
            ]}
            footer={updatedAt ? <>Last reviewed {updatedAt}</> : undefined}
          />
        </div>

        <div className="pokemon-quick-facts" aria-label={`${pokemon.name} quick facts`}>
          <div>
            <span>Habitat</span>
            <a href={`/wiki/habitat/${pokemon.habitat}/`}>{habitat?.name || pokemon.habitat}</a>
          </div>
          <div>
            <span>Favorite Food</span>
            <strong>{pokemon.favorite_food}</strong>
          </div>
          <div>
            <span>Spawn</span>
            <strong>{pokemon.spawn_time} · {pokemon.weather}</strong>
          </div>
          <div>
            <span>Drops</span>
            <strong>{pokemon.drops}</strong>
          </div>
        </div>

        {pokemon.how_to_get && pokemon.how_to_get.length > 0 && (
          <section className="pokemon-guide-section">
            <h2>How to Get {pokemon.name}</h2>
            <ol>
              {pokemon.how_to_get.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        )}

        <section className="pokemon-guide-section pokemon-skill-panel">
          <h2>Skills</h2>
          <p>{pokemon.skills}</p>
        </section>

        <AdsterraSlot format="native-banner" />

        {pokemon.best_use && pokemon.best_use.length > 0 && (
          <section className="pokemon-guide-section">
            <h2>Best Use</h2>
            <ul>
              {pokemon.best_use.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {pokemon.recommended_team && pokemon.recommended_team.length > 0 && (
          <section className="pokemon-guide-section">
            <h2>Recommended Team</h2>
            <p className="section-intro">Synergizes well with these Pokemon for balanced coverage:</p>
            <div className="pokemon-team-grid">
              {pokemon.recommended_team.map((teamId) => {
                const teammate = pokemonData.find((p) => p.id === teamId)
                if (!teammate) return null
                const teammateHabitat = habitatsData.find((h) => h.id === teammate.habitat)
                return (
                  <a key={teamId} href={`/wiki/pokemon/${teamId}/`} className="pokemon-team-card">
                    <span className="team-card-name">{teammate.name}</span>
                    <span className="team-card-type">{teammate.type}</span>
                    <span className="team-card-role">{teammate.specialty}</span>
                    <span className="team-card-habitat">{teammateHabitat?.name || teammate.habitat}</span>
                  </a>
                )
              })}
            </div>
          </section>
        )}

        {pokemon.team_tips && pokemon.team_tips.length > 0 && (
          <section className="pokemon-guide-section">
            <h2>Team Tips</h2>
            <ul>
              {pokemon.team_tips.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {pokemon.farming_notes && pokemon.farming_notes.length > 0 && (
          <section className="pokemon-guide-section">
            <h2>Farming Notes</h2>
            <ul>
              {pokemon.farming_notes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <SourceReview className="pokemon-guide-section" sources={sourceReview.sources} confirmedFacts={sourceReview.confirmed_facts} editorialLimits={sourceReview.editorial_limits} />

        {pokemon.common_mistakes && pokemon.common_mistakes.length > 0 && (
          <section className="pokemon-guide-section">
            <h2>Common Mistakes</h2>
            <ul>
              {pokemon.common_mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {pokemon.faqs && pokemon.faqs.length > 0 && (
          <section className="pokemon-guide-section pokemon-faq-list">
            <h2>{pokemon.name} FAQ</h2>
            {pokemon.faqs.map((faq) => (
              <div key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>
        )}
      <AdsterraSlot format="banner" />
      </article>

      <aside className="related-content-panel">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">Next Checks</span>
            <h2>Related Guides and Source Updates</h2>
          </div>
          <a href="/wiki/pokemon/">All Pokemon</a>
        </div>
        <div className="related-content-grid">
          {habitat && (
            <a href={`/wiki/habitat/${habitat.id}/`} className="related-content-card">
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                {pokemonIsIndexable ? <img src={habitat.image_url && !habitat.image_url.startsWith('http') ? habitat.image_url : habitatImage(habitat.id, habitat.name)} alt={habitat.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <MediaReviewPlaceholder compact />}
              </div>
              <div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Habitat</span>
                <strong>{habitat.name}</strong>
                <p>{habitat.weather}</p>
              </div>
            </a>
          )}
          {relatedGuides.map((g) => (
            <a key={g.id} href={`/guides/${g.slug}/`} className="related-content-card">
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                {pokemonIsIndexable ? <img src={g.image_url && !g.image_url.startsWith('http') ? g.image_url : guideImage(g.slug)} alt={g.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <MediaReviewPlaceholder compact />}
              </div>
              <div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Guide</span>
                <strong>{g.title}</strong>
                <p>{g.answer}</p>
              </div>
            </a>
          ))}
          {recentNews.map((n) => (
            <a key={n.id} href={`/news/${n.slug}/`} className="related-content-card">
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                <span className="news-related-mark" data-category={n.category} aria-hidden="true">P</span>
              </div>
              <div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>News</span>
                <strong>{n.title}</strong>
                <p>{n.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      </aside>
    </main>
  )
}
