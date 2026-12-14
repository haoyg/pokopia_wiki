'use client'

import { useMemo, useState } from 'react'
import type { ToolPokemon } from '@/lib/toolData'
import { normalizeHref } from '@/lib/site'

type Props = {
  entries: ToolPokemon[]
  types: string[]
  specialties: string[]
  habitats: string[]
}

export function PokemonSearch({ entries, types, specialties, habitats }: Props) {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('all')
  const [specialty, setSpecialty] = useState('all')
  const [habitat, setHabitat] = useState('all')

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return entries.filter((entry) => {
      if (type !== 'all' && !entry.types.includes(type)) return false
      if (specialty !== 'all' && !entry.specialties.includes(specialty)) return false
      if (habitat !== 'all' && !entry.habitats.includes(habitat)) return false
      if (!normalizedQuery) return true
      return [
        entry.name,
        entry.types.join(' '),
        entry.specialties.join(' '),
        entry.habitats.join(' '),
      ]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    })
  }, [entries, query, type, specialty, habitat])

  const hasFilters = Boolean(query.trim()) || type !== 'all' || specialty !== 'all' || habitat !== 'all'

  return (
    <div className="tool-panel">
      <div className="tool-panel-header">
        <strong className="tool-section-heading">
          {results.length} of {entries.length} reviewed Pokémon
        </strong>
        {hasFilters ? (
          <button
            type="button"
            className="tool-pill"
            onClick={() => {
              setQuery('')
              setType('all')
              setSpecialty('all')
              setHabitat('all')
            }}
          >
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="tool-form-grid">
        <label>
          <span className="tool-form-label">Search</span>
          <input
            className="tool-form-input"
            type="search"
            value={query}
            placeholder="Name, type, specialty or habitat"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label>
          <span className="tool-form-label">Type</span>
          <select
            className="tool-form-input"
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option value="all">All types</option>
            {types.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="tool-form-label">Specialty</span>
          <select
            className="tool-form-input"
            value={specialty}
            onChange={(event) => setSpecialty(event.target.value)}
          >
            <option value="all">All specialties</option>
            {specialties.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="tool-form-label">Habitat</span>
          <select
            className="tool-form-input"
            value={habitat}
            onChange={(event) => setHabitat(event.target.value)}
          >
            <option value="all">All habitats</option>
            {habitats.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>
      </div>

      {results.length === 0 ? (
        <p className="tool-next-steps">
          No reviewed Pokémon match those filters. The Pokédex records names, types,
          specialties, and habitats only, so a filter that is not one of those fields
          returns nothing.
        </p>
      ) : (
        <div className="tool-card-grid" style={{ marginTop: '1rem' }}>
          {results.map((entry) => (
            <article key={entry.slug} className="tool-card">
              <div className="tool-profile-row">
                <img
                  className="tool-profile-img"
                  src={`/images/pokedex/${entry.slug}.webp`}
                  alt={entry.name}
                  loading="lazy"
                  width={48}
                  height={48}
                />
                <div>
                  <strong>{entry.name}</strong>
                  <div className="tool-pill-row" style={{ marginTop: '0.35rem' }}>
                    {entry.types.map((value) => (
                      <span key={value} className="tool-badge tool-badge-blue">
                        {value}
                      </span>
                    ))}
                    {entry.specialties.map((value) => (
                      <span key={value} className="tool-badge tool-badge-gray">
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <p>
                Habitats: {entry.habitats.length > 0 ? entry.habitats.join(', ') : 'none recorded'}
              </p>
              <a className="tool-pill tool-pill-sm" href={normalizeHref(entry.href)}>
                Open Pokédex entry
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
