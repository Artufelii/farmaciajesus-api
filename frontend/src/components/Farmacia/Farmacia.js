import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles'
import Pagination from '@material-ui/lab/Pagination'

import Menu from '../Menu/Menu'
import Productos from '../Productos/Productos'
import Paginacion from '../Paginacion/Paginacion'
import axios from '../axios'
import './Farmacia.css'

const useStyles = makeStyles((theme) => ({
  root: {
    '& > *': {
      marginTop: theme.spacing(2),
    },
  },
})) 

const Farmacia = ({productos, count}) => {

  const classes = useStyles()
  const [ filtro, setFiltro ] = useState(productos)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const getPage = async () => {
      try {
        const { data } = await axios({
          method: 'GET',
          url: `/medicina/${page}`
        })
        setFiltro(data)
      } catch (e) {
        console.error(e)
      }
    }
      getPage()
  }, [page, setFiltro])

  const handleClass = ({ target }) => {
    if (target.innerHTML === 'Todo') {
      return setFiltro(productos)
    }

    setFiltro(productos.filter((item) => {
      return item.categoria.toLowerCase() === target.innerHTML.toLowerCase()
    }))
  }

  const handleChange = (event, value) => {
    setPage(value)
  }

  return (
    <div className="Farmacia">
      <div className="Farmacia__menu">
        <Menu handleClass = { handleClass }/>
      </div>
      <div className="Farmacia__select">
        <Paginacion count={count} page={page} handleChange={handleChange} />
      </div>
      <div className="Farmacia__producto">
        {filtro.map((item) => (
          <Productos
            key = { item._id }
            image = { item.image }
            name = { item.name }
            presentacion = { item.presentacion }
            substancia = { item.substancia }
            precio = { item.precio }
          />
        ))}
      </div>
      <div className={`Farmacia__paginacion ${classes.root}`}>
        <Pagination count={count} page={page} onChange={handleChange} />
      </div>
    </div>
  );
};

export default Farmacia 

