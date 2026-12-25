import { useState } from 'react'

/**
 * Lista que se abre de una en una; la primera empieza abierta. Cada título es un botón: se
 * abre también con el teclado. El texto cerrado se queda en el HTML, oculto, para que lo
 * puedan leer los buscadores.
 *
 * `items`: [{ titulo, cuerpo }]. `id`: prefijo único en la página. `Titulo`: 'h2' o 'h3',
 * según de qué título cuelgue la lista.
 */
export default function Acordeon({ items, id, Titulo = 'h3' }) {
  const [abierto, setAbierto] = useState(0)

  return (
    <div className="t-accordion">
      {items.map((item, i) => {
        const abre = abierto === i
        return (
          <div key={item.titulo} className={`t-acc-item${abre ? ' t-acc-open' : ''}`}>
            <Titulo className="t-acc-titulo">
              <button
                type="button"
                className="t-acc-head"
                aria-expanded={abre}
                aria-controls={`${id}-${i}`}
                onClick={() => setAbierto(abre ? -1 : i)}
              >
                <span>{item.titulo}</span>
                <span className="t-acc-chevron t-acc-flecha" aria-hidden="true" />
              </button>
            </Titulo>
            <div className="t-acc-body" id={`${id}-${i}`} hidden={!abre}>{item.cuerpo}</div>
          </div>
        )
      })}
    </div>
  )
}
