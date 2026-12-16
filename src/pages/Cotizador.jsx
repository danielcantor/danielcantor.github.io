/* global __DOLAR__ */
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import Seo from '../components/Seo.jsx'
import Acento from '../components/Acento.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import { cotizador } from '../data/cotizador.js'
import { servicios } from '../data/servicios.js'
import { site, absoluteUrl } from '../config/site.js'
import { sitio, persona, migas } from '../data/schema.js'
import { useLang, homePath, servicioPath, cotizadorPath, demosPath } from '../i18n/index.js'
import { trackEvent } from '../lib/analytics.js'

// Calculadora de presupuesto de diseño web: la persona elige tipo de sitio, páginas y extras,
// ve un rango estimado y lo manda (WhatsApp en español, email en inglés) con el mensaje armado.
// Precios, opciones y textos de cada opción: src/data/cotizador.js.
// En español se muestra en pesos al dólar oficial del día; en inglés, en dólares.
// Si no se pudo leer el dólar, la página en español también muestra dólares.

const textos = {
  es: {
    seoTitle: 'Calculadora de presupuesto de diseño web',
    seoDescription:
      'Calculá cuánto cuesta tu página web: elegí el tipo de sitio, las páginas y los extras, y mirá un presupuesto estimado al instante. Después lo charlamos por WhatsApp.',
    migas: 'Migas de pan',
    inicio: 'Inicio',
    servicio: 'Diseño web',
    corto: 'Calculadora de presupuesto',
    eyebrow: ['(Calculadora) ', 'Presupuesto estimado en un minuto'],
    h1: ['¿Cuánto cuesta ', 'tu página web?'],
    bajada:
      'Elegí qué necesitás y mirá el precio al instante. Cuando lo tengas, mandámelo por WhatsApp y te paso un presupuesto cerrado después del diagnóstico gratis.',
    ejemplo: 'Precios de ejemplo: esta calculadora todavía no tiene todos los precios definidos. Se cargan en src/data/cotizador.js.',
    form: 'Opciones del presupuesto',
    tipo: '¿Qué tipo de sitio necesitás?',
    paginas: '¿Necesitás más páginas?',
    paginasAyuda: (tipo, incluidas, extra) =>
      `${tipo} incluye ${incluidas === 1 ? 'una página' : `hasta ${incluidas} páginas`}. Cada página extra suma ${extra}.`,
    paginasEtiqueta: 'páginas extra',
    paginasLinea: (n) => `${n} ${n === 1 ? 'página extra' : 'páginas extra'}`,
    extras: '¿Qué extras querés sumar?',
    extrasAyuda: 'Son opcionales. Podés elegir varios o ninguno.',
    cadaUno: ' cada uno',
    cantidad: (unidad) => `Cantidad de ${unidad}`,
    restar: (e) => `Restar ${e}`,
    sumar: (e) => `Sumar ${e}`,
    plazo: 'Plazo, mantenimiento y hosting',
    recargo: (p) => `+${p}% sobre el total`,
    porMes: 'por mes',
    porAnio: 'el primer año',
    notaDolar: (valor, fecha) => `Pesos al dólar oficial (venta) de ${valor}${fecha ? `, actualizado el ${fecha}` : ''}. Fuente:`,
    sinDolar: 'Precios en dólares: ahora no pudimos leer la cotización del dólar oficial.',
    rubro: '¿A qué se dedica tu negocio?',
    rubroAyuda: 'Opcional. Va en el mensaje para que llegues con el contexto ya contado.',
    rubroPh: 'Por ejemplo: estudio contable en Palermo',
    resumen: 'Tu presupuesto estimado',
    a: ' a ',
    mas: (nombre, monto, periodo) => `Más ${monto} ${periodo} de ${nombre.toLowerCase()}`,
    enviar: 'Mandame este presupuesto',
    enviarCorto: 'Enviar',
    verDetalle: 'Ver el detalle',
    mensaje: {
      saludo: 'Hola Daniel, armé un presupuesto estimado en tu web.',
      tipo: 'Tipo de sitio',
      paginas: 'Páginas extra',
      extras: 'Extras',
      si: 'sí',
      negocio: 'Mi negocio',
      dolar: 'Dólar oficial',
      estimado: 'Estimado',
      cierre: '¿Lo charlamos?',
    },
  },
  en: {
    seoTitle: 'Website cost calculator',
    seoDescription:
      'Find out how much your website costs: pick the type of site, pages and add-ons, and see an instant estimate in US dollars. Then email it to me.',
    migas: 'Breadcrumb',
    inicio: 'Home',
    servicio: 'Web design',
    corto: 'Cost calculator',
    eyebrow: ['(Calculator) ', 'An estimate in one minute'],
    h1: ['How much does ', 'your website cost?'],
    bajada:
      'Pick what you need and see the price instantly. When you are ready, email it to me and I will send you a fixed quote after the free audit.',
    ejemplo: 'Sample prices: not all prices in this calculator are final yet. They live in src/data/cotizador.js.',
    form: 'Quote options',
    tipo: 'What kind of site do you need?',
    paginas: 'Need more pages?',
    paginasAyuda: (tipo, incluidas, extra) =>
      `${tipo} includes ${incluidas === 1 ? 'one page' : `up to ${incluidas} pages`}. Each extra page adds ${extra}.`,
    paginasEtiqueta: 'extra pages',
    paginasLinea: (n) => `${n} extra ${n === 1 ? 'page' : 'pages'}`,
    extras: 'Any add-ons?',
    extrasAyuda: 'All optional. Pick as many as you like, or none.',
    cadaUno: ' each',
    cantidad: (unidad) => `Number of ${unidad}`,
    restar: (e) => `Remove one of the ${e}`,
    sumar: (e) => `Add one more of the ${e}`,
    plazo: 'Timing and maintenance',
    recargo: (p) => `+${p}% on the total`,
    porMes: 'per month',
    porAnio: 'first year',
    rubro: 'What does your business do?',
    rubroAyuda: 'Optional. It goes in the email so I have the context.',
    rubroPh: 'For example: accounting firm in Miami',
    resumen: 'Your estimate',
    a: ' to ',
    mas: (nombre, monto, periodo) => `Plus ${monto} ${periodo} for ${nombre.toLowerCase()}`,
    enviar: 'Email me this quote',
    enviarCorto: 'Send',
    verDetalle: 'See the breakdown',
    asunto: 'Website quote from your calculator',
    mensaje: {
      saludo: 'Hi Daniel, I put together an estimate on your website.',
      tipo: 'Type of site',
      paginas: 'Extra pages',
      extras: 'Add-ons',
      si: 'yes',
      negocio: 'My business',
      estimado: 'Estimate',
      cierre: 'Can we talk?',
    },
  },
}

const servicioWeb = servicios.es.find((s) => s.id === 'sitios-web')
const disponible = (item, tipo) => !item?.soloPara || item.soloPara.includes(tipo)

// Dólar oficial: el del build (vite.config.js) y, en el navegador, el del día de DolarApi.
// Se guarda en el navegador 3 horas, como recomienda DolarApi, para no consultarlo en cada visita.
const DOLAR_DEL_BUILD = typeof __DOLAR__ === 'undefined' ? null : __DOLAR__
const DOLAR_GUARDADO = 'cotizador-dolar'
const DOLAR_VIGENCIA_MS = 3 * 60 * 60 * 1000

function useDolar(activo) {
  const [dolar, setDolar] = useState(DOLAR_DEL_BUILD)
  useEffect(() => {
    if (!activo) return
    let cancelado = false
    try {
      const guardado = JSON.parse(localStorage.getItem(DOLAR_GUARDADO))
      if (guardado?.dolar?.venta > 0 && Date.now() - guardado.consultado < DOLAR_VIGENCIA_MS) {
        setDolar(guardado.dolar)
        return
      }
    } catch {}
    fetch(cotizador.dolar.api)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const venta = Number(data?.venta)
        if (cancelado || !(venta > 0)) return
        const nuevo = { venta, fecha: data.fechaActualizacion }
        setDolar(nuevo)
        try {
          localStorage.setItem(DOLAR_GUARDADO, JSON.stringify({ consultado: Date.now(), dolar: nuevo }))
        } catch {}
      })
      .catch(() => {})
    return () => {
      cancelado = true
    }
  }, [activo])
  return dolar
}

const fechaDolar = (fecha) =>
  new Date(fecha).toLocaleDateString('es-AR', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'America/Argentina/Buenos_Aires' })

// Formato de moneda por idioma: pesos redondeados de a cien, dólares sin decimales.
function monedas(lang, dolar) {
  const ars = lang === 'es' && dolar?.venta > 0
  const moneda = ars ? 'ARS' : 'USD'
  const formato = new Intl.NumberFormat(lang === 'es' ? 'es-AR' : 'en-US', { style: 'currency', currency: moneda, maximumFractionDigits: 0 })
  const paso = ars ? 100 : 1
  const redondear = (n) => Math.round(n / paso) * paso
  // Convierte un monto en dólares a la moneda de la página.
  const desdeUsd = (usd) => (ars ? usd * dolar.venta : usd)
  const precio = (n) => formato.format(redondear(n))
  // Sin redondear, para montos exactos como el hosting o la cotización.
  const exacto = (n) => formato.format(Math.round(n))
  const rango = ({ min, max }, t) => (redondear(min) === redondear(max) ? precio(min) : `${precio(min)}${t.a}${precio(max)}`)
  return { moneda, redondear, desdeUsd, precio, exacto, rango }
}

const enMoneda = (m, { min, max }) => ({ min: m.desdeUsd(min), max: m.desdeUsd(max) })
const precioPaginaExtra = () => {
  const base = cotizador.tipos.find((t) => t.id === cotizador.paginaExtra.porcentajeDe)
  const factor = cotizador.paginaExtra.porcentaje / 100
  return { min: base.precio.min * factor, max: base.precio.max * factor }
}

// Suma lo elegido y devuelve el rango total y el detalle por línea (en la moneda de la página).
function calcular(lang, m, t, { tipoId, paginasExtra, extras, cantidades, urgente }) {
  const tipo = cotizador.tipos.find((x) => x.id === tipoId)
  const lineas = [{ clase: 'tipo', nombre: tipo[lang].nombre, ...enMoneda(m, tipo.precio) }]
  if (paginasExtra > 0) {
    const extra = enMoneda(m, precioPaginaExtra())
    lineas.push({ clase: 'paginas', nombre: t.paginasLinea(paginasExtra), min: extra.min * paginasExtra, max: extra.max * paginasExtra })
  }
  for (const extra of cotizador.extras) {
    if (!extras.has(extra.id) || !disponible(extra, tipoId)) continue
    const cantidad = extra.porCantidad ? cantidades[extra.id] ?? 1 : 1
    const precio = enMoneda(m, extra.precio)
    lineas.push({
      clase: 'extra',
      nombre: extra.porCantidad ? `${extra[lang].nombre} (${cantidad} ${extra[lang].unidad})` : extra[lang].nombre,
      min: precio.min * cantidad,
      max: precio.max * cantidad,
    })
  }
  const suma = (ls) => ls.reduce((acc, l) => ({ min: acc.min + l.min, max: acc.max + l.max }), { min: 0, max: 0 })
  if (urgente && cotizador.urgencia) {
    const subtotal = suma(lineas)
    const factor = cotizador.urgencia.recargo / 100
    lineas.push({
      clase: 'urgencia',
      nombre: `${cotizador.urgencia[lang].nombre} (+${cotizador.urgencia.recargo}%)`,
      min: subtotal.min * factor,
      max: subtotal.max * factor,
    })
  }
  return { tipo, lineas, total: suma(lineas) }
}

function Grupo({ numero, titulo, ayuda, children }) {
  return (
    <fieldset className="flex flex-col gap-4 border-t border-ink pt-5">
      <legend className="contents">
        <span className="flex items-baseline gap-3 text-[1.25rem] font-semibold tracking-[-0.02em] sm:text-2xl">
          <span aria-hidden="true" className="serif text-accent-text">{numero}</span>
          {titulo}
        </span>
      </legend>
      {ayuda && <p className="-mt-2 text-[0.9375rem] text-soft">{ayuda}</p>}
      {children}
    </fieldset>
  )
}

function Contador({ id, etiqueta, valor, min = 0, max, onChange, t }) {
  const boton =
    'inline-flex size-11 items-center justify-center rounded-full border border-line text-xl leading-none transition-colors hover:bg-ink hover:text-surface disabled:pointer-events-none disabled:opacity-35'
  return (
    <div className="flex items-center gap-3">
      <button type="button" className={boton} onClick={() => onChange(valor - 1)} disabled={valor <= min} aria-label={t.restar(etiqueta)}>
        −
      </button>
      <output id={id} aria-live="polite" aria-label={`${valor} ${etiqueta}`} className="min-w-8 text-center text-xl font-semibold tabular-nums">
        {valor}
      </output>
      <button type="button" className={boton} onClick={() => onChange(valor + 1)} disabled={valor >= max} aria-label={t.sumar(etiqueta)}>
        +
      </button>
    </div>
  )
}

const tarjeta =
  'flex cursor-pointer gap-3 rounded-2xl border border-line/30 bg-card p-4 transition-colors hover:border-ink has-checked:border-ink has-checked:ring-1 has-checked:ring-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent sm:p-5'
const control = 'mt-1 size-4.5 shrink-0 accent-[var(--color-ink)] focus-visible:outline-none'

function Opcion({ tipo = 'checkbox', name, checked, onChange, nombre, descripcion, precio, className = '' }) {
  return (
    <label className={`${tarjeta} ${className}`}>
      <input type={tipo} name={name} checked={checked} onChange={onChange} className={control} />
      <span className="flex flex-1 flex-col gap-1">
        <span className="text-[1.0625rem] font-semibold">{nombre}</span>
        <span className="text-[0.9375rem] text-soft">{descripcion}</span>
        {precio && <span className="text-[0.875rem] text-muted tabular-nums">{precio}</span>}
      </span>
    </label>
  )
}

// Barra fija en mobile con el total, que se actualiza mientras la persona elige opciones.
// Se esconde cuando se ve el resumen completo (en escritorio el resumen ya queda fijo al costado).
function BarraEstimado({ resumen, t, total, children }) {
  const [oculta, setOculta] = useState(false)
  useEffect(() => {
    const el = resumen.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setOculta(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [resumen])

  return (
    <div
      inert={oculta ? '' : undefined}
      aria-hidden={oculta || undefined}
      className={`fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-surface/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 lg:hidden ${oculta ? 'translate-y-full' : ''}`}
    >
      <a href="#resumen" className="flex min-w-0 flex-1 flex-col leading-tight">
        <span className="text-[0.8125rem] text-muted">{t.resumen}</span>
        <span className="truncate text-lg font-semibold tracking-[-0.02em] tabular-nums">{total}</span>
        <span className="sr-only">{t.verDetalle}</span>
      </a>
      {children}
    </div>
  )
}

export default function Cotizador() {
  const lang = useLang()
  const t = textos[lang]
  const dolar = useDolar(lang === 'es')
  const m = monedas(lang, dolar)
  const path = cotizadorPath(lang)

  const [tipoId, setTipoId] = useState(cotizador.tipos[0].id)
  const [paginasExtra, setPaginasExtra] = useState(0)
  const [extras, setExtras] = useState(() => new Set())
  const [cantidades, setCantidades] = useState({})
  const [urgente, setUrgente] = useState(false)
  const [mantenimiento, setMantenimiento] = useState(false)
  const [hosting, setHosting] = useState(false)
  const [rubro, setRubro] = useState('')
  const empezo = useRef(false)

  // ?tipo=landing (por ejemplo, desde una demo) deja ese tipo de sitio ya elegido.
  // Se lee después de cargar, porque el HTML prerenderizado no trae la query.
  const { search } = useLocation()
  useEffect(() => {
    const pedido = new URLSearchParams(search).get('tipo')
    if (cotizador.tipos.some((x) => x.id === pedido)) setTipoId(pedido)
  }, [search])
  const resumenRef = useRef(null)

  // Evento único por visita: alguien empezó a usar la calculadora.
  function interaccion() {
    if (empezo.current) return
    empezo.current = true
    trackEvent('cotizador_inicio', { idioma: lang })
  }
  const con = (fn) => (...args) => {
    interaccion()
    fn(...args)
  }

  const resultado = calcular(lang, m, t, { tipoId, paginasExtra, extras, cantidades, urgente })
  const { tipo, lineas, total } = resultado
  const paginaExtra = enMoneda(m, precioPaginaExtra())

  // Costos recurrentes, aparte del total.
  // El hosting tiene precio en pesos: solo se ofrece cuando la página está en pesos.
  const hostingDisponible = m.moneda === 'ARS' && cotizador.hosting && disponible(cotizador.hosting, tipoId)
  const precioHosting = cotizador.hosting ? cotizador.hosting.precioArs * (1 + (cotizador.hosting.gestion ?? 0) / 100) : 0
  const recurrentes = [
    mantenimiento && cotizador.mantenimiento && { item: cotizador.mantenimiento, texto: m.rango(enMoneda(m, cotizador.mantenimiento.precio), t), periodo: t.porMes },
    hosting && hostingDisponible && { item: cotizador.hosting, texto: m.exacto(precioHosting), periodo: t.porAnio },
  ].filter(Boolean)

  const tm = t.mensaje
  const elegidos = lineas.filter((l) => l.clase === 'extra')
  const mensaje = [
    tm.saludo,
    '',
    `• ${tm.tipo}: ${tipo[lang].nombre}`,
    paginasExtra > 0 ? `• ${tm.paginas}: ${paginasExtra}` : null,
    elegidos.length > 0 ? `• ${tm.extras}: ${elegidos.map((l) => l.nombre).join(', ')}` : null,
    urgente && cotizador.urgencia ? `• ${cotizador.urgencia[lang].nombre}: ${tm.si}` : null,
    ...recurrentes.map((r) => `• ${r.item[lang].nombre}: ${tm.si}`),
    rubro.trim() ? `• ${tm.negocio}: ${rubro.trim()}` : null,
    m.moneda === 'ARS' ? `• ${tm.dolar}: ${m.exacto(dolar.venta)}` : null,
    '',
    `${tm.estimado}: ${m.rango(total, t)}${recurrentes.map((r) => `. ${t.mas(r.item[lang].nombre, r.texto, r.periodo)}`).join('')}.`,
    tm.cierre,
  ]
    .filter((linea) => linea !== null)
    .join('\n')

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(t.asunto)}&body=${encodeURIComponent(mensaje)}`

  function alEnviar() {
    trackEvent('cotizador_enviar', {
      idioma: lang,
      tipo: tipoId,
      paginas_extra: paginasExtra,
      extras: cotizador.extras.filter((e) => extras.has(e.id) && disponible(e, tipoId)).map((e) => e.id).join(','),
      urgente,
      mantenimiento,
      hosting: hosting && hostingDisponible,
      estimado_min: m.redondear(total.min),
      estimado_max: m.redondear(total.max),
      moneda: m.moneda,
    })
  }

  let numero = 0
  const n = () => String(++numero).padStart(2, '0')

  return (
    <>
      <Seo
        title={t.seoTitle}
        description={t.seoDescription}
        path={path}
        alternates={{ es: cotizadorPath('es'), en: cotizadorPath('en') }}
        // Con precios de ejemplo la página no se indexa (y queda fuera del sitemap, ver src/routes.js).
        noindex={cotizador.preciosDeEjemplo}
        jsonLd={[sitio, persona(lang), migas(lang, t.corto, absoluteUrl(path))]}
      />

      <header className="mx-auto flex max-w-page flex-col gap-8 px-4 pt-6 pb-10 sm:gap-10 sm:px-6 sm:pt-10 lg:px-10">
        <nav aria-label={t.migas} className="text-sm text-muted">
          <ol className="flex flex-wrap gap-1.5">
            <li>
              <Link to={homePath(lang)} className="underline-offset-4 hover:underline">{t.inicio}</Link> <span aria-hidden="true">/</span>
            </li>
            <li>
              <Link to={servicioPath(servicioWeb.slugs, lang)} className="underline-offset-4 hover:underline">{t.servicio}</Link>{' '}
              <span aria-hidden="true">/</span>
            </li>
            <li aria-current="page" className="font-semibold text-ink">{t.corto}</li>
          </ol>
        </nav>

        <div className="flex flex-col gap-4 sm:gap-6">
          <p className="text-sm text-muted">
            <span className="font-semibold text-accent-text">{t.eyebrow[0]}</span>
            {t.eyebrow[1]}
          </p>
          <h1 className="max-w-[64rem] text-[clamp(2.25rem,5.6vw,4.75rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance">
            <Acento partes={t.h1} />
            <span aria-hidden="true" className="barra text-accent" />
          </h1>
        </div>

        <div className="grid gap-x-6 gap-y-4 border-t border-ink pt-4 sm:pt-6 lg:grid-cols-12">
          <p className="text-[1.0625rem] leading-[1.45] sm:text-xl lg:col-span-8">{t.bajada}</p>
        </div>

        {cotizador.preciosDeEjemplo && (
          <p role="note" className="rounded-xl bg-error-bg px-4 py-3 text-[0.9375rem] font-medium text-error-text">
            {t.ejemplo}
          </p>
        )}
      </header>

      <div className="mx-auto grid max-w-page gap-x-6 gap-y-12 px-4 pb-24 sm:px-6 sm:pb-32 lg:grid-cols-12 lg:px-10">
        <form onSubmit={(e) => e.preventDefault()} aria-label={t.form} data-clarity-mask="true" className="flex flex-col gap-12 lg:col-span-7">
          <Grupo
            numero={n()}
            titulo={t.tipo}
            ayuda={
              lang === 'es' && (
                <>
                  ¿No sabés cuál elegir?{' '}
                  <Link
                    to={demosPath()}
                    onClick={() => trackEvent('cta_click', { cta: 'demos', ubicacion: 'cotizador' })}
                    className="font-semibold text-accent-text underline underline-offset-4"
                  >
                    Mirá una demo de cada uno
                  </Link>
                </>
              )
            }
          >
            <div className="grid gap-3">
              {cotizador.tipos.map((x) => (
                <Opcion
                  key={x.id}
                  tipo="radio"
                  name="tipo"
                  checked={tipoId === x.id}
                  onChange={con(() => setTipoId(x.id))}
                  nombre={x[lang].nombre}
                  descripcion={x[lang].descripcion}
                  precio={m.rango(enMoneda(m, x.precio), t)}
                />
              ))}
            </div>
          </Grupo>

          <Grupo numero={n()} titulo={t.paginas} ayuda={t.paginasAyuda(tipo[lang].nombre, tipo.paginasIncluidas, m.rango(paginaExtra, t))}>
            <Contador
              id="paginas-extra"
              etiqueta={t.paginasEtiqueta}
              valor={paginasExtra}
              max={cotizador.maxExtras}
              t={t}
              onChange={con((v) => setPaginasExtra(Math.max(0, Math.min(cotizador.maxExtras, v))))}
            />
          </Grupo>

          <Grupo numero={n()} titulo={t.extras} ayuda={t.extrasAyuda}>
            <div className="grid gap-3 sm:grid-cols-2">
              {cotizador.extras
                .filter((extra) => disponible(extra, tipoId))
                .map((extra) => (
                  <div key={extra.id} className="flex flex-col gap-3">
                    <Opcion
                      className="h-full"
                      checked={extras.has(extra.id)}
                      onChange={con(() =>
                        setExtras((prev) => {
                          const next = new Set(prev)
                          next.has(extra.id) ? next.delete(extra.id) : next.add(extra.id)
                          return next
                        }),
                      )}
                      nombre={extra[lang].nombre}
                      descripcion={extra[lang].descripcion}
                      precio={`${m.rango(enMoneda(m, extra.precio), t)}${extra.porCantidad ? t.cadaUno : ''}`}
                    />
                    {extra.porCantidad && extras.has(extra.id) && (
                      <div className="flex flex-col gap-2 pl-1">
                        <span className="text-[0.875rem] text-muted">{t.cantidad(extra[lang].unidad)}</span>
                        <Contador
                          id={`cantidad-${extra.id}`}
                          etiqueta={extra[lang].unidad}
                          valor={cantidades[extra.id] ?? 1}
                          min={1}
                          max={extra.porCantidad.max}
                          t={t}
                          onChange={(v) => setCantidades((prev) => ({ ...prev, [extra.id]: Math.max(1, Math.min(extra.porCantidad.max, v)) }))}
                        />
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </Grupo>

          {(cotizador.urgencia || cotizador.mantenimiento || hostingDisponible) && (
            <Grupo numero={n()} titulo={t.plazo}>
              <div className="grid gap-3 sm:grid-cols-2">
                {cotizador.urgencia && (
                  <Opcion
                    checked={urgente}
                    onChange={con(() => setUrgente((v) => !v))}
                    nombre={cotizador.urgencia[lang].nombre}
                    descripcion={cotizador.urgencia[lang].descripcion}
                    precio={t.recargo(cotizador.urgencia.recargo)}
                  />
                )}
                {cotizador.mantenimiento && (
                  <Opcion
                    checked={mantenimiento}
                    onChange={con(() => setMantenimiento((v) => !v))}
                    nombre={cotizador.mantenimiento[lang].nombre}
                    descripcion={cotizador.mantenimiento[lang].descripcion}
                    precio={`${m.rango(enMoneda(m, cotizador.mantenimiento.precio), t)} ${t.porMes}`}
                  />
                )}
                {hostingDisponible && (
                  <Opcion
                    checked={hosting}
                    onChange={con(() => setHosting((v) => !v))}
                    nombre={cotizador.hosting.es.nombre}
                    descripcion={cotizador.hosting.es.descripcion}
                    precio={`${m.exacto(precioHosting)} ${t.porAnio}`}
                  />
                )}
              </div>
            </Grupo>
          )}

          <Grupo numero={n()} titulo={t.rubro} ayuda={t.rubroAyuda}>
            <label htmlFor="cotizador-rubro" className="sr-only">{t.rubro}</label>
            <input
              id="cotizador-rubro"
              type="text"
              value={rubro}
              maxLength={120}
              onChange={con((e) => setRubro(e.target.value))}
              placeholder={t.rubroPh}
              className="h-12 w-full border-0 border-b border-line bg-transparent px-0 text-lg placeholder:text-muted focus-visible:rounded-none focus-visible:outline-offset-4"
            />
          </Grupo>
        </form>

        <aside aria-labelledby="resumen" className="lg:col-span-5">
          <div ref={resumenRef} className="flex flex-col gap-5 rounded-3xl bg-night p-6 text-on-night sm:p-8 lg:sticky lg:top-28">
            <h2 id="resumen" className="text-sm text-night-text">{t.resumen}</h2>
            <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-1">
              <p className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em] tabular-nums">
                {m.precio(total.min)}
                {m.redondear(total.min) !== m.redondear(total.max) && (
                  <>
                    <span className="serif font-normal text-night-accent">{t.a}</span>
                    {m.precio(total.max)}
                  </>
                )}
              </p>
              {recurrentes.map((r) => (
                <p key={r.item[lang].nombre} className="text-night-text tabular-nums">
                  {t.mas(r.item[lang].nombre, r.texto, r.periodo)}
                </p>
              ))}
            </div>

            <ul className="flex flex-col gap-2 border-t border-night-line pt-4 text-[0.9375rem]">
              {lineas.map((l) => (
                <li key={l.nombre} className="flex justify-between gap-4">
                  <span>{l.nombre}</span>
                  <span className="text-night-text tabular-nums whitespace-nowrap">{m.rango(l, t)}</span>
                </li>
              ))}
            </ul>

            {lang === 'es' ? (
              <WhatsAppButton ubicacion="cotizador" message={mensaje} className="w-full" onClick={alEnviar}>
                {t.enviar}
              </WhatsAppButton>
            ) : (
              <a
                href={mailto}
                onClick={() => {
                  trackEvent('click_email', { ubicacion: 'cotizador' })
                  alEnviar()
                }}
                className="btn btn-accent h-13 w-full px-6"
              >
                {t.enviar} <span aria-hidden="true">→</span>
              </a>
            )}

            <ul className="flex flex-col gap-2 text-[0.8125rem] text-night-text">
              {cotizador.notas[lang].map((nota) => (
                <li key={nota}>{nota}</li>
              ))}
              {lang === 'es' &&
                (m.moneda === 'ARS' ? (
                  <li>
                    {t.notaDolar(m.exacto(dolar.venta), dolar.fecha ? fechaDolar(dolar.fecha) : null)}{' '}
                    <a href={cotizador.dolar.fuente.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {cotizador.dolar.fuente.nombre}
                    </a>
                    .
                  </li>
                ) : (
                  <li>{t.sinDolar}</li>
                ))}
            </ul>
          </div>
        </aside>
      </div>

      <BarraEstimado resumen={resumenRef} t={t} total={m.rango(total, t)}>
        {lang === 'es' ? (
          <WhatsAppButton ubicacion="cotizador_barra" message={mensaje} className="h-12 shrink-0 px-5" onClick={alEnviar}>
            {t.enviarCorto}
          </WhatsAppButton>
        ) : (
          <a
            href={mailto}
            onClick={() => {
              trackEvent('click_email', { ubicacion: 'cotizador_barra' })
              alEnviar()
            }}
            className="btn btn-accent h-12 shrink-0 px-5"
          >
            {t.enviarCorto} <span aria-hidden="true">→</span>
          </a>
        )}
      </BarraEstimado>
    </>
  )
}
