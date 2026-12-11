const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')

/**
 * Absolute URL for a backend path. Empty base = same origin, which is how the
 * site runs both under the Vite dev proxy and when Django serves the build.
 */
export function apiUrl(path: string): string {
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
