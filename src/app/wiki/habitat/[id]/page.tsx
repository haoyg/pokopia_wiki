import { Metadata } from 'next'
import habitatsData from '@/data/habitats.json'
import pokemonData from '@/data/pokemon.json'
import guidesData from '@/data/guides.json'
import recipesData from '@/data/recipes.json'
import { canonicalUrl } from '@/lib/site'
import { reviewDateIso } from '@/lib/dates'
import { habitatMetaDescription, habitatMetaTitle } from '@/lib/seoText'
import { hasClearedMediaRights } from '@/lib/mediaRights'
import { BreadcrumbJsonLd, FAQJsonLd, WikiPageJsonLd } from '@/components/seo/JsonLd'
import { DataStatus } from '@/components/content/DataStatus'
import { OfficialContext } from '@/components/content/OfficialContext'
import { SourceReview } from '@/components/content/SourceReview'
import { WikiInfobox } from '@/components/content/WikiInfobox'
import { MediaReviewPlaceholder } from '@/components/media/MediaReviewPlaceholder'
import { isIndexableDatabaseEntry, noIndexMetadata } from '@/lib/indexing'
import { habitatImage, pokemonImage, guideImage, recipeImage } from '@/lib/localImages'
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
  return habitatsData.map((habitat) => ({
    id: habitat.id,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const habitat = habitatsData.find((h) => h.id === id)
  const title = habitat ? habitatMetaTitle(habitat) : 'Habitat Not Found'
  const description = habitat ? habitatMetaDescription(habitat) : undefined
  return {
    title,
    description,
    robots: habitat && !isIndexableDatabaseEntry(habitat) ? noIndexMetadata : undefined,
    keywords: habitat
      ? ([
          `${habitat.name} Pokopia habitat`,
          `${habitat.difficulty} habitat Pokopia`,
          `${habitat.weather} Pokemon Pokopia`,
          `best habitat route Pokopia`,
          habitat.resource_bonus ? `resource bonus ${habitat.resource_bonus} Pokopia` : null,
        ].filter(Boolean) as string[])
      : undefined,
    openGraph: {
      title,
      description,
      images: habitat && isIndexableDatabaseEntry(habitat) && hasClearedMediaRights(habitat) ? [habitat.image_url] : ['/og-image.svg'],
    },
    alternates: habitat ? {
      canonical: canonicalUrl(`/wiki/habitat/${habitat.id}`),
    } : undefined,
  }
}

export default async function HabitatDetailPage({ params }: Props) {
  const { id } = await params
  const habitat = habitatsData.find((h) => h.id === id)

  if (!habitat) {
    return <p>Habitat not found</p>
  }
  const sourceReview = habitat as typeof habitat & SourceReviewFields
  const habitatIsIndexable = isIndexableDatabaseEntry(habitat)

  const spawns = (habitat.spawn_list || '').split(',')
  const relatedPokemon = pokemonData.filter((p) => spawns.includes(p.id))
  const relatedGuides = guidesData.filter((g) =>
    (g.related_habitats || '').split(',').includes(id)
  ).slice(0, 5)
  const recommendedRecipe = recipesData.find((recipe) => recipe.id === habitat.recommended_recipe)
  const reviewedOn = reviewDateIso(habitat.updated_at)
  const updatedAt = reviewedOn ? new Date(reviewedOn).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }) : null
  const modifiedAt = reviewedOn

  return (
    <main>
      <WikiPageJsonLd
        name={habitat.name}
        description={habitat.overview}
        url={`/wiki/habitat/${habitat.id}/`}
        pageType="Habitat"
        image={habitatIsIndexable && hasClearedMediaRights(habitat) ? habitat.image_url : undefined}
        dateModified={modifiedAt}
        properties={[
          { name: 'Unlock Condition', value: habitat.unlock_condition },
          { name: 'Weather', value: habitat.weather },
          { name: 'Difficulty', value: habitat.difficulty },
          { name: 'Resource Bonus', value: habitat.resource_bonus },
          { name: 'Pokemon Spawns', value: relatedPokemon.map((p) => p.name).join(', ') },
          ...(recommendedRecipe ? [{ name: 'Recommended Recipe', value: recommendedRecipe.name }] : []),
        ]}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Habitats', url: '/wiki/habitat/' },
          { name: habitat.name, url: `/wiki/habitat/${habitat.id}/` },
        ]}
      />
      {habitat.faqs && habitat.faqs.length > 0 && <FAQJsonLd faqs={habitat.faqs} title={habitat.name} />}
      <article className="habitat-detail-page wiki-entry-page">
        <div className="habitat-detail-hero">
          <div className="habitat-hero-copy">
            <span className="panel-kicker">Habitat Route</span>
            <h1>{habitat.name}</h1>
            <p>{habitat.overview}</p>
            <div className="pokemon-tag-row">
              <span className={`badge ${habitat.difficulty}`}>{habitat.difficulty}</span>
              <span className="type-chip">{habitat.weather}</span>
              <span className="type-chip">{habitat.resource_bonus}</span>
            </div>
            {updatedAt && <p className="updated-note">Updated {updatedAt}</p>}
            <DataStatus status={habitat.data_status} note={habitat.data_status_note} updatedAt={updatedAt} />
            <OfficialContext
              title="Official Building and Exploration Context"
              description="Habitat route advice is editorial. Use official pages for confirmed systems around building, exploration, Pokémon moves, multiplayer, and world creation."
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
              { label: 'Difficulty', value: <span className={`badge ${habitat.difficulty}`}>{habitat.difficulty}</span> },
              { label: 'Weather', value: habitat.weather },
              { label: 'Unlock', value: habitat.unlock_condition },
              { label: 'Resource bonus', value: habitat.resource_bonus },
              { label: 'Spawns', value: `${relatedPokemon.length} Pokemon` },
              ...(recommendedRecipe ? [{ label: 'Recipe', value: <a href={`/wiki/recipe/${recommendedRecipe.id}/`}>{recommendedRecipe.name}</a> }] : []),
            ]}
            footer={updatedAt ? <>Last reviewed {updatedAt}</> : undefined}
          />
        </div>

        <div className="habitat-quick-facts" aria-label={`${habitat.name} quick facts`}>
          <div>
            <span>Unlock Condition</span>
            <strong>{habitat.unlock_condition}</strong>
          </div>
          <div>
            <span>Weather</span>
            <strong>{habitat.weather}</strong>
          </div>
          <div>
            <span>Spawns</span>
            <strong>{relatedPokemon.length} Pokemon</strong>
          </div>
          {recommendedRecipe && (
            <div>
              <span>Recommended Recipe</span>
              <a href={`/wiki/recipe/${recommendedRecipe.id}/`}>{recommendedRecipe.name}</a>
            </div>
          )}
        </div>

        {relatedPokemon.length > 0 && (
          <section className="habitat-spawn-panel">
            <div className="section-title-row">
              <div>
                <span className="panel-kicker">Local Spawns</span>
                <h2>Pokemon in {habitat.name}</h2>
              </div>
            </div>
            <div className="habitat-spawn-grid">
              {relatedPokemon.map((p) => (
                <a key={p.id} href={`/wiki/pokemon/${p.id}/`} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  {habitatIsIndexable ? <img src={pokemonImage(p.name)} alt={p.name} loading="lazy" style={{ width: 40, height: 40, objectFit: 'contain', flexShrink: 0 }} /> : <MediaReviewPlaceholder compact />}
                  <div>
                    <strong>{p.name}</strong>
                    <span>{p.type} · {p.specialty}</span>
                    <small>{p.spawn_time} / {p.weather}</small>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {habitat.unlock_steps && (
          <section className="habitat-guide-section">
            <h2>Unlock Route</h2>
            <ol>
              {habitat.unlock_steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        )}

        {habitat.recommended_team && (
          <section className="habitat-guide-section">
            <h2>Recommended Team</h2>
            <ul>
              {habitat.recommended_team.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {habitat.farming_route && (
          <section className="habitat-guide-section">
            <h2>Farming Route</h2>
            <ol>
              {habitat.farming_route.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
        )}

        {habitat.rare_spawns && (
          <section className="habitat-guide-section">
            <h2>Rare Spawns</h2>
            <ul>
              {habitat.rare_spawns.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {habitat.resource_notes && (
          <section className="habitat-guide-section">
            <h2>Resource Notes</h2>
            <ul>
              {habitat.resource_notes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        <SourceReview className="habitat-guide-section" sources={sourceReview.sources} confirmedFacts={sourceReview.confirmed_facts} editorialLimits={sourceReview.editorial_limits} />

        {habitat.common_mistakes && (
          <section className="habitat-guide-section">
            <h2>Common Mistakes</h2>
            <ul>
              {habitat.common_mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {habitat.faqs && (
          <section className="habitat-guide-section pokemon-faq-list">
            <h2>{habitat.name} FAQ</h2>
            {habitat.faqs.map((faq) => (
              <div key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </section>
        )}
      <AdsterraSlot format="rectangle" />
      </article>

      <aside className="related-content-panel">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">Route Network</span>
            <h2>Pokemon, Recipes, and Guides</h2>
          </div>
          <a href="/tools/habitat-planner/">Plan route</a>
        </div>
        <div className="related-content-grid">
          {relatedPokemon.map((p) => (
            <a key={p.id} href={`/wiki/pokemon/${p.id}/`} className="related-content-card">
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                {habitatIsIndexable ? <img src={pokemonImage(p.name)} alt={p.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <MediaReviewPlaceholder compact />}
              </div>
              <div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Pokemon</span>
                <strong>{p.name}</strong>
                <p>{p.type} · {p.rarity}</p>
              </div>
            </a>
          ))}
          {recommendedRecipe && (
            <a href={`/wiki/recipe/${recommendedRecipe.id}/`} className="related-content-card">
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                {habitatIsIndexable ? <img src={recipeImage(recommendedRecipe.id, recommendedRecipe.name)} alt={recommendedRecipe.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <MediaReviewPlaceholder compact />}
              </div>
              <div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Recipe</span>
                <strong>{recommendedRecipe.name}</strong>
                <p>{recommendedRecipe.buff}</p>
              </div>
            </a>
          )}
          {relatedGuides.map((g) => (
            <a key={g.id} href={`/guides/${g.slug}/`} className="related-content-card">
              <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                {habitatIsIndexable ? <img src={g.image_url && !g.image_url.startsWith('http') ? g.image_url : guideImage(g.slug)} alt={g.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <MediaReviewPlaceholder compact />}
              </div>
              <div>
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Guide</span>
                <strong>{g.title}</strong>
                <p>{g.answer}</p>
              </div>
            </a>
          ))}
        </div>
      </aside>
    </main>
  )
}
