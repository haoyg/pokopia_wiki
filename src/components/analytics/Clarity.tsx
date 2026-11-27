'use client'

import { useEffect } from 'react'
import {
  CLARITY_PROJECT_ID,
  CONSENT_CHANGE_EVENT,
  clearClarityCookies,
  readAnalyticsConsent,
} from '@/lib/analytics'

declare global {
  interface Window {
    clarity?: (command: string, options?: Record<string, string>) => void
  }
}

function loadClarity(): void {
  if (typeof document === 'undefined') return
  if (document.querySelector('script[data-clarity]')) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}?ref=bwt`
  script.setAttribute('data-clarity', 'true')
  script.addEventListener('load', () => {
    try {
      // Ad analytics stay denied; only product analytics are enabled.
      window.clarity?.('consentv2', { analytics: 'granted', ad: 'denied' })
    } catch {
      // A failed consent call must not break the page.
    }
  })
  document.head.appendChild(script)
}

function unloadClarity(): void {
  if (typeof document === 'undefined') return
  document.querySelectorAll('script[data-clarity]').forEach((node) => node.remove())
  try {
    window.clarity?.('consentv2', { analytics: 'denied', ad: 'denied' })
  } catch {
    // Ignore: the script may already be gone.
  }
  clearClarityCookies()
}

/**
 * Loads Microsoft Clarity only while analytics consent is "granted".
 * Nothing about Clarity is present in the exported HTML, so crawlers and
 * visitors who declined never download the tag.
 */
export function Clarity() {
  useEffect(() => {
    const sync = () => {
      if (readAnalyticsConsent() === 'granted') {
        loadClarity()
      } else {
        unloadClarity()
      }
    }

    sync()
    window.addEventListener(CONSENT_CHANGE_EVENT, sync)
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, sync)
  }, [])

  return null
}
