import React from "react"
import "react-responsive-carousel/lib/styles/carousel.min.css"
import { Carousel } from 'react-responsive-carousel'

const CarouselPrincipal = ({ autoPlay, infiniteLoop, interval }) => {
  return(
    <Carousel
      autoPlay={ autoPlay }
      infiniteLoop={ infiniteLoop }
      interval={ interval }
      showArrows={ true } 
    >
      <div>
        <img src="https://res.cloudinary.com/fragmods/image/upload/v1614822773/Canvas/odva4glwaonz5fdcdosn.png" alt="Imgen de prueba" />
        <p className="legend">Control 1</p>
      </div>
      <div>
        <img src="https://res.cloudinary.com/fragmods/image/upload/v1614822773/Canvas/odva4glwaonz5fdcdosn.png" alt="Imgen de prueba" />
        <p className="legend">Control 1</p>
      </div>
      <div>
        <img src="https://res.cloudinary.com/fragmods/image/upload/v1614822773/Canvas/odva4glwaonz5fdcdosn.png" alt="Imgen de prueba" />
        <p className="legend">Control 1</p>
      </div>
    </Carousel>
  )
}

export default CarouselPrincipal
