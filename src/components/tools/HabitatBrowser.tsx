'use client'

import { useMemo, useState } from 'react'
import type { ToolHabitat, ToolPokemon } from '@/lib/toolData'

type Props = {
  entries: ToolPokemon[]
  habitats: ToolHabitat[]
}

export function HabitatBrowser({ entries, habitats }: Props) {
  const [selectedHabitat, setSelectedHabitat] = useState('')
  const [query, setQuery] = useState('')

  const habitat = habitats.find((entry) => entry.name === selectedHabitat)

  const matches = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return []
    return entries
      .filter((entry) => entry.name.toLowerCase().includes(normalizedQuery))
      .slice(0, 12)
  }, [entries, query])

  return (
    <div className="tool-panel">
      <div className="tool-panel-header">
        <strong className="tool-section-heading">
          {habitats.length} habitats in the source-checked Pokédex
        </strong>
        {selectedHabitat ? (
          <button
            type="button"
            className="tool-pill"
            onClick={() => setSelectedHabitat('')}
          >
            Clear habitat
          </button>
        ) : null}
      </div>

      <div className="tool-form-grid">
        <label>
          <span className="tool-form-label">Pick a habitat</span>
          <select
            className="tool-form-input"
            value={selectedHabitat}
            onChange={(event) => setSelectedHabitat(event.target.value)}
          >
            <option value="">Choose a habitat</option>
            {habitats.map((entry) => (
              <option key={entry.name} value={entry.name}>
                {entry.name} ({entry.pokemon.length})
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="tool-form-label">Find a Pokémon</span>
          <input
            className="tool-form-input"
            type="search"
            value={query}
            placeholder="Search a Pokémon name"
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>

      {habitat ? (
        <div style={{ marginTop: '1rem' }}>
          <h3 className="tool-section-heading">
            Pokémon recorded in {habitat.name} ({habitat.pokemon.length})
          </h3>
          <div className="tool-card-grid">
            {habitat.pokemon.map((entry) => (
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
                    </div>
                  </div>
                </div>
                <a className="tool-pill tool-pill-sm" href={entry.href}>
                  Open Pokédex entry
                </a>
              </article>
            ))}
          </div>
          <p style={{ marginTop: '1rem' }}>
            The Pokédex records the habitat each Pokémon uses. It does not record spawn
            windows, spawn rates, weather windows, or difficulty, so this planner cannot
            show them.
          </p>
        </div>
      ) : null}

      {query.trim() ? (
        <div style={{ marginTop: '1rem' }}>
          <h3 className="tool-section-heading">Pokémon matching “{query.trim()}”</h3>
          {matches.length === 0 ? (
            <p>No reviewed Pokémon matches that name.</p>
          ) : (
            <div className="tool-card-grid">
              {matches.map((entry) => (
                <article key={entry.slug} className="tool-card">
                  <strong>{entry.name}</strong>
                  <p>
                    Habitats: {entry.habitats.length > 0 ? entry.habitats.join(', ') : 'none recorded'}
                  </p>
                  <a className="tool-pill tool-pill-sm" href={entry.href}>
                    Open Pokédex entry
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
