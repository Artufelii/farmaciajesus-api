import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalogo from './pages/Catalogo'
import Producto from './pages/Producto'
import Cotizacion from './pages/Cotizacion'
import Admin from './pages/Admin'
import { getMedicinas, getClases, getMarcas } from './api'

export default function App() {
  const [productos, setProductos] = useState([])
  const [clases, setClases] = useState([])
  const [marcas, setMarcas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getMedicinas(), getClases(), getMarcas()])
      .then(([medicinas, cls, mar]) => {
        setProductos(medicinas)
        setClases(cls)
        setMarcas(mar)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const medicamentos = productos?.filter((o) =>
    (o.tipo || '').toLowerCase().indexOf('medicamento') !== -1,
  )
  const higiene = productos?.filter((o) =>
    (o.tipo || '').toLowerCase().indexOf('higiene') !== -1,
  )
  const rebotica = productos?.filter((o) =>
    (o.tipo || '').toLowerCase().indexOf('rebotica') !== -1 ||
    (o.tipo || '').toLowerCase().indexOf('otro') !== -1,
  )

  return (
    <div className="app">
      <Navbar productos={productos} />
      <main className="main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                medicamentos={medicamentos}
                higiene={higiene}
                rebotica={rebotica}
                loading={loading}
              />
            }
          />
          <Route
            path="/catalogo"
            element={
              <Catalogo
                productos={productos}
                clases={clases}
                marcas={marcas}
                loading={loading}
              />
            }
          />
          <Route path="/catalogo/:id" element={<Producto />} />
          <Route path="/cotizacion" element={<Cotizacion />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}