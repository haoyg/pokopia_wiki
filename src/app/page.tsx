import type { Metadata } from 'next'
import { pokedexRoster, pokedexScope } from '@/lib/pokedexPublishing'
import pokedexImageManifest from '@/data/pokedex-image-manifest.json'
import { publishedHabitatDetails, habitatImageFor } from '@/lib/habitatPublishing'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { WebPageJsonLd } from '@/components/seo/JsonLd'
import { HeroBackground } from '@/components/HeroBackground'
import { ResponsiveImage } from '@/components/media/ResponsiveImage'
import { pokedexEntryHref, pokedexNumberShort } from '@/lib/pokedexPublishing'
import guidesData from '@/data/guides.json'
import { isIndexableGuide } from '@/lib/indexing'

// The habitats read from the community Habitat Dex, the ones with the most
// Pokémon recorded for them.
const topHabitats = [...publishedHabitatDetails]
  .sort((a, b) => b.pokemon_count - a.pokemon_count)
  .slice(0, 6)
const publishedGuides = guidesData.filter(isIndexableGuide)

const pokedexImageBySlug = new Map(
  pokedexImageManifest.images.map((image) => [image.slug, image]),
)

const featuredPokemonSlugs = [
  'pikachu',
  'snorlax',
  'toxtricity',
  'kyogre',
  'lugia',
  'ho-oh',
  'mewtwo',
  'mew',
]

const featuredPokemon = featuredPokemonSlugs.flatMap((slug) => {
  const pokemon = pokedexRoster.find((entry) => entry.slug === slug)
  const image = pokedexImageBySlug.get(slug)
  return pokemon && image ? [{ pokemon, image }] : []
})

function featuredPokemonHref(slug: string) {
  return pokedexEntryHref(slug)
}

export const metadata: Metadata = {
  title: 'Pokopia Wiki — Official Info and Source-Checked Guides | Pokopia Cloud',
  description:
    'An independent Pokopia wiki focused on official information, cited updates, and source-checked guides. Unverified database records are withheld from search.',
  keywords: [
    'pokopia wiki',
    'pokopia guide',
    'pokopia pokemon',
    'pokopia database',
    'pokopia habitats',
    'pokopia recipes',
    'pokopia tools',
  ],
  openGraph: {
    title: 'Pokopia Wiki — Official Info and Source-Checked Guides',
    description:
      'Official information, cited updates, and source-checked Pokopia guides.',
    images: ['/og-image.svg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Wiki — Official Info and Source-Checked Guides',
    description:
      'Official information, cited updates, and source-checked Pokopia guides.',
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: canonicalUrl('/'),
  },
}

const portalSections = [
  {
    href: '/pokedex/',
    label: 'Verified Pokédex',
    description: `Browse all ${pokedexScope.reviewed_here} reviewed Pokémon across the base game, Bubbly Basin, Dazzling Decorations and event lists, with cross-checked types, forms, specialties, habitats, and unlock methods.`,
    tags: ['Reviewed entries', 'Source policy'],
    tagHrefs: ['/pokedex/', '/source-policy/'],
  },
  {
    href: '/guides/',
    label: 'Source-Backed Guides',
    description: 'Route guides written for this site, each one listing the Nintendo or Pokemon source page it rests on.',
    tags: ['Published guides', 'Editorial policy'],
    tagHrefs: ['/guides/', '/editorial-policy/'],
  },
  {
    href: '/tags/',
    label: 'Types and Specialties',
    description: 'Browse the Pokédex by type or by specialty, using the counts from the reviewed records instead of invented rarity tiers.',
    tags: ['Type lists', 'Specialty lists'],
    tagHrefs: ['/tags/', '/tier-list/'],
  },
]

const featuredGuides = [
  {
    href: '/official/official-beginner-tips/',
    label: 'Official Beginner Tips',
    description: 'A cited roundup of beginner information published through official Pokopia channels.',
    image: '/images/guides/pokopia-official-2.png',
  },
  {
    href: '/official/gameplay-overview/',
    label: 'Confirmed Gameplay Overview',
    description: 'Review confirmed systems and follow each claim back to its published source.',
    image: '/images/guides/pokopia-official-5.png',
  },
  {
    href: '/official/release-date-platform-price/',
    label: 'Release and Platform Details',
    description: 'Source-linked release, platform, and availability information.',
    image: '/images/guides/pokopia-official-1.png',
  },
  {
    href: '/news/',
    label: 'News and Source Updates',
    description: 'Follow official announcements, trailers, and dated source roundups.',
    image: '/images/guides/pokopia-official-6.png',
  },
]

const quickLinks = [
  { href: '/official/official-beginner-tips/', label: 'New to Pokopia? Start here' },
  { href: '/official/gameplay-overview/', label: 'Review confirmed gameplay' },
  { href: '/guides/', label: 'Read source-backed guides' },
  { href: '/tags/', label: 'Browse Pokemon by type and specialty' },
  { href: '/tier-list/', label: 'Open the priority index' },
  { href: '/official/release-date-platform-price/', label: 'Check release information' },
  { href: '/official/multiplayer-gameshare-cloud-island/', label: 'Understand multiplayer' },
  { href: '/source-policy/', label: 'How claims are verified' },
  { href: '/news/', label: 'Follow official updates' },
]

export default function HomePage() {
  return (
    <main>
      <WebPageJsonLd
        type="WebPage"
        name="Pokopia Wiki — Official Info and Source-Checked Guides"
        description="Official information, cited updates, and source-checked Pokopia guides."
        url="/"
        dateModified="2026-11-05"
      />

      {/* Portal hero */}
      <section className="hero">
        <HeroBackground />
        <div className="hero-inner">
          <span className="hero-kicker">Independent Pokopia Reference</span>
          <h1>Pokopia Wiki with Sources First</h1>
          <p>Official information and source-checked guides, with unverified database pages kept out of search.</p>
          <div className="hero-actions">
            <a href="/pokedex/">Browse Verified Pokédex</a>
            <a href="/news/">Read Updates</a>
            <a href="/source-policy/">Review Sources</a>
          </div>
        </div>
      </section>

      {/* Portal main sections */}
      <section className="home-explore">
        <div className="home-explore-grid">
          {portalSections.map((section) => (
            <div key={section.href} className="home-explore-card">
              <a href={normalizeHref(section.href)}>
                <strong>{section.label}</strong>
                <p>{section.description}</p>
              </a>
              <div>
                {section.tags.map((tag, i) => (
                  <a key={tag} href={normalizeHref(section.tagHrefs[i])}>{tag}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured guides strip */}
      <section className="route-board">
        <div className="route-board-grid">
          {featuredGuides.map((guide) => (
            <a key={guide.href} href={normalizeHref(guide.href)} className="route-card">
              <div className="card-cover">
                <ResponsiveImage src={guide.image} alt="" sizes="(max-width: 640px) 100vw, 275px" />
              </div>
              <h3>{guide.label}</h3>
              <p>{guide.description}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Published guides strip */}
      {publishedGuides.length > 0 ? (
        <section className="home-section-inner" style={{ padding: 'var(--space-6) 0' }}>
          <div className="home-section-heading">
            <div>
              <p>Guides</p>
              <h2>Source-Backed Guides</h2>
            </div>
            <a href="/guides/">Browse all {publishedGuides.length} guides →</a>
          </div>
          <div className="home-pokedex-grid">
            {publishedGuides.slice(0, 6).map((guide) => (
              <a key={guide.id} href={normalizeHref(`/guides/${guide.slug}/`)} className="home-pokemon-card">
                <span className="home-pokemon-copy">
                  <small>{guide.data_status}</small>
                  <strong>{guide.title}</strong>
                  <span>{guide.answer}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      {/* Featured Pokemon strip */}
      <section className="home-pokedex-showcase">
        <div className="home-section-inner">
          <div className="home-section-heading">
            <div>
              <p>Database</p>
              <h2>Verified Pokédex</h2>
            </div>
            <a href="/pokedex/">Browse all {pokedexScope.reviewed_here} entries →</a>
          </div>
          <div className="home-pokedex-grid">
            {featuredPokemon.map(({ pokemon, image }) => (
              <a key={pokemon.slug} href={normalizeHref(featuredPokemonHref(pokemon.slug))} className="home-pokemon-card">
                <span className="home-pokemon-art">
                  <img
                    src={image.image_url}
                    alt={image.image_alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="home-pokemon-copy">
                  <small>{pokedexNumberShort(pokemon)}</small>
                  <strong>{pokemon.name}</strong>
                  <span>{pokemon.types.join(' / ')}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Habitats read from the community Habitat Dex. Each one links to its
          own page, which carries the build requirement and the Pokemon the
          reference records for it. */}
      {publishedHabitatDetails.length > 0 ? <section style={{ padding: 'var(--space-6) 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 var(--space-4)' }}>
          <div style={{ marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ color: 'var(--color-secondary)', fontWeight: 800, textTransform: 'uppercase', fontSize: 'var(--font-size-xs)', margin: 0 }}>Habitats</p>
              <h2 style={{ margin: '4px 0 0', fontSize: 'var(--font-size-xl)', fontWeight: 900 }}>{publishedHabitatDetails.length} recorded habitats</h2>
            </div>
            <a href="/habitat/" style={{ color: 'var(--color-secondary)', fontWeight: 800, fontSize: 'var(--font-size-sm)' }}>Habitat index →</a>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 'var(--space-3)' }}>
            {topHabitats.map((hab) => {
              const image = habitatImageFor(hab.slug)
              return (
                <a key={hab.slug} href={normalizeHref(`/habitat/${hab.slug}/`)} className="card" style={{ background: 'var(--color-bg-card)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-3)', boxShadow: 'var(--shadow-sm)', display: 'block' }}>
                  {image ? (
                    <img src={image.image_url} alt={image.image_alt} width={image.width} height={image.height} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-2)' }} />
                  ) : null}
                  <p style={{ margin: 0, fontWeight: 800, fontSize: 'var(--font-size-base)', color: 'var(--color-text)' }}>{hab.name}</p>
                  <p style={{ margin: '4px 0 0', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                    {hab.pokemon_count} Pokemon recorded for this habitat
                  </p>
                </a>
              )
            })}
          </div>
          <p style={{ margin: 'var(--space-3) 0 0', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
            Each habitat page gives the items it is built from and the Pokemon the reference
            records for it. No source publishes spawn rates, difficulty ratings, unlock
            conditions or route notes, so those fields are not shown.
          </p>
        </div>
      </section> : null}

      {/* Quick links by goal */}
      <section>
        <div className="wiki-panel">
          <div className="wiki-panel-title">
            <h2>Start Here — Choose Your Goal</h2>
          </div>
          <div className="pill-list">
            {quickLinks.map((link) => (
              <a key={link.href} href={normalizeHref(link.href)}>{link.label}</a>
            ))}
          </div>
        </div>
      </section>

      {/* Source policy note */}
      <section>
        <div className="official-context">
          <div>
            <span className="official-context-label">Source Policy</span>
            <h2>What&apos;s confirmed vs. editorial</h2>
            <p>Every page distinguishes confirmed information (official posts, patch notes) from editorial guidance (route recommendations, build suggestions). Look for the Official badge on source-verified content.</p>
          </div>
          <div className="official-context-links">
            <a href="/source-policy/">Source policy</a>
            <a href="/editorial-policy/">Editorial policy</a>
            <a href="/corrections/">Submit a correction</a>
          </div>
        </div>
      </section>
    </main>
  )
}
