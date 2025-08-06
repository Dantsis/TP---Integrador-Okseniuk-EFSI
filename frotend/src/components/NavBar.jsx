import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const onLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="nav">
      <Link to="/">Eventos</Link>
      <Link to="/eventos">Listado</Link>
      <Link to="/ubicaciones">Ubicaciones</Link>
      {user && <Link to="/crear-evento">Crear evento</Link>}
      {user && <Link to="/mis-eventos">Mis eventos</Link>}
      <div className="spacer" />
      {!user ? (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Registro</Link>
        </>
      ) : (
        <>
          <span style={{opacity:.8}}>Hola, {user.username}</span>
          <button className="secondary" onClick={onLogout}>Salir</button>
        </>
      )}
    </nav>
  )
}
