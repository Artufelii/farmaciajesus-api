import React from 'react'

import './Productos.css'

const Productos = ({ image, name, presentacion, precio }) => {
  return (
    <div className="Productos">
      <div className="Productos__img">
        <img src={ image } alt={ name } />
      </div>
      <div className="Productos__descripcion">
        <p>{ name }</p>
        <p>{ presentacion }</p>
        <p>$ { precio }.00 MXN</p>
      </div>
    </div>
  )
}

export default Productos
