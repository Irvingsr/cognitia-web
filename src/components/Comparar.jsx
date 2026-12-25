import { useState } from 'react'

/**
 * Tarjeta de muestra con dos versiones de lo mismo y un botón para cada una.
 *
 * Las dos versiones están siempre en el HTML, una encima de la otra: al cambiar no se mueve
 * nada de la página, y los buscadores leen ambas. Lo que se muestra es inventado: por eso
 * lleva siempre la etiqueta "Ejemplo ficticio".
 *
 * `versiones`: [{ boton, cuerpo, aviso }]. El aviso es la conclusión, al pie de la tarjeta.
 */
export default function Comparar({ titulo, versiones }) {
  const [ver, setVer] = useState(0)

  return (
    <div className="t-tablilla t-comparar" role="group" aria-labelledby="comparar-titulo comparar-tipo">
      <div className="t-tablilla-papel">
        <div className="t-tablilla-cab">
          <p className="t-tablilla-titulo" id="comparar-titulo">{titulo}</p>
          <span className="t-tablilla-tipo" id="comparar-tipo">Ejemplo ficticio</span>
        </div>

        <div className="t-alterna">
          {versiones.map((v, i) => (
            <button key={v.boton} type="button" aria-pressed={ver === i} onClick={() => setVer(i)}>
              {v.boton}
            </button>
          ))}
        </div>

        <div className="t-capas">
          {versiones.map((v, i) => (
            <div key={v.boton} className={ver === i ? 't-capa-visible' : undefined}>{v.cuerpo}</div>
          ))}
        </div>

        <p className="t-tablilla-pie"><span role="status">{versiones[ver].aviso}</span></p>
      </div>
    </div>
  )
}

/** Renglones de dato para una versión: [[qué es, lo que se sabe, ¿falta?]]. */
export function Datos({ filas }) {
  return (
    <dl className="t-datos">
      {filas.map(([dato, valor, falta]) => (
        <div key={dato}>
          <dt>{dato}</dt>
          <dd className={falta ? 't-falta' : undefined}>{valor}</dd>
        </div>
      ))}
    </dl>
  )
}
