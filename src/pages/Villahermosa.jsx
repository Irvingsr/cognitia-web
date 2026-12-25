import { Link } from 'react-router-dom'
import Comparar, { Datos } from '../components/Comparar'
import PedirVisita from '../components/PedirVisita'
import Preguntas from '../components/Preguntas'
import Presentacion from '../components/Presentacion'
import { whatsappCon, VISITA_VILLAHERMOSA_URL } from '../data/contacto'
import { schemaPagina } from '../lib/schemaPagina'

/**
 * Villahermosa — página de zona.
 *
 * Su tema es distinto al de /comalcalco a propósito: equipos donde varias personas atienden al
 * mismo cliente y el dueño duda si le hace falta un CRM. Prueba para cualquier cambio: si al
 * poner el nombre de otra ciudad el texto sigue sirviendo, hay que reescribirlo. Google trata
 * como abuso las páginas casi iguales hechas para cada municipio.
 *
 * Usa las piezas compartidas con /comalcalco y /google-maps-y-pagina-web.
 */

/** Enlaces secundarios: abren WhatsApp con un mensaje que ya dice de qué venía leyendo. */
const wa = motivo =>
  whatsappCon(`Hola, Irving. Vi la página de Cognitia para Villahermosa y ${motivo}`)

const icono = {
  width: 19, height: 19, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
  strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
}

/** Cliente y personas inventados: la tarjeta lleva la etiqueta "Ejemplo ficticio". */
const NOTAS = [
  {
    quien: 'Marta, por WhatsApp',
    sabe: 'Le pasé el precio de 12 cubetas. Quedó de avisarme.',
    dibujo: <path d="M20.5 11.6a8.3 8.3 0 0 1-12.2 7.3L3.5 20.4l1.6-4.6a8.3 8.3 0 1 1 15.4-4.2Z" />,
  },
  {
    quien: 'Jorge, por teléfono',
    sabe: 'Llamó para preguntar lo mismo. Le di otro precio.',
    dibujo: <path d="M8.6 4H5a1 1 0 0 0-1 1.1A16 16 0 0 0 18.9 20a1 1 0 0 0 1.1-1v-3.6l-4.4-1.7-1.9 2.1a12.6 12.6 0 0 1-5.5-5.5l2.1-1.9Z" />,
  },
  {
    quien: 'Rosa, por correo',
    sabe: 'Me pide factura. No sé de qué pedido es.',
    dibujo: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  },
]

const VERSIONES = [
  {
    boton: 'Por separado',
    aviso: 'Tres personas, tres versiones. ¿Quién le contesta hoy?',
    cuerpo: (
      <ul className="t-notas" style={{ height: '100%' }}>
        {NOTAS.map(n => (
          <li key={n.quien}>
            <svg {...icono}>{n.dibujo}</svg>
            <span><strong>{n.quien}</strong><span>{n.sabe}</span></span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    boton: 'En un solo lugar',
    aviso: 'Cualquiera puede contestarle sin preguntarle otra vez.',
    cuerpo: (
      <Datos
        filas={[
          ['Pidió', '12 cubetas de pintura'],
          ['Precio', 'El que mandó Marta el lunes'],
          ['Lo atiende', 'Marta'],
          ['Falta', 'Sus datos para la factura'],
          ['Sigue', 'Llamarle hoy antes de las 12:00'],
        ]}
      />
    ),
  },
]

const CASOS = [
  {
    caso: 'Un cliente de Cárdenas te pide precio por WhatsApp y al otro día llama a la sucursal. Le dan un precio distinto y compra en otro lado.',
    titulo: 'Vendes a los municipios desde Villahermosa',
    desc: 'Revisamos quién cotiza, dónde queda escrito el precio y cómo lo ve quien contesta el teléfono, para que cualquiera le dé al cliente la misma respuesta.',
    motivo: 'vendo a los municipios desde la ciudad. Quiero revisar cómo damos seguimiento a las cotizaciones.',
  },
  {
    caso: 'Una paciente de Huimanguillo quiere confirmar su cita antes de tomar carretera. En recepción creen que ya le avisó la asistente del doctor.',
    titulo: 'Recibes pacientes de otros municipios',
    desc: 'Acordamos quién confirma, a qué hora y qué se hace cuando la cita se mueve, para que nadie haga el viaje en balde.',
    motivo: 'recibimos pacientes de otros municipios. Quiero revisar cómo confirmamos las citas.',
  },
  {
    caso: 'El área de compras te escribe por correo, el supervisor por WhatsApp y alguien más llama para preguntar por la factura. Es la misma empresa.',
    titulo: 'Tu cliente es otra empresa',
    desc: 'Decidimos quién lleva la cuenta y dónde se apunta cada acuerdo, para que tu cliente no tenga que explicar todo otra vez.',
    motivo: 'atendemos a otras empresas. Quiero revisar cómo llevamos cada cuenta entre varias personas.',
  },
]

const OPCIONES = [
  {
    titulo: 'Nada nuevo, por ahora',
    cuando: 'Contesta una sola persona y se acuerda de todos.',
    desc: 'Basta con responder a tiempo y apuntar lo pendiente. WhatsApp Business trae listas (en algunas cuentas, etiquetas) para separar a los clientes nuevos, los cotizados y los que ya compraron.',
  },
  {
    titulo: 'Una hoja compartida',
    cuando: 'Contestan pocas personas y lo que falla es que nadie apunta.',
    desc: 'Nombre, qué pidió, quién lo atiende, qué sigue y qué día. Sirve para que el equipo agarre la costumbre antes de pagar un programa.',
  },
  {
    titulo: 'Un CRM conectado a WhatsApp',
    cuando: 'Contestan varias personas y el cliente pasa de una a otra.',
    desc: 'La conversación y el pendiente quedan en el mismo lugar, y se ve quién atiende a cada cliente. Conviene cuando la hoja ya no se llena a tiempo.',
  },
]

const VISITA = [
  {
    titulo: 'Eliges un cliente',
    desc: 'Uno que hayan atendido por lo menos dos personas de tu equipo.',
  },
  {
    titulo: 'Cada quien cuenta su parte',
    desc: 'Qué pidió, qué se le dijo y qué quedó pendiente, sin consultar al compañero.',
  },
  {
    titulo: 'Comparamos las versiones',
    desc: 'Donde no coinciden, ahí se está perdiendo la información.',
  },
  {
    titulo: 'Te digo qué arreglar primero',
    desc: 'Puede ser un acuerdo entre dos personas, una hoja compartida o un CRM. Te lo digo aunque no contrates nada.',
  },
]

const PREPARA = [
  'Dame dos opciones de día. El camino desde Comalcalco es de unos 50 minutos y así coincidimos más rápido.',
  'Reúne a quienes contestan a los clientes. Con dos personas basta.',
  'Si tienes varias sucursales, empezamos por la que recibe más mensajes.',
  'El caso me lo cuentan sin nombres ni teléfonos de tus clientes.',
]

const PREGUNTAS = [
  {
    q: '¿Para qué quiero un consultor si yo conozco mi negocio?',
    a: [
      'Para ver lo que pasa cuando tú no estás. Hablo con quienes contestan, revisamos un caso reciente y comparamos lo que sabe cada quien.',
      'Tú conoces el negocio. Yo te digo dónde se corta la información entre tu gente.',
    ],
  },
  {
    q: '¿Qué es un CRM?',
    a: [
      'Es un programa donde tu equipo apunta a cada cliente: qué pidió, quién lo atiende y qué sigue. Las siglas en inglés quieren decir administración de la relación con el cliente.',
      'Algunos se conectan a WhatsApp. Para empezar puedes apuntar lo mismo en una hoja de cálculo compartida.',
    ],
  },
  {
    q: '¿WhatsApp Business no hace eso mismo?',
    a: ['Una parte. Con las listas o las etiquetas separas a tus clientes por etapa, y varias personas pueden contestar el mismo número desde dispositivos vinculados. Se queda corto cuando necesitas ver qué quedó pendiente con cada cliente, quién lo va a hacer y para cuándo.'],
  },
  {
    q: '¿Tendría que cambiar el número de mi negocio?',
    a: ['No siempre. Meta, la dueña de WhatsApp, permite conectar a un CRM el mismo número que ya usas en la app de WhatsApp Business. Algunas funciones cambian, así que lo revisamos antes de mover nada.'],
    mas: { antes: 'Los detalles están en ', texto: 'CRM para WhatsApp: cuándo le conviene a tu negocio', to: '/blog/crm-para-whatsapp', despues: '.' },
  },
  {
    q: '¿Cuánto cuesta un CRM para WhatsApp?',
    a: [
      'Depende del programa, de cuántas personas lo usan y de cuántos mensajes mandas. Suele haber tres gastos: la instalación, la mensualidad y los mensajes que cobra WhatsApp.',
      'Si te hace falta, te mando por escrito qué se paga una sola vez y qué se paga cada mes, antes de empezar.',
    ],
  },
  {
    q: '¿Tú lo instalas?',
    a: ['Sí, cuando hace falta. Lo dejo funcionando y le enseño a tu equipo a usarlo. Si con una hoja compartida basta, te lo digo.'],
  },
  {
    q: '¿También ayudas a que me encuentren en Google?',
    a: ['Sí. Es otro trabajo: dejar completa tu ficha de Google, pedir reseñas y, si hace falta, hacer tu página.'],
    mas: { antes: 'Lo explico en ', texto: 'Google Maps y página web para negocios en Tabasco', to: '/google-maps-y-pagina-web', despues: '.' },
  },
  {
    q: '¿Y si en mi negocio contesta una sola persona?',
    a: ['También voy, sin costo. En lugar de comparar versiones, seguimos un caso reciente de principio a fin: cómo llegó el cliente, cuánto esperó y dónde se detuvo.'],
  },
  {
    q: '¿Y si mi negocio está en otro municipio?',
    a: ['La visita gratis también aplica en Comalcalco, Cárdenas, Cunduacán, Huimanguillo y Paraíso. En el resto de México lo vemos por videollamada.'],
    mas: { antes: 'Así son ', texto: 'las visitas en Comalcalco y la Chontalpa', to: '/comalcalco', despues: '.' },
  },
]

const SCHEMA = schemaPagina({
  ruta: '/villahermosa',
  migaja: 'Consultoría en Villahermosa',
  servicio: {
    nombre: 'Consultoría de negocios en Villahermosa',
    tipo: ['Revisión del seguimiento a clientes entre varias personas', 'CRM para WhatsApp'],
    descripcion:
      'Consultoría presencial para negocios de Villahermosa, Tabasco, donde varias personas atienden al mismo cliente: se revisa qué sabe cada quien, dónde se corta la información y si conviene una hoja compartida o un CRM para WhatsApp. La primera visita dura 30 minutos y no tiene costo.',
    ciudades: ['Villahermosa'],
  },
  preguntas: PREGUNTAS,
})

export default function Villahermosa() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: SCHEMA }} />

      {/* ---------------- Hero ---------------- */}
      <section className="t-hero">
        <div className="t-wrap t-hero-in">
          <div className="t-hero-txt">
            {/* La etiqueta va DENTRO del h1: así el titular lleva el servicio y la ciudad. */}
            <h1>
              <span className="t-eyebrow">Consultoría de negocios en Villahermosa, Tabasco</span>{' '}
              ¿Quién sabe en qué quedó cada cliente?
            </h1>

            <Presentacion>
              Cuando varias personas atienden al mismo cliente, cada una sabe una parte. Te
              visito 30 minutos, sin costo, y vemos si necesitas un CRM, el programa donde se
              apunta qué pidió cada cliente y qué sigue.
            </Presentacion>

            <div className="t-actions">
              <PedirVisita url={VISITA_VILLAHERMOSA_URL} />
              <a href="#crm" className="t-btn-ghost">¿Me hace falta un CRM?</a>
            </div>
            <p className="t-micro">
              Vivo en Comalcalco, a unos 50 minutos. El viaje tampoco te cuesta.
            </p>
          </div>

          <Comparar titulo="Tu cliente: una ferretería de Cárdenas" versiones={VERSIONES} />
        </div>
      </section>

      {/* ---------------- Casos ---------------- */}
      <section className="t-sec" id="casos">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">¿Cuál se parece a tu negocio?</p>
            <h2>El cliente es uno. Las versiones, varias</h2>
            <p className="t-sub">
              A Villahermosa llegan compradores, pacientes y empresas de otros municipios. Mientras
              más gente los atiende, más fácil es que cada quien les diga algo distinto.
            </p>
          </div>

          <div className="t-grid3">
            {CASOS.map(c => (
              <article key={c.titulo} className="t-card">
                <p className="t-quote">{c.caso}</p>
                <h3>{c.titulo}</h3>
                <p className="t-cardtxt">{c.desc}</p>
                <a
                  href={wa(c.motivo)} target="_blank" rel="noreferrer" className="t-entrega"
                  aria-label={`Consultar por WhatsApp: ${c.titulo.toLowerCase()}`}
                >
                  Consultar por WhatsApp →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ¿Hace falta un CRM? ---------------- */}
      <section className="t-metodo t-ancla" id="crm">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow t-eyebrow-verde">Antes de pagar un programa</p>
            <h2>¿Tu equipo necesita un CRM para WhatsApp?</h2>
            <p className="t-sub">
              Un CRM guarda qué pidió cada cliente, quién lo atiende y qué sigue. Sirve cuando el
              equipo lo llena. Si nadie lo llena, es un gasto más. Yo lo decido así:
            </p>
          </div>

          <div className="t-grid3">
            {OPCIONES.map(o => (
              <div key={o.titulo} className="t-area">
                <h3>{o.titulo}</h3>
                <p className="t-areaq">{o.cuando}</p>
                <p className="t-aread">{o.desc}</p>
              </div>
            ))}
          </div>

          <p className="t-metodo-pie">
            Si prefieres revisarlo con calma, en el blog explico{' '}
            <Link to="/blog/crm-para-whatsapp" className="t-enlace">cuándo conviene un CRM para WhatsApp</Link>{' '}
            y qué preguntar antes de contratarlo.
          </p>

          <div className="t-actions">
            <a
              href={wa('quiero saber si a mi equipo le hace falta un CRM.')}
              target="_blank" rel="noreferrer" className="t-btn-ghost"
            >
              Preguntar por mi caso
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- La visita ---------------- */}
      <section className="t-sec t-ancla" id="visita">
        <div className="t-wrap">
          <div className="t-head">
            <p className="t-eyebrow">Visita gratis en Villahermosa</p>
            <h2>30 minutos y un solo cliente sobre la mesa</h2>
            <p className="t-sub">
              Es una prueba sencilla: le preguntamos lo mismo a cada persona que lo atendió.
            </p>
          </div>

          <ol className="t-grid4 t-pasos">
            {VISITA.map((p, i) => (
              <li key={p.titulo} className="t-area">
                <p className="t-paso">Paso {i + 1}</p>
                <h3>{p.titulo}</h3>
                <p className="t-aread">{p.desc}</p>
              </li>
            ))}
          </ol>

          <p className="t-metodo-pie">
            Cuando pides la visita, te contesta primero el asistente automático de Cognitia y
            pregunta lo que falte. El día y la hora los confirmo yo, en el mismo chat. La visita no incluye instalar
            un sistema ni un reporte por escrito: eso se cotiza aparte y conoces el precio antes de
            empezar.
          </p>
        </div>
      </section>

      {/* ---------------- Quién te visita ---------------- */}
      <section className="t-sec" id="quien">
        <div className="t-wrap t-conmigo">
          <div className="t-bio">
            <p className="t-eyebrow">Quién te visita</p>
            <h2 style={{ marginBottom: 22 }}>En un buen hotel, el huésped no repite las cosas</h2>
            <p>
              Soy <strong>Irving de los Santos Reyes</strong>, consultor de Cognitia. Trabajé nueve
              años en hoteles de lujo de la Riviera Maya. Un huésped hablaba con muchas personas el
              mismo día y la regla era que nunca repitiera su información.
            </p>
            <p>
              Eso reviso en tu negocio: que lo que sabe una persona le llegue a la siguiente. Voy
              yo, y si decides seguir, también trabajas conmigo. En el{' '}
              <Link to="/manifiesto" className="t-enlace">manifiesto</Link> cuento cómo trabajo.
            </p>
            <PedirVisita url={VISITA_VILLAHERMOSA_URL} />
          </div>

          <div className="t-result-panel">
            <h3 className="t-h3">Para que los 30 minutos rindan</h3>
            <ul className="t-checklist">
              {PREPARA.map(p => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <Preguntas
        preguntas={PREGUNTAS}
        titulo="Antes de pedir la visita"
        duda={wa('tengo una duda antes de pedir la visita.')}
      />

      {/* ---------------- CTA ---------------- */}
      <section className="t-cta" id="contacto">
        <div className="t-wrap t-cta-in">
          <h2 style={{ maxWidth: 620 }}>Pregúntale a tu equipo en qué quedó un cliente</h2>
          <p>
            Si cada quien te contesta algo distinto, vale la pena que vaya. Son 30 minutos en tu
            negocio de Villahermosa, sin costo.
          </p>
          <div className="t-actions">
            <PedirVisita claro url={VISITA_VILLAHERMOSA_URL} />
          </div>
        </div>
      </section>
    </>
  )
}
