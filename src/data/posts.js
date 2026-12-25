// Índice de posts del blog de Cognitia
// Para agregar un nuevo post:
// 1. Crea el archivo en src/posts/[slug].jsx
// 2. Agrega un registro aquí con los metadatos
// 3. El post aparece automáticamente en /blog
// `updated` = última vez que cambió el contenido. Alimenta el lastmod del sitemap
// y el dateModified del schema; si no existe, se usa `date`.

export const posts = [
  {
    slug: 'clinica-dental-consultas-whatsapp',
    title: 'Clínicas dentales: dónde se pierden las consultas que llegan por WhatsApp',
    excerpt: 'Antes de invertir en otra herramienta, revisa una semana de consultas. Así encuentras en qué paso se pierden las citas de tu clínica y qué conviene ajustar primero.',
    date: '2026-09-29',
    category: 'Clínicas',
    readTime: '5 min',
    author: 'Irving de los Santos',
  },
  {
    slug: 'ia-agencias-inmobiliarias-riviera-maya',
    title: 'Inmobiliarias de la Riviera Maya: dónde se pierden los prospectos',
    excerpt: 'Quien no recibe respuesta pronto le escribe a la siguiente agencia. Estas son las tres áreas donde más prospectos se pierden y qué puedes ordenar en cada una.',
    date: '2026-06-07',
    category: 'Real Estate',
    readTime: '5 min',
    updated: '2026-12-24',
    author: 'Irving de los Santos',
  },
  {
    slug: 'que-es-un-agente-de-ia',
    title: '¿Qué es un agente digital y cómo puede trabajar en tu negocio?',
    excerpt: 'Sin tecnicismos: qué son los agentes digitales, cómo funcionan y por qué un negocio como el tuyo ya puede usarlos hoy — sin contratar a nadie nuevo.',
    date: '2026-05-26',
    category: 'Fundamentos',
    readTime: '5 min',
    updated: '2026-12-24',
    author: 'Irving de los Santos',
  },
  {
    slug: 'automatizar-whatsapp-negocio',
    title: '5 conversaciones de WhatsApp que tu negocio puede automatizar esta semana',
    excerpt: 'Muchos de los mensajes que contesta tu equipo son siempre los mismos. Estos son cinco de los más comunes y cómo se pueden resolver sin que tú intervengas.',
    date: '2026-05-26',
    category: 'Casos prácticos',
    readTime: '4 min',
    updated: '2026-12-24',
    author: 'Irving de los Santos',
  },
]

export function getPost(slug) {
  return posts.find(p => p.slug === slug)
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  })
}
