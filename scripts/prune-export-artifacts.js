const fs = require('fs')
const path = require('path')

/**
 * Post-build cleanup for the static export in `out/`.
 *
 * Next.js emits the not-found page twice:
 *   - out/404.html       (the Pages error document)
 *   - out/404/index.html (a routable /404/ URL that answers with HTTP 200)
 *
 * Cloudflare Pages serves any matched static asset with 200, so the routable
 * copy turns /404/ into a soft 404: a crawler gets a 200 response whose body
 * says the page does not exist. Bing reports that as "Soft 404" and it is the
 * only 200-status route on the site that describes a missing page.
 *
 * Deleting out/404/index.html removes the routable copy. Pages then falls back
 * to out/404.html with a real 404 status for unmatched requests, and /404/
 * stops resolving as a live route.
 */

const root = path.join(__dirname, '..')
const outDir = path.join(root, 'out')
const removed = []

function removeFile(target, label) {
  if (!fs.existsSync(target)) return
  fs.rmSync(target, { force: true })
  removed.push(label)
}

function removeDir(target, label) {
  if (!fs.existsSync(target)) return
  fs.rmSync(target, { recursive: true, force: true })
  removed.push(label)
}

if (!fs.existsSync(outDir)) {
  console.error('out/ does not exist. Run next build before pruning export artifacts.')
  process.exit(1)
}

const errorDocument = path.join(outDir, '404.html')
if (!fs.existsSync(errorDocument)) {
  console.error('out/404.html is missing. Cloudflare Pages needs it to serve the 404 error document.')
  process.exit(1)
}

removeFile(path.join(outDir, '404', 'index.html'), 'out/404/index.html')
removeFile(path.join(outDir, '404.html.txt'), 'out/404.html.txt')

const leftover = path.join(outDir, '404')
if (fs.existsSync(leftover)) {
  const entries = fs.readdirSync(leftover)
  if (entries.length === 0) {
    fs.rmdirSync(leftover)
    removed.push('out/404/')
  } else {
    console.error(`out/404/ still contains files that would answer with 200: ${entries.join(', ')}`)
    process.exit(1)
  }
}

// public/data/*.json are authoring copies of src/data/*.json. Nothing in the
// built site fetches them and no page links to them, so publishing them only
// exposes stale duplicate datasets to crawlers.
removeDir(path.join(outDir, 'data'), 'out/data/')

if (removed.length === 0) {
  console.log('export artifacts already pruned')
} else {
  console.log(`pruned export artifacts: ${removed.join(', ')}`)
}
