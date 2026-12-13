import type { PokedexDexGroup } from '@/lib/pokedexPublishing'
import {
  pokedexDexGroupRank,
  pokedexEntryHref,
  pokedexHrefForSpeciesName,
  pokedexRecords,
  pokedexSlugForSpeciesName,
} from '@/lib/pokedexPublishing'
import { publishedHabitatDetails } from '@/lib/habitatPublishing'

/**
 * The data the planning tools read.
 *
 * The tools used to read the editorial Pokémon, habitat and recipe datasets.
 * Those datasets described Pokémon that are not in the game, habitats that are
 * not in the game, buff recipes that do not exist, drop tables and spawn
 * windows that no source publishes, and a four-role combat team system that
 * Pokémon Pokopia does not have. They were retired, so the tools now read the
 * source-checked Pokédex and nothing else.
 *
 * Every field below is a field the Pokédex records: number, name, types,
 * specialties and the habitats each Pokémon is recorded in. No spawn window,
 * weather window, rarity tier, drop table or recipe buff is invented here.
 */

export type ToolPokemon = {
  slug: string
  number: number
  dex_group: PokedexDexGroup
  name: string
  types: string[]
  specialties: string[]
  habitats: string[]
  href: string
}

export const toolPokemon: ToolPokemon[] = pokedexRecords
  .map((entry) => ({
    slug: entry.slug,
    number: entry.number,
    dex_group: entry.dex_group ?? 'standard',
    name: entry.name,
    types: entry.types,
    specialties: entry.specialties,
    habitats: entry.habitats,
    href: pokedexEntryHref(entry.slug),
  }))
  .sort(
    (a, b) =>
      pokedexDexGroupRank(a.dex_group) - pokedexDexGroupRank(b.dex_group) ||
      a.number - b.number,
  )

export function uniqueSorted(values: string[]) {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b))
}

export const toolTypes = uniqueSorted(toolPokemon.flatMap((entry) => entry.types))

export const toolSpecialties = uniqueSorted(toolPokemon.flatMap((entry) => entry.specialties))

export type ToolHabitat = {
  name: string
  pokemon: ToolPokemon[]
}

// The habitat directory is built from the Pokédex records themselves, so a
// habitat page and the planner always agree on which Pokémon belong to it.
export const toolHabitats: ToolHabitat[] = (() => {
  const directory = new Map<string, ToolPokemon[]>()
  for (const entry of toolPokemon) {
    for (const habitat of entry.habitats) {
      if (!directory.has(habitat)) directory.set(habitat, [])
      directory.get(habitat)!.push(entry)
    }
  }
  return Array.from(directory.entries())
    .map(([name, pokemon]) => ({
      name,
      pokemon: pokemon.sort((a, b) => a.number - b.number),
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
})()

export const toolHabitatNames = toolHabitats.map((habitat) => habitat.name)

export type ToolHabitatDexPokemon = {
  slug: string
  name: string
  pokedex_slug: string | null
  rarity: string | null
  time: string[] | null
  weather: string[] | null
  locations: string[]
  href: string
}

export type ToolHabitatDex = {
  slug: string
  name: string
  no: number
  group: string
  href: string
  requirements: { item: string; quantity: string }[]
  pokemon: ToolHabitatDexPokemon[]
}

// The habitat directory the planner reads. It comes from the Habitat Dex
// records rather than from the Pokédex rows, because the Habitat Dex is the
// reference that carries the build requirement, the rarity label and the
// time and weather window for each Pokémon in a habitat. The Pokédex rows
// only say which habitats a Pokémon uses.
export const toolHabitatDex: ToolHabitatDex[] = publishedHabitatDetails.map((habitat) => ({
  slug: habitat.slug,
  name: habitat.name,
  no: habitat.no,
  group: habitat.group,
  href: `/habitat/${habitat.slug}/`,
  requirements: habitat.requirements.map((requirement) => ({
    item: requirement.item,
    quantity: requirement.quantity,
  })),
  pokemon: habitat.pokemon.map((entry) => ({
    slug: entry.slug,
    name: entry.name,
    rarity: entry.rarity,
    time: entry.time,
    weather: entry.weather,
    locations: entry.locations,
    // The Habitat Dex and the Pokédex name the same Pokémon in slightly
    // different ways, so the page is found by name rather than by the
    // Habitat Dex slug.
    pokedex_slug: pokedexSlugForSpeciesName(entry.name) ?? null,
    href: pokedexHrefForSpeciesName(entry.name),
  })),
}))

// The same records read the other way round: which habitats the Habitat Dex
// records a Pokémon in, and what window it gives there.
export type ToolPokemonHabitat = {
  habitat: ToolHabitatDex
  entry: ToolHabitatDexPokemon
}

export const toolHabitatDexByPokemon: ToolPokemonHabitat[] = toolHabitatDex.flatMap((habitat) =>
  habitat.pokemon.map((entry) => ({ habitat, entry })),
)
