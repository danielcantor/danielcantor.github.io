import { Link } from 'react-router'
import { ui } from '../i18n/ui.js'

// Formato mínimo para textos de contenido: **negrita**, `código` y [texto](url).
// Los links que empiezan con / son internos; los demás abren en otra pestaña.
export default function Texto({ children, lang = 'es' }) {
  const partes = children.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
  return partes.map((parte, i) => {
    if (parte.startsWith('**')) return <strong key={i}>{parte.slice(2, -2)}</strong>
    if (parte.startsWith('`')) return <code key={i}>{parte.slice(1, -1)}</code>
    const link = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, texto, href] = link
      return href.startsWith('/') ? (
        <Link key={i} to={href}>{texto}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">
          {texto}
          <span className="sr-only">{ui[lang].nuevaPestana}</span>
        </a>
      )
    }
    return parte
  })
}
