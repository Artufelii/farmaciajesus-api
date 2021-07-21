import React from "react"
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'

import './Products.css'

const Products = ({ productos }) => {

  const responsive = {
    desktop: {
          breakpoint: { max: 3000, min: 1024  },
          items: 3,
          slidesToSlide: 3 // optional, default to 1.
        
    },
    tablet: {
          breakpoint: { max: 1024, min: 464  },
          items: 2,
          slidesToSlide: 2 // optional, default to 1.
        
    },
    mobile: {
          breakpoint: { max: 464, min: 0  },
          items: 1,
          slidesToSlide: 1 // optional, default to 1.
        
    }
  }

  return(
    <Carousel 
      responsive={ responsive } 
      containerClass="carousel-container"
      itemClass="carousel-item-padding-40-px"
    >
      { productos.map((item) => (
         <div className="carousel__item" key={item._id}>
           <img src={ item.image } alt={ item.name }  />
           <p>{ item.substancia }</p>
           <p>$ { item.precio }.00 MXN</p>
         </div>
      ))}
    </Carousel>
  )
}

export default Products
