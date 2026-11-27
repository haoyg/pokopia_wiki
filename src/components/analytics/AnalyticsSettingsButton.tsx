'use client'

import { CONSENT_SETTINGS_EVENT } from '@/lib/analytics'

/** Footer control that reopens the analytics consent banner. */
export function AnalyticsSettingsButton() {
  return (
    <button
      type="button"
      className="footer-analytics-settings"
      onClick={() => window.dispatchEvent(new CustomEvent(CONSENT_SETTINGS_EVENT))}
    >
      Cookie &amp; analytics settings
    </button>
  )
}
