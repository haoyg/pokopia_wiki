import type { Metadata } from 'next'
import './globals.css'
import { OrganizationJsonLd, WebsiteJsonLd } from '@/components/seo/JsonLd'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AnalyticsConsentProvider } from '@/components/analytics/AnalyticsConsentProvider'
import { BASE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Pokopia Portal',
    template: '%s | Pokopia Portal',
  },
  description: 'Independent Pokopia wiki with official source roundups, guides, Pokemon database pages, habitat notes, recipes, and planning tools.',
  keywords: [
    'Pokopia',
    'Pokopia wiki',
    'Pokopia guide',
    'Pokopia tips',
    'Pokopia Pokemon',
    'Pokopia habitat',
    'game guide',
    'Pokemon game',
    'gaming wiki',
  ],
  authors: [{ name: 'Pokopia Portal' }],
  creator: 'Pokopia Portal',
  publisher: 'Pokopia Portal',
  applicationName: 'Pokopia Portal',
  category: 'Gaming',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: ['/favicon-32x32.png'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Pokopia Portal',
    title: 'Pokopia Portal - Pokopia Wiki, Guides, and Source Notes',
    description: 'Official source roundups, guides, Pokemon database pages, habitat notes, recipes, and tools for Pokopia.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pokopia Portal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Portal',
    description: 'Pokopia wiki with official source notes, guides, Pokemon database pages, recipes, and tools.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* The feed link is written into the document head rather than into
            the metadata object, because a page that sets its own canonical
            URL replaces the layout's `alternates` block entirely. The feed
            has to be advertised on every page, including the ones with their
            own canonical URL. */}
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" title="Pokopia Portal News" />
        <WebsiteJsonLd />
        <OrganizationJsonLd />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <AnalyticsConsentProvider />
      </body>
    </html>
  )
}
