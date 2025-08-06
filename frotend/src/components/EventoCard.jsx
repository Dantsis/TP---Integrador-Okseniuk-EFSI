import { Link } from 'react-router-dom'

export default function EventoCard({ ev }) {
  const loc = ev?.event_location
  return (
    <div className="card">
      <h3>{ev.name}</h3>
      <p className="meta">{ev.description}</p>
      <div className="meta">
        <div><b>Fecha:</b> {new Date(ev.start_date).toLocaleString()}</div>
        <div><b>Precio:</b> ${ev.price}</div>
        <div><b>Capacidad:</b> {ev.max_assistance}</div>
        {loc && <div><b>Lugar:</b> {loc.name} — {loc.full_address}</div>}
      </div>
      {ev.tags?.length > 0 && (
        <div className="tags h">
          {ev.tags.map(t => <span key={t.id} className="tag">{t.name}</span>)}
        </div>
      )}
      <Link to={`/eventos/${ev.id}`}><button>Ver detalle</button></Link>
    </div>
  )
}
