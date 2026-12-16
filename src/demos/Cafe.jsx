import { useEffect, useState } from 'react'
import DemoMarco, { useDemoAviso } from './DemoMarco.jsx'

// Demo de sitio institucional para un comercio local: un café y panadería ficticio.
// Todo el contenido (nombre, carta, precios, dirección) es de ejemplo. Paleta: crema, café y tomate.

const c = { crema: '#fbf1e6', cafe: '#3b2317', suave: '#6b4a38', tomate: '#d9502b', mostaza: '#f2b84b', masa: '#f3dcc0' }

const nav = [
  ['Carta', '#carta'],
  ['Horarios', '#horarios'],
  ['Encargos', '#encargos'],
  ['Cómo llegar', '#como-llegar'],
]

const carta = {
  Café: [
    ['Espresso', 'Blend de la casa, tostado medio', 2800],
    ['Cortado', 'Espresso con un toque de leche', 3000],
    ['Flat white', 'Doble espresso y leche texturizada', 3900],
    ['Filtrado del día', 'Preguntá qué origen tenemos hoy', 3600],
    ['Café con leche en jarrito', 'Como en el bar de siempre', 3400],
    ['Cold brew', '18 horas de infusión en frío', 4200],
  ],
  Panadería: [
    ['Medialuna de manteca', 'Hojaldre de 27 capas', 1200],
    ['Pan de masa madre', 'Hogaza de 800 g, sale a las 10', 7500],
    ['Rol de canela', 'Con glaseado de queso crema', 3200],
    ['Budín de limón', 'La porción', 2900],
    ['Alfajor de maicena', 'Dulce de leche y coco', 1800],
    ['Chipá', 'Recién horneado, por 100 g', 2400],
  ],
  Almuerzo: [
    ['Tostado de jamón y queso', 'En pan de masa madre', 6900],
    ['Sándwich de vegetales asados', 'Con hummus y rúcula', 8200],
    ['Ensalada de estación', 'Con granos y semillas', 8900],
    ['Tarta del día', 'Con ensalada verde', 8500],
    ['Menú del mediodía', 'Plato, bebida y café', 12900],
  ],
}

// Día de la semana (0 = domingo) → [abre, cierra] en horas.
const horarios = [
  ['Lunes a viernes', '8 a 20 h'],
  ['Sábados', '9 a 20 h'],
  ['Domingos y feriados', '9 a 14 h'],
]
const horasPorDia = { 0: [9, 14], 1: [8, 20], 2: [8, 20], 3: [8, 20], 4: [8, 20], 5: [8, 20], 6: [9, 20] }

const destacados = [
  ['Masa madre todos los días', 'Horneamos a la madrugada. A las 10 sale la hogaza.'],
  ['Café de especialidad', 'Tostado en pequeños lotes, con un filtrado distinto cada semana.'],
  ['Mesas para trabajar', 'Wifi, enchufes en cada mesa y nadie te apura.'],
]

const precio = (n) => `$ ${n.toLocaleString('es-AR')}`

export default function Cafe() {
  return (
    <DemoMarco
      slug="cafe"
      seoTitle="Demo: sitio institucional para un café"
      seoDescription="Demo de sitio institucional para un comercio local, con carta, horarios, mapa y encargos por WhatsApp. Negocio ficticio, hecho como ejemplo por Daniel Cantor Studio."
    >
      <Pagina />
    </DemoMarco>
  )
}

function Pagina() {
  const avisar = useDemoAviso()
  const whatsapp = (accion, mensaje) =>
    avisar({
      accion,
      titulo: 'Acá se abriría WhatsApp',
      texto: 'En la web real, este botón abre el WhatsApp del café con el mensaje ya escrito, para que el cliente solo toque Enviar.',
      mensaje,
    })

  return (
    <div style={{ background: c.crema, color: c.cafe }} className="font-sans">
      <header className="sticky top-0 z-30 border-b-2" style={{ background: c.crema, borderColor: c.cafe }}>
        <div className="mx-auto flex max-w-[78rem] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex items-center gap-2.5 text-xl font-black tracking-[-0.03em] uppercase">
            <Taza className="h-9 w-9" />
            Café Borrador
          </a>
          <nav aria-label="Secciones" className="hidden gap-6 font-semibold md:flex">
            {nav.map(([texto, href]) => (
              <a key={href} href={href} className="underline-offset-4 hover:underline">
                {texto}
              </a>
            ))}
          </nav>
          <EstadoAhora />
        </div>
      </header>

      <section id="inicio" className="overflow-hidden" style={{ background: c.tomate, color: c.crema }}>
        <div className="mx-auto grid max-w-[78rem] items-center gap-8 px-4 pt-12 pb-0 sm:px-6 md:grid-cols-[1.1fr_1fr] md:pt-16">
          <div className="flex flex-col items-start gap-6 pb-12 md:pb-20">
            <p className="font-semibold">Villa Crespo · Desde las 8 de la mañana</p>
            <h1 className="text-[clamp(2.75rem,6.8vw,5.5rem)] leading-[0.92] font-black tracking-[-0.045em] uppercase">
              Café rico y pan de masa madre, a la vuelta de casa.
            </h1>
            <div className="flex flex-wrap gap-3">
              <a href="#carta" className="inline-flex min-h-13 items-center rounded-full px-6 font-bold" style={{ background: c.cafe, color: c.crema }}>
                Ver la carta
              </a>
              <a href="#como-llegar" className="inline-flex min-h-13 items-center rounded-full border-2 px-6 font-bold" style={{ borderColor: c.crema }}>
                Cómo llegar
              </a>
            </div>
          </div>
          <Mostrador />
        </div>
      </section>

      <section aria-label="Lo que nos distingue" className="border-b-2" style={{ borderColor: c.cafe }}>
        <ul className="mx-auto grid max-w-[78rem] md:grid-cols-3">
          {destacados.map(([titulo, texto], i) => (
            <li key={titulo} className={`flex flex-col gap-2 px-4 py-8 sm:px-6 ${i ? 'border-t-2 md:border-t-0 md:border-l-2' : ''}`} style={{ borderColor: c.cafe }}>
              <h2 className="text-xl font-black tracking-[-0.02em]">{titulo}</h2>
              <p style={{ color: c.suave }}>{texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <Carta />

      <section id="horarios" aria-labelledby="horarios-titulo" style={{ background: c.cafe, color: c.crema }}>
        <div className="mx-auto grid max-w-[78rem] gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 id="horarios-titulo" className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] font-black tracking-[-0.04em] uppercase">
              Horarios
            </h2>
            <dl className="flex flex-col">
              {horarios.map(([dias, horas]) => (
                <div key={dias} className="flex items-baseline justify-between gap-4 border-b py-4 text-lg" style={{ borderColor: `${c.crema}40` }}>
                  <dt>{dias}</dt>
                  <dd className="font-bold">{horas}</dd>
                </div>
              ))}
            </dl>
            <p style={{ color: c.masa }}>La cocina cierra una hora antes. Pan de masa madre hasta agotar stock.</p>
          </div>
          <div id="como-llegar" className="flex scroll-mt-24 flex-col gap-4">
            <Mapa />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-lg">
                <strong>Calle Ficticia 1234</strong>, Villa Crespo, CABA
              </p>
              <button
                type="button"
                onClick={() =>
                  avisar({
                    accion: 'mapa',
                    titulo: 'Acá se abriría Google Maps',
                    texto: 'En la web real, este botón abre Google Maps con la dirección del local, listo para ir caminando, en auto o en colectivo. En tu web va el mapa real de tu negocio.',
                  })
                }
                className="inline-flex min-h-11 items-center rounded-full px-5 font-bold"
                style={{ background: c.mostaza, color: c.cafe }}
              >
                Abrir en el mapa ↗
              </button>
            </div>
          </div>
        </div>
      </section>

      <Encargos whatsapp={whatsapp} />

      <footer className="border-t-2" style={{ borderColor: c.cafe }}>
        <div className="mx-auto flex max-w-[78rem] flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="flex items-center gap-2.5 text-xl font-black tracking-[-0.03em] uppercase">
            <Taza className="h-9 w-9" /> Café Borrador
          </p>
          <p style={{ color: c.suave }}>Calle Ficticia 1234, Villa Crespo · Lunes a viernes de 8 a 20 h</p>
          <button
            type="button"
            onClick={() => whatsapp('whatsapp_pie', 'Hola, quería hacer una consulta.')}
            className="inline-flex min-h-11 items-center self-start rounded-full bg-[#1f7a4d] px-5 font-bold text-white md:self-auto"
          >
            WhatsApp
          </button>
        </div>
      </footer>
    </div>
  )
}

// "Abierto ahora" según la hora de Buenos Aires. Se calcula en el navegador, después de cargar,
// para que el HTML generado en el build no muestre un estado viejo.
function EstadoAhora() {
  const [abierto, setAbierto] = useState(null)

  useEffect(() => {
    const partes = Object.fromEntries(
      new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: 'numeric', hour12: false })
        .formatToParts(new Date())
        .map((p) => [p.type, p.value]),
    )
    const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(partes.weekday)
    const hora = Number(partes.hour) % 24
    const [abre, cierra] = horasPorDia[dia]
    setAbierto(hora >= abre && hora < cierra)
  }, [])

  return (
    <a href="#horarios" className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-bold" style={{ borderColor: c.cafe }}>
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: abierto === null ? c.suave : abierto ? '#1f9a55' : c.tomate }} />
      {abierto === null ? 'Horarios' : abierto ? 'Abierto ahora' : 'Cerrado ahora'}
    </a>
  )
}

function Carta() {
  const categorias = Object.keys(carta)
  const [activa, setActiva] = useState(categorias[0])

  return (
    <section id="carta" aria-labelledby="carta-titulo" className="mx-auto flex max-w-[78rem] scroll-mt-20 flex-col gap-8 px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="carta-titulo" className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] font-black tracking-[-0.04em] uppercase">
          La carta
        </h2>
        <div role="tablist" aria-label="Categorías de la carta" className="flex flex-wrap gap-2">
          {categorias.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              id={`tab-${cat}`}
              aria-selected={activa === cat}
              aria-controls="carta-panel"
              onClick={() => setActiva(cat)}
              className="min-h-11 rounded-full border-2 px-5 font-bold"
              style={activa === cat ? { background: c.cafe, color: c.crema, borderColor: c.cafe } : { borderColor: c.cafe }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <ul id="carta-panel" role="tabpanel" aria-labelledby={`tab-${activa}`} className="grid gap-x-12 md:grid-cols-2">
        {carta[activa].map(([nombre, detalle, valor]) => (
          <li key={nombre} className="flex items-baseline gap-3 border-b py-4" style={{ borderColor: `${c.cafe}33` }}>
            <span className="flex flex-col">
              <span className="text-lg font-bold">{nombre}</span>
              <span className="text-[0.9375rem]" style={{ color: c.suave }}>{detalle}</span>
            </span>
            <span aria-hidden="true" className="flex-1 border-b-2 border-dotted" style={{ borderColor: `${c.cafe}40` }} />
            <span className="text-lg font-bold tabular-nums">{precio(valor)}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm" style={{ color: c.suave }}>Precios de ejemplo. En tu web, la carta la actualizás vos cuando quieras.</p>
    </section>
  )
}

const tortas = ['Torta de chocolate', 'Lemon pie', 'Cheesecake de frutos rojos', 'Carrot cake']

function Encargos({ whatsapp }) {
  const [torta, setTorta] = useState(tortas[0])
  const [porciones, setPorciones] = useState('12')
  const [fecha, setFecha] = useState('')
  const [nombre, setNombre] = useState('')

  function enviar(e) {
    e.preventDefault()
    whatsapp(
      'encargo',
      `Hola, soy ${nombre.trim() || '(tu nombre)'}. Quiero encargar una ${torta.toLowerCase()} de ${porciones} porciones para el ${fecha || '(fecha)'}. ¿Se puede?`,
    )
  }

  const campo = 'min-h-12 w-full rounded-xl border-2 bg-white px-4 text-base'

  return (
    <section id="encargos" aria-labelledby="encargos-titulo" style={{ background: c.mostaza }}>
      <div className="mx-auto grid max-w-[78rem] items-start gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-4">
          <h2 id="encargos-titulo" className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] font-black tracking-[-0.04em] uppercase">
            Tortas por encargo
          </h2>
          <p className="text-lg">Para cumpleaños, reuniones o porque sí. Encargá con 48 horas de anticipación y pasá a retirarla por el local.</p>
        </div>
        <form onSubmit={enviar} className="grid gap-4 rounded-3xl p-6 sm:grid-cols-2 sm:p-8" style={{ background: c.crema }}>
          <label className="flex flex-col gap-1.5 font-semibold sm:col-span-2">
            Torta
            <select value={torta} onChange={(e) => setTorta(e.target.value)} className={campo} style={{ borderColor: c.cafe }}>
              {tortas.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 font-semibold">
            Porciones
            <select value={porciones} onChange={(e) => setPorciones(e.target.value)} className={campo} style={{ borderColor: c.cafe }}>
              {['8', '12', '16', '24'].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 font-semibold">
            ¿Para cuándo?
            <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className={campo} style={{ borderColor: c.cafe }} />
          </label>
          <label className="flex flex-col gap-1.5 font-semibold sm:col-span-2">
            Tu nombre
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} autoComplete="off" className={campo} style={{ borderColor: c.cafe }} />
          </label>
          <button type="submit" className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#1f7a4d] px-6 font-bold text-white hover:bg-[#186540] sm:col-span-2">
            Encargar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}

function Taza({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <circle cx="20" cy="20" r="20" fill={c.tomate} />
      <path d="M10 17h17v6a8 8 0 0 1-8 8h-1a8 8 0 0 1-8-8Z" fill={c.crema} />
      <path d="M27 19h2a3 3 0 0 1 0 6h-2.5" stroke={c.crema} strokeWidth="2.4" fill="none" />
      <path d="M15 9c-2 2 2 3 0 5M20 9c-2 2 2 3 0 5" stroke={c.crema} strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

// Ilustración del hero: taza humeante, medialunas y una hogaza sobre el mostrador.
function Mostrador() {
  return (
    <svg role="img" aria-label="Ilustración de una taza de café, medialunas y un pan de masa madre" viewBox="0 0 520 420" className="h-auto w-full self-end">
      <circle cx="300" cy="190" r="170" fill={c.mostaza} />
      <rect x="0" y="330" width="520" height="90" fill={c.cafe} />
      {/* hogaza */}
      <ellipse cx="380" cy="300" rx="120" ry="62" fill="#b8743f" />
      <path d="M300 285c30-20 60-20 80 0M330 310c30-20 60-20 90 0M380 270c20-10 40-10 60 4" stroke={c.masa} strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* taza */}
      <path d="M90 200h150v70a60 60 0 0 1-60 60h-30a60 60 0 0 1-60-60Z" fill={c.crema} />
      <path d="M240 220h18a28 28 0 0 1 0 56h-24" stroke={c.crema} strokeWidth="16" fill="none" />
      <ellipse cx="165" cy="200" rx="75" ry="16" fill="#6d3f24" />
      <ellipse cx="160" cy="198" rx="24" ry="6" fill={c.masa} opacity="0.8" />
      <ellipse cx="165" cy="333" rx="110" ry="12" fill="#2a1810" />
      {[120, 165, 210].map((x) => (
        <path key={x} d={`M${x} 180c-14-18 14-28 0-48s14-30 0-46`} stroke={c.crema} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
      ))}
      {/* medialunas */}
      {[
        [300, 330],
        [395, 352],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M-60 0c10-40 110-40 120 0-20-10-30-6-35 6-10-14-40-14-50 0-5-12-15-16-35-6Z" fill="#e39a47" />
          <path d="M-25 -20c5 8 5 16 0 22M5 -26v26M32 -20c-5 8-5 16 0 22" stroke="#b8743f" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </svg>
  )
}

// Mapa ilustrado: las calles son inventadas. En una web real va el mapa del negocio.
function Mapa() {
  return (
    <svg role="img" aria-label="Mapa ilustrado con la ubicación del café en Calle Ficticia 1234" viewBox="0 0 560 340" className="h-auto w-full rounded-3xl">
      <rect width="560" height="340" fill="#efe2cf" />
      <rect x="380" y="20" width="150" height="110" rx="10" fill="#b9d3a0" />
      <text x="455" y="80" textAnchor="middle" fontSize="15" fill="#4c6b3a" fontWeight="700">
        Plaza Inventada
      </text>
      {[60, 170, 280].map((y) => (
        <rect key={y} x="0" y={y} width="560" height="22" fill="#fff" />
      ))}
      {[110, 250, 360].map((x) => (
        <rect key={x} x={x} y="0" width="22" height="340" fill="#fff" />
      ))}
      <rect x="0" y="230" width="560" height="34" fill="#fff" transform="rotate(-12 280 247)" />
      <text x="40" y="196" fontSize="14" fill={c.suave} fontWeight="700">
        Calle Ficticia
      </text>
      <text x="300" y="260" fontSize="14" fill={c.suave} fontWeight="700" transform="rotate(-12 300 260)">
        Av. Imaginaria
      </text>
      <text x="0" y="0" fontSize="14" fill={c.suave} fontWeight="700" transform="translate(264 320) rotate(-90)">
        Pasaje Boceto
      </text>
      <g transform="translate(200 172)">
        <circle r="30" fill={c.tomate} opacity="0.25" />
        <path d="M0 6c-14-16-20-24-20-34a20 20 0 0 1 40 0c0 10-6 18-20 34Z" fill={c.tomate} transform="translate(0 -6)" />
        <circle cy="-34" r="7" fill={c.crema} />
      </g>
    </svg>
  )
}
