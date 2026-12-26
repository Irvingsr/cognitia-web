import { Link } from 'react-router-dom'
import Comparar, { Datos } from '../components/Comparar'
import PedirVisita from '../components/PedirVisita'
import Preguntas from '../components/Preguntas'
import Presentacion from '../components/Presentacion'
import { whatsappCon, LLAMADA_URL, VISITA_GOOGLE_URL, ZONA_TEXTO, ZONA_VISITA } from '../data/contacto'
import { schemaPagina } from '../lib/schemaPagina'

/**
 * Google Maps y página web — página de servicio para Tabasco.
 *
 * Responde a quien busca cómo aparecer en Google Maps, cómo pedir reseñas o quién le hace una
 * página web. Va sin precios (los del catálogo valen para Quintana Roo) y sin prometer lugares:
 * nadie puede garantizarlos. Lo que se afirma sobre Google enlaza a su ayuda oficial.
 *
 * Las reseñas se piden a TODOS los clientes: pedirlas solo a los contentos va contra las
 * políticas de Google.
 */

/** Enlaces secundarios: abren WhatsApp con un mensaje que ya dice de qué venía leyendo. */
const wa = motivo =>
  whatsappCon(`Hola, Irving. Vi tu página de Google Maps y página web y ${motivo}`)

/** Fachada de muestra. Dibujo propio en los colores de la marca. */
const Fachada = () => (
  <svg viewBox="0 0 360 112" width="100%" height="112" preserveAspectRatio="xMidYMax meet" style={{ overflow: 'visible' }} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="fachada-tinta" x1="0" y1="0" x2="1" y2="1">
        <stop style={{ stopColor: 'var(--verde)' }} />
        <stop offset="1" style={{ stopColor: 'var(--azul)' }} />
      </linearGradient>
    </defs>
    {/* la calle sigue más allá del dibujo: así llena la tarjeta en cualquier ancho */}
    <path style={{ fill: 'var(--salvia-borde)' }} d="M-300 102h960v10h-960ZM18 52h44v50H18ZM298 60h48v42h-48Z" />
    <path style={{ fill: 'var(--blanco)' }} d="M84 14h192v88H84Z" />
    <rect x="98" y="22" width="164" height="22" rx="5" fill="url(#fachada-tinta)" />
    <text x="180" y="37.5" textAnchor="middle" fontSize="12.5" fontWeight="700" letterSpacing="2.4" style={{ fill: 'var(--blanco)' }}>TU NEGOCIO</text>
    {/* toldo */}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
      <path
        key={i}
        style={i % 2 ? { fill: 'var(--blanco)', stroke: 'var(--salvia-borde)' } : { fill: 'url(#fachada-tinta)' }}
        d={`M${79 + i * 18.5} 52h17.5v13a8.75 7 0 0 1-17.5 0Z`}
      />
    ))}
    <path style={{ fill: 'var(--salvia)', stroke: 'var(--salvia-borde)' }} strokeWidth="1.5" d="M100 80h84v18h-84Z" />
    <path fill="url(#fachada-tinta)" d="M208 78h36v24h-36Z" />
    <circle cx="237" cy="91" r="2" style={{ fill: 'var(--blanco)' }} />
    {/* punto en el mapa */}
    <path fill="url(#fachada-tinta)" d="M322 12a16 16 0 0 1 16 16c0 11-16 25-16 25s-16-14-16-25a16 16 0 0 1 16-16Z" />
    <circle cx="322" cy="28" r="6" style={{ fill: 'var(--blanco)' }} />
  </svg>
)

const SinFotos = () => (
  <>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.4" />
    </svg>
    Sin fotos
  </>
)

const VERSIONES = [
  {
    boton: 'A medias',
    aviso: 'No sabe si abres hoy ni a dónde llamar. Prueba con otro.',
    cuerpo: (
      <>
        <div className="t-ficha-foto t-ficha-vacia"><SinFotos /></div>
        <p className="t-ficha-nombre">Tu negocio</p>
        <p className="t-ficha-giro">Tienda · Sin reseñas</p>
        <Datos
          filas={[
            ['Horario', 'Sin horario', true],
            ['Dirección', 'El punto cae en otra calle', true],
            ['Contacto', 'Un teléfono que ya no usas', true],
            ['Página', 'Ninguna', true],
          ]}
        />
      </>
    ),
  },
  {
    boton: 'Completa',
    aviso: 'Sabe que abres, dónde estás y cómo preguntarte.',
    cuerpo: (
      <>
        <div className="t-ficha-foto t-ficha-llena"><Fachada /></div>
        <p className="t-ficha-nombre">Tu negocio</p>
        <p className="t-ficha-giro">Refaccionaria · Reseñas recientes</p>
        <Datos
          filas={[
            ['Horario', 'Abre hasta las 18:00'],
            ['Dirección', 'Justo en tu entrada'],
            ['Contacto', 'Llamada o WhatsApp'],
            ['Página', 'Con lo que vendes'],
          ]}
        />
      </>
    ),
  },
]

const DUDAS = [
  {
    duda: '¿Está abierto?',
    desc: 'Tu horario real, también en días festivos. Nadie quiere hacer el viaje y encontrar cerrado.',
  },
  {
    duda: '¿Dónde queda?',
    desc: 'El punto exacto en el mapa y una foto de la entrada. Hace más falta si tu calle no tiene número.',
  },
  {
    duda: '¿Qué tal atienden?',
    desc: 'Reseñas recientes de clientes reales y lo que tú les contestas.',
  },
  {
    duda: '¿Cómo pregunto?',
    desc: 'Un teléfono que sí contestas, tu WhatsApp o una página con lo que vendes.',
  },
]

const SERVICIOS = [
  {
    problema: '«Buscan lo que vendo y sale otro negocio.»',
    titulo: 'Revisión completa de tu ficha',
    desc: 'Comparo tu ficha, tus fotos y tus reseñas con las de los negocios que salen antes que tú.',
    entrega: 'Una lista por escrito de qué corregir y en qué orden',
    motivo: 'quiero saber por qué salen otros negocios antes que el mío.',
  },
  {
    problema: '«Salgo en el mapa, pero con el teléfono viejo.»',
    titulo: 'Ficha de Google completa',
    desc: 'Creo tu ficha o te ayudo a recuperar la que ya existe, y la dejo con su categoría, horario, fotos y lo que vendes. También agrego tu WhatsApp, si Google ofrece esa opción en tu perfil.',
    entrega: 'Una ficha a tu nombre, que tú controlas',
    motivo: 'quiero crear o corregir mi ficha de Google.',
  },
  {
    problema: '«Mis clientes se van contentos, pero nadie deja reseña.»',
    titulo: 'Reseñas de tus clientes',
    desc: 'Preparo el mensaje y las tarjetas con código QR para pedirles su opinión a todos, y te enseño a contestarlas, también las malas.',
    entrega: 'Una forma fija de pedir reseñas',
    motivo: 'quiero empezar a pedir reseñas a mis clientes.',
  },
  {
    problema: '«Todo está en Facebook y me preguntan lo mismo cada día.»',
    titulo: 'Página web para tu negocio',
    desc: 'Una página que explica rápido qué vendes, se ve bien en el celular y lleva al cliente a escribirte por WhatsApp.',
    entrega: 'Una página que puedes mandar y enlazar desde tu ficha',
    motivo: 'quiero una página web para mi negocio.',
  },
]

const PRIMERO = [
  {
    titulo: 'Empieza por la ficha',
    cuando: 'Si el cliente ya sabe qué necesita y busca quién lo tiene cerca.',
    desc: 'Una refacción, una consulta, un técnico que vaya a su casa. La ficha no se paga y es lo que sale en el mapa.',
  },
  {
    titulo: 'Agrega la página web',
    cuando: 'Si tienes que explicar lo que vendes o tu cliente compara antes de decidir.',
    desc: 'La ficha te pone en el mapa. La página contesta lo que no cabe ahí: opciones, formas de trabajo, trabajos hechos.',
  },
  {
    titulo: 'Todavía no hagas ninguna',
    cuando: 'Si los mensajes que ya recibes se quedan sin contestar.',
    desc: 'Eso se arregla antes. Si no, solo llegan más personas a esperar.',
  },
]

const TU_PARTE = [
  'Datos completos y al día: horario, teléfono, punto en el mapa',
  'Fotos reales de tu negocio, tu gente y lo que vendes',
  'Pedir reseñas a todos tus clientes, sin regalos a cambio',
  'Contestar cada reseña, buena o mala',
  'El mismo nombre, teléfono y horario en Google, Facebook y tu página',
]

const PREGUNTAS = [
  {
    q: '¿Cuánto cuesta?',
    a: [
      'La ficha de Google no se paga: crearla y tenerla es gratis. Lo que se cobra es mi trabajo y, si haces página, su dirección en internet (como tunegocio.com) y el servicio que la mantiene en línea. Esos dos se pagan cada año.',
      'Te mando el precio por escrito antes de empezar. La visita de 30 minutos no tiene costo.',
    ],
  },
  {
    q: '¿Necesito página web si ya tengo Facebook?',
    a: [
      'Depende de quién te busca. Facebook funciona con la gente que ya te sigue. La página sirve para quien te busca en Google, no te conoce y quiere saber qué vendes sin revisar meses de publicaciones.',
      'Si tus clientes llegan por recomendación o por el mapa, empieza por la ficha.',
    ],
  },
  {
    q: '¿Qué lleva la página web?',
    a: ['Qué vendes, para quién y cómo pedirlo, en una página que se lee bien en el celular y lleva a tu WhatsApp. La enlazo desde tu ficha, para que quien te encuentre en el mapa tenga dónde ver más.'],
  },
  {
    q: '¿Puedo salir en Google Maps si no tengo local?',
    a: ['Sí, si vas con tus clientes, como un técnico o un servicio a domicilio. En ese caso la ficha no muestra tu dirección: dice qué municipios atiendes. Un negocio que solo vende por internet no puede tener ficha.'],
    mas: { antes: 'El paso a paso está en ', texto: 'cómo poner tu negocio en Google Maps', to: '/blog/poner-negocio-en-google-maps', despues: '.' },
  },
  {
    q: '¿A nombre de quién quedan la ficha y la página?',
    a: [
      'La ficha, a tu nombre: se crea con tu cuenta de Google y yo entro solo como administrador. Si dejamos de trabajar juntos, se queda contigo.',
      'Antes de empezar te digo por escrito a nombre de quién queda la dirección de tu página (como tunegocio.com).',
    ],
  },
  {
    q: '¿En cuánto tiempo voy a aparecer?',
    a: [
      'Primero Google tiene que verificar que el negocio es tuyo. Después, un negocio nuevo puede tardar hasta un mes en salir en las búsquedas.',
      'En qué lugar sales depende de quién busca, desde dónde y qué otros negocios hay cerca. Eso nadie te lo puede asegurar.',
    ],
    mas: { antes: 'El plazo de un mes viene en ', texto: 'la ayuda de Google', to: 'https://support.google.com/business/answer/145585?hl=es-419', despues: '.' },
  },
  {
    q: '¿Puedes quitar una reseña mala?',
    a: ['Google solo quita las que rompen sus reglas, como las falsas o las ofensivas, y se le puede pedir que las revise. Las demás se contestan. Una respuesta tranquila la leen todos los que llegan después.'],
  },
  {
    q: '¿Qué pasa cuando pido la visita?',
    a: ['Te contesta primero el asistente automático de Cognitia y pregunta lo que falte. El día y la hora los confirmo yo, en el mismo chat.'],
  },
  {
    q: '¿Y si mi negocio está en otro municipio?',
    a: [`La visita gratis es en ${ZONA_TEXTO}. En el resto de México lo vemos por videollamada, también sin costo.`],
    mas: { antes: 'Puedes ', texto: 'pedir tu videollamada por WhatsApp', to: LLAMADA_URL, despues: '.' },
  },
  {
    q: '¿Qué necesitas de mí?',
    a: ['Tu horario, tu teléfono, lo que vendes y fotos reales. Si no tienes fotos, en la visita te digo cuáles tomar con tu celular.'],
  },
]

const SCHEMA = schemaPagina({
  ruta: '/google-maps-y-pagina-web',
  migaja: 'Google Maps y página web',
  servicio: {
    nombre: 'Google Maps y página web para negocios en Tabasco',
    tipo: ['Configuración de la ficha de Google', 'Campaña de reseñas en Google', 'Página web para negocios'],
    descripcion:
      'Para negocios de Comalcalco, Villahermosa y la Chontalpa, en Tabasco: revisión de cómo aparece el negocio en Google, ficha de Google completa y a nombre del dueño, una forma de pedir reseñas a todos los clientes y una página web que lleva a WhatsApp. La primera visita dura 30 minutos y no tiene costo.',
    ciudades: ZONA_VISITA,
  },
  preguntas: PREGUNTAS,
})

export default function GoogleMaps() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SCHEMA }} />

      {/* ---------------- Hero ---------------- */}
      <section className="t-hero">
        <div className="t-wrap t-hero-in">
          <div className="t-hero-txt">
            {/* La etiqueta va DENTRO del h1: así el titular lleva el servicio y el estado. */}
            <h1>
              <span className="t-eyebrow">Google Maps y página web para negocios en Tabasco</span>{' '}
              ¿Qué encuentra un cliente cuando busca tu negocio en Google?
            </h1>

            <Presentacion>
              Si tu cliente no ve tu horario ni cómo escribirte, se va con otro. Te visito 30
              minutos, sin costo, y te digo qué corregir primero.
            </Presentacion>

            <div className="t-actions">
              <PedirVisita url={VISITA_GOOGLE_URL} />
              <a href="#por-tu-cuenta" className="t-btn-ghost">Prefiero hacerlo yo</a>
            </div>
            <p className="t-micro">
              Voy a {ZONA_TEXTO}. Si estás en otro lugar,{' '}
              <a href={LLAMADA_URL} target="_blank" rel="noreferrer" className="t-enlace">lo vemos por videollamada</a>.
            </p>
          </div>

          <Comparar titulo="Así te ve un cliente" versiones={VERSIONES} />
        </div>
      </section>

      {/* ---------------- Lo que busca saber el cliente ---------------- */}
      <section className="t-sec" id="cliente">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Desde el celular de tu cliente</p>
            <h2>Lo que quiere saber antes de escribirte</h2>
            <p className="t-sub">
              Tu ficha es el recuadro que sale en Google con tu horario, tu teléfono y tus fotos.
              Si resuelve estas cuatro dudas, es más fácil que te escriban.
            </p>
          </div>

          <div className="t-grid4">
            {DUDAS.map(d => (
              <div key={d.duda} className="t-area">
                <h3>{d.duda}</h3>
                <p className="t-aread">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Servicios ---------------- */}
      <section className="t-sec t-ancla" id="servicios">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">En qué te ayudo</p>
            <h2>Ficha de Google, reseñas y página web</h2>
            <p className="t-sub">Busca la frase que más se parezca a tu caso. Puedes pedir una sola cosa: en la visita vemos cuál te sirve primero.</p>
          </div>

          <div className="t-grid2">
            {SERVICIOS.map(s => (
              <article key={s.titulo} className="t-card">
                <p className="t-quote">{s.problema}</p>
                <h3>{s.titulo}</h3>
                <p className="t-cardtxt">{s.desc}</p>
                <p className="t-entrega"><span>Terminas con</span>{s.entrega}</p>
                <a
                  href={wa(s.motivo)} target="_blank" rel="noreferrer" className="t-entrega"
                  aria-label={`Consultar por WhatsApp: ${s.titulo.toLowerCase()}`}
                >
                  Consultar por WhatsApp →
                </a>
              </article>
            ))}
          </div>

          {/* El enlace al aviso para clientes no se quita: Google lo exige, en un lugar visible, a
              quien maneja fichas de otros negocios (support.google.com/business/answer/7353941). */}
          <p className="t-metodo-pie">
            En la visita gratis vemos tu ficha juntos y te digo qué corregir primero. La lista por
            escrito, la ficha, las reseñas y la página se cotizan aparte, y conoces el precio antes
            de empezar. Antes de contratar a alguien para tu ficha, también a mí, lee{' '}
            <a
              href="https://support.google.com/business/answer/7163406?hl=es-419"
              target="_blank" rel="noreferrer" className="t-enlace"
            >
              lo que Google recomienda revisar
            </a>.
          </p>
        </div>
      </section>

      {/* ---------------- Por dónde empezar ---------------- */}
      <section className="t-metodo" id="primero">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow t-eyebrow-verde">Por dónde empezar</p>
            <h2>¿Primero la ficha o la página web?</h2>
            <p className="t-sub">Casi siempre, la ficha. Depende de cómo te busca tu cliente.</p>
          </div>

          <div className="t-grid3">
            {PRIMERO.map(p => (
              <div key={p.titulo} className="t-area">
                <h3>{p.titulo}</h3>
                <p className="t-areaq">{p.cuando}</p>
                <p className="t-aread">{p.desc}</p>
              </div>
            ))}
          </div>

          <p className="t-metodo-pie">
            Si tu caso es el tercero, mira cómo reviso el seguimiento a clientes{' '}
            <Link to="/comalcalco" className="t-enlace">en Comalcalco y la Chontalpa</Link> o{' '}
            <Link to="/villahermosa" className="t-enlace">en Villahermosa</Link>.
          </p>
        </div>
      </section>

      {/* ---------------- Lo que nadie puede prometer ---------------- */}
      <section className="t-sec" id="promesas">
        <div className="t-wrap t-conmigo">
          <div className="t-bio">
            <p className="t-eyebrow">Sin promesas</p>
            <h2 style={{ marginBottom: 22 }}>Nadie te puede vender el primer lugar en el mapa</h2>
            <p>
              Google ordena los negocios por tres cosas: qué tanto coincide tu ficha con lo que
              buscan, qué tan cerca estás y qué tan conocido es tu negocio. No acepta pagos por
              mejorar ese lugar (los anuncios son aparte y salen marcados), y{' '}
              <a href="https://support.google.com/business/answer/7091?hl=es-419" target="_blank" rel="noreferrer" className="t-enlace">así lo explica en su ayuda</a>.
            </p>
            <p>
              Tampoco llama para cobrarte. Si alguien dice que habla de Google y te pide dinero por
              aparecer,{' '}
              <a href="https://support.google.com/business/answer/6212928?hl=es-419" target="_blank" rel="noreferrer" className="t-enlace">cuelga</a>.
            </p>
          </div>

          <div className="t-result-panel">
            <h3 className="t-h3">Lo que sí está en tus manos</h3>
            <ul className="t-checklist">
              {TU_PARTE.map(p => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------------- Por tu cuenta ---------------- */}
      <section className="t-sec t-ancla" id="por-tu-cuenta">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Gratis</p>
            <h2>¿Prefieres hacerlo por tu cuenta?</h2>
            <p className="t-sub">
              La ficha la puedes hacer tú desde el celular. Aquí tienes con qué, sin dejar tus datos.
            </p>
          </div>

          <div className="t-grid2">
            <Link to="/blog/poner-negocio-en-google-maps" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <h3 className="t-quicktitle">Cómo poner tu negocio en Google Maps</h3>
                <p className="t-quicksub">Crear o recuperar la ficha, verificarla y completarla, paso a paso.</p>
                <p className="t-quicklink">Leer la guía →</p>
              </div>
            </Link>

            <a href="/recursos/checklist-google-maps.pdf" target="_blank" rel="noreferrer" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <h3 className="t-quicktitle">Lista para revisar tu ficha</h3>
                <p className="t-quicksub">Una hoja con 16 puntos para marcar lo que ya tienes y lo que falta.</p>
                <p className="t-quicklink">Abrir la lista (PDF) →</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <Preguntas
        preguntas={PREGUNTAS}
        titulo="Antes de escribirme"
        duda={wa('tengo una duda.')}
      />

      {/* ---------------- CTA ---------------- */}
      <section className="t-cta" id="contacto">
        <div className="t-wrap t-cta-in">
          <h2 style={{ maxWidth: 620 }}>Búscate en Google como si no te conocieras</h2>
          <p>
            Escribe lo que vendes y tu municipio, sin el nombre de tu negocio. Si no apareces, o lo
            que sale está mal, te visito y lo vemos.
          </p>
          <div className="t-actions">
            <PedirVisita claro url={VISITA_GOOGLE_URL} />
          </div>
        </div>
      </section>
    </>
  )
}
