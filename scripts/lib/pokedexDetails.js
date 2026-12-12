/**
 * The Pokédex detail title and description, built from a roster record and
 * its per-Pokémon reading.
 *
 * The twin of this file is `pokedexDetailTitle` and `pokedexDetailDescription`
 * in src/lib/pokedexPublishing.ts. The search index entry and the rendered
 * page must say the same thing, so the two have to stay in step:
 * scripts/check-pokedex-detail-quality.js fails the build when the search
 * entry and the page disagree.
 */

function listOrFallback(values, fallback) {
  if (values && values.length > 0) return values.join(', ')
  if (fallback && fallback.length > 0) return fallback.join(', ')
  return 'Not recorded'
}

function pokedexDetailTitle(entry) {
  return `${entry.name} in Pokopia — Type, Specialty, Habitat & Rarity`
}

function pokedexDetailDescription(entry, detail) {
  const types = entry.types.join(' / ')
  const specialty = listOrFallback(entry.specialties, detail && detail.specialty)
  const habitats = listOrFallback(entry.habitats, detail && detail.habitats)
  const habitatText = entry.habitats.length > 0 || ((detail && detail.habitats) || []).length > 0
    ? `, recorded in the ${habitats} habitats`
    : ', with no habitat recorded'
  const rarity = detail && detail.rarity ? ` ${detail.rarity} rarity.` : ''
  return `${entry.name} in Pokopia: Pokédex #${String(entry.number).padStart(3, '0')}, ${types} typing, ${specialty} specialty${habitatText}.${rarity}`
}

module.exports = { pokedexDetailTitle, pokedexDetailDescription }
