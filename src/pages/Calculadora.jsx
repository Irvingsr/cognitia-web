import { Link } from 'react-router-dom'
import { useState } from 'react'
import { whatsappCon } from '../data/contacto'

const POR_WHATSAPP = whatsappCon('Hola, Irving. Usé la calculadora de tu sitio y quiero saber qué tareas de mi negocio conviene automatizar.')

export default function Calculadora() {
  const [hours, setHours] = useState(15)   // hrs semanales por persona
  const [rate, setRate]   = useState(80)   // costo hora en MXN
  const [team, setTeam]   = useState(3)    // personas en el equipo
  const [parte, setParte] = useState(30)   // % que la persona cree que se puede ahorrar

  const totalHorasM = Math.round(hours * 4.33 * team)
  const totalCostoM = totalHorasM * rate
  const horasM      = Math.round(totalHorasM * parte / 100)
  const costoM      = horasM * rate

  const fmt = n => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(n)

  return (
    <>
      <section className="t-hero t-sec-first">
        <div className="t-wrap t-hero-in t-hero-solo" style={{ textAlign: 'center', margin: '0 auto' }}>
          <p className="t-eyebrow" style={{ justifyContent: 'center' }}>Calculadora interactiva</p>
          <h1>¿Cuánto te cuestan las tareas repetitivas?</h1>
          <p className="t-lead" style={{ margin: '0 auto' }}>
            Calcula cuánto tiempo y dinero se van hoy en tareas repetitivas, con los números de
            tu propio negocio.
          </p>
        </div>
      </section>

      <section className="t-sec t-sec-first">
        <div className="t-wrap" style={{ maxWidth: 1100 }}>
          <div className="t-calc-grid">

            {/* ── SLIDERS ── */}
            <div className="t-card">
              <h2 className="t-h3">1. Pon tus datos</h2>
              <p className="t-cardtxt" style={{ flex: 'none', marginBottom: 22 }}>Mueve cada barra hasta acercarte a lo que pasa en tu negocio.</p>

              <SliderField
                label="Horas a la semana, por persona, en tareas manuales"
                helper="Contestar lo mismo por WhatsApp, copiar datos, hacer reportes, facturar."
                value={hours} min={2} max={40} step={1}
                display={`${hours} hrs`}
                onChange={setHours}
                minLabel="2h" maxLabel="40h"
              />
              <SliderField
                label="Costo de la hora de trabajo"
                helper="El sueldo mensual entre las horas que trabaja esa persona al mes."
                value={rate} min={40} max={800} step={10}
                display={`$${rate} MXN`}
                onChange={setRate}
                minLabel="$40 MXN" maxLabel="$800 MXN"
              />
              <SliderField
                label="Personas que hacen esas tareas"
                helper="Cuenta solo a quienes las hacen cada semana."
                value={team} min={1} max={30} step={1}
                display={`${team} ${team === 1 ? 'persona' : 'personas'}`}
                onChange={setTeam}
                minLabel="1" maxLabel="30"
              />
              <SliderField
                label="¿Qué parte crees que se podría ahorrar?"
                helper="Es tu cálculo, no una promesa. Si no sabes, empieza con poco."
                value={parte} min={10} max={80} step={5}
                display={`${parte} %`}
                onChange={setParte}
                minLabel="10 %" maxLabel="80 %"
              />
            </div>

            {/* ── RESULTADOS ── */}
            <div className="t-result-panel">
              <h2 className="t-h3">2. Lo que está en juego</h2>

              <div className="t-result-row">
                <span className="t-result-label">Tiempo en tareas manuales</span>
                <span className="t-result-val">{totalHorasM} hrs / mes</span>
              </div>
              <div className="t-result-row">
                <span className="t-result-label">Lo que cuesta ese tiempo</span>
                <span className="t-result-val">{fmt(totalCostoM)} / mes</span>
              </div>
              <div className="t-result-row">
                <span className="t-result-label">Si te ahorras el {parte} %</span>
                <span className="t-result-val">{horasM} hrs / mes</span>
              </div>

              <div className="t-result-highlight">
                <span className="t-result-label">Valor de ese tiempo en un año</span>
                <div className="t-result-val t-result-val-lg" style={{ marginTop: 4 }}>{fmt(costoM * 12)}</div>
              </div>

              <a href={POR_WHATSAPP} target="_blank" rel="noreferrer" className="t-btn" style={{ display: 'flex', marginTop: 20 }}>
                Revisarlo por WhatsApp
              </a>

              <p style={{ fontSize: 13, color: 'var(--tinta-2)', lineHeight: 1.55, marginTop: 14 }}>
                Es una estimación con los datos que pusiste. No descuenta lo que cuesta
                implementar el cambio. Para saber qué parte se puede ahorrar de verdad hay que
                revisar tu operación: eso hace el{' '}
                <Link to="/diagnostico" className="t-enlace">Diagnóstico Estratégico</Link>.
              </p>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}

function SliderField({ label, helper, value, min, max, step, display, onChange, minLabel, maxLabel }) {
  return (
    <div className="t-slider-group">
      <div className="t-slider-label">
        <span>{label}</span>
        <span className="t-slider-val">{display}</span>
      </div>
      <p style={{ fontSize: 12, color: 'var(--tinta-2)', lineHeight: 1.4, marginBottom: 8 }}>{helper}</p>
      <input type="range" aria-label={label} aria-valuetext={display} min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="t-range"
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--tinta-2)', marginTop: 4 }}>
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  )
}
