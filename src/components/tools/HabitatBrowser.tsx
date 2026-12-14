'use client'

import { useMemo, useState } from 'react'
import { habitatWindowText } from '@/lib/habitatPublishing'
import type { ToolHabitatDex, ToolPokemon } from '@/lib/toolData'
import { normalizeHref } from '@/lib/site'

type Props = {
  entries: ToolPokemon[]
  habitats: ToolHabitatDex[]
}

const MAX_HABITATS = 40
const MAX_POKEMON = 12

export function HabitatBrowser({ entries, habitats }: Props) {
  const [selectedHabitat, setSelectedHabitat] = useState('')
  const [habitatQuery, setHabitatQuery] = useState('')
  const [pokemonQuery, setPokemonQuery] = useState('')

  const habitat = habitats.find((entry) => entry.slug === selectedHabitat)

  const habitatMatches = useMemo(() => {
    const normalized = habitatQuery.trim().toLowerCase()
    if (!normalized) return []
    return habitats
      .filter((entry) => entry.name.toLowerCase().includes(normalized))
      .slice(0, MAX_HABITATS)
  }, [habitats, habitatQuery])

  const pokemonMatches = useMemo(() => {
    const normalized = pokemonQuery.trim().toLowerCase()
    if (!normalized) return []
    return entries
      .filter((entry) => entry.name.toLowerCase().includes(normalized))
      .slice(0, MAX_POKEMON)
  }, [entries, pokemonQuery])

  return (
    <div className="tool-panel">
      <div className="tool-panel-header">
        <strong className="tool-section-heading">
          {habitats.length} habitats in the Habitat Dex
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
          <span className="tool-form-label">Find a habitat</span>
          <input
            className="tool-form-input"
            type="search"
            value={habitatQuery}
            placeholder="Search a habitat name"
            onChange={(event) => setHabitatQuery(event.target.value)}
          />
        </label>
        <label>
          <span className="tool-form-label">Find a Pokémon</span>
          <input
            className="tool-form-input"
            type="search"
            value={pokemonQuery}
            placeholder="Search a Pokémon name"
            onChange={(event) => setPokemonQuery(event.target.value)}
          />
        </label>
      </div>

      {habitatQuery.trim() ? (
        <div style={{ marginTop: '1rem' }}>
          <h3 className="tool-section-heading">
            Habitats matching “{habitatQuery.trim()}”
          </h3>
          {habitatMatches.length === 0 ? (
            <p>No habitat in the Habitat Dex matches that name.</p>
          ) : (
            <div className="tool-pill-row">
              {habitatMatches.map((entry) => (
                <button
                  key={entry.slug}
                  type="button"
                  className="tool-pill"
                  onClick={() => setSelectedHabitat(entry.slug)}
                >
                  {entry.name} ({entry.pokemon.length})
                </button>
              ))}
            </div>
          )}
        </div>
      ) : null}

      {habitat ? (
        <div style={{ marginTop: '1rem' }}>
          <h3 className="tool-section-heading">
            Pokémon recorded in {habitat.name} ({habitat.pokemon.length})
          </h3>
          <p>
            Habitat #{String(habitat.no).padStart(3, '0')}.{' '}
            {habitat.requirements.length > 0
              ? `Built from ${habitat.requirements
                  .map((requirement) => `${requirement.quantity} ${requirement.item}`)
                  .join(', ')}.`
              : 'No build requirement is recorded for this habitat.'}
          </p>
          <div className="tool-card-grid">
            {habitat.pokemon.map((entry) => (
              <article key={entry.slug} className="tool-card">
                <div className="tool-profile-row">
                  {entry.pokedex_slug ? (
                    <img
                      className="tool-profile-img"
                      src={`/images/pokedex/${entry.pokedex_slug}.webp`}
                      alt={entry.name}
                      loading="lazy"
                      width={48}
                      height={48}
                    />
                  ) : null}
                  <div>
                    <strong>{entry.name}</strong>
                    <p>
                      {entry.rarity ? `${entry.rarity} rarity` : 'No rarity label recorded'} ·{' '}
                      {habitatWindowText(entry)}
                    </p>
                    {entry.locations.length > 0 ? (
                      <p>Locations: {entry.locations.join(', ')}</p>
                    ) : null}
                  </div>
                </div>
                <a className="tool-pill tool-pill-sm" href={normalizeHref(entry.href)}>
                  Open Pokédex entry
                </a>
              </article>
            ))}
          </div>
          <p style={{ marginTop: '1rem' }}>
            <a className="tool-pill tool-pill-sm" href={normalizeHref(habitat.href)}>
              Open the {habitat.name} habitat page
            </a>
          </p>
        </div>
      ) : null}

      {pokemonQuery.trim() ? (
        <div style={{ marginTop: '1rem' }}>
          <h3 className="tool-section-heading">
            Pokémon matching “{pokemonQuery.trim()}”
          </h3>
          {pokemonMatches.length === 0 ? (
            <p>No reviewed Pokémon matches that name.</p>
          ) : (
            <div className="tool-card-grid">
              {pokemonMatches.map((entry) => {
                const habitatsForPokemon = habitats.filter((habitatEntry) =>
                  habitatEntry.pokemon.some((recorded) => recorded.slug === entry.slug),
                )
                return (
                  <article key={entry.slug} className="tool-card">
                    <strong>{entry.name}</strong>
                    {habitatsForPokemon.length === 0 ? (
                      <p>No habitat in the Habitat Dex records it.</p>
                    ) : (
                      <p>
                        Habitats:{' '}
                        {habitatsForPokemon
                          .map((habitatEntry) => habitatEntry.name)
                          .join(', ')}
                      </p>
                    )}
                    <a className="tool-pill tool-pill-sm" href={normalizeHref(entry.href)}>
                      Open Pokédex entry
                    </a>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      ) : null}
    </div>
  )
}
