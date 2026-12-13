import pokedex from '@/data/pokedex-verified.json'
import pokedexDetailsJson from '@/data/pokedex-details.json'

export type VerifiedPokedexEntry = (typeof pokedex.pokemon)[number]

// Some Pokédex records have no recorded specialty or habitat. Those fields are
// empty arrays in the data file, which TypeScript reads as never[], so the
// records are normalised once here instead of at every call site.
export interface PokedexVariant {
  name: string
  specialties: string[]
  habitats: string[]
}

export interface PokedexFieldNote {
  reviewed: string[]
  read: string[]
}

export type PokedexRecord = {
  number: number
  dex_group?: PokedexDexGroup
  national_dex: number
  slug: string
  name: string
  types: string[]
  specialties: string[]
  habitats: string[]
  forms?: string[]
  acquisition?: string
  variants?: PokedexVariant[]
  field_notes?: Record<string, string>
  field_conflicts?: Record<string, PokedexFieldNote>
}

// The game keeps four Pokédex lists, and each one numbers its own Pokémon
// from one. The community Pokédex says so on its list pages: the standard
// list holds the base game, the Bubbly Basin has its own Pokédex of 50
// Pokémon, the Dazzling Decorations pack has its own Pokédex of 20, and the
// event Pokémon sit in a second Pokédex of their own. A number is only
// meaningful inside the list it belongs to, so every record names its list.
export type PokedexDexGroup = 'standard' | 'basin' | 'dazzling' | 'event'

export const pokedexDexGroups: {
  id: PokedexDexGroup
  label: string
  short: string
  order: number
}[] = [
  { id: 'standard', label: 'Pokopia Pokédex', short: 'Pokopia', order: 0 },
  { id: 'basin', label: 'Basin Pokédex', short: 'Basin', order: 1 },
  { id: 'dazzling', label: 'Dazzling Pokédex', short: 'Dazzling', order: 2 },
  { id: 'event', label: 'Event Pokédex', short: 'Event', order: 3 },
]

export function pokedexDexGroup(entry: { dex_group?: PokedexDexGroup }): PokedexDexGroup {
  return entry.dex_group ?? 'standard'
}

// The order the lists are shown in: the standard list first, then the DLC
// lists, then the event list.
export function pokedexDexGroupRank(entry: { dex_group?: PokedexDexGroup } | string) {
  const group = typeof entry === 'string' ? entry : pokedexDexGroup(entry)
  return pokedexDexGroups.find((item) => item.id === group)?.order ?? pokedexDexGroups.length
}

export function pokedexDexLabel(entry: { dex_group?: PokedexDexGroup }): string {
  return (
    pokedexDexGroups.find((group) => group.id === pokedexDexGroup(entry))?.label ??
    'Pokopia Pokédex'
  )
}

// The short name of the list a number belongs to: "Pokopia", "Basin",
// "Dazzling", "Event".
export function pokedexDexGroupLabel(entry: { dex_group?: PokedexDexGroup }): string {
  return (
    pokedexDexGroups.find((group) => group.id === pokedexDexGroup(entry))?.short ??
    'Pokopia'
  )
}

// The number as the page shows it, with the list it belongs to.
export function pokedexNumberText(entry: { number: number; dex_group?: PokedexDexGroup }): string {
  return `${pokedexDexLabel(entry)} #${String(entry.number).padStart(3, '0')}`
}

// The short form used in lists and cards, where the list name matters but
// the full label would crowd the row.
export function pokedexNumberShort(entry: { number: number; dex_group?: PokedexDexGroup }): string {
  const group = pokedexDexGroups.find((item) => item.id === pokedexDexGroup(entry))
  const prefix = group && group.id !== 'standard' ? `${group.short} ` : ''
  return `${prefix}#${String(entry.number).padStart(3, '0')}`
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

// The roster is read from the JSON file, where every field is a string or a
// number, so it is given the record type once here.
export const pokedexRoster = pokedex.pokemon as unknown as PokedexRecord[]

export const pokedexRecords = pokedexRoster

// The coverage of the roster: how many rows each of the four lists holds.
export const pokedexScope = pokedex.scope as {
  base_game: number
  bubbly_basin: number
  dazzling: number
  event: number
  reviewed_here: number
}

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
export function hasPokedexDetailEvidence(entry: PokedexRecord) {
  const detail = pokedexDetails[entry.slug]
  if (detail && detail.record_url && detail.reviewed_at) return true
  return 'acquisition' in entry || 'variants' in entry
}

export const publishedPokedexDetails = pokedexRoster.filter(hasPokedexDetailEvidence)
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

// The habitat names carry a location note, such as "(Palette Town only)". The
// location is a separate field on the page, so the note is left out of the
// description, which keeps it short enough to show whole in a search result.
function habitatNamesForDescription(values: string[] | undefined) {
  return (values ?? []).map((value) => value.replace(/\s*\([^)]*\)\s*$/, '').trim())
}

export function pokedexDetailDescription(entry: PokedexRecord, detail?: PokedexDetailRecord) {
  const types = entry.types.join(' / ')
  const specialty = listOrFallback(entry.specialties, detail?.specialty)
  const habitats = listOrFallback(
    habitatNamesForDescription(entry.habitats.length > 0 ? entry.habitats : detail?.habitats),
    undefined,
  )
  const habitatText = entry.habitats.length > 0 || (detail?.habitats?.length ?? 0) > 0
    ? `, recorded in the ${habitats} habitats`
    : ', with no habitat recorded'
  const rarity = detail?.rarity ? ` ${detail.rarity} rarity.` : ''
  return `${entry.name} in Pokopia: ${pokedexDexLabel(entry)} #${String(entry.number).padStart(3, '0')}, ${types} typing, ${specialty} specialty${habitatText}.${rarity}`
}

// The Habitat Dex and the community Pokédex name the same Pokémon in
// slightly different ways: "Shellos East Sea" for a row the roster calls
// Shellos, "Frillish Female Form" for a row it calls Frillish. The alias
// table below is built from the roster itself, so the two readings always
// point at the same page.
function aliasKey(value: string) {
  return value
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '')
}

function aliasKeysFor(entry: PokedexRecord): string[] {
  const keys = [entry.name]
  for (const form of entry.forms ?? []) {
    keys.push(`${entry.name} ${form}`, form)
    for (const part of form.split(' / ')) {
      keys.push(part, `${entry.name} ${part}`, `${part.replace(/\s*Form$/i, '')} ${entry.name}`)
    }
  }
  const variants = (entry as { variants?: { name: string }[] }).variants ?? []
  for (const variant of variants) {
    keys.push(variant.name)
    for (const part of variant.name.split(' / ')) keys.push(part)
  }
  return keys
}

const speciesAlias = new Map<string, string>()
for (const entry of pokedexRecords) {
  for (const key of aliasKeysFor(entry)) {
    const normalised = aliasKey(key)
    if (normalised && !speciesAlias.has(normalised)) speciesAlias.set(normalised, entry.slug)
  }
}

// The page that holds the Pokémon a reference names, or the Pokédex index
// anchor when no page has been published for it.
export function pokedexHrefForSpeciesName(name: string): string {
  const slug = speciesAlias.get(aliasKey(name))
  if (!slug) return `/pokedex/#${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  return publishedPokedexDetailSlugs.has(slug) ? `/pokedex/${slug}/` : `/pokedex/#${slug}`
}

// The roster slug that holds the Pokémon a reference names, if any.
export function pokedexSlugForSpeciesName(name: string): string | undefined {
  return speciesAlias.get(aliasKey(name))
}
