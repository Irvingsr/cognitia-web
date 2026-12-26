// Datos de contacto de Cognitia — fuente única.
// Cambiar aquí actualiza cabecera, pie, contacto, blog y chat a la vez.

/** Como se muestra al usuario. */
export const TELEFONO_DISPLAY = '+52 985 251 4602'

/** Para enlaces tel: — formato E.164. */
export const TELEFONO_E164 = '+529852514602'

/** Para wa.me — código de país + 10 dígitos, sin signos. */
export const WHATSAPP_NUMERO = '529852514602'

const SALUDO = 'Hola Irving, vengo de cognitiamx.com y quiero saber más'

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(SALUDO)}`

/** Enlace de WhatsApp con un mensaje propio. */
export function whatsappCon(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`
}

export const EMAIL = 'irvingsr@cognitiamx.com'

/** Ciudad base. Debe coincidir con la ficha de Google y con el schema de index.html. */
export const UBICACION = 'Comalcalco, Tabasco'

/**
 * Dónde se ofrece la visita gratis de 30 minutos. Son los mismos seis lugares en la ficha de
 * Google, el chat (server/chat-instrucciones.js), el asistente de WhatsApp y el schema de
 * index.html, que además lleva Playa del Carmen y México porque ahí se atiende por videollamada.
 * Si cambia uno, cambian todos.
 */
export const ZONA_VISITA = ['Comalcalco', 'Cárdenas', 'Cunduacán', 'Huimanguillo', 'Paraíso', 'Villahermosa']
export const ZONA_TEXTO = `${ZONA_VISITA.slice(0, -1).join(', ')} y ${ZONA_VISITA.slice(-1)}`

/**
 * Botones que piden la visita o la videollamada: el mensaje ya va escrito y la persona solo
 * llena tres renglones. En la visita, el día va incluido a propósito: con él, el asistente de
 * WhatsApp le avisa a Irving en cuanto llega el mensaje (13 de 13 ensayos, 24 y 25-dic-2026); sin
 * él casi siempre lo pregunta antes (6 de 8). «Uno o dos días» porque a Cárdenas, Huimanguillo y
 * Villahermosa el camino es más largo y con dos opciones es más fácil coincidir.
 */
const pedir = (que, ultimo = 'Mi municipio y uno o dos días que me acomodan: ') =>
  whatsappCon(
    [
      `Hola, Irving. Quiero ${que}.`,
      'Mi nombre: ',
      'Mi negocio y a qué se dedica: ',
      ultimo,
    ].join('\n')
  )
export const VISITA_URL = pedir('mi visita gratis de 30 minutos')
/** Desde /villahermosa: esa página pide dos opciones de día porque el camino es más largo. */
export const VISITA_VILLAHERMOSA_URL = pedir('mi visita gratis de 30 minutos en Villahermosa', 'Dos días que me acomodan: ')
/** Desde /google-maps-y-pagina-web. */
export const VISITA_GOOGLE_URL = pedir('mi visita gratis de 30 minutos para revisar cómo sale mi negocio en Google')
/** Desde el artículo del CRM. */
export const VISITA_CRM_URL = pedir('mi visita gratis de 30 minutos para ver si me hace falta un CRM')
/**
 * Fuera de la zona de visita: el asistente aparta la videollamada en el mismo WhatsApp. Lleva la
 * ciudad porque de ella depende la hora: Quintana Roo va una hora adelante de Tabasco.
 */
export const LLAMADA_URL = pedir('la videollamada gratis de 30 minutos', 'Mi ciudad: ')

/**
 * Datos legales: nombre y domicilio fiscal tal como los trae la Constancia de
 * Situación Fiscal del SAT. Los usan el Aviso de Privacidad y los Términos.
 * Meta los cruza con esa constancia al verificar el negocio: deben decir
 * exactamente las mismas palabras. No los cambies sin una constancia nueva.
 */
export const NOMBRE_LEGAL = 'Irving Esteban de los Santos Reyes'
export const DOMICILIO_FISCAL =
  'Calle 27 de Febrero sin número exterior, colonia Centro, localidad Aldama, municipio de Comalcalco, Tabasco, C.P. 86640, México'

/**
 * Redes sociales. `de`: 'negocio' = perfiles de Cognitia (van al sameAs del negocio
 * en index.html); 'fundador' = perfiles personales de Irving (van al sameAs del founder).
 * Si cambias una URL aquí, cámbiala también en el schema de index.html.
 */
export const REDES = [
  { nombre: 'Facebook',  url: 'https://www.facebook.com/profile.php?id=61584788294091', de: 'negocio' },
  { nombre: 'Instagram', url: 'https://www.instagram.com/cognitia_mx/', de: 'negocio' },
  { nombre: 'X',         url: 'https://x.com/cognitiamx', de: 'negocio' },
  { nombre: 'LinkedIn',  url: 'https://www.linkedin.com/in/irving-de-los-santos-reyes-496a1938/', de: 'fundador' },
  { nombre: 'YouTube',   url: 'https://www.youtube.com/@IrvingdelosSantosReyes', de: 'fundador' },
]
