import pokedex from '@/data/pokedex-verified.json'
import pokedexDetailsJson from '@/data/pokedex-details.json'

export type VerifiedPokedexEntry = (typeof pokedex.pokemon)[number]

// Some Pokédex records have no recorded specialty or habitat. Those fields are
// empty arrays in the data file, which TypeScript reads as never[], so the
// records are normalised once here instead of at every call site.
export type PokedexRecord = {
  number: number
  national_dex: number
  slug: string
  name: string
  types: string[]
  specialties: string[]
  habitats: string[]
}

// The per-Pokémon reading, with the evidence behind it.
export interface PokedexFieldConflict {
  reviewed: string[]
  read: string[]
}

export interface PokedexDetailRecord {
  slug: string
  no: number
  classification: string | null
  height: string | null
  weight: string | null
  specialty: string[]
  ideal_habitat: string | null
  favorites: string[]
  go_underwater: string | null
  habitats: string[]
  locations: string[]
  rarity: string | null
  record_url: string | null
  reviewed_at: string
  verification_status: string
  source_notes: string
  field_conflicts?: Partial<Record<'types' | 'specialty' | 'habitats', PokedexFieldConflict>>
}

export interface PokedexDetailSource {
  id: string
  name: string
  type: string
  url: string
  fields?: string[]
}

interface PokedexDetailsFile {
  dataset_version: string
  reviewed_at: string
  sources: PokedexDetailSource[]
  records: Record<string, PokedexDetailRecord>
}

const details = pokedexDetailsJson as unknown as PokedexDetailsFile

export const pokedexDetails = details.records
export const pokedexDetailSources = details.sources
export const pokedexDetailsReviewedAt = details.reviewed_at

export const pokedexRecords = pokedex.pokemon as PokedexRecord[]

// The reviewed records keyed by slug, for pages that list Pokémon by slug.
export const pokedexRecordsBySlug = new Map(
  pokedexRecords.map((entry) => [entry.slug, entry]),
)

export function pokedexDetailFor(slug: string): PokedexDetailRecord | undefined {
  return pokedexDetails[slug]
}

// A record can be published as a detail page when it carries its own
// evidence: either the per-Pokémon reading with a source and a review date,
// or the reviewed acquisition and variant notes.
export function hasPokedexDetailEvidence(entry: VerifiedPokedexEntry) {
  const detail = pokedexDetails[entry.slug]
  if (detail && detail.record_url && detail.reviewed_at) return true
  return 'acquisition' in entry || 'variants' in entry
}

export const publishedPokedexDetails = pokedex.pokemon.filter(hasPokedexDetailEvidence)
export const publishedPokedexDetailSlugs = new Set(publishedPokedexDetails.map((entry) => entry.slug))

// Where a Pokédex entry should send a reader. Records with a published detail
// page go to that page; the rest stay on the Pokédex index and are addressed
// by fragment, because no detail page exists for them.
export function pokedexEntryHref(slug: string) {
  return publishedPokedexDetailSlugs.has(slug) ? `/pokedex/${slug}/` : `/pokedex/#${slug}`
}

// The title and description of a detail page. They name the Pokémon, so every
// page has its own, and they name the fields the page actually shows.
function listOrFallback(values: string[] | undefined, fallback: string[] | undefined) {
  if (values && values.length > 0) return values.join(', ')
  if (fallback && fallback.length > 0) return fallback.join(', ')
  return 'Not recorded'
}

export function pokedexDetailTitle(entry: PokedexRecord) {
  return `${entry.name} in Pokopia — Type, Specialty, Habitat & Rarity`
}

export function pokedexDetailDescription(entry: PokedexRecord, detail?: PokedexDetailRecord) {
  const types = entry.types.join(' / ')
  const specialty = listOrFallback(entry.specialties, detail?.specialty)
  const habitats = listOrFallback(entry.habitats, detail?.habitats)
  const habitatText = entry.habitats.length > 0 || (detail?.habitats?.length ?? 0) > 0
    ? `, recorded in the ${habitats} habitats`
    : ', with no habitat recorded'
  const rarity = detail?.rarity ? ` ${detail.rarity} rarity.` : ''
  return `${entry.name} in Pokopia: Pokédex #${String(entry.number).padStart(3, '0')}, ${types} typing, ${specialty} specialty${habitatText}.${rarity}`
}
