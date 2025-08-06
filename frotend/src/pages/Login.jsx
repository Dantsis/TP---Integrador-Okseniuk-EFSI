import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { setToken } = useAuth()
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const { data } = await api.post('/user/login', { username, password })
      if (data?.success && data?.token) {
        setToken(data.token)
        navigate('/')
      } else {
        setError('Credenciales inválidas')
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error de login')
    }
  }

  return (
    <div className="container">
      <h2>Login</h2>
      <form className="form" onSubmit={onSubmit}>
        <div className="row">
          <label>Email</label>
          <input value={username} onChange={e=>setUsername(e.target.value)} type="email" required />
        </div>
        <div className="row">
          <label>Contraseña</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
        </div>
        {error && <div className="row" style={{color:'crimson'}}>{error}</div>}
        <button type="submit">Ingresar</button>
        <div className="row">
          <small>¿No tenés cuenta? <Link to="/register">Registrate</Link></small>
        </div>
      </form>
    </div>
  )
}
