import { useState } from 'react'
import { formatPrecio } from '../utils/precio'

export default function DescuentoForm({ product, onSave, onCancel }) {
  const [descuento, setDescuento] = useState('')
  const [precioDescuento, setPrecioDescuento] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!descuento && !precioDescuento) {
      setError('Ingresa un porcentaje de descuento o un nuevo precio.')
      return
    }

    setSaving(true)
    try {
      if (descuento) {
        await onSave({ descuento: Number(descuento) })
      } else {
        await onSave({ precio_descuento: Number(precioDescuento) })
      }
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  const handleRemove = async () => {
    setSaving(true)
    setError('')
    try {
      await onSave({ descuento: 0 })
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form className="form descuento-form" onSubmit={handleSubmit}>
      <h3>Descuento para: {product.name}</h3>
      <p className="form__hint">
        Precio actual: <strong>{formatPrecio(product.precio)}</strong>
      </p>

      {error && <p className="error">{error}</p>}

      <label>
        Porcentaje de descuento (%)
        <input
          type="number"
          min="1"
          max="100"
          step="0.1"
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
          placeholder="Ej. 15"
        />
      </label>

      <p className="form__hint">— o —</p>

      <label>
        Nuevo precio (MXN)
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={precioDescuento}
          onChange={(e) => setPrecioDescuento(e.target.value)}
          placeholder="Ej. 85.50"
        />
      </label>

      <div className="form__actions">
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? 'Guardando...' : 'Aplicar descuento'}
        </button>
        <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>
      </div>

      {Number(product.descuento) > 0 && (
        <button type="button" className="btn btn--danger btn--sm" onClick={handleRemove} disabled={saving}>
          Quitar descuento
        </button>
      )}
    </form>
  )
}