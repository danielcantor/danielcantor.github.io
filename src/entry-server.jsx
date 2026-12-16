import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import { registrarDemo } from './demos/cargar.js'
import Nutricionista from './demos/Nutricionista.jsx'
import Cafe from './demos/Cafe.jsx'
import TiendaAccesorios from './demos/TiendaAccesorios.jsx'

// En el prerender todas las demos están disponibles de entrada (en el navegador se cargan aparte).
registrarDemo('nutricionista', Nutricionista)
registrarDemo('cafe', Cafe)
registrarDemo('tienda-accesorios', TiendaAccesorios)

export { prerenderRoutes } from './routes.js'

export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )

  const { helmet } = helmetContext
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script]
    .map((tag) => tag.toString())
    .join('\n    ')

  // Atributos de <html> (el idioma de la página), para reemplazarlos en la plantilla.
  const htmlAttributes = helmet.htmlAttributes.toString()

  return { html, head, htmlAttributes }
}
