import { Link, useParams } from 'react-router'
import Seo from '../components/Seo.jsx'
import Acento from '../components/Acento.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import { getGuia } from '../data/guias.js'
import { getTrabajo } from '../data/trabajos.js'
import { servicios } from '../data/servicios.js'
import { contactoHref } from '../data/navegacion.js'
import { site, absoluteUrl } from '../config/site.js'
import { persona, sitio, faqPage, migas } from '../data/schema.js'
import { fechaModificacion } from '../lib/fechas.js'
import { homePath, guiaPath, trabajoPath, servicioPath } from '../i18n/index.js'
import { ui } from '../i18n/ui.js'
import { trackEvent } from '../lib/analytics.js'
import NotFound from './NotFound.jsx'

const lang = 'es'

const fechaLarga = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

// Formato mínimo de los textos de la guía: **negrita**, `código` y [texto](url).
function Texto({ children }) {
  const partes = children.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
  return partes.map((parte, i) => {
    if (parte.startsWith('**')) return <strong key={i}>{parte.slice(2, -2)}</strong>
    if (parte.startsWith('`')) return <code key={i}>{parte.slice(1, -1)}</code>
    const link = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, texto, href] = link
      return href.startsWith('/') ? (
        <Link key={i} to={href}>{texto}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">
          {texto}
          <span className="sr-only">{ui[lang].nuevaPestana}</span>
        </a>
      )
    }
    return parte
  })
}

function Bloque({ bloque }) {
  if (bloque.p) return <p><Texto>{bloque.p}</Texto></p>
  if (bloque.ul || bloque.ol) {
    const Lista = bloque.ul ? 'ul' : 'ol'
    return (
      <Lista>
        {(bloque.ul ?? bloque.ol).map((item) => (
          <li key={item}><Texto>{item}</Texto></li>
        ))}
      </Lista>
    )
  }
  if (bloque.codigo) {
    return (
      <pre tabIndex={0} aria-label={`Código ${bloque.lenguaje?.toUpperCase() ?? ''}`}>
        <code>{bloque.codigo}</code>
      </pre>
    )
  }
  if (bloque.nota) {
    return (
      <aside className="nota">
        <p className="font-semibold text-ink">{bloque.nota.titulo}</p>
        <p><Texto>{bloque.nota.texto}</Texto></p>
      </aside>
    )
  }
  if (bloque.tabla) {
    const [vacia, ...columnas] = bloque.tabla.columnas
    return (
      <div className="tabla" tabIndex={0} role="region" aria-label="Comparación de opciones">
        <table>
          <thead>
            <tr>
              <td>{vacia}</td>
              {columnas.map((c) => <th key={c} scope="col">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {bloque.tabla.filas.map(([titulo, ...celdas]) => (
              <tr key={titulo}>
                <th scope="row">{titulo}</th>
                {celdas.map((c, i) => <td key={i}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return null
}

function jsonLd(guia) {
  const path = guiaPath(guia.slug)
  const url = absoluteUrl(path)
  const modificado = fechaModificacion(path) ?? guia.publicado
  const autor = persona(lang)
  return [
    sitio,
    autor,
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#guia`,
      headline: guia.seoTitle,
      description: guia.seoDescription,
      url,
      mainEntityOfPage: url,
      inLanguage: ui[lang].htmlLang,
      datePublished: guia.publicado,
      // Nunca antes de la publicación (los commits de la guía pueden ser del mismo día o anteriores).
      dateModified: modificado > guia.publicado ? modificado : guia.publicado,
      image: absoluteUrl(site.defaultImage),
      author: { '@id': autor['@id'] },
      publisher: { '@id': `${site.url}/#negocio` },
      isPartOf: { '@id': sitio['@id'] },
    },
    migas(lang, guia.corto, url),
    faqPage(lang, guia.faq),
  ]
}

export default function Guia() {
  const { slug } = useParams()
  const guia = getGuia(slug)
  if (!guia) return <NotFound />

  const path = guiaPath(guia.slug)
  const modificado = fechaModificacion(path)
  const trabajo = guia.trabajo && getTrabajo(guia.trabajo, lang)
  const servicio = servicios[lang].find((s) => s.id === guia.servicio)
  const cta = (ubicacion) => () => trackEvent('cta_click', { cta: 'diagnostico', ubicacion, guia: guia.slug })

  return (
    <>
      <Seo
        title={guia.seoTitle}
        description={guia.seoDescription}
        path={path}
        alternates={{ es: path }}
        type="article"
        jsonLd={jsonLd(guia)}
      />

      <article>
        <header className="mx-auto flex max-w-page flex-col gap-8 px-4 pt-6 pb-10 sm:gap-10 sm:px-6 sm:pt-10 lg:px-10">
          <nav aria-label="Migas de pan" className="text-sm text-muted">
            <ol className="flex flex-wrap gap-1.5">
              <li>
                <Link to={homePath(lang)} className="underline-offset-4 hover:underline">Inicio</Link> <span aria-hidden="true">/</span>
              </li>
              <li>Guías <span aria-hidden="true">/</span></li>
              <li aria-current="page" className="font-semibold text-ink">{guia.corto}</li>
            </ol>
          </nav>

          <div className="flex flex-col gap-4 sm:gap-6">
            <p className="text-sm text-muted">
              <span className="font-semibold text-accent-text">(Guía) </span>
              {guia.categoria}
            </p>
            <h1 className="max-w-[64rem] text-[clamp(2.25rem,5.6vw,4.75rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance">
              <Acento partes={guia.h1} />
              <span aria-hidden="true" className="barra text-accent" />
            </h1>
          </div>

          <div className="grid gap-x-6 gap-y-4 border-t border-ink pt-4 sm:pt-6 lg:grid-cols-12">
            <p className="text-[1.0625rem] leading-[1.45] sm:text-xl lg:col-span-8">{guia.bajada}</p>
            <p className="text-sm text-muted lg:col-span-3 lg:col-start-10">
              Por <Link to={`${homePath(lang)}#estudio`} className="font-semibold text-ink underline-offset-4 hover:underline">{site.name}</Link>
              <br />
              Publicada el <time dateTime={guia.publicado}>{fechaLarga(guia.publicado)}</time>
              {modificado && modificado > guia.publicado && (
                <>
                  <br />
                  Actualizada el <time dateTime={modificado}>{fechaLarga(modificado)}</time>
                </>
              )}
            </p>
          </div>
        </header>

        <div className="mx-auto grid max-w-page gap-x-6 gap-y-10 px-4 pb-24 sm:px-6 sm:pb-32 lg:grid-cols-12 lg:px-10">
          <nav aria-labelledby="indice" className="lg:col-span-3">
            <div className="flex flex-col gap-3 border-t border-line pt-4 lg:sticky lg:top-28">
              <p id="indice" className="text-sm text-muted">En esta guía</p>
              <ol className="flex flex-col gap-2 text-[0.9375rem]">
                {guia.secciones.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="no-underline underline-offset-4 hover:underline">{s.titulo}</a>
                  </li>
                ))}
                <li>
                  <a href="#preguntas" className="no-underline underline-offset-4 hover:underline">Preguntas frecuentes</a>
                </li>
              </ol>
            </div>
          </nav>

          <div className="prosa min-w-0 lg:col-span-8">
            {guia.secciones.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.titulo}</h2>
                {s.bloques.map((b, i) => (
                  <Bloque key={i} bloque={b} />
                ))}
              </section>
            ))}

            <section aria-labelledby="preguntas">
              <h2 id="preguntas">Preguntas frecuentes</h2>
              {guia.faq.map((item) => (
                <div key={item.pregunta}>
                  <h3>{item.pregunta}</h3>
                  <p>{item.respuesta}</p>
                </div>
              ))}
            </section>

            {(trabajo || servicio) && (
              <aside aria-label="Relacionado" className="relacionados">
                {trabajo && (
                  <Link to={trabajoPath(trabajo.slug, lang)}>
                    <span>Caso relacionado</span>
                    {trabajo.titulo} <span aria-hidden="true">→</span>
                  </Link>
                )}
                {servicio && (
                  <Link to={servicioPath(servicio.slugs, lang)}>
                    <span>Servicio</span>
                    {servicio.titulo} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </aside>
            )}
          </div>
        </div>
      </article>

      <section aria-labelledby="cta" data-oculta-barra-cta className="bg-night text-on-night">
        <div className="mx-auto grid max-w-page gap-x-6 gap-y-8 px-4 py-16 sm:px-6 sm:py-22 lg:grid-cols-12 lg:items-end lg:px-10">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <h2 id="cta" className="text-[clamp(2.125rem,5vw,4rem)] leading-none font-semibold tracking-[-0.04em] text-balance">
              ¿Querés las cuotas a la vista en tu tienda?
            </h2>
            <p className="text-night-text sm:text-lg">
              Contame cómo vendés hoy y te digo qué opción te conviene. El diagnóstico es gratis.
            </p>
          </div>
          <div className="flex flex-col items-start gap-2 lg:col-span-4">
            <a
              href={contactoHref(lang)}
              onClick={cta('guia')}
              className="btn btn-accent h-14 w-full justify-between px-6.5 sm:w-auto sm:justify-center"
            >
              {ui[lang].cta.diagnostico} <span aria-hidden="true">→</span>
            </a>
            <WhatsAppButton ubicacion="guia" variante="link" message="Hola Daniel, leí tu guía de cuotas de Mercado Pago en WooCommerce y quería hacerte una consulta.">
              WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </section>
    </>
  )
}
