// Cotización del dólar oficial para la calculadora de presupuesto (ver src/data/cotizador.js).
// Se consulta en el build para que la página en español salga prerenderizada en pesos;
// después el navegador la actualiza con la del día. Fuente: DolarApi (https://dolarapi.com).
// Si no se puede consultar, devuelve null y la página muestra los precios en dólares.
import fs from 'node:fs'
import path from 'node:path'
import { cotizador } from '../src/data/cotizador.js'

// El build corre dos veces (cliente y SSR): guardamos la respuesta unos minutos
// para que las dos versiones usen el mismo valor.
const cache = path.resolve('node_modules/.cache/cotizador-dolar.json')
const VIGENCIA_MS = 10 * 60 * 1000

export async function dolarDelBuild() {
  try {
    const guardado = JSON.parse(fs.readFileSync(cache, 'utf-8'))
    if (Date.now() - guardado.consultado < VIGENCIA_MS) return guardado.dolar
  } catch {}

  let dolar = null
  try {
    const respuesta = await fetch(cotizador.dolar.api, { signal: AbortSignal.timeout(8000) })
    const data = await respuesta.json()
    if (respuesta.ok && Number(data.venta) > 0) dolar = { venta: Number(data.venta), fecha: data.fechaActualizacion }
  } catch {}
  if (!dolar) console.warn('  cotizador  no se pudo leer el dólar oficial: la página en español sale con precios en dólares')

  try {
    fs.mkdirSync(path.dirname(cache), { recursive: true })
    fs.writeFileSync(cache, JSON.stringify({ consultado: Date.now(), dolar }))
  } catch {}
  return dolar
}
