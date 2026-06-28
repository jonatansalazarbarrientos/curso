import { useState } from 'react'
import { usePokemonSearch } from '../hooks/usePokemonSearch'
import PokemonCard from './PokemonCard'
import './PokemonSearch.css'

function PokemonSearch() {
  const [input, setInput] = useState('')
  const { pokemon, loading, error, search } = usePokemonSearch()

  function handleSubmit(e) {
    e.preventDefault()
    search(input)
  }

  return (
    <section className="pokemon-search">
      <form className="pokemon-search-form" onSubmit={handleSubmit}>
        <input
          className="pokemon-search-input"
          type="text"
          placeholder="Buscar Pokémon..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="pokemon-search-btn" type="submit" disabled={loading || !input.trim()}>
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && <p className="pokemon-search-error">{error}</p>}

      {pokemon && (
        <div className="pokemon-search-result">
          <PokemonCard name={pokemon.name} id={pokemon.id} sprite={pokemon.sprite} />
        </div>
      )}
    </section>
  )
}

export default PokemonSearch
