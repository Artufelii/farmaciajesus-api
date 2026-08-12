import { useEffect, useState } from 'react'

const empty = {
  codigo: '',
  name: '',
  precio: '',
  marca: '',
  substancia: '',
  categoria: '',
  presentacion: '',
  tipo: '',
}

export default function MedicinaForm({ initial, marcas, clases, onSave, onCancel }) {
  const [form, setForm] = useState(() => (initial ? { ...empty, ...initial } : { ...empty }))
  const [file, setFile] = useState(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }))

  useEffect(() => {
    setForm(initial ? { ...empty, ...initial } : { ...empty })
    setFile(null)
    setError('')
  }, [initial])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v ?? ''))
      if (file) fd.append('file', file)
      await onSave(fd)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form className="form admin-form" onSubmit={handleSubmit}>
      <h3 className="admin-form__title">{initial ? 'Editar medicina' : 'Nueva medicina'}</h3>

      {error && <p className="error">{error}</p>}

      <div className="admin-form__grid">
        <label>
          Código *
          <input required value={form.codigo} onChange={(e) => update('codigo', e.target.value)} />
        </label>
        <label>
          Nombre *
          <input required value={form.name} onChange={(e) => update('name', e.target.value)} />
        </label>
        <label>
          Precio *
          <input
            required
            type="number"
            step="0.01"
            min="0"
            value={form.precio}
            onChange={(e) => update('precio', e.target.value)}
          />
        </label>
        <label>
          Marca *
          <input
            required
            list="admin-marcas"
            value={form.marca}
            onChange={(e) => update('marca', e.target.value)}
          />
          <datalist id="admin-marcas">
            {marcas.map((m) => (
              <option key={m._id} value={m.marca} />
            ))}
          </datalist>
        </label>
        <label>
          Sustancia *
          <input
            required
            value={form.substancia}
            onChange={(e) => update('substancia', e.target.value)}
          />
        </label>
        <label>
          Categoría *
          <input
            required
            list="admin-clases"
            value={form.categoria}
            onChange={(e) => update('categoria', e.target.value)}
          />
          <datalist id="admin-clases">
            {clases.map((c) => (
              <option key={c._id} value={c.clase} />
            ))}
          </datalist>
        </label>
        <label>
          Presentación *
          <input
            required
            value={form.presentacion}
            onChange={(e) => update('presentacion', e.target.value)}
          />
        </label>
        <label>
          Tipo *
          <select required value={form.tipo} onChange={(e) => update('tipo', e.target.value)}>
            <option value="">Selecciona...</option>
            <option value="medicamento">medicamento</option>
            <option value="higiene">higiene</option>
            <option value="otro">otro</option>
          </select>
        </label>
        <label className="admin-form__full">
          {initial ? 'Imagen (dejar vacío para mantener la actual)' : 'Imagen *'}
          {initial && (
            <img
              src={initial.image}
              alt={initial.name}
              className="admin-form__thumb"
              onError={(e) => (e.target.style.display = 'none')}
            />
          )}
          <input
            required={!initial}
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0] || null)}
          />
        </label>
      </div>

      <div className="admin-form__actions">
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? 'Guardando...' : 'Guardar'}
        </button>
        <button type="button" className="btn btn--outline" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  )
}
