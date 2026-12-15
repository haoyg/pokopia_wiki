import type { Metadata } from 'next'
import guidesData from '@/data/guides.json'
import { canonicalUrl } from '@/lib/site'
import { isIndexableGuide } from '@/lib/indexing'
import { HUB_PAGE_SIZE } from '@/lib/pagination'
import { GuidesIndex } from '@/components/content/GuidesIndex'

type PageProps = {
  params: Promise<{ n: string }>
}

const publishedGuides = guidesData.filter(isIndexableGuide)
const pageCount = Math.ceil(publishedGuides.length / HUB_PAGE_SIZE)

export async function generateStaticParams() {
  // The first page of the guide index keeps the /guides/ address, so only the
  // pages after it are generated here.
  return Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => ({ n: String(index + 2) }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { n } = await params
  const page = Number(n)
  const title = `Pokopia Guides Page ${page}: Walkthroughs and Routes`
  const description = `Source-backed Pokopia route guides, page ${page} of ${pageCount}: walkthroughs, farming routes, and team advice, each one checked against cited Nintendo and Pokemon source pages.`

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
      canonical: canonicalUrl(`/guides/page/${page}`),
    },
  }
}

export default async function GuidesPageNumber({ params }: PageProps) {
  const { n } = await params
  return <GuidesIndex page={Number(n)} />
}
