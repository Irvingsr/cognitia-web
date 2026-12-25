/**
 * Medición del sitio con Google Analytics 4 (GA4).
 *
 * - Sin ID no aparece el aviso ni se carga nada.
 * - Con ID, no sale ninguna petición hacia Google hasta que la persona acepta.
 * - Nunca se manda un dato personal: ni lo que alguien escribe en el sitio, ni el texto
 *   de un mensaje de WhatsApp. Los botones que llevan esos datos abren la ventana desde
 *   código (no son enlaces), para que ninguna herramienta pueda leerlos de la página.
 *
 * El ID (G-XXXXXXXXXX) es público y se pone aquí abajo, entre las comillas. Para probar sin
 * cambiar el código: VITE_GA4_ID=G-PRUEBA npm run build
 * En GA4 la «Medición optimizada» va apagada: las visitas a cada página y los clics ya se
 * mandan desde aquí, y encendida los contaría dos veces.
 */
export const GA4_ID = import.meta.env.VITE_GA4_ID || ''

const CLAVE = 'cognitia-medicion'              // en el navegador de cada persona: 'si' o 'no'
export const PREGUNTAR = 'cognitia:preguntar'  // evento que vuelve a mostrar el aviso

let cargada = false
let activa = false

/** Lo que eligió la persona: 'si', 'no' o null si todavía no contesta. */
export function eleccion() {
  try { return localStorage.getItem(CLAVE) } catch { return null }
}

function guardar(valor) {
  try { localStorage.setItem(CLAVE, valor) } catch { /* sin almacenamiento, vale por esta visita */ }
}

/** De la dirección con la que llegó solo se conserva la campaña (utm_…), nada más. */
function campania() {
  const utm = [...new URLSearchParams(window.location.search)].filter(([clave]) => clave.startsWith('utm_'))
  return utm.length ? `?${new URLSearchParams(utm)}` : ''
}
let llegada = typeof window === 'undefined' ? '' : campania()

export function aceptar() {
  guardar('si')
  window[`ga-disable-${GA4_ID}`] = false
  activa = true
  if (cargada) return
  cargada = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  window.gtag('js', new Date())
  window.gtag('config', GA4_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`
  document.head.append(script)
}

/** Si ya había aceptado y cambia de opinión: se deja de medir y se borran las cookies. */
export function rechazar() {
  guardar('no')
  if (!activa) return
  activa = false
  window[`ga-disable-${GA4_ID}`] = true
  const dominio = window.location.hostname.replace(/^www\./, '')
  for (const cookie of document.cookie.split('; ')) {
    const nombre = cookie.split('=')[0]
    if (!nombre.startsWith('_ga')) continue
    for (const donde of ['', `; domain=.${dominio}`]) document.cookie = `${nombre}=; Max-Age=0; path=/${donde}`
  }
}

/** Manda un evento. Si la persona no aceptó, no hace nada. */
export function medir(evento, datos = {}) {
  if (activa) window.gtag('event', evento, datos)
}

/** Visita a una página: solo la ruta (y la campaña, en la primera). */
export function medirPagina() {
  if (!activa) return
  window.gtag('set', {
    page_location: window.location.origin + window.location.pathname + llegada,
    page_title: document.title,
  })
  window.gtag('event', 'page_view')
  llegada = ''
}
