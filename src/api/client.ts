import { ApiError } from '../utils/apiError'

// Vite redirige /api al backend durante desarrollo, evitando problemas de CORS.
const baseUrl = import.meta.env.DEV ? '/api' : 'http://localhost:8080'
type RequestOptions = Omit<RequestInit, 'body'> & { body?: unknown }

export async function client<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, ...rest } = options
  const token = localStorage.getItem('token')
  let response: Response
  try {
    response = await fetch(`${baseUrl}${path}`, {
      ...rest,
      headers: { ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('No se pudo conectar con el backend. Verifica que esté ejecutándose en el puerto 8080.')
  }
  if (!response.ok) {
    let message = 'No se pudo completar la solicitud.'
    try { const data = (await response.json()) as { detail?: string; message?: string }; message = data.detail || data.message || message } catch { /* respuesta sin JSON */ }
    throw new ApiError(message, response.status)
  }
  if (response.status === 204 || response.headers.get('content-length') === '0') return undefined as T
  return response.json() as Promise<T>
}
