import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatPrecio, getPrecioDescuento } from '../utils/precio'

export default function Searcher({ placeholder = '¿Qué estás buscando?', productos = [] }) {
  const [search, setSearch] = useState([])

  const handleSearch = ({ target }) => {
    const texto = target.value.toLowerCase()
    if (texto === '') return setSearch([])

    const resultados = productos.filter((objeto) => {
      const nombre = (objeto.name || '').toLowerCase()
      const categoria = (objeto.categoria || '').toLowerCase()
      const marca = (objeto.marca || '').toLowerCase()
      const substancia = (objeto.substancia || '').toLowerCase()
      const codigo = objeto.codigo || ''

      return (
        nombre.indexOf(texto) !== -1 ||
        categoria.indexOf(texto) !== -1 ||
        marca.indexOf(texto) !== -1 ||
        substancia.indexOf(texto) !== -1 ||
        codigo.indexOf(texto) !== -1
      )
    })

    setSearch(resultados)
  }

  const handleReset = () => {
    setTimeout(() => setSearch([]), 100)
  }

  return (
    <div className="searcher">
      <input
        type="text"
        placeholder={placeholder}
        onKeyUp={handleSearch}
        onBlur={handleReset}
        onFocus={(e) => e.target.value !== '' && handleSearch(e)}
      />
      <span className="searcher__icon" aria-hidden="true">
        &#128269;
      </span>
      {search.length !== 0 && (
        <div className="searcher__result">
          {search.map((item) => (
            <Link to={`/catalogo/${item._id}`} key={item._id}>
              <div className="searcher__result-item">
                <div className="searcher__img">
                  {item.image && <img src={item.image} alt={item.name} />}
                </div>
                <div className="searcher__info">
                  <p className="searcher__name">{item.name}</p>
                  <p>{item.substancia}</p>
                  <p>{item.presentacion}</p>
                  <p>
                    <strong>
                      {(() => {
                        const d = getPrecioDescuento(item)
                        return d ? (
                          <>
                            <span className="precio__old">{formatPrecio(item.precio)}</span>{' '}
                            <span className="precio__new">{formatPrecio(d)}</span>
                          </>
                        ) : (
                          formatPrecio(item.precio)
                        )
                      })()}
                    </strong>
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}