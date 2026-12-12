#!/usr/bin/env node
/**
 * Downloads the habitat pictures and records where each one came from.
 *
 * The habitat pages need a picture of the habitat they describe. The Habitat
 * Dex page for each habitat shows one, and that is the page the record is
 * read from, so the picture is taken from the same place rather than from a
 * separate image host.
 *
 * The pictures are Nintendo artwork. They are stored at reduced resolution
 * for identification and editorial reference, the same basis the Pokédex
 * artwork uses, and every file carries that basis in the manifest.
 *
 * Usage: node scripts/fetch-habitat-images.js
 */

const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')

const root = path.join(__dirname, '..')
const OUT_DIR = path.join(root, 'public', 'images', 'habitats')
const MANIFEST_PATH = path.join(root, 'src', 'data', 'habitat-image-manifest.json')
const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
const DELAY_MS = 500
const REVIEWED_AT = '2026-12-13'

const scraped = JSON.parse(
  fs.readFileSync(path.join(root, 'scraped_data', 'habitats_serebii.json'), 'utf8'),
)

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const images = []

  for (const habitat of scraped) {
    if (!habitat.image) continue
    const slug = slugify(habitat.name)
    const fileName = `${slug}.webp`
    const target = path.join(OUT_DIR, fileName)

    let width = 400
    let height = 278
    if (!fs.existsSync(target)) {
      const response = await fetch(habitat.image, { headers: { 'User-Agent': USER_AGENT } })
      if (!response.ok) {
        process.stdout.write(`missing ${slug} (HTTP ${response.status})\n`)
        continue
      }
      const buffer = Buffer.from(await response.arrayBuffer())
      if (buffer.length < 100) {
        process.stdout.write(`missing ${slug} (empty file)\n`)
        continue
      }
      // The picture is stored as a small WebP so that 275 of them can be
      // served without weighing down the deploy.
      const converted = await sharp(buffer)
        .resize({ width: 400, withoutEnlargement: true })
        .webp({ quality: 82, effort: 5 })
        .toBuffer()
      fs.writeFileSync(target, converted)
      const metadata = await sharp(converted).metadata()
      width = metadata.width || width
      height = metadata.height || height
      process.stdout.write(`read ${slug}\n`)
      await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
    } else {
      const metadata = await sharp(target).metadata()
      width = metadata.width || width
      height = metadata.height || height
    }

    images.push({
      slug,
      name: habitat.name,
      image_url: `/images/habitats/${fileName}`,
      width,
      height,
      image_alt: `${habitat.name} habitat picture`,
      image_source: 'Serebii — Pokémon Pokopia Habitat Dex',
      image_source_url: habitat.url,
      image_original_media: habitat.image,
      image_rights_status: 'fair_use_editorial',
      image_usage_basis:
        'Habitat artwork is used at reduced resolution for identification and editorial reference in an independently researched game database.',
      image_license_note:
        'The artwork is owned by Nintendo and The Pokémon Company. Serebii is the technical media source, not the copyright owner.',
      image_rights_reviewed_at: REVIEWED_AT,
    })
  }

  const manifest = {
    generated_at: REVIEWED_AT,
    source: 'Serebii — Pokémon Pokopia Habitat Dex',
    images,
  }
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`Wrote ${images.length} habitat images to public/images/habitats/.`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
