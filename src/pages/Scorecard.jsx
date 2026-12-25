import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CALENDLY_URL } from '../data/contacto'
import { abrirWhatsapp } from '../lib/abrirWhatsapp'
import { medir } from '../lib/medicion'

const GIROS = [
  'Refaccionaria o distribuidora',
  'Comercio o tienda',
  'Clínica o consultorio',
  'Empresa de servicios o taller',
  'Restaurante o cafetería',
  'Construcción o inmobiliaria',
  'Hotel o turismo',
  'Escuela o cursos',
  'Despacho contable o legal',
  'Otro giro',
]

/**
 * Los problemas se agrupan en las tres áreas del IFC (las mismas de Inicio). `primero` es lo
 * que conviene hacer antes de pensar en una herramienta: por eso aquí no se recomienda ninguna.
 */
const PROBLEMAS = [
  {
    area: 'Atención',
    texto: 'Contestamos los mensajes a mano y algunos se quedan sin respuesta',
    primero: 'Durante una semana, anota a qué hora llega cada mensaje y a qué hora se contesta. Así se ve si hace falta un horario, una persona o una respuesta automática.',
  },
  {
    area: 'Atención',
    texto: 'El cliente repite lo mismo a cada persona que lo atiende',
    primero: 'Junta en un solo lugar su nombre, lo que pidió y en qué quedó. Puede ser una hoja: lo importante es que todos vean la misma.',
  },
  {
    area: 'Atención',
    texto: 'Todo pasa por el dueño y no le alcanza el tiempo',
    primero: 'Haz una lista de lo que solo tú puedes decidir. Lo demás se escribe en pasos y se le asigna a alguien.',
  },
  {
    area: 'Seguimiento',
    texto: 'Mandamos cotizaciones y nadie pregunta qué pasó',
    primero: 'Fija un día, una hora y un responsable para retomar las cotizaciones abiertas.',
  },
  {
    area: 'Seguimiento',
    texto: 'Se nos pasan citas, visitas o entregas',
    primero: 'Confirma cada cita un día antes con un mensaje ya escrito, y anota quién lo mandó.',
  },
  {
    area: 'Seguimiento',
    texto: 'Los pendientes están en libretas, en chats o en la memoria de alguien',
    primero: 'Pasa todo a una sola lista con tres datos: qué falta, quién lo hace y a qué hora.',
  },
  {
    area: 'Conversión',
    texto: 'Nos preguntan el precio y ya no vuelven a escribir',
    primero: 'Contesta el precio junto con el siguiente paso: qué incluye, cuándo se entrega y cómo se aparta.',
  },
  {
    area: 'Conversión',
    texto: 'No sabemos cuántos preguntaron ni cuántos compraron',
    primero: 'Cuenta dos números cada semana: cuántos preguntaron y cuántos compraron. Sin ellos no se sabe qué mejorar.',
  },
]

const AREAS = ['Atención', 'Seguimiento', 'Conversión']
const EMPEZAR = { Atención: 'la atención', Seguimiento: 'el seguimiento', Conversión: 'el cierre de la venta' }

/** El área con más problemas marcados; si hay empate, la que el cliente vive primero. */
function areaPrincipal(marcados) {
  const cuenta = a => marcados.filter(p => p.area === a).length
  return AREAS.reduce((mayor, a) => (cuenta(a) > cuenta(mayor) ? a : mayor))
}

const lectura = n =>
  n <= 2 ? 'Son pocos puntos y se pueden corregir uno por uno, empezando por el que más se repite.'
  : n <= 5 ? 'Varios pasos dependen de que alguien se acuerde. Conviene ordenarlos antes de comprar un sistema.'
  : 'Casi todo depende de la memoria y del tiempo de unas cuantas personas. Conviene elegir un solo punto para empezar.'

export default function Scorecard() {
  const [nombre, setNombre] = useState('')
  const [giro, setGiro] = useState('')
  const [marcados, setMarcados] = useState([])
  const [error, setError] = useState('')
  const [listo, setListo] = useState(false)
  const resultado = useRef(null)

  // El formulario es largo: al terminar, la vista y el lector de pantalla van al resultado.
  useEffect(() => { if (listo) resultado.current?.focus() }, [listo])

  const alternar = p => {
    setError('')
    setMarcados(m => (m.includes(p) ? m.filter(x => x !== p) : [...m, p]))
  }

  const terminar = e => {
    e.preventDefault()
    if (marcados.length === 0) { setError('Marca al menos un problema para ver tu resultado.'); return }
    setListo(true)
    medir('evaluacion_terminada') // sin las respuestas: el aviso de privacidad dice que no salen de aquí
  }

  const reiniciar = () => { setListo(false); setMarcados([]); setNombre(''); setGiro('') }

  const area = areaPrincipal(marcados)
  const primeros = [...marcados.filter(p => p.area === area), ...marcados.filter(p => p.area !== area)].slice(0, 3)
  const mensaje = [
    'Hola, Irving. Hice la evaluación de tu sitio.',
    `Negocio: ${nombre}`,
    `Giro: ${giro}`,
    'Lo que marqué:',
    ...marcados.map(p => `- ${p.texto}`),
    'Quiero revisarlo contigo.',
  ].join('\n')

  return (
    <>
      <section className="t-hero t-sec-first">
        <div className="t-wrap t-hero-in t-hero-solo" style={{ textAlign: 'center', margin: '0 auto' }}>
          <p className="t-eyebrow" style={{ justifyContent: 'center' }}>Gratis · 2 minutos</p>
          <h1>Evaluación de tus procesos</h1>
          <p className="t-lead" style={{ margin: '0 auto' }}>
            Marca lo que pasa en tu negocio y te digo por dónde empezar.
          </p>
          <p className="t-micro" style={{ margin: '20px auto 0', maxWidth: 620, borderTop: '1px solid var(--borde)', paddingTop: 16 }}>
            Es una primera lectura automática. <strong>No sustituye al{' '}
            <Link to="/diagnostico" style={{ color: 'var(--verde-osc)' }}>Diagnóstico Estratégico Cognitia</Link></strong>,
            que analiza tu operación a fondo y entrega un dashboard con prioridades y un plan
            de acción.
          </p>
        </div>
      </section>

      <section className="t-sec t-sec-first">
        <div className="t-wrap" style={{ maxWidth: 900 }}>

          {!listo && (
            <form onSubmit={terminar} className="t-card">
              <h2 className="t-h3">1. Tu negocio</h2>
              <div className="t-form-row2" style={{ marginTop: 18 }}>
                <div className="t-field">
                  <label htmlFor="scorecard-nombre">Nombre del negocio</label>
                  <input id="scorecard-nombre" autoComplete="organization" className="t-input" placeholder="Como lo conocen tus clientes" value={nombre} onChange={e => setNombre(e.target.value)} maxLength={80} required />
                </div>
                <div className="t-field">
                  <label htmlFor="scorecard-giro">Giro</label>
                  <select id="scorecard-giro" className="t-select" value={giro} onChange={e => setGiro(e.target.value)} required>
                    <option value="">Elige el más parecido</option>
                    {GIROS.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
              </div>

              <h2 className="t-h3" style={{ marginTop: 32 }}>2. ¿Qué pasa en tu negocio?</h2>
              <p className="t-sub" style={{ margin: '6px 0 16px', fontSize: 14.5 }}>Marca todo lo que aplique.</p>

              {PROBLEMAS.map(p => (
                <button
                  key={p.texto}
                  type="button"
                  aria-pressed={marcados.includes(p)}
                  onClick={() => alternar(p)}
                  className={`t-option${marcados.includes(p) ? ' t-option-selected' : ''}`}
                >
                  {p.texto}
                </button>
              ))}

              <div style={{ textAlign: 'center', marginTop: 22 }}>
                {error && <p className="t-error" role="alert" style={{ marginBottom: 14 }}>{error}</p>}
                <button type="submit" className="t-btn" style={{ padding: '16px 40px', fontSize: 16 }}>
                  Ver mi resultado →
                </button>
              </div>
            </form>
          )}

          {listo && (
            <div className="t-resultado">
              <div className="t-card t-card-center">
                <span className="t-blog-cat" style={{ alignSelf: 'center' }}>Tu resultado</span>
                <h2 className="t-h3" ref={resultado} tabIndex={-1} style={{ outline: 'none', scrollMarginTop: 110 }}>{nombre}</h2>
                <p className="t-cardtxt" style={{ flex: 'none' }}>{giro}</p>
                <p style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.1, color: 'var(--verde-osc)', marginTop: 22 }}>
                  {marcados.length} de {PROBLEMAS.length}
                </p>
                <p className="t-cardtxt" style={{ flex: 'none' }}>
                  {marcados.length === 1 ? 'problema marcado' : 'problemas marcados'}
                </p>
                <p className="t-cardtxt" style={{ margin: '18px 0 24px' }}>
                  {lectura(marcados.length)}
                </p>
                <button type="button" onClick={reiniciar} className="t-btn-ghost" style={{ width: '100%' }}>
                  Volver a empezar
                </button>
              </div>

              <div className="t-card">
                <h2 className="t-h3">Empezaría por {EMPEZAR[area]}</h2>
                <p className="t-cardtxt" style={{ flex: 'none', marginBottom: 18 }}>
                  Puedes hacerlo esta semana, sin comprar nada:
                </p>
                <ol className="t-checklist t-numeros">
                  {primeros.map(p => <li key={p.texto}>{p.primero}</li>)}
                </ol>

                <div className="t-infobox" style={{ marginTop: 26 }}>
                  <p>¿Lo revisamos juntos?</p>
                  <p>Este es el mensaje que se abre en tu WhatsApp. Nada se envía hasta que tú lo mandes.</p>
                  <p className="t-mensaje">{mensaje}</p>
                  <button type="button" className="t-btn" style={{ width: '100%' }} onClick={() => abrirWhatsapp(mensaje, 'Enviar mi resultado')}>
                    Enviar mi resultado por WhatsApp
                  </button>
                  <p style={{ margin: '14px 0 0', textAlign: 'center' }}>
                    ¿Prefieres hablarlo?{' '}
                    <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="t-enlace">Agenda una llamada de 30 minutos</a>
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>
    </>
  )
}
