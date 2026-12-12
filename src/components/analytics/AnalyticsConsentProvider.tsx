'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { Clarity } from './Clarity'
import {
  AnalyticsConsent,
  CONSENT_CHANGE_EVENT,
  CONSENT_SETTINGS_EVENT,
  readAnalyticsConsent,
  writeAnalyticsConsent,
} from '@/lib/analytics'

/**
 * First-party consent banner for Microsoft Clarity.
 *
 * `undefined` means "the stored choice is not known yet", so the banner is
 * never part of the exported HTML and never flashes for a returning visitor
 * who already decided. `null` means "no decision yet", which is the only
 * state that shows the banner.
 */
export function AnalyticsConsentProvider() {
  const [decision, setDecision] = useState<AnalyticsConsent | null | undefined>(undefined)

  useEffect(() => {
    setDecision(readAnalyticsConsent())

    const openSettings = () => setDecision(null)
    window.addEventListener(CONSENT_SETTINGS_EVENT, openSettings)
    return () => window.removeEventListener(CONSENT_SETTINGS_EVENT, openSettings)
  }, [])

  const decide = useCallback((value: AnalyticsConsent) => {
    writeAnalyticsConsent(value)
    setDecision(value)
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: value }))
  }, [])

  return (
    <>
      <Clarity />
      {decision === null && (
        <section className="consent-banner" role="region" aria-label="Analytics consent">
          <div className="consent-banner-body">
            <p className="consent-banner-text">
              We use Microsoft Clarity to understand how the site is used so we can fix confusing pages.
              The script is only downloaded if you accept. See the{' '}
              <Link href="/privacy-policy/">Privacy Policy</Link> for details.
            </p>
            <div className="consent-banner-actions">
              <button type="button" className="consent-banner-button" onClick={() => decide('granted')}>
                Accept analytics
              </button>
              <button
                type="button"
                className="consent-banner-button consent-banner-button-secondary"
                onClick={() => decide('denied')}
              >
                Decline
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
