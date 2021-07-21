import React from "react"

import Carousel from '../Carousel/Corousel'
import Products from '../Products/Products'
import Form from '../Form/Form'
import './Main.css' 

const Main = ({ productos }) => {


  return(
    <main className="main">
      <div className="main__carousel">
        <Carousel 
          autoPlay={ true } 
          infiniteLoop={true} 
          interval={2000} 
        />
      </div>
      <h2>¡Las mejores ofertas!</h2>
      <div className="main__productos">
        <Products productos= {productos} />
      </div>
      <h2>¡Lo mejor para tu Salud!</h2>
      <div className="main__productos">
        <Products productos= {productos} />
      </div>
      <h2>¡Lo que siempre deberías llevar contigo!</h2>
      <div className="main__productos">
        <Products productos= {productos} />
      </div>
      <Form />
    </main>
  )
}

export default Main
