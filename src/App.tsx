import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { useAuth } from './context/useAuth'
import { Login } from './pages/Login'
import { Register } from './pages/Register'
import { MyBookings } from './pages/MyBookings'
import { Flights } from './pages/Flights'
const protectedRoutes = ['/reservations']

function currentRoute() { return window.location.hash.slice(1) || '/login' }

export default function App() {
  const [route, setRoute] = useState(currentRoute)
  const { user, loading } = useAuth()

  useEffect(() => { const change = () => setRoute(currentRoute()); window.addEventListener('hashchange', change); return () => window.removeEventListener('hashchange', change) }, [])
  useEffect(() => { if (protectedRoutes.includes(route) && !user && !loading) window.location.hash = '/login' }, [route, user, loading])
  if (loading) return <main className="page"><p className="muted">Cargando sesión…</p></main>
  let page
  if (route === '/register') page = <Register onSuccess={() => { window.location.hash = '/login' }} />
  else if (route === '/login') page = <Login />
  else if (route === '/reservations') page = user ? <MyBookings /> : null
  else page = <Flights />
  return <><Navbar route={route} />{page}</>
}
