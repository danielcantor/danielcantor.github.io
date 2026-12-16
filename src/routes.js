import { trabajos } from './data/trabajos.js'
import { servicios } from './data/servicios.js'
import { guias } from './data/guias.js'
import { cotizador } from './data/cotizador.js'
import { demos } from './data/demos.js'
import { LANGS, homePath, trabajoPath, servicioPath, guiaPath, cotizadorPath, demosPath, demoPath } from './i18n/paths.js'

// "/trabajos/x/" → "trabajos/x/index.html"
const fileFor = (path) => `${path.slice(1)}index.html`

// Archivos de los que sale el contenido de cada tipo de página: su último commit es el `lastmod`.
const comunes = ['src/i18n/ui.js', 'src/config/site.js', 'src/components/Navbar.jsx', 'src/components/Footer.jsx', 'src/components/Contacto.jsx']
const fuentes = {
  home: [...comunes, 'src/pages/Home.jsx', 'src/components', 'src/data'],
  servicio: [...comunes, 'src/pages/Servicio.jsx', 'src/data/landings.js', 'src/data/servicios.js', 'src/data/proceso.js', 'src/data/guias.js'],
  trabajo: [...comunes, 'src/pages/Proyecto.jsx', 'src/data/trabajos.js', 'src/data/guias.js', 'public/img/trabajos'],
  guia: [...comunes, 'src/pages/Guia.jsx', 'src/data/guias.js'],
  cotizador: [...comunes, 'src/pages/Cotizador.jsx', 'src/data/cotizador.js'],
  demos: [...comunes, 'src/pages/Demos.jsx', 'src/data/demos.js'],
}

const alternates = (pathFor) => Object.fromEntries(LANGS.map((lang) => [lang, pathFor(lang)]))

// Rutas que se generan como HTML estático en el build, en español y en inglés.
// `file` es el archivo de salida dentro de dist/; `sitemap` indica si va en sitemap.xml;
// `alternates` son las versiones de la misma página en cada idioma (para hreflang);
// `fuentes`, los archivos de los que sale su contenido (para la fecha de modificación).
export const prerenderRoutes = [
  ...LANGS.flatMap((lang) => [
    { path: homePath(lang), file: fileFor(homePath(lang)), sitemap: true, priority: '1.0', alternates: alternates(homePath), fuentes: fuentes.home },
    ...servicios[lang].map((s) => ({
      path: servicioPath(s.slugs, lang),
      file: fileFor(servicioPath(s.slugs, lang)),
      sitemap: true,
      priority: '0.9',
      alternates: alternates((l) => servicioPath(s.slugs, l)),
      fuentes: fuentes.servicio,
    })),
    ...trabajos.map((t) => ({
      path: trabajoPath(t.slug, lang),
      file: fileFor(trabajoPath(t.slug, lang)),
      // Los proyectos de ejemplo no se indexan.
      sitemap: !t.ejemplo,
      priority: '0.7',
      alternates: alternates((l) => trabajoPath(t.slug, l)),
      fuentes: fuentes.trabajo,
    })),
  ]),
  // Guías: solo en español.
  ...guias.map((g) => ({
    path: guiaPath(g.slug),
    file: fileFor(guiaPath(g.slug)),
    sitemap: true,
    priority: '0.8',
    alternates: { es: guiaPath(g.slug) },
    fuentes: fuentes.guia,
  })),
  // Calculadora de presupuesto (pesos en español, dólares en inglés).
  // Con precios de ejemplo no va al sitemap (y la página es noindex).
  ...LANGS.map((lang) => ({
    path: cotizadorPath(lang),
    file: fileFor(cotizadorPath(lang)),
    sitemap: !cotizador.preciosDeEjemplo,
    priority: '0.8',
    alternates: alternates(cotizadorPath),
    fuentes: fuentes.cotizador,
  })),
  // Galería de webs demo (solo en español): se indexa.
  { path: demosPath(), file: fileFor(demosPath()), sitemap: true, priority: '0.7', alternates: { es: demosPath() }, fuentes: fuentes.demos },
  // Cada demo: negocio ficticio, así que no se indexa (la página es noindex) y queda fuera del sitemap.
  ...demos.map((d) => ({ path: demoPath(d.slug), file: fileFor(demoPath(d.slug)), sitemap: false })),
  // GitHub Pages sirve 404.html con estado 404 para cualquier ruta desconocida.
  { path: '/404', file: '404.html', sitemap: false },
]
