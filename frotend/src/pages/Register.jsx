import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../api/axios'

export default function Register() {
  const [first_name, setFirst] = useState('')
  const [last_name, setLast] = useState('')
  const [username, setUser] = useState('')
  const [password, setPass] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/user/register', { first_name, last_name, username, password })
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.message || 'Error de registro')
    }
  }

  return (
    <div className="container">
      <h2>Registro</h2>
      <form className="form" onSubmit={onSubmit}>
        <div className="row"><label>Nombre</label>
          <input value={first_name} onChange={e=>setFirst(e.target.value)} required /></div>
        <div className="row"><label>Apellido</label>
          <input value={last_name} onChange={e=>setLast(e.target.value)} required /></div>
        <div className="row"><label>Email</label>
          <input value={username} onChange={e=>setUser(e.target.value)} type="email" required /></div>
        <div className="row"><label>Contraseña</label>
          <input value={password} onChange={e=>setPass(e.target.value)} type="password" required /></div>
        {error && <div className="row" style={{color:'crimson'}}>{error}</div>}
        <button type="submit">Crear cuenta</button>
        <div className="row">
          <small>¿Ya tenés cuenta? <Link to="/login">Ingresá</Link></small>
        </div>
      </form>
    </div>
  )
}
