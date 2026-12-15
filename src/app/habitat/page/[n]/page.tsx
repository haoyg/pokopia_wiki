import type { Metadata } from 'next'
import { canonicalUrl } from '@/lib/site'
import { publishedHabitatDetails } from '@/lib/habitatPublishing'
import { HUB_PAGE_SIZE } from '@/lib/pagination'
import { HabitatIndex } from '@/components/content/HabitatIndex'

type PageProps = {
  params: Promise<{ n: string }>
}

const pageCount = Math.ceil(publishedHabitatDetails.length / HUB_PAGE_SIZE)

export async function generateStaticParams() {
  // The first page of the habitat index keeps the /habitat/ address, so only
  // the pages after it are generated here.
  return Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => ({ n: String(index + 2) }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { n } = await params
  const page = Number(n)
  const title = `Pokopia Habitat List Page ${page}: Every Habitat and Its Pokémon`
  const description = `Page ${page} of ${pageCount} in the community Pokopia Habitat Dex: the items each habitat is built from, the Pokémon recorded for it, its rarity label, and the times and weather the reference gives.`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
    alternates: {
      canonical: canonicalUrl(`/habitat/page/${page}`),
    },
  }
}

export default async function HabitatIndexPageNumber({ params }: PageProps) {
  const { n } = await params
  return <HabitatIndex page={Number(n)} />
}
