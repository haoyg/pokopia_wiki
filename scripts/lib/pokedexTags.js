const MIN_TAG_GROUP_SIZE = 4

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Builds the type and specialty groups published under /tags/.
 *
 * The groups come from the source-checked Pokédex, never from the planning
 * database, whose rarity tiers and role labels no source publishes.
 */
function buildTagGroups(pokedex) {
  const entries = Array.isArray(pokedex) ? pokedex : []
  const types = [...new Set(entries.flatMap((entry) => entry.types || []))].sort()
  const specialties = [...new Set(entries.flatMap((entry) => entry.specialties || []))].sort()
  const usedKeys = new Set()

  function build(labels, category) {
    return labels.map((label) => {
      const members = entries.filter((entry) =>
        category === 'Type'
          ? (entry.types || []).includes(label)
          : (entry.specialties || []).includes(label),
      )

      let key = slugify(label)
      // "Water" is both a type and a specialty, so one of them needs its own URL.
      if (usedKeys.has(key)) key = `${key}-${category.toLowerCase()}`
      usedKeys.add(key)

      return {
        key,
        label,
        category,
        count: members.length,
        slugs: members.map((entry) => entry.slug),
      }
    })
  }

  return [...build(types, 'Type'), ...build(specialties, 'Specialty')]
}

module.exports = { MIN_TAG_GROUP_SIZE, slugify, buildTagGroups }
