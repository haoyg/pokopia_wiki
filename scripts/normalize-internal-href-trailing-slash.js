// One-off codemod: give every internal href in src/ the trailing slash that
// the exported routes actually use.
//
// The site is exported with trailingSlash: true, so /guides/foo/ is the real
// page and /guides/foo is answered with a 308. Every internal link that was
// written without the slash therefore costs a redirect hop on each click.
// next/link already normalizes the path it renders; raw <a href> and plain
// href strings do not.
//
// Usage: node scripts/normalize-internal-href-trailing-slash.js [--write]

const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const write = process.argv.includes('--write')

function walk(directory, files = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(entryPath, files)
    else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) files.push(entryPath)
  }
  return files
}

// Splits a literal href into path, query, and fragment. A '?' or '#' inside a
// template placeholder belongs to the placeholder, not to the URL.
function splitHref(value) {
  let depth = 0
  for (let index = 0; index < value.length; index += 1) {
    if (value.startsWith('${', index)) {
      depth += 1
      index += 1
      continue
    }
    if (value[index] === '}' && depth > 0) {
      depth -= 1
      continue
    }
    if (depth > 0) continue
    if (value[index] === '?' || value[index] === '#') {
      return { path: value.slice(0, index), rest: value.slice(index) }
    }
  }
  return { path: value, rest: '' }
}

// A path is a page route when its last segment has no file extension. Assets
// (/logo.svg, /apple-touch-icon.png) are served from their exact path.
function isPagePath(pathPart) {
  if (!pathPart.startsWith('/')) return false
  if (pathPart === '/') return false
  const lastSegment = pathPart.slice(pathPart.lastIndexOf('/') + 1)
  if (!lastSegment) return false
  if (lastSegment.includes('${')) return true
  return !lastSegment.includes('.')
}

function withTrailingSlash(value) {
  const { path: pathPart, rest } = splitHref(value)
  if (!isPagePath(pathPart)) return null
  if (pathPart.endsWith('/')) return null
  return `${pathPart}/${rest}`
}

const changes = []

for (const file of walk(path.join(root, 'src'))) {
  const source = fs.readFileSync(file, 'utf8')
  let updated = source

  // href="/page" and href='/page'
  updated = updated.replace(/href="(\/[^"]*)"/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `href="${next}"`
  })
  updated = updated.replace(/href='(\/[^']*)'/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `href='${next}'`
  })
  // href={`/page/${id}`}
  updated = updated.replace(/href=\{`(\/[^`]*)`\}/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `href={\`${next}\`}`
  })
  // url="/page" on a JSON-LD component
  updated = updated.replace(/\burl="(\/[^"]*)"/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `url="${next}"`
  })
  // href: '/page' and href: `/page/${id}` in data objects
  updated = updated.replace(/\bhref: *'([^']*)'/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `href: '${next}'`
  })
  updated = updated.replace(/\bhref: *`([^`]*)`/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `href: \`${next}\``
  })
  // url: '/page' and url: `/page/${id}` in JSON-LD data objects
  updated = updated.replace(/\burl: *'([^']*)'/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `url: '${next}'`
  })
  updated = updated.replace(/\burl: *`([^`]*)`/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `url: \`${next}\``
  })
  // route: '/page' in data objects that are rendered as links
  updated = updated.replace(/\broute: *'([^']*)'/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `route: '${next}'`
  })
  updated = updated.replace(/\broute: *`([^`]*)`/g, (match, value) => {
    const next = withTrailingSlash(value)
    if (!next) return match
    changes.push({ file, from: value, to: next })
    return `route: \`${next}\``
  })
  // tagHrefs: ['/page', '/page'] - arrays of link targets
  updated = updated.replace(/\btagHrefs: *\[([^\]]*)\]/g, (match, list) => {
    const nextList = list.replace(/'([^']*)'/g, (entry, value) => {
      const next = withTrailingSlash(value)
      if (!next) return entry
      changes.push({ file, from: value, to: next })
      return `'${next}'`
    })
    return `tagHrefs: [${nextList}]`
  })
  // const pageUrl = '/page' (used for canonicals and JSON-LD urls)
  updated = updated.replace(
    /(const (?:PAGE_URL|pageUrl) = *')([^']*)'/g,
    (match, prefix, value) => {
      const next = withTrailingSlash(value)
      if (!next) return match
      changes.push({ file, from: value, to: next })
      return `${prefix}${next}'`
    }
  )

  if (updated !== source) {
    if (write) fs.writeFileSync(file, updated)
    else console.log(`would change: ${path.relative(root, file)}`)
  }
}

console.log(`${changes.length} href(s) ${write ? 'updated' : 'to update'}.`)
for (const change of changes) {
  console.log(`${path.relative(root, change.file)}: ${change.from} -> ${change.to}`)
}
