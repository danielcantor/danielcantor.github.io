import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { HelmetProvider } from 'react-helmet-async'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import './index.css'
import App from './App.jsx'
import { initAnalytics } from './lib/analytics.js'
import { cargarDemo, slugDeRuta } from './demos/cargar.js'

initAnalytics()

const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
)

const root = document.getElementById('root')

// En producción el HTML viene prerenderizado: se hidrata en lugar de renderizar de cero.
// (En desarrollo #root solo trae el comentario <!--app-html-->, sin elementos.)
// Si la URL es una demo, primero se carga su código, para que el primer render coincida con el HTML.
async function iniciar() {
  const demo = slugDeRuta(window.location.pathname)
  if (demo) await cargarDemo(demo).catch(() => {})
  if (root.firstElementChild) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}

iniciar()
