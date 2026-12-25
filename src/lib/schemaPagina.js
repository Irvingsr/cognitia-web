import { REDES } from '../data/contacto'
import { SITE_URL, absoluteUrl, seoFor } from '../data/seo'

/** Retrato de Irving: sale en la portada de estas páginas y en sus datos estructurados. */
export const RETRATO = '/comalcalco/irving-de-los-santos-consultor-264.webp'

const NEGOCIO = { '@id': `${SITE_URL}/#business` }
const AUTOR = { '@id': `${SITE_URL}/#irving` }
const ciudad = name => ({
  '@type': 'City',
  name,
  containedInPlace: { '@type': 'AdministrativeArea', name: 'Tabasco' },
})

/** Texto de una respuesta tal como se lee en la página (el schema debe decir lo mismo). */
const respuesta = p =>
  [...p.a, p.mas ? `${p.mas.antes}${p.mas.texto}${p.mas.despues}` : ''].filter(Boolean).join(' ')

/**
 * Datos estructurados de una página de zona o de servicio, en un solo grafo:
 * - WebPage: qué es esta página, cuándo se actualizó y quién la firma.
 * - Service: el servicio en esta zona. El proveedor apunta por @id al negocio ya
 *   declarado en index.html, para no crear una segunda entidad "Cognitia".
 * - BreadcrumbList: Inicio > esta página.
 * - FAQPage: las mismas preguntas que se ven en la página. Ya no da resultado enriquecido en
 *   Google; se deja porque ayuda a los asistentes a entender y citar la página.
 * - Person: quién atiende, con sus perfiles (los mismos de contacto.js).
 *
 * `servicio`: { nombre, tipo, descripcion, ciudades }. `preguntas`: la lista de Preguntas.jsx.
 * Título, descripción, imagen y fecha salen de seo.js.
 */
export function schemaPagina({ ruta, migaja, servicio, preguntas }) {
  const url = absoluteUrl(ruta)
  const meta = seoFor(ruta)

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#pagina`,
        url,
        name: meta.title,
        description: meta.description,
        inLanguage: 'es-MX',
        dateModified: meta.updated,
        primaryImageOfPage: { '@type': 'ImageObject', url: meta.image },
        about: { '@id': `${url}#servicio` },
        breadcrumb: { '@id': `${url}#ruta` },
        author: AUTOR,
        publisher: NEGOCIO,
      },
      {
        '@type': 'Service',
        '@id': `${url}#servicio`,
        name: servicio.nombre,
        serviceType: servicio.tipo,
        description: servicio.descripcion,
        url,
        provider: NEGOCIO,
        areaServed: servicio.ciudades.map(ciudad),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#ruta`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: migaja, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#preguntas`,
        mainEntity: preguntas.map(p => ({
          '@type': 'Question',
          name: p.q,
          acceptedAnswer: { '@type': 'Answer', text: respuesta(p) },
        })),
      },
      {
        '@type': 'Person',
        '@id': AUTOR['@id'],
        name: 'Irving de los Santos Reyes',
        jobTitle: 'Consultor en automatización de procesos',
        worksFor: NEGOCIO,
        image: absoluteUrl(RETRATO),
        sameAs: REDES.filter(r => r.de === 'fundador').map(r => r.url),
      },
    ],
    // Evita que un "</script>" dentro del texto cierre la etiqueta antes de tiempo.
  }).replace(/</g, '\\u003c')
}
