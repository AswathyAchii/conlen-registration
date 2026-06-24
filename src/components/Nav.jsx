import { Link, useLocation } from 'react-router-dom'

export default function Nav() {
  const { pathname } = useLocation()
  const onRegister = pathname === '/register'
  return (
    <nav>
      <Link className="nav-logo" to="/">
        Conlen <span>Metabolic Reset</span>
      </Link>
      {onRegister
        ? <Link className="nav-cta" to="/">← Back</Link>
        : <Link className="nav-cta" to="/register">Join the Program</Link>
      }
    </nav>
  )
}
