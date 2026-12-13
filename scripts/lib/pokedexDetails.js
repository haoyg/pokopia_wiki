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

// The game keeps four Pokédex lists and each one numbers its own Pokémon
// from one, so a record names the list its number belongs to. The twin of
// this file is pokedexDexLabel in src/lib/pokedexPublishing.ts.
const DEX_LABELS = {
  standard: 'Pokopia Pokédex',
  basin: 'Basin Pokédex',
  dazzling: 'Dazzling Pokédex',
  event: 'Event Pokédex',
}

function pokedexDexLabel(entry) {
  return DEX_LABELS[entry.dex_group] || DEX_LABELS.standard
}

// The habitat names carry a location note, such as "(Palette Town only)". The
// location is a separate field on the page, so the note is left out of the
// description, which keeps it short enough to show whole in a search result.
// The twin of this function is pokedexDetailDescription in
// src/lib/pokedexPublishing.ts.
function habitatNamesForDescription(values) {
  return (values || []).map((value) => value.replace(/\s*\([^)]*\)\s*$/, '').trim())
}

function pokedexDetailDescription(entry, detail) {
  const types = entry.types.join(' / ')
  const specialty = listOrFallback(entry.specialties, detail && detail.specialty)
  const habitats = listOrFallback(
    habitatNamesForDescription(entry.habitats.length > 0 ? entry.habitats : detail && detail.habitats),
    undefined,
  )
  const habitatText = entry.habitats.length > 0 || ((detail && detail.habitats) || []).length > 0
    ? `, recorded in the ${habitats} habitats`
    : ', with no habitat recorded'
  const rarity = detail && detail.rarity ? ` ${detail.rarity} rarity.` : ''
  return `${entry.name} in Pokopia: ${pokedexDexLabel(entry)} #${String(entry.number).padStart(3, '0')}, ${types} typing, ${specialty} specialty${habitatText}.${rarity}`
}

module.exports = { pokedexDetailTitle, pokedexDetailDescription }
