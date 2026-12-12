import { Metadata } from 'next'
import { habitatRecords } from '@/lib/databaseRecords'
import { canonicalUrl } from '@/lib/site'
import { noIndexMetadata } from '@/lib/indexing'
import { MediaReviewPlaceholder } from '@/components/media/MediaReviewPlaceholder'
import { DataStatus } from '@/components/content/DataStatus'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'

export const metadata: Metadata = {
  title: 'Pokopia Habitat List',
  description:
    'Every habitat name used by the source-checked Pokopia Pokedex, with the Pokemon recorded for each one.',
  keywords: [
    'Pokopia habitats',
    'Pokopia habitat list',
    'Pokopia habitat map',
    'Pokopia best habitat',
  ],
  openGraph: {
    title: 'Pokopia Habitat List',
    description:
      'Every habitat name used by the source-checked Pokopia Pokedex, with the Pokemon recorded for each one.',
    images: ['/og-image.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Habitat List',
    description:
      'Every habitat name used by the source-checked Pokopia Pokedex, with the Pokemon recorded for each one.',
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: canonicalUrl('/wiki/habitat'),
  },
  robots: noIndexMetadata,
}

export default function HabitatPage() {
  const habitats = [...habitatRecords].sort((a, b) => a.name.localeCompare(b.name))
  const withPokemon = habitats.filter((habitat) => habitat.pokemon_slugs.length > 0)
  const totalRecords = habitats.reduce((total, habitat) => total + habitat.pokemon_slugs.length, 0)

  return (
    <main className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Habitats', url: '/wiki/habitat/' },
        ]}
      />
      <ItemListJsonLd
        name="Pokopia Habitat List"
        description="Habitat names used by the source-checked Pokopia Pokedex, with the Pokemon recorded for each one."
        url="/wiki/habitat/"
        items={habitats.map((habitat) => ({
          name: habitat.name,
          url: `/wiki/habitat/${habitat.id}/`,
        }))}
      />
      <section className="page-hero">
        <h1>Pokopia Habitat List</h1>
        <p>
          Every habitat name used by the source-checked Pokédex, with the Pokémon that are
          recorded for it. Nothing on this page is an editorial difficulty rating, spawn
          window, or route plan, because no source publishes those.
        </p>
      </section>

      <DataStatus
        status="Community habitat names, source-checked Pokémon lists"
        note="The habitat names come from the community Pokopia habitat index that the credited images belong to. The Pokémon lists come from the source-checked Pokédex. No source publishes spawn windows, weather windows, difficulty ratings, unlock conditions, or route notes for these habitats, so this index does not show any."
        showPolicyLink
      />

      <section className="index-guide-panel">
        <div className="section-title-row">
          <div>
            <span className="panel-kicker">Coverage</span>
            <h2>What this index covers</h2>
          </div>
          <a href="/pokedex/">Open the Pokédex</a>
        </div>
        <div className="index-guide-grid">
          <div className="index-guide-card">
            <strong>Habitats</strong>
            <p>{habitats.length} habitat names from the community habitat index.</p>
          </div>
          <div className="index-guide-card">
            <strong>Matched to the Pokédex</strong>
            <p>
              {withPokemon.length} of them carry a Pokémon list from the source-checked
              Pokédex.
            </p>
          </div>
          <div className="index-guide-card">
            <strong>Pokémon records</strong>
            <p>
              {totalRecords} Pokémon records across those habitats, each linking to its
              Pokédex page.
            </p>
          </div>
        </div>
      </section>

      <div className="pokemon-grid">
        {habitats.map((habitat) => (
          <a key={habitat.id} href={`/wiki/habitat/${habitat.id}/`} className="card">
            <MediaReviewPlaceholder label="Habitat media pending review" />
            <h3 className="index-card-title index-card-title-center">{habitat.name}</h3>
            <p className="index-card-submeta">
              {habitat.pokemon_slugs.length > 0
                ? `${habitat.pokemon_slugs.length} Pokémon in the verified Pokédex`
                : 'No Pokédex record uses this name'}
            </p>
            <p className="index-card-summary">{habitat.description}</p>
          </a>
        ))}
      </div>
    </main>
  )
}
