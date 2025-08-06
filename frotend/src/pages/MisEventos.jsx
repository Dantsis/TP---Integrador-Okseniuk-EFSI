import { useEffect, useState } from 'react'
import { api } from '../api/axios'
import { useAuth } from '../context/AuthContext'
import EventoCard from '../components/EventoCard'

export default function MisEventos() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [msg, setMsg] = useState('')

  const load = async () => {
    const { data } = await api.get('/event', { params: { limit: 100, offset: 0 } })
    const mine = (data.collection || []).filter(x => x.creator_user?.id === user?.id)
    setItems(mine)
  }

  useEffect(() => { if (user) load() }, [user])

  const eliminar = async (id) => {
    setMsg('')
    try {
      await api.delete(`/event/${id}`)
      setMsg('Evento eliminado')
      await load()
    } catch (e) {
      setMsg(e.response?.data?.message || 'No se pudo eliminar (¿hay inscriptos?)')
    }
  }

  return (
    <div className="container">
      <h2>Mis eventos</h2>
      {msg && <div style={{color:'#0a7'}}>{msg}</div>}
      <div className="grid h">
        {items.map(ev => (
          <div key={ev.id} className="card">
            <EventoCard ev={ev} />
            <div className="controls">
              <button className="secondary" onClick={() => eliminar(ev.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && <div className="meta">No tenés eventos propios.</div>}
    </div>
  )
}
