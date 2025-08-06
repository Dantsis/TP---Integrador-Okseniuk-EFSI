export default function Paginator({ limit, offset, total, onPrev, onNext }) {
    const page = Math.floor(offset / limit) + 1
    const pages = Math.max(1, Math.ceil(total / limit))
    return (
      <div className="controls">
        <button className="secondary" onClick={onPrev} disabled={offset === 0}>Anterior</button>
        <span>Página {page} de {pages}</span>
        <button className="secondary" onClick={onNext} disabled={offset + limit >= total}>Siguiente</button>
      </div>
    )
  }
  