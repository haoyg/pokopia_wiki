import type { Metadata } from 'next'
import Link from 'next/link'
import officialData from '@/data/official.json'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'

export const metadata: Metadata = {
  title: 'Pokémon Pokopia Official Source Roundups',
  description: 'Independent roundups of Pokémon Pokopia release, platform, gameplay, multiplayer, GameShare, and beginner information from Nintendo and Pokémon sources.',
  keywords: [
    'official Pokopia information',
    'Pokopia release date',
    'Pokopia platform',
    'Pokopia gameplay',
    'Pokopia multiplayer',
    'Pokopia GameShare',
    'Pokopia official news',
    'Nintendo Pokopia',
  ],
  openGraph: {
    title: 'Pokémon Pokopia Official Source Roundups',
    description: 'Independent source-backed summaries of Pokémon Pokopia information published by Nintendo and Pokémon sources.',
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: canonicalUrl('/official'),
  },
}

export default function OfficialInfoPage() {
  return (
    <main className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Official Source Roundups', url: '/official/' },
        ]}
      />
      <ItemListJsonLd
        name="Pokémon Pokopia Official Source Roundups"
        description="Confirmed Pokémon Pokopia release, gameplay, multiplayer, and beginner information from Nintendo and Pokémon sources."
        url="/official/"
        items={officialData.map((page) => ({
          name: page.title,
          url: `/official/${page.slug}/`,
        }))}
      />
      <section className="page-hero official-info-hero">
        <span className="badge announcement">Independent Source Roundups</span>
        <h1>Pokémon Pokopia Official Source Roundups</h1>
        <p>Independent summaries of confirmed release, platform, gameplay, multiplayer, and beginner details from Nintendo and Pokémon sources. Pokopia Portal is not the official publisher or rights holder.</p>
      </section>

      <section className="official-index-panel">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">Verified Baseline</span>
            <h2>Start With Source-Backed Facts</h2>
          </div>
          <Link href="/news/">Open news updates</Link>
        </div>
        <div className="guides-grid">
          {officialData.map((page) => (
            <Link key={page.id} href={normalizeHref(`/official/${page.slug}/`)} className="card">
              <span className="badge announcement">{page.category}</span>
              <h3>{page.title}</h3>
              <p className="index-card-summary">{page.summary}</p>
              <dl className="index-card-facts">
                <div>
                  <dt>Facts</dt>
                  <dd>{page.facts.length} confirmed notes</dd>
                </div>
                <div>
                  <dt>Sources</dt>
                  <dd>{page.sources.map((source) => source.label).join(', ')}</dd>
                </div>
                <div>
                  <dt>Updated</dt>
                  <dd>{page.updated_at}</dd>
                </div>
              </dl>
            </Link>
          ))}
        </div>
      </section>

      <section className="official-usage-panel">
        <h2>How These Pages Are Used</h2>
        <p>Official info pages are the reference point for confirmed facts. Strategy guides, Pokémon database entries, habitat routes, and recipe pages can link here when they need official context, then clearly label their own recommendations as editorial analysis.</p>
      </section>
    </main>
  )
}
