import type { Metadata } from 'next'
import Link from 'next/link'
import officialData from '@/data/official.json'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { reviewDateIso } from '@/lib/dates'
import { cleanDescription, cleanTitle } from '@/lib/seoText'
import { DataStatus } from '@/components/content/DataStatus'
import { ArticleJsonLd, BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return officialData.map((page) => ({
    slug: page.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = officialData.find((item) => item.slug === slug)

  if (!page) return { title: 'Source Roundup Not Found' }
  const title = cleanTitle(page.seo_title || page.title)
  const description = cleanDescription(page.seo_description || page.summary)

  return {
    title,
    description,
    keywords: page.slug === 'multiplayer-gameshare-cloud-island'
      ? [
          'Pokemon Pokopia multiplayer',
          'Pokemon Pokopia local multiplayer',
          'Pokemon Pokopia GameShare',
          'Pokemon Pokopia co-op',
          'Pokemon Pokopia Palette Town',
          'Pokemon Pokopia Cloud Island',
        ]
      : undefined,
    openGraph: {
      title,
      description,
      images: ['/og-image.png'],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
    alternates: {
      canonical: canonicalUrl(`/official/${page.slug}`),
    },
  }
}

export default async function OfficialInfoDetailPage({ params }: Props) {
  const { slug } = await params
  const page = officialData.find((item) => item.slug === slug)

  if (!page) {
    return <p>Official info page not found</p>
  }

  const reviewedOn = reviewDateIso(page.updated_at) ?? page.updated_at
  const updatedAt = reviewedOn ? new Date(reviewedOn).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }) : ''
  const enrichedPage = page as typeof page & {
    source_review_notes?: string[]
    claim_limits?: string[]
    recheck_triggers?: string[]
  }
  const faqs = page.faqs || []
  const modeComparison = page.mode_comparison || []

  return (
    <>
      <ArticleJsonLd
        title={page.title}
        description={page.seo_description || page.summary}
        url={`/official/${page.slug}/`}
        publishedAt={reviewedOn}
        modifiedAt={reviewedOn}
        type="Article"
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Official Source Roundups', url: '/official/' },
          { name: page.title, url: `/official/${page.slug}/` },
        ]}
      />
      {faqs.length > 0 && <FAQJsonLd title={page.title} faqs={faqs} />}
      <main>
      <article className="official-detail-page">
        <div className="official-detail-hero">
          <div>
            <div className="index-card-badges">
              <span className="badge announcement">{page.category}</span>
            </div>
            <h1>{page.title}</h1>
            <p>{page.summary}</p>
            <div className="guide-meta-row">
              <span>{page.facts.length} confirmed facts</span>
              <span>{page.sources.length} official sources</span>
              <span>Updated {updatedAt}</span>
            </div>
          </div>
        </div>
        <DataStatus
          status="Independent official-source roundup"
          note="Pokopia Portal is an unofficial fan resource. This page independently summarizes Nintendo and Pokémon source pages; it is not published or endorsed by those rights holders. Editorial interpretation is separated from the confirmed facts section below."
          updatedAt={updatedAt}
        />

        {page.quick_answer && (
          <section className="official-quick-answer">
            <span className="panel-kicker">Quick Answer</span>
            <h2>At a Glance</h2>
            <p>{page.quick_answer}</p>
          </section>
        )}

        {modeComparison.length > 0 && (
          <section className="official-mode-section">
            <span className="panel-kicker">Mode Comparison</span>
            <h2>Compare the Official Options</h2>
            <div className="official-mode-grid">
              {modeComparison.map((mode) => (
                <article key={mode.mode} className="official-mode-card">
                  <h3>{mode.mode}</h3>
                  <dl>
                    <div><dt>Connection</dt><dd>{mode.connection}</dd></div>
                    <div><dt>Players</dt><dd>{mode.players}</dd></div>
                    <div><dt>Editing</dt><dd>{mode.editing}</dd></div>
                    <div><dt>Best For</dt><dd>{mode.best_for}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="official-facts-section">
          <h2>Confirmed Facts</h2>
          <ol>
            {page.facts.map((fact, index) => (
              <li key={fact}>
                <span>{index + 1}</span>
                <p>{fact}</p>
              </li>
            ))}
          </ol>
        </section>

        {(enrichedPage.source_review_notes?.length || enrichedPage.claim_limits?.length || enrichedPage.recheck_triggers?.length) && (
          <section className="official-notes-section">
            <h2>Source Review Notes</h2>
            {enrichedPage.source_review_notes?.length ? (
              <>
                <h3>Source basis</h3>
                <ul>
                  {enrichedPage.source_review_notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {enrichedPage.claim_limits?.length ? (
              <>
                <h3>Claim limits</h3>
                <ul>
                  {enrichedPage.claim_limits.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {enrichedPage.recheck_triggers?.length ? (
              <>
                <h3>Recheck when</h3>
                <ul>
                  {enrichedPage.recheck_triggers.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </section>
        )}

        <section className="official-notes-section">
          <h2>Editorial Notes</h2>
          <ul>
            {page.analysis.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        {faqs.length > 0 && (
          <section className="official-faq-section">
            <span className="panel-kicker">Common Questions</span>
            <h2>{page.title} FAQ</h2>
            <div>
              {faqs.map((faq) => (
                <article key={faq.question}>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="official-sources-section">
          <h2>Official Sources</h2>
          <div>
            {page.sources.map((source) => (
              <a
                key={source.url}
                href={normalizeHref(source.url)}
                rel="nofollow noopener noreferrer"
                target="_blank"
                className="card"
              >
                <strong>{source.label}</strong>
                <p>{source.note}</p>
              </a>
            ))}
          </div>
        </section>
      <AdsterraSlot format="banner" />
      </article>

      <aside className="official-related-panel">
        <div>
          <span className="panel-kicker">Related Pages</span>
          <h2>Use These For Context</h2>
        </div>
        <div>
          {page.related_links.map((item) => (
            <Link key={item.href} href={normalizeHref(item.href)} className="card">
              {item.label}
            </Link>
          ))}
          <Link href="/official/" className="card">
            All official info
          </Link>
        </div>
      </aside>
      </main>
    </>
  )
}
