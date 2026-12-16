// Genera llms.txt (https://llmstxt.org): un resumen en Markdown del sitio para asistentes
// de IA (ChatGPT, Claude, Perplexity…), con los mismos datos que muestran las páginas.
import { site, absoluteUrl } from '../src/config/site.js'
import { servicios } from '../src/data/servicios.js'
import { getServicio } from '../src/data/landings.js'
import { getTrabajos } from '../src/data/trabajos.js'
import { faq } from '../src/data/faq.js'
import { sobreMi } from '../src/data/sobreMi.js'
import { ui } from '../src/i18n/ui.js'
import { guias } from '../src/data/guias.js'
import { cotizador } from '../src/data/cotizador.js'
import { demos } from '../src/data/demos.js'
import { homePath, servicioPath, trabajoPath, guiaPath, cotizadorPath, demosPath } from '../src/i18n/paths.js'

const textos = {
  es: { servicios: 'Servicios', trabajos: 'Casos de trabajo', faq: 'Preguntas frecuentes', contacto: 'Contacto' },
  en: { servicios: 'Services', trabajos: 'Case studies', faq: 'FAQ', contacto: 'Contact' },
}

function seccion(lang) {
  const t = textos[lang]
  const lineas = []
  lineas.push(`## ${t.servicios}${lang === 'en' ? ' (English)' : ''}`, '')
  for (const s of servicios[lang]) {
    const landing = getServicio(s.slugs[lang], lang)
    const ficha = landing.ficha.map(([dt, dd]) => `${dt}: ${dd}`).join('; ')
    lineas.push(`- [${s.titulo}](${absoluteUrl(servicioPath(s.slugs, lang))}): ${landing.seoDescription} ${ficha}.`)
  }
  lineas.push('', `## ${t.trabajos}${lang === 'en' ? ' (English)' : ''}`, '')
  for (const trabajo of getTrabajos(lang).filter((x) => !x.ejemplo)) {
    lineas.push(`- [${trabajo.titular}](${absoluteUrl(trabajoPath(trabajo.slug, lang))}) (${trabajo.anio}): ${trabajo.resumen}`)
  }
  if (lang === 'es') {
    lineas.push('', '## Guías', '')
    for (const g of guias) lineas.push(`- [${g.seoTitle}](${absoluteUrl(guiaPath(g.slug))}): ${g.seoDescription}`)
    // Con precios de ejemplo la calculadora no se anuncia.
    if (!cotizador.preciosDeEjemplo) {
      lineas.push('', '## Herramientas', '')
      lineas.push(`- [Calculadora de presupuesto de diseño web](${absoluteUrl(cotizadorPath())}): elegís tipo de sitio, páginas y extras y ves un rango de precio estimado.`)
    }
    lineas.push(
      '',
      '## Ejemplos de webs',
      '',
      `- [Webs demo](${absoluteUrl(demosPath())}): ${demos.length} sitios de ejemplo con negocios ficticios (${demos.map((d) => d.titulo.toLowerCase()).join('; ')}).`,
    )
  }
  lineas.push('', `## ${t.faq}${lang === 'en' ? ' (English)' : ''}`, '')
  for (const item of faq[lang]) lineas.push(`- **${item.pregunta}** ${item.respuesta}`)
  return lineas
}

export function llmsTxt() {
  const lineas = [
    `# ${site.name}`,
    '',
    `> ${ui.es.seo.description}`,
    '',
    ...sobreMi.es.parrafos,
    '',
    `English version: ${absoluteUrl(homePath('en'))} — ${ui.en.seo.description}`,
    '',
    `## ${textos.es.contacto}`,
    '',
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.phoneDisplay} (https://wa.me/${site.whatsapp})`,
    `- ${site.city}, Argentina. Trabajo remoto en todo el país y con clientes de EE.UU.`,
    ...Object.values(site.social).filter(Boolean).map((url) => `- ${url}`),
    '',
    ...seccion('es'),
    '',
    ...seccion('en'),
  ]
  return `${lineas.join('\n')}\n`
}
