import { Link } from 'react-router-dom'
import Acordeon from './Acordeon'

/**
 * Sección de preguntas frecuentes, con un botón para quien todavía tiene una duda.
 *
 * `preguntas`: [{ q, a: [párrafos], mas?: { antes, texto, to, despues } }]; `mas` es un renglón
 * final con un enlace a otra página del sitio, o a una fuente externa si `to` empieza con http
 * (esa se abre en otra pestaña). La misma lista alimenta los datos estructurados
 * (src/lib/schemaPagina.js). `duda`: el enlace de WhatsApp del botón.
 */
export default function Preguntas({ preguntas, titulo, duda }) {
  const items = preguntas.map(p => ({
    titulo: p.q,
    cuerpo: (
      <>
        {p.a.map(parrafo => <p key={parrafo}>{parrafo}</p>)}
        {p.mas && (
          <p>
            {p.mas.antes}
            <Link
              to={p.mas.to} className="t-enlace"
              {...(p.mas.to.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}
            >
              {p.mas.texto}
            </Link>
            {p.mas.despues}
          </p>
        )}
      </>
    ),
  }))

  return (
    <section className="t-sec" id="preguntas">
      <div className="t-wrap t-conmigo">
        <div>
          <p className="t-eyebrow">Preguntas frecuentes</p>
          <h2>{titulo}</h2>
          <p className="t-sub">Si tu duda no aparece aquí, pregúntame por WhatsApp.</p>
          <div className="t-actions">
            <a href={duda} target="_blank" rel="noreferrer" className="t-btn-ghost">
              Preguntar por WhatsApp
            </a>
          </div>
        </div>

        <Acordeon items={items} id="pregunta" />
      </div>
    </section>
  )
}
