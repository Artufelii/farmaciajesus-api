import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link to={`/catalogo/${product._id}`} className="card">
      <div className="card__img-wrap">
        {product.image ? (
          <img src={product.image} alt={product.name} loading="lazy" />
        ) : (
          <div className="card__placeholder">Sin imagen</div>
        )}
      </div>
      <div className="card__body">
        <span className="card__marca">{product.marca}</span>
        <h3 className="card__name">{product.name}</h3>
        <p className="card__presentacion">{product.presentacion}</p>
        <p className="card__substancia">{product.substancia}</p>
        <div className="card__footer">
          <span className="card__precio">
            {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(product.precio)}
          </span>
          <span className="card__tipo">{product.tipo}</span>
        </div>
      </div>
    </Link>
  )
}
