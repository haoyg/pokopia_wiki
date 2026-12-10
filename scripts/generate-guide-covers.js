const fs = require('fs')
const path = require('path')
const { isIndexableGuide } = require('./lib/indexing')

const root = path.join(__dirname, '..')
const guidesDir = path.join(root, 'public', 'images', 'guides')

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function wrapTitle(title, maxChars = 26, maxLines = 3) {
  const words = String(title).split(/\s+/).filter(Boolean)
  const lines = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (candidate.length > maxChars && current) {
      lines.push(current)
      current = word
    } else {
      current = candidate
    }
    if (lines.length === maxLines) break
  }
  if (lines.length < maxLines && current) lines.push(current)
  return lines.slice(0, maxLines)
}

function coverSvg(guide) {
  const lines = wrapTitle(guide.title)
  const startY = 300 - (lines.length - 1) * 34
  const titleMarkup = lines
    .map(
      (line, index) =>
        `<text x="80" y="${startY + index * 68}" class="title">${escapeXml(line)}</text>`,
    )
    .join('\n    ')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(guide.title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#123a5c"/>
      <stop offset="55%" stop-color="#1c6b7a"/>
      <stop offset="100%" stop-color="#2f9e8f"/>
    </linearGradient>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="380" fill="url(#glow)"/>
  <g fill="#ffffff" opacity="0.08">
    <circle cx="1040" cy="150" r="120"/>
    <circle cx="1120" cy="520" r="180"/>
    <circle cx="180" cy="600" r="140"/>
  </g>
  <rect x="80" y="120" width="92" height="8" rx="4" fill="#ffd166"/>
  <text x="80" y="104" class="kicker">POKOPIA PORTAL GUIDE</text>
  ${titleMarkup}
  <text x="80" y="520" class="meta">${escapeXml(String(guide.data_status || 'Guide'))} · ${escapeXml(String(guide.category || 'guide'))}</text>
  <text x="80" y="566" class="meta">${escapeXml(String(guide.data_status || 'Guide'))} · pokopia.cloud</text>
  <style>
    .kicker { font: 700 26px 'Segoe UI', system-ui, sans-serif; fill: #ffd166; letter-spacing: 4px; }
    .title { font: 800 58px 'Segoe UI', system-ui, sans-serif; fill: #ffffff; }
    .meta { font: 600 26px 'Segoe UI', system-ui, sans-serif; fill: #d8f3ef; }
  </style>
</svg>
`
}

function main() {
  fs.mkdirSync(guidesDir, { recursive: true })
  const guides = JSON.parse(
    fs.readFileSync(path.join(root, 'src/data/guides.json'), 'utf8').replace(/^﻿/, ''),
  )

  let created = 0
  let refreshed = 0
  for (const guide of guides.filter(isIndexableGuide)) {
    const target = path.join(guidesDir, `${guide.slug}.svg`)
    // A guide that already has a published local photo keeps it.
    if (guide.image_url && guide.image_url.startsWith('/') && !guide.image_url.endsWith(`${guide.slug}.svg`)) {
      if (fs.existsSync(path.join(root, 'public', guide.image_url.replace(/^\//, '')))) continue
    }
    const svg = coverSvg(guide)
    if (fs.existsSync(target)) {
      // A cover that carries a stale status label is rewritten, so the
      // artwork never calls a community page a source-backed guide.
      const existing = fs.readFileSync(target, 'utf8')
      if (existing.includes(`${guide.data_status || 'Guide'} · pokopia.cloud`)) continue
      fs.writeFileSync(target, svg)
      refreshed += 1
      continue
    }
    fs.writeFileSync(target, svg)
    created += 1
  }

  console.log(
    `Generated ${created} editorial guide cover(s) in public/images/guides, refreshed ${refreshed}.`,
  )
}

main()
