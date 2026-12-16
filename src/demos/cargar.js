// Las demos se cargan aparte (code splitting), para no sumarle peso al resto del sitio.
// En el navegador, main.jsx espera la demo de la URL antes de hidratar (así coincide con el HTML
// prerenderizado). En el build SSR, entry-server.jsx las registra todas de entrada.

export const cargadores = {
  nutricionista: () => import('./Nutricionista.jsx'),
  cafe: () => import('./Cafe.jsx'),
  'tienda-accesorios': () => import('./TiendaAccesorios.jsx'),
}

const cargadas = {}

export const registrarDemo = (slug, componente) => {
  cargadas[slug] = componente
}

export const demoCargada = (slug) => cargadas[slug]

export async function cargarDemo(slug) {
  if (cargadas[slug] || !cargadores[slug]) return cargadas[slug]
  const modulo = await cargadores[slug]()
  registrarDemo(slug, modulo.default)
  return modulo.default
}

// "/demos/cafe/" → "cafe"
export const slugDeRuta = (pathname) => pathname.match(/^\/demos\/([^/]+)\/?$/)?.[1]
