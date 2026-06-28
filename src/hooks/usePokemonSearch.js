import { useState, useCallback } from 'react'
import { fetchPokemonByName } from '../services/pokemonApi'

export function usePokemonSearch() {
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const search = useCallback(async (name) => {
    if (!name.trim()) return
    setLoading(true)
    setError(null)
    setPokemon(null)
    try {
      const result = await fetchPokemonByName(name)
      if (!result) {
        setError(`No se encontró ningún Pokémon con el nombre "${name.trim()}"`)
        return
      }
      setPokemon(result)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  return { pokemon, loading, error, search }
}
