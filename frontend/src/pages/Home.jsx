import { useEffect, useState } from 'react'
import { sendCotizacion } from '../api'
import AnnouncementCarousel from '../components/AnnouncementCarousel'
import ProductCarousel from '../components/ProductCarousel'
import Spinner from '../components/Spinner'

export default function Home({ medicamentos = [], higiene = [], rebotica = [], loading = true }) {
  const [data, setData] = useState('')
  const [succeeded, setSucceeded] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [files, setFiles] = useState([])
  const [capturador, setCapturador] = useState('')
  const [form, setForm] = useState({ name: '', mail: '', phone: '', message: '' })

  useEffect(() => {
    document.title = 'Farmacia Jesús | Los Mejores Medicamentos al Mejor Precio'
  }, [])

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setProcessing(true)
    setData('')

    try {
      await sendCotizacion({
        name: form.name,
        mail: form.mail,
        phone: form.phone,
        message: form.message,
        image0: files[0] || null,
        image1: files[1] || null,
      })
      setData('¡Gracias por su mensaje! Nos pondremos en contacto pronto.')
      setSucceeded(true)
      setForm({ name: '', mail: '', phone: '', message: '' })
      setFiles([])
    } catch (err) {
      setData(err.message)
    } finally {
      setProcessing(false)
    }

    setTimeout(() => {
      setSucceeded(false)
      setData('')
    }, 10000)
  }

  const handleFiles = (e) => {
    const selected = [...e.target.files]
    setFiles(selected.slice(0, 2))
  }

  return (
    <main className="home">
      <div className="home__carousel">
        <AnnouncementCarousel />
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <>
          <section className="container section">
            <h2 className="section__title">¡Las mejores ofertas!</h2>
            <ProductCarousel productos={medicamentos} />
          </section>

          <section className="container section section--grey">
            <h2 className="section__title">¡Lo mejor para tu salud!</h2>
            <ProductCarousel productos={higiene} />
          </section>

          <section className="container section">
            <h2 className="section__title">¡Lo que siempre deberías llevar contigo!</h2>
            <ProductCarousel productos={rebotica} />
          </section>
        </>
      )}

      <section id="contacto" className="container section section--cta">
        <h2>¡Cotiza tu receta en línea!</h2>
        <form className="home-form" onSubmit={handleSubmit}>
          <label>
            Nombre:
            <input required value={form.name} onChange={(e) => update('name', e.target.value)} />
          </label>
          <label>
            Correo:
            <input
              required
              type="email"
              value={form.mail}
              onChange={(e) => update('mail', e.target.value)}
            />
          </label>
          <label>
            Teléfono:
            <input
              required
              type="tel"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
            />
          </label>

          <label>
            Mensaje / Receta:
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder="Describe lo que necesitas o captura tu receta..."
            />
          </label>

          <div className="home-form__options">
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

          {capturador === 'imagen' && (
            <div className="home-form__files">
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

          {data !== '' && <p className={succeeded ? 'success' : 'error'}>{data}</p>}

          <button className="btn btn--primary" type="submit" disabled={processing}>
            {processing ? '...Enviando' : 'Enviar'}
          </button>
        </form>
      </section>
    </main>
  )
}