import { useEffect, useState } from 'react'
import { api } from '../api/axios'

export default function CrearEventoForm() {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [id_event_category, setCategory] = useState(1) 
  const [id_event_location, setLocation] = useState('')
  const [locations, setLocations] = useState([])
  const [start_date, setStartDate] = useState('')
  const [duration_in_minutes, setDuration] = useState(60)
  const [price, setPrice] = useState(0)
  const [enabled_for_enrollment, setEnabled] = useState(true)
  const [max_assistance, setMax] = useState(10)
  const [msg, setMsg] = useState('')

  const loadLocations = async () => {
    try {
      const { data } = await api.get('/event-location')
      setLocations(data.collection || data || [])
    } catch {
      setLocations([])
    }
  }

  useEffect(() => { loadLocations() }, [])

  const onSubmit = async (e) => {
    e.preventDefault()
    setMsg('')
    try {
      const payload = {
        name,
        description,
        id_event_category,
        id_event_location: Number(id_event_location),
        start_date,
        duration_in_minutes: Number(duration_in_minutes),
        price: Number(price),
        enabled_for_enrollment: Boolean(enabled_for_enrollment),
        max_assistance: Number(max_assistance)
      }
      const { data } = await api.post('/event', payload)
      setMsg('Evento creado (id ' + data.id + ')')
      setName(''); setDescription('')
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error al crear evento')
    }
  }

  return (
    <div className="container">
      <h2>Crear evento</h2>
      <form className="form" onSubmit={onSubmit}>
        <div className="row"><label>Nombre</label>
          <input value={name} onChange={e=>setName(e.target.value)} required /></div>
        <div className="row"><label>Descripción</label>
          <textarea value={description} onChange={e=>setDescription(e.target.value)} required /></div>
        <div className="row"><label>Fecha y hora</label>
          <input type="datetime-local" value={start_date} onChange={e=>setStartDate(e.target.value)} required /></div>
        <div className="row"><label>Duración (min)</label>
          <input type="number" value={duration_in_minutes} onChange={e=>setDuration(e.target.value)} min="0" required /></div>
        <div className="row"><label>Precio</label>
          <input type="number" value={price} onChange={e=>setPrice(e.target.value)} min="0" required /></div>
        <div className="row"><label>Capacidad (máx asistentes)</label>
          <input type="number" value={max_assistance} onChange={e=>setMax(e.target.value)} min="1" required /></div>
        <div className="row"><label>Location</label>
          <select value={id_event_location} onChange={e=>setLocation(e.target.value)} required>
            <option value="">Seleccioná...</option>
            {locations.map(l => <option key={l.id} value={l.id}>{l.name} — {l.full_address}</option>)}
          </select>
        </div>
        <div className="row">
          <label>Habilitado para inscripción</label>
          <select value={enabled_for_enrollment} onChange={e=>setEnabled(e.target.value === 'true')}>
            <option value="true">Sí</option>
            <option value="false">No</option>
          </select>
        </div>
        <button type="submit">Crear</button>
        {msg && <div style={{color:'#0a7'}}>{msg}</div>}
      </form>
    </div>
  )
}
