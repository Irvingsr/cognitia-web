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
export const UBICACION = 'Playa del Carmen, Q. Roo'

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
