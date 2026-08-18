import 'react-multi-carousel/lib/styles.css'
import { useNavigate } from 'react-router-dom'
import Carousel from 'react-multi-carousel'
import { formatPrecio, getPrecioDescuento } from '../utils/precio'

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1024 },
    items: 3,
    slidesToSlide: 3,
  },
  tablet: {
    breakpoint: { max: 1024, min: 560 },
    items: 2,
    slidesToSlide: 2,
  },
  mobile: {
    breakpoint: { max: 560, min: 0 },
    items: 1,
    slidesToSlide: 1,
  },
}

export default function ProductCarousel({ productos = [] }) {
  const navigate = useNavigate()

  return (
    <Carousel
      responsive={responsive}
      containerClass="product-carousel"
      itemClass="product-carousel__item"
    >
      {productos.map((item) => (
        <div className="product-carousel__card" key={item._id}>
          <div className="product-carousel__img">
            {item.image ? (
              <img src={item.image} alt={item.name} loading="lazy" />
            ) : (
              <span>Sin imagen</span>
            )}
          </div>
          <p className="product-carousel__name">{item.name}</p>
          <p className="product-carousel__sub">{item.substancia} {item.presentacion}</p>
          <h4>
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
          </h4>
          <button onClick={() => navigate(`/catalogo/${item._id}`)}>Más Información</button>
        </div>
      ))}
    </Carousel>
  )
}