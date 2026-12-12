import { Link } from 'react-router-dom'
import { EMAIL, NOMBRE_LEGAL, DOMICILIO_FISCAL } from '../data/contacto'

// Términos y Condiciones de uso del sitio. Nombre y domicilio salen de
// src/data/contacto.js (datos legales), los mismos del Aviso de Privacidad.
// Si cambia lo que ofrece el sitio (herramientas, chat, formas de contratar),
// actualizar este texto y la fecha de ACTUALIZADO.
const ACTUALIZADO = '12 de diciembre de 2026'

export default function Terminos() {
  const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>

  return (
    <>
      <section className="t-sec t-sec-first" style={{ paddingBottom: 0 }}>
        <div className="t-wrap" style={{ maxWidth: 780 }}>
          <p className="t-eyebrow">Legal</p>
          <h1>Términos y Condiciones</h1>
          <p className="t-lead" style={{ maxWidth: 'none' }}>
            Las reglas para usar este sitio y sus herramientas.
          </p>
          <div className="t-post-meta">
            <span>Última actualización: {ACTUALIZADO}</span>
          </div>
        </div>
      </section>

      <section className="t-sec">
        <div className="t-wrap" style={{ maxWidth: 780 }}>
          <div className="t-post-content">
            <h2>1. Quién opera este sitio</h2>
            <p>
              Este sitio lo opera <strong>{NOMBRE_LEGAL}</strong>, persona física que trabaja
              comercialmente como Cognitia (EstrategIA Consulting), con domicilio en{' '}
              {DOMICILIO_FISCAL}. Para cualquier duda sobre estos términos puedes escribir a{' '}
              {mail}.
            </p>

            <h2>2. Aceptación</h2>
            <p>
              Al navegar o usar las herramientas de este sitio aceptas estos términos. Si no
              estás de acuerdo con ellos, te pedimos no usarlo.
            </p>

            <h2>3. Qué encuentras en el sitio</h2>
            <p>
              Información sobre los servicios de consultoría en automatización de procesos de
              Cognitia, artículos del blog, una evaluación gratuita, una calculadora, un
              asistente de chat y formas de contactarnos o agendar una llamada.
            </p>

            <h2>4. Las herramientas son orientativas</h2>
            <p>
              La evaluación gratuita, la calculadora y las respuestas del asistente de chat son
              un punto de partida: no sustituyen un diagnóstico ni una asesoría profesional. Las
              respuestas del asistente las genera un sistema automático y pueden contener
              errores. Cualquier precio, alcance o fecha se confirma por escrito con nosotros.
            </p>

            <h2>5. Cómo se contratan los servicios</h2>
            <p>
              Lo publicado en este sitio no es una oferta obligatoria. Los servicios se
              contratan mediante una propuesta o un convenio por escrito que define el alcance,
              el precio, los plazos y la forma de pago. Si una propuesta y este sitio dicen
              cosas distintas, manda la propuesta.
            </p>

            <h2>6. Uso permitido</h2>
            <p>Al usar el sitio te comprometes a:</p>
            <ul>
              <li>No intentar dañarlo, sobrecargarlo ni entrar a sus sistemas sin autorización.</li>
              <li>
                No enviar por los formularios o el chat información falsa, datos de otras
                personas sin su permiso ni contenido ilícito.
              </li>
              <li>No usar el sitio para fines contrarios a la ley.</li>
            </ul>

            <h2>7. Propiedad intelectual</h2>
            <p>
              Los textos, diseños, logotipos, metodologías y materiales de este sitio pertenecen
              a {NOMBRE_LEGAL} (Cognitia) o se usan con permiso de sus titulares. Puedes
              compartir los enlaces y citar fragmentos breves mencionando la fuente. Para
              cualquier otro uso, escríbenos a {mail}.
            </p>

            <h2>8. Enlaces a otros sitios</h2>
            <p>
              El sitio enlaza a servicios de terceros, como WhatsApp, Calendly y redes sociales.
              No controlamos esos sitios ni respondemos por su contenido: cada uno tiene sus
              propias condiciones y políticas.
            </p>

            <h2>9. Datos personales</h2>
            <p>
              Cómo tratamos los datos que compartes con nosotros se explica en el{' '}
              <Link to="/privacidad">Aviso de Privacidad</Link>.
            </p>

            <h2>10. Responsabilidad</h2>
            <p>
              Procuramos que la información del sitio sea correcta y esté al día, pero puede
              tener errores u omisiones y puede cambiar sin aviso. En la medida que lo permite
              la ley, no respondemos por daños derivados del uso del sitio o de sus herramientas
              orientativas.
            </p>

            <h2>11. Cambios a estos términos</h2>
            <p>
              Podemos actualizar estos términos. La versión vigente es la publicada en esta
              página, con su fecha de actualización.
            </p>

            <h2>12. Ley aplicable</h2>
            <p>Estos términos se rigen por las leyes de los Estados Unidos Mexicanos.</p>
          </div>
        </div>
      </section>
    </>
  )
}
