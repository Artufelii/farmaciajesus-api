import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMedicina } from '../api'
import Spinner from '../components/Spinner'
import { formatPrecio, getPrecioDescuento } from '../utils/precio'

export default function Producto() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    getMedicina(id)
      .then(setProduct)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="container section">
        <Spinner />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="container section">
        <p className="error">{error || 'Producto no encontrado'}</p>
        <Link to="/catalogo" className="btn btn--outline">
          Volver al catálogo
        </Link>
      </div>
    )
  }

  const descuento = getPrecioDescuento(product)

  return (
    <div className="container section">
      <Link to="/catalogo" className="back-link">
        &larr; Volver al catálogo
      </Link>
      <div className="detalle">
        <div className="detalle__img">
          {product.image ? (
            <img src={product.image} alt={product.name} />
          ) : (
            <div className="card__placeholder">Sin imagen</div>
          )}
        </div>
        <div className="detalle__info">
          <h1 className="detalle__name">{product.name}</h1>
          <p className="detalle__marca">Marca: {product.marca}</p>
          <p className="detalle__precio">
            {descuento ? (
              <>
                <span className="precio__old">{formatPrecio(product.precio)}</span>
                <span className="precio__new">{formatPrecio(descuento)}</span>
              </>
            ) : (
              formatPrecio(product.precio)
            )}
          </p>
          <dl className="detalle__datos">
            <dt>Código</dt>
            <dd>{product.codigo}</dd>
            <dt>Sustancia</dt>
            <dd>{product.substancia}</dd>
            <dt>Categoría</dt>
            <dd>{product.categoria}</dd>
            <dt>Presentación</dt>
            <dd>{product.presentacion}</dd>
            <dt>Tipo</dt>
            <dd>{product.tipo}</dd>
          </dl>
          <Link to="/cotizacion" className="btn btn--primary">
            Solicitar cotización
          </Link>
        </div>
      </div>
    </div>
  )
}
