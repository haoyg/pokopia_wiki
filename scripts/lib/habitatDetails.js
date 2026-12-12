/**
 * The habitat detail title and description, built from a habitat record.
 *
 * The twin of this file is `habitatDetailTitle` and `habitatDetailDescription`
 * in src/lib/habitatPublishing.ts. The search index entry and the rendered
 * page must say the same thing, so the two have to stay in step:
 * scripts/check-habitat-detail-quality.js fails the build when the search
 * entry and the page disagree.
 */

function habitatDetailTitle(record) {
  return `${record.name} Habitat #${String(record.no).padStart(3, '0')} in Pokémon Pokopia`
}

function habitatBuildSummary(record) {
  if (record.requirements.length === 0) return 'no build requirement is recorded'
  const [first, ...rest] = record.requirements
  const head = `built from ${first.quantity} ${first.item}`
  if (rest.length === 0) return head
  return `${head} and ${rest.length} more item${rest.length === 1 ? '' : 's'}`
}

function habitatDetailDescription(record) {
  const build = habitatBuildSummary(record)
  const count = record.pokemon_count
  return `${record.name} habitat in Pokémon Pokopia: ${build}, with ${count} Pokémon ${
    count === 1 ? 'is' : 'are'
  } recorded for it.`
}

module.exports = { habitatDetailTitle, habitatDetailDescription }
