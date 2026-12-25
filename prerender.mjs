/**
 * Prerender estático post-build.
 *
 * Por qué: el sitio es una SPA. Sin esto, el HTML servido es un shell vacío y todo
 * crawler queda obligado a depender del renderizado JavaScript. Google lo ejecuta,
 * pero no debemos asumir esa capacidad en el resto de crawlers ni en los motores de
 * respuesta. Este script hornea el HTML final de cada ruta —contenido, H1, title,
 * description y canonical autorreferencial— en archivos estáticos.
 *
 * Cómo: renderiza la app con react-dom/server (sin navegador, para que funcione
 * igual en local y en el build de Vercel) e inyecta el resultado y su metadata en
 * la plantilla generada por Vite.
 *
 * Uso: npm run build (se ejecuta solo, después de `vite build`).
 */
import { createServer } from 'vite'
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST = join(__dirname, 'dist')

/** Rutas estáticas. Debe coincidir con las de src/App.jsx. */
const STATIC_ROUTES = [
  '/',
  '/servicios',
  '/diagnostico',
  '/scorecard',
  '/calculadora',
  '/manifiesto',
  '/contacto',
  '/blog',
  '/privacidad',
  '/terminos',
  '/comalcalco',
  '/villahermosa',
  '/google-maps-y-pagina-web',
]

const ROBOTS_INDEX = '<meta name="robots" content="index, follow">'
const ROBOTS_NOINDEX = '<meta name="robots" content="noindex, follow">'

/** Escapa texto que va dentro de un atributo HTML. */
function attr(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** Escapa texto que va dentro de un nodo HTML. */
function text(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** Sustituye en la plantilla la metadata por la de esta ruta. */
function applyMeta(template, meta) {
  let base = template
  // Imagen al compartir: solo se toca si la ruta trae la suya; si no, queda la del sitio.
  if (meta.image) {
    const alt = meta.imageAlt ? `\n    <meta property="og:image:alt" content="${attr(meta.imageAlt)}">` : ''
    if (!/<meta property="og:image"\s+content="[^"]*">/.test(base)) throw new Error('no se encontró la etiqueta og:image')
    base = base
      .replace(/<meta property="og:image"\s+content="[^"]*">/, `<meta property="og:image" content="${attr(meta.image)}">${alt}`)
      .replace(/<meta name="twitter:image"\s+content="[^"]*">/, `<meta name="twitter:image" content="${attr(meta.image)}">`)
  }
  return base
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${text(meta.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${attr(meta.description)}">`
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${attr(meta.canonical)}" />`
    )
    .replace(
      /<meta property="og:type"\s+content="[^"]*">/,
      `<meta property="og:type" content="${attr(meta.type)}">`
    )
    .replace(
      /<meta property="og:url"\s+content="[^"]*">/,
      `<meta property="og:url" content="${attr(meta.canonical)}">`
    )
    .replace(
      /<meta property="og:title"\s+content="[^"]*">/,
      `<meta property="og:title" content="${attr(meta.title)}">`
    )
    .replace(
      /<meta property="og:description"\s+content="[^"]*">/,
      `<meta property="og:description" content="${attr(meta.description)}">`
    )
    .replace(
      /<meta name="twitter:title"\s+content="[^"]*">/,
      `<meta name="twitter:title" content="${attr(meta.title)}">`
    )
    .replace(
      /<meta name="twitter:description"\s+content="[^"]*">/,
      `<meta name="twitter:description" content="${attr(meta.description)}">`
    )
}

/** Ubicación del archivo de una ruta dentro de dist/. */
function outputPath(route) {
  if (route === '/') return join(DIST, 'index.html')
  return join(DIST, route.slice(1), 'index.html')
}

async function run() {
  const template = await readFile(join(DIST, 'index.html'), 'utf8')

  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })

  const { render, getMeta } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const { posts } = await vite.ssrLoadModule('/src/data/posts.js')
  const { SITE_URL, seoFor, absoluteUrl } = await vite.ssrLoadModule('/src/data/seo.js')
  const contacto = await vite.ssrLoadModule('/src/data/contacto.js')

  const routes = [...STATIC_ROUTES, ...posts.map(p => `/blog/${p.slug}`)]
  console.log(`\nPrerender · ${routes.length} rutas\n`)

  let failed = 0

  for (const route of routes) {
    try {
      const appHtml = render(route)
      const meta = getMeta(route)
      // `data-ruta` le dice a src/main.jsx que este HTML es el de esta ruta y puede
      // adoptarlo (hidratar). El 404 no lo lleva: ahí el navegador dibuja desde cero.
      let html = applyMeta(template, meta).replace(
        '<div id="root"></div>',
        `<div id="root" data-ruta="${attr(route)}">${appHtml}</div>`
      )

      // Ruta en prueba (noindex en seo.js): se hornea ya cerrada a buscadores.
      // Si la etiqueta no está, se detiene el build antes que publicarla abierta.
      if (meta.noindex) {
        if (!html.includes(ROBOTS_INDEX)) throw new Error('no se encontró la etiqueta robots para marcarla noindex')
        html = html.replace(ROBOTS_INDEX, ROBOTS_NOINDEX)
      }

      const file = outputPath(route)
      await mkdir(dirname(file), { recursive: true })
      await writeFile(file, html, 'utf8')
      console.log(`  ✓ ${route.padEnd(42)} ${String(html.length).padStart(7)} B`)
    } catch (err) {
      failed++
      console.error(`  ✗ ${route} — ${err.message.split('\n')[0]}`)
      if (process.env.PRERENDER_DEBUG) console.error(err.stack)
    }
  }

  // 404: Vercel lo sirve con status 404 ante cualquier ruta no encontrada.
  try {
    const appHtml = render('/__404__')
    const html = applyMeta(template, {
      title: 'Página no encontrada | Cognitia',
      description: 'La página que buscas no existe o cambió de lugar.',
      canonical: `${SITE_URL}/`,
      type: 'website',
    })
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
      .replace(ROBOTS_INDEX, ROBOTS_NOINDEX)

    await writeFile(join(DIST, '404.html'), html, 'utf8')
    console.log(`  ✓ ${'404.html'.padEnd(42)} ${String(html.length).padStart(7)} B`)
  } catch (err) {
    failed++
    console.error(`  ✗ 404.html — ${err.message.split('\n')[0]}`)
  }

  // Sitemap generado desde la MISMA lista de rutas que se prerenderiza.
  // Asi no puede desincronizarse ni listar URLs que redirigen o devuelven 404.
  const priority = route => (route === '/' ? '1.0' : route.startsWith('/blog/') ? '0.6' : '0.8')
  // lastmod solo donde hay una fecha real de cambio (los posts). Poner la fecha del
  // build en todas las rutas la volvería falsa, y Google ignora lastmod poco confiable.
  const lastmod = route => {
    const post = posts.find(p => `/blog/${p.slug}` === route)
    if (post) return `    <lastmod>${post.updated || post.date}</lastmod>`
    // Páginas fijas: solo si seo.js declara su fecha real (`updated`).
    const fecha = STATIC_ROUTES.includes(route) && seoFor(route).updated
    return fecha ? `    <lastmod>${fecha}</lastmod>` : null
  }
  // Las rutas en prueba (noindex) no entran al sitemap.
  const indexables = routes.filter(route => !getMeta(route).noindex)
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...indexables.map(route =>
      [
        '  <url>',
        `    <loc>${SITE_URL}${route === '/' ? '/' : route}</loc>`,
        lastmod(route),
        `    <priority>${priority(route)}</priority>`,
        '  </url>',
      ].filter(Boolean).join('\n')
    ),
    '</urlset>',
    '',
  ].join('\n')
  await writeFile(join(DIST, 'sitemap.xml'), sitemap, 'utf8')
  console.log(`  ✓ ${'sitemap.xml'.padEnd(42)} ${String(indexables.length).padStart(7)} URLs`)

  // llms.txt (formato llmstxt.org): resumen del sitio para asistentes y motores de
  // respuesta. Se genera de las mismas fuentes que las páginas (seo.js, posts.js,
  // contacto.js), así un post nuevo aparece solo y nada queda desincronizado.
  const pagina = (nombre, route) => `- [${nombre}](${absoluteUrl(route)}): ${seoFor(route).description}`
  const llms = [
    '# Cognitia',
    '',
    `> Consultoría en automatización de procesos para negocios, con sede en ${contacto.UBICACION}`,
    '> (México). Revisa dónde un negocio pierde clientes y tiempo, e implementa solo lo que le hace',
    '> falta. Si hay que revisar toda la operación, empieza por un Diagnóstico Estratégico con su',
    '> metodología, el Índice de Fricción Cognitiva™.',
    '',
    `- Fundador: Irving de los Santos Reyes`,
    `- Zona de atención: visitas presenciales en ${contacto.ZONA_TEXTO}, Tabasco; en Playa del Carmen, Quintana Roo, primero por videollamada y en persona solo con cita confirmada por Irving; el resto de México, por videollamada`,
    `- Primer paso: en esos municipios de Tabasco, una visita de 30 minutos en el negocio, sin costo; en el resto de México, una videollamada de 30 minutos, también sin costo`,
    `- Giros con los que trabaja: refaccionarias y distribuidoras, clínicas y consultorios, empresas de servicios y otros negocios que dan seguimiento a clientes`,
    `- Servicios: Diagnóstico Estratégico con plan a 30, 60 y 90 días; automatización e integración de sistemas (atención por WhatsApp, seguimiento comercial, CRM, reportes); ficha de Google, reseñas y página web, que se contratan por separado; capacitación de equipos en el uso de Claude, ChatGPT y Gemini`,
    `- Contacto: WhatsApp ${contacto.TELEFONO_DISPLAY} · ${contacto.EMAIL} · ${SITE_URL}`,
    '',
    '## Páginas principales',
    '',
    pagina('Inicio', '/'),
    pagina('Servicios', '/servicios'),
    pagina('Diagnóstico Estratégico', '/diagnostico'),
    pagina('Evaluación gratuita', '/scorecard'),
    pagina('Calculadora de tareas repetitivas', '/calculadora'),
    pagina('Manifiesto', '/manifiesto'),
    pagina('Contacto', '/contacto'),
    // Estas páginas entran solas cuando dejan de estar en prueba (noindex en seo.js).
    ...[
      ['Consultoría en Comalcalco, Tabasco', '/comalcalco'],
      ['Consultoría en Villahermosa, Tabasco', '/villahermosa'],
      ['Google Maps y página web', '/google-maps-y-pagina-web'],
    ].filter(([, ruta]) => !seoFor(ruta).noindex).map(([nombre, ruta]) => pagina(nombre, ruta)),
    '',
    '## Blog',
    '',
    ...posts.map(p => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`),
    '',
    '## Optional',
    '',
    pagina('Aviso de Privacidad', '/privacidad'),
    pagina('Términos y Condiciones', '/terminos'),
    ...contacto.REDES.map(r => `- [${r.nombre}](${r.url}): perfil de ${r.de === 'negocio' ? 'Cognitia' : 'Irving de los Santos Reyes'}`),
    '',
  ].join('\n')
  await writeFile(join(DIST, 'llms.txt'), llms, 'utf8')
  console.log(`  ✓ ${'llms.txt'.padEnd(42)} ${String(llms.length).padStart(7)} B`)

  await vite.close()

  console.log(`\nPrerender completo · ${routes.length - failed} ok · ${failed} con error\n`)
  if (failed > 0) process.exit(1)
}

run().catch(err => {
  console.error(err)
  process.exit(1)
})
