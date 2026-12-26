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
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg?v=3`

/** Construye una URL absoluta y canónica a partir de una ruta. */
export function absoluteUrl(path = '/') {
  if (path === '/') return `${SITE_URL}/`
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

export const seo = {
  '/': {
    title: 'Consultoría en automatización en Playa del Carmen | Cognitia',
    description:
      'Que ningún cliente se te vaya por contestar tarde o por olvidar un seguimiento. Consultoría en automatización para negocios en Playa del Carmen y Tabasco.',
  },
  '/diagnostico': {
    title: 'Diagnóstico de procesos para tu negocio | Cognitia',
    description:
      'Analizamos tu operación y te entregamos prioridades, oportunidades y un plan de 30/60/90 días antes de que inviertas en herramientas o software.',
  },
  '/scorecard': {
    title: 'Evaluación gratuita de tus procesos | Cognitia',
    description:
      'Marca lo que pasa en tu negocio y mira por dónde empezar, en dos minutos. Es una evaluación inicial: no sustituye al Diagnóstico Estratégico.',
  },
  '/servicios': {
    title: 'Automatización de procesos y seguimiento comercial | Cognitia',
    description:
      'Diagnóstico, automatización, capacitación y ficha de Google para tu negocio. Implementamos solo lo que te hace falta, no lo que está de moda.',
  },
  '/contacto': {
    title: 'Contacta a Cognitia | Consultoría en automatización de procesos',
    description:
      'Cuéntame qué se atora en tu negocio. Escríbeme por WhatsApp o pide 30 minutos sin costo: visita en la Chontalpa y Villahermosa, o videollamada.',
  },
  '/calculadora': {
    title: 'Calculadora de tareas repetitivas para tu negocio | Cognitia',
    description:
      'Calcula cuánto tiempo y dinero se van en tareas repetitivas con los números de tu negocio. Es un punto de partida, no un diagnóstico.',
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
      'Consultoría de negocios en Comalcalco, Tabasco. Te visito 30 minutos en tu negocio, gratis, y te digo qué arreglar primero para no perder clientes.',
    image: `${SITE_URL}/og-comalcalco.jpg?v=2`,
    imageAlt: 'Cognitia: consultoría de negocios en Comalcalco, Tabasco',
    updated: '2026-12-25',
  },
  // No se hace una página por municipio: Google trata como abuso las páginas casi iguales
  // para cada ciudad. Villahermosa tiene la suya porque habla de otro problema (varias
  // personas que atienden al mismo cliente). Otra ciudad, solo con un caso real de ahí.
  '/villahermosa': {
    title: 'Consultoría de negocios en Villahermosa, Tabasco | Cognitia',
    description:
      'Consultoría de negocios en Villahermosa. Te visito 30 minutos, sin costo, y vemos si tu equipo necesita un CRM para WhatsApp o basta con ordenarse.',
    image: `${SITE_URL}/og-villahermosa.jpg`,
    imageAlt: 'Cognitia: consultoría de negocios en Villahermosa, Tabasco',
    updated: '2026-12-25',
  },
  '/google-maps-y-pagina-web': {
    title: 'Google Maps y página web para negocios en Tabasco | Cognitia',
    description:
      'Tu ficha de Google completa, reseñas de tus clientes y una página web que lleva a WhatsApp. Visita gratis en Comalcalco, Villahermosa y la Chontalpa.',
    image: `${SITE_URL}/og-google-maps.jpg`,
    imageAlt: 'Cognitia: Google Maps y página web para negocios en Tabasco',
    updated: '2026-12-25',
  },
}

/** Metadata de una ruta. Si no está registrada, devuelve la del Home. */
export function seoFor(path) {
  return seo[path] || seo['/']
}
