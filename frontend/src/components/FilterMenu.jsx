import { useState } from 'react'

export default function FilterMenu({ clases = [], marcas = [], handleClass }) {
  const [mostrarCategoria, setMostrarCategoria] = useState(true)
  const [mostrarMarca, setMostrarMarca] = useState(true)
  const [mostrarPrecio, setMostrarPrecio] = useState(true)

  return (
    <div className="menu">
      <button className="menu__filtros" onClick={() => setMostrarCategoria(!mostrarCategoria)}>
        <span>Categoría</span>
        <span className="menu__indicator">{mostrarCategoria ? '+' : '−'}</span>
      </button>
      {!mostrarCategoria && (
        <div className="menu__listas">
          <ul>
            <li onClick={handleClass} data-tipo="clase" data-valor="Todo">
              Todo
            </li>
            {clases.map((item) => (
              <li onClick={handleClass} data-tipo="clase" data-valor={item.clase} key={item._id}>
                {item.clase}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button className="menu__filtros" onClick={() => setMostrarMarca(!mostrarMarca)}>
        <span>Marca</span>
        <span className="menu__indicator">{mostrarMarca ? '+' : '−'}</span>
      </button>
      {!mostrarMarca && (
        <div className="menu__listas">
          <ul>
            <li onClick={handleClass} data-tipo="marca" data-valor="Todo">
              Todo
            </li>
            {marcas.map((item) => (
              <li onClick={handleClass} data-tipo="marca" data-valor={item.marca} key={item._id}>
                {item.marca}
              </li>
            ))}
          </ul>
        </div>
      )}

      <button className="menu__filtros" onClick={() => setMostrarPrecio(!mostrarPrecio)}>
        <span>Precio</span>
        <span className="menu__indicator">{mostrarPrecio ? '+' : '−'}</span>
      </button>
      {!mostrarPrecio && (
        <div className="menu__listas">
          <ul>
            <li>
              <label className="menu__precio">
                <input
                  type="checkbox"
                  value="0-100"
                  onChange={handleClass}
                  onClick={(e) => e.stopPropagation()}
                />
                $0 - $100
              </label>
            </li>
            <li>
              <label className="menu__precio">
                <input
                  type="checkbox"
                  value="100-1000"
                  onChange={handleClass}
                  onClick={(e) => e.stopPropagation()}
                />
                $100 - $1000
              </label>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}