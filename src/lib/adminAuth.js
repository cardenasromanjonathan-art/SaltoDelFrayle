export const ADMIN_EMAIL = 'admin@admin.com.pe'
export const ADMIN_PASSWORD = 'admin 123'

const ADMIN_SESSION_KEY = 'admin-session'

export function isAdminAuthenticated() {
  return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'authenticated'
}

export function startAdminSession() {
  window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'authenticated')
}

export function endAdminSession() {
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY)
}
