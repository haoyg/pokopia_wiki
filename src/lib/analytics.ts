/**
 * Analytics consent handling and the Microsoft Clarity loader.
 *
 * Clarity records sessions and heatmaps, so it must only ever run after the
 * visitor has explicitly accepted analytics. The script is therefore never
 * part of the exported HTML: it is injected from the browser once the consent
 * cookie says "granted". `scripts/check-analytics-consent.js` fails the build
 * if `clarity.ms` shows up in a rendered page.
 *
 * The project id below is the one Microsoft Clarity issued for
 * https://pokopia.cloud/. It is public by design, like the Clarity tag itself.
 */

export const CLARITY_PROJECT_ID = 'ziyglix6ku'

export const CONSENT_COOKIE_NAME = 'pokopia_analytics_consent'

export type AnalyticsConsent = 'granted' | 'denied'

/** Fired after the visitor accepts or declines, so the loader can react. */
export const CONSENT_CHANGE_EVENT = 'pokopia:analytics-consent-change'

/** Fired by the footer button that reopens the consent banner. */
export const CONSENT_SETTINGS_EVENT = 'pokopia:open-analytics-settings'

/** First-party cookies Clarity sets on our own domain. */
const CLARITY_COOKIE_NAMES = ['_clsk', '_clsk1', '_clsid', '_clsd']

function cookieSecuritySuffix(): string {
  if (typeof window === 'undefined') return ''
  return window.location.protocol === 'https:' ? '; Secure' : ''
}

export function readAnalyticsConsent(): AnalyticsConsent | null {
  if (typeof document === 'undefined') return null
  const pattern = new RegExp(`(?:^|; )${CONSENT_COOKIE_NAME}=([^;]*)`)
  const match = document.cookie.match(pattern)
  if (!match) return null
  const value = decodeURIComponent(match[1])
  return value === 'granted' || value === 'denied' ? value : null
}

export function writeAnalyticsConsent(consent: AnalyticsConsent): void {
  if (typeof document === 'undefined') return
  document.cookie = `${CONSENT_COOKIE_NAME}=${consent}; Max-Age=31536000; Path=/; SameSite=Lax${cookieSecuritySuffix()}`
}

/**
 * Remove the first-party cookies Clarity set, so a declined or withdrawn
 * consent does not leave an identifier behind on the visitor's device.
 */
export function clearClarityCookies(): void {
  if (typeof document === 'undefined') return
  const suffix = cookieSecuritySuffix()
  for (const name of CLARITY_COOKIE_NAMES) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${suffix}`
  }
}
