// El usuario y la contraseña del administrador viven en la API (server/index.js), no en el frontend.
const ADMIN_SESSION_KEY = 'admin-session'

export function getAdminToken() {
  return window.sessionStorage.getItem(ADMIN_SESSION_KEY)
}

export function isAdminAuthenticated() {
  return Boolean(getAdminToken())
}

// Devuelve null si entró, o el mensaje de error para mostrar.
export async function loginAdmin(email, password) {
  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) return data.error || 'No se pudo iniciar sesión.'
    window.sessionStorage.setItem(ADMIN_SESSION_KEY, data.token)
    return null
  } catch {
    return 'No hay conexión con el servidor. ¿Está corriendo la API (npm run api)?'
  }
}

export function endAdminSession() {
  const token = getAdminToken()
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
  if (token) fetch('/api/logout', { method: 'POST', headers: { Authorization: `Bearer ${token}` } }).catch(() => {})
}
