import type { Metadata } from 'next'
import { canonicalUrl } from '@/lib/site'
import { GuidesIndex } from '@/components/content/GuidesIndex'

export const metadata: Metadata = {
  title: 'Pokopia Guides: Walkthroughs and Routes',
  description:
    'Source-backed Pokopia route guides built on cited Nintendo and Pokemon official pages, with every guide listing the sources it rests on.',
  keywords: [
    'Pokopia guides',
    'Pokopia route guide',
    'Pokopia farming guide',
    'Pokopia how to',
    'Pokopia walkthrough',
    'Pokopia tips',
    'Pokopia starter guide',
    'Pokopia recipe guide',
  ],
  openGraph: {
    title: 'Pokopia Guides: Walkthroughs and Routes',
    description: 'Source-backed route guides, official context, and planning tools for Pokopia.',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pokopia Guides: Walkthroughs and Routes',
    description: 'Source-backed route guides, official context, and planning tools for Pokopia.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: canonicalUrl('/guides'),
  },
}

export default function GuidesPage() {
  return <GuidesIndex page={1} />
}
