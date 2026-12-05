import { Metadata } from 'next'
import guidesData from '@/data/guides.json'
import habitatsData from '@/data/habitats.json'
import pokemonData from '@/data/pokemon.json'
import recipesData from '@/data/recipes.json'
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd, HowToJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl } from '@/lib/site'
import { cleanDescription, cleanTitle } from '@/lib/seoText'
import { CreditedImage } from '@/components/media/CreditedImage'
import { MediaReviewPlaceholder } from '@/components/media/MediaReviewPlaceholder'
import { DataStatus } from '@/components/content/DataStatus'
import { OfficialContext } from '@/components/content/OfficialContext'
import { isIndexableGuide, noIndexMetadata } from '@/lib/indexing'
import { hasClearedMediaRights } from '@/lib/mediaRights'
import { guideImage, pokemonImage, habitatImage, recipeImage } from '@/lib/localImages'
import { guideVerification } from '@/lib/guideVerification'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return guidesData.map((guide) => ({
    slug: guide.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = guidesData.find((g) => g.slug === slug)
  if (!guide) return { title: 'Guide Not Found' }
  const seoGuide = guide as typeof guide & { seo_title?: string; seo_description?: string }
  const title = cleanTitle(seoGuide.seo_title || guide.title)
  const description = cleanDescription(seoGuide.seo_description || guide.answer || guide.seo_keyword)

  return {
    title,
    description,
    robots: !isIndexableGuide(guide) ? noIndexMetadata : undefined,
    keywords: guide.seo_keyword ? [guide.seo_keyword] : undefined,
    openGraph: {
      title,
      description,
      images: isIndexableGuide(guide) && hasClearedMediaRights(guide) ? [guide.image_url] : ['/og-image.svg'],
      type: 'article',
      publishedTime: guide.published_at ? new Date(guide.published_at).toISOString() : undefined,
      modifiedTime: guide.updated_at ? new Date(guide.updated_at).toISOString() : (guide.published_at ? new Date(guide.published_at).toISOString() : undefined),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: isIndexableGuide(guide) && hasClearedMediaRights(guide) ? [guide.image_url] : ['/og-image.svg'],
    },
    alternates: {
      canonical: canonicalUrl(`/guides/${guide.slug}`),
    },
  }
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params
  const guide = guidesData.find((g) => g.slug === slug)

  if (!guide) {
    return <p>Guide not found</p>
  }

  const pokeIds = (guide.related_pokemon || '').split(',').filter(Boolean)
  const relatedPokemon = pokemonData.filter((p) => pokeIds.includes(p.id))

  const habIds = (guide.related_habitats || '').split(',').filter(Boolean)
  const relatedHabitats = habitatsData.filter((h) => habIds.includes(h.id))

  const recipeIds = (guide.related_items || '').split(',').filter(Boolean)
  const relatedRecipes = recipesData.filter((r) => recipeIds.includes(r.id))
  const contentParagraphs = (guide.content || '').split('\n\n').filter(Boolean)
  const publishedAt = guide.published_at || guide.updated_at || new Date().toISOString()
  const updatedAt = guide.updated_at || guide.published_at || publishedAt
  const enrichedGuide = guide as typeof guide & {
    source_notes?: string[]
    confirmed_context?: string[]
    editorial_limits?: string[]
    sources?: Array<{ label: string; url: string }>
  }
  const verification = guideVerification(guide.slug)
  const guideIsIndexable = isIndexableGuide(guide)

  return (
    <>
      <ArticleJsonLd
        title={guide.title}
        description={guide.answer || guide.seo_keyword}
        url={`/guides/${guide.slug}`}
        publishedAt={new Date(publishedAt).toISOString()}
        modifiedAt={new Date(updatedAt).toISOString()}
        image={guideIsIndexable && hasClearedMediaRights(guide) ? guide.image_url : undefined}
        type="Article"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Guides', url: '/guides' },
          { name: guide.title, url: `/guides/${guide.slug}` },
        ]}
      />
      {guide.faqs && guide.faqs.length > 0 && <FAQJsonLd faqs={guide.faqs} />}
      {guide.steps && guide.steps.length > 0 && <HowToJsonLd name={guide.title} description={guide.answer || guide.seo_keyword} steps={guide.steps} url={`/guides/${guide.slug}`} />}
      <main>
        <article className="guide-detail-page">
          <div className="guide-detail-hero">
            <div className="guide-hero-copy">
              <div className="index-card-badges">
                <span className={`badge ${guide.category}`}>{guide.category}</span>
              </div>
              <h1>{guide.title}</h1>
              <p>{guide.answer}</p>
              <div className="guide-meta-row">
                <span>{guide.seo_keyword}</span>
                <span>{guide.steps?.length || 0} route checks</span>
                <span>Updated {new Date(updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <DataStatus
                status={guide.data_status}
                note={guide.data_status_note}
                updatedAt={new Date(updatedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                showPolicyLink
              />
              <OfficialContext
                title="Official Baseline for This Guide"
                description="This page contains unverified editorial planning claims. Its credited promotional image does not verify those claims; use the official-source pages for confirmed Pokémon Pokopia systems."
              />
            </div>
            {guideIsIndexable ? (
              <CreditedImage src={guide.image_url} alt={guide.image_alt} source={guide.image_source} sourceUrl={guide.image_source_url} licenseNote={guide.image_license_note} originalMedia={guide.image_original_media} rightsStatus={guide.image_rights_status} className="guide-hero-cover" sizes="(max-width: 768px) 100vw, 420px" priority fallbackSrc={guideImage(guide.slug)} fallbackAlt={`${guide.title} guide illustration`} />
            ) : (
              <MediaReviewPlaceholder />
            )}
          </div>

          <section className="guide-answer-panel">
            <span className="panel-kicker">Quick Answer</span>
            <p>{guide.answer}</p>
          </section>

          {(enrichedGuide.source_notes?.length || enrichedGuide.confirmed_context?.length || enrichedGuide.editorial_limits?.length) && (
            <section className="guide-content-section">
              <h2>Source and Review Notes</h2>
              {enrichedGuide.source_notes?.length ? (
                <>
                  <h3>Source basis</h3>
                  <ul>
                    {enrichedGuide.source_notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {enrichedGuide.sources?.length ? (
                <>
                  <h3>Official sources</h3>
                  <ul>
                    {enrichedGuide.sources.map((source) => (
                      <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noreferrer">{source.label}</a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              {enrichedGuide.confirmed_context?.length ? (
                <>
                  <h3>Confirmed context</h3>
                  <ul>
                    {enrichedGuide.confirmed_context.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {enrichedGuide.editorial_limits?.length ? (
                <>
                  <h3>Editorial limits</h3>
                  <ul>
                    {enrichedGuide.editorial_limits.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </>
              ) : null}
            </section>
          )}

          {verification && (
            <section className="guide-content-section">
              <h2>Verification Plan</h2>
              <p><strong>Status:</strong> {verification.status}</p>
              <p><strong>Method:</strong> {verification.method}</p>
              <h3>Checks to capture</h3>
              <ul>
                {verification.checks.map((check) => <li key={check}>{check}</li>)}
              </ul>
            </section>
          )}

          <section className="guide-content-section">
            <h2>Guide Overview</h2>
            {contentParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <AdsterraSlot format="native-banner" />

          <section className="guide-route-section">
            <div className="section-title-row">
              <div>
                <span className="panel-kicker">Route Checklist</span>
                <h2>Step-by-Step Route</h2>
              </div>
            </div>
            <ol>
              {guide.steps?.map((step, index) => (
                <li key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="guide-content-section">
            <h2>Recommended Setup</h2>
            <ul>
              {guide.recommended_setup?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="guide-content-section">
            <h2>Common Mistakes</h2>
            <ul>
              {guide.common_mistakes?.map((mistake) => (
                <li key={mistake}>{mistake}</li>
              ))}
            </ul>
          </section>

          {guide.faqs && guide.faqs.length > 0 && (
            <section className="guide-content-section pokemon-faq-list">
              <h2>FAQ</h2>
              {guide.faqs.map((faq) => (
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
              <span className="panel-kicker">Continue Planning</span>
              <h2>Related Route Notes</h2>
            </div>
            <a href="/guides">All guides</a>
          </div>
          <div className="related-content-grid">
            {relatedPokemon.map((p) => (
              <a key={p.id} href={`/wiki/pokemon/${p.id}`} className="related-content-card">
                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                  {guideIsIndexable ? <img src={pokemonImage(p.name)} alt={p.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain' }} /> : <MediaReviewPlaceholder compact />}
                </div>
                <div>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Pokemon</span>
                  <strong>{p.name}</strong>
                  <p>{p.type} · {p.rarity}</p>
                </div>
              </a>
            ))}
            {relatedHabitats.map((h) => (
              <a key={h.id} href={`/wiki/habitat/${h.id}`} className="related-content-card">
                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                  {guideIsIndexable ? <img src={h.image_url && !h.image_url.startsWith('http') ? h.image_url : habitatImage(h.id, h.name)} alt={h.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <MediaReviewPlaceholder compact />}
                </div>
                <div>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Habitat</span>
                  <strong>{h.name}</strong>
                  <p>{h.weather}</p>
                </div>
              </a>
            ))}
            {relatedRecipes.map((recipe) => (
              <a key={recipe.id} href={`/wiki/recipe/${recipe.id}`} className="related-content-card">
                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                  {guideIsIndexable ? <img src={recipeImage(recipe.id, recipe.name)} alt={recipe.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <MediaReviewPlaceholder compact />}
                </div>
                <div>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Recipe</span>
                  <strong>{recipe.name}</strong>
                  <p>{recipe.buff}</p>
                </div>
              </a>
            ))}
          </div>
        </aside>
      </main>
    </>
  )
}
