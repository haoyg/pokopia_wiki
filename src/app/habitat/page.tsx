import type { Metadata } from 'next'
import { canonicalUrl } from '@/lib/site'
import { HabitatIndex } from '@/components/content/HabitatIndex'

const TITLE = 'Pokopia Habitat List — Every Habitat and Its Pokémon'
const DESCRIPTION =
  'Every habitat in the community Pokopia Habitat Dex, with the items it is built from, the Pokémon recorded for it, their rarity and the times and weather the reference gives.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Pokopia habitats',
    'Pokopia habitat list',
    'Pokopia habitat dex',
    'Pokopia habitat building',
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: canonicalUrl('/habitat'),
  },
}

export default function HabitatIndexPage() {
  return <HabitatIndex page={1} />
}
