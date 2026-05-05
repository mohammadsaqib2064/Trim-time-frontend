const rawBase = import.meta.env.VITE_API_URL || ''
const API_BASE = rawBase.replace(/\/+$/, '')

export function apiUrl(path) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE}${cleanPath}`
}
