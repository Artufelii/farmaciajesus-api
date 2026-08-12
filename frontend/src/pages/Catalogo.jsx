import { useEffect, useMemo, useState } from 'react'
import { getMedicinas, getClases, getMarcas } from '../api'
import ProductCard from '../components/ProductCard'
import Spinner from '../components/Spinner'

export default function Catalogo() {
  const [medicinas, setMedicinas] = useState([])
  const [clases, setClases] = useState([])
  const [marcas, setMarcas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [busqueda, setBusqueda] = useState('')
  const [tipo, setTipo] = useState('')
  const [categoria, setCategoria] = useState('')
  const [marca, setMarca] = useState('')

  useEffect(() => {
    Promise.all([getMedicinas(), getClases(), getMarcas()])
      .then(([med, cls, br]) => {
        setMedicinas(med)
        setClases(cls)
        setMarcas(br)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const tipos = useMemo(
    () => [...new Set(medicinas.map((m) => m.tipo).filter(Boolean))],
    [medicinas],
  )

  const filtradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    return medicinas.filter((m) => {
      if (q) {
        const hay = [m.name, m.substancia, m.marca, m.codigo]
          .filter(Boolean)
          .some((v) => v.toLowerCase().includes(q))
        if (!hay) return false
      }
      if (tipo && m.tipo !== tipo) return false
      if (categoria && m.categoria !== categoria) return false
      if (marca && m.marca !== marca) return false
      return true
    })
  }, [medicinas, busqueda, tipo, categoria, marca])

  return (
    <div className="container section">
      <h1 className="page-title">Catálogo de productos</h1>

      <div className="filtros">
        <input
          type="search"
          className="filtros__search"
          placeholder="Buscar por nombre, sustancia, marca o código..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Todos los tipos</option>
          {tipos.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="">Todas las categorías</option>
          {clases.map((c) => (
            <option key={c._id} value={c.clase}>
              {c.clase}
            </option>
          ))}
        </select>
        <select value={marca} onChange={(e) => setMarca(e.target.value)}>
          <option value="">Todas las marcas</option>
          {marcas.map((m) => (
            <option key={m._id} value={m.marca}>
              {m.marca}
            </option>
          ))}
        </select>
      </div>

      {loading && <Spinner />}
      {error && <p className="error">{error}</p>}
      {!loading && !error && (
        <>
          <p className="result-count">{filtradas.length} producto(s)</p>
          {filtradas.length === 0 ? (
            <p className="empty">No se encontraron productos con los filtros seleccionados.</p>
          ) : (
            <div className="grid">
              {filtradas.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
