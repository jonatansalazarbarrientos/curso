import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchPokemonDetail } from '../services/pokemonApi'
import './PokemonDetail.css'

const STAT_LABELS = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
}

function PokemonDetail() {
  const { name } = useParams()
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const result = await fetchPokemonDetail(name)
        if (!result) {
          setError(`No Pokémon found with the name "${name}"`)
          return
        }
        setPokemon(result)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [name])

  if (loading) return <p className="detail-status">Loading...</p>
  if (error) return <p className="detail-status detail-error">Error: {error}</p>
  if (!pokemon) return null

  return (
    <div className="detail-container">
      <Link to="/" className="detail-back">&larr; Back</Link>
      <article className="detail-card">
        <span className="detail-id">#{String(pokemon.id).padStart(3, '0')}</span>
        <img src={pokemon.sprite} alt={pokemon.name} className="detail-sprite" />
        <h2 className="detail-name">{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>

        <div className="detail-types">
          {pokemon.types.map((t) => (
            <span key={t} className={`detail-type detail-type--${t}`}>{t}</span>
          ))}
        </div>

        <div className="detail-measures">
          <div className="detail-measure">
            <span className="detail-measure-label">Height</span>
            <span className="detail-measure-value">{(pokemon.height / 10).toFixed(1)} m</span>
          </div>
          <div className="detail-measure">
            <span className="detail-measure-label">Weight</span>
            <span className="detail-measure-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
          </div>
        </div>

        <div className="detail-stats">
          <h3 className="detail-stats-title">Base Stats</h3>
          {pokemon.stats.map((s) => (
            <div key={s.name} className="detail-stat-row">
              <span className="detail-stat-label">{STAT_LABELS[s.name] || s.name}</span>
              <span className="detail-stat-value">{s.base}</span>
              <div className="detail-stat-bar">
                <div className="detail-stat-fill" style={{ width: `${Math.min(s.base / 2.55, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  )
}

export default PokemonDetail
