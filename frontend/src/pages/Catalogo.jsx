import { useEffect, useMemo, useState } from 'react'
import FilterMenu from '../components/FilterMenu'
import Paginacion from '../components/Paginacion'
import ProductCard from '../components/ProductCard'
import Modal from '../components/Modal'
import Spinner from '../components/Spinner'
import { useWindowSize } from '../hooks/useWindowSize'

const perPage = 10

export default function Catalogo({ productos = [], clases = [], marcas = [], loading = true }) {
  const { width } = useWindowSize()
  const [page, setPage] = useState(1)
  const [orden, setOrden] = useState('nombre A-Z')
  const [filtroClase, setFiltroClase] = useState('')
  const [filtroMarca, setFiltroMarca] = useState('')
  const [filtroPrecio, setFiltroPrecio] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const ordenar = (arr) => {
    const copia = [...arr]
    if (orden === 'nombre A-Z') copia.sort((a, b) => (a.name > b.name ? 1 : -1))
    if (orden === 'nombre Z-A') copia.sort((a, b) => (a.name > b.name ? -1 : 1))
    if (orden === 'substancia A-Z') copia.sort((a, b) => (a.substancia > b.substancia ? 1 : -1))
    if (orden === 'substancia Z-A') copia.sort((a, b) => (a.substancia > b.substancia ? -1 : 1))
    return copia
  }

  const filtradas = useMemo(() => {
    return ordenar(
      productos.filter((item) => {
        if (filtroClase && (item.categoria || '') !== filtroClase) return false
        if (filtroMarca && (item.marca || '') !== filtroMarca) return false
        if (filtroPrecio === '0-100' && !(parseFloat(item.precio) <= 100)) return false
        if (
          filtroPrecio === '100-1000' &&
          !(parseFloat(item.precio) > 100 && parseFloat(item.precio) <= 1000)
        )
          return false
        return true
      }),
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productos, filtroClase, filtroMarca, filtroPrecio, orden])

  const count = Math.max(Math.ceil(filtradas.length / perPage), 1)

  useEffect(() => {
    setPage(1)
  }, [filtroClase, filtroMarca, filtroPrecio])

  useEffect(() => {
    if (page > count) setPage(1)
  }, [count, page])

  const paginaActual = useMemo(
    () => filtradas.slice((page - 1) * perPage, page * perPage),
    [filtradas, page],
  )

  useEffect(() => {
    document.title = 'Farmacia Jesús | Encuentra lo que estás buscando'
  }, [])

  const handleClass = ({ target }) => {
    const value = target.dataset?.valor || target.value

    if (value === '0-100') return setFiltroPrecio(filtroPrecio === '0-100' ? '' : '0-100')
    if (value === '100-1000')
      return setFiltroPrecio(filtroPrecio === '100-1000' ? '' : '100-1000')
    if (value === 'Todo') {
      if (target.dataset?.tipo === 'marca') setFiltroMarca('')
      else setFiltroClase('')
      return
    }
    if (target.dataset?.tipo === 'marca') return setFiltroMarca(value)
    return setFiltroClase(value)
  }

  const handleOrder = ({ target: { value } }) => {
    setOrden(value)
    setPage(1)
  }

  const handleChange = (value) => {
    setPage(value)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const menu = <FilterMenu clases={clases} marcas={marcas} handleClass={handleClass} />

  return (
    <div className="catalogo">
      <div className="catalogo__menu">
        {width > 560 ? (
          menu
        ) : (
          <button className="catalogo__filtro-btn" onClick={() => setIsOpen(true)}>
            Filtrar
          </button>
        )}
      </div>
      <div className="catalogo__tools">
        <Paginacion count={count} page={page} handleChange={handleChange} handleOrder={handleOrder} />
      </div>
      <div className="catalogo__productos">
        {loading && <Spinner />}
        {!loading && paginaActual.length === 0 && (
          <p className="empty">No se encontraron productos.</p>
        )}
        {!loading &&
          paginaActual.map((item) => <ProductCard key={item._id} product={item} />)}
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        {menu}
      </Modal>
    </div>
  )
}