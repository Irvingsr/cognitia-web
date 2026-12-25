import { VISITA_URL } from '../data/contacto'

/**
 * El botón principal de las páginas de Tabasco: siempre el mismo texto. `url` solo cambia
 * cuando la visita es sobre un tema en particular (ver las `VISITA_…_URL` de contacto.js).
 */
export default function PedirVisita({ claro = false, url = VISITA_URL }) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className={`t-btn${claro ? ' t-btn-claro' : ''}`}>
      Pedir mi visita gratis
    </a>
  )
}
