// Shared pagination for the hub pages.
//
// A hub page that lists every record in the database puts all of them in one
// HTML document. The Pokédex alone renders 385 cards, and the document ships
// that content twice: once as markup and once inside the React server
// component payload. The result is a page of more than a megabyte that a
// phone spends seconds parsing.
//
// The hub pages are split into numbered pages instead. Each document carries
// a fixed slice of the list, every record still has a plain link from the
// page that lists it, and the extra pages are indexable pages of their own.

import hubPagination from '@/data/hub-pagination.json'

export const HUB_PAGE_SIZE = hubPagination.pageSize

export type HubPage<T> = {
  items: T[]
  page: number
  pageCount: number
  total: number
  hasPrevious: boolean
  hasNext: boolean
  previousHref: string | null
  nextHref: string | null
  firstHref: string
  lastHref: string
}

// The address of one numbered page of a hub. The first page keeps the hub's
// own address so the canonical URL of the index never changes.
export function hubPageHref(basePath: string, page: number) {
  return page <= 1 ? `${basePath}/` : `${basePath}/page/${page}/`
}

// Slices a list into a numbered page. A page number outside the range is
// pulled back to the nearest page that exists rather than rendering nothing.
export function paginateHub<T>(
  items: T[],
  requestedPage: number,
  basePath: string,
  size: number = HUB_PAGE_SIZE,
): HubPage<T> {
  const pageCount = Math.max(1, Math.ceil(items.length / size))
  const parsed = Number(requestedPage)
  const page = Math.min(Math.max(1, Number.isFinite(parsed) ? Math.trunc(parsed) : 1), pageCount)
  const start = (page - 1) * size
  return {
    items: items.slice(start, start + size),
    page,
    pageCount,
    total: items.length,
    hasPrevious: page > 1,
    hasNext: page < pageCount,
    previousHref: page > 1 ? hubPageHref(basePath, page - 1) : null,
    nextHref: page < pageCount ? hubPageHref(basePath, page + 1) : null,
    firstHref: hubPageHref(basePath, 1),
    lastHref: hubPageHref(basePath, pageCount),
  }
}
