import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Proyecto from './pages/Proyecto.jsx'
import Servicio from './pages/Servicio.jsx'
import Guia from './pages/Guia.jsx'
import Cotizador from './pages/Cotizador.jsx'
import Demos from './pages/Demos.jsx'
import DemoPagina from './pages/DemoPagina.jsx'
import NotFound from './pages/NotFound.jsx'

// El español va en la raíz y el inglés bajo /en/. Las páginas toman el idioma de la URL.
// Las webs demo (/demos/<slug>/) son solo en español.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="trabajos/:slug" element={<Proyecto />} />
        <Route path="servicios/:slug" element={<Servicio />} />
        <Route path="guias/:slug" element={<Guia />} />
        <Route path="presupuesto-diseno-web" element={<Cotizador />} />
        <Route path="demos" element={<Demos />} />
        <Route path="en">
          <Route index element={<Home />} />
          <Route path="work/:slug" element={<Proyecto />} />
          <Route path="services/:slug" element={<Servicio />} />
          <Route path="web-design-quote" element={<Cotizador />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
      {/* Las webs demo llevan su propio diseño: van fuera del Layout del sitio. */}
      <Route path="demos/:slug" element={<DemoPagina />} />
    </Routes>
  )
}
