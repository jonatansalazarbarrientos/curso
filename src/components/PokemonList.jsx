import { useState, useEffect } from 'react'
import PokemonCard from './PokemonCard'
import './PokemonList.css'

function PokemonList() {
  const [pokemons, setPokemons] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchPokemons() {
      try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()

        const mapped = data.results.map((p) => {
          const id = Number(p.url.split('/').filter(Boolean).pop())
          return {
            id,
            name: p.name,
            sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
          }
        })

        setPokemons(mapped)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemons()
  }, [])

  if (loading) return <p className="pokemon-status">Loading...</p>
  if (error) return <p className="pokemon-status pokemon-error">Error: {error}</p>

  return (
    <section className="pokemon-grid">
      {pokemons.map((p) => (
        <PokemonCard key={p.id} name={p.name} id={p.id} sprite={p.sprite} />
      ))}
    </section>
  )
}

export default PokemonList
