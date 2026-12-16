import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import Acento from '../components/Acento.jsx'
import { demos } from '../data/demos.js'
import { cotizador } from '../data/cotizador.js'
import { servicios } from '../data/servicios.js'
import { absoluteUrl } from '../config/site.js'
import { sitio, persona, migas } from '../data/schema.js'
import { homePath, servicioPath, demosPath, demoPath, cotizadorTipoPath } from '../i18n/index.js'
import { trackEvent } from '../lib/analytics.js'

// Galería de webs demo (/demos/, solo en español): una por cada tipo de sitio de la calculadora.
// Las demos y sus textos están en src/data/demos.js; el diseño de cada una, en src/demos/.

const servicioWeb = servicios.es.find((s) => s.slugs.es === 'diseno-web')
const tipoNombre = (id) => cotizador.tipos.find((t) => t.id === id)?.es.nombre

export default function Demos() {
  return (
    <>
      <Seo
        title="Ejemplos de páginas web para negocios"
        description="Tres webs demo para ver cómo puede quedar la tuya: una landing para un profesional, un sitio para un comercio de barrio y una tienda online chica."
        path={demosPath()}
        alternates={{ es: demosPath() }}
        jsonLd={[sitio, persona('es'), migas('es', 'Ejemplos de webs', absoluteUrl(demosPath()))]}
      />

      <header className="mx-auto flex max-w-page flex-col gap-8 px-4 pt-6 pb-10 sm:gap-10 sm:px-6 sm:pt-10 lg:px-10">
        <nav aria-label="Migas de pan" className="text-sm text-muted">
          <ol className="flex flex-wrap gap-1.5">
            <li>
              <Link to={homePath('es')} className="underline-offset-4 hover:underline">Inicio</Link> <span aria-hidden="true">/</span>
            </li>
            {servicioWeb && (
              <li>
                <Link to={servicioPath(servicioWeb.slugs, 'es')} className="underline-offset-4 hover:underline">Diseño web</Link>{' '}
                <span aria-hidden="true">/</span>
              </li>
            )}
            <li aria-current="page" className="font-semibold text-ink">Ejemplos de webs</li>
          </ol>
        </nav>

        <div className="flex flex-col gap-4 sm:gap-6">
          <p className="text-sm text-muted">
            <span className="font-semibold text-accent-text">(Demos) </span>
            Mirá cómo puede quedar tu web
          </p>
          <h1 className="max-w-[64rem] text-[clamp(2.25rem,5.6vw,4.75rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance">
            <Acento partes={['Ejemplos de webs ', 'para tu negocio']} />
            <span aria-hidden="true" className="barra text-accent" />
          </h1>
        </div>

        <div className="grid gap-x-6 gap-y-4 border-t border-ink pt-4 sm:pt-6 lg:grid-cols-12">
          <p className="text-[1.0625rem] leading-[1.45] sm:text-xl lg:col-span-8">
            Tres demos, una por cada tipo de sitio que hago. Abrilas en el celular, tocá los botones y probá el carrito: así se usaría tu web. Los negocios
            son inventados; el diseño y las funciones son los mismos que armo para clientes.
          </p>
        </div>
      </header>

      <ul className="mx-auto flex max-w-page flex-col px-4 pb-24 sm:px-6 sm:pb-32 lg:px-10">
        {demos.map((demo) => (
          <li key={demo.slug} className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10">
            <a
              href={demoPath(demo.slug)}
              onClick={() => trackEvent('cta_click', { cta: 'ver_demo', demo: demo.slug, ubicacion: 'galeria_demos' })}
              className="group md:col-span-5"
              aria-label={`Abrir la demo: ${demo.titulo}`}
            >
              <Miniatura demo={demo} />
            </a>
            <div className="flex flex-col items-start gap-4 md:col-span-7">
              <p className="text-sm text-muted">
                {tipoNombre(demo.tipo)} · {demo.rubro}
              </p>
              <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.035em]">{demo.titulo}</h2>
              <p className="max-w-[40rem] text-[1.0625rem] leading-[1.5] text-soft">{demo.resumen}</p>
              <ul className="flex flex-wrap gap-2">
                {demo.incluye.map((item) => (
                  <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={demoPath(demo.slug)}
                  onClick={() => trackEvent('cta_click', { cta: 'ver_demo', demo: demo.slug, ubicacion: 'galeria_demos' })}
                  className="btn btn-accent h-13 px-6"
                >
                  Ver la demo <span aria-hidden="true">→</span>
                </a>
                <Link
                  to={cotizadorTipoPath(demo.tipo)}
                  onClick={() => trackEvent('cta_click', { cta: 'cotizador', demo: demo.slug, ubicacion: 'galeria_demos' })}
                  className="btn btn-outline h-13 px-6"
                >
                  Calcular cuánto sale una así
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

// Vista en miniatura de cada demo, con sus colores: una ventana de navegador con el nombre del negocio.
function Miniatura({ demo }) {
  const { fondo, tinta, acento } = demo.colores
  return (
    <div
      className="overflow-hidden rounded-2xl border border-line shadow-[0_18px_40px_-24px_rgba(15,27,61,0.45)] transition-transform group-hover:-translate-y-1"
      style={{ colorScheme: 'light' }}
    >
      <div className="flex items-center gap-1.5 bg-[#e6e3da] px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#0f1b3d]/25" />
        ))}
        <span className="ml-2 truncate rounded-full bg-white/70 px-3 py-0.5 text-[0.6875rem] text-[#3f475e]">danielcantor.com.ar/demos/{demo.slug}/</span>
      </div>
      <div className="relative flex aspect-[16/10] flex-col justify-end gap-3 overflow-hidden p-6" style={{ background: fondo, color: tinta }}>
        <span aria-hidden="true" className="absolute -top-10 -right-10 h-44 w-44 rounded-full" style={{ background: acento }} />
        <span className="relative text-xs font-bold opacity-70">{demo.rubro}</span>
        <span className="relative text-[clamp(1.5rem,3vw,2.25rem)] leading-[0.95] font-black tracking-[-0.04em]">{demo.negocio}</span>
        <span className="relative h-3 w-2/3 rounded-full" style={{ background: tinta, opacity: 0.15 }} />
        <span className="relative h-3 w-1/2 rounded-full" style={{ background: tinta, opacity: 0.15 }} />
        <span className="relative mt-1 h-8 w-28 rounded-full" style={{ background: tinta }} />
      </div>
    </div>
  )
}
