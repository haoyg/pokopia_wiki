import { Metadata } from 'next'
import { HabitatBrowser } from '@/components/tools/HabitatBrowser'
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl } from '@/lib/site'
import { DataStatus } from '@/components/content/DataStatus'
import { noIndexMetadata } from '@/lib/indexing'
import { toolHabitats, toolPokemon } from '@/lib/toolData'

export const metadata: Metadata = {
  robots: noIndexMetadata,
  title: 'Pokopia Habitat Planner: Find the Pokemon in Each Habitat',
  description:
    'Pick a habitat in the source-checked Pokopia Pokedex and see the Pokemon recorded for it, or search a Pokemon to find the habitats it uses.',
  keywords: [
    'Pokopia habitat planner',
    'Pokopia habitat list',
    'Pokopia habitat Pokemon',
    'Pokopia habitat dex',
  ],
  openGraph: {
    title: 'Pokopia Habitat Planner: Find the Pokemon in Each Habitat',
    description:
      'Pick a habitat in the source-checked Pokopia Pokedex and see the Pokemon recorded for it.',
    images: ['/og-image.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Habitat Planner: Find the Pokemon in Each Habitat',
    description:
      'Pick a habitat in the source-checked Pokopia Pokedex and see the Pokemon recorded for it.',
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: canonicalUrl('/tools/habitat-planner'),
  },
}

const plannerFaqs = [
  {
    question: 'How does the Habitat Planner choose a route?',
    answer:
      'It does not choose a route. It reads the habitat each reviewed Pokemon is recorded in, so you can pick a Pokemon and see where it is recorded, or pick a habitat and see the Pokemon there.',
  },
  {
    question: 'Does the planner show unlock conditions, difficulty, or weather windows?',
    answer:
      'No. No source publishes unlock conditions, difficulty ratings, or weather windows for these habitats, so the planner does not show them.',
  },
  {
    question: 'Where does the habitat data come from?',
    answer:
      'From the community Habitat Dex, which gives the items each habitat is built from and the Pokemon recorded for it. The habitat pages under /habitat/ carry the same records.',
  },
]

export default function HabitatPlannerPage() {
  return (
    <main className="page-shell tools-hub">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools/' },
          { name: 'Habitat Planner', url: '/tools/habitat-planner/' },
        ]}
      />
      <FAQJsonLd faqs={plannerFaqs} title="Pokopia Habitat Planner" />

      <section className="tools-hub-hero">
        <div>
          <span className="tools-hub-kicker">Planning Tools</span>
          <h1>Pokopia Habitat Planner</h1>
          <p>
            Pick a habitat and see the Pokemon the source-checked Pokedex records for it,
            or search for a Pokemon and see the habitats it uses.
          </p>
        </div>
      </section>

      <DataStatus
        status="Built on the source-checked Pokedex"
        note="The planner reads the reviewed Pokemon records only. It does not show unlock conditions, difficulty ratings, weather windows, spawn rates, or route notes, because no source publishes them."
        showPolicyLink
      />

      <HabitatBrowser entries={toolPokemon} habitats={toolHabitats} />

      <section className="tool-next-steps">
        <h2>Plan the visit with the guides</h2>
        <p>
          The planner tells you which habitat a Pokemon is recorded in. The guides cover
          what to do once you are there.
        </p>
        <div className="tool-pill-row">
          <a className="tool-pill" href="/guides/habitats-building/">
            Build a Pokemon habitat
          </a>
          <a className="tool-pill" href="/guides/pokedex-and-habitat-dex-guide/">
            The Pokedex and Habitat Dex
          </a>
          <a className="tool-pill" href="/habitat/">
            Habitat index
          </a>
          <a className="tool-pill" href="/tools/">
            All planning tools
          </a>
        </div>
      </section>
    </main>
  )
}
