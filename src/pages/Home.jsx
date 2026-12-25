import { Link } from 'react-router-dom'
import { whatsappCon, LLAMADA_URL, UBICACION } from '../data/contacto'

const POR_WHATSAPP = whatsappCon('Hola, Irving. Vengo de tu sitio y quiero platicar sobre mi negocio.')

/**
 * Home — dirección visual "Taller".
 *
 * Marfil cálido de base, verde profundo como único acento, fotografía real de
 * talleres y tipografía humanista de ancho normal. Los estilos viven en
 * `src/styles/taller.css`, acotados a `.taller`. Todo el sitio usa esta
 * dirección visual (TallerNav/TallerFoot en App.jsx).
 *
 * El método IFC se describe según la definición oficial interna
 * (`00_Archivo/02_IFC_Definicion_Oficial.md`): tres áreas de fricción —
 * atención, seguimiento y conversión — no los cuatro pasos de la maqueta.
 *
 * El título de la página (seo.js) sigue siendo el de Playa del Carmen porque ahí aparece en
 * los primeros lugares de Google. Quien está en Tabasco pasa a /comalcalco o a /villahermosa,
 * que son las páginas hechas para pedir la visita.
 */

const SERVICIOS = [
  {
    problema: '«Sé que algo no está funcionando, pero no sé por dónde empezar.»',
    titulo: 'Consultoría y diagnóstico',
    desc: 'Analizo cómo opera tu negocio hoy, identifico qué está frenando los resultados y te entrego prioridades y un plan de acción antes de que inviertas en nada.',
    entrega: 'Un tablero con tus prioridades y un plan a 30, 60 y 90 días',
  },
  {
    problema: '«Ya sé qué me falla, pero no tengo cómo resolverlo.»',
    titulo: 'Implementación y automatización',
    desc: 'Construyo solo lo que te hace falta: automatización de tareas repetitivas, seguimiento de prospectos, orden en la información.',
    entrega: 'Sistemas funcionando en tu operación real',
  },
  {
    problema: '«Mi equipo no usa estas herramientas y yo tampoco sé enseñarles.»',
    titulo: 'Capacitación del equipo',
    desc: 'Talleres para que tú y tu equipo aprendan a usar Claude, ChatGPT y Gemini en las tareas concretas de su trabajo, con criterio para saber cuándo conviene usarlas y cuándo no.',
    entrega: 'Equipo usando las herramientas en el día a día',
  },
  {
    problema: '«Buscan en Google lo que vendo y sale otro negocio.»',
    titulo: 'Google Maps y página web',
    desc: 'Dejo completa tu ficha de Google, te ayudo a pedir reseñas a tus clientes y, si hace falta, hago una página que los lleve a escribirte por WhatsApp.',
    entrega: 'Tu ficha completa, una forma de pedir reseñas y, si hace falta, tu página',
  },
]

const AREAS_IFC = [
  {
    nombre: 'Atención',
    pregunta: '¿El cliente recibe una respuesta rápida, útil y clara?',
    detalle: 'Cuánto espera, cuántas veces tiene que insistir, si obtiene una respuesta completa la primera vez.',
  },
  {
    nombre: 'Seguimiento',
    pregunta: '¿El negocio mantiene continuidad después del primer contacto?',
    detalle: 'Si alguien retoma la conversación, si se recuerda el contexto del cliente o si tiene que repetir todo otra vez.',
  },
  {
    nombre: 'Conversión',
    pregunta: '¿El proceso guía al cliente hacia una decisión?',
    detalle: 'Si sabe cuál es el siguiente paso o se queda esperando sin entender qué sigue.',
  },
]

export default function Home() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="t-hero" id="inicio">
        <div className="t-wrap t-hero-in">
          <div className="t-hero-txt">
            {/* La etiqueta va dentro del h1: así el titular lleva el servicio y las ciudades,
                que es lo que buscan, sin cambiar cómo se ve. */}
            <h1>
              <span className="t-eyebrow">Consultoría en automatización de procesos en Tabasco y <span style={{ whiteSpace: 'nowrap' }}>Playa del Carmen</span></span>{' '}
              Que no se te vaya un cliente por contestar tarde
            </h1>
            <p className="t-lead">
              Reviso contigo cómo llega cada cliente, quién le contesta y dónde se queda
              esperando. Después decidimos qué arreglar primero y si hace falta tecnología.
            </p>
            <div className="t-actions">
              <a href={POR_WHATSAPP} target="_blank" rel="noreferrer" className="t-btn">
                Escríbeme por WhatsApp
              </a>
              <Link to="/comalcalco" className="t-btn-ghost">Visita gratis en Tabasco</Link>
            </div>
            <p className="t-micro">
              Trabajas directamente conmigo, Irving de los Santos. En WhatsApp te contesta primero
              un asistente automático; si quieres hablar conmigo, pídeselo.
            </p>
          </div>

          <figure className="t-hero-fig">
            <picture>
              <source
                type="image/webp"
                srcSet="/taller-hero-700.webp 700w, /taller-hero-1000.webp 1000w, /taller-hero-1600.webp 1600w"
                sizes="(max-width: 900px) 100vw, 52vw"
              />
              <img
                src="/taller-hero-1600.jpg"
                srcSet="/taller-hero-700.jpg 700w, /taller-hero-1000.jpg 1000w, /taller-hero-1600.jpg 1600w"
                sizes="(max-width: 900px) 100vw, 52vw"
                alt="Irving de los Santos impartiendo un taller sobre herramientas digitales aplicadas a negocios, con un análisis de mercado proyectado en pantalla."
                width="1600" height="900" loading="eager" decoding="async"
              />
            </picture>
            <figcaption>Taller para dueños de negocio · Playa del Carmen</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------------- Primer paso según la ciudad ---------------- */}
      <section className="t-sec t-sec-sm" id="donde">
        <div className="t-wrap">
          <div className="t-head">
            <h2>¿Dónde está tu negocio?</h2>
            <p className="t-sub">
              El primer paso no tiene costo. Según la ciudad, voy a tu negocio o hablamos por
              videollamada.
            </p>
          </div>

          <div className="t-grid2">
            <Link to="/comalcalco" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <h3 className="t-quicktitle">Comalcalco y la Chontalpa</h3>
                <p className="t-quicksub">Te visito 30 minutos en tu negocio y te digo qué arreglaría primero.</p>
                <p className="t-quicklink">Ver la visita gratis →</p>
              </div>
            </Link>

            <Link to="/villahermosa" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <h3 className="t-quicktitle">Villahermosa</h3>
                <p className="t-quicksub">También voy, sin costo. Vemos si tu equipo necesita un programa de seguimiento (CRM) o basta con ordenarse.</p>
                <p className="t-quicklink">Ver la visita en Villahermosa →</p>
              </div>
            </Link>

            <a href={LLAMADA_URL} target="_blank" rel="noreferrer" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <h3 className="t-quicktitle">Playa del Carmen</h3>
                <p className="t-quicksub">Primero hablamos 30 minutos por videollamada, sin costo. Si hace falta que vaya, te digo antes si se cobra.</p>
                <p className="t-quicklink">Pedir mi videollamada →</p>
              </div>
            </a>

            <a href={LLAMADA_URL} target="_blank" rel="noreferrer" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <h3 className="t-quicktitle">Otra ciudad del país</h3>
                <p className="t-quicksub">Hablamos 30 minutos por videollamada, sin costo. El horario lo eliges por WhatsApp.</p>
                <p className="t-quicklink">Pedir mi videollamada →</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- Servicios ---------------- */}
      <section className="t-sec" id="servicios">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">En qué te acompaño</p>
            <h2>Cuatro formas de trabajar, según lo que hoy te falte</h2>
            <p className="t-sub">
              No todos los negocios necesitan lo mismo. Busca la frase que más se parezca a la tuya.
            </p>
          </div>

          <div className="t-grid2">
            {SERVICIOS.map(sv => (
              <article key={sv.titulo} className="t-card">
                <p className="t-quote">{sv.problema}</p>
                <h3>{sv.titulo}</h3>
                <p className="t-cardtxt">{sv.desc}</p>
                <p className="t-entrega"><span>Terminas con</span>{sv.entrega}</p>
              </article>
            ))}
          </div>

          <p className="t-metodo-pie">
            Mira qué incluye cada una en <Link to="/servicios" className="t-enlace">servicios</Link>.
            Si lo que te falta es que te encuentren, ve directo a{' '}
            <Link to="/google-maps-y-pagina-web" className="t-enlace">Google Maps y página web</Link>.
          </p>
        </div>
      </section>

      {/* ---------------- Método IFC ---------------- */}
      <section className="t-metodo" id="metodo">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow t-eyebrow-verde">El método</p>
            <h2>Índice de Fricción Cognitiva</h2>
            <p className="t-sub">
              Es la metodología que desarrollé para encontrar dónde un negocio pierde clientes
              por fricción. No mide qué tan avanzado eres en tecnología: mide cuánto esfuerzo
              de más tiene que hacer tu cliente para poder avanzar contigo.
            </p>
          </div>

          <blockquote className="t-pregunta">
            ¿Dónde está haciendo esfuerzo de más el cliente para poder comprar, recibir
            atención o avanzar?
          </blockquote>

          <div className="t-grid3 t-grid-areas">
            {AREAS_IFC.map(a => (
              <div key={a.nombre} className="t-area">
                <h3>{a.nombre}</h3>
                <p className="t-areaq">{a.pregunta}</p>
                <p className="t-aread">{a.detalle}</p>
              </div>
            ))}
          </div>

          <p className="t-metodo-pie">
            Cuando se trata de cambiar cómo trabaja tu negocio, este método se
            aplica <strong>antes</strong> de implementar nada. Primero se diagnostica la fricción; después se decide qué conviene resolver con mejor proceso, qué con
            automatización y qué con software. A veces la respuesta es que no
            hace falta tecnología todavía.
          </p>
        </div>
      </section>

      {/* ---------------- Trabajas directamente conmigo ---------------- */}
      <section className="t-sec" id="conmigo">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Quién está detrás</p>
            <h2>Trabajas directamente conmigo</h2>
          </div>

          <div className="t-conmigo">
            <div className="t-bio">
              <p>
                Soy <strong>Irving de los Santos Reyes</strong>, consultor en automatización
                de procesos. Cognitia no es una agencia con capas de por medio:
                la persona que diagnostica tu operación es la misma que te acompaña después.
              </p>
              <p>
                Vengo de nueve años en hospitalidad de ultralujo en la Riviera Maya —en resorts
                cinco estrellas de cadenas internacionales— donde el estándar era uno solo:
                que el cliente nunca espere, nunca repita su información y nunca sienta que no
                lo estaban esperando. De ahí salió el Índice de Fricción Cognitiva.
              </p>
              <p>
                Trabajo desde {UBICACION}. Visito negocios en la Chontalpa y Villahermosa. En
                Playa del Carmen y en el resto del país empezamos por videollamada.
              </p>
              <a href={POR_WHATSAPP} target="_blank" rel="noreferrer" className="t-btn">Escríbeme por WhatsApp</a>
            </div>

            <figure className="t-grupo">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/taller-grupo-760.webp 760w, /taller-grupo-1100.webp 1100w, /taller-grupo-1600.webp 1600w"
                  sizes="(max-width: 900px) 100vw, 55vw"
                />
                <img
                  src="/taller-grupo-1600.jpg"
                  srcSet="/taller-grupo-760.jpg 760w, /taller-grupo-1100.jpg 1100w, /taller-grupo-1600.jpg 1600w"
                  sizes="(max-width: 900px) 100vw, 55vw"
                  alt="Grupo de participantes al terminar un taller para dueños de negocio impartido por Cognitia."
                  width="1564" height="1006" loading="lazy" decoding="async"
                />
              </picture>
              <figcaption>
                Cierre de uno de los talleres para dueños de negocio. Las personas de la foto
                asistieron a la sesión.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="t-cta" id="contacto">
        <div className="t-wrap t-cta-in">
          <h2>Cuéntame qué quieres mejorar en tu negocio</h2>
          <p>
            Una conversación para entender tu caso y decirte si puedo ayudarte. Si no es así,
            también te lo digo.
          </p>
          <div className="t-actions">
            <a href={POR_WHATSAPP} target="_blank" rel="noreferrer" className="t-btn t-btn-claro">
              Escríbeme por WhatsApp
            </a>
            <Link to="/contacto" className="t-btn-ghost t-ghost-claro">Prefiero el formulario</Link>
          </div>
        </div>
      </section>

    </>
  )
}

