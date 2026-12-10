/**
 * Classifies every guide in src/data/guides.json by how close its body copy is
 * to the third-party corpora kept under scraped_data/.
 *
 * A guide that is a near-verbatim copy of a pokopiawiki / pokopiaguide article
 * cannot be published as "official-confirmed": the body text is community
 * content, so labeling it as officially sourced would misattribute it and
 * expose the site to duplicate-content penalties.
 *
 * The output is reports/guide-originality.json. The release decision it feeds
 * is enforced by scripts/check-guide-provenance.js.
 */
const fs = require('fs')
const path = require('path')
const { COPY_THRESHOLD, classifyGuides, loadCorpus, readJson } = require('./lib/guideOriginality')

const root = path.join(__dirname, '..')

const guides = readJson(path.join(root, 'src/data/guides.json'))
const corpus = loadCorpus(root)
const rows = classifyGuides(guides, corpus)

const outputPath = path.join(root, 'reports', 'guide-originality.json')
fs.mkdirSync(path.dirname(outputPath), { recursive: true })
fs.writeFileSync(outputPath, `${JSON.stringify({ threshold: COPY_THRESHOLD, guides: rows }, null, 2)}\n`)

const copies = rows.filter((row) => row.classification === 'near-verbatim-copy')
const original = rows.filter((row) => row.classification === 'original')
console.log(`Guide originality: ${original.length} original, ${copies.length} near-verbatim copies (threshold ${COPY_THRESHOLD}).`)
console.log('Report: reports/guide-originality.json')
