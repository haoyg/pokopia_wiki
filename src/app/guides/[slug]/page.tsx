import { Metadata } from 'next'
import guidesData from '@/data/guides.json'
import verifiedPokedex from '@/data/pokedex-verified.json'
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd, HowToJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { cleanDescription, cleanTitle } from '@/lib/seoText'
import { CreditedImage } from '@/components/media/CreditedImage'
import { MediaReviewPlaceholder } from '@/components/media/MediaReviewPlaceholder'
import { DataStatus } from '@/components/content/DataStatus'
import { OfficialContext } from '@/components/content/OfficialContext'
import { isIndexableGuide, noIndexMetadata } from '@/lib/indexing'
import { reviewDateIso } from '@/lib/dates'
import { hasClearedMediaRights } from '@/lib/mediaRights'
import { guideImage } from '@/lib/localImages'
import { guideVerification } from '@/lib/guideVerification'
import { pokedexEntryHref } from '@/lib/pokedexPublishing'
import { habitatDetailFor } from '@/lib/habitatPublishing'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

interface Props {
  params: Promise<{ slug: string }>
}

// Words that appear in nearly every guide and say nothing about what a guide
// is about. They are left out of the topical overlap used to rank sibling
// guides.
const GUIDE_STOPWORDS = new Set([
  'pokemon', 'pokopia', 'how', 'the', 'and', 'for', 'with', 'your', 'you',
  'guide', 'that', 'this', 'from', 'are', 'was', 'have', 'not', 'but', 'can',
  'when', 'what', 'where', 'which', 'one', 'two', 'all', 'any', 'more', 'than',
  'then', 'they', 'them', 'their', 'there', 'into', 'use', 'using', 'used',
  'make', 'also', 'just', 'like', 'way', 'even', 'still', 'back', 'each',
  'some', 'most', 'other', 'such', 'only', 'same', 'very', 'here', 'know',
  'take', 'give', 'need', 'want', 'because', 'while', 'after', 'before',
  'first', 'last', 'next', 'new', 'old', 'good', 'best', 'complete', 'ultimate',
  'com', 'www', 'https', 'http', 'guide', 'guides',
])

function guideTermCounts(text: string) {
  const counts = new Map<string, number>()
  const words = String(text || '').toLowerCase().match(/[a-z]{4,}/g) || []
  for (const word of words) {
    if (GUIDE_STOPWORDS.has(word)) continue
    counts.set(word, (counts.get(word) || 0) + 1)
  }
  return counts
}

// Cosine similarity between two term-frequency maps. Raw term overlap grows
// with the length of a guide, so without this a long guide on an unrelated
// topic can outrank a short guide that is actually about the same subject.
function guideTermSimilarity(left: Map<string, number>, right: Map<string, number>) {
  if (left.size === 0 || right.size === 0) return 0
  let dot = 0
  let leftNorm = 0
  let rightNorm = 0
  left.forEach((count, word) => {
    leftNorm += count * count
    const other = right.get(word) || 0
    if (other) dot += count * other
  })
  right.forEach((count) => {
    rightNorm += count * count
  })
  if (leftNorm === 0 || rightNorm === 0) return 0
  return dot / Math.sqrt(leftNorm * rightNorm)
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
      images: isIndexableGuide(guide) && hasClearedMediaRights(guide) ? [guide.image_url] : ['/og-image.png'],
      type: 'article',
      publishedTime: reviewDateIso(guide.published_at),
      modifiedTime: reviewDateIso(guide.updated_at) || reviewDateIso(guide.published_at),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: isIndexableGuide(guide) && hasClearedMediaRights(guide) ? [guide.image_url] : ['/og-image.png'],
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

  const contentParagraphs = (guide.content || '').split('\n\n').filter(Boolean)
  // A guide's review date can be stored as a calendar day or as an epoch
  // timestamp. Both are read through the shared helper, so the date a reader
  // sees, the date the sitemap lists, and the date the search index stores are
  // the same day.
  const publishedAt = reviewDateIso(guide.published_at) || reviewDateIso(guide.updated_at) || new Date().toISOString()
  const updatedAt = reviewDateIso(guide.updated_at) || reviewDateIso(guide.published_at) || publishedAt
  const enrichedGuide = guide as typeof guide & {
    source_notes?: string[]
    confirmed_context?: string[]
    editorial_limits?: string[]
    related_pokedex?: string[]
    sources?: Array<{ label: string; url: string; type?: string }>
  }
  const verification = guideVerification(guide.slug)
  const guideIsIndexable = isIndexableGuide(guide)

  // A published guide links to the verified Pokédex, never to the pkm### planning
  // index: those records are still editorial placeholders.
  const pokedexBySlug = new Map(verifiedPokedex.pokemon.map((entry) => [entry.slug, entry]))
  const relatedPokedex = (enrichedGuide.related_pokedex || [])
    .map((slug) => pokedexBySlug.get(slug))
    .filter((entry): entry is (typeof verifiedPokedex.pokemon)[number] => Boolean(entry))

  // A guide can point at the habitat pages it discusses. The slugs are read
  // from the Habitat Dex records, so a link always lands on a page that
  // exists, and a slug that names no habitat is dropped rather than rendered
  // as a dead link.
  const relatedHabitats = ((enrichedGuide.related_habitat_slugs || []) as string[])
    .map((slug) => habitatDetailFor(slug))
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry))

  // Sibling guides that rest on the same official pages are the most useful
  // next click on a guide page.
  const publishedGuides = guidesData.filter(isIndexableGuide)
  // A community-sourced guide must not be presented as an official one. Nintendo
  // does not publish material tables or quest walkthroughs, so the wording on
  // the page has to match the kind of evidence behind it.
  const guideSources = (enrichedGuide.sources || []) as Array<{ label: string; url: string; type?: string }>
  const hasOfficialSource = guideSources.some((source) => source.type === 'official')
  // The reader-facing framing follows the guide's own evidence label. A
  // community-confirmed guide that also cites one official page is still a
  // community guide, so it must not be presented as an official baseline.
  const isOfficialConfirmed = guide.verification_status === 'official-confirmed'
  const allSourcesOfficial = guideSources.length > 0 && guideSources.every((source) => source.type === 'official')
  const guideSourceUrls = new Set((enrichedGuide.sources || []).map((source) => source.url))
  // Many guides cite the same official pages, so the shared-source score alone
  // ties. The topical overlap breaks the tie, which keeps the most closely
  // related guide at the top of the list instead of whichever one happens to
  // sit earlier in the data file.
  const guideTerms = guideTermCounts(
    `${guide.title} ${guide.seo_keyword} ${guide.answer} ${guide.content}`,
  )
  // Guides that answer the same kind of question are useful next clicks even
  // when they rest on different source pages. A reader who wants to know how
  // to get one material usually wants the next one as well, so a material
  // guide gets a short list of its siblings instead of only the guides that
  // happen to share a source page with it.
  const guideFamilyOf = (entry: { slug: string; material_slug?: string | null }) =>
    entry.material_slug ? 'material' : /^how-to-/.test(entry.slug) ? 'how-to' : null

  const guideFamily = guideFamilyOf(guide as { slug: string; material_slug?: string | null })
  const familySiblings = guideFamily
    ? (() => {
        const family = publishedGuides
          .filter((entry) => guideFamilyOf(entry) === guideFamily)
          .sort((a, b) => String(a.slug).localeCompare(String(b.slug)))
        const position = family.findIndex((entry) => entry.slug === guide.slug)
        if (position < 0 || family.length < 2) return []

        // Three of the six siblings are the closest ones by wording. The other
        // three are taken by walking the family in a fixed order, so every
        // sibling is linked from a reader's route and none of them ends up
        // reachable from a single page only.
        const closest = family
          .filter((entry) => entry.slug !== guide.slug)
          .map((entry) => ({
            entry,
            overlap: guideTermSimilarity(guideTerms, guideTermCounts(`${entry.title || ''} ${entry.seo_keyword || ''}`)),
          }))
          .sort((a, b) => b.overlap - a.overlap || String(a.entry.title).localeCompare(String(b.entry.title)))
          .slice(0, 3)
          .map((candidate) => candidate.entry)

        const chosen = new Set(closest.map((entry) => entry.slug))
        const walked: typeof family = []
        for (let step = 1; step <= family.length && walked.length < 3; step += 1) {
          const candidate = family[(position + step) % family.length]
          if (candidate.slug === guide.slug || chosen.has(candidate.slug)) continue
          chosen.add(candidate.slug)
          walked.push(candidate)
        }
        return [...closest, ...walked]
      })()
    : []

  const relatedGuides = publishedGuides
    .filter((entry) => entry.slug !== guide.slug)
    .map((entry) => {
      const enriched = entry as typeof entry & {
        sources?: Array<{ url: string }>
        title?: string
        seo_keyword?: string
        answer?: string
        content?: string
      }
      const shared = (enriched.sources || []).filter((source) => guideSourceUrls.has(source.url)).length
      const entryTerms = guideTermCounts(
        `${enriched.title || ''} ${enriched.seo_keyword || ''} ${enriched.answer || ''} ${enriched.content || ''}`,
      )
      return {
        entry,
        score: shared * 2 + (entry.category === guide.category ? 1 : 0),
        overlap: guideTermSimilarity(guideTerms, entryTerms),
      }
    })
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score || b.overlap - a.overlap)
    .slice(0, 6)
    .map((candidate) => candidate.entry)

  return (
    <>
      <ArticleJsonLd
        title={guide.title}
        description={guide.answer || guide.seo_keyword}
        url={`/guides/${guide.slug}/`}
        publishedAt={publishedAt}
        modifiedAt={updatedAt}
        image={guideIsIndexable && hasClearedMediaRights(guide) ? guide.image_url : undefined}
        type="Article"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Guides', url: '/guides/' },
          { name: guide.title, url: `/guides/${guide.slug}/` },
        ]}
      />
      {guide.faqs && guide.faqs.length > 0 && <FAQJsonLd faqs={guide.faqs} />}
      {guide.steps && guide.steps.length > 0 && <HowToJsonLd name={guide.title} description={guide.answer || guide.seo_keyword} steps={guide.steps} url={`/guides/${guide.slug}/`} />}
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
                title={guideIsIndexable && isOfficialConfirmed ? 'Official Baseline for This Guide' : 'Source Baseline for This Guide'}
                label={guideIsIndexable && isOfficialConfirmed ? 'Official Source Roundup' : 'Source Roundup'}
                description={
                  !guideIsIndexable
                    ? 'This page contains unverified editorial planning claims. Its credited promotional image does not verify those claims; use the official-source pages for confirmed Pokémon Pokopia systems.'
                    : isOfficialConfirmed
                      ? 'This guide restates what the cited official pages say and then adds practical route advice on top. Follow the source links below for the exact official wording, and check in game where the two differ.'
                      : hasOfficialSource
                        ? 'The official pages listed here cover only the parts Nintendo publishes. The rest of the mechanics come from community guides that were read and checked on the date shown, and they are labelled as such below. Follow the source links for the original wording, and check in game before you rely on a detail.'
                        : 'Nintendo does not publish the mechanics on this page, so they come from community guides that were read and checked on the date shown. Follow the source links for the original wording, and check in game before you rely on a detail.'
                }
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
                  <h3>{allSourcesOfficial ? 'Official sources' : 'Sources'}</h3>
                  <ul>
                    {enrichedGuide.sources.map((source) => (
                      <li key={source.url}>
                        <a href={normalizeHref(source.url)} target="_blank" rel="nofollow noopener noreferrer">{source.label}</a>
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
            <a href="/guides/">All guides</a>
          </div>
          {guideIsIndexable && relatedGuides.length > 0 && (
            <>
              <h3 className="related-content-subhead">Related source-backed guides</h3>
              <div className="related-content-grid">
                {relatedGuides.map((entry) => (
                  <a key={entry.id} href={normalizeHref(`/guides/${entry.slug}/`)} className="related-content-card related-content-card--text">
                    <div>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Guide</span>
                      <strong>{entry.title}</strong>
                      <p>{entry.answer}</p>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
          {guideIsIndexable && familySiblings.length > 0 && (
            <>
              <h3 className="related-content-subhead">
                {guideFamily === 'material' ? 'More material routes' : 'More how-to guides'}
              </h3>
              <div className="related-content-grid">
                {familySiblings.map((entry) => (
                  <a
                    key={entry.id}
                    href={normalizeHref(`/guides/${entry.slug}/`)}
                    className="related-content-card related-content-card--text"
                  >
                    <div>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>
                        {guideFamily === 'material' ? 'Material' : 'Guide'}
                      </span>
                      <strong>{entry.title}</strong>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
          {guideIsIndexable && relatedHabitats.length > 0 && (
            <>
              <h3 className="related-content-subhead">Habitats this guide covers</h3>
              <div className="related-content-grid">
                {relatedHabitats.map((habitat) => (
                  <a
                    key={habitat.slug}
                    href={normalizeHref(`/habitat/${habitat.slug}/`)}
                    className="related-content-card related-content-card--text"
                  >
                    <div>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Habitat</span>
                      <strong>{habitat.name}</strong>
                      <p>{habitat.requirements.map((requirement) => `${requirement.item} x${requirement.quantity}`).join(', ')}</p>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
          {guideIsIndexable && relatedPokedex.length > 0 && (
            <>
              <h3 className="related-content-subhead">Pokémon in the verified Pokédex</h3>
              <div className="related-content-grid">
                {relatedPokedex.map((entry) => (
                  <a
                    key={entry.slug}
                    href={normalizeHref(pokedexEntryHref(entry.slug))}
                    className="related-content-card"
                  >
                    <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--color-bg-alt)' }}>
                      <img src={`/images/pokedex/${entry.slug}.webp`} alt={entry.name} loading="lazy" width={48} height={48} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase' }}>Pokédex</span>
                      <strong>{entry.name}</strong>
                      <p>{entry.types.join(' / ')} · {entry.specialties.join(' / ')}</p>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
        </aside>
      </main>
    </>
  )
}
