import { Link } from 'react-router-dom'
import './PokemonCard.css'

function PokemonCard({ name, id, sprite }) {
  return (
    <Link to={`/pokemon/${name}`} className="pokemon-card-link">
      <article className="pokemon-card">
        <span className="pokemon-id">#{String(id).padStart(3, '0')}</span>
        <img src={sprite} alt={name} className="pokemon-sprite" loading="lazy" />
        <h3 className="pokemon-name">{name.charAt(0).toUpperCase() + name.slice(1)}</h3>
      </article>
    </Link>
  )
}

export default PokemonCard
