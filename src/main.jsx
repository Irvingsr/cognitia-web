import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './styles/taller.css'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'

const raiz = document.getElementById('root')
const app = (
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
)

// El build hornea el HTML de cada ruta (prerender.mjs) y lo marca con `data-ruta`. Si la
// página que llegó es la de esta dirección, React la adopta tal cual (hidratar) en vez de
// borrarla y dibujarla otra vez: así el navegador no acomoda la página dos veces al cargar.
// Para que funcione, el primer dibujo en el navegador debe ser idéntico al del prerender:
// nada que dependa de `window`, de la fecha o del azar fuera de un efecto.
// En desarrollo (`npm run dev`) y en el 404 no hay marca: se dibuja desde cero, como antes.
const ruta = window.location.pathname.replace(/\/+$/, '') || '/'
if (raiz.dataset.ruta === ruta) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
