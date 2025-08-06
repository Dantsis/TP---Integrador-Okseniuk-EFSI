import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function EventoDetalle() {
  const { id } = useParams()
  const { user } = useAuth()
  const [ev, setEv] = useState(null)
  const [participants, setParticipants] = useState([])
  const [msg, setMsg] = useState('')

  const load = async () => {
    const { data } = await api.get(`/event/${id}`)
    setEv(data)
    const part = await api.get(`/event/${id}/participants`)
    setParticipants(part.data.collection || [])
  }

  useEffect(() => { load() }, [id])

  const enroll = async () => {
    setMsg('')
    try {
      await api.post(`/event/${id}/enrollment`)
      setMsg('Inscripción exitosa')
      await load()
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error al inscribirse')
    }
  }

  const unEnroll = async () => {
    setMsg('')
    try {
      await api.delete(`/event/${id}/enrollment`)
      setMsg('Baja de inscripción exitosa')
      await load()
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error al cancelar inscripción')
    }
  }

  if (!ev) return <div className="container">Cargando...</div>

  const loc = ev.event_location
  const creator = ev.creator_user

  return (
    <div className="container">
      <h2>{ev.name}</h2>
      <p className="meta">{ev.description}</p>
      <div className="card h">
        <div><b>Fecha:</b> {new Date(ev.start_date).toLocaleString()}</div>
        <div><b>Duración:</b> {ev.duration_in_minutes} min</div>
        <div><b>Precio:</b> ${ev.price}</div>
        <div><b>Inscripción habilitada:</b> {ev.enabled_for_enrollment ? 'Sí' : 'No'}</div>
        <div><b>Capacidad máx. asistentes:</b> {ev.max_assistance}</div>
        {creator && (
          <div><b>Creador:</b> {creator.first_name} {creator.last_name} ({creator.username})</div>
        )}
        {loc && (
          <>
            <div><b>Lugar:</b> {loc.name} — {loc.full_address}</div>
            <div className="meta">Lat/Lon: {loc.latitude}, {loc.longitude}</div>
            {loc.location?.province && (
              <div><b>Provincia:</b> {loc.location.province.full_name}</div>
            )}
          </>
        )}
        {ev.tags?.length > 0 && (
          <div className="tags">
            {ev.tags.map(t => <span key={t.id} className="tag">{t.name}</span>)}
          </div>
        )}
        {user && (
          <div className="controls">
            <button onClick={enroll}>Inscribirme</button>
            <button className="secondary" onClick={unEnroll}>Cancelar inscripción</button>
          </div>
        )}
        {msg && <div style={{color:'#0a7'}}>{msg}</div>}
      </div>

      <h3>Participantes</h3>
      <div className="card">
        {participants.length === 0 ? (
          <div className="meta">Sin inscriptos aún.</div>
        ) : (
          <ul>
            {participants.map((p, idx) => (
              <li key={idx}>
                {p.user?.first_name} {p.user?.last_name} ({p.user?.username})
                {p.attended ? ' - Asistió' : ''}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
