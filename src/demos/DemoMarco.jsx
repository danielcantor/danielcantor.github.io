import { createContext, useContext, useRef, useState } from 'react'
import Seo from '../components/Seo.jsx'
import { getDemo } from '../data/demos.js'
import { demosPath, cotizadorTipoPath } from '../i18n/paths.js'
import { trackEvent } from '../lib/analytics.js'

// Marco común de las webs demo: el aviso de arriba ("esto es una demo"), la píldora fija para cotizar,
// la nota del pie y el cuadro que aparece cuando alguien toca un botón que en una web real haría algo
// (abrir WhatsApp, pagar, ir al mapa). En la demo esos botones no mandan nada: explican qué pasaría.

const AvisoContext = createContext(() => {})

// Desde una demo: const avisar = useDemoAviso(); avisar({ accion, titulo, texto, mensaje }).
export const useDemoAviso = () => useContext(AvisoContext)

export default function DemoMarco({ slug, seoTitle, seoDescription, children }) {
  const demo = getDemo(slug)
  const dialogo = useRef(null)
  const [aviso, setAviso] = useState(null)
  const cotizar = cotizadorTipoPath(demo.tipo)

  function avisar(datos) {
    trackEvent('demo_accion', { demo: slug, accion: datos.accion })
    setAviso(datos)
    dialogo.current?.showModal()
  }

  const clickCotizar = (ubicacion) => () => trackEvent('cta_click', { cta: 'demo_cotizar', demo: slug, ubicacion })

  return (
    <AvisoContext.Provider value={avisar}>
      <Seo title={seoTitle} description={seoDescription} path={`/demos/${slug}/`} noindex />

      <div role="note" className="bg-[#111114] text-[0.8125rem] leading-snug text-white sm:text-sm" style={{ colorScheme: 'dark' }}>
        <div className="mx-auto flex max-w-[78rem] flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2.5 sm:px-6">
          <p>
            <strong className="font-semibold">Demo de Daniel Cantor Studio.</strong>{' '}
            <span className="text-white/75">El negocio, las personas y los precios son inventados.</span>
          </p>
          <p className="flex gap-4">
            <a href={demosPath()} className="underline underline-offset-4 hover:text-white/80">
              Ver otras demos
            </a>
            <a href={cotizar} onClick={clickCotizar('aviso')} className="font-semibold text-[#ffb26b] underline underline-offset-4">
              Quiero una web así →
            </a>
          </p>
        </div>
      </div>

      <div style={{ colorScheme: 'light' }}>{children}</div>

      <div className="border-t border-black/10 bg-[#111114] px-4 py-8 text-center text-sm text-white/80 sm:px-6" style={{ colorScheme: 'dark' }}>
        <p className="mx-auto max-w-2xl">
          Esta web es una demo hecha por{' '}
          <a href="/" className="font-semibold text-white underline underline-offset-4">
            Daniel Cantor Studio
          </a>{' '}
          para mostrar cómo puede quedar la tuya. {demo.negocio} no existe: el nombre, las personas, los precios y la dirección son de ejemplo.
        </p>
      </div>

      <a
        href={cotizar}
        onClick={clickCotizar('flotante')}
        className="fixed bottom-4 left-4 z-40 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#111114] py-2 pr-4 pl-2 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:bg-black"
      >
        <span className="rounded-full bg-[#ffb26b] px-2 py-0.5 text-xs font-bold text-[#111114]">DEMO</span>
        Quiero una web así
      </a>

      <dialog
        ref={dialogo}
        aria-labelledby="demo-aviso-titulo"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-[#16161a] shadow-2xl backdrop:bg-black/50"
        style={{ colorScheme: 'light' }}
      >
        <div className="flex flex-col gap-4 p-6 sm:p-7">
          <p className="text-xs font-bold tracking-wide text-[#a9471a]">ESTO ES UNA DEMO</p>
          <h2 id="demo-aviso-titulo" className="text-xl leading-tight font-semibold">
            {aviso?.titulo}
          </h2>
          <p className="text-[0.9375rem] leading-relaxed text-[#45454f]">{aviso?.texto}</p>
          {aviso?.mensaje && (
            <blockquote className="rounded-xl bg-[#e7f6ec] px-4 py-3 text-[0.9375rem] leading-relaxed whitespace-pre-line text-[#123d25]">
              {aviso.mensaje}
            </blockquote>
          )}
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href={cotizar}
              onClick={clickCotizar('dialogo')}
              className="inline-flex min-h-11 items-center rounded-full bg-[#16161a] px-5 font-semibold text-white hover:bg-black"
            >
              Quiero una web así →
            </a>
            <button
              type="button"
              onClick={() => dialogo.current?.close()}
              className="inline-flex min-h-11 items-center rounded-full border border-[#16161a]/25 px-5 font-semibold hover:bg-black/5"
            >
              Seguir mirando
            </button>
          </div>
        </div>
      </dialog>
    </AvisoContext.Provider>
  )
}
