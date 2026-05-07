// ============================================
// Cliente HTTP — TODA llamada a la API pasa por aquí
//
// ¿Por qué centralizar? Porque tu backend siempre devuelve la misma
// estructura ({ success, data, error: { message } }). Si cada componente
// hiciera su propio fetch, cualquier cambio en el formato de error
// romperia el frontend en 10 lugares. Aquí sólo se cambia en uno.
// ============================================

// Vite expone variables del .env que empiecen con VITE_
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

/**
 * Hace una llamada HTTP a la API y maneja errores de forma consistente.
 * @param {string} path - ruta sin host (ej: '/api/v1/clientes')
 * @param {object} options - opciones de fetch (method, body, etc.)
 * @returns datos parseados o null si fue 204
 */
export async function apiCall(path, options = {}) {
  const res = await fetch(API_URL + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  })

  // 204 = No Content (típico en DELETE exitoso). No hay JSON que parsear.
  if (res.status === 204) return null

  const json = await res.json()

  // Si el status no es 2xx, el backend devuelve { error: { message, statusCode } }
  if (!res.ok) {
    throw new Error(json?.error?.message || `Error HTTP ${res.status}`)
  }
  return json
}

// Exporto la URL base por si algún componente la necesita (e.g. el healthcheck)
export { API_URL }
