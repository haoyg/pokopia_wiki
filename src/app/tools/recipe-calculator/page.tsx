import { Metadata } from 'next'
import { TickList } from '@/components/tools/TickList'
import { BreadcrumbJsonLd, FAQJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl } from '@/lib/site'
import { DataStatus } from '@/components/content/DataStatus'
import { noIndexMetadata } from '@/lib/indexing'
import { isIndexableGuide } from '@/lib/indexing'
import guidesData from '@/data/guides.json'

export const metadata: Metadata = {
  robots: noIndexMetadata,
  title: 'Pokopia Crafting Checklist: Track the Items You Have Made',
  description:
    'Tick off the Pokopia items you have crafted against the source-checked crafting guides, and open the guide for each one.',
  keywords: [
    'Pokopia crafting checklist',
    'Pokopia recipe calculator',
    'Pokopia item checklist',
    'Pokopia crafting guide',
  ],
  openGraph: {
    title: 'Pokopia Crafting Checklist: Track the Items You Have Made',
    description:
      'Tick off the Pokopia items you have crafted against the source-checked crafting guides.',
    images: ['/og-image.svg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Crafting Checklist: Track the Items You Have Made',
    description:
      'Tick off the Pokopia items you have crafted against the source-checked crafting guides.',
    images: ['/og-image.svg'],
  },
  alternates: {
    canonical: canonicalUrl('/tools/recipe-calculator'),
  },
}

// The crafting guides this checklist points at. Every one of them is a
// published guide, so the checklist can never point at a recipe table that
// has not been checked.
const CRAFTING_GUIDE_SLUGS = [
  'how-to-craft-all-recipes',
  'cooking-guide',
  'materials-crops-cooking-guide',
  'how-to-get-glass',
  'how-to-get-paper',
  'how-to-get-paint',
  'how-to-get-lumber',
  'how-to-get-copper-ore',
  'how-to-make-concrete',
  'squishy-clay',
  'smooth-rock',
  'stardust-guide',
  'ancient-items-guide',
  'how-to-get-ice',
  'how-to-make-bubbly-basin-habitat-warmer',
  'smoothie-guide',
  'dry-flavors-guide',
]

const craftingFaqs = [
  {
    question: 'Does this page calculate recipes?',
    answer:
      'No. It is a checklist of the crafting guides on this site. Tick an item you have made and the guide for that item is one click away.',
  },
  {
    question: 'Why is there no ingredient table or buff list?',
    answer:
      'The earlier version of this page compared recipes with invented buffs, effect durations, rarity tiers, and ingredient values. Pokopia has no buff recipes, and no source publishes an ingredient table, so that data was removed.',
  },
  {
    question: 'Is my checklist saved on the site?',
    answer:
      'No. Your ticks are stored in your own browser and are never sent to the site.',
  },
]

export default function RecipeCalculatorPage() {
  const craftingGuides = guidesData.filter(
    (guide) => CRAFTING_GUIDE_SLUGS.includes(guide.slug) && isIndexableGuide(guide),
  )

  const items = craftingGuides.map((guide) => ({
    id: guide.slug,
    label: guide.title.replace(/^.*?:\s*/, ''),
    meta: guide.answer,
    href: `/guides/${guide.slug}/`,
  }))

  return (
    <main className="page-shell tools-hub">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools/' },
          { name: 'Crafting Checklist', url: '/tools/recipe-calculator/' },
        ]}
      />
      <FAQJsonLd faqs={craftingFaqs} title="Pokopia Crafting Checklist" />

      <section className="tools-hub-hero">
        <div>
          <span className="tools-hub-kicker">Planning Tools</span>
          <h1>Pokopia Crafting Checklist</h1>
          <p>
            Tick off the items you have made. Every row links to the checked guide for
            that item, and your ticks stay in this browser.
          </p>
        </div>
      </section>

      <DataStatus
        status="Built from the published crafting guides"
        note="This checklist lists the crafting guides on this site. It does not show ingredient tables, buff effects, effect durations, or rarity tiers, because no source publishes them."
        showPolicyLink
      />

      <TickList
        storageKey="pokopia-crafting-checklist"
        items={items}
        progressLabel="items crafted"
        emptyNote="No crafting guide matches that filter."
      />

      <section className="tool-next-steps">
        <h2>Where to go next</h2>
        <div className="tool-pill-row">
          <a className="tool-pill" href="/guides/how-to-craft-all-recipes/">
            How to craft every item
          </a>
          <a className="tool-pill" href="/guides/materials-crops-cooking-guide/">
            Materials, crops, and cooking
          </a>
          <a className="tool-pill" href="/tools/">
            All planning tools
          </a>
        </div>
      </section>
    </main>
  )
}
