import { Metadata } from 'next'
import { TickList } from '@/components/tools/TickList'
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl } from '@/lib/site'
import { DataStatus } from '@/components/content/DataStatus'
import { noIndexMetadata } from '@/lib/indexing'
import { toolPokemon } from '@/lib/toolData'
import { pokedexNumberShort, pokedexScope } from '@/lib/pokedexPublishing'

export const metadata: Metadata = {
  robots: noIndexMetadata,
  title: 'Pokopia Collection Checklist: Track the Pokemon You Have Befriended',
  description:
    'Tick off the Pokemon you have befriended against the source-checked Pokopia Pokedex, and see what is still missing.',
  keywords: [
    'Pokopia collection checklist',
    'Pokopia team builder',
    'Pokopia pokedex checklist',
    'Pokopia befriended Pokemon list',
  ],
  openGraph: {
    title: 'Pokopia Collection Checklist: Track the Pokemon You Have Befriended',
    description:
      'Tick off the Pokemon you have befriended against the source-checked Pokopia Pokedex.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Collection Checklist: Track the Pokemon You Have Befriended',
    description:
      'Tick off the Pokemon you have befriended against the source-checked Pokopia Pokedex.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: canonicalUrl('/tools/team-builder'),
  },
}

const checklistFaqs = [
  {
    question: 'What does this checklist track?',
    answer:
      `It tracks the Pokemon you have befriended, against the ${pokedexScope.reviewed_here} reviewed Pokemon records in the source-checked Pokedex. Tick a name and it is marked as done.`,
  },
  {
    question: 'Why is there no battle team, role, or type-coverage scoring?',
    answer:
      'Pokemon Pokopia has no combat and no role system, so the earlier version of this page - which drafted a four-role battle team with Tank, Attacker, Assassin and Support - was built on mechanics the game does not have. The tool was rebuilt as a collection checklist instead.',
  },
  {
    question: 'Is my checklist saved on the site?',
    answer:
      'No. Your ticks are stored in your own browser and are never sent to the site. Clearing the list, or clearing browser storage, removes them.',
  },
]

export default function TeamBuilderPage() {
  const items = toolPokemon.map((entry) => ({
    id: entry.slug,
    label: `${pokedexNumberShort(entry)} ${entry.name}`,
    meta: `${entry.types.join(' / ')}${entry.specialties.length > 0 ? ` · ${entry.specialties.join(' / ')}` : ''}`,
    href: entry.href,
  }))

  return (
    <main className="page-shell tools-hub">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools/' },
          { name: 'Collection Checklist', url: '/tools/team-builder/' },
        ]}
      />
      <FAQJsonLd faqs={checklistFaqs} title="Pokopia Collection Checklist" />

      <section className="tools-hub-hero">
        <div>
          <span className="tools-hub-kicker">Planning Tools</span>
          <h1>Pokopia Collection Checklist</h1>
          <p>
            Tick off the Pokemon you have befriended. The list is the source-checked
            Pokedex, and your ticks stay in this browser.
          </p>
        </div>
      </section>

      <DataStatus
        status="Built on the source-checked Pokedex"
        note="The checklist reads the reviewed Pokemon records only, and it keeps no data on the site. It does not score teams, roles, or type coverage, because Pokemon Pokopia has no combat and no role system."
        showPolicyLink
      />

      <TickList
        storageKey="pokopia-collection-checklist"
        items={items}
        progressLabel="Pokemon befriended"
        emptyNote="No Pokemon match that filter."
      />

      <section className="tool-next-steps">
        <h2>Where to go next</h2>
        <div className="tool-pill-row">
          <a className="tool-pill" href="/guides/how-to-get-all-pokemon/">
            How to befriend every Pokemon
          </a>
          <a className="tool-pill" href="/pokedex/">
            Open the Pokedex
          </a>
          <a className="tool-pill" href="/tools/spawn-tracker/">
            Search the Pokedex
          </a>
          <a className="tool-pill" href="/tools/">
            All planning tools
          </a>
        </div>
      </section>
    </main>
  )
}
