import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getMedicinas } from '../api'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'
import logo from '../assets/logo.png'
import anuncio1 from '../assets/anuncio1.jpg'
import anuncio2 from '../assets/anuncio2.jpg'
import anuncio3 from '../assets/anuncio3.jpg'

export default function Home() {
  const [medicinas, setMedicinas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getMedicinas()
      .then(setMedicinas)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const destacados = medicinas.slice(0, 4)

  return (
    <div>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <img src={logo} alt="Farmacia Jesús" className="hero__logo" />
            <p>Encuentra los mejores medicamentos y productos de higiene al mejor precio.</p>
            <Link to="/catalogo" className="btn btn--primary">
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section__title">Productos destacados</h2>
        {loading && <Spinner />}
        {error && <p className="error">{error}</p>}
        {!loading && !error && (
          <>
            <div className="grid">
              {destacados.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
            <div className="section__cta">
              <Link to="/catalogo" className="btn btn--outline">
                Ver todos los productos
              </Link>
            </div>
          </>
        )}
      </section>

      <section className="section section--grey">
        <div className="container">
          <h2 className="section__title">Promociones</h2>
          <div className="anuncios">
            <img src={anuncio1} alt="Promoción 1" className="anuncios__item" />
            <img src={anuncio2} alt="Promoción 2" className="anuncios__item" />
            <img src={anuncio3} alt="Promoción 3" className="anuncios__item" />
          </div>
        </div>
      </section>

      <section className="container section section--cta">
        <h2>¿Necesitas una cotización?</h2>
        <p>Envíanos tu solicitud y te responderemos a la brevedad.</p>
        <Link to="/cotizacion" className="btn btn--primary">
          Solicitar cotización
        </Link>
      </section>
    </div>
  )
}
