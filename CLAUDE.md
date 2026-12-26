# CLAUDE.md — Proyecto Web COGNITIA
## Contexto maestro para Claude Code

> Lee este archivo completo antes de tocar cualquier archivo del proyecto.
> Actualizado: 24 de diciembre de 2026 — Irving de los Santos
>
> Este es el ÚNICO archivo de contexto del repo. No existen MEMORY.md ni AGENTS.md: no los busques.

---

## ANTES DE EMPEZAR (obligatorio)

1. **La lista de tareas NO vive aquí.** Está en la hoja de arranque:
   `C:\Users\HP\OneDrive\Escritorio\Mi universo\01_PROYECTOS\WEB COGNITIA\RETOMAR WEB COGNITIA.txt`.
2. **Valida el estado real antes de trabajar:** `git status`, `git log --oneline -5` y `git branch -vv`.
   Si hay archivos modificados sin commit, son trabajo ya terminado: revísalos con `git diff` y propón un commit.
   No los rehagas ni los descartes.
3. Antes de tratar un pendiente como trabajo nuevo, comprueba en el código si ya está resuelto.

---

## PROYECTO

| | |
|---|---|
| Sitio | cognitiamx.com (producción = rama `main`) |
| Carpeta de código | `C:\Users\HP\dev\cognitia-web` (la carpeta `WEB_CognitiaMX` de OneDrive solo tiene documentación) |
| Repo | github.com/Irvingsr/cognitia-web |
| Rama de trabajo | Una por tarea, desde `main`: `sitio/…` |
| Deploy | Vercel. Push a `main` = producción. Push a otra rama = preview |
| Cuenta Vercel | PERSONAL (Hotmail), workspace `irving-sr-s-projects`. La cuenta de empresa tiene un duplicado sin repo: no usarlo |
| Dev local | `npm run dev` → http://localhost:5173 |
| Build con prerender | `npm run build` → `npx serve dist` |

### Ramas
- `main`: producción. Volver atrás: revertir la fusión en GitHub (si fueron dos seguidas, las dos, de la
  última a la primera). Instant Rollback en Vercel solo regresa a la publicación inmediata anterior (plan
  gratuito) y, hasta que se deshace, Vercel deja de publicar lo que llega a `main`.
- `sitio/…`: una rama por tarea. Flujo: commit → push (vista previa) → Irving revisa → PR a `main` →
  Irving dice "publícalo" → merge y verificación en vivo.
- Las ramas anteriores (`diseno/home-taller`, `seo/…`, `brand/…`, `landing/…`) ya están en `main`.

---

## REGLAS DURAS

1. **Nunca hacer push a `main` ni mergear a `main`** sin que Irving lo pida explícitamente en ese turno.
2. **Push de cualquier rama:** solo cuando Irving lo pida.
3. No introducir dependencias npm nuevas sin consultarlo.
4. Leer el archivo completo antes de modificarlo.
5. No romper el responsive: revisar móvil (375px) y tablet (768px).
6. Usar siempre las variables CSS de `src/styles/taller.css`. Nunca hardcodear colores.
7. **Dominio principal = `https://www.cognitiamx.com`** (decidido 29-sep-2026). Toda URL absoluta sale de
   `SITE_URL` en `src/data/seo.js`. Nunca escribir la versión sin www a mano.
8. Datos de contacto: solo en `src/data/contacto.js` (se propagan a cabecera, pie, contacto, blog y chat).
9. **Aviso de Privacidad (`src/pages/Privacidad.jsx`):** si cambia qué datos personales recoge el sitio
   (formularios, chat, medición) o a qué servicio se envían (`api/*.js`), actualizar el aviso y su fecha.
   El nombre legal y el domicilio fiscal de `contacto.js` no se tocan: Meta los compara con la constancia.
10. Antes de construir algo nuevo, listar puntos ciegos (frontend, backend, dominio).
11. **Nada inventado:** ni cifras, ni clientes, ni testimonios, ni plazos. Una cifra va con el enlace a su
    fuente original o no va. Los ejemplos se presentan como ejemplos.
12. **Datos personales fuera de los enlaces:** un botón que lleva a WhatsApp lo que la persona escribió se
    abre con `src/lib/abrirWhatsapp.js`, nunca con `<a href>`; así ninguna herramienta lo lee de la página.

---

## STACK TÉCNICO

```
Framework:    React 18 + Vite 5
Routing:      React Router v6 (páginas separadas)
Prerender:    prerender.mjs con react-dom/server (src/entry-server.jsx) → HTML estático en dist/
Arranque:     src/main.jsx ADOPTA ese HTML (hydrateRoot) cuando #root trae data-ruta igual a la
              dirección; en dev y en el 404 dibuja desde cero. Por eso el primer dibujo en el
              navegador debe ser idéntico al del prerender: nada que dependa de window, de la
              fecha o del azar fuera de un useEffect (ver el micrófono en ChatWidget.jsx)
SEO:          src/data/seo.js (títulos/meta por ruta, SITE_URL) + src/components/Seo.jsx
              Schema JSON-LD en index.html. sitemap.xml se genera en el build desde las rutas reales
              llms.txt también se genera en el build (prerender.mjs) desde seo.js, posts.js y contacto.js:
              no se edita a mano; un post nuevo aparece solo
CSS:          src/styles/taller.css (diseño actual) + src/index.css (base heredada)
Fuentes:      DM Sans (Google Fonts)
Backend:      Vercel Serverless Functions (/api)
```

### API (/api) y variables de entorno en Vercel
| Archivo | Qué hace | Variables |
|---|---|---|
| `chat.js` | Chat flotante → API de Anthropic. Instrucciones, modelo y límites viven en el servidor | `ANTHROPIC_API_KEY` |
| `contact.js` | Formulario de contacto → webhook de Make.com. Si Make falla, responde error y la página ofrece WhatsApp | `MAKE_WEBHOOK_URL` |
| `lead.js` | Leads del ChatWidget → resumen con Claude → Make.com | `ANTHROPIC_API_KEY`, `MAKE_WEBHOOK_URL` |

`server/` guarda lo que comparten esas funciones (fuera de `/api` para que Vercel no lo publique):
`comun.js` (mismo sitio, lectura del WhatsApp, envío a Make) y `chat-instrucciones.js` (lo que sabe el chat).

> **Nombres de los campos que van a Make** (`nombre`, `whatsapp`, `email`, `resumen`, `conversacion`,
> `fuente`…): son los que el escenario tiene asignados. Si se cambian aquí, el dato llega vacío.
> **Si el escenario está apagado**, el webhook puede contestar «Accepted» sin avisar a nadie: después de
> tocar esto, comprobar con un envío real que llegue el correo.

### Medición (GA4)
`src/lib/medicion.js` + `src/components/Medicion.jsx`. Sin ID en `GA4_ID` no aparece el aviso ni se carga
nada. Con ID, nada sale hacia Google hasta que la persona acepta. Eventos: `clic_whatsapp`,
`formulario_enviado`, `evaluacion_terminada`. Nunca datos personales ni respuestas. En GA4
la «Medición optimizada» va apagada. Probar sin tocar el código: `VITE_GA4_ID=G-PRUEBA npm run build`.

> Las claves van SOLO en Vercel → Project Settings → Environment Variables. Nunca en el código ni en el repo.

---

## ESTRUCTURA

```
api/                chat.js, contact.js, lead.js
server/             comun.js, chat-instrucciones.js
public/             robots.txt, imágenes, og-*.jpg, favicon, recursos/ (PDF), tablero/
prerender.mjs       Prerender + generación de sitemap y llms.txt
src/
  App.jsx           Rutas
  entry-server.jsx  Entrada para el prerender
  styles/taller.css Todo el CSS del diseño "Taller"
  data/
    contacto.js     Teléfono, WhatsApp, zona de visita y mensajes de los botones (fuente única)
    seo.js          Títulos y metas por ruta, SITE_URL
    posts.js        Índice del blog
  lib/              medicion (GA4), abrirWhatsapp, schemaPagina (JSON-LD de páginas de zona y servicio)
  components/       TallerNav, TallerFoot, Seo, ChatWidget, WhatsAppFlotante, Medicion, AlNavegar,
                    Acordeon, Logo, ErrorBoundary; de las páginas de zona y servicio: Preguntas,
                    PedirVisita, Presentacion, Comparar
  pages/            Home, Servicios, Manifiesto, Diagnostico, Scorecard, Calculadora, Contacto, Blog,
                    BlogPost, Privacidad, Terminos, NotFound, Comalcalco, Villahermosa, GoogleMaps
  posts/            un archivo por artículo
```

### Rutas
`/` · `/servicios` · `/manifiesto` · `/diagnostico` · `/scorecard` · `/calculadora` · `/contacto` · `/blog` · `/blog/:slug` · `/privacidad` · `/terminos` · `/comalcalco` · `/villahermosa` · `/google-maps-y-pagina-web` · `*` (404)

> Ruta nueva = agregarla en `src/App.jsx`, en `STATIC_ROUTES` de `prerender.mjs` y en `src/data/seo.js`.
> Si es de zona o de servicio, también en `llms.txt` (`prerender.mjs`), `TallerNav.jsx`, `TallerFoot.jsx` y el
> mensaje de `WhatsAppFlotante.jsx`.
>
> **Qué página responde a cada búsqueda.** `/comalcalco`: consultoría de negocios en Comalcalco, y con ella
> Paraíso, Cunduacán, Cárdenas y Huimanguillo. `/villahermosa`: equipos donde varias personas atienden al
> mismo cliente, y CRM para WhatsApp. `/google-maps-y-pagina-web`: ficha de Google, reseñas y página web en
> Tabasco. Inicio: consultoría en automatización en Playa del Carmen. Los títulos de `/`, `/contacto` y
> `/comalcalco` ya están en los primeros lugares: no cambiarlos sin medir antes.
>
> **No crear una página por municipio.** Google trata como abuso las páginas casi iguales hechas para cada
> ciudad. Un municipio tiene la suya solo con un caso real ahí y búsquedas en Search Console. Prueba: si al
> cambiar el nombre de la ciudad el texto sigue sirviendo, se reescribe.
>
> **Página nueva de zona o servicio:** usa los mismos bloques que las demás y arma sus datos estructurados con
> `schemaPagina()`. Las respuestas de `Preguntas` son las mismas que lee Google: se escriben una sola vez.
>
> **Ruta en prueba:** con `noindex: true` en su entrada de `seo.js`, una ruta no se indexa ni entra al
> sitemap, y sale sola de `llms.txt` y del pie. Quitar el `noindex`: solo con el sí de Irving.
>
> **Imagen propia al compartir:** una ruta puede declarar `image` e `imageAlt` en `seo.js`; si no, usa
> `og-image.jpg`. `updated` (AAAA-MM-DD) es la fecha real del último cambio de contenido: va al sitemap
> y a los datos estructurados; actualizarla al cambiar el texto de la página.
>
> **Lista en PDF** (`public/recursos/checklist-google-maps.pdf`): se edita su HTML, que vive en
> `WEB_CognitiaMX/Sitio - Vista previa/checklist-google-maps/`, y se imprime de nuevo con el navegador. El PDF
> no se retoca a mano.

---

## BLOG — cómo agregar un post

1. Crear `src/posts/[slug].jsx` con el contenido en JSX.
2. Registrar el post en `src/data/posts.js` (slug, title, excerpt, date, category, readTime, author).
   Opcionales: `seoTitle` (título corto para Google) y `cierre` (invitación propia al final; sin él sale la
   conversación gratuita). `date` es el día en que se publica de verdad.
3. El sitemap y `llms.txt` se regeneran solos en `npm run build`. No hay que editarlos a mano.

La skill `cognitia-blog-semanal` genera el JSX listo para pegar.

---

## IDENTIDAD DE MARCA

### Paleta actual (diseño "Taller", en `src/styles/taller.css`)
Colores oficiales del logo: **morado `#7B5CF5`** + **azul `#5B8DEF`**. Fondo marfil claro.

```css
--marfil:#F6F4EE;  --marfil-2:#EFEDE5;  --blanco:#FFFFFF;
--verde:#7B5CF5;      /* acento principal (el nombre es histórico: hoy es morado) */
--verde-osc:#5B44C9;  --salvia:#EFEAFE;  --salvia-borde:#DCD1F7;
--azul:#5B8DEF;  --azul-osc:#3A6FD8;
--degradado-osc: de --verde-osc a --azul-osc (banda de cierre);  --boton: fondo del botón principal
--tinta:#252C28;  --tinta-2:#5A6560;  --borde:#E2DFD6;  --radio:12px;
```

> **Contraste (mínimo 4.5:1 en letra chica):** el morado y el azul de marca (`--verde`, `--azul`) van en
> fondos, bordes, adornos y letra grande. En letra chica sobre marfil, blanco o salvia se usa
> `--verde-osc`; con letra blanca encima, fondos `-osc`. Sobre la banda de cierre (`.t-cta`) la letra
> va en blanco pleno, sin transparencia.
>
> **Orden de títulos:** nunca saltar de `h1` a `h3`. El título de una tarjeta o de un paso que cuelga
> directo del `h1` es `<h2 className="t-h3">`: se ve como un h3 y cuenta como h2.
>
> **Menú:** en celular va encima de la página (`.t-mobile`, `position:absolute`) y se cierra con cualquier
> cambio de `useLocation()`. Las dos cosas van juntas: si vuelve a empujar la página, el botón Atrás y los
> enlaces a una sección caen en otro lugar.

> La paleta oscura vieja (`--electric`, `--dark`, glassmorphism) ya NO es la dirección del sitio.
> No reintroducirla.

### Reglas de marca
- La marca habla de TRANSFORMACIONES, no de tecnología.
- No mencionar "ChatGPT" como herramienta de COGNITIA: COGNITIA usa Claude (Anthropic).
  **Excepción (decidida 29-sep-2026):** en la oferta de **capacitación** sí se nombra junto a Claude y
  Gemini (ej. el panel "Servicios" de `TallerNav.jsx`), porque son las herramientas que usan los equipos
  que se capacitan. No quitarlo de ahí.
- En el blog se quitó la palabra "IA" (se dice "agente digital" / "automatización").
  El "IA" resaltado del logo sigue pendiente de decidir.
- "MX" solo en email y dominio.
- **Algo concreto no pide diagnóstico:** un CRM, la ficha de Google o una página se ven en la primera visita
  o llamada y se cotizan por escrito. El Diagnóstico Estratégico es para revisar toda la operación y tiene
  costo. Ningún texto debe decir que todo empieza por él.
- **Zona de atención (24-dic-2026):** visita gratis de 30 minutos en Comalcalco, Cárdenas, Cunduacán,
  Huimanguillo, Paraíso y Villahermosa; Playa del Carmen, primero por videollamada y en persona solo si
  Irving lo confirma, avisando antes si se cobra; el resto de México, por videollamada. No escribir «visita
  gratis en Tabasco»: son seis lugares, se dice «la Chontalpa y Villahermosa». Giros, con el mismo peso: refaccionarias y distribuidoras, clínicas y
  consultorios, empresas de servicios. La lista vive en `ZONA_VISITA` (`contacto.js`); si cambia, hay que
  igualar el schema de `index.html`, `server/chat-instrucciones.js`, el asistente de WhatsApp y la ficha de
  Google.
- **Sin precios para Tabasco** en el sitio hasta que Irving los decida.
- **Reseñas:** siempre «a todos tus clientes», sin premios ni filtros. Google prohíbe pedir solo las buenas.

---

## DATOS DE CONTACTO

```
Teléfono/WhatsApp:  +52 985 251 4602   (fuente: src/data/contacto.js)
Email:              irvingsr@cognitiamx.com
Videollamada:       se pide por WhatsApp (LLAMADA_URL). Calendly salió del sitio el 25-dic-2026: su enlace
                    llevaba desactivado sin que nadie lo notara, porque contesta 200 aunque no funcione
Fundador:           Irving de los Santos
```

---

*Pendientes y estado de la sesión → hoja de arranque "RETOMAR WEB COGNITIA.txt" (Mi universo › 01_PROYECTOS › WEB COGNITIA).*
