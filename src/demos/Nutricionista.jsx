import { useState } from 'react'
import DemoMarco, { useDemoAviso } from './DemoMarco.jsx'

// Demo de landing (una sola página) para una profesional: nutricionista ficticia.
// Todo el contenido es de ejemplo. Paleta: avena, verde hoja y zapallo.

const c = { fondo: '#f3efe4', tinta: '#23412f', suave: '#4c6455', salvia: '#c9d8b6', acento: '#e7a63c', papel: '#fffdf7' }

const nav = [
  ['Cómo trabajo', '#como-trabajo'],
  ['Consultas', '#consultas'],
  ['Turnos', '#turnos'],
  ['Preguntas', '#preguntas'],
]

const paraQuien = [
  'Querés bajar de peso sin dietas imposibles',
  'Comés vegetariano o querés empezar',
  'Entrenás y querés rendir mejor',
  'Tenés poco tiempo para cocinar',
]

const pasos = [
  ['Primera consulta', 'Charlamos 60 minutos sobre tus hábitos, tus horarios y lo que te gusta comer. Nada de juicios.'],
  ['Tu plan', 'En 48 horas te llega un plan con menús, lista de compras y recetas fáciles para tu semana real.'],
  ['Seguimiento', 'Cada 15 o 30 días ajustamos lo que no funcionó. Entre consultas, me escribís si te trabás.'],
]

const consultas = [
  { nombre: 'Presencial', detalle: 'Consultorio en Palermo, CABA', items: ['Primera consulta de 60 min', 'Medición de peso y perímetros', 'Plan impreso y por mail'] },
  { nombre: 'Online', detalle: 'Por videollamada, desde todo el país', items: ['Primera consulta de 60 min', 'Plan en PDF y por WhatsApp', 'Mismo seguimiento que presencial'] },
  { nombre: 'Pack de seguimiento', detalle: 'Para después de la primera consulta', items: ['3 controles de 30 min', 'Ajustes del plan incluidos', 'Válido por 3 meses'] },
]

const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes']
const horarios = {
  Lunes: ['9:00', '10:00', '17:00', '18:00'],
  Martes: ['14:00', '15:00', '16:00'],
  Miércoles: ['9:00', '11:00', '18:00', '19:00'],
  Jueves: ['15:00', '16:00', '17:00'],
  Viernes: ['9:00', '10:00', '11:00'],
}

const preguntas = [
  ['¿Atendés por obra social?', 'Atiendo de forma particular. Te doy factura para que pidas el reintegro, si tu obra social o prepaga lo cubre.'],
  ['¿Cómo es la consulta online?', 'Es igual que la presencial, por videollamada. Antes te mando un formulario corto para aprovechar el tiempo.'],
  ['¿Qué llevo a la primera consulta?', 'Si tenés análisis de sangre recientes, traelos. Si no, no pasa nada: arrancamos igual.'],
  ['¿Voy a tener que pesar la comida?', 'No. Trabajo con porciones caseras: platos, tazas y cucharas que ya tenés en tu cocina.'],
]

export default function Nutricionista() {
  return (
    <DemoMarco
      slug="nutricionista"
      seoTitle="Demo: landing para una nutricionista"
      seoDescription="Demo de landing para un profesional de la salud, con pedido de turno por WhatsApp. Negocio ficticio, hecho como ejemplo por Daniel Cantor Studio."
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
      texto: 'En la web real, este botón abre el WhatsApp de la nutricionista con el mensaje ya escrito. La persona solo toca Enviar.',
      mensaje,
    })

  return (
    <div style={{ background: c.fondo, color: c.tinta }} className="font-sans">
      <header className="sticky top-0 z-30 border-b backdrop-blur" style={{ background: `${c.fondo}e6`, borderColor: `${c.tinta}1a` }}>
        <div className="mx-auto flex max-w-[78rem] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#inicio" className="flex items-center gap-2.5">
            <Hoja className="h-8 w-8" />
            <span className="leading-tight">
              <span className="block font-semibold">Paula Boceto</span>
              <span className="block text-xs" style={{ color: c.suave }}>Nutrición</span>
            </span>
          </a>
          <nav aria-label="Secciones" className="hidden gap-6 text-[0.9375rem] md:flex">
            {nav.map(([texto, href]) => (
              <a key={href} href={href} className="underline-offset-4 hover:underline">
                {texto}
              </a>
            ))}
          </nav>
          <a href="#turnos" className="inline-flex min-h-11 items-center rounded-full px-5 text-[0.9375rem] font-semibold text-white" style={{ background: c.tinta }}>
            Pedir turno
          </a>
        </div>
      </header>

      <section id="inicio" className="mx-auto grid max-w-[78rem] items-center gap-10 px-4 pt-10 pb-16 sm:px-6 md:grid-cols-[1.05fr_1fr] md:pt-16 md:pb-24">
        <div className="flex flex-col items-start gap-6">
          <p className="rounded-full px-3.5 py-1.5 text-sm font-medium" style={{ background: c.salvia }}>
            Presencial en Palermo · Online en todo el país
          </p>
          <h1 className="serif text-[clamp(2.75rem,6.5vw,5rem)] leading-[0.98] tracking-[-0.02em]">Comer bien, sin dietas imposibles.</h1>
          <p className="max-w-[34rem] text-lg leading-relaxed" style={{ color: c.suave }}>
            Te ayudo a ordenar tus comidas con un plan que entra en tu semana, tus gustos y tu presupuesto. Sin prohibiciones y sin contar calorías.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => whatsapp('whatsapp_hero', 'Hola Paula, quiero pedir un turno para una primera consulta.')}
              className="inline-flex min-h-13 items-center gap-2.5 rounded-full bg-[#1f7a4d] px-6 font-semibold text-white hover:bg-[#186540]"
            >
              <Burbuja /> Pedir turno por WhatsApp
            </button>
            <a href="#consultas" className="inline-flex min-h-13 items-center rounded-full border-2 px-6 font-semibold" style={{ borderColor: c.tinta }}>
              Ver modalidades
            </a>
          </div>
        </div>
        <Plato />
      </section>

      <section aria-labelledby="para-quien" className="py-14" style={{ background: c.tinta, color: c.fondo }}>
        <div className="mx-auto flex max-w-[78rem] flex-col gap-6 px-4 sm:px-6">
          <h2 id="para-quien" className="serif text-3xl sm:text-4xl">¿Te pasa alguna de estas?</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {paraQuien.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl border px-5 py-4 text-[1.0625rem] leading-snug" style={{ borderColor: `${c.fondo}33` }}>
                <span aria-hidden="true" style={{ color: c.acento }}>●</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="como-trabajo" aria-labelledby="como-trabajo-titulo" className="mx-auto flex max-w-[78rem] flex-col gap-10 px-4 py-20 sm:px-6">
        <h2 id="como-trabajo-titulo" className="serif max-w-2xl text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02]">Cómo trabajo, paso a paso</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {pasos.map(([titulo, texto], i) => (
            <li key={titulo} className="flex flex-col gap-3 rounded-3xl p-7" style={{ background: c.papel }}>
              <span className="serif flex h-12 w-12 items-center justify-center rounded-full text-2xl" style={{ background: c.acento }}>
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold">{titulo}</h3>
              <p className="leading-relaxed" style={{ color: c.suave }}>{texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="consultas" aria-labelledby="consultas-titulo" className="py-20" style={{ background: c.salvia }}>
        <div className="mx-auto flex max-w-[78rem] flex-col gap-10 px-4 sm:px-6">
          <div className="flex flex-col gap-3">
            <h2 id="consultas-titulo" className="serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02]">Consultas</h2>
            <p className="max-w-xl text-lg">Elegí cómo te queda más cómodo. El plan y el seguimiento son los mismos.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {consultas.map((x, i) => (
              <article key={x.nombre} className="flex flex-col gap-4 rounded-3xl p-7" style={{ background: i === 1 ? c.tinta : c.papel, color: i === 1 ? c.fondo : c.tinta }}>
                <div>
                  <h3 className="serif text-3xl">{x.nombre}</h3>
                  <p className="mt-1 text-[0.9375rem] opacity-80">{x.detalle}</p>
                </div>
                <ul className="flex flex-col gap-2 border-t pt-4" style={{ borderColor: 'currentcolor' }}>
                  {x.items.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Turnos whatsapp={whatsapp} />

      <section aria-labelledby="sobre-mi" className="mx-auto grid max-w-[78rem] items-center gap-10 px-4 pb-20 sm:px-6 md:grid-cols-[0.8fr_1.2fr]">
        <Retrato />
        <div className="flex flex-col gap-5">
          <h2 id="sobre-mi" className="serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02]">Hola, soy Paula</h2>
          <p className="text-lg leading-relaxed" style={{ color: c.suave }}>
            Soy nutricionista y acompaño a personas que están cansadas de empezar la dieta el lunes. Creo que la mejor alimentación es la que podés sostener: con comida rica, con tiempos reales y sin culpa.
          </p>
          <p className="text-lg leading-relaxed" style={{ color: c.suave }}>
            Atiendo adultos en consultorio y online. Me especializo en alimentación vegetariana y en deportistas que entrenan por su cuenta.
          </p>
        </div>
      </section>

      <section id="preguntas" aria-labelledby="preguntas-titulo" className="py-20" style={{ background: c.papel }}>
        <div className="mx-auto grid max-w-[78rem] gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr]">
          <h2 id="preguntas-titulo" className="serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02]">Preguntas frecuentes</h2>
          <div className="flex flex-col">
            {preguntas.map(([pregunta, respuesta]) => (
              <details key={pregunta} className="group border-b py-5" style={{ borderColor: `${c.tinta}26` }}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {pregunta}
                  <span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed" style={{ color: c.suave }}>{respuesta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12" style={{ background: c.tinta, color: c.fondo }}>
        <div className="mx-auto flex max-w-[78rem] flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="serif text-3xl">¿Arrancamos?</p>
            <p className="opacity-80">Lunes a viernes de 9 a 20 · Palermo, CABA y online</p>
          </div>
          <button
            type="button"
            onClick={() => whatsapp('whatsapp_pie', 'Hola Paula, quiero pedir un turno.')}
            className="inline-flex min-h-13 items-center gap-2.5 self-start rounded-full px-6 font-semibold"
            style={{ background: c.acento, color: c.tinta }}
          >
            <Burbuja /> Escribime por WhatsApp
          </button>
        </div>
      </footer>
    </div>
  )
}

function Turnos({ whatsapp }) {
  const [dia, setDia] = useState(dias[0])
  const [hora, setHora] = useState(null)
  const [modalidad, setModalidad] = useState('Presencial')

  const elegirDia = (d) => {
    setDia(d)
    setHora(null)
  }

  return (
    <section id="turnos" aria-labelledby="turnos-titulo" className="mx-auto flex max-w-[78rem] flex-col gap-8 px-4 py-20 sm:px-6">
      <div className="flex flex-col gap-3">
        <h2 id="turnos-titulo" className="serif text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.02]">Pedí tu turno</h2>
        <p className="max-w-xl text-lg" style={{ color: c.suave }}>Elegí día y horario. Te confirmo por WhatsApp en el día.</p>
      </div>
      <div className="grid gap-6 rounded-3xl p-5 sm:p-8 md:grid-cols-[1fr_1fr]" style={{ background: c.papel }}>
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-semibold">Modalidad</legend>
          <div className="flex flex-wrap gap-2">
            {['Presencial', 'Online'].map((m) => (
              <Chip key={m} activo={modalidad === m} onClick={() => setModalidad(m)}>
                {m}
              </Chip>
            ))}
          </div>
          <p className="mt-4 mb-1 font-semibold">Día</p>
          <div className="flex flex-wrap gap-2">
            {dias.map((d) => (
              <Chip key={d} activo={dia === d} onClick={() => elegirDia(d)}>
                {d}
              </Chip>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-col gap-3">
          <p className="font-semibold">Horarios libres el {dia.toLowerCase()}</p>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {horarios[dia].map((h) => (
              <Chip key={h} activo={hora === h} onClick={() => setHora(h)}>
                {h}
              </Chip>
            ))}
          </div>
          <button
            type="button"
            disabled={!hora}
            onClick={() =>
              whatsapp('turno', `Hola Paula, quiero pedir un turno ${modalidad.toLowerCase()} para el ${dia.toLowerCase()} a las ${hora}. ¿Está disponible?`)
            }
            className="mt-auto inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full bg-[#1f7a4d] px-6 font-semibold text-white enabled:hover:bg-[#186540] disabled:opacity-45"
          >
            <Burbuja /> {hora ? `Pedir el ${dia.toLowerCase()} a las ${hora}` : 'Elegí un horario'}
          </button>
        </div>
      </div>
    </section>
  )
}

function Chip({ activo, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className="min-h-11 rounded-full border-2 px-4 text-[0.9375rem] font-medium transition-colors"
      style={activo ? { background: c.tinta, borderColor: c.tinta, color: c.fondo } : { borderColor: `${c.tinta}33` }}
    >
      {children}
    </button>
  )
}

function Burbuja() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4Zm-3.2 3.8c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.2s1 2.6 1.1 2.8c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.4l-1.9-.9c-.3-.1-.5-.1-.7.2l-.9 1.1c-.2.2-.3.2-.6.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.4-.5-.6-.5h-.5Z" />
    </svg>
  )
}

function Hoja({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" className={className}>
      <circle cx="20" cy="20" r="20" fill={c.tinta} />
      <path d="M12 27c0-9 6-15 17-15 0 11-6 16-14 16" fill={c.salvia} />
      <path d="M12 28c3-5 7-9 12-11" stroke={c.tinta} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  )
}

// Ilustración del hero: un plato visto desde arriba, con verduras, granos, proteína y tomates.
function Plato() {
  return (
    <svg role="img" aria-label="Ilustración de un plato con verduras, granos y tomates" viewBox="0 0 480 440" className="h-auto w-full">
      <circle cx="250" cy="225" r="200" fill={c.salvia} />
      <rect x="30" y="80" width="22" height="290" rx="11" fill={c.tinta} transform="rotate(-8 41 225)" />
      <g transform="rotate(-8 41 225)">
        {[0, 1, 2].map((i) => (
          <rect key={i} x={28 + i * 9} y="40" width="5" height="70" rx="2.5" fill={c.tinta} />
        ))}
      </g>
      <circle cx="250" cy="225" r="165" fill={c.papel} />
      <circle cx="250" cy="225" r="140" fill="#fff" />
      {/* hojas verdes */}
      {[
        [190, 170, -20],
        [225, 145, 15],
        [175, 215, 30],
        [215, 195, -40],
      ].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="38" ry="20" fill={i % 2 ? '#5b8c4a' : '#7aa95c'} transform={`rotate(${r} ${x} ${y})`} />
      ))}
      {/* granos */}
      <path d="M255 110a115 115 0 0 1 120 110H255Z" fill={c.acento} opacity="0.9" />
      {Array.from({ length: 18 }, (_, i) => (
        <ellipse key={i} cx={275 + (i % 6) * 15} cy={150 + Math.floor(i / 6) * 20} rx="5" ry="3" fill="#c98a24" />
      ))}
      {/* proteína */}
      <path d="M260 240h112a120 120 0 0 1-60 92Z" fill="#d97757" />
      <path d="M280 255c20 6 40 4 70 0M290 280c16 5 30 4 50 0" stroke="#b5583c" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* tomates */}
      {[
        [170, 290],
        [205, 315],
        [235, 285],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="22" fill="#e2543b" />
          <path d={`M${x - 6} ${y - 18}l6 6 6-6`} stroke="#4b7a3a" strokeWidth="4" fill="none" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  )
}

// Retrato ilustrado (no es una foto de una persona real).
function Retrato() {
  return (
    <svg role="img" aria-label="Ilustración de una nutricionista" viewBox="0 0 360 400" className="h-auto w-full max-w-sm">
      <rect width="360" height="400" rx="180" fill={c.acento} />
      <circle cx="180" cy="160" r="70" fill="#8a5a3c" />
      <path d="M110 150c0-60 140-60 140 0v40c-10-30-20-40-70-40s-60 10-70 40Z" fill="#2b1d16" />
      <path d="M60 400c10-90 60-140 120-140s110 50 120 140Z" fill={c.tinta} />
      <path d="M150 262l30 40 30-40" fill="#fff" />
    </svg>
  )
}
