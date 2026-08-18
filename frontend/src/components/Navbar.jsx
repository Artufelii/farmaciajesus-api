import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../assets/logo_negativo.png'
import Searcher from './Searcher'
import { useWindowSize } from '../hooks/useWindowSize'

export default function Navbar({ productos = [] }) {
  const { width } = useWindowSize()
  const [showSearcher, setShowSearcher] = useState(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <img src={logo} alt="Farmacia Jesús" className="navbar__logo" />
        </Link>

        {width >= 560 ? (
          <div className="navbar__searcher">
            <Searcher productos={productos} placeholder="¿Qué estás buscando?" />
          </div>
        ) : (
          <button
            className="navbar__search-toggle"
            onClick={() => setShowSearcher(!showSearcher)}
            aria-label="Buscar"
          >
            &#128269;
          </button>
        )}

        <nav className="navbar__links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Inicio
          </NavLink>
          <NavLink to="/catalogo" className={({ isActive }) => (isActive ? 'active' : '')}>
            Catálogo
          </NavLink>
          <NavLink to="/cotizacion" className={({ isActive }) => (isActive ? 'active' : '')}>
            Cotización
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
            Admin
          </NavLink>
        </nav>
      </div>

      {width < 560 && showSearcher && (
        <div className="navbar__mobile-search">
          <Searcher productos={productos} placeholder="¿Qué estás buscando?" />
        </div>
      )}
    </header>
  )
}
