import { useWindowSize } from '../hooks/useWindowSize'

export default function Paginacion({ count, page, handleChange, handleOrder }) {
  const { width } = useWindowSize()
  const total = Math.max(count, 1)

  const go = (value) => {
    if (value >= 1 && value <= total) handleChange(value)
  }

  return (
    <div className="paginacion">
      <select className="paginacion__select" onChange={handleOrder} defaultValue="nombre A-Z">
        <option value="nombre A-Z">Ordenar por nombre A-Z</option>
        <option value="nombre Z-A">Ordenar por nombre Z-A</option>
        <option value="substancia A-Z">Ordenar por substancia A-Z</option>
        <option value="substancia Z-A">Ordenar por substancia Z-A</option>
      </select>
      {width < 500 ? null : (
        <nav className="paginacion__nav" aria-label="Paginación">
          <button
            onClick={() => go(page - 1)}
            disabled={page <= 1}
            className="paginacion__btn"
            aria-label="Anterior"
          >
            &laquo;
          </button>
          {Array.from({ length: total }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => go(n)}
              className={`paginacion__btn ${n === page ? 'paginacion__btn--active' : ''}`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => go(page + 1)}
            disabled={page >= total}
            className="paginacion__btn"
            aria-label="Siguiente"
          >
            &raquo;
          </button>
        </nav>
      )}
    </div>
  )
}