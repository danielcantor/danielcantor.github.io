import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { demoCargada, cargarDemo, cargadores } from '../demos/cargar.js'
import NotFound from './NotFound.jsx'
import Layout from '../components/Layout.jsx'

// Página de una demo (/demos/<slug>/). Cada demo trae su propio diseño, sin el header ni el footer del sitio.
export default function DemoPagina() {
  const { slug } = useParams()
  const [Demo, setDemo] = useState(() => demoCargada(slug))

  useEffect(() => {
    if (Demo || !cargadores[slug]) return
    let vigente = true
    cargarDemo(slug).then((componente) => vigente && setDemo(() => componente))
    return () => {
      vigente = false
    }
  }, [slug, Demo])

  if (!cargadores[slug])
    return (
      <Layout>
        <NotFound />
      </Layout>
    )
  return Demo ? <Demo /> : <div className="min-h-screen" aria-busy="true" />
}
