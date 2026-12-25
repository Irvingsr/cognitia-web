/**
 * /api/lead.js — Cognitia Lead Capture
 * Recibe datos de un lead desde el ChatWidget y los reenvía a Make.com
 */

import { mismoSitio, leerWhatsapp, avisarAMake } from '../server/comun.js'

// Rate limiting simple por IP
const rateLimitMap = new Map()
const RATE_LIMIT = 3       // máximo 3 leads por IP
const RATE_WINDOW = 60 * 60 * 1000  // en 1 hora

function checkRateLimit(ip) {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now - entry.firstRequest > RATE_WINDOW) {
    rateLimitMap.set(ip, { count: 1, firstRequest: now })
    return true
  }
  if (entry.count >= RATE_LIMIT) return false
  entry.count++
  return true
}

function sanitize(str, maxLen = 200) {
  if (typeof str !== 'string') return ''
  return str.trim().slice(0, maxLen).replace(/[<>]/g, '')
}

/**
 * Genera un resumen del lead con IA (Claude Haiku), a partir de la conversación.
 * Extrae Negocio / Dolor / Interés / Sector / Ciudad en líneas limpias.
 * Si algo falla (sin API key, API caída, timeout) devuelve null y el caller
 * usa un respaldo de texto crudo — un lead NUNCA se pierde por culpa del resumen.
 */
async function generarResumen(conversacion) {
  if (conversacion.length === 0) return null

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return null

  // Transcript legible de la conversación (un solo bloque). Si es larga se queda el final, que
  // es donde la persona dice qué quiere.
  const transcript = conversacion
    .map(m => `${m.role === 'user' ? 'Cliente' : 'Asesor'}: ${m.content}`)
    .join('\n')
    .slice(-3500)

  const system = `Eres un analista de leads de Cognitia, una consultoría en automatización de procesos. A partir de la conversación entre un Cliente y el Asesor virtual del sitio, redacta un resumen del lead en español, en texto plano, máximo 5 líneas, sin relleno ni saludos. Usa EXACTAMENTE este formato:
Negocio: <qué negocio tiene el cliente, o "no especificado">
Dolor: <el problema u operación que le cuesta, o "no especificado">
Interés: <qué busca o qué tan caliente está el lead>
Sector: <comercio / clínicas / servicios / inmobiliario / otro, e interés ALTO/MEDIO/BAJO>
Ciudad: <la que mencione, o "no especificada">
Si la conversación es muy corta o vaga, infiere con prudencia y marca lo que falte como "no especificado". No inventes datos.`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5',
        max_tokens: 200,
        system,
        messages: [{ role: 'user', content: `Conversación:\n\n${transcript}` }],
      }),
      signal: AbortSignal.timeout(6000),
    })

    if (!response.ok) {
      console.error('[lead.js] generarResumen: Anthropic respondió', response.status)
      return null
    }

    const data = await response.json()
    const texto = data?.content?.[0]?.text
    return typeof texto === 'string' && texto.trim() ? texto.trim() : null
  } catch (err) {
    console.error('[lead.js] generarResumen falló:', err)
    return null
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (!mismoSitio(req)) return res.status(403).json({ error: 'Origen no permitido' })

  const { nombre, whatsapp, email, fuente } = req.body || {}
  const conversacion = Array.isArray(req.body?.conversacion)
    ? req.body.conversacion.filter(m => typeof m?.content === 'string').slice(-40)
    : []

  // Validación básica
  const cleanNombre = sanitize(nombre, 100)
  const numero = leerWhatsapp(whatsapp)
  if (!cleanNombre || !numero) {
    return res.status(400).json({ error: 'Revisa tu nombre y tu WhatsApp (10 dígitos).' })
  }

  // Rate limit. Se cuenta aquí para que un dato mal escrito no gaste los intentos
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'Demasiadas solicitudes. Intenta más tarde.' })
  }

  // Resumen del lead con IA. Si falla, respaldo = último mensaje crudo (lo de antes).
  const resumenIA = await generarResumen(conversacion)
  const resumenRespaldo = conversacion.length > 0
    ? `"${sanitize(conversacion.filter(m => m.role === 'user').slice(-1)[0]?.content || '', 200)}"`
    : 'Sin mensajes previos'

  try {
    await avisarAMake({
      nombre: cleanNombre,
      whatsapp: numero,
      email: sanitize(email || '', 150),
      conversacion: conversacion.slice(-6).map(m => ({
        rol: m.role === 'user' ? 'Cliente' : 'Asistente',
        mensaje: sanitize(m.content, 300),
      })),
      resumen: resumenIA ? sanitize(resumenIA, 600) : resumenRespaldo,
      fuente: sanitize(fuente || 'cognitiamx.com', 100),
    })
  } catch (err) {
    console.error('[lead.js]', err.message)
    return res.status(502).json({ error: 'No pudimos recibir tus datos.' })
  }

  return res.status(200).json({ ok: true })
}
