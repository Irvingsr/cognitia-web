import { RETRATO } from '../lib/schemaPagina'

/** Retrato y presentación de Irving, en la portada de las páginas de Tabasco. */
export default function Presentacion({ children }) {
  return (
    <div className="t-persona">
      <img
        className="t-retrato"
        src={RETRATO}
        alt="Irving de los Santos, consultor de Cognitia"
        width="264" height="264" loading="eager" decoding="async"
      />
      <p className="t-lead">
        <strong>Soy Irving de los Santos.</strong>
        {children}
      </p>
    </div>
  )
}
