/**
 * Fails the build when the analytics setup stops being opt-in.
 *
 * The rules this enforces:
 *   1. No rendered page may contain the Clarity tag. The script is injected
 *      from the browser after consent, so a static export must never carry it.
 *   2. The Clarity loader must be gated on an explicit "granted" decision.
 *   3. The consent banner and the footer control that reopens it must exist.
 *   4. The privacy policy must disclose Microsoft Clarity.
 *   5. The consent configuration must record the analytics provider and the
 *      opt-in requirement.
 */

const fs = require('node:fs')
const path = require('node:path')

const root = process.cwd()
const outDir = path.join(root, 'out')
const issues = []

function htmlFiles(directory) {
  if (!fs.existsSync(directory)) return []
  const files = []
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...htmlFiles(full))
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(full)
  }
  return files
}

const analyticsConfig = JSON.parse(
  fs.readFileSync(path.join(root, 'config/consent-management.json'), 'utf8'),
)

if (analyticsConfig.analytics_enabled !== true) {
  issues.push('config/consent-management.json must record analytics_enabled as true')
}
if (analyticsConfig.analytics_provider !== 'Microsoft Clarity') {
  issues.push('config/consent-management.json must record Microsoft Clarity as the analytics provider')
}
if (analyticsConfig.analytics_requires_opt_in !== true) {
  issues.push('config/consent-management.json must record analytics_requires_opt_in as true')
}
if (analyticsConfig.ads_enabled !== false) {
  issues.push('config/consent-management.json must keep ads_enabled as false')
}

// 1. The Clarity tag must not be part of any exported page.
const rendered = htmlFiles(outDir)
for (const file of rendered) {
  const html = fs.readFileSync(file, 'utf8')
  if (/clarity\.ms/i.test(html)) {
    issues.push(`${path.relative(root, file)} contains the Clarity tag; it must only load after consent`)
  }
}

// 2. The loader must be gated on consent.
const loaderPath = path.join(root, 'src/components/analytics/Clarity.tsx')
if (!fs.existsSync(loaderPath)) {
  issues.push('src/components/analytics/Clarity.tsx is missing')
} else {
  const loader = fs.readFileSync(loaderPath, 'utf8')
  if (!/readAnalyticsConsent\(\)\s*===\s*'granted'/.test(loader)) {
    issues.push('the Clarity loader must only run when the consent decision is "granted"')
  }
  if (!/consentv2/.test(loader)) {
    issues.push('the Clarity loader must set the consentv2 signal')
  }
}

// 3. The consent banner and the footer control must exist.
for (const file of [
  'src/components/analytics/AnalyticsConsentProvider.tsx',
  'src/components/analytics/AnalyticsSettingsButton.tsx',
  'src/lib/analytics.ts',
]) {
  if (!fs.existsSync(path.join(root, file))) {
    issues.push(`${file} is missing`)
  }
}

// 4. The privacy policy must disclose the provider.
const privacyPath = path.join(outDir, 'privacy-policy', 'index.html')
if (!fs.existsSync(privacyPath)) {
  issues.push('out/privacy-policy/index.html is missing')
} else {
  const privacy = fs.readFileSync(privacyPath, 'utf8')
  if (!/Microsoft Clarity/.test(privacy)) {
    issues.push('the privacy policy does not disclose Microsoft Clarity')
  }
  if (!/Cookie &amp; analytics settings/.test(privacy)) {
    issues.push('the privacy policy does not explain how to change the analytics choice')
  }
}

if (issues.length > 0) {
  console.error('Analytics consent check failed:')
  for (const issue of issues) console.error(`- ${issue}`)
  process.exit(1)
}

console.log(
  `Analytics consent check passed: Clarity is opt-in only and absent from ${rendered.length} exported pages.`,
)
