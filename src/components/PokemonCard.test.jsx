import { render, screen } from '@testing-library/react'
import PokemonCard from './PokemonCard'

const defaultProps = {
  name: 'pikachu',
  id: 25,
  sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
}

describe('PokemonCard', () => {
  it('renders the capitalized name', () => {
    render(<PokemonCard {...defaultProps} />)
    expect(screen.getByText('Pikachu')).toBeInTheDocument()
  })

  it('renders the formatted ID with # prefix and zero-padding', () => {
    render(<PokemonCard {...defaultProps} />)
    expect(screen.getByText('#025')).toBeInTheDocument()
  })

  it('renders the sprite with correct src and alt', () => {
    render(<PokemonCard {...defaultProps} />)
    const img = screen.getByRole('img', { name: 'pikachu' })
    expect(img).toHaveAttribute('src', defaultProps.sprite)
    expect(img).toHaveAttribute('loading', 'lazy')
  })

  it('uses article element as the card wrapper', () => {
    const { container } = render(<PokemonCard {...defaultProps} />)
    expect(container.querySelector('article.pokemon-card')).toBeInTheDocument()
  })
})
