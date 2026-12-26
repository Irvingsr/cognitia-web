import { LLAMADA_URL, VISITA_CRM_URL, VISITA_GOOGLE_URL, whatsappCon } from './contacto'

// Índice de posts del blog de Cognitia
// Para agregar un nuevo post:
// 1. Crea el archivo en src/posts/[slug].jsx
// 2. Agrega un registro aquí con los metadatos
// 3. El post aparece automáticamente en /blog
// `updated` = última vez que cambió el contenido. Alimenta el lastmod del sitemap
// y el dateModified del schema; si no existe, se usa `date`.
// `seoTitle` = título para Google cuando el del artículo pasa de 60 caracteres con « | Cognitia».
// `cierre` = invitación propia al final del artículo; si no trae, sale la general de BlogPost.jsx.
// `cierre.videollamada` = enlace para quien lee desde otra ciudad. Va cuando el botón pide la visita.

export const posts = [
  {
    slug: 'poner-negocio-en-google-maps',
    title: 'Cómo poner tu negocio en Google Maps desde tu celular',
    seoTitle: 'Cómo poner tu negocio en Google Maps',
    excerpt: 'Paso a paso para crear o recuperar tu ficha de Google, verificarla y dejarla completa. Es gratis y se hace desde el celular.',
    date: '2026-12-25',
    category: 'Google Maps',
    readTime: '6 min',
    author: 'Irving de los Santos',
    cierre: {
      rotulo: '¿Prefieres que lo veamos juntos?',
      titulo: 'Te digo qué corregir primero en tu ficha, sin costo',
      texto: 'Vemos juntos tu ficha y lo que sale cuando alguien busca lo que vendes. Son 30 minutos: en Comalcalco, la Chontalpa y Villahermosa voy a tu negocio; en el resto de México lo vemos por videollamada.',
      boton: 'Pedir mi visita gratis',
      whatsapp: VISITA_GOOGLE_URL,
      videollamada: LLAMADA_URL,
      enlace: 'Ver qué incluye',
      ruta: '/google-maps-y-pagina-web',
    },
  },
  {
    slug: 'crm-para-whatsapp',
    title: 'CRM para WhatsApp: cuándo le conviene a tu negocio',
    seoTitle: 'CRM para WhatsApp: cuándo conviene a tu negocio',
    excerpt: 'Una prueba con diez conversaciones para saber si ya te hace falta, cuándo basta con una hoja compartida y qué preguntar antes de contratar.',
    date: '2026-12-25',
    category: 'WhatsApp',
    readTime: '5 min',
    author: 'Irving de los Santos',
    cierre: {
      rotulo: '¿Cada quien te contestó algo distinto?',
      titulo: 'Vemos si te hace falta un CRM, sin costo',
      texto: 'Revisamos el caso de un cliente al que atendieron por lo menos dos personas de tu equipo. Son 30 minutos: en Villahermosa, Comalcalco y la Chontalpa voy a tu negocio; en el resto de México lo vemos por videollamada.',
      boton: 'Pedir mi visita gratis',
      whatsapp: VISITA_CRM_URL,
      videollamada: LLAMADA_URL,
      enlace: 'Ver la visita en Villahermosa',
      ruta: '/villahermosa',
    },
  },
  {
    slug: 'clinica-dental-consultas-whatsapp',
    title: 'Clínicas dentales: dónde se pierden las consultas que llegan por WhatsApp',
    excerpt: 'Antes de invertir en otra herramienta, revisa una semana de consultas. Así encuentras en qué paso se pierden las citas de tu clínica y qué conviene ajustar primero.',
    date: '2026-09-29',
    category: 'Clínicas',
    readTime: '3 min',
    author: 'Irving de los Santos',
  },
  {
    slug: 'ia-agencias-inmobiliarias-riviera-maya',
    title: 'Inmobiliarias de la Riviera Maya: dónde se pierden los prospectos',
    excerpt: 'Quien no recibe respuesta pronto le escribe a la siguiente agencia. Estas son las tres áreas donde más prospectos se pierden y qué puedes ordenar en cada una.',
    date: '2026-06-07',
    category: 'Inmobiliarias',
    readTime: '3 min',
    updated: '2026-12-25',
    author: 'Irving de los Santos',
    cierre: {
      rotulo: '¿Te pasa en tu agencia?',
      titulo: 'Revisamos el caso de un prospecto en 30 minutos, sin costo',
      texto: 'Me cuentas qué pasó y te digo qué arreglaría primero. Lo vemos por videollamada. Si tu agencia está en Playa del Carmen y hace falta que vaya, te digo antes si se cobra.',
      boton: 'Escríbeme por WhatsApp',
      whatsapp: whatsappCon('Hola, Irving. Leí tu artículo sobre inmobiliarias y quiero revisar el caso de un prospecto de mi agencia.'),
      enlace: 'Ver cómo agendar',
      ruta: '/contacto',
    },
  },
  {
    slug: 'que-es-un-agente-de-ia',
    title: '¿Qué es un agente digital y cómo puede trabajar en tu negocio?',
    excerpt: 'Sin tecnicismos: qué son los agentes digitales, cómo funcionan y por qué un negocio como el tuyo ya puede usarlos hoy — sin contratar a nadie nuevo.',
    date: '2026-05-26',
    category: 'Fundamentos',
    readTime: '2 min',
    updated: '2026-12-25',
    author: 'Irving de los Santos',
  },
  {
    slug: 'automatizar-whatsapp-negocio',
    title: '5 conversaciones de WhatsApp que tu negocio puede automatizar',
    excerpt: 'Muchos de los mensajes que contesta tu equipo son siempre los mismos. Estos son cinco de los más comunes y qué parte puede contestar un programa.',
    date: '2026-05-26',
    category: 'Casos prácticos',
    readTime: '2 min',
    updated: '2026-12-25',
    author: 'Irving de los Santos',
  },
]

export function getPost(slug) {
  return posts.find(p => p.slug === slug)
}

/** Título de la pestaña y de los buscadores. Lo usan BlogPost.jsx y el prerender. */
export const tituloSeo = post => `${post.seoTitle || post.title} | Cognitia`

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  })
}
