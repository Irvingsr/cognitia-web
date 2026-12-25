import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { GA4_ID, PREGUNTAR, eleccion, aceptar, rechazar, medir, medirPagina } from '../lib/medicion'

/** Clics que interesan: abrir WhatsApp o la agenda. Se manda la página y el botón, no el mensaje. */
function alHacerClic(e) {
  const enlace = e.target.closest?.('a[href]')
  if (!enlace) return
  const evento =
    enlace.hostname === 'wa.me' ? 'clic_whatsapp'
    : enlace.hostname === 'calendly.com' ? 'clic_calendly'
    : null
  if (!evento) return
  // En las tarjetas, el primer renglón es el título
  const boton = (enlace.getAttribute('aria-label') || enlace.innerText.trim().split('\n')[0]).slice(0, 60)
  medir(evento, { pagina: window.location.pathname, boton })
}

/**
 * Aviso para pedir permiso de medir la visita, y la medición misma (ver src/lib/medicion.js).
 * El aviso se decide después de montar, para que el primer dibujo sea igual al HTML horneado.
 */
export default function Medicion() {
  const { pathname } = useLocation()
  const [aviso, setAviso] = useState(false)

  useEffect(() => {
    if (!GA4_ID) return
    const preguntar = () => setAviso(true)
    const previa = eleccion()
    let reloj
    if (previa === 'si') aceptar()
    else if (!previa) {
      // La primera pantalla queda libre para el botón principal: se pregunta al bajar o a los 8 s.
      window.addEventListener('scroll', preguntar, { once: true, passive: true })
      reloj = setTimeout(preguntar, 8000)
    }

    window.addEventListener(PREGUNTAR, preguntar)
    document.addEventListener('click', alHacerClic)
    return () => {
      clearTimeout(reloj)
      window.removeEventListener('scroll', preguntar)
      window.removeEventListener(PREGUNTAR, preguntar)
      document.removeEventListener('click', alHacerClic)
    }
  }, [])

  useEffect(medirPagina, [pathname])

  if (!aviso) return null

  return (
    <section className="t-aviso" aria-label="Permiso para medir la visita">
      <p>
        ¿Me dejas contar tu visita con Google Analytics? Así sé qué páginas sirven. No guarda tu
        nombre ni lo que escribes.{' '}
        <Link to="/privacidad#cookies" className="t-enlace">Más información</Link>
      </p>
      <div className="t-aviso-botones">
        <button type="button" className="t-btn-ghost" onClick={() => { rechazar(); setAviso(false) }}>
          No, gracias
        </button>
        <button type="button" className="t-btn" onClick={() => { aceptar(); medirPagina(); setAviso(false) }}>
          Aceptar
        </button>
      </div>
    </section>
  )
}
