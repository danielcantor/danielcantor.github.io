// Fecha de la última modificación real de cada página, tomada del historial de git:
// el último commit que tocó alguno de los archivos de los que sale su contenido.
// La usan el sitemap (<lastmod>) y los datos estructurados (dateModified).
// Si no hay historial (por ejemplo, un clon superficial), devuelve la fecha de hoy.
import { execFileSync } from 'node:child_process'

const hoy = () => new Date().toISOString().slice(0, 10)

export function fechaGit(archivos) {
  try {
    const fecha = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...archivos], { encoding: 'utf-8' }).trim()
    return fecha || hoy()
  } catch {
    return hoy()
  }
}

// { '/servicios/seo/': '2026-10-20', ... } para todas las rutas que declaran `fuentes`.
export function fechasPorRuta(rutas) {
  return Object.fromEntries(rutas.filter((r) => r.fuentes).map((r) => [r.path, fechaGit(r.fuentes)]))
}
