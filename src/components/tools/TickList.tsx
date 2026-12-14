'use client'

import { useEffect, useMemo, useState } from 'react'
import { normalizeHref } from '@/lib/site'

export type TickItem = {
  id: string
  label: string
  meta?: string
  href?: string
}

type Props = {
  storageKey: string
  items: TickItem[]
  emptyNote: string
  progressLabel: string
}

/**
 * A checklist that remembers what a reader ticked, in the browser only.
 *
 * Nothing is sent anywhere: the list lives in localStorage on the reader's own
 * device, and the page says so. The tool exists so a reader can track progress
 * against the source-checked records without the site storing anything.
 */
export function TickList({ storageKey, items, emptyNote, progressLabel }: Props) {
  const [ticked, setTicked] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey)
      if (stored) setTicked(JSON.parse(stored))
    } catch {
      /* a blocked storage API just means the list starts empty */
    }
    setReady(true)
  }, [storageKey])

  function toggle(id: string) {
    const next = ticked.includes(id) ? ticked.filter((entry) => entry !== id) : [...ticked, id]
    setTicked(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      /* the checkbox still works for this session */
    }
  }

  const visible = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return items
    return items.filter((item) =>
      `${item.label} ${item.meta || ''}`.toLowerCase().includes(normalizedQuery),
    )
  }, [items, query])

  return (
    <div className="tool-panel">
      <div className="tool-panel-header">
        <strong className="tool-section-heading">
          {ticked.length} of {items.length} {progressLabel}
        </strong>
        {ticked.length > 0 ? (
          <button
            type="button"
            className="tool-pill"
            onClick={() => {
              setTicked([])
              try {
                window.localStorage.removeItem(storageKey)
              } catch {
                /* nothing else to clear */
              }
            }}
          >
            Reset list
          </button>
        ) : null}
      </div>

      <label style={{ display: 'block', marginBottom: '1rem' }}>
        <span className="tool-form-label">Filter</span>
        <input
          className="tool-form-input"
          type="search"
          value={query}
          placeholder="Filter this list"
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      {visible.length === 0 ? (
        <p>{emptyNote}</p>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {visible.map((item) => {
            const isTicked = ticked.includes(item.id)
            return (
              <li
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid var(--color-border)',
                }}
              >
                <input
                  type="checkbox"
                  checked={isTicked}
                  onChange={() => toggle(item.id)}
                  aria-label={item.label}
                />
                <span style={{ flex: 1 }}>
                  {item.href ? <a href={normalizeHref(item.href)}>{item.label}</a> : item.label}
                  {item.meta ? (
                    <span style={{ display: 'block', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                      {item.meta}
                    </span>
                  ) : null}
                </span>
                {isTicked ? <span className="tool-badge tool-badge-resist">done</span> : null}
              </li>
            )
          })}
        </ul>
      )}

      <p style={{ marginTop: '1rem' }}>
        {ready
          ? 'Your ticks are stored in this browser only. Nothing is sent to the site, and clearing the list removes them.'
          : 'Loading your saved list.'}
      </p>
    </div>
  )
}
