import { mismoSitio } from '../server/comun.js'
import { INSTRUCCIONES } from '../server/chat-instrucciones.js'

// El modelo, el largo de la respuesta y las instrucciones se deciden aquí. Lo que mande el
// navegador, aparte de la conversación, se ignora.
const MODELO = 'claude-haiku-4-5'
const MAX_TOKENS = 400

// Rate limiting en memoria (se resetea por cada instancia serverless)
const rateMap = new Map()
const RATE_LIMIT = 10      // máx requests
const RATE_WINDOW = 60000  // por minuto (ms)

function checkRateLimit(ip) {
  const now = Date.now()
  const entry = rateMap.get(ip) || { count: 0, start: now }
  if (now - entry.start > RATE_WINDOW) {
    rateMap.set(ip, { count: 1, start: now })
    return true
  }
  if (entry.count >= RATE_LIMIT) return false
  entry.count++
  rateMap.set(ip, entry)
  return true
}

function sanitizeText(str, maxLen = 2000) {
  if (typeof str !== 'string') return ''
  // Eliminar caracteres de control y limitar longitud
  return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').slice(0, maxLen)
}

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return false
  if (messages.length > 20) return false  // máx historial
  // El último turno es de la persona. Si fuera del asistente, el modelo lo tomaría como el
  // inicio de su propia respuesta y cualquiera podría dictársela.
  if (messages[messages.length - 1]?.role !== 'user') return false
  return messages.every(m =>
    m && typeof m === 'object' &&
    ['user', 'assistant'].includes(m.role) &&
    typeof m.content === 'string' &&
    m.content.length <= 2000
  )
}

export default async function handler(req, res) {
  // Solo POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Headers de seguridad
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')

  if (!mismoSitio(req)) {
    return res.status(403).json({ error: 'Origen no permitido' })
  }

  // Rate limiting por IP
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'Demasiadas solicitudes. Intenta en un minuto.' })
  }

  // Verificar API key
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    return res.status(500).json({ error: 'Servicio no disponible' })
  }

  // Validar Content-Type
  if (!req.headers['content-type']?.includes('application/json')) {
    return res.status(400).json({ error: 'Content-Type inválido' })
  }

  const { messages } = req.body || {}

  // Validar y sanitizar mensajes
  if (!validateMessages(messages)) {
    return res.status(400).json({ error: 'Mensajes inválidos' })
  }

  const cleanMessages = messages.map(m => ({
    role: m.role,
    content: sanitizeText(m.content),
  }))

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: MODELO,
        max_tokens: MAX_TOKENS,
        system: INSTRUCCIONES,
        messages: cleanMessages,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Anthropic API error:', response.status, JSON.stringify(data))
      const status = response.status === 429 ? 429 : 502
      return res.status(status).json({ error: 'Error al procesar tu mensaje' })
    }

    // Solo sale el texto, en la misma forma que ya lee el chat
    const texto = data.content?.find(b => b.type === 'text')?.text || ''
    return res.status(200).json({ content: [{ type: 'text', text: texto }] })
  } catch {
    return res.status(502).json({ error: 'Error de conexión. Intenta de nuevo.' })
  }
}
