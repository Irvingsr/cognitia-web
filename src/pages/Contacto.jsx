import { useState } from 'react'
import { Link } from 'react-router-dom'
import { WHATSAPP_URL, VISITA_URL, LLAMADA_URL, TELEFONO_DISPLAY, EMAIL, ZONA_TEXTO, UBICACION } from '../data/contacto'
import { abrirWhatsapp } from '../lib/abrirWhatsapp'
import { medir } from '../lib/medicion'

/** Lo mismo que se llenó en el formulario, para mandarlo por WhatsApp sin volver a escribirlo. */
const comoMensaje = f =>
  [
    'Hola, Irving. Te escribo desde la página de contacto.',
    f.nombre && `Mi nombre: ${f.nombre}`,
    f.negocio && `Mi negocio y ciudad: ${f.negocio}`,
    f.mensaje,
  ].filter(Boolean).join('\n')

export default function Contacto() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ nombre: '', whatsapp: '', email: '', negocio: '', mensaje: '', website: '' })

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error || 'No pudimos recibir tu mensaje.'); return }
      setSent(true)
      medir('formulario_enviado', { origen: 'contacto' })
    } catch {
      setError('No pudimos recibir tu mensaje: falló la conexión.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className="t-hero t-sec-first">
        <div className="t-wrap t-hero-in t-hero-solo" style={{ textAlign: 'center', margin: '0 auto' }}>
          <p className="t-eyebrow" style={{ justifyContent: 'center' }}>Hablemos</p>
          <h1>Hablemos sobre lo que quieres mejorar en tu negocio</h1>
          <p className="t-lead" style={{ margin: '0 auto' }}>
            Cuéntame qué se te está atorando. Si puedo ayudarte, te digo cómo; si no,
            también te lo digo.
          </p>
        </div>
      </section>

      <section className="t-sec t-sec-first">
        <div className="t-wrap t-contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <p className="t-quicktitle">WhatsApp</p>
                <p className="t-quicksub">La vía más rápida para contarme tu caso. Te contesta primero un asistente automático; si quieres hablar conmigo, pídeselo.</p>
                <p className="t-quicklink">{TELEFONO_DISPLAY} →</p>
              </div>
            </a>

            <a href={VISITA_URL} target="_blank" rel="noreferrer" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <p className="t-quicktitle">Visita gratis de 30 minutos</p>
                <p className="t-quicksub">Voy a tu negocio en {ZONA_TEXTO}</p>
                <p className="t-quicklink">Pedir mi visita →</p>
              </div>
            </a>

            <a href={LLAMADA_URL} target="_blank" rel="noreferrer" className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <p className="t-quicktitle">Videollamada de 30 minutos</p>
                <p className="t-quicksub">Sin costo, desde cualquier parte de México. El horario lo eliges por WhatsApp.</p>
                <p className="t-quicklink">Pedir mi videollamada →</p>
              </div>
            </a>

            <a href={`mailto:${EMAIL}`} className="t-quickcard">
              <span className="t-quickrule" />
              <div>
                <p className="t-quicktitle">Correo</p>
                <p className="t-quicksub">Para propuestas formales y proyectos de mayor alcance</p>
                <p className="t-quicklink">{EMAIL} →</p>
              </div>
            </a>

            <div className="t-infobox">
              <p>Dónde atiendo</p>
              <p>
                Tengo mi base en {UBICACION}, y desde ahí{' '}
                <Link to="/comalcalco" className="t-enlace">visito negocios de la Chontalpa y Villahermosa</Link>.
              </p>
              <p>
                En Playa del Carmen, Quintana Roo, primero hablamos por videollamada. Si hace falta
                que vaya, te confirmo la cita y te digo antes si se cobra. En el resto de México, por
                videollamada.
              </p>
            </div>
          </div>

          <div className="t-card">
            {sent ? (
              <div className="t-thanks" role="status">
                <div className="t-thanks-badge" aria-hidden="true">✓</div>
                <h2 className="t-h3">Mensaje recibido</h2>
                <p className="t-cardtxt">
                  Te escribo al WhatsApp que dejaste, a más tardar el siguiente día hábil. Si
                  prefieres no esperar, mándamelo también por ahí.
                </p>
                <button
                  type="button" className="t-btn" style={{ marginTop: 8 }}
                  onClick={() => abrirWhatsapp(comoMensaje(form), 'Seguir por WhatsApp')}
                >
                  Seguir por WhatsApp
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="t-form">
                <h2 className="t-h3">Mándame un mensaje</h2>
                <div className="t-form-row2">
                  <div className="t-field">
                    <label htmlFor="contacto-nombre">Nombre *</label>
                    <input id="contacto-nombre" autoComplete="name" className="t-input" placeholder="Tu nombre" value={form.nombre} onChange={set('nombre')} maxLength={100} required />
                  </div>
                  <div className="t-field">
                    <label htmlFor="contacto-whatsapp">WhatsApp *</label>
                    <input id="contacto-whatsapp" autoComplete="tel" type="tel" className="t-input" placeholder="10 dígitos" value={form.whatsapp} onChange={set('whatsapp')} maxLength={25} required />
                  </div>
                </div>
                <div className="t-form-row2">
                  <div className="t-field">
                    <label htmlFor="contacto-negocio">Negocio y ciudad</label>
                    <input id="contacto-negocio" className="t-input" placeholder="Refaccionaria, Comalcalco" value={form.negocio} onChange={set('negocio')} maxLength={200} />
                  </div>
                  <div className="t-field">
                    <label htmlFor="contacto-email">Correo (opcional)</label>
                    <input id="contacto-email" autoComplete="email" className="t-input" type="email" placeholder="correo@tunegocio.com" value={form.email} onChange={set('email')} maxLength={254} />
                  </div>
                </div>
                <div className="t-field">
                  <label htmlFor="contacto-mensaje">¿Qué se te está atorando?</label>
                  <textarea
                    id="contacto-mensaje"
                    className="t-input"
                    placeholder="Por ejemplo: mandamos cotizaciones y nadie les da seguimiento."
                    value={form.mensaje} onChange={set('mensaje')}
                    rows={4} maxLength={1000}
                  />
                </div>
                {/* Trampa para robots: una persona no ve este campo y lo deja vacío */}
                <input name="website" value={form.website} onChange={set('website')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
                {error && (
                  <div role="alert" className="t-infobox">
                    <p className="t-error">{error}</p>
                    <p>También puedes mandarme lo mismo por WhatsApp, ya escrito.</p>
                    <button
                      type="button" className="t-btn-ghost" style={{ marginTop: 8 }}
                      onClick={() => abrirWhatsapp(comoMensaje(form), 'Mandarlo por WhatsApp')}
                    >
                      Mandarlo por WhatsApp
                    </button>
                  </div>
                )}
                <button type="submit" className="t-btn" disabled={loading}>
                  {loading ? 'Enviando…' : 'Enviar mensaje →'}
                </button>
                <p className="t-form-legal">
                  Al enviar aceptas que use tus datos para responderte, según el{' '}
                  <Link to="/privacidad">Aviso de Privacidad</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
