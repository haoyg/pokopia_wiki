import { isPlausibleReviewDate } from '@/lib/dates'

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

type DatabaseSource = {
  url?: string | null
}

const publishableVerificationStatuses = new Set([
  'official-confirmed',
  'community-confirmed',
])

// A guide body that is a near-verbatim copy of a third-party article can never
// be published as our own sourced guide, whatever metadata it carries.
// scripts/check-guide-provenance.js enforces the same rule at build time.
const unpublishableGuideStatuses = new Set([
  'community guide copy',
])

type GuideIndexingCandidate = {
  data_status?: string | null
  index_status?: string | null
  updated_at?: string | number | null
  published_at?: string | number | null
  related_pokemon?: string | null
  verification_status?: string | null
  verified_at?: string | number | null
  sources?: DatabaseSource[] | null
}

type DatabaseIndexingCandidate = {
  data_status?: string | null
  index_status?: string | null
  updated_at?: string | number | null
  verification_status?: string | null
  verified_at?: string | number | null
  sources?: DatabaseSource[] | null
}

// A review date has to name a real day the site could have reviewed something
// on. A mis-scaled epoch value (a date stored in seconds and read as
// milliseconds) resolves to 1970, which is not evidence of a review.
function hasValidReviewDate(value?: string | number | null) {
  return isPlausibleReviewDate(value)
}

function isExplicitlyNoindex(status?: string | null, indexStatus?: string | null) {
  const combined = `${status || ''} ${indexStatus || ''}`.toLowerCase()
  return noIndexFlags.some((flag) => combined.includes(flag))
}

function hasEvidence(sources?: DatabaseSource[] | null) {
  return Boolean(sources?.some((source) => {
    if (!source?.url) return false
    try {
      const url = new URL(source.url)
      return url.protocol === 'https:' || url.protocol === 'http:'
    } catch {
      return false
    }
  }))
}

function hasPublishableVerification(status?: string | null) {
  return publishableVerificationStatuses.has(String(status || '').trim().toLowerCase())
}

export function hasQuarantinedPokemonReference(value?: string | null) {
  return String(value || '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean)
    .some((id) => /^pkm\d+$/i.test(id))
}

export function isEditorialContent(status?: string | null) {
  return Boolean(status && /^editorial$/i.test(status.trim()))
}

export function shouldNoIndex(status?: string | null, indexStatus?: string | null) {
  return isEditorialContent(status) || isExplicitlyNoindex(status, indexStatus)
}

export function isIndexableGuide(entry: GuideIndexingCandidate) {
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
    hasPublishableVerification(entry.verification_status) &&
    hasEvidence(entry.sources) &&
    !hasQuarantinedPokemonReference(entry.related_pokemon) &&
    !isExplicitlyNoindex(entry.data_status, entry.index_status)
}

export function isIndexableDatabaseEntry(entry: DatabaseIndexingCandidate) {
  return Boolean(entry) &&
    hasValidReviewDate(entry.updated_at) &&
    hasValidReviewDate(entry.verified_at) &&
    hasPublishableVerification(entry.verification_status) &&
    hasEvidence(entry.sources) &&
    !isExplicitlyNoindex(entry.data_status, entry.index_status)
}

export const noIndexMetadata = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
  },
} as const
