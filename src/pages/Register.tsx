import { useState } from 'react'
import type { FormEvent } from 'react'
import { authService } from '../services/authService'
import { ApiError } from '../utils/apiError'

interface Props { onSuccess: () => void }

export function Register({ onSuccess }: Props) {
  const [form, setForm] = useState({ email: '', firstName: '', lastName: '', password: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (Object.values(form).some(value => !value.trim())) {
      setError('Completa todos los campos para crear tu cuenta.')
      return
    }
    if (form.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.')
      return
    }
    if (!/[A-Z]/.test(form.password)) {
      setError('La contraseña debe incluir al menos una letra mayúscula.')
      return
    }
    if (!/\d/.test(form.password)) {
      setError('La contraseña debe incluir al menos un número.')
      return
    }
    setLoading(true); setError('')
    try {
      await authService.register(form)
      setSuccess('¡Cuenta creada! Serás redirigido para iniciar sesión.')
      window.setTimeout(onSuccess, 1100)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No pudimos crear tu cuenta.')
    } finally { setLoading(false) }
  }

  return <main className="auth-page"><section className="auth-copy"><p className="eyebrow">TU PRÓXIMO DESTINO</p><h1>El viaje empieza aquí.</h1><p>Crea tu cuenta y encuentra vuelos que se ajusten a tus planes.</p></section>
    <section className="card auth-card"><h2>Crear una cuenta</h2><p className="muted">Completa tus datos para continuar.</p>
      <form onSubmit={submit} noValidate>
        <label>Email<input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="tu@email.com" /></label>
        <div className="two-columns"><label>Nombre<input value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} placeholder="Andrea" /></label><label>Apellido<input value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} placeholder="Pérez" /></label></div>
        <label>Contraseña<input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Mínimo 8 caracteres" /><span className="field-help">Debe tener 8 caracteres o más, una mayúscula y un número.</span></label>
        {error && <p className="message error" role="alert">{error}</p>}{success && <p className="message success">{success}</p>}
        <button className="primary" disabled={loading}>{loading ? 'Creando cuenta…' : 'Crear cuenta'}</button>
      </form><p className="form-footer">¿Ya tienes una cuenta? <a href="#/login">Inicia sesión</a></p>
    </section></main>
}
