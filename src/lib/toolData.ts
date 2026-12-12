import { pokedexEntryHref, pokedexRecords } from '@/lib/pokedexPublishing'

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
    name: entry.name,
    types: entry.types,
    specialties: entry.specialties,
    habitats: entry.habitats,
    href: pokedexEntryHref(entry.slug),
  }))
  .sort((a, b) => a.number - b.number)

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
