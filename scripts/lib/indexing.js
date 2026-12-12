const { isPlausibleReviewDate } = require('./dates')

const noIndexFlags = [
  'draft',
  'placeholder',
  'thin',
  'ai draft',
  'needs review',
  'noindex',
  'future',
  'unverified',
  'editorial',
]
const publishableVerificationStatuses = new Set(['official-confirmed', 'community-confirmed'])

// A guide body that is a near-verbatim copy of a third-party article can never
// be published as our own sourced guide, whatever metadata it carries.
// scripts/check-guide-provenance.js enforces the same rule at build time.
const unpublishableGuideStatuses = new Set(['community guide copy'])

// A review date has to name a real day the site could have reviewed something
// on. A mis-scaled epoch value (a date stored in seconds and read as
// milliseconds) resolves to 1970, which is not evidence of a review.
function hasValidReviewDate(value) {
  return isPlausibleReviewDate(value)
}

function isExplicitlyNoindex(status, indexStatus) {
  const combined = `${status || ''} ${indexStatus || ''}`.toLowerCase()
  return noIndexFlags.some((flag) => combined.includes(flag))
}

function hasEvidence(sources) {
  return Boolean(sources && sources.some((source) => {
    if (!source || !source.url) return false
    try {
      const url = new URL(source.url)
      return url.protocol === 'https:' || url.protocol === 'http:'
    } catch {
      return false
    }
  }))
}

function hasQuarantinedPokemonReference(value) {
  return String(value || '').split(',').map((id) => id.trim()).filter(Boolean).some((id) => /^pkm\d+$/i.test(id))
}

function isEditorialContent(status) {
  return Boolean(status && /^editorial$/i.test(String(status).trim()))
}

function shouldNoIndex(status, indexStatus) {
  return isEditorialContent(status) || isExplicitlyNoindex(status, indexStatus)
}

function isIndexableGuide(entry) {
  const status = entry.data_status || ''
  // A publishable guide has to say what kind of guide it is: the status has to
  // end in "guide". Statuses such as "Community guide copy" and "Editorial
  // planning guide" describe material that is withheld from the index, so they
  // must not slip through on a bare source URL.
  const hasGuideStatus = Boolean(status) && /\bguide$/i.test(String(status))
  const isUnpublishable = unpublishableGuideStatuses.has(String(status).trim().toLowerCase())
  return Boolean(entry) &&
    hasGuideStatus &&
    !isUnpublishable &&
    hasValidReviewDate(entry.updated_at || entry.published_at) &&
    hasValidReviewDate(entry.verified_at) &&
    publishableVerificationStatuses.has(String(entry.verification_status || '').trim().toLowerCase()) &&
    hasEvidence(entry.sources) &&
    !hasQuarantinedPokemonReference(entry.related_pokemon) &&
    !isExplicitlyNoindex(entry.data_status, entry.index_status)
}

function isIndexableDatabaseEntry(entry) {
  return Boolean(entry) &&
    hasValidReviewDate(entry.updated_at) &&
    hasValidReviewDate(entry.verified_at) &&
    publishableVerificationStatuses.has(String(entry.verification_status || '').trim().toLowerCase()) &&
    hasEvidence(entry.sources) &&
    !isExplicitlyNoindex(entry.data_status, entry.index_status)
}

module.exports = {
  isEditorialContent,
  isIndexableDatabaseEntry,
  isIndexableGuide,
  hasQuarantinedPokemonReference,
  shouldNoIndex,
}
