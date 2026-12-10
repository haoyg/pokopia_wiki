#!/usr/bin/env node
/**
 * Release gate for guide provenance.
 *
 * The indexing gate in scripts/lib/indexing.js checks that a guide has a
 * review date, a verification status, and a cited source. It cannot tell
 * whether the guide's own words are the guide's own words. This gate closes
 * that gap: it runs the same near-verbatim detector as
 * scripts/audit-guide-originality.js and fails the build when a guide that
 * would be published is a copy of a third-party article.
 *
 * Without this check, adding a source URL to a scraped guide would put other
 * people's prose in the index under an "official-confirmed" label.
 */
const path = require('path')
const { isIndexableGuide } = require('./lib/indexing')
const { classifyGuides, loadCorpus, readJson } = require('./lib/guideOriginality')

const root = path.join(__dirname, '..')
const publishableStatuses = new Set(['official-confirmed', 'community-confirmed'])
const THIRD_PARTY_COPY_STATUS = 'Community guide copy'

const guides = readJson(path.join(root, 'src/data/guides.json'))
const issues = []

for (const guide of guides) {
  if (!String(guide.data_status || '').trim()) {
    issues.push(`${guide.slug}: data_status is missing — an unlabelled guide cannot be reviewed against the source policy`)
  }
}

const indexableGuides = guides.filter(isIndexableGuide)
const rows = classifyGuides(indexableGuides, loadCorpus(root))

for (const row of rows) {
  if (row.classification === 'near-verbatim-copy') {
    issues.push(
      `${row.slug}: marked indexable but ${Math.round(row.similarity * 100)}% of the body overlaps ${row.matched_source_slug} (${row.matched_source}). Rewrite it before publishing.`
    )
  }
}

for (const guide of guides) {
  const claimed = publishableStatuses.has(String(guide.verification_status || '').trim().toLowerCase())
  if (!claimed) continue
  if (String(guide.data_status || '').trim() === THIRD_PARTY_COPY_STATUS) {
    issues.push(`${guide.slug}: claims "${guide.verification_status}" while labelled "${THIRD_PARTY_COPY_STATUS}" — a third-party copy cannot be presented as our own sourced guide`)
  }
}

if (issues.length > 0) {
  console.error(`Guide provenance check failed with ${issues.length} issue(s):`)
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log(`Guide provenance check passed: ${indexableGuides.length} indexable guide(s) carry original, non-copied body text.`)
