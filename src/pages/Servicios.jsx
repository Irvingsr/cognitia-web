import { Link } from 'react-router-dom'
import { whatsappCon, ZONA_TEXTO } from '../data/contacto'

const POR_WHATSAPP = whatsappCon('Hola Irving, vi tus servicios y quiero saber cuál le queda mejor a mi negocio.')

const SERVICES = [
  {
    label: 'Diagnóstico y claridad',
    title: 'Consultoría e identificación de oportunidades',
    desc: 'Analizamos cómo opera tu negocio hoy para identificar qué está frenando los resultados, dónde hay oportunidades reales y qué conviene atender primero.',
    items: [
      'Cómo trabaja hoy tu negocio y dónde se le complica al cliente',
      'Identificación de los problemas prioritarios',
      'Qué conviene resolver con tecnología y qué no',
      'Plan de acción priorizado a 30, 60 y 90 días',
    ],
    cta: '/diagnostico',
    ctaLabel: 'Ver el Diagnóstico Estratégico',
  },
  {
    ancla: 'implementacion',
    label: 'Implementación',
    title: 'Automatización e integración de sistemas',
    desc: 'Construimos lo que haga falta, integrado a tu operación real. Si es algo concreto, como instalar un CRM, lo vemos en la primera visita o llamada y te enviamos el precio por escrito. Si hay que revisar toda la operación, empezamos por el Diagnóstico Estratégico.',
    items: [
      'Automatización de tareas repetitivas',
      'Asistentes de atención y seguimiento comercial',
      'Organización de información y reportes',
      'Conexión con las herramientas que ya usas, cuando se puede',
    ],
    cta: '/contacto',
    ctaLabel: 'Hablar de implementación',
  },
  {
    ancla: 'capacitacion',
    label: 'Adopción y productividad',
    title: 'Capacitación del equipo',
    desc: 'Aprende a utilizar Claude, ChatGPT y Gemini en tareas reales de tu trabajo, para ganar tiempo y usarlas con criterio — no por moda.',
    items: [
      'Uso aplicado de Claude, ChatGPT y Gemini en el día a día',
      'Talleres sobre las tareas concretas de tu equipo',
      'Criterio para saber cuándo conviene usarlas y cuándo no',
      'Acompañamiento posterior, si lo quieres; se cotiza aparte',
    ],
    cta: '/contacto',
    ctaLabel: 'Preguntar por la capacitación',
  },
  {
    label: 'Que te encuentren',
    title: 'Google Maps y página web',
    desc: 'Para negocios de Tabasco que atienden bien, pero no salen cuando alguien busca lo que venden. Se puede pedir sin contratar antes el Diagnóstico Estratégico.',
    items: [
      'Revisión completa de tu ficha, con una lista por escrito',
      'Ficha de Google completa y a tu nombre',
      'Mensajes y tarjetas para pedir reseñas',
      'Página web que lleva a tu WhatsApp',
    ],
    cta: '/google-maps-y-pagina-web',
    ctaLabel: 'Ver Google Maps y página web',
  },
]

const CAPACIDADES = [
  { title: 'Atención y seguimiento', desc: 'Respuesta y seguimiento de prospectos en el WhatsApp de tu negocio.' },
  { title: 'Automatización de procesos', desc: 'Tareas repetitivas y de alto volumen que hoy consumen horas de tu equipo.' },
  { title: 'Organización de información', desc: 'Datos y documentos accesibles y ordenados para decidir con menos fricción.' },
  { title: 'Adopción en el equipo', desc: 'Capacitación para que las herramientas se usen de verdad, no solo se contraten.' },
]

export default function Servicios() {
  return (
    <>
      <section className="t-hero t-sec-first">
        <div className="t-wrap t-hero-in t-hero-solo" style={{ textAlign: 'center', margin: '0 auto' }}>
          <p className="t-eyebrow" style={{ justifyContent: 'center' }}>Qué hacemos</p>
          <h1>Consultoría, estrategia e implementación para tu negocio</h1>
          <p className="t-lead" style={{ margin: '0 auto' }}>
            No empezamos por la herramienta. Primero entendemos qué frena tus resultados,
            después decidimos dónde tiene sentido aplicar tecnología — y dónde no.
          </p>
        </div>
      </section>

      <section className="t-sec t-sec-first">
        <div className="t-wrap">
          <div className="t-grid2">
            {SERVICES.map((sv, i) => (
              // `ancla`: el menú de escritorio lleva directo a esa tarjeta (TallerNav.jsx).
              <article key={sv.title} id={sv.ancla} className={sv.ancla ? 't-card t-ancla-tarjeta' : 't-card'}>
                <p className="t-quote">
                  {String(i + 1).padStart(2, '0')} · {sv.label}
                </p>
                <h2 className="t-h3">{sv.title}</h2>
                <p className="t-cardtxt">{sv.desc}</p>
                <ul className="t-checklist" style={{ marginTop: 18 }}>
                  {sv.items.map(item => <li key={item}>{item}</li>)}
                </ul>
                <Link to={sv.cta} className="t-btn t-btn-sm" style={{ marginTop: 24, alignSelf: 'flex-start' }}>
                  {sv.ctaLabel}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="t-metodo">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow t-eyebrow-verde">Capacidades</p>
            <h2>Qué podemos implementar en tu negocio</h2>
            <p className="t-sub">
              Ejemplos de lo que suele hacer falta. Lo que aplique a tu caso sale de
              revisarlo contigo, no de un catálogo.
            </p>
          </div>
          <div className="t-grid4">
            {CAPACIDADES.map(ag => (
              <div key={ag.title} className="t-area t-card-center">
                <h3>{ag.title}</h3>
                <p className="t-aread">{ag.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="t-cta">
        <div className="t-wrap t-cta-in">
          <h2>¿No sabes por dónde empezar?</h2>
          <p>
            Empieza con 30 minutos sin costo: una visita en {ZONA_TEXTO}, o una videollamada
            desde cualquier parte de México. El Diagnóstico Estratégico es para revisar toda la
            operación y sí se cobra.
          </p>
          <div className="t-actions">
            <a href={POR_WHATSAPP} target="_blank" rel="noreferrer" className="t-btn t-btn-claro">
              Escríbenos por WhatsApp
            </a>
            <Link to="/diagnostico" className="t-btn-ghost t-ghost-claro">Ver el Diagnóstico Estratégico</Link>
          </div>
        </div>
      </section>
    </>
  )
}
