import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import imageManifest from '@/data/pokedex-image-manifest.json'
import pokedex from '@/data/pokedex-verified.json'
import { BreadcrumbJsonLd, WikiPageJsonLd } from '@/components/seo/JsonLd'
import { canonicalUrl, normalizeHref } from '@/lib/site'
import {
  pokedexDetailDescription,
  pokedexDetailFor,
  pokedexDetailSources,
  pokedexDetailTitle,
  pokedexDexGroup,
  pokedexDexGroups,
  pokedexDexLabel,
  pokedexNumberText,
  publishedPokedexDetails,
} from '@/lib/pokedexPublishing'
import { habitatRecordsForPokemon, habitatSlugForName, habitatWindowText } from '@/lib/habitatPublishing'
import { AdsterraSlot } from '@/components/ads/AdsterraSlot'

type PageProps = { params: Promise<{ slug: string }> }

const imageBySlug = new Map(imageManifest.images.map((image) => [image.slug, image]))

export function generateStaticParams() {
  return publishedPokedexDetails.map((pokemon) => ({ slug: pokemon.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const pokemon = publishedPokedexDetails.find((entry) => entry.slug === slug)
  if (!pokemon) return { robots: { index: false, follow: false } }

  const description = pokedexDetailDescription(pokemon, pokedexDetailFor(slug))
  const title = pokedexDetailTitle(pokemon)

  return {
    title,
    description,
    alternates: { canonical: canonicalUrl(`/pokedex/${pokemon.slug}`) },
    openGraph: {
      title,
      description,
      type: 'article',
      images: [`/images/pokedex/${pokemon.slug}.webp`],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`/images/pokedex/${pokemon.slug}.webp`],
    },
  }
}

function listOrFallback(values: string[] | undefined, fallback: string[] | undefined) {
  if (values && values.length > 0) return values.join(', ')
  if (fallback && fallback.length > 0) return fallback.join(', ')
  return 'Not recorded'
}

export default async function PokedexDetailPage({ params }: PageProps) {
  const { slug } = await params
  const detailIndex = publishedPokedexDetails.findIndex((entry) => entry.slug === slug)
  if (detailIndex < 0) notFound()

  const pokemon = publishedPokedexDetails[detailIndex]
  const detail = pokedexDetailFor(pokemon.slug)
  const image = imageBySlug.get(pokemon.slug)
  // The previous and next links stay inside the list the Pokémon belongs to.
  // Each list numbers its own Pokémon from one, so a link that crossed into
  // another list would put two unrelated numbers next to each other.
  const dexGroup = pokedexDexGroup(pokemon)
  const groupEntries = publishedPokedexDetails.filter((entry) => pokedexDexGroup(entry) === dexGroup)
  const groupIndex = groupEntries.findIndex((entry) => entry.slug === pokemon.slug)
  const previous = groupIndex > 0 ? groupEntries[groupIndex - 1] : undefined
  const next = groupIndex >= 0 && groupIndex < groupEntries.length - 1 ? groupEntries[groupIndex + 1] : undefined

  // The end of a list is where the reader would otherwise stop, so the first
  // entry of the next list is offered there. The link names the list it
  // leads to, because the number restarts in that list.
  const nextGroup =
    pokedexDexGroups.find((group) => group.id === dexGroup)?.order !== undefined
      ? pokedexDexGroups.find((group) => group.id === dexGroup)
      : undefined
  const followingGroup = nextGroup
    ? pokedexDexGroups.find((group) => group.order === nextGroup.order + 1)
    : undefined
  const followingEntry = followingGroup
    ? publishedPokedexDetails.find((entry) => pokedexDexGroup(entry) === followingGroup.id)
    : undefined

  // The habitats the record names, linked to the habitat page for each one
  // when the Habitat Dex has that habitat.
  const habitatNames = [...(detail?.habitats ?? []), ...(pokemon.habitats ?? [])]
  const habitatLinks = [...new Set(habitatNames)]
    .map((name) => ({ name, slug: habitatSlugForName(name) }))
    .filter((entry): entry is { name: string; slug: string } => Boolean(entry.slug))

  // What the Habitat Dex records for this Pokémon in each habitat: the
  // rarity label it prints for that habitat and the times of day and
  // weather it lists.
  const habitatRecords = habitatRecordsForPokemon(pokemon.slug)

  const typeText = pokemon.types.join(' / ')
  const specialtyText = listOrFallback(pokemon.specialties, detail?.specialty)
  const habitatText = listOrFallback(pokemon.habitats, detail?.habitats)
  const locationText = listOrFallback(detail?.locations ?? [], undefined)
  const favoriteText = listOrFallback(detail?.favorites ?? [], undefined)
  const conflicts = detail?.field_conflicts ?? {}
  const classification = detail?.classification ?? 'Not recorded'
  const rarity = detail?.rarity ?? 'Not recorded'
  const idealHabitat = detail?.ideal_habitat ?? 'Not recorded'
  const underwater = detail?.go_underwater ?? 'Not recorded'
  const reviewedAt = detail?.reviewed_at ?? pokedex.reviewed_at

  const dexLabel = pokedexDexLabel(pokemon)
  const summary = `${pokemon.name} is ${dexLabel} #${String(pokemon.number).padStart(3, '0')}. The community Pokédex records ${pokemon.name} as ${typeText} with the ${specialtyText.toLowerCase()} specialty and a ${classification} classification.`

  return (
    <main className="pokedex-detail-page">
      <WikiPageJsonLd
        name={`${pokemon.name} in Pokopia`}
        description={summary}
        url={`/pokedex/${pokemon.slug}/`}
        pageType="Pokemon"
        image={image?.image_url}
        dateModified={reviewedAt}
        properties={[
          { name: 'Pokédex number', value: `${dexLabel} #${String(pokemon.number).padStart(3, '0')}` },
          { name: 'National Pokédex number', value: String(pokemon.national_dex) },
          { name: 'Type', value: typeText },
          { name: 'Specialty', value: specialtyText },
          { name: 'Rarity', value: rarity },
          { name: 'Classification', value: classification },
        ]}
      />
      <BreadcrumbJsonLd
        items={[
          { name: 'Home', url: '/' },
          { name: 'Pokopia Pokédex', url: '/pokedex/' },
          { name: pokemon.name, url: `/pokedex/${pokemon.slug}/` },
        ]}
      />

      <nav className="pokedex-detail-breadcrumb" aria-label="Breadcrumb">
        <Link href="/pokedex/">Pokopia Pokédex</Link>
        <span aria-hidden="true">/</span>
        <span>{pokemon.name}</span>
      </nav>

      <header className="pokedex-detail-hero">
        <div className="pokedex-detail-art">
          {image ? <img src={image.image_url} alt={image.image_alt} width={image.width} height={image.height} /> : null}
        </div>
        <div>
          <span className="hero-kicker">Reviewed Pokopia record</span>
          <h1>{pokemon.name} in Pokopia</h1>
          <p>{summary}</p>
          <div className="pokedex-detail-numbers">
            <span>{pokedexNumberText(pokemon)}</span>
            <span>National #{String(pokemon.national_dex).padStart(4, '0')}</span>
          </div>
        </div>
      </header>

      <div className="pokedex-detail-layout">
        <article className="pokedex-detail-content">
          <section>
            <h2>{pokemon.name} in the Pokopia Pokédex</h2>
            <p>
              {pokemon.name} is {dexLabel} #{String(pokemon.number).padStart(3, '0')} and National
              Pokédex #{String(pokemon.national_dex).padStart(4, '0')}. The community Pokédex records it as{' '}
              {typeText} typing with the {specialtyText.toLowerCase()} specialty, and gives it the{' '}
              {classification} classification. It stands {detail?.height ?? 'an unrecorded height'} tall and weighs{' '}
              {detail?.weight ?? 'an unrecorded weight'}. The rarity label on the record is {rarity.toLowerCase()}.
            </p>
            <p>
              Every field on this page was read from the Pokédex page for {pokemon.name} on {reviewedAt}. The
              record is community-confirmed: no official Nintendo page publishes a per-Pokémon Pokopia record, so
              the values here are what the community reference states, not an official game database.
            </p>
            {pokedexDexGroup(pokemon) === 'standard' ? null : (
              <p>
                The game keeps {dexLabel.toLowerCase()} as a list of its own, and it numbers that list from one,
                so this number is only comparable with the other entries of the same list. The base-game Pokédex
                is a separate list with its own numbering, and the National Pokédex is a third number again.
              </p>
            )}
          </section>

          <section>
            <h2>Where {pokemon.name} appears</h2>
            <p>
              {pokemon.name} is recorded in the {habitatText.toLowerCase()} habitats. On the map, the same record
              places {pokemon.name} in {locationText.toLowerCase()}. The habitat field is the habitat the reference
              lists for the Pokémon; the location field is the area of the world it is found in. A habitat is
              something you build, and a location is somewhere you travel to, so the two answer different questions.
            </p>
            {habitatLinks.length > 0 ? (
              <p>
                Each habitat below has its own page with the items it is built from and the
                Pokémon the reference records for it:{' '}
                {habitatLinks.map((habitat, index) => (
                  <span key={habitat.slug}>
                    {index > 0 ? ', ' : ''}
                    <Link href={normalizeHref(`/habitat/${habitat.slug}/`)}>{habitat.name}</Link>
                  </span>
                ))}
                .
              </p>
            ) : null}
            <p>
              The <Link href="/guides/habitats-building/">habitats guide</Link> covers how the habitats are built
              and what the game asks for, and the <Link href="/tools/habitat-planner/">habitat planner</Link> looks up
              the Pokémon recorded in each habitat. To find {pokemon.name} in the wild rather than in a record, start
              with <Link href="/guides/how-to-get-all-pokemon/">how to befriend every Pokémon</Link>.
            </p>
          </section>

          <section>
            <h2>When {pokemon.name} appears</h2>
            {habitatRecords.length > 0 ? (
              <>
                <p>
                  The Habitat Dex records {pokemon.name} in {habitatRecords.length}{' '}
                  {habitatRecords.length === 1 ? 'habitat' : 'habitats'}, and prints a rarity label
                  and a time and weather window for each one. The rarity on this page is the
                  Pokémon-level label, and a habitat can print a rarer label than the Pokémon
                  carries overall.
                </p>
                <dl className="pokedex-detail-facts">
                  {habitatRecords.map(({ habitat, entry }) => (
                    <div key={habitat.slug}>
                      <dt>
                        <Link href={normalizeHref(`/habitat/${habitat.slug}/`)}>{habitat.name}</Link>
                      </dt>
                      <dd>
                        {entry.rarity ? `${entry.rarity} rarity` : 'No rarity label recorded'} ·{' '}
                        {habitatWindowText(entry)}
                        {entry.locations.length > 0
                          ? ` · Locations: ${entry.locations.join(', ')}`
                          : ''}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p>
                  A window is the restriction the reference prints, not a promise that the Pokémon
                  appears then: no source publishes a spawn rate for it. The{' '}
                  <Link href="/habitat/">habitat index</Link> lists every habitat with its own page,
                  the <Link href="/guides/pokemon-time-and-weather-windows/">time and weather guide</Link>{' '}
                  lists every Pokémon with a restricted window, and the{' '}
                  <Link href="/tools/habitat-planner/">habitat planner</Link> searches the same
                  records.
                </p>
              </>
            ) : (
              <p>
                The Habitat Dex does not record {pokemon.name} in any habitat, so no time or weather
                window is published for it. The habitat list above is the one the Pokédex record gives,
                and the <Link href="/habitat/">habitat index</Link> carries the habitats that the
                Habitat Dex documents.
              </p>
            )}
          </section>

          <section>
            <h2>{pokemon.name} gifts and specialty</h2>
            <p>
              The reference records the following favourite categories for {pokemon.name}: {favoriteText}. It also
              names {idealHabitat} as the ideal habitat for the Pokémon, and records whether the Pokémon can go
              underwater: {underwater.toLowerCase()}. The specialty decides which kind of help {pokemon.name}
              gives around town, and the <Link href="/guides/daily-activities-guide/">daily activities guide</Link>{' '}
              covers where that help is used.
            </p>
          </section>

          {'acquisition' in pokemon ? (
            <section>
              <h2>How to get {pokemon.name}</h2>
              <p>{pokemon.acquisition}</p>
              <p>
                This entry separates acquisition instructions from ordinary habitat arrivals. It only publishes the
                condition recorded by the reviewed references and does not add an unverified spawn window, food
                preference, weather rule, or encounter rate.
              </p>
            </section>
          ) : null}

          {'variants' in pokemon && pokemon.variants ? (
            <section>
              <h2>{pokemon.name} variants in Pokopia</h2>
              <div className="pokedex-detail-variants">
                {pokemon.variants.map((variant) => (
                  <div key={variant.name}>
                    <h3>{variant.name}</h3>
                    <p><strong>Specialty:</strong> {variant.specialties.join(', ')}</p>
                    <p><strong>Habitat:</strong> {variant.habitats.join('; ')}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {'field_notes' in pokemon && pokemon.field_notes ? (
            <section className="pokedex-detail-review-note">
              <h2>Review notes</h2>
              {Object.values(pokemon.field_notes).map((note) => <p key={note}>{note}</p>)}
            </section>
          ) : null}

          <section>
            <h2>What the sources do not say</h2>
            <p>
              No source publishes spawn rates, evolution requirements, drop tables or a wild-appearance percentage
              for {pokemon.name} in Pokopia. The rarity on this page is the label the community reference gives the
              record, not a chance of finding it, and the habitat list is where the Pokémon is recorded rather than a
              guarantee that it appears on any particular day. The{' '}
              <Link href="/guides/shiny-hunting/">shiny hunting guide</Link> covers what the game actually calls a
              rare variant, and the <Link href="/tools/spawn-tracker/">Pokémon tracker</Link> searches the same
              reviewed roster this page is built from.
            </p>
          </section>

          {Object.keys(conflicts).length > 0 ? (
            <section className="pokedex-detail-review-note">
              <h2>Where the sources disagree</h2>
              <p>
                The reviewed Pokédex and the community Pokédex page do not always describe {pokemon.name} in
                the same words. Both readings are given here rather than one being dropped.
              </p>
              <dl className="pokedex-detail-facts">
                {Object.entries(conflicts).map(([field, conflict]) => (
                  <div key={field}>
                    <dt>{field}</dt>
                    <dd>
                      Reviewed Pokédex: {conflict.reviewed?.length ? conflict.reviewed.join(', ') : 'no value recorded'}.
                      <br />
                      Community Pokédex page: {conflict.read?.length ? conflict.read.join(', ') : 'no value recorded'}.
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <section>
            <h2>Sources and verification</h2>
            <p>
              This record was read on {reviewedAt}. The fields above come from the community Pokédex page for{' '}
              {pokemon.name}; the roster fields behind them were reviewed against the references below. They are
              independent community references, not official Nintendo or Pokémon databases.
            </p>
            <ul>
              {detail?.record_url ? (
                <li>
                  <a href={normalizeHref(detail.record_url)} rel="nofollow noopener noreferrer">
                    Serebii — Pokémon Pokopia Pokédex: {pokemon.name}
                  </a>
                </li>
              ) : null}
              {pokedexDetailSources.map((source) => (
                <li key={source.id}>
                  <a href={normalizeHref(source.url)} rel="nofollow noopener noreferrer">{source.name}</a>
                </li>
              ))}
            </ul>
            <p>
              <Link href="/source-policy/">Read the source policy</Link> or{' '}
              <Link href="/corrections/">report a correction</Link>.
            </p>
          </section>
        <AdsterraSlot format="banner" />
        </article>

        <aside className="pokedex-detail-related" aria-label="Related Pokédex entries">
          <h2>Continue browsing</h2>
          {previous ? <Link href={normalizeHref(`/pokedex/${previous.slug}/`)}>← {previous.name}</Link> : null}
          {next ? <Link href={normalizeHref(`/pokedex/${next.slug}/`)}>{next.name} →</Link> : null}
          {!next && followingEntry ? (
            <Link href={normalizeHref(`/pokedex/${followingEntry.slug}/`)}>
              {followingGroup?.label} starts with {followingEntry.name} →
            </Link>
          ) : null}
          <Link href={normalizeHref(`/pokedex/#${pokemon.slug}`)}>View in the complete Pokédex</Link>
          <Link href="/tools/habitat-planner/">Look up habitats</Link>
          <Link href="/tools/team-builder/">Track your collection</Link>
        </aside>
      </div>
    </main>
  )
}
