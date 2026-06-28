const BASE_URL = 'https://pokeapi.co/api/v2/pokemon'

export async function fetchPokemonByName(name) {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent(name.toLowerCase().trim())}`)
  if (!res.ok) {
    if (res.status === 404) return null
    throw new Error(`HTTP ${res.status}`)
  }
  const data = await res.json()
  return {
    id: data.id,
    name: data.name,
    sprite: data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    height: data.height,
    weight: data.weight,
  }
}

export async function fetchPokemonDetail(name) {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent(name.toLowerCase().trim())}`)
  if (!res.ok) {
    if (res.status === 404) return null
    throw new Error(`HTTP ${res.status}`)
  }
  const data = await res.json()
  return {
    id: data.id,
    name: data.name,
    sprite: data.sprites.front_default,
    types: data.types.map((t) => t.type.name),
    height: data.height,
    weight: data.weight,
    stats: data.stats.map((s) => ({
      name: s.stat.name,
      base: s.base_stat,
    })),
  }
}
