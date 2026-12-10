import pokedex from '@/data/pokedex-verified.json'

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

export const pokedexRecords = pokedex.pokemon as PokedexRecord[]

export function hasPokedexDetailEvidence(entry: VerifiedPokedexEntry) {
  return 'acquisition' in entry || 'variants' in entry
}

export const publishedPokedexDetails = pokedex.pokemon.filter(hasPokedexDetailEvidence)
export const publishedPokedexDetailSlugs = new Set(publishedPokedexDetails.map((entry) => entry.slug))
