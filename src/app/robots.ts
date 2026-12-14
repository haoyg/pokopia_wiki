import { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/site'

export const dynamic = 'force-static'

// Paths that are permanently excluded from the index and carry no editorial
// value. Every one of these is an unconditional `noindex` page (not a page
// waiting on the content verification gate), so crawlers should not spend
// quota on them.
//
// Deliberately NOT listed: /guides/ and /pokedex/. Those pages are `noindex`
// only while they wait for the shared publishing gate to pass, so they must
// stay crawlable for the gate to be able to open them later.
//
// Deliberately NOT listed: /tags/. Both the tag index and the per-tag detail
// pages are published records listed in the sitemap, so they must stay
// crawlable.
const DISALLOWED_PATHS = [
  '/api/',
  '/admin/',
  '/search/',
  '/tools/',
  '/community/',
  '/builds/',
  // Next.js RSC flight payloads: crawlable text/plain duplicates of every
  // page's content. /ads.txt and the IndexNow key file are not matched.
  '/index.txt',
  '/*/index.txt',
  // Every query-string variant is a duplicate of its canonical path.
  '/*?',
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: 'Mediapartners-Google', allow: '/' },
      { userAgent: '*', allow: '/', disallow: DISALLOWED_PATHS },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
