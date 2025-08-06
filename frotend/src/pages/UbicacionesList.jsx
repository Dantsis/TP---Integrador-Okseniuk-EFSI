import { useEffect, useState } from 'react'
import { api } from '../api/axios'

export default function UbicacionesList() {
  const [locations, setLocations] = useState([])
  const [form, setForm] = useState({
    id: null,
    id_location: 3391, 
    name: '',
    full_address: '',
    max_capacity: 100,
    latitude: '',
    longitude: ''
  })
  const [msg, setMsg] = useState('')

  const load = async () => {
    try {
      const { data } = await api.get('/event-location', { params: { limit: 100, offset: 0 } })
      setLocations(data.collection || data || [])
    } catch { setLocations([]) }
  }

  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    setMsg('')
    try {
      const payload = { ...form, max_capacity: Number(form.max_capacity) }
      if (!form.id) {
        await api.post('/event-location', payload)
        setMsg('Ubicación creada')
      } else {
        await api.put('/event-location', payload)
        setMsg('Ubicación actualizada')
      }
      setForm({ id: null, id_location: 3391, name:'', full_address:'', max_capacity:100, latitude:'', longitude:'' })
      await load()
    } catch (e) {
      setMsg(e.response?.data?.message || 'Error al guardar ubicación')
    }
  }

  const edit = (l) => setForm({
    id: l.id,
    id_location: l.id_location,
    name: l.name,
    full_address: l.full_address,
    max_capacity: l.max_capacity,
    latitude: l.latitude || '',
    longitude: l.longitude || ''
  })

  const remove = async (id) => {
    setMsg('')
    try {
      await api.delete(`/event-location/${id}`)
      setMsg('Ubicación eliminada')
      await load()
    } catch(e) {
      setMsg(e.response?.data?.message || 'No se pudo eliminar')
    }
  }

  return (
    <div className="container">
      <h2>Mis ubicaciones</h2>

      <div className="card h">
        <h3>{form.id ? 'Editar ubicación' : 'Crear ubicación'}</h3>
        <form className="form" onSubmit={submit}>
          <div className="row"><label>Nombre</label>
            <input value={form.name} onChange={e=>setForm(f=>({...f, name: e.target.value}))} required /></div>
          <div className="row"><label>Dirección</label>
            <input value={form.full_address} onChange={e=>setForm(f=>({...f, full_address: e.target.value}))} required /></div>
          <div className="row"><label>Capacidad máx</label>
            <input type="number" value={form.max_capacity} min="1" onChange={e=>setForm(f=>({...f, max_capacity: e.target.value}))} required /></div>
          <div className="row"><label>Latitud</label>
            <input value={form.latitude} onChange={e=>setForm(f=>({...f, latitude: e.target.value}))} /></div>
          <div className="row"><label>Longitud</label>
            <input value={form.longitude} onChange={e=>setForm(f=>({...f, longitude: e.target.value}))} /></div>
          <button type="submit">{form.id ? 'Guardar cambios' : 'Crear'}</button>
          {form.id && <button type="button" className="secondary" onClick={()=>setForm({ id:null, id_location:3391, name:'', full_address:'', max_capacity:100, latitude:'', longitude:'' })}>Cancelar</button>}
        </form>
        {msg && <div style={{color:'#0a7'}}>{msg}</div>}
      </div>

      <h3>Listado</h3>
      <div className="grid h">
        {locations.map(l => (
          <div key={l.id} className="card">
            <h4>{l.name}</h4>
            <div className="meta">{l.full_address}</div>
            <div className="meta">Capacidad: {l.max_capacity}</div>
            <div className="controls">
              <button className="secondary" onClick={()=>edit(l)}>Editar</button>
              <button className="secondary" onClick={()=>remove(l.id)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
      {locations.length === 0 && <div className="meta">No hay ubicaciones aún.</div>}
    </div>
  )
}
