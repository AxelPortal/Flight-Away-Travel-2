import { useAuth } from '../context/useAuth'

interface NavProps { route: string }

export function Navbar({ route }: NavProps) {
  const { user, logout } = useAuth()
  const link = (href: string, label: string) => (
    <a className={route === href ? 'active' : ''} href={`#${href}`}>{label}</a>
  )

  return (
    <header className="topbar">
      <a className="brand" href="#/search"><span>✦</span> Fly Away</a>
      <nav aria-label="Navegación principal">
        {user ? <>
          {link('/search', 'Buscar vuelos')}
          {link('/reservations', 'Mis reservas')}
          <button className="link-button" onClick={() => { logout(); window.location.hash = '/login' }}>Cerrar sesión</button>
        </> : <>
          {link('/login', 'Iniciar sesión')}
          {link('/register', 'Crear cuenta')}
        </>}
      </nav>
    </header>
  )
}
