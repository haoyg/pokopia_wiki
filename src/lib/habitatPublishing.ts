import habitatDetailsJson from '@/data/habitat-details.json'
import habitatImageManifest from '@/data/habitat-image-manifest.json'
import { pokedexSlugForSpeciesName } from '@/lib/pokedexPublishing'

// The per-habitat reading of the community Habitat Dex, with the evidence
// behind it. Every field was read from the habitat's own page on the date
// the record carries.
export interface HabitatPokemonEntry {
  slug: string
  name: string
  locations: string[]
  rarity: string | null
  time: string[] | null
  weather: string[] | null
}

export interface HabitatRequirement {
  item: string
  item_url: string
  quantity: string
}

export interface HabitatFieldConflict {
  reviewed: string[]
  read: string[]
}

export interface HabitatDetailRecord {
  slug: string
  group: string
  no: number
  name: string
  description: string | null
  flavor_text: string | null
  requirements: HabitatRequirement[]
  pokemon: HabitatPokemonEntry[]
  pokemon_count: number
  time_weather_mode: string
  time_legend: string[] | null
  weather_legend: string[] | null
  record_url: string | null
  reviewed_at: string
  verification_status: string
  field_conflicts?: Partial<Record<'pokemon_list', HabitatFieldConflict>>
  source_notes: string
}

export interface HabitatDetailSource {
  id: string
  name: string
  type: string
  url: string
  fields?: string[]
}

interface HabitatDetailsFile {
  dataset_version: string
  reviewed_at: string
  scope: { habitats_read: number; groups: string[] }
  sources: HabitatDetailSource[]
  records: Record<string, HabitatDetailRecord>
}

interface HabitatImageRecord {
  slug: string
  image_url: string
  image_alt: string
  image_source: string
  image_source_url: string
  image_original_media: string
  image_rights_status: string
  image_usage_basis: string
  image_license_note: string
  image_rights_reviewed_at: string
  width: number
  height: number
}

const details = habitatDetailsJson as unknown as HabitatDetailsFile
const imageManifest = habitatImageManifest as unknown as {
  images: HabitatImageRecord[]
}

export const habitatDetails = details.records
export const habitatDetailSources = details.sources
export const habitatDetailsReviewedAt = details.reviewed_at

const imageBySlug = new Map(imageManifest.images.map((image) => [image.slug, image]))

export function habitatImageFor(slug: string): HabitatImageRecord | undefined {
  return imageBySlug.get(slug)
}

// The habitat names are written in different ways by the Habitat Dex and by
// the Pokédex pages, so a page that names a habitat in prose can still be
// linked to the habitat it means.
function normalizeName(value: string) {
  return value
    .replace(/\([^)]*\)/g, ' ')
    .toLowerCase()
    .replace(/[é]/g, 'e')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const slugByName = new Map<string, string>()
for (const record of Object.values(habitatDetails)) {
  slugByName.set(normalizeName(record.name), record.slug)
}

export function habitatSlugForName(name: string): string | undefined {
  return slugByName.get(normalizeName(name))
}

// A record can be published when it carries its own evidence: a source, a
// review date and the Pokémon the reference lists for it.
export function hasHabitatDetailEvidence(record: HabitatDetailRecord) {
  return Boolean(record.record_url && record.reviewed_at && record.pokemon_count > 0)
}

// The Habitat Dex lists its habitats in four groups. They are kept in the
// order the game adds them rather than alphabetically, so that the next and
// previous links on a habitat page stay inside the same group.
export const habitatGroupOrder = ['main', 'basin', 'dazzling', 'event']

export function habitatGroupRank(group: string) {
  const index = habitatGroupOrder.indexOf(group)
  return index < 0 ? habitatGroupOrder.length : index
}

export const publishedHabitatDetails = Object.values(habitatDetails)
  .filter(hasHabitatDetailEvidence)
  .sort((a, b) => {
    if (a.group !== b.group) return habitatGroupRank(a.group) - habitatGroupRank(b.group)
    return a.no - b.no
  })

export const publishedHabitatDetailSlugs = new Set(
  publishedHabitatDetails.map((record) => record.slug),
)

export function habitatDetailFor(slug: string): HabitatDetailRecord | undefined {
  return habitatDetails[slug]
}

// The title names the habitat and its number, so every habitat has its own.
export function habitatDetailTitle(record: HabitatDetailRecord) {
  return `${record.name} Habitat #${String(record.no).padStart(3, '0')} in Pokémon Pokopia`
}

// The description names what the record holds: what the habitat is built
// from and how many Pokémon the reference lists for it. It stays short
// enough to be the whole meta description of the page.
export function habitatDetailDescription(record: HabitatDetailRecord) {
  const build = habitatBuildSummary(record)
  const count = record.pokemon_count
  return `${record.name} habitat in Pokémon Pokopia: ${build}, with ${count} Pokémon ${
    count === 1 ? 'is' : 'are'
  } recorded for it.`
}

// The first item and how many more the habitat needs. Every item is listed
// on the page itself.
export function habitatBuildSummary(record: HabitatDetailRecord) {
  if (record.requirements.length === 0) return 'no build requirement is recorded'
  const [first, ...rest] = record.requirements
  const head = `built from ${first.quantity} ${first.item}`
  if (rest.length === 0) return head
  return `${head} and ${rest.length} more item${rest.length === 1 ? '' : 's'}`
}

// The Pokémon listed for a habitat, in the order the reference gives them.
export function habitatPokemonEntries(record: HabitatDetailRecord) {
  return record.pokemon
}

export interface HabitatRecordForPokemon {
  habitat: HabitatDetailRecord
  entry: HabitatPokemonEntry
}

// The Habitat Dex read the other way round: the habitats it records a
// Pokémon in, with the rarity label and the time and weather window it
// prints for that Pokémon in that habitat.
const recordsForPokemon = new Map<string, HabitatRecordForPokemon[]>()
for (const record of Object.values(habitatDetails)) {
  for (const entry of record.pokemon) {
    // The Habitat Dex and the Pokédex name the same Pokémon in slightly
    // different ways, so the records are filed under the Pokédex record
    // that holds the Pokémon.
    const key = pokedexSlugForSpeciesName(entry.name) ?? entry.slug
    const list = recordsForPokemon.get(key) ?? []
    list.push({ habitat: record, entry })
    recordsForPokemon.set(key, list)
  }
}

export function habitatRecordsForPokemon(slug: string): HabitatRecordForPokemon[] {
  return recordsForPokemon.get(slug) ?? []
}

// The times and the weather a record gives. When the reference lists every
// option for a Pokémon, it records no restriction, and the page says so
// rather than printing a window that is not one.
export function habitatWindowText(entry: {
  time: string[] | null
  weather: string[] | null
}) {
  const times = entry.time && entry.time.length > 0 ? entry.time : null
  const weather = entry.weather && entry.weather.length > 0 ? entry.weather : null
  const parts: string[] = []
  if (times) parts.push(times.length >= 4 ? 'any time of day' : times.join(', '))
  if (weather) parts.push(weather.length >= 3 ? 'any weather' : weather.join(', '))
  return parts.length > 0 ? parts.join(' in ') : 'no time or weather window recorded'
}
