/**
 * Piezas que comparten las funciones de /api. Viven fuera de esa carpeta para que
 * Vercel no las publique como si fueran una ruta más.
 */

/**
 * ¿La petición salió de una página de este mismo sitio? El navegador manda `Origin` en
 * todos los POST, y al comparar contra el host sirve igual en producción que en las
 * vistas previas. Frena a otros sitios; a un programa que falsifique la cabecera lo
 * contienen los límites de cada función.
 */
export function mismoSitio(req) {
  try {
    return new URL(req.headers.origin).host === req.headers.host
  } catch {
    return false
  }
}

/**
 * Lee un WhatsApp escrito como sea (con +52, espacios o guiones). Devuelve null si no
 * parece un número. `numero` va en 10 dígitos si es de México, porque el aviso de Make
 * le antepone el 52; si es de otro país conserva su clave y `avisarAMake` pone el enlace
 * correcto al inicio del resumen.
 */
export function leerWhatsapp(texto) {
  const digitos = String(texto ?? '').replace(/\D/g, '')
  const local = digitos.replace(/^(?:521?|04[45])(?=\d{10}$)/, '')
  if (local.length === 10) return { numero: local, enlace: `https://wa.me/52${local}` }
  if (digitos.length > 10 && digitos.length <= 15) return { numero: `+${digitos}`, enlace: `https://wa.me/${digitos}` }
  return null
}

/**
 * Manda un contacto a Make, que lo guarda en la hoja y avisa por correo. Los nombres de
 * los campos son los que Make tiene asignados: si se cambian aquí, el dato llega vacío.
 * Lanza un error si no está configurado o si Make no confirma que lo recibió.
 */
export async function avisarAMake({ nombre, whatsapp, email = '', resumen, conversacion = [], fuente }) {
  const url = process.env.MAKE_WEBHOOK_URL
  if (!url) throw new Error('MAKE_WEBHOOK_URL no configurada')

  const respuesta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre,
      whatsapp: whatsapp.numero,
      email,
      conversacion,
      resumen: whatsapp.numero.startsWith('+') ? `WhatsApp de otro país: ${whatsapp.enlace}\n${resumen}` : resumen,
      timestamp: new Date().toLocaleString('es-MX', {
        timeZone: 'America/Mexico_City',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit',
      }),
      fuente,
      accion_sugerida: `WhatsApp: ${whatsapp.enlace}`,
    }),
    signal: AbortSignal.timeout(8000),
  })
  if (!respuesta.ok) throw new Error(`Make respondió ${respuesta.status}`)
}
