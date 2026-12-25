import { mismoSitio, leerWhatsapp, avisarAMake } from '../server/comun.js'

// Rate limiting para el formulario de contacto
const contactRateMap = new Map()
const CONTACT_LIMIT = 3       // máx envíos
const CONTACT_WINDOW = 300000 // por 5 minutos (ms)

function checkContactRate(ip) {
  const now = Date.now()
  const entry = contactRateMap.get(ip) || { count: 0, start: now }
  if (now - entry.start > CONTACT_WINDOW) {
    contactRateMap.set(ip, { count: 1, start: now })
    return true
  }
  if (entry.count >= CONTACT_LIMIT) return false
  entry.count++
  contactRateMap.set(ip, entry)
  return true
}

function sanitize(str, maxLen = 500) {
  if (typeof str !== 'string') return ''
  return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F<>]/g, '').trim().slice(0, maxLen)
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')

  if (!mismoSitio(req)) {
    return res.status(403).json({ error: 'Origen no permitido' })
  }

  const { nombre, whatsapp, email, negocio, mensaje, website } = req.body || {}

  // Honeypot — campo oculto que solo bots llenan
  if (website) {
    return res.status(200).json({ ok: true }) // silenciar bots
  }

  const cleanNombre = sanitize(nombre, 100)
  const cleanEmail  = sanitize(email, 254)
  const cleanNeg    = sanitize(negocio, 200)
  const cleanMsg    = sanitize(mensaje, 1000)
  const numero      = leerWhatsapp(whatsapp)

  if (cleanNombre.length < 2) {
    return res.status(400).json({ error: 'Escribe tu nombre.' })
  }
  if (!numero) {
    return res.status(400).json({ error: 'Revisa tu WhatsApp: deben ser 10 dígitos.' })
  }
  if (cleanEmail && !isValidEmail(cleanEmail)) {
    return res.status(400).json({ error: 'Revisa tu correo o déjalo vacío.' })
  }

  // Se cuenta aquí para que un dato mal escrito no gaste los intentos
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown'
  if (!checkContactRate(ip)) {
    return res.status(429).json({ error: 'Demasiados envíos. Intenta en 5 minutos.' })
  }

  // Si Make no confirma, la página lo dice y ofrece WhatsApp: nunca un «recibido» en falso
  try {
    await avisarAMake({
      nombre: cleanNombre,
      whatsapp: numero,
      email: cleanEmail,
      resumen: `Negocio: ${cleanNeg || 'no lo escribió'}\nMensaje: ${cleanMsg || 'no lo escribió'}`,
      fuente: 'cognitiamx.com (formulario)',
    })
  } catch (err) {
    console.error('[contact.js]', err.message)
    return res.status(502).json({ error: 'No pudimos recibir tu mensaje.' })
  }

  return res.status(200).json({ ok: true })
}
