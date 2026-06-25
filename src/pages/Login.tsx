import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '../context/useAuth'
import { ApiError } from '../utils/apiError'

export function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('')
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false)
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!email.trim() || !password) { setError('Ingresa tu email y contraseña.'); return }
    setLoading(true); setError('')
    try {
      await login(email, password)
      window.location.hash = '/search'
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No pudimos iniciar sesión.')
    } finally { setLoading(false) }
  }
  return <main className="auth-page"><section className="auth-copy"><p className="eyebrow">BIENVENIDO DE VUELTA</p><h1>Tu próxima aventura espera.</h1><p>Inicia sesión para reservar, administrar y volver a despegar.</p></section>
    <section className="card auth-card"><h2>Iniciar sesión</h2><p className="muted">Qué bueno tenerte de vuelta.</p><form onSubmit={submit} noValidate>
      <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@email.com" /></label>
      <label>Contraseña<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Tu contraseña" /></label>
      {error && <p className="message error" role="alert">{error}</p>}<button className="primary" disabled={loading}>{loading ? 'Ingresando…' : 'Iniciar sesión'}</button>
    </form><p className="form-footer">¿Aún no tienes cuenta? <a href="#/register">Créala aquí</a></p></section></main>
}
