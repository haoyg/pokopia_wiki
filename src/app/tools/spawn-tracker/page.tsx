import { Metadata } from 'next'
import { PokemonSearch } from '@/components/tools/PokemonSearch'
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl } from '@/lib/site'
import { DataStatus } from '@/components/content/DataStatus'
import { noIndexMetadata } from '@/lib/indexing'
import { toolHabitats, toolPokemon, toolSpecialties, toolTypes } from '@/lib/toolData'
import { pokedexScope } from '@/lib/pokedexPublishing'

export const metadata: Metadata = {
  robots: noIndexMetadata,
  title: 'Pokopia Pokemon Tracker: Search the Verified Pokedex',
  description:
    'Search the source-checked Pokopia Pokedex by name, type, specialty, and habitat, and open the entry for every Pokemon that matches.',
  keywords: [
    'Pokopia pokemon tracker',
    'Pokopia pokemon search',
    'Pokopia pokedex filter',
    'Pokopia pokemon habitats',
    'Pokopia pokemon types',
  ],
  openGraph: {
    title: 'Pokopia Pokemon Tracker: Search the Verified Pokedex',
    description:
      'Search the source-checked Pokopia Pokedex by name, type, specialty, and habitat.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Pokemon Tracker: Search the Verified Pokedex',
    description:
      'Search the source-checked Pokopia Pokedex by name, type, specialty, and habitat.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: canonicalUrl('/tools/spawn-tracker'),
  },
}

const trackerFaqs = [
  {
    question: 'What does the Pokemon Tracker search?',
    answer:
      `It searches the ${pokedexScope.reviewed_here} reviewed Pokemon records in the source-checked Pokedex. You can filter by name, type, specialty, and habitat, and every result links to its Pokedex entry.`,
  },
  {
    question: 'Does the tracker show spawn windows, weather, or rarity?',
    answer:
      'No. No source publishes spawn windows, spawn rates, weather windows, or rarity tiers for Pokemon, so the tracker does not show them. The Pokedex records names, types, specialties, and the habitat each Pokemon uses.',
  },
  {
    question: 'Why is this tool called a spawn tracker?',
    answer:
      'It answers the question a tracker is used for: where a Pokemon is recorded. The earlier version of this page filtered an editorial dataset with invented spawn times, weather windows, and drop tables, so it was rebuilt on the reviewed Pokedex instead.',
  },
]

export default function SpawnTrackerPage() {
  return (
    <main className="page-shell tools-hub">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools/' },
          { name: 'Pokemon Tracker', url: '/tools/spawn-tracker/' },
        ]}
      />
      <FAQJsonLd faqs={trackerFaqs} title="Pokopia Pokemon Tracker" />

      <section className="tools-hub-hero">
        <div>
          <span className="tools-hub-kicker">Planning Tools</span>
          <h1>Pokopia Pokemon Tracker</h1>
          <p>
            Search the source-checked Pokédex. Filter the {pokedexScope.reviewed_here} reviewed
            Pokemon by name, type, specialty, and habitat, then open the entry for the one
            you are looking for.
          </p>
        </div>
      </section>

      <DataStatus
        status="Built on the source-checked Pokedex"
        note="The tracker reads the reviewed Pokemon records only. It does not show spawn windows, weather windows, rarity tiers, favourite foods, or drop tables, because no source publishes them."
        showPolicyLink
      />

      <PokemonSearch
        entries={toolPokemon}
        types={toolTypes}
        specialties={toolSpecialties}
        habitats={toolHabitats.map((habitat) => habitat.name)}
      />

      <section className="tool-next-steps">
        <h2>What this tracker cannot tell you</h2>
        <ul>
          <li>When a Pokemon appears, how often, or in what weather.</li>
          <li>Which rarity tier a Pokemon belongs to.</li>
          <li>What a Pokemon drops, or what food attracts it.</li>
        </ul>
        <p>
          Those details are not in any source, so they are not in the tool. The Pokedex
          entries and the source-backed guides carry what can be checked.
        </p>
        <div className="tool-pill-row">
          <a className="tool-pill" href="/pokedex/">
            Open the Pokedex
          </a>
          <a className="tool-pill" href="/guides/how-to-get-all-pokemon/">
            How to befriend every Pokemon
          </a>
          <a className="tool-pill" href="/tools/">
            All planning tools
          </a>
        </div>
      </section>
    </main>
  )
}
