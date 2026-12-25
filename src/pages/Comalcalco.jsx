import { useState } from 'react'
import { Link } from 'react-router-dom'
import Acordeon from '../components/Acordeon'
import { whatsappCon, VISITA_URL, ZONA_VISITA, REDES } from '../data/contacto'
import { SITE_URL, absoluteUrl, seoFor } from '../data/seo'

/**
 * Comalcalco — página de zona.
 *
 * Usa las mismas piezas que el resto del sitio (dirección visual "Taller"):
 * cabecera, pie, chat y botón de WhatsApp vienen de App.jsx; los bloques son los
 * de Home (hero, tarjetas, banda del método, "conmigo" y banda final). Lo único
 * propio es la tablilla de pendientes del hero y el dibujo del cacao; sus estilos
 * están en `src/styles/taller.css`, bajo "página de zona".
 *
 * Todo lleva a una sola acción: pedir la visita gratis de 30 minutos (`VISITA_URL`). Los
 * demás enlaces de WhatsApp son para quien todavía tiene una duda.
 *
 * Mientras esté en prueba no se indexa ni entra al sitemap: lo controla
 * `noindex: true` en `src/data/seo.js`.
 */

/** Enlaces secundarios: abren WhatsApp con un mensaje que ya dice de qué venía leyendo. */
const wa = motivo =>
  whatsappCon(`Hola, Irving. Vi la página de Cognitia para Comalcalco y ${motivo}`)

/** Los pendientes de la tablilla son inventados: por eso lleva la etiqueta "Ejemplo ficticio". */
const TAREAS = [
  { titulo: 'Enviar cotización', detalle: 'Laura para Taller del Centro', hora: '09:00' },
  { titulo: 'Confirmar existencias', detalle: 'Luis para Refacciones del Sur', hora: '10:30' },
  { titulo: 'Acordar la entrega', detalle: 'Ana para Taller Los Pinos', hora: '12:00' },
]

const GIROS = [
  {
    caso: 'Un taller pide una cotización de diez piezas. Hay seis en bodega. El proveedor aún no confirma cuándo llegan las otras cuatro. ¿Quién le avisa al taller?',
    titulo: 'Distribuidoras y refaccionarias',
    desc: 'Revisamos cómo se coordinan ventas y compras para que alguien le responda al cliente a la hora acordada, incluso si el proveedor sigue sin confirmar la fecha.',
    motivo: 'quiero revisar cómo damos seguimiento a cotizaciones cuando falta confirmar existencias.',
  },
  {
    caso: 'Una persona pregunta por una cita. Cuando responde con el horario que prefiere, ya cambió el turno de recepción.',
    titulo: 'Clínicas y consultorios',
    desc: 'Revisamos cómo recibe el siguiente turno las solicitudes abiertas y quién confirma la cita con cada persona.',
    motivo: 'quiero revisar cómo damos seguimiento a las solicitudes de cita entre turnos.',
  },
  {
    caso: 'Un cliente acepta el presupuesto y pregunta qué día puede ir el técnico. Ventas espera a que operaciones le pase la fecha.',
    titulo: 'Empresas de servicios',
    desc: 'Acordamos quién consulta la agenda, a qué hora debe responder y cómo queda registrada la visita una vez que el cliente confirma.',
    motivo: 'quiero organizar el seguimiento de las visitas de servicio después de cotizar.',
  },
]

const VISITA = [
  {
    titulo: 'Qué revisamos',
    desc: 'Un caso reciente: cómo llegó el cliente, quién le contestó, cuánto esperó y en qué punto se detuvo.',
  },
  {
    titulo: 'Qué te llevas',
    desc: 'Qué arreglaría primero y por qué. Te lo digo ahí mismo, aunque no contrates nada.',
  },
  {
    titulo: 'Qué no incluye',
    desc: 'Instalar un sistema ni entregarte un reporte por escrito. Eso se acuerda aparte y conoces el precio antes de empezar.',
  },
]

const DESPUES = [
  {
    titulo: 'Mandas el mensaje',
    desc: 'Ya va escrito. Solo agregas tu nombre, tu negocio y tu municipio.',
  },
  {
    titulo: 'Confirmo el día',
    desc: 'El asistente de Cognitia te contesta y pregunta lo que falte. El día y la hora los confirmo yo, en el mismo chat.',
  },
  {
    titulo: 'Voy a tu negocio',
    desc: 'Platicamos 30 minutos, contigo o con quien atiende a los clientes.',
  },
  {
    titulo: 'Tú decides',
    desc: 'Si quieres que te ayude a arreglarlo, te mando una propuesta con el precio. Si no, ahí termina.',
  },
]

/** Camino desde Comalcalco, en coche (Google Maps, 24-dic-2026). Se redondea a decenas. */
const CAMINO = [
  ['Comalcalco', 'aquí estoy'],
  ['Cunduacán', '30 min'],
  ['Paraíso', '30 min'],
  ['Villahermosa', '50 min'],
  ['Cárdenas', '50 min'],
  ['Huimanguillo', '1 h 20 min'],
]

/**
 * Un negocio de la zona con el que ya se trabajó. Solo se publica con permiso por escrito del
 * dueño; mientras sea `null`, la sección no aparece.
 * Forma: { negocio, municipio, foto, alt, antes, cambio, ahora }
 */
const CASO = null

const PASOS = [
  {
    titulo: 'Acordamos qué revisar',
    desc: 'Con lo que vimos en la visita te mando una propuesta: qué vamos a revisar, cuánto dura y cuánto cuesta.',
  },
  {
    titulo: 'Revisamos el recorrido de la solicitud',
    desc: 'En tu negocio o por videollamada vemos dónde quedó el mensaje, qué dato faltaba y quién podía resolverlo. Usamos las herramientas con las que ya trabaja tu equipo.',
  },
  {
    titulo: 'Probamos la lista con tu equipo',
    desc: 'Registramos juntos un pendiente y practicamos cómo pasarlo de una persona a otra. Tu equipo se queda con el formato y lo actualiza cada día.',
  },
]

const PREGUNTAS = [
  {
    q: '¿Cuánto cuesta?',
    a: ['La visita de 30 minutos no tiene costo ni te compromete a nada. Si después quieres que te ayude, te mando una propuesta con lo que incluye y cuánto cuesta, antes de empezar.'],
    mas: { antes: 'Si antes quieres ubicar en qué punto está tu negocio, puedes responder la ', texto: 'evaluación gratuita', to: '/scorecard', despues: '.' },
  },
  {
    q: '¿Qué incluye la visita gratis y qué no?',
    a: [
      'Revisamos un caso reciente de tu negocio: cómo llegó el cliente, quién le contestó y dónde se detuvo. Al terminar te digo qué arreglaría primero.',
      'No incluye instalar un sistema ni un reporte por escrito.',
    ],
  },
  {
    q: '¿También ayudas a ordenar el WhatsApp del negocio?',
    a: [
      'Sí. En muchos negocios los pedidos y las citas llegan por WhatsApp y se quedan en el teléfono de una sola persona. Revisamos quién contesta, en qué horario y qué preguntas se repiten.',
      'Con eso se decide si basta con ordenar las respuestas o si conviene automatizar una parte, como los avisos y los recordatorios.',
    ],
  },
  {
    q: '¿Tengo que comprar un sistema o cambiar el que ya uso?',
    a: [
      'No. Revisamos el seguimiento con las herramientas con las que ya trabaja tu equipo, sea WhatsApp, una libreta o una hoja de cálculo.',
      'Si más adelante conviene cambiar algo, te explico por qué y tú decides.',
    ],
  },
  {
    q: '¿Qué necesito tener a la mano para la visita?',
    a: [
      'Un caso reciente. Puede ser un cliente que tuvo que preguntar dos veces o una cotización que se quedó sin respuesta.',
      'Me lo cuentas sin nombres ni teléfonos.',
    ],
  },
  {
    q: '¿Y si mi negocio es de otro giro?',
    a: ['Si tu equipo recibe solicitudes de clientes y alguien tiene que darles seguimiento, podemos revisarlo. Cuéntame tu caso por WhatsApp.'],
    mas: { antes: 'También puedes ver ', texto: 'los servicios de Cognitia', to: '/servicios', despues: '.' },
  },
  {
    q: '¿Atiendes fuera de Comalcalco?',
    a: [
      'Sí. La visita gratis también aplica en Cárdenas, Cunduacán, Huimanguillo, Paraíso y Villahermosa.',
      'En Playa del Carmen atiendo a distancia y hago visitas presenciales con cita previa. En el resto de México trabajamos por videollamada.',
    ],
  },
]

const RUTA = '/comalcalco'
const URL_PAGINA = absoluteUrl(RUTA)
const META = seoFor(RUTA)
const RETRATO = '/comalcalco/irving-de-los-santos-consultor-264.webp'
const NEGOCIO = { '@id': `${SITE_URL}/#business` }
const AUTOR = { '@id': `${SITE_URL}/#irving` }
const ciudad = name => ({
  '@type': 'City',
  name,
  containedInPlace: { '@type': 'AdministrativeArea', name: 'Tabasco' },
})

/** Texto de una respuesta tal como se lee en la página (el schema debe decir lo mismo). */
const respuesta = p =>
  [...p.a, p.mas ? `${p.mas.antes}${p.mas.texto}${p.mas.despues}` : ''].filter(Boolean).join(' ')

/**
 * Datos estructurados de la página, en un solo grafo:
 * - WebPage: qué es esta página, cuándo se actualizó y quién la firma.
 * - Service: el servicio en esta zona. El proveedor apunta por @id al negocio ya
 *   declarado en index.html, para no crear una segunda entidad "Cognitia".
 * - BreadcrumbList: Inicio > esta página.
 * - FAQPage: las mismas preguntas que se ven abajo. Ya no da resultado enriquecido en
 *   Google; se deja porque ayuda a los asistentes a entender y citar la página.
 * - Person: quién atiende, con sus perfiles (los mismos de contacto.js).
 */
const SCHEMA = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${URL_PAGINA}#pagina`,
      url: URL_PAGINA,
      name: META.title,
      description: META.description,
      inLanguage: 'es-MX',
      dateModified: META.updated,
      primaryImageOfPage: { '@type': 'ImageObject', url: META.image },
      about: { '@id': `${URL_PAGINA}#servicio` },
      breadcrumb: { '@id': `${URL_PAGINA}#ruta` },
      author: AUTOR,
      publisher: NEGOCIO,
    },
    {
      '@type': 'Service',
      '@id': `${URL_PAGINA}#servicio`,
      name: 'Consultoría de negocios en Comalcalco',
      serviceType: 'Revisión del seguimiento a clientes',
      description:
        'Revisión presencial del seguimiento a clientes para negocios de Comalcalco, Tabasco: qué clientes esperan respuesta, quién atiende cada solicitud y a qué hora debe retomarla. La primera visita dura 30 minutos y no tiene costo.',
      url: URL_PAGINA,
      provider: NEGOCIO,
      areaServed: ZONA_VISITA.map(ciudad),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${URL_PAGINA}#ruta`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
        { '@type': 'ListItem', position: 2, name: 'Consultoría en Comalcalco', item: URL_PAGINA },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${URL_PAGINA}#preguntas`,
      mainEntity: PREGUNTAS.map(p => ({
        '@type': 'Question',
        name: p.q,
        acceptedAnswer: { '@type': 'Answer', text: respuesta(p) },
      })),
    },
    {
      '@type': 'Person',
      '@id': AUTOR['@id'],
      name: 'Irving de los Santos Reyes',
      jobTitle: 'Consultor en automatización de procesos',
      worksFor: NEGOCIO,
      image: absoluteUrl(RETRATO),
      sameAs: REDES.filter(r => r.de === 'fundador').map(r => r.url),
    },
  ],
}).replace(/</g, '\\u003c')

const BLANCO = { fill: 'var(--blanco)', stroke: 'var(--blanco)' }
const TINTA = 'url(#cacao-tinta)'

/**
 * Mazorcas de cacao con hojas. Dibujo propio en los colores de la marca: el mismo
 * degradado morado → azul del logotipo y de los botones, con borde blanco.
 */
function Cacao() {
  return (
    <svg className="t-cacao" viewBox="10 11 208 230" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cacao-tinta" x1="0" y1="0" x2="1" y2="1">
          <stop style={{ stopColor: 'var(--verde)' }} />
          <stop offset="1" style={{ stopColor: 'var(--azul)' }} />
        </linearGradient>
        <path id="cacao-vaina" d="M-78 0C-70-24-34-40 8-38C40-36 62-22 74-8Q79-3 86 0Q79 3 74 8C62 22 40 36 8 38C-34 40-70 24-78 0Z" />
        <path id="cacao-hoja" d="M0 0C18-24 60-34 104-4C70 24 24 24 0 0Z" />
      </defs>

      {/* Borde blanco, debajo de todo el dibujo */}
      <g style={BLANCO} strokeWidth="11" strokeLinejoin="round" strokeLinecap="round">
        <use href="#cacao-hoja" transform="translate(42 88) rotate(-8) scale(1.12)" />
        <use href="#cacao-hoja" transform="translate(44 86) rotate(-44) scale(.9)" />
        <path fill="none" strokeWidth="20" d="M22 76C36 80 47 92 45 114" />
        <circle cx="57" cy="103" r="8" />
        <use href="#cacao-vaina" transform="translate(112 152) rotate(26)" />
        <use href="#cacao-vaina" transform="translate(126 192) rotate(12)" />
      </g>

      {/* Hoja de atrás, en contorno */}
      <g transform="translate(44 86) rotate(-44) scale(.9)" stroke={TINTA} strokeLinecap="round" strokeLinejoin="round">
        <use href="#cacao-hoja" style={{ fill: 'var(--salvia)' }} strokeWidth="5.4" />
        <path strokeWidth="3.6" d="M5 0C36-5 70-7 98-4" />
        <path strokeWidth="2.8" d="M22-3Q30-11 41-14M42-5Q50-13 61-15M62-6Q70-11 79-11M24 0Q34 7 45 9M44-1Q54 6 65 7M64-3Q72 2 81 2" />
      </g>

      {/* Hoja de frente, rellena */}
      <g transform="translate(42 88) rotate(-8) scale(1.12)">
        <use href="#cacao-hoja" fill={TINTA} />
        <path style={{ fill: 'var(--blanco)' }} d="M6 0C36-5 70-7 100-4C70-3 36 0 6 3Z" />
        <path style={{ stroke: 'var(--blanco)' }} strokeWidth="2.6" strokeLinecap="round" d="M22-3Q30-12 42-16M42-5Q50-14 62-16M62-6Q70-11 80-11M24 0Q34 8 46 10M44-1Q54 7 66 8M64-3Q73 3 83 3" />
      </g>

      {/* Tallo */}
      <path stroke={TINTA} strokeWidth="9" strokeLinecap="round" d="M22 76C36 80 47 92 45 114" />

      {/* Mazorca cerrada */}
      <g transform="translate(112 152) rotate(26)">
        <use href="#cacao-vaina" fill={TINTA} />
        <path style={{ fill: 'var(--blanco)' }} d="M-66 0C-30-5 30-5 74 0C30 3-30 3-66 0ZM-62-10C-30-24 30-25 68-7C30-19-30-17-62-10ZM-62 10C-30 24 30 25 68 7C30 19-30 17-62 10ZM-44-24C-20-33 24-33 52-21C24-29-20-28-44-24ZM-44 24C-20 33 24 33 52 21C24 29-20 28-44 24Z" />
      </g>

      {/* Mazorca abierta, con sus granos */}
      <g transform="translate(126 192) rotate(12)">
        <use href="#cacao-vaina" style={BLANCO} strokeWidth="9" strokeLinejoin="round" />
        <use href="#cacao-vaina" fill={TINTA} />
        <path style={{ fill: 'var(--salvia)' }} d="M-62 0C-56-17-28-28 6-27C32-26 50-16 62-5Q66-2 70 0Q66 2 62 5C50 16 32 26 6 27C-28 28-56 17-62 0Z" />
        <path fill={TINTA} d="M-54.5 0a7.5 8.5 0 1 0 15 0a7.5 8.5 0 1 0-15 0ZM-35.5-11a9.5 8.3 0 1 0 19 0a9.5 8.3 0 1 0-19 0ZM-12.5-13a9.5 8.5 0 1 0 19 0a9.5 8.5 0 1 0-19 0ZM10.5-12a9.5 8.3 0 1 0 19 0a9.5 8.3 0 1 0-19 0ZM-35.5 11a9.5 8.3 0 1 0 19 0a9.5 8.3 0 1 0-19 0ZM-12.5 13a9.5 8.5 0 1 0 19 0a9.5 8.5 0 1 0-19 0ZM10.5 12a9.5 8.3 0 1 0 19 0a9.5 8.3 0 1 0-19 0ZM34.5 0a8.5 9.5 0 1 0 17 0a8.5 9.5 0 1 0-17 0Z" />
      </g>
    </svg>
  )
}

/** Lista de pendientes de muestra: se puede marcar y desmarcar para probarla. */
function Tablilla() {
  const [hechas, setHechas] = useState(() => TAREAS.map(() => false))
  const faltan = hechas.filter(h => !h).length

  const aviso =
    faltan === TAREAS.length ? 'Marca una tarea para probar la lista.'
    : faltan === 0 ? 'Todo al día. Desmarca para volver a probar.'
    : faltan === 1 ? 'Queda una tarea pendiente.'
    : `Quedan ${faltan} tareas pendientes.`

  const alternar = i => setHechas(h => h.map((v, j) => (j === i ? !v : v)))

  return (
    <div className="t-tablilla" role="group" aria-labelledby="tablilla-titulo tablilla-tipo">
      <div className="t-tablilla-papel">
        <svg className="t-tablilla-clip" viewBox="0 0 160 48" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="tablilla-metal" x1="0" y1="0" x2="0" y2="1">
              <stop style={{ stopColor: 'var(--marfil-2)' }} />
              <stop offset=".46" style={{ stopColor: 'var(--blanco)' }} />
              <stop offset=".77" style={{ stopColor: 'var(--borde)' }} />
              <stop offset=".89" style={{ stopColor: 'var(--marfil)' }} />
              <stop offset="1" style={{ stopColor: 'var(--borde)' }} />
            </linearGradient>
          </defs>
          <path
            fill="url(#tablilla-metal)" fillRule="evenodd"
            style={{ stroke: 'var(--tinta-2)' }} strokeOpacity=".48"
            d="M12 43V23q0-7 7-7h44a17 15 0 0 1 34 0h44q7 0 7 7v20ZM75 13a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z"
          />
          <rect x="22" y="26" width="116" height="6" rx="3" fill="none" style={{ stroke: 'var(--borde)' }} strokeWidth="2" />
        </svg>

        <div className="t-tablilla-cab">
          <p className="t-tablilla-titulo" id="tablilla-titulo">Pendientes de hoy</p>
          <span className="t-tablilla-tipo" id="tablilla-tipo">Ejemplo ficticio</span>
        </div>

        {TAREAS.map((t, i) => (
          <label key={t.titulo} className="t-tarea">
            <input type="checkbox" checked={hechas[i]} onChange={() => alternar(i)} autoComplete="off" />
            <span>
              <strong>{t.titulo}</strong>
              <small>{t.detalle}</small>
            </span>
            <time dateTime={t.hora}>{t.hora}</time>
          </label>
        ))}

        <p className="t-tablilla-pie">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
          <span role="status" className={faltan === 0 ? 't-tablilla-ok' : undefined}>{aviso}</span>
        </p>
      </div>
      <Cacao />
    </div>
  )
}

const preguntas = PREGUNTAS.map(p => ({
  titulo: p.q,
  cuerpo: (
    <>
      {p.a.map(parrafo => <p key={parrafo}>{parrafo}</p>)}
      {p.mas && (
        <p>
          {p.mas.antes}
          <Link to={p.mas.to} className="t-enlace">{p.mas.texto}</Link>
          {p.mas.despues}
        </p>
      )}
    </>
  ),
}))

/** El botón principal de la página: siempre el mismo texto y el mismo mensaje. */
function PedirVisita({ claro = false }) {
  return (
    <a href={VISITA_URL} target="_blank" rel="noreferrer" className={`t-btn${claro ? ' t-btn-claro' : ''}`}>
      Pedir mi visita gratis
    </a>
  )
}

export default function Comalcalco() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SCHEMA }} />

      {/* ---------------- Hero ---------------- */}
      <section className="t-hero">
        <div className="t-wrap t-hero-in">
          <div className="t-hero-txt">
            {/* La etiqueta va DENTRO del h1: así el titular lleva el servicio y la ciudad,
                que es lo que buscan, sin cambiar cómo se ve. */}
            <h1>
              <span className="t-eyebrow">Consultoría de negocios en Comalcalco, Tabasco</span>{' '}
              ¿Tu equipo sabe qué clientes siguen esperando respuesta?
            </h1>

            <div className="t-persona">
              <img
                className="t-retrato"
                src={RETRATO}
                alt="Irving de los Santos, consultor de Cognitia"
                width="264" height="264" loading="eager" decoding="async"
              />
              <p className="t-lead">
                <strong>Soy Irving de los Santos.</strong>
                Te visito 30 minutos en tu negocio, sin costo. Revisamos un caso reciente y te
                digo qué arreglaría primero.
              </p>
            </div>

            <div className="t-actions">
              <PedirVisita />
              <a href="#visita" className="t-btn-ghost">Ver qué incluye</a>
            </div>
            <p className="t-micro">
              También en Cárdenas, Cunduacán, Huimanguillo, Paraíso y Villahermosa.
            </p>
          </div>

          <Tablilla />
        </div>
      </section>

      {/* ---------------- Ejemplos por giro ---------------- */}
      <section className="t-sec" id="ejemplos">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Ejemplos por giro</p>
            <h2>¿Dónde se atora la respuesta?</h2>
            <p className="t-sub">
              Elige el caso que más se parezca a lo que ocurre en tu negocio.
            </p>
          </div>

          <div className="t-grid3">
            {GIROS.map(g => (
              <article key={g.titulo} className="t-card">
                <p className="t-quote">{g.caso}</p>
                <h3>{g.titulo}</h3>
                <p className="t-cardtxt">{g.desc}</p>
                {/* Los tres enlaces se leen igual pero abren mensajes distintos: el nombre
                    accesible dice de cuál giro es cada uno. */}
                <a
                  href={wa(g.motivo)} target="_blank" rel="noreferrer" className="t-entrega"
                  aria-label={`Consultar por WhatsApp: ${g.titulo.toLowerCase()}`}
                >
                  Consultar por WhatsApp →
                </a>
              </article>
            ))}
          </div>

          <div className="t-actions t-actions-centro">
            <a
              href={wa('mi negocio es de otro giro. Quiero contarte qué se nos está atorando.')}
              target="_blank" rel="noreferrer" className="t-btn-ghost"
            >
              Mi negocio es de otro giro
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- La visita gratis ---------------- */}
      <section className="t-sec t-ancla" id="visita">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Visita gratis</p>
            <h2>Te visito 30 minutos en tu negocio, sin costo</h2>
            <p className="t-sub">
              Elegimos algo que pasó hace poco, como un cliente que tuvo que preguntar dos
              veces, y lo seguimos de principio a fin.
            </p>
          </div>

          <div className="t-grid3">
            {VISITA.map(v => (
              <div key={v.titulo} className="t-card">
                <h3>{v.titulo}</h3>
                <p className="t-cardtxt">{v.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="t-sec" id="despues">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Paso a paso</p>
            <h2>Qué pasa después de escribirme</h2>
          </div>

          <ol className="t-grid4 t-pasos">
            {DESPUES.map((p, i) => (
              <li key={p.titulo} className="t-area">
                <p className="t-paso">Paso {i + 1}</p>
                <h3>{p.titulo}</h3>
                <p className="t-aread">{p.desc}</p>
              </li>
            ))}
          </ol>

          <div className="t-actions">
            <PedirVisita />
          </div>
        </div>
      </section>

      {/* ---------------- Un caso de la zona (solo con permiso del dueño) ---------------- */}
      {CASO && (
        <section className="t-sec" id="caso">
          <div className="t-wrap t-conmigo">
            <div className="t-bio">
              <p className="t-eyebrow">Un negocio de {CASO.municipio}</p>
              <h2 style={{ marginBottom: 22 }}>{CASO.negocio}</h2>
              <p><strong>Antes:</strong> {CASO.antes}</p>
              <p><strong>Qué cambió:</strong> {CASO.cambio}</p>
              <p><strong>Ahora:</strong> {CASO.ahora}</p>
            </div>
            <figure className="t-grupo">
              <img src={CASO.foto} alt={CASO.alt} width="1200" height="800" loading="lazy" decoding="async" style={{ aspectRatio: '3 / 2' }} />
            </figure>
          </div>
        </section>
      )}

      {/* ---------------- Si decides continuar ---------------- */}
      <section className="t-metodo t-ancla" id="revision">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow t-eyebrow-verde">Si decides continuar</p>
            <h2>Una lista para empezar la mañana</h2>
            <p className="t-sub">
              La revisión del seguimiento es un servicio aparte. Te dejo un formato para que tu
              equipo vea qué clientes esperan respuesta, quién atiende cada solicitud y a qué
              hora debe retomarla.
            </p>
          </div>

          <ol className="t-grid3 t-pasos">
            {PASOS.map((p, i) => (
              <li key={p.titulo} className="t-area">
                <p className="t-paso">Paso {i + 1}</p>
                <h3>{p.titulo}</h3>
                <p className="t-aread">{p.desc}</p>
              </li>
            ))}
          </ol>

          <p className="t-metodo-pie">
            ¿Quieres revisar toda la operación y no solo el seguimiento a clientes? Para eso
            está el <Link to="/diagnostico" className="t-enlace">Diagnóstico Estratégico</Link>.
          </p>

          <div className="t-actions">
            <a
              href={wa('quiero saber qué incluye la revisión del seguimiento y cuánto cuesta.')}
              target="_blank" rel="noreferrer" className="t-btn-ghost"
            >
              Preguntar por la revisión
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- Quién te visita ---------------- */}
      <section className="t-sec" id="quien">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Quién te visita</p>
            <h2>Trabajas directamente conmigo</h2>
          </div>

          <div className="t-conmigo">
            <div className="t-bio">
              <p>
                Soy <strong>Irving de los Santos Reyes</strong>, consultor de Cognitia, y vivo
                en Comalcalco. Quien te visita la primera vez es la misma persona que revisa el
                caso y prueba la lista con tu equipo.
              </p>
              <p>
                Trabajé nueve años en hoteles de lujo de la Riviera Maya. Ahí la regla era que
                el huésped nunca esperara, nunca repitiera su información y nunca sintiera que
                no lo estaban esperando. Con esa misma regla reviso el seguimiento de tu
                negocio.
              </p>
              <p>
                En el <Link to="/manifiesto" className="t-enlace">manifiesto de Cognitia</Link>{' '}
                cuento cómo trabajo y en qué creo.
              </p>
              <div className="t-infobox">
                <p>Los datos de tus clientes se quedan en tu negocio</p>
                <p>
                  Para revisar un caso no hacen falta nombres, teléfonos ni cuentas. Me
                  cuentas qué pasó y con eso trabajamos.
                </p>
              </div>
            </div>

            <figure className="t-grupo">
              <img
                src="/comalcalco/irving-de-los-santos-presentacion-1200.webp"
                srcSet="/comalcalco/irving-de-los-santos-presentacion-750.webp 750w, /comalcalco/irving-de-los-santos-presentacion-1200.webp 1200w"
                sizes="(max-width: 980px) 100vw, 55vw"
                alt="Irving de los Santos durante una presentación sobre seguridad de datos."
                width="1200" height="800" loading="lazy" decoding="async"
                style={{ aspectRatio: '3 / 2' }}
              />
            </figure>
          </div>
        </div>
      </section>

      {/* ---------------- Visitas en la Chontalpa ---------------- */}
      <section className="t-sec" id="zona">
        <div className="t-wrap t-conmigo">
          <div>
            <p className="t-eyebrow">Visitas en la Chontalpa</p>
            <h2 style={{ marginBottom: 22 }}>También voy a tu municipio</h2>
            <div className="t-bio">
              <p>
                La visita dura lo mismo y tampoco tiene costo. Lo que cambia es el camino.
              </p>
              <p>
                En Comalcalco, Cunduacán y Paraíso basta con que me digas qué día te acomoda. Para
                Cárdenas, Huimanguillo y Villahermosa dame dos opciones: el camino es más largo y
                así es más fácil coincidir.
              </p>
              <PedirVisita />
            </div>
          </div>

          <div className="t-result-panel">
            <h3 className="t-h3">Tiempo de camino desde Comalcalco</h3>
            {CAMINO.map(([lugar, tiempo]) => (
              <div key={lugar} className="t-result-row">
                <span className="t-result-label">{lugar}</span>
                <span className="t-result-val">{tiempo}</span>
              </div>
            ))}
            <p className="t-micro" style={{ marginTop: 14 }}>
              En coche y sin tráfico, según Google Maps.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- Preguntas frecuentes ---------------- */}
      <section className="t-sec" id="preguntas">
        <div className="t-wrap t-conmigo">
          <div>
            <p className="t-eyebrow">Preguntas frecuentes</p>
            <h2>Antes de escribirme</h2>
            <p className="t-sub">Si tu duda no aparece aquí, pregúntame por WhatsApp.</p>
            <div className="t-actions">
              <a
                href={wa('tengo una duda antes de platicar sobre mi negocio.')}
                target="_blank" rel="noreferrer" className="t-btn-ghost"
              >
                Preguntar por WhatsApp
              </a>
            </div>
          </div>

          <Acordeon items={preguntas} id="pregunta" />
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="t-cta" id="contacto">
        <div className="t-wrap t-cta-in">
          <h2 style={{ maxWidth: 560 }}>¿Qué cliente tuvo que preguntar dos veces?</h2>
          <p>
            Cuéntamelo en la visita, sin compartir datos del cliente. Son 30 minutos en tu
            negocio, sin costo.
          </p>
          <div className="t-actions">
            <PedirVisita claro />
          </div>
          <p style={{ fontSize: 13, color: 'var(--blanco)', marginTop: 18 }}>
            Comalcalco, Cárdenas, Cunduacán, Huimanguillo, Paraíso y Villahermosa.
          </p>
        </div>
      </section>
    </>
  )
}
