import { Routes, Route } from 'react-router-dom'
import PokemonList from './components/PokemonList'
import PokemonSearch from './components/PokemonSearch'
import PokemonDetail from './components/PokemonDetail'
import './App.css'

function App() {
  return (
    <>
      <h1 className="app-title">Pokédex</h1>
      <Routes>
        <Route path="/" element={
          <>
            <PokemonSearch />
            <PokemonList />
          </>
        } />
        <Route path="/pokemon/:name" element={<PokemonDetail />} />
      </Routes>
    </>
  )
}

export default App
