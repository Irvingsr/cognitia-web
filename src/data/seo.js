// Fuente única de metadata por ruta.
// El componente <Seo> la aplica en cliente y el prerender la hornea en el HTML inicial.
// Cualquier cambio de title/description/canonical se hace AQUÍ, no en las páginas.

// Host canónico. Es `www` porque el dominio en Vercel redirige apex -> www a nivel
// de dominio; declarar el apex aquí apuntaría el canonical a una URL que redirige.
// Si algún día se invierte ese redirect en el panel, basta cambiar esta constante.
export const SITE_URL = 'https://www.cognitiamx.com'
export const SITE_NAME = 'Cognitia'
// La marca ?v= obliga a WhatsApp, Facebook y LinkedIn a pedir la imagen otra vez (la guardan por
// dirección). Al cambiar public/og-image.jpg, subir el número aquí y en index.html.
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg?v=2`

/** Construye una URL absoluta y canónica a partir de una ruta. */
export function absoluteUrl(path = '/') {
  if (path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export const seo = {
  '/': {
    title: 'Consultoría en automatización en Playa del Carmen | Cognitia',
    description:
      'Que ningún cliente se te pierda por responder tarde o por olvidar un seguimiento. Diagnóstico y automatización de procesos para negocios en Playa del Carmen.',
  },
  '/diagnostico': {
    title: 'Diagnóstico de procesos para tu negocio | Cognitia',
    description:
      'Analizamos tu operación y te entregamos prioridades, oportunidades y un plan de 30/60/90 días antes de que inviertas en herramientas o software.',
  },
  '/scorecard': {
    title: 'Evaluación gratuita de tus procesos | Cognitia',
    description:
      'Responde unas preguntas y descubre en qué punto está tu negocio. Es una evaluación inicial: no sustituye al Diagnóstico Estratégico Cognitia.',
  },
  '/servicios': {
    title: 'Automatización de procesos y seguimiento comercial | Cognitia',
    description:
      'Diagnóstico, estrategia, implementación y adopción. Automatizamos solo lo que el diagnóstico justifica, no lo que está de moda.',
  },
  '/contacto': {
    title: 'Contacta a Cognitia | Consultoría en automatización de procesos',
    description:
      'Cuéntanos qué quieres mejorar en tu negocio. Respondemos por WhatsApp o correo y te decimos si podemos ayudarte.',
  },
  '/calculadora': {
    title: 'Calculadora ROI de automatización | Cognitia',
    description:
      'Estima de forma orientativa cuánto tiempo y cuántas oportunidades podrías estar perdiendo hoy. Punto de partida, no diagnóstico.',
  },
  '/blog': {
    title: 'Blog de automatización de procesos para negocios | Cognitia',
    description:
      'Artículos prácticos sobre automatización, seguimiento comercial y procesos, escritos sin tecnicismos para dueños de negocio.',
  },
  '/privacidad': {
    title: 'Aviso de Privacidad | Cognitia',
    description:
      'Qué datos personales recaba Cognitia, para qué los usa, con quién se comparten y cómo ejercer tus derechos ARCO.',
  },
  '/terminos': {
    title: 'Términos y Condiciones | Cognitia',
    description:
      'Quién opera este sitio, cómo se usan sus herramientas orientativas y cómo se contratan los servicios de Cognitia.',
  },
  '/manifiesto': {
    title: 'Manifiesto | Cognitia',
    description:
      'En qué creemos y cómo trabajamos con los negocios que acompañamos.',
  },
  // Página de zona, publicada el 20-dic-2026. Para volver a cerrarla basta agregar
  // `noindex: true` a esta entrada: sale sola de buscadores, del sitemap, de llms.txt
  // y del pie del sitio (lo aplican Seo.jsx, prerender.mjs y TallerFoot.jsx).
  // `image`/`imageAlt`: imagen propia al compartir el enlace. `updated`: fecha real del
  // último cambio de contenido; va al sitemap y a los datos estructurados.
  '/comalcalco': {
    title: 'Consultoría de negocios en Comalcalco, Tabasco | Cognitia',
    description:
      'Consultoría de negocios en Comalcalco, Tabasco. Te visito para revisar con tu equipo qué clientes siguen esperando respuesta. Primera conversación gratis.',
    image: `${SITE_URL}/og-comalcalco.jpg`,
    imageAlt: 'Cognitia: consultoría de negocios en Comalcalco, Tabasco',
    updated: '2026-12-20',
  },
}

/** Metadata de una ruta. Si no está registrada, devuelve la del Home. */
export function seoFor(path) {
  return seo[path] || seo['/']
}
