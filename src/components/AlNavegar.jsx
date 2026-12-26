import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * Al seguir un enlace, la página nueva empieza arriba, o en la sección que pide el enlace
 * (/privacidad#cookies). Sin esto abría a la misma altura en la que estaba la anterior.
 * Con Atrás y Adelante no se toca: el navegador regresa a donde estaba la persona.
 */
export default function AlNavegar() {
  const { pathname, hash, key } = useLocation()
  const tipo = useNavigationType()
  const primera = useRef(true)

  useEffect(() => {
    if (primera.current) { primera.current = false; return }  // al cargar lo resuelve el navegador
    if (tipo === 'POP') return
    const destino = hash && document.getElementById(hash.slice(1))
    if (destino) destino.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
    // `key` cambia en cada clic: así también baja quien repite el mismo enlace del menú.
  }, [pathname, hash, tipo, key])

  return null
}
