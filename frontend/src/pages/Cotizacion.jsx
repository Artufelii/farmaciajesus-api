import { useState } from 'react'
import { sendCotizacion } from '../api'

const empty = { name: '', mail: '', phone: '', message: '', image0: null, image1: null }

export default function Cotizacion() {
  const [form, setForm] = useState(empty)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('') // '', 'ok', 'error'
  const [message, setMessage] = useState('')

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')
    setMessage('')
    try {
      await sendCotizacion(form)
      setStatus('ok')
      setMessage('Gracias por su mensaje, nos pondremos en contacto pronto.')
      setForm(empty)
    } catch (err) {
      setStatus('error')
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container section">
      <h1 className="page-title">Solicitud de cotización</h1>
      <p className="page-subtitle">
        Envíanos tu consulta y adjunta hasta 2 imágenes si necesitas cotizar un producto específico.
      </p>

      {status === 'ok' && <p className="success">{message}</p>}
      {status === 'error' && <p className="error">{message}</p>}

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Nombre *
          <input
            required
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Tu nombre"
          />
        </label>
        <label>
          Correo *
          <input
            required
            type="email"
            value={form.mail}
            onChange={(e) => update('mail', e.target.value)}
            placeholder="tucorreo@ejemplo.com"
          />
        </label>
        <label>
          Teléfono *
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="999 999 999"
          />
        </label>
        <label>
          Mensaje *
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Describe lo que necesitas..."
          />
        </label>
        <label>
          Imagen 1 (opcional)
          <input
            type="file"
            accept="image/*"
            onChange={(e) => update('image0', e.target.files[0] || null)}
          />
        </label>
        <label>
          Imagen 2 (opcional)
          <input
            type="file"
            accept="image/*"
            onChange={(e) => update('image1', e.target.files[0] || null)}
          />
        </label>
        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar solicitud'}
        </button>
      </form>
    </div>
  )
}
