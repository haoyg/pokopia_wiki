import Link from 'next/link'
import { BreadcrumbJsonLd, ItemListJsonLd } from '@/components/seo/JsonLd'
import { normalizeHref } from '@/lib/site'
import {
  habitatDetailsReviewedAt,
  habitatGroupOrder,
  publishedHabitatDetails,
} from '@/lib/habitatPublishing'
import { paginateHub } from '@/lib/pagination'
import { PaginationNav } from '@/components/content/PaginationNav'

const DESCRIPTION =
  'Every habitat in the community Pokopia Habitat Dex, with the items it is built from, the Pokémon recorded for it, their rarity and the times and weather the reference gives.'

const GROUP_LABELS: Record<string, string> = {
  main: 'Habitats',
  basin: 'Bubbly Basin habitats',
  dazzling: 'Dazzling habitats',
  event: 'Event habitats',
}

// The habitat index lists every habitat in the Habitat Dex, which is more
// than two hundred records. It is split into numbered pages, so each document
// carries one slice of the list.
export function HabitatIndex({ page }: { page: number }) {
  const habitats = publishedHabitatDetails
  const totalRecords = habitats.reduce((total, habitat) => total + habitat.pokemon_count, 0)
  const hub = paginateHub(habitats, page, '/habitat')
  const isFirstPage = hub.page === 1

  const present = new Set(habitats.map((habitat) => habitat.group))
  const groups = [
    ...habitatGroupOrder.filter((group) => present.has(group)),
    ...[...present].filter((group) => !habitatGroupOrder.includes(group)),
  ]
  // Only the groups that still have records on this page are printed, so a
  // group is never announced with an empty list underneath it.
  const pageGroups = groups.filter((group) => hub.items.some((habitat) => habitat.group === group))

  return (
    <main className="page-shell">
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Habitats', url: '/habitat/' },
          ...(isFirstPage ? [] : [{ name: `Page ${hub.page}`, url: `/habitat/page/${hub.page}/` }]),
        ]}
      />
      <ItemListJsonLd
        name={isFirstPage ? 'Pokopia Habitat List' : `Pokopia Habitat List — Page ${hub.page}`}
        description={DESCRIPTION}
        url={isFirstPage ? '/habitat/' : `/habitat/page/${hub.page}/`}
        items={hub.items.map((habitat) => ({
          name: habitat.name,
          url: `/habitat/${habitat.slug}/`,
        }))}
      />

      <section className="page-hero">
        <h1>{isFirstPage ? 'Pokopia Habitat List' : `Pokopia Habitat List — Page ${hub.page}`}</h1>
        <p>
          Every habitat in the community Habitat Dex, read from the habitat&rsquo;s own page on{' '}
          {habitatDetailsReviewedAt}. Each entry gives the items the habitat is built from, the
          Pokémon the reference records for it, the map locations it appears in, the rarity label
          the reference prints, and the times of day and weather it gives. No source publishes a
          spawn rate for these habitats, so none is shown.
        </p>
      </section>

      {isFirstPage ? (
        <section className="index-guide-panel">
          <div className="section-title-row">
            <div>
              <span className="panel-kicker">Coverage</span>
              <h2>What this index covers</h2>
            </div>
            <Link href="/pokedex/">Open the Pokédex</Link>
          </div>
          <div className="index-guide-grid">
            <div className="index-guide-card">
              <strong>Habitats</strong>
              <p>
                {habitats.length} habitats read from the Habitat Dex, in {groups.length} groups.
              </p>
            </div>
            <div className="index-guide-card">
              <strong>Pokémon records</strong>
              <p>
                {totalRecords} Pokémon entries across those habitats, each linking to its own
                Pokédex page.
              </p>
            </div>
            <div className="index-guide-card">
              <strong>Build requirements</strong>
              <p>
                The items and quantities the reference lists for each habitat, so you know what a
                habitat needs before you build it.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {pageGroups.map((group) => (
        <section key={group} className="habitat-index-group">
          <h2>{GROUP_LABELS[group] ?? `${group} habitats`}</h2>
          <div className="pokemon-grid">
            {hub.items
              .filter((habitat) => habitat.group === group)
              .map((habitat) => (
                <Link key={habitat.slug} href={normalizeHref(`/habitat/${habitat.slug}/`)} className="card">
                  <h3 className="index-card-title index-card-title-center">{habitat.name}</h3>
                  <p className="index-card-submeta">
                    {habitat.pokemon_count === 1
                      ? '1 Pokémon recorded'
                      : `${habitat.pokemon_count} Pokémon recorded`}
                  </p>
                  <p className="index-card-summary">
                    {habitat.requirements.length > 0
                      ? `Built from ${habitat.requirements
                          .map((requirement) => `${requirement.quantity} ${requirement.item}`)
                          .join(', ')}.`
                      : 'No build requirement recorded.'}
                  </p>
                </Link>
              ))}
          </div>
        </section>
      ))}

      <PaginationNav
        basePath="/habitat"
        page={hub.page}
        pageCount={hub.pageCount}
        total={hub.total}
        itemLabel="habitats"
      />

      <section className="index-guide-panel">
        <h2>How to use these records</h2>
        <p>
          The <Link href="/guides/habitats-building/">habitats guide</Link> explains how a habitat is
          placed in the world and what the game asks of a build. The{' '}
          <Link href="/tools/habitat-planner/">habitat planner</Link> looks up the Pokémon recorded
          for each habitat, and the <Link href="/tools/spawn-tracker/">Pokémon tracker</Link> searches
          the same reviewed roster these records are built from.
        </p>
      </section>
    </main>
  )
}
