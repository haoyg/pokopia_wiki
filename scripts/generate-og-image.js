/**
 * Renders the SVG social preview images into PNG.
 *
 * The SVG files stay the design source. The PNGs exist because Facebook,
 * Twitter, LinkedIn and Slack do not render an SVG og:image: a page that
 * points at one gets no social preview at all. The rendered size is
 * 1200x630, the size every one of those platforms lays out for a
 * summary_large_image card.
 */

const fs = require('node:fs')
const path = require('node:path')
const sharp = require('sharp')

const root = path.join(__dirname, '..')
const WIDTH = 1200
const HEIGHT = 630

// The site identity asset budget. A preview image is fetched by a social
// crawler on every share, so a heavier file costs a share.
const MAX_BYTES = 100 * 1024

const TARGETS = [
  { source: 'public/og-image.svg', output: 'public/og-image.png' },
  { source: 'public/og-tier-list.svg', output: 'public/og-tier-list.png' },
]

async function render(target) {
  const sourcePath = path.join(root, target.source)
  const outputPath = path.join(root, target.output)

  if (!fs.existsSync(sourcePath)) {
    console.error(`Missing ${target.source}`)
    process.exit(1)
  }

  const svg = fs.readFileSync(sourcePath)
  // density 72 renders the SVG at its own width and height. Any other value
  // scales it, because librsvg treats 72dpi as 1:1.
  // effort 10 is the slowest and best deflate search. The difference against
  // the default effort is about 80 KB on the main image, which is the
  // difference between fitting under the identity asset budget and not.
  const png = await sharp(svg, { density: 72 })
    .resize(WIDTH, HEIGHT, { fit: 'fill' })
    .png({ compressionLevel: 9, effort: 10 })
    .toBuffer()

  const meta = await sharp(png).metadata()
  if (meta.width !== WIDTH || meta.height !== HEIGHT) {
    console.error(`${target.output} rendered at ${meta.width}x${meta.height}, expected ${WIDTH}x${HEIGHT}`)
    process.exit(1)
  }

  if (png.length > MAX_BYTES) {
    console.error(
      `${target.output} is ${Math.round(png.length / 1024)} KB, over the ${Math.round(MAX_BYTES / 1024)} KB identity asset budget`,
    )
    process.exit(1)
  }

  fs.writeFileSync(outputPath, png)
  console.log(
    `Generated ${target.output} (${WIDTH}x${HEIGHT}, ${Math.round(png.length / 1024)} KB) from ${target.source}.`,
  )
}

async function main() {
  for (const target of TARGETS) {
    await render(target)
  }
}

main().catch((error) => {
  console.error(`failed: ${error.message}`)
  process.exit(1)
})
