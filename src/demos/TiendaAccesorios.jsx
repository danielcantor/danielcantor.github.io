import { useEffect, useState } from 'react'
import DemoMarco, { useDemoAviso } from './DemoMarco.jsx'

// Demo de tienda online chica: accesorios de una marca ficticia.
// Catálogo, filtros y carrito funcionan en el navegador; el checkout es de muestra y no cobra nada.
// Paleta: lavanda, tinta violeta, rosa y lima.

const c = { fondo: '#ece9ff', tinta: '#16123a', suave: '#4a4574', rosa: '#ff5c8a', lima: '#c8f169', papel: '#ffffff' }

const ENVIO_GRATIS = 60000
const ENVIO = 6500

const productos = [
  { id: 'tote-lima', nombre: 'Tote bag Lunes', categoria: 'Bolsos', precio: 18900, forma: 'tote', color: '#c8f169', detalle: 'Lona gruesa, bolsillo interno' },
  { id: 'rinonera-rosa', nombre: 'Riñonera Atajo', categoria: 'Bolsos', precio: 24500, forma: 'rinonera', color: '#ff5c8a', detalle: 'Cierre reforzado, correa regulable' },
  { id: 'piluso-violeta', nombre: 'Piluso Siesta', categoria: 'Gorros', precio: 15900, forma: 'piluso', color: '#7b61ff', detalle: 'Algodón, talle único' },
  { id: 'gorra-crema', nombre: 'Gorra Vereda', categoria: 'Gorros', precio: 17500, forma: 'gorra', color: '#f4e3c3', detalle: 'Visera curva, ajuste trasero' },
  { id: 'medias-rayas', nombre: 'Medias Recreo', categoria: 'Medias', precio: 6900, forma: 'medias', color: '#ffb547', detalle: 'Pack de 2 pares, talle 36 a 43' },
  { id: 'medias-puntos', nombre: 'Medias Feriado', categoria: 'Medias', precio: 6900, forma: 'medias', color: '#5ad1ff', detalle: 'Pack de 2 pares, talle 36 a 43' },
  { id: 'llavero', nombre: 'Llavero Bocadito', categoria: 'Chiches', precio: 4500, forma: 'llavero', color: '#ff5c8a', detalle: 'Acrílico, 5 cm' },
  { id: 'tote-violeta', nombre: 'Tote bag Domingo', categoria: 'Bolsos', precio: 18900, forma: 'tote', color: '#7b61ff', detalle: 'Lona gruesa, bolsillo interno' },
]

const categorias = ['Todo', 'Bolsos', 'Gorros', 'Medias', 'Chiches']
const ordenes = [
  ['destacados', 'Destacados'],
  ['menor', 'Menor precio'],
  ['mayor', 'Mayor precio'],
]

const pesos = (n) => `$ ${n.toLocaleString('es-AR')}`

export default function TiendaAccesorios() {
  return (
    <DemoMarco
      slug="tienda-accesorios"
      seoTitle="Demo: tienda online de accesorios"
      seoDescription="Demo de tienda online chica, con catálogo, filtros y carrito. Marca ficticia: el checkout es de muestra y no cobra nada. Hecha como ejemplo por Daniel Cantor Studio."
    >
      <Tienda />
    </DemoMarco>
  )
}

function Tienda() {
  const avisar = useDemoAviso()
  const [categoria, setCategoria] = useState('Todo')
  const [orden, setOrden] = useState('destacados')
  const [carrito, setCarrito] = useState({})
  const [abierto, setAbierto] = useState(false)
  const [agregado, setAgregado] = useState(null)

  const lista = productos
    .filter((p) => categoria === 'Todo' || p.categoria === categoria)
    .slice()
    .sort((a, b) => (orden === 'menor' ? a.precio - b.precio : orden === 'mayor' ? b.precio - a.precio : 0))

  const lineas = Object.entries(carrito)
    .filter(([, cant]) => cant > 0)
    .map(([id, cant]) => ({ ...productos.find((p) => p.id === id), cant }))
  const unidades = lineas.reduce((s, l) => s + l.cant, 0)
  const subtotal = lineas.reduce((s, l) => s + l.cant * l.precio, 0)
  const envio = subtotal >= ENVIO_GRATIS || subtotal === 0 ? 0 : ENVIO
  const falta = Math.max(0, ENVIO_GRATIS - subtotal)

  const cambiar = (id, delta) => setCarrito((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }))

  function agregar(p) {
    cambiar(p.id, 1)
    setAgregado(p.id)
  }

  useEffect(() => {
    if (!agregado) return
    const t = setTimeout(() => setAgregado(null), 1400)
    return () => clearTimeout(t)
  }, [agregado])

  // Con el carrito abierto, Escape lo cierra.
  useEffect(() => {
    if (!abierto) return
    const alTeclear = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', alTeclear)
    return () => window.removeEventListener('keydown', alTeclear)
  }, [abierto])

  function finalizar() {
    setAbierto(false)
    avisar({
      accion: 'checkout',
      titulo: 'Acá seguiría el pago',
      texto: `En la tienda real, el cliente completa sus datos de envío y paga con tarjeta, transferencia o Mercado Pago. Te llega el pedido por mail y el stock se descuenta solo. Como es una demo, no se cobra nada: tu carrito de ${unidades} ${unidades === 1 ? 'producto' : 'productos'} por ${pesos(subtotal + envio)} queda acá.`,
    })
  }

  return (
    <div style={{ background: c.fondo, color: c.tinta }} className="font-sans">
      <p className="px-4 py-2 text-center text-sm font-bold" style={{ background: c.lima }}>
        Envío gratis a todo el país desde {pesos(ENVIO_GRATIS)}
      </p>

      <header className="sticky top-0 z-30" style={{ background: c.tinta, color: c.fondo }}>
        <div className="mx-auto flex max-w-[78rem] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#inicio" className="text-2xl font-black tracking-[-0.06em] lowercase">
            maqueta<span style={{ color: c.rosa }}>.</span>
          </a>
          <nav aria-label="Categorías" className="hidden gap-5 text-[0.9375rem] font-semibold md:flex">
            {categorias.slice(1).map((cat) => (
              <a
                key={cat}
                href="#catalogo"
                onClick={() => setCategoria(cat)}
                className="underline-offset-4 hover:underline"
              >
                {cat}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setAbierto(true)}
            className="relative inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-bold"
            style={{ background: c.rosa, color: c.tinta }}
          >
            <Bolsa /> Carrito
            <span className="rounded-full px-2 text-sm tabular-nums" style={{ background: c.tinta, color: c.fondo }} aria-label={`${unidades} productos`}>
              {unidades}
            </span>
          </button>
        </div>
      </header>

      <section id="inicio" className="overflow-hidden">
        <div className="mx-auto grid max-w-[78rem] items-center gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1.1fr] md:py-16">
          <div className="flex flex-col items-start gap-6">
            <p className="rounded-full px-3.5 py-1.5 text-sm font-bold" style={{ background: c.papel }}>
              Colección verano
            </p>
            <h1 className="text-[clamp(3rem,7.5vw,6rem)] leading-[0.88] font-black tracking-[-0.06em]">Cosas lindas para llevar a todos lados.</h1>
            <p className="max-w-md text-lg" style={{ color: c.suave }}>
              Bolsos, gorros y medias hechos en tandas chicas. Elegí, sumá al carrito y te lo mandamos a tu casa.
            </p>
            <a href="#catalogo" className="inline-flex min-h-13 items-center rounded-full px-7 font-bold" style={{ background: c.tinta, color: c.fondo }}>
              Ver el catálogo
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[productos[0], productos[2], productos[4], productos[1]].map((p, i) => (
              <div key={p.id} className={`aspect-square rounded-[2rem] p-5 ${i % 2 ? 'translate-y-6' : ''}`} style={{ background: i === 1 || i === 2 ? c.tinta : c.papel }}>
                <Producto forma={p.forma} color={p.color} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="catalogo" aria-labelledby="catalogo-titulo" className="mx-auto flex max-w-[78rem] scroll-mt-20 flex-col gap-8 px-4 pt-10 pb-24 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="catalogo-titulo" className="text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-black tracking-[-0.05em]">
            Catálogo
          </h2>
          <label className="flex items-center gap-2 text-[0.9375rem] font-semibold">
            Ordenar
            <select
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
              className="min-h-11 rounded-full border-2 bg-white px-4 text-base"
              style={{ borderColor: c.tinta }}
            >
              {ordenes.map(([valor, texto]) => (
                <option key={valor} value={valor}>
                  {texto}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Filtrar por categoría" role="group">
          {categorias.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={categoria === cat}
              onClick={() => setCategoria(cat)}
              className="min-h-11 rounded-full border-2 px-5 font-bold"
              style={categoria === cat ? { background: c.tinta, color: c.fondo, borderColor: c.tinta } : { borderColor: c.tinta }}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {lista.map((p) => (
            <li key={p.id} className="flex flex-col gap-3 rounded-[1.75rem] p-3 sm:p-4" style={{ background: c.papel }}>
              <div className="aspect-square rounded-[1.25rem] p-4" style={{ background: c.fondo }}>
                <Producto forma={p.forma} color={p.color} />
              </div>
              <div className="flex flex-1 flex-col gap-1 px-1">
                <h3 className="text-lg leading-tight font-bold">{p.nombre}</h3>
                <p className="text-sm" style={{ color: c.suave }}>{p.detalle}</p>
                <p className="mt-auto pt-2 text-lg font-black tabular-nums">{pesos(p.precio)}</p>
              </div>
              <button
                type="button"
                onClick={() => agregar(p)}
                className="min-h-11 rounded-full font-bold transition-colors"
                style={agregado === p.id ? { background: c.lima, color: c.tinta } : { background: c.tinta, color: c.fondo }}
              >
                {agregado === p.id ? 'Agregado ✓' : 'Agregar'}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Cómo comprar" style={{ background: c.tinta, color: c.fondo }}>
        <ul className="mx-auto grid max-w-[78rem] gap-8 px-4 py-14 sm:px-6 md:grid-cols-3">
          {[
            ['Envíos a todo el país', `Gratis desde ${pesos(ENVIO_GRATIS)}. En CABA llega en 48 horas.`],
            ['Pagás como quieras', 'Tarjeta, transferencia o Mercado Pago.'],
            ['Cambios sin vueltas', 'Tenés 30 días para cambiar talle o color.'],
          ].map(([titulo, texto]) => (
            <li key={titulo} className="flex flex-col gap-2">
              <h2 className="text-xl font-black" style={{ color: c.lima }}>{titulo}</h2>
              <p className="opacity-85">{texto}</p>
            </li>
          ))}
        </ul>
      </section>

      {abierto && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45" onClick={(e) => e.target === e.currentTarget && setAbierto(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="carrito-titulo"
            className="flex h-full w-full max-w-md flex-col gap-5 overflow-y-auto p-5 sm:p-7"
            style={{ background: c.papel, color: c.tinta, animation: 'slide-in 250ms ease-out' }}
          >
            <div className="flex items-center justify-between">
              <h2 id="carrito-titulo" className="text-2xl font-black tracking-[-0.04em]">Tu carrito</h2>
              <button type="button" onClick={() => setAbierto(false)} className="min-h-11 rounded-full px-4 font-bold hover:bg-black/5" autoFocus>
                Cerrar
              </button>
            </div>

            {lineas.length === 0 ? (
              <p className="py-10 text-center" style={{ color: c.suave }}>Todavía no agregaste nada.</p>
            ) : (
              <>
                <div className="flex flex-col gap-2 rounded-2xl p-4" style={{ background: c.fondo }}>
                  <p className="text-sm font-semibold">{falta > 0 ? `Te faltan ${pesos(falta)} para el envío gratis` : '¡Tenés envío gratis!'}</p>
                  <div className="h-2 overflow-hidden rounded-full bg-white">
                    <div className="h-full rounded-full" style={{ width: `${Math.min(100, (subtotal / ENVIO_GRATIS) * 100)}%`, background: c.rosa }} />
                  </div>
                </div>
                <ul className="flex flex-col">
                  {lineas.map((l) => (
                    <li key={l.id} className="flex items-center gap-3 border-b py-3" style={{ borderColor: `${c.tinta}1a` }}>
                      <div className="h-16 w-16 shrink-0 rounded-xl p-1.5" style={{ background: c.fondo }}>
                        <Producto forma={l.forma} color={l.color} />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <span className="font-bold">{l.nombre}</span>
                        <span className="text-sm tabular-nums" style={{ color: c.suave }}>{pesos(l.precio)}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button type="button" aria-label={`Restar ${l.nombre}`} onClick={() => cambiar(l.id, -1)} className="h-11 w-11 rounded-full border-2 font-bold" style={{ borderColor: c.tinta }}>
                          −
                        </button>
                        <span className="w-7 text-center font-bold tabular-nums">{l.cant}</span>
                        <button type="button" aria-label={`Sumar ${l.nombre}`} onClick={() => cambiar(l.id, 1)} className="h-11 w-11 rounded-full border-2 font-bold" style={{ borderColor: c.tinta }}>
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <dl className="flex flex-col gap-2 text-[0.9375rem]">
                  <div className="flex justify-between">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums">{pesos(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Envío</dt>
                    <dd className="tabular-nums">{envio ? pesos(envio) : 'Gratis'}</dd>
                  </div>
                  <div className="flex justify-between border-t pt-3 text-xl font-black" style={{ borderColor: `${c.tinta}26` }}>
                    <dt>Total</dt>
                    <dd className="tabular-nums">{pesos(subtotal + envio)}</dd>
                  </div>
                </dl>
                <button type="button" onClick={finalizar} className="mt-auto min-h-13 rounded-full text-lg font-bold" style={{ background: c.rosa, color: c.tinta }}>
                  Finalizar compra
                </button>
                <p className="text-center text-xs" style={{ color: c.suave }}>Demo: no se cobra nada.</p>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

function Bolsa() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M5 8h14l-1 13H6Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  )
}

// Ilustraciones de producto (no son fotos de productos reales).
function Producto({ forma, color }) {
  const tinta = c.tinta
  const dibujos = {
    tote: (
      <>
        <path d="M60 50c0-30 80-30 80 0" stroke={tinta} strokeWidth="9" fill="none" />
        <path d="M40 60h120l-10 120H50Z" fill={color} stroke={tinta} strokeWidth="5" strokeLinejoin="round" />
        <path d="M75 115c15 12 35 12 50 0" stroke={tinta} strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="80" cy="98" r="5" fill={tinta} />
        <circle cx="120" cy="98" r="5" fill={tinta} />
      </>
    ),
    rinonera: (
      <>
        <path d="M10 95c40-14 140-14 180 0" stroke={tinta} strokeWidth="9" fill="none" />
        <path d="M35 90c0-25 130-25 130 0v35c0 25-130 25-130 0Z" fill={color} stroke={tinta} strokeWidth="5" />
        <path d="M45 98h110" stroke={tinta} strokeWidth="5" strokeDasharray="7 6" />
        <rect x="140" y="92" width="14" height="12" rx="3" fill={tinta} />
      </>
    ),
    piluso: (
      <>
        <ellipse cx="100" cy="135" rx="85" ry="28" fill={color} stroke={tinta} strokeWidth="5" />
        <path d="M50 130c0-70 100-70 100 0Z" fill={color} stroke={tinta} strokeWidth="5" />
        <path d="M52 115c30 8 66 8 96 0" stroke={tinta} strokeWidth="9" fill="none" />
      </>
    ),
    gorra: (
      <>
        <path d="M40 125c0-75 110-75 110 0Z" fill={color} stroke={tinta} strokeWidth="5" />
        <path d="M140 125c25 0 45 6 50 18-30 6-60 2-75-6" fill={color} stroke={tinta} strokeWidth="5" strokeLinejoin="round" />
        <path d="M95 60v65" stroke={tinta} strokeWidth="4" />
        <circle cx="95" cy="57" r="6" fill={tinta} />
      </>
    ),
    medias: (
      <>
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${i * 50 + 20} ${i * 14})`}>
            <path d="M40 30h40v90c0 10 6 16 24 24 14 6 12 30-8 30-14 0-30-8-50-22-6-4-6-12-6-20Z" fill={color} stroke={tinta} strokeWidth="5" strokeLinejoin="round" />
            <path d="M40 46h40M40 66h40M40 86h40" stroke={tinta} strokeWidth="6" />
          </g>
        ))}
      </>
    ),
    llavero: (
      <>
        <circle cx="100" cy="45" r="18" fill="none" stroke={tinta} strokeWidth="7" />
        <path d="M100 63v20" stroke={tinta} strokeWidth="6" />
        <circle cx="100" cy="125" r="48" fill={color} stroke={tinta} strokeWidth="5" />
        <circle cx="84" cy="117" r="6" fill={tinta} />
        <circle cx="116" cy="117" r="6" fill={tinta} />
        <path d="M84 138c10 10 22 10 32 0" stroke={tinta} strokeWidth="6" fill="none" strokeLinecap="round" />
      </>
    ),
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className="h-full w-full">
      {dibujos[forma]}
    </svg>
  )
}
