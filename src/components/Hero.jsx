import { Link } from 'react-router'
import { trackEvent } from '../lib/analytics.js'
import { servicios } from '../data/servicios.js'
import { useLang, useT, servicioPath } from '../i18n/index.js'
import Acento from './Acento.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'

export default function Hero() {
  const t = useT()
  const lang = useLang()

  return (
    <section id="inicio" className="mx-auto flex max-w-page flex-col gap-10 px-4 pt-8 pb-10 sm:gap-14 sm:px-6 sm:pt-14 sm:pb-14 lg:px-10 lg:pt-18">
      <h1 className="hero-titulo max-w-[74rem] text-[clamp(2.75rem,7.6vw,6.5rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance">
        <span className="hero-texto">
          <Acento partes={t.hero.titulo} />
          <span aria-hidden="true" className="barra hero-barra text-accent" />
        </span>
      </h1>
      <div className="hero-regla grid gap-x-6 gap-y-5 border-t border-ink pt-4 sm:pt-6 lg:grid-cols-12">
        <p className="text-sm text-muted lg:col-span-3">
          <span className="font-semibold text-accent-text">(01) </span>
          {t.hero.eyebrow}
        </p>
        <p style={{ '--i': 1 }} className="text-[1.0625rem] leading-[1.45] sm:text-xl lg:col-span-5">
          {t.hero.bajada}
        </p>
        {/* Mientras estos botones se ven, la barra fija de mobile sería redundante. */}
        <div data-oculta-barra-cta style={{ '--i': 2 }} className="flex flex-col items-start gap-3 lg:col-span-4">
          <a
            href="#contacto"
            onClick={() => trackEvent('cta_click', { cta: 'diagnostico', ubicacion: 'hero' })}
            className="btn btn-accent h-14 w-full justify-between px-6.5 sm:w-auto sm:justify-center"
          >
            {t.cta.diagnostico} <span aria-hidden="true">→</span>
          </a>
          {/* En inglés el contacto directo es por email (ver Contacto), así que no va WhatsApp. */}
          {t.contacto.whatsapp && (
            <WhatsAppButton ubicacion="hero" variante="contorno" className="h-14 w-full justify-center sm:w-auto">
              {t.hero.whatsapp}
            </WhatsAppButton>
          )}
          <p className="text-sm text-muted">{t.hero.nota}</p>
        </div>
        {/* Accesos directos a cada servicio: muchas visitas no bajan hasta la sección de servicios. */}
        <nav
          aria-labelledby="hero-servicios"
          style={{ '--i': 3 }}
          className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-4 lg:col-span-12"
        >
          <p id="hero-servicios" className="text-sm text-muted">{t.hero.servicios}</p>
          <ul className="flex flex-wrap gap-2.5">
            {servicios[lang].map((servicio) => (
              <li key={servicio.id}>
                <Link
                  to={servicioPath(servicio.slugs, lang)}
                  onClick={() => trackEvent('select_content', { content_type: 'servicio', content_id: servicio.id, ubicacion: 'hero' })}
                  className="btn btn-outline h-11 px-4.5 text-sm"
                >
                  {servicio.titulo} <span aria-hidden="true">&nbsp;→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
