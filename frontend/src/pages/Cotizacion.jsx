import { useState } from 'react'
import { sendCotizacion } from '../api'

export default function Cotizacion() {
  const [form, setForm] = useState({ name: '', mail: '', phone: '', message: '' })
  const [files, setFiles] = useState([])
  const [capturador, setCapturador] = useState('texto')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('') // '', 'ok', 'error'
  const [message, setMessage] = useState('')

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleFiles = (e) => {
    const selected = [...e.target.files]
    setFiles(selected.slice(0, 2))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus('')
    setMessage('')
    try {
      await sendCotizacion({
        name: form.name,
        mail: form.mail,
        phone: form.phone,
        message: form.message,
        image0: files[0] || null,
        image1: files[1] || null,
      })
      setStatus('ok')
      setMessage('Gracias por su mensaje, nos pondremos en contacto pronto.')
      setForm({ name: '', mail: '', phone: '', message: '' })
      setFiles([])
      setCapturador('texto')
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
        Envíanos tu receta capturada o sube hasta 2 imágenes para cotizar un producto específico.
      </p>

      {status === 'ok' && <p className="success">{message}</p>}
      {status === 'error' && <p className="error">{message}</p>}

      <form className="form cotizacion-form" onSubmit={handleSubmit}>
        <label>
          Nombre *
          <input required value={form.name} onChange={(e) => update('name', e.target.value)} />
        </label>
        <label>
          Correo *
          <input
            required
            type="email"
            value={form.mail}
            onChange={(e) => update('mail', e.target.value)}
          />
        </label>
        <label>
          Teléfono *
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => update('phone', e.target.value)}
          />
        </label>

        <div className="cotizacion-form__options">
          <label>
            <input
              type="radio"
              name="receta"
              value="texto"
              checked={capturador === 'texto'}
              onChange={(e) => setCapturador(e.target.value)}
            />
            Capturar receta
          </label>
          <label>
            <input
              type="radio"
              name="receta"
              value="imagen"
              checked={capturador === 'imagen'}
              onChange={(e) => setCapturador(e.target.value)}
            />
            Subir imagen
          </label>
        </div>

        <label>
          Mensaje / Receta *
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(e) => update('message', e.target.value)}
            placeholder="Describe lo que necesitas..."
          />
        </label>

        {capturador === 'imagen' && (
          <div className="cotizacion-form__files">
            <input type="file" accept="image/*" multiple onChange={handleFiles} />
            <p>
              {files.length === 1
                ? files[0].name
                : files.length > 1
                  ? `${files.length} archivos seleccionados`
                  : 'Sube hasta 2 imágenes de tu receta (opcional)'}
            </p>
          </div>
        )}

        <button type="submit" className="btn btn--primary" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar solicitud'}
        </button>
      </form>
    </div>
  )
}