import { useEffect, useState } from 'react'
import { api } from '../api/axios'
import EventoCard from '../components/EventoCard'
import Paginator from '../components/Paginator'

export default function EventosList() {
  const [items, setItems] = useState([])
  const [limit, setLimit] = useState(6)
  const [offset, setOffset] = useState(0)
  const [total, setTotal] = useState(0)
  const [name, setName] = useState('')
  const [tag, setTag] = useState('')
  const [startdate, setStartdate] = useState('')

  const fetchData = async () => {
    try {
      const params = { limit, offset };
      if (name) params.name = name;
      if (tag) params.tag = tag;
      if (startdate) params.startdate = startdate;
  
      const { data } = await api.get('/event', { params });
      setItems(data.collection || []);
      setTotal(data.pagination?.total || 0);
    } catch (err) {
      console.error('Error cargando eventos:', err?.response?.data || err.message);
      alert(err?.response?.data?.message || 'No se pudo cargar el listado');
    }
  };
  

  useEffect(() => { fetchData() }, [offset, limit])

  const onSearch = (e) => { e.preventDefault(); setOffset(0); fetchData() }

  const onPrev = () => setOffset(o => Math.max(0, o - limit))
  const onNext = () => setOffset(o => (o + limit < total ? o + limit : o))

  return (
    <div className="container">
      <h2>Eventos</h2>

      <form className="controls" onSubmit={onSearch}>
        <input placeholder="Nombre..." value={name} onChange={e=>setName(e.target.value)} />
        <input type="date" value={startdate} onChange={e=>setStartdate(e.target.value)} />
        <input placeholder="Tag..." value={tag} onChange={e=>setTag(e.target.value)} />
        <button type="submit" className="secondary">Buscar</button>
      </form>

      <div className="grid h">
        {items.map(ev => <EventoCard key={ev.id} ev={ev} />)}
      </div>

      <Paginator limit={limit} offset={offset} total={total} onPrev={onPrev} onNext={onNext} />
    </div>
  )
}
