import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom'

import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Main from './components/Main/Main'
import Farmacia from './components/Farmacia/Farmacia'
import axios from './components/axios'

const App = () => {

  const [ productos, setProductos ] = useState([])
  const [ count, setCount ] = useState(0)

  useEffect(() => {
    const getProductos = async () => {
      try {
        const { data } = await axios({
          method: 'GET',
          url: '/medicinas',
        })
        setProductos(data)
        setCount(Math.ceil(data.length / 2))
      } catch (e) {
        console.error(e)
      }
    }

    getProductos()
  }, [setCount, setProductos])

  const filterMedicina = (objeto) => {
    const categoria = objeto.categoria.toLowerCase()
    return (
      categoria.indexOf('antibiotico') !== -1 ||
      categoria.indexOf('analgesico') !== -1 
    )
  }

  const filterHigiene = (objeto) => {
    const categoria = objeto.categoria.toLowerCase()

    return (
      categoria.indexOf('shampoo') !== -1 ||
      categoria.indexOf('salud') !== -1 ||
      categoria.indexOf('Higiene') !== -1 
    )
  }

  const filterRebotica = (objeto) => {
    const categoria = objeto.categoria.toLowerCase()

    return categoria.indexOf('rebotica') !== -1
  }

  const medicamentos = productos.filter(filterMedicina)
  const higiene = productos.filter(filterHigiene)
  const rebotica = productos.filter(filterRebotica)

  return (
    <Router>
      <Header productos={productos} />
      <Switch>
        <Route path="/higiene">
          <Farmacia count = { count } productos={ higiene } />
        </Route>
        <Route path="/rebotica">
          <Farmacia count = { count } productos={ rebotica } />
        </Route>
        <Route path="/medicina">
          <Farmacia count = { count } productos={ medicamentos } />
        </Route>
        <Route path="/">
          <Main productos={productos} />
        </Route>
      </Switch>
      <Footer />
    </Router>
  );
}

export default App;
