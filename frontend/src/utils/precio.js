export const formatPrecio = (precio) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(precio)

export const getPrecioDescuento = (product) => {
  const precio = Number(product.precio)
  if (Number.isNaN(precio) || precio <= 0) return null

  const descuento = Number(product.descuento)
  if (descuento && descuento > 0 && descuento <= 100) {
    return Math.round(precio * (1 - descuento / 100) * 100) / 100
  }

  const precioDesc = Number(product.precio_descuento)
  if (precioDesc && precioDesc > 0 && precioDesc < precio) return precioDesc

  return null
}