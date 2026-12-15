import guidesData from '@/data/guides.json'
import { normalizeHref } from '@/lib/site'
import { CreditedImage } from '@/components/media/CreditedImage'
import { OfficialContext } from '@/components/content/OfficialContext'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'
import { isIndexableGuide } from '@/lib/indexing'
import { DataStatus } from '@/components/content/DataStatus'
import { guideImage } from '@/lib/localImages'
import { paginateHub } from '@/lib/pagination'
import { PaginationNav } from '@/components/content/PaginationNav'

const categoryLabels: Record<string, string> = {
  tier: 'Tier',
  guides: 'Guide',
  farming: 'Farming',
  team: 'Team',
}

const guideTracks = [
  {
    title: 'Source-Backed Routes',
    text: 'Start with practical guides that link directly to official Nintendo or Pokemon source pages.',
    links: ['how-to-build-first-house', 'pokemon-center-pc-daily-routine', 'town-visit-multiplayer-guide'],
  },
  {
    title: 'Confirmed Systems',
    text: 'Use official context before applying any route planning advice.',
    links: [],
  },
  {
    title: 'Verified Pokédex',
    text: 'Check the source-checked Pokédex for the Pokémon, types, specialties, and habitats each guide refers to.',
    links: [],
  },
]

function shortText(text: string | undefined, length = 145) {
  if (!text) return ''
  if (text.length <= length) return text
  return `${text.slice(0, length).trim()}...`
}

// The guide index is the second heaviest page on the site after the Pokédex.
// It is split into numbered pages, so this component renders one slice of the
// list at a time. The editorial sections that introduce the guides stay on
// the first page; every page carries the grid and the page links.
export function GuidesIndex({ page }: { page: number }) {
  const publishedGuides = guidesData.filter(isIndexableGuide)
  const sourceBackedGuides = publishedGuides.filter((guide) => guide.data_status === 'Source-backed guide')
  const findGuide = (slug: string) => guidesData.find((guide) => guide.slug === slug)
  const hub = paginateHub(publishedGuides, page, '/guides')
  const isFirstPage = hub.page === 1

  return (
    <main className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Guides', url: '/guides/' },
          ...(isFirstPage ? [] : [{ name: `Page ${hub.page}`, url: `/guides/page/${hub.page}/` }]),
        ]}
      />
      <ItemListJsonLd
        name={isFirstPage ? 'Pokopia Guides' : `Pokopia Guides — Page ${hub.page}`}
        description="Source-backed route guides and official-context planning pages for Pokopia players."
        url={isFirstPage ? '/guides/' : `/guides/page/${hub.page}/`}
        items={hub.items.map((guide) => ({
          name: guide.title,
          url: `/guides/${guide.slug}/`,
        }))}
      />
      <section className="page-hero">
        <h1>{isFirstPage ? 'Pokopia Guides' : `Pokopia Guides — Page ${hub.page}`}</h1>
        <p>Every guide listed here is written for this site and rests on cited Nintendo or Pokemon source pages. Each page separates what the source confirms from the route advice added on top.</p>
      </section>

      <DataStatus
        status="Source-backed guides"
        note="Only guides whose body text was written for Pokopia Portal and whose claims were checked against a cited source page are published here. Guides still awaiting a rewrite or a source check stay out of the index."
        updatedAt="December 10, 2026"
        showPolicyLink
      />

      {isFirstPage ? (
        <>
          <OfficialContext
            title="Check Confirmed Systems First"
            description="Use official source pages for confirmed gameplay, release, and beginner details. Individual guides add editorial route advice on top of that baseline."
          />

          {/* Featured guides strip */}
          <section style={{ padding: 'var(--space-5) 0', background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 var(--space-4)' }}>
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <p style={{ color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase', fontSize: 'var(--font-size-xs)', margin: 0 }}>Popular</p>
                <h2 style={{ margin: '4px 0 0', fontSize: 'var(--font-size-xl)', fontWeight: 900 }}>Featured Guides</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-4)' }}>
                {publishedGuides.slice(0, 6).map((guide) => (
                  <a key={guide.id} href={normalizeHref(`/guides/${guide.slug}/`)} className="card" style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', textDecoration: 'none', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ height: 120, overflow: 'hidden', background: 'var(--color-bg-alt)' }}>
                      <img
                        src={guide.image_url && !guide.image_url.startsWith('http') ? guide.image_url : guideImage(guide.slug)}
                        alt={guide.title}
                        loading="lazy"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: 'var(--space-3)', flex: 1 }}>
                      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: '6px' }}>
                        <span className="badge" style={{ fontSize: 'var(--font-size-xs)' }}>{categoryLabels[guide.category] || guide.category}</span>
                        <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{guide.steps.length} steps</span>
                      </div>
                      <p style={{ margin: 0, fontWeight: 800, fontSize: 'var(--font-size-base)', color: 'var(--color-text)' }}>{guide.title}</p>
                      <p style={{ margin: '4px 0 0', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{shortText(guide.answer || guide.seo_keyword, 100)}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <section className="features-lead-section">
            <div className="section-title-row">
              <div>
                <span className="panel-kicker">Official-Source Guides</span>
                <h2>Start With Confirmed Systems</h2>
              </div>
              <span>{sourceBackedGuides.length} source-backed guides</span>
            </div>
            <div className="features-topic-grid">
              {sourceBackedGuides.map((guide) => (
              <a key={guide.id} href={normalizeHref(`/guides/${guide.slug}/`)} className="feature-hero">
                <span>{guide.data_status}</span>
                <h2>{guide.title}</h2>
                <p>
                  {guide.answer}
                </p>
                <div className="feature-read-time">{guide.steps.length} reviewed route checks</div>
              </a>
              ))}
            </div>
          </section>

          <section className="index-guide-panel">
            <div className="section-title-row">
              <div>
                <span className="panel-kicker">Recommended Paths</span>
                <h2>Choose the Guide Track That Fits Your Next Run</h2>
              </div>
              <a href="/tools/">Use planning tools</a>
            </div>
            <div className="index-guide-grid">
              {guideTracks.map((track) => (
                <div key={track.title} className="index-guide-card">
                  <strong>{track.title}</strong>
                  <p>{track.text}</p>
                  <div>
                    {track.links.length > 0 ? track.links.map((slug) => {
                      const guide = findGuide(slug)
                      if (!guide) return null
                      return (
                        <a key={slug} href={normalizeHref(`/guides/${guide.slug}/`)}>
                          {guide.title}
                        </a>
                      )
                    }) : (
                      <>
                        {track.title === 'Confirmed Systems' && (
                          <>
                            <a href="/official/gameplay-overview/">Gameplay overview</a>
                            <a href="/official/official-beginner-tips/">Official beginner tips</a>
                          </>
                        )}
                        {track.title === 'Verified Pokédex' && (
                          <>
                            <a href="/pokedex/">Browse the verified Pokédex</a>
                            <a href="/pokedex/?type=Water">Pokémon by type</a>
                          </>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      ) : null}

      <section className="guides-index-section">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">Full index</span>
            <h2>{isFirstPage ? 'Every Published Guide' : `Every Published Guide — Page ${hub.page}`}</h2>
          </div>
          <span>
            {hub.total} guides, {hub.pageCount} pages
          </span>
        </div>
        <div className="guides-grid">
          {hub.items.map((guide) => (
            <a key={guide.id} href={normalizeHref(`/guides/${guide.slug}/`)} className="card">
              <CreditedImage src={guide.image_url} alt={guide.image_alt} source={guide.image_source} sourceUrl={guide.image_source_url} licenseNote={guide.image_license_note} originalMedia={guide.image_original_media} rightsStatus={guide.image_rights_status} creditLink={false} fallbackSrc={guideImage(guide.slug)} fallbackAlt={`${guide.title} guide illustration`} />
              <div className="index-card-badges">
                <span className="badge">{categoryLabels[guide.category] || guide.category}</span>
                <span className="badge announcement">{guide.data_status}</span>
              </div>
              <h3 className="index-card-title">{guide.title}</h3>
              <p className="index-card-summary">{shortText(guide.answer || guide.seo_keyword, 135)}</p>
              <dl className="index-card-facts">
                <div>
                  <dt>Steps</dt>
                  <dd>{guide.steps.length} route checks</dd>
                </div>
                <div>
                  <dt>Setup</dt>
                  <dd>{shortText(guide.recommended_setup[0], 76)}</dd>
                </div>
                <div>
                  <dt>Watch For</dt>
                  <dd>{shortText(guide.common_mistakes?.[0] ?? '', 76)}</dd>
                </div>
              </dl>
            </a>
          ))}
        </div>
        <PaginationNav
          basePath="/guides"
          page={hub.page}
          pageCount={hub.pageCount}
          total={hub.total}
          itemLabel="guides"
        />
      </section>
    </main>
  )
}
