import Acordeon from '../components/Acordeon'
import { WHATSAPP_URL, UBICACION } from '../data/contacto'

const PILLARS = [
  {
    title: 'La tecnología al servicio de las personas, no al revés',
    sub: 'Reducir estrés y facilitar el trabajo humano',
    body: 'Creemos firmemente que la tecnología debe adaptarse a tu equipo y no obligar a tu gente a cambiar su esencia para complacer a una máquina. Debe ser invisible: eliminar la carga mental, automatizar lo aburrido y devolverte el recurso más valioso, que es el tiempo.',
  },
  {
    title: 'Estrategia, tecnología y acompañamiento humano',
    sub: 'El programa solo sirve si tu equipo lo usa',
    body: 'Automatizar falla cuando es solo tecnología. Nosotros combinamos diagnóstico estratégico, herramientas adecuadas y acompañamiento real para que el cambio funcione en la realidad de tu negocio, no solo en papel.',
  },
  {
    title: 'Simplicidad antes que complejidad',
    sub: 'Si necesita un manual de 200 páginas, está mal diseñado',
    body: 'Un sistema bien construido debe sentirse natural desde el primer día. Diseñamos flujos simples, intuitivos y focalizados en el problema real. Sin tecnicismos, sin promesas vacías, sin complejidad innecesaria.',
  },
]

const pilares = PILLARS.map(p => ({
  titulo: p.title,
  cuerpo: (
    <>
      <p className="t-acc-sub">{p.sub}</p>
      <p>{p.body}</p>
    </>
  ),
}))

export default function Manifiesto() {
  return (
    <>
      <section className="t-hero t-sec-first">
        <div className="t-wrap t-hero-in t-hero-solo">
          <p className="t-eyebrow">Nuestro Manifiesto</p>
          <h1>Procesos diseñados para humanos</h1>
        </div>
      </section>

      <section className="t-sec t-sec-first">
        <div className="t-wrap t-grid2">
          <div>
            <p className="t-lead" style={{ maxWidth: 'none' }}>
              No vendemos plantillas. Primero entendemos cómo trabaja tu negocio. Creemos en
              negocios que operan con claridad, donde la tecnología reduce la frustración y
              permite a las personas enfocarse en lo que mejor saben hacer: crear valor.
            </p>
            <blockquote className="t-pregunta" style={{ marginTop: 28 }}>
              La tecnología debe facilitar el trabajo humano, reducir estrés y mejorar la
              toma de decisiones, no imponerse por moda.
            </blockquote>
          </div>

          <div>
            <p className="t-eyebrow t-eyebrow-verde">Nuestros pilares operativos</p>
            <Acordeon items={pilares} id="pilar" Titulo="h2" />
          </div>
        </div>
      </section>

      <section className="t-sec">
        <div className="t-wrap">
          <div className="t-card" style={{ flexDirection: 'row', gap: 24, alignItems: 'flex-start', maxWidth: 640 }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16, background: 'var(--verde)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20, fontWeight: 700, color: '#fff', flexShrink: 0,
            }}>IS</div>
            <div>
              <p style={{ fontSize: 17, fontWeight: 600 }}>Irving de los Santos</p>
              <p className="t-eyebrow t-eyebrow-verde" style={{ marginBottom: 8 }}>Fundador · Cognitia</p>
              <p className="t-cardtxt">
                Consultor en automatización de procesos para negocios reales. Desde{' '}
                {UBICACION}, acompaño a dueños de negocio con un modelo práctico, humano y
                medible.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="t-cta">
        <div className="t-wrap t-cta-in">
          <h2>¿Trabajamos así en tu negocio?</h2>
          <p>Cuéntame qué se te está atorando. Si puedo ayudarte, te digo cómo.</p>
          <div className="t-actions">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="t-btn t-btn-claro">
              Escríbeme por WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
