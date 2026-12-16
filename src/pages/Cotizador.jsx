import { useRef, useState } from 'react'
import { Link } from 'react-router'
import Seo from '../components/Seo.jsx'
import Acento from '../components/Acento.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import { cotizador } from '../data/cotizador.js'
import { servicios } from '../data/servicios.js'
import { absoluteUrl } from '../config/site.js'
import { sitio, persona, migas } from '../data/schema.js'
import { homePath, servicioPath, cotizadorPath } from '../i18n/index.js'
import { trackEvent } from '../lib/analytics.js'

// Calculadora de presupuesto de diseño web: la persona elige tipo de sitio, páginas y extras,
// ve un rango estimado y lo manda por WhatsApp con un mensaje ya armado.
// Precios y opciones: src/data/cotizador.js. Solo en español.

const lang = 'es'
const path = cotizadorPath()
const servicioWeb = servicios.es.find((s) => s.id === 'sitios-web')

const formato = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: cotizador.moneda,
  maximumFractionDigits: 0,
})
// Redondea a montos "lindos": de a mil en pesos y de a diez en dólares.
const paso = cotizador.moneda === 'USD' ? 10 : 1000
const redondear = (n) => Math.round(n / paso) * paso
const precio = (n) => formato.format(redondear(n))
const rango = ({ min, max }) => (min === max ? precio(min) : `${precio(min)} a ${precio(max)}`)

const disponible = (extra, tipo) => !extra.soloPara || extra.soloPara.includes(tipo)

// Suma lo elegido y devuelve el rango total, el detalle por línea y el mantenimiento aparte.
function calcular({ tipoId, paginasExtra, extras, cantidades, urgente }) {
  const tipo = cotizador.tipos.find((t) => t.id === tipoId)
  const lineas = [{ clase: 'tipo', nombre: tipo.nombre, ...tipo.precio }]
  if (paginasExtra > 0) {
    lineas.push({
      clase: 'paginas',
      nombre: `${paginasExtra} ${paginasExtra === 1 ? 'página extra' : 'páginas extra'}`,
      min: cotizador.paginaExtra.min * paginasExtra,
      max: cotizador.paginaExtra.max * paginasExtra,
    })
  }
  for (const extra of cotizador.extras) {
    if (!extras.has(extra.id) || !disponible(extra, tipoId)) continue
    const cantidad = extra.porCantidad ? cantidades[extra.id] ?? 1 : 1
    lineas.push({
      clase: 'extra',
      nombre: extra.porCantidad ? `${extra.nombre} (${cantidad} ${extra.porCantidad.unidad})` : extra.nombre,
      min: extra.precio.min * cantidad,
      max: extra.precio.max * cantidad,
    })
  }
  const subtotal = lineas.reduce((acc, l) => ({ min: acc.min + l.min, max: acc.max + l.max }), { min: 0, max: 0 })
  if (urgente && cotizador.urgencia) {
    const factor = cotizador.urgencia.recargo / 100
    lineas.push({ clase: 'urgencia', nombre: `${cotizador.urgencia.nombre} (+${cotizador.urgencia.recargo}%)`, min: subtotal.min * factor, max: subtotal.max * factor })
  }
  const total = lineas.reduce((acc, l) => ({ min: acc.min + l.min, max: acc.max + l.max }), { min: 0, max: 0 })
  return { tipo, lineas, total }
}

function mensajeWhatsApp({ tipo, lineas, total }, { paginasExtra, urgente, mantenimiento, rubro }) {
  const extras = lineas.filter((l) => l.clase === 'extra')
  const partes = [
    'Hola Daniel, armé un presupuesto estimado en tu web.',
    '',
    `• Tipo de sitio: ${tipo.nombre}`,
    paginasExtra > 0 ? `• Páginas extra: ${paginasExtra}` : null,
    extras.length > 0 ? `• Extras: ${extras.map((l) => l.nombre).join(', ')}` : null,
    urgente && cotizador.urgencia ? `• ${cotizador.urgencia.nombre}: sí` : null,
    mantenimiento && cotizador.mantenimiento ? `• ${cotizador.mantenimiento.nombre}: sí` : null,
    rubro.trim() ? `• Mi negocio: ${rubro.trim()}` : null,
    '',
    `Estimado: ${rango(total)}${mantenimiento && cotizador.mantenimiento ? `, más ${rango(cotizador.mantenimiento.precio)} por mes de mantenimiento` : ''}.`,
    '¿Lo charlamos?',
  ]
  return partes.filter((p) => p !== null).join('\n')
}

const tarjeta =
  'flex cursor-pointer gap-3 rounded-2xl border border-line/30 bg-card p-4 transition-colors hover:border-ink has-checked:border-ink has-checked:ring-1 has-checked:ring-ink has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent sm:p-5'
const control = 'mt-1 size-4.5 shrink-0 accent-[var(--color-ink)] focus-visible:outline-none'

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

function Contador({ id, etiqueta, valor, min = 0, max, onChange }) {
  const boton =
    'inline-flex size-11 items-center justify-center rounded-full border border-line text-xl leading-none transition-colors hover:bg-ink hover:text-surface disabled:pointer-events-none disabled:opacity-35'
  return (
    <div className="flex items-center gap-3">
      <button type="button" className={boton} onClick={() => onChange(valor - 1)} disabled={valor <= min} aria-label={`Restar ${etiqueta}`}>
        −
      </button>
      <output id={id} aria-live="polite" aria-label={`${valor} ${etiqueta}`} className="min-w-8 text-center text-xl font-semibold tabular-nums">
        {valor}
      </output>
      <button type="button" className={boton} onClick={() => onChange(valor + 1)} disabled={valor >= max} aria-label={`Sumar ${etiqueta}`}>
        +
      </button>
    </div>
  )
}

export default function Cotizador() {
  const [tipoId, setTipoId] = useState(cotizador.tipos[1]?.id ?? cotizador.tipos[0].id)
  const [paginasExtra, setPaginasExtra] = useState(0)
  const [extras, setExtras] = useState(() => new Set())
  const [cantidades, setCantidades] = useState({})
  const [urgente, setUrgente] = useState(false)
  const [mantenimiento, setMantenimiento] = useState(false)
  const [rubro, setRubro] = useState('')
  const empezo = useRef(false)

  // Evento único por visita: alguien empezó a usar la calculadora.
  function interaccion() {
    if (empezo.current) return
    empezo.current = true
    trackEvent('cotizador_inicio')
  }

  function toggleExtra(id) {
    interaccion()
    setExtras((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const eleccion = { tipoId, paginasExtra, extras, cantidades, urgente }
  const resultado = calcular(eleccion)
  const mensaje = mensajeWhatsApp(resultado, { paginasExtra, urgente, mantenimiento, rubro })
  const tipo = resultado.tipo
  let numero = 0
  const n = () => String(++numero).padStart(2, '0')

  const titulo = 'Calculadora de presupuesto de diseño web'
  const descripcion =
    'Calculá cuánto cuesta tu página web: elegí el tipo de sitio, las páginas y los extras, y mirá un presupuesto estimado al instante. Después lo charlamos por WhatsApp.'

  return (
    <>
      <Seo
        title={titulo}
        description={descripcion}
        path={path}
        alternates={{ es: path }}
        // Con precios de ejemplo la página no se indexa (y queda fuera del sitemap, ver src/routes.js).
        noindex={cotizador.preciosDeEjemplo}
        jsonLd={[sitio, persona(lang), migas(lang, 'Calculadora de presupuesto', absoluteUrl(path))]}
      />

      <header className="mx-auto flex max-w-page flex-col gap-8 px-4 pt-6 pb-10 sm:gap-10 sm:px-6 sm:pt-10 lg:px-10">
        <nav aria-label="Migas de pan" className="text-sm text-muted">
          <ol className="flex flex-wrap gap-1.5">
            <li>
              <Link to={homePath(lang)} className="underline-offset-4 hover:underline">Inicio</Link> <span aria-hidden="true">/</span>
            </li>
            <li>
              <Link to={servicioPath(servicioWeb.slugs, lang)} className="underline-offset-4 hover:underline">Diseño web</Link>{' '}
              <span aria-hidden="true">/</span>
            </li>
            <li aria-current="page" className="font-semibold text-ink">Calculadora de presupuesto</li>
          </ol>
        </nav>

        <div className="flex flex-col gap-4 sm:gap-6">
          <p className="text-sm text-muted">
            <span className="font-semibold text-accent-text">(Calculadora) </span>
            Presupuesto estimado en un minuto
          </p>
          <h1 className="max-w-[64rem] text-[clamp(2.25rem,5.6vw,4.75rem)] leading-[1] font-semibold tracking-[-0.045em] text-balance">
            <Acento partes={['¿Cuánto cuesta ', 'tu página web?']} />
            <span aria-hidden="true" className="barra text-accent" />
          </h1>
        </div>

        <div className="grid gap-x-6 gap-y-4 border-t border-ink pt-4 sm:pt-6 lg:grid-cols-12">
          <p className="text-[1.0625rem] leading-[1.45] sm:text-xl lg:col-span-8">
            Elegí qué necesitás y mirá un rango de precio al instante. Cuando lo tengas, mandámelo por WhatsApp y te paso un
            presupuesto cerrado después del diagnóstico gratis.
          </p>
        </div>

        {cotizador.preciosDeEjemplo && (
          <p role="note" className="rounded-xl bg-error-bg px-4 py-3 text-[0.9375rem] font-medium text-error-text">
            Precios de ejemplo: esta calculadora todavía no tiene los precios reales. Se cargan en src/data/cotizador.js.
          </p>
        )}
      </header>

      <div className="mx-auto grid max-w-page gap-x-6 gap-y-12 px-4 pb-24 sm:px-6 sm:pb-32 lg:grid-cols-12 lg:px-10">
        <form
          onSubmit={(e) => e.preventDefault()}
          aria-label="Opciones del presupuesto"
          data-clarity-mask="true"
          className="flex flex-col gap-12 lg:col-span-7"
        >
          <Grupo numero={n()} titulo="¿Qué tipo de sitio necesitás?">
            <div className="grid gap-3">
              {cotizador.tipos.map((t) => (
                <label key={t.id} className={tarjeta}>
                  <input
                    type="radio"
                    name="tipo"
                    value={t.id}
                    checked={tipoId === t.id}
                    onChange={() => {
                      interaccion()
                      setTipoId(t.id)
                    }}
                    className={control}
                  />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[1.0625rem] font-semibold">{t.nombre}</span>
                      <span className="text-[0.9375rem] text-muted tabular-nums">{rango(t.precio)}</span>
                    </span>
                    <span className="text-[0.9375rem] text-soft">{t.descripcion}</span>
                  </span>
                </label>
              ))}
            </div>
          </Grupo>

          <Grupo
            numero={n()}
            titulo="¿Necesitás más páginas?"
            ayuda={`${tipo.nombre} incluye ${tipo.paginasIncluidas === 1 ? 'una página' : `hasta ${tipo.paginasIncluidas} páginas`}. Cada página extra suma ${rango(cotizador.paginaExtra)}.`}
          >
            <Contador
              id="paginas-extra"
              etiqueta="páginas extra"
              valor={paginasExtra}
              max={cotizador.maxExtras}
              onChange={(v) => {
                interaccion()
                setPaginasExtra(Math.max(0, Math.min(cotizador.maxExtras, v)))
              }}
            />
          </Grupo>

          <Grupo numero={n()} titulo="¿Qué extras querés sumar?" ayuda="Son opcionales. Podés elegir varios o ninguno.">
            <div className="grid gap-3 sm:grid-cols-2">
              {cotizador.extras
                .filter((extra) => disponible(extra, tipoId))
                .map((extra) => (
                  <div key={extra.id} className="flex flex-col gap-3">
                    <label className={`${tarjeta} h-full`}>
                      <input type="checkbox" checked={extras.has(extra.id)} onChange={() => toggleExtra(extra.id)} className={control} />
                      <span className="flex flex-1 flex-col gap-1">
                        <span className="text-[1.0625rem] font-semibold">{extra.nombre}</span>
                        <span className="text-[0.9375rem] text-soft">{extra.descripcion}</span>
                        <span className="text-[0.875rem] text-muted tabular-nums">
                          {rango(extra.precio)}
                          {extra.porCantidad && ' cada uno'}
                        </span>
                      </span>
                    </label>
                    {extra.porCantidad && extras.has(extra.id) && (
                      <div className="flex flex-col gap-2 pl-1">
                        <span className="text-[0.875rem] text-muted">Cantidad de {extra.porCantidad.unidad}</span>
                        <Contador
                          id={`cantidad-${extra.id}`}
                          etiqueta={extra.porCantidad.unidad}
                          valor={cantidades[extra.id] ?? 1}
                          min={1}
                          max={extra.porCantidad.max}
                          onChange={(v) =>
                            setCantidades((prev) => ({ ...prev, [extra.id]: Math.max(1, Math.min(extra.porCantidad.max, v)) }))
                          }
                        />
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </Grupo>

          {(cotizador.urgencia || cotizador.mantenimiento) && (
            <Grupo numero={n()} titulo="Plazo y mantenimiento">
              <div className="grid gap-3 sm:grid-cols-2">
                {cotizador.urgencia && (
                  <label className={tarjeta}>
                    <input
                      type="checkbox"
                      checked={urgente}
                      onChange={() => {
                        interaccion()
                        setUrgente((v) => !v)
                      }}
                      className={control}
                    />
                    <span className="flex flex-1 flex-col gap-1">
                      <span className="text-[1.0625rem] font-semibold">{cotizador.urgencia.nombre}</span>
                      <span className="text-[0.9375rem] text-soft">{cotizador.urgencia.descripcion}</span>
                      <span className="text-[0.875rem] text-muted">+{cotizador.urgencia.recargo}% sobre el total</span>
                    </span>
                  </label>
                )}
                {cotizador.mantenimiento && (
                  <label className={tarjeta}>
                    <input
                      type="checkbox"
                      checked={mantenimiento}
                      onChange={() => {
                        interaccion()
                        setMantenimiento((v) => !v)
                      }}
                      className={control}
                    />
                    <span className="flex flex-1 flex-col gap-1">
                      <span className="text-[1.0625rem] font-semibold">{cotizador.mantenimiento.nombre}</span>
                      <span className="text-[0.9375rem] text-soft">{cotizador.mantenimiento.descripcion}</span>
                      <span className="text-[0.875rem] text-muted tabular-nums">{rango(cotizador.mantenimiento.precio)} por mes</span>
                    </span>
                  </label>
                )}
              </div>
            </Grupo>
          )}

          <Grupo numero={n()} titulo="¿A qué se dedica tu negocio?" ayuda="Opcional. Va en el mensaje para que llegues con el contexto ya contado.">
            <label htmlFor="cotizador-rubro" className="sr-only">A qué se dedica tu negocio</label>
            <input
              id="cotizador-rubro"
              type="text"
              value={rubro}
              maxLength={120}
              onChange={(e) => {
                interaccion()
                setRubro(e.target.value)
              }}
              placeholder="Por ejemplo: estudio contable en Palermo"
              className="h-12 w-full border-0 border-b border-line bg-transparent px-0 text-lg placeholder:text-muted focus-visible:rounded-none focus-visible:outline-offset-4"
            />
          </Grupo>
        </form>

        <aside aria-labelledby="resumen" className="lg:col-span-5">
          <div data-oculta-barra-cta className="flex flex-col gap-5 rounded-3xl bg-night p-6 text-on-night sm:p-8 lg:sticky lg:top-28">
            <h2 id="resumen" className="text-sm text-night-text">Tu presupuesto estimado</h2>
            <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-1">
              <p className="text-[clamp(1.75rem,3.2vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em] tabular-nums">
                {precio(resultado.total.min)}
                {resultado.total.min !== resultado.total.max && (
                  <>
                    <span className="serif font-normal text-night-accent"> a </span>
                    {precio(resultado.total.max)}
                  </>
                )}
              </p>
              {mantenimiento && cotizador.mantenimiento && (
                <p className="text-night-text tabular-nums">Más {rango(cotizador.mantenimiento.precio)} por mes de mantenimiento</p>
              )}
            </div>

            <ul className="flex flex-col gap-2 border-t border-night-line pt-4 text-[0.9375rem]">
              {resultado.lineas.map((l) => (
                <li key={l.nombre} className="flex justify-between gap-4">
                  <span>{l.nombre}</span>
                  <span className="text-night-text tabular-nums whitespace-nowrap">{rango(l)}</span>
                </li>
              ))}
            </ul>

            <WhatsAppButton
              ubicacion="cotizador"
              message={mensaje}
              className="w-full"
              onClick={() =>
                trackEvent('cotizador_whatsapp', {
                  tipo: tipoId,
                  paginas_extra: paginasExtra,
                  extras: cotizador.extras.filter((e) => extras.has(e.id) && disponible(e, tipoId)).map((e) => e.id).join(','),
                  urgente,
                  mantenimiento,
                  estimado_min: redondear(resultado.total.min),
                  estimado_max: redondear(resultado.total.max),
                  moneda: cotizador.moneda,
                })
              }
            >
              Mandame este presupuesto
            </WhatsAppButton>

            <ul className="flex flex-col gap-2 text-[0.8125rem] text-night-text">
              {cotizador.notas.map((nota) => (
                <li key={nota}>{nota}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </>
  )
}
