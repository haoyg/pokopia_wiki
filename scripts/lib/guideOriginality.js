/**
 * Near-verbatim copy detection for guide bodies.
 *
 * The site publishes against a fixed evidence rule: a page is only released
 * once its own words rest on a cited source. That rule breaks down when a
 * guide body is a copy of somebody else's article — the sources can be real
 * while the prose is not ours, which misattributes the text and exposes the
 * site to duplicate-content penalties.
 *
 * This module answers one question per guide: how much of the body is
 * already published somewhere else in scraped_data/. It is used by
 * scripts/audit-guide-originality.js (the report) and by
 * scripts/check-guide-provenance.js (the release gate).
 */
const fs = require('fs')
const path = require('path')

const CORPUS_FILES = ['guides_pokopiawiki.json', 'guides_pokopiaguide.json']

// A guide above this similarity to a corpus article is treated as a copy.
const COPY_THRESHOLD = 0.55

// The longest-common-substring pass is quadratic, so it only runs against the
// closest shingle candidates. Shingle Jaccard alone already settles every
// unambiguous copy; LCS is needed to separate "same topic, different words".
const LCS_CANDIDATES = 5

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8').replace(/^﻿/, ''))
}

function normalize(text) {
  return String(text || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

function tokens(text) {
  return text.split(/[^a-z0-9]+/).filter(Boolean)
}

// A guide body is the concatenation of the fields that actually render as prose.
function guideBody(guide) {
  const parts = [guide.answer, guide.content, ...(guide.steps || [])]
  return normalize(parts.filter(Boolean).join(' '))
}

// Word shingles: a copy detector that does not depend on sentence order.
// Jaccard over 5-word shingles catches "reordered and lightly edited" copies.
function shingles(words, size = 5) {
  const set = new Set()
  for (let i = 0; i + size <= words.length; i += 1) {
    set.add(words.slice(i, i + size).join(' '))
  }
  return set
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0
  let intersection = 0
  const [small, large] = a.size <= b.size ? [a, b] : [b, a]
  for (const value of small) {
    if (large.has(value)) intersection += 1
  }
  return intersection / (a.size + b.size - intersection)
}

// Longest common substring, bit-parallel (Crochemore et al.) over 32-bit blocks.
// Returns the length of the longest run of consecutive words shared by both
// texts, which is what distinguishes "a copy" from "the same topic".
function longestCommonSubstring(a, b) {
  if (!a.length || !b.length) return 0
  const alphabet = new Map()
  const maskOf = (word) => {
    let mask = alphabet.get(word)
    if (mask === undefined) {
      mask = 1 << (alphabet.size % 32)
      alphabet.set(word, mask)
    }
    return mask
  }
  const blocks = Math.ceil((alphabet.size + 1) / 32)
  const shifted = new Uint32Array(blocks)
  let best = 0
  for (let i = 0; i < a.length; i += 1) {
    const word = a[i]
    let bit = 1
    for (let k = 0; k < 32; k += 1) {
      const match = maskOf(word) & bit
      shifted[k] = ((shifted[k] << 1) | (shifted[k + 1] >>> 31)) & 0xffffffff
      shifted[k] = (shifted[k] | match) & 0xffffffff
      bit <<= 1
    }
    shifted[blocks - 1] = (shifted[blocks - 1] | 1) & 0xffffffff
    let run = 0
    for (const candidate of b) {
      const mask = maskOf(candidate)
      let hit = false
      for (let k = 0; k < blocks; k += 1) {
        const found = shifted[k] & mask
        if (found) hit = true
        shifted[k] = (shifted[k] & ~mask) | ((shifted[k] << 1) & mask)
      }
      if (hit) {
        run += 1
        if (run > best) best = run
      } else {
        run = 0
      }
    }
  }
  return best
}

function loadCorpus(root) {
  const corpus = []
  for (const file of CORPUS_FILES) {
    const records = readJson(path.join(root, 'scraped_data', file))
    for (const record of records) {
      const body = normalize(record.content || record.description || '')
      if (!body) continue
      const words = tokens(body)
      corpus.push({ file, slug: record.slug, words, shingles: shingles(words) })
    }
  }
  return corpus
}

function classifyGuides(guides, corpus) {
  return guides.map((guide) => {
    const words = tokens(guideBody(guide))
    const guideShingles = shingles(words)

    const ranked = corpus
      .map((candidate) => ({
        candidate,
        shingleScore: jaccard(guideShingles, candidate.shingles),
      }))
      .sort((a, b) => b.shingleScore - a.shingleScore)
      .slice(0, LCS_CANDIDATES)

    let best = null

    for (const { candidate, shingleScore } of ranked) {
      const substringWords = longestCommonSubstring(words, candidate.words)
      const substringScore = words.length ? substringWords / words.length : 0
      const score = Math.max(shingleScore, substringScore)
      if (!best || score > best.score) {
        best = { score, shingleScore, substringScore, substringWords, source: candidate }
      }
    }

    const score = best ? best.score : 0

    return {
      id: guide.id,
      slug: guide.slug,
      title: guide.title,
      data_status: guide.data_status || null,
      similarity: Number(score.toFixed(3)),
      shingle_jaccard: Number((best?.shingleScore || 0).toFixed(3)),
      longest_common_substring_words: best?.substringWords || 0,
      longest_common_substring_ratio: Number((best?.substringScore || 0).toFixed(3)),
      matched_source: best?.source?.file || null,
      matched_source_slug: best?.source?.slug || null,
      has_sources: Array.isArray(guide.sources) && guide.sources.length > 0,
      classification: score >= COPY_THRESHOLD ? 'near-verbatim-copy' : 'original',
    }
  })
}

module.exports = {
  COPY_THRESHOLD,
  classifyGuides,
  guideBody,
  loadCorpus,
  normalize,
  readJson,
  tokens,
}
