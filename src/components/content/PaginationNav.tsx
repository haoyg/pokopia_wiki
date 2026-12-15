import Link from 'next/link'
import { hubPageHref } from '@/lib/pagination'

type PaginationNavProps = {
  basePath: string
  page: number
  pageCount: number
  total: number
  itemLabel: string
}

// The page links at the foot of a hub page. Every number is a plain link so a
// crawler can reach every page of the list, and the previous and next links
// keep the pages chained together.
export function PaginationNav({ basePath, page, pageCount, total, itemLabel }: PaginationNavProps) {
  if (pageCount <= 1) return null

  const windowSize = 2
  const numbers: number[] = []
  for (let candidate = page - windowSize; candidate <= page + windowSize; candidate += 1) {
    if (candidate >= 1 && candidate <= pageCount) numbers.push(candidate)
  }

  const linkStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '40px',
    padding: '8px 12px',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    textDecoration: 'none',
    color: 'var(--color-text)',
    background: 'var(--color-bg-card)',
  } as const

  const currentStyle = {
    ...linkStyle,
    background: 'var(--color-primary)',
    borderColor: 'var(--color-primary)',
    color: '#fff',
    fontWeight: 700,
  } as const

  const disabledStyle = {
    ...linkStyle,
    opacity: 0.45,
    pointerEvents: 'none',
  } as const

  return (
    <nav className="hub-pagination" aria-label={`${itemLabel} pages`}>
      <p style={{ margin: '0 0 var(--space-3)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
        Page {page} of {pageCount} · {total} {itemLabel}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', alignItems: 'center' }}>
        {page > 1 ? (
          <Link href={hubPageHref(basePath, page - 1)} rel="prev" style={linkStyle}>
            ← Previous
          </Link>
        ) : (
          <span aria-hidden="true" style={disabledStyle}>
            ← Previous
          </span>
        )}

        {numbers[0] > 1 ? (
          <>
            <Link href={hubPageHref(basePath, 1)} style={linkStyle}>1</Link>
            {numbers[0] > 2 ? <span aria-hidden="true">…</span> : null}
          </>
        ) : null}

        {numbers.map((number) =>
          number === page ? (
            <span key={number} aria-current="page" style={currentStyle}>
              {number}
            </span>
          ) : (
            <Link key={number} href={hubPageHref(basePath, number)} style={linkStyle}>
              {number}
            </Link>
          ),
        )}

        {numbers[numbers.length - 1] < pageCount ? (
          <>
            {numbers[numbers.length - 1] < pageCount - 1 ? <span aria-hidden="true">…</span> : null}
            <Link href={hubPageHref(basePath, pageCount)} style={linkStyle}>{pageCount}</Link>
          </>
        ) : null}

        {page < pageCount ? (
          <Link href={hubPageHref(basePath, page + 1)} rel="next" style={linkStyle}>
            Next →
          </Link>
        ) : (
          <span aria-hidden="true" style={disabledStyle}>
            Next →
          </span>
        )}
      </div>
    </nav>
  )
}
