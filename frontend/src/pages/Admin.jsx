import { useCallback, useEffect, useState } from 'react'
import {
  getMedicinas,
  getClases,
  getMarcas,
  createMedicina,
  updateMedicina,
  deleteMedicina,
  createClase,
  createMarca,
  adminLogin,
} from '../api'
import MedicinaForm from '../components/MedicinaForm'
import Spinner from '../components/Spinner'

function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await onLogin(password)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="login">
      <form className="form login__card" onSubmit={handleSubmit}>
        <h2>Acceso de administración</h2>
        {error && <p className="error">{error}</p>}
        <label>
          Contraseña
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresa la contraseña"
            autoFocus
          />
        </label>
        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}

export default function Admin() {
  const [token, setToken] = useState(() => localStorage.getItem('admin_token') || '')
  const [tab, setTab] = useState('medicinas')
  const [medicinas, setMedicinas] = useState([])
  const [clases, setClases] = useState([])
  const [marcas, setMarcas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const [editing, setEditing] = useState(null)
  const [showForm, setShowForm] = useState(false)

  const [nuevaClase, setNuevaClase] = useState('')
  const [nuevaMarca, setNuevaMarca] = useState('')
  const [savingCat, setSavingCat] = useState(false)

  const logout = useCallback(() => {
    localStorage.removeItem('admin_token')
    setToken('')
    setError('')
    setMessage('')
  }, [])

  const handleError = useCallback(
    (e) => {
      if (e && e.status === 401) {
        logout()
        setError('Sesión no autorizada o expirada. Ingresa nuevamente.')
      } else {
        setError(e.message)
      }
    },
    [logout],
  )

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [med, cls, br] = await Promise.all([getMedicinas(), getClases(), getMarcas()])
      setMedicinas(med)
      setClases(cls)
      setMarcas(br)
    } catch (e) {
      handleError(e)
    } finally {
      setLoading(false)
    }
  }, [handleError])

  useEffect(() => {
    if (token) load()
  }, [token, load])

  const notify = (text) => {
    setMessage(text)
    window.setTimeout(() => setMessage(''), 4000)
  }

  const handleLogin = async (password) => {
    const data = await adminLogin(password)
    localStorage.setItem('admin_token', data.token)
    setToken(data.token)
  }

  const startCreate = () => {
    setEditing(null)
    setShowForm(true)
  }

  const startEdit = (med) => {
    setEditing(med)
    setShowForm(true)
  }

  const handleSave = async (formData) => {
    try {
      if (editing) {
        await updateMedicina(editing._id, formData)
        notify('Medicina actualizada')
      } else {
        await createMedicina(formData)
        notify('Medicina creada')
      }
      setShowForm(false)
      setEditing(null)
      await load()
    } catch (e) {
      handleError(e)
    }
  }

  const handleDelete = async (med) => {
    if (!window.confirm(`¿Eliminar "${med.name}"? Esta acción no se puede deshacer.`)) return
    try {
      await deleteMedicina(med._id)
      notify('Medicina eliminada')
      await load()
    } catch (e) {
      handleError(e)
    }
  }

  const handleAddClase = async (e) => {
    e.preventDefault()
    const value = nuevaClase.trim()
    if (!value) return
    setSavingCat(true)
    try {
      await createClase(value)
      setNuevaClase('')
      notify('Clase agregada')
      await load()
    } catch (err) {
      handleError(err)
    } finally {
      setSavingCat(false)
    }
  }

  const handleAddMarca = async (e) => {
    e.preventDefault()
    const value = nuevaMarca.trim()
    if (!value) return
    setSavingCat(true)
    try {
      await createMarca(value)
      setNuevaMarca('')
      notify('Marca agregada')
      await load()
    } catch (err) {
      handleError(err)
    } finally {
      setSavingCat(false)
    }
  }

  if (!token) {
    return (
      <div className="container section">
        <AdminLogin onLogin={handleLogin} />
      </div>
    )
  }

  return (
    <div className="container section">
      <div className="admin-toolbar">
        <h1 className="page-title">Administración</h1>
        <button className="btn btn--outline btn--sm" onClick={logout}>
          Cerrar sesión
        </button>
      </div>

      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}

      <div className="tabs">
        <button
          className={tab === 'medicinas' ? 'tabs__tab active' : 'tabs__tab'}
          onClick={() => setTab('medicinas')}
        >
          Medicinas
        </button>
        <button
          className={tab === 'clases' ? 'tabs__tab active' : 'tabs__tab'}
          onClick={() => setTab('clases')}
        >
          Clases
        </button>
        <button
          className={tab === 'marcas' ? 'tabs__tab active' : 'tabs__tab'}
          onClick={() => setTab('marcas')}
        >
          Marcas
        </button>
      </div>

      {tab === 'medicinas' && (
        <section>
          <div className="admin-toolbar">
            <p className="result-count">{medicinas.length} producto(s)</p>
            <button className="btn btn--primary" onClick={startCreate}>
              + Nueva medicina
            </button>
          </div>

          {showForm && (
            <MedicinaForm
              initial={editing}
              marcas={marcas}
              clases={clases}
              onSave={handleSave}
              onCancel={() => {
                setShowForm(false)
                setEditing(null)
              }}
            />
          )}

          {loading ? (
            <Spinner />
          ) : medicinas.length === 0 ? (
            <p className="empty">No hay medicinas registradas.</p>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th></th>
                    <th>Nombre</th>
                    <th>Código</th>
                    <th>Precio</th>
                    <th>Marca</th>
                    <th>Categoría</th>
                    <th>Tipo</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {medicinas.map((m) => (
                    <tr key={m._id}>
                      <td className="table__img-cell">
                        {m.image ? (
                          <img src={m.image} alt={m.name} className="table__img" />
                        ) : (
                          '—'
                        )}
                      </td>
                      <td>{m.name}</td>
                      <td>{m.codigo}</td>
                      <td>
                        {new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(m.precio)}
                      </td>
                      <td>{m.marca}</td>
                      <td>{m.categoria}</td>
                      <td>{m.tipo}</td>
                      <td className="table__actions">
                        <button className="btn btn--outline btn--sm" onClick={() => startEdit(m)}>
                          Editar
                        </button>
                        <button className="btn btn--danger btn--sm" onClick={() => handleDelete(m)}>
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {tab === 'clases' && (
        <section>
          <form className="inline-form" onSubmit={handleAddClase}>
            <input
              value={nuevaClase}
              onChange={(e) => setNuevaClase(e.target.value)}
              placeholder="Nueva clase (ej. Analgésico)"
            />
            <button type="submit" className="btn btn--primary" disabled={savingCat}>
              Agregar
            </button>
          </form>
          {loading ? (
            <Spinner />
          ) : (
            <ul className="chip-list">
              {clases.map((c) => (
                <li key={c._id} className="chip">
                  {c.clase}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === 'marcas' && (
        <section>
          <form className="inline-form" onSubmit={handleAddMarca}>
            <input
              value={nuevaMarca}
              onChange={(e) => setNuevaMarca(e.target.value)}
              placeholder="Nueva marca (ej. Bayer)"
            />
            <button type="submit" className="btn btn--primary" disabled={savingCat}>
              Agregar
            </button>
          </form>
          {loading ? (
            <Spinner />
          ) : (
            <ul className="chip-list">
              {marcas.map((m) => (
                <li key={m._id} className="chip">
                  {m.marca}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  )
}
