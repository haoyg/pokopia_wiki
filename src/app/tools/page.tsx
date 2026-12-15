import { Metadata } from 'next'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'
import { DataStatus } from '@/components/content/DataStatus'
import { noIndexMetadata } from '@/lib/indexing'
import { pokedexScope } from '@/lib/pokedexPublishing'

export const metadata: Metadata = {
  robots: noIndexMetadata,
  title: 'Pokopia Tools: Pokedex Search, Habitat Planner, Checklists',
  description:
    'Planning tools built on the source-checked Pokopia Pokedex: search Pokemon, find the habitat a Pokemon uses, and track what you have made.',
  keywords: [
    'Pokopia tools',
    'Pokopia pokedex search',
    'Pokopia habitat planner',
    'Pokopia collection checklist',
    'Pokopia crafting checklist',
  ],
  openGraph: {
    title: 'Pokopia Tools: Pokedex Search, Habitat Planner, Checklists',
    description:
      'Planning tools built on the source-checked Pokopia Pokedex: search Pokemon, find the habitat a Pokemon uses, and track what you have made.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Tools: Pokedex Search, Habitat Planner, Checklists',
    description:
      'Planning tools built on the source-checked Pokopia Pokedex: search Pokemon, find the habitat a Pokemon uses, and track what you have made.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: canonicalUrl('/tools'),
  },
}

const primaryTools = [
  {
    href: '/tools/spawn-tracker/',
    label: 'Pokemon Tracker',
    status: 'Pokedex search',
    summary:
      `Search the ${pokedexScope.reviewed_here} reviewed Pokemon records by name, type, specialty, and habitat, then open the entry for the one you want.`,
    outputs: ['Name search', 'Type filter', 'Specialty filter', 'Habitat filter'],
    connects: ['Pokedex', 'Guides'],
  },
  {
    href: '/tools/habitat-planner/',
    label: 'Habitat Planner',
    status: 'Habitat lookup',
    summary:
      'Pick a habitat to see the Pokemon recorded for it, or search a Pokemon to see the habitats it uses.',
    outputs: ['Habitat roster', 'Pokemon habitats', 'Pokedex links'],
    connects: ['Pokedex', 'Habitat index', 'Guides'],
  },
]

const supportTools = [
  {
    href: '/tools/team-builder/',
    label: 'Collection Checklist',
    status: 'Progress checklist',
    summary:
      'Tick off the Pokemon you have befriended against the reviewed Pokedex, and see what is still missing.',
    connects: ['Pokedex', 'Guides'],
  },
  {
    href: '/tools/recipe-calculator/',
    label: 'Crafting Checklist',
    status: 'Progress checklist',
    summary:
      'Tick off the items you have crafted, with a link to the checked guide for each one.',
    connects: ['Crafting guides', 'Materials'],
  },
]

const verificationLinks = [
  {
    href: '/official/gameplay-overview/',
    label: 'Gameplay Overview',
    text: 'Check confirmed crafting, building, movement, weather, and town systems before planning a route.',
  },
  {
    href: '/official/official-beginner-tips/',
    label: 'Official Beginner Tips',
    text: 'Verify PC, storage, requests, Dex filters, and food-powered move context before using a tool result.',
  },
  {
    href: '/official/multiplayer-gameshare-cloud-island/',
    label: 'Multiplayer and GameShare',
    text: 'Confirm visitor, co-building, GameShare, and Cloud Island boundaries before planning a shared project.',
  },
]

export default function ToolsPage() {
  const allTools = [...primaryTools, ...supportTools]

  return (
    <main className="page-shell tools-hub">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools/' },
        ]}
      />
      <ItemListJsonLd
        name="Pokopia Tools"
        description="Planning tools built on the source-checked Pokopia Pokedex."
        url="/tools/"
        items={allTools.map((tool) => ({
          name: tool.label,
          url: tool.href,
        }))}
      />
      <section className="tools-hub-hero">
        <div>
          <span className="tools-hub-kicker">Planning Tools</span>
          <h1>Pokopia Tools</h1>
          <p>
            Every tool here reads the source-checked Pokédex, and nothing else. Find a
            Pokémon, find the habitat it is recorded in, and track what you have made.
          </p>
        </div>
        <div className="tools-hub-panel" aria-label="Tools summary">
          <strong>What the tools read</strong>
          <ol>
            <li>{pokedexScope.reviewed_here} reviewed Pokémon records with types, specialties, and habitats.</li>
            <li>Published crafting guides that carry their own sources.</li>
            <li>Nothing else - no invented spawn windows, buffs, drops, or roles.</li>
          </ol>
        </div>
      </section>

      <DataStatus
        status="Tools built on the source-checked Pokedex"
        note="The earlier versions of these tools filtered an editorial dataset with invented spawn windows, weather windows, rarity tiers, drop tables, buff recipes, and combat roles. That data was retired. The tools now read the reviewed Pokédex and the published guides, and they say plainly when a value is not published anywhere."
        showPolicyLink
      />

      <section className="tools-hub-section">
        <div className="tools-section-heading">
          <span>Core Tools</span>
          <h2>Lookup and Planning</h2>
        </div>

        <div className="tools-feature-grid">
          {primaryTools.map((tool) => (
            <a key={tool.href} href={normalizeHref(tool.href)} className="tool-feature-card">
              <div className="tool-feature-topline">
                <span>{tool.status}</span>
                <strong>{tool.label}</strong>
              </div>
              <p>{tool.summary}</p>
              <div className="tool-chip-row" aria-label={`${tool.label} outputs`}>
                {tool.outputs.map((output) => (
                  <span key={output}>{output}</span>
                ))}
              </div>
              <div className="tool-connects">
                <small>Connects</small>
                <div>
                  {tool.connects.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="tools-hub-section tools-support-section">
        <div className="tools-section-heading">
          <span>Checklists</span>
          <h2>Track Your Progress</h2>
        </div>

        <div className="tools-support-grid">
          {supportTools.map((tool) => (
            <a key={tool.href} href={normalizeHref(tool.href)} className="tool-support-card">
              <div>
                <span>{tool.status}</span>
                <h3>{tool.label}</h3>
                <p>{tool.summary}</p>
              </div>
              <div className="tool-chip-row">
                {tool.connects.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="tools-hub-section tools-workflow">
        <div className="tools-section-heading">
          <span>Verify First</span>
          <h2>Official Context for Tool Results</h2>
        </div>
        <div className="tools-workflow-grid">
          {verificationLinks.map((item) => (
            <div key={item.href}>
              <strong>{item.label}</strong>
              <p>{item.text}</p>
              <a href={normalizeHref(item.href)}>Open official context</a>
            </div>
          ))}
        </div>
      </section>

      <section className="tools-hub-section tools-workflow">
        <div className="tools-section-heading">
          <span>Workflow</span>
          <h2>Best Starting Points</h2>
        </div>
        <div className="tools-workflow-grid">
          <div>
            <strong>Looking for a Pokemon</strong>
            <p>Start with the Pokemon Tracker, filter by type or habitat, and open the entry.</p>
          </div>
          <div>
            <strong>Heading somewhere new</strong>
            <p>Start with the Habitat Planner to see which Pokemon are recorded there.</p>
          </div>
          <div>
            <strong>Working through a checklist</strong>
            <p>Start with the Collection Checklist or the Crafting Checklist and tick items off.</p>
          </div>
        </div>
      </section>

      <section className="tools-hub-section tools-workflow">
        <div className="tools-section-heading">
          <span>Source Review</span>
          <h2>How Tool Results Should Be Read</h2>
        </div>
        <div className="tools-workflow-grid">
          <div>
            <strong>Data basis</strong>
            <p>Tool outputs come from the reviewed Pokédex and the published guides on this site, not from live official game APIs.</p>
          </div>
          <div>
            <strong>Use limits</strong>
            <p>The Pokédex records which habitat a Pokémon uses. It does not record when it appears, how often, or what it drops.</p>
          </div>
          <div>
            <strong>Recheck trigger</strong>
            <p>Recheck the tools after an official update or a source-checked guide is corrected.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
