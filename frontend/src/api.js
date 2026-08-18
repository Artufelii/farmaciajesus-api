export async function request(path, options) {
  const res = await fetch(path, options)
  if (!res.ok) {
    let message = `Error del servidor (${res.status})`
    try {
      const data = await res.json()
      if (data && data.error) message = data.error
    } catch {
      // sin cuerpo JSON, usar mensaje por defecto
    }
    const err = new Error(message)
    err.status = res.status
    throw err
  }
  return res.json()
}

function adminHeaders() {
  const token = localStorage.getItem('admin_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export function adminLogin(password) {
  return request('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  })
}

export const getMedicinas = () => request('/api/medicinas')
export const getMedicina = (id) => request(`/api/medicinas/${id}`)
export const getClases = () => request('/api/clases')
export const getMarcas = () => request('/api/marcas')
export const getMensajes = () => request('/api/cliente', { headers: adminHeaders() })

export async function sendCotizacion({ name, mail, phone, message, image0, image1 }) {
  const body = new FormData()
  body.append('name', name)
  body.append('mail', mail)
  body.append('phone', phone)
  body.append('message', message)
  if (image0) body.append('file0', image0)
  if (image1) body.append('file1', image1)
  return request('/api/cliente', { method: 'POST', body })
}

export function createMedicina(formData) {
  return request('/api/medicinas', {
    method: 'POST',
    headers: adminHeaders(),
    body: formData,
  })
}

export function updateMedicina(id, formData) {
  return request(`/api/medicinas/${id}`, {
    method: 'PUT',
    headers: adminHeaders(),
    body: formData,
  })
}

export function deleteMedicina(id) {
  return request(`/api/medicinas/${id}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  })
}

export function createClase(clase) {
  return request('/api/clases', {
    method: 'POST',
    headers: { ...adminHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ clase }),
  })
}

export function createMarca(marca) {
  return request('/api/marcas', {
    method: 'POST',
    headers: { ...adminHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ marca }),
  })
}

export function aplicarDescuento(id, payload) {
  return request(`/api/medicinas/${id}/descuento`, {
    method: 'POST',
    headers: { ...adminHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function deleteMensaje(id) {
  return request(`/api/cliente/${id}`, {
    method: 'DELETE',
    headers: adminHeaders(),
  })
}
