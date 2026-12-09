// URLs viejas que Google todavía tiene indexadas → su página actual.
// GitHub Pages no permite redirecciones 301: el build genera en cada ruta vieja un HTML
// con meta refresh inmediato y canonical a la nueva, que Google trata como redirección permanente.
export const redirecciones = {
  // Caso de Maxtecno de una versión anterior del sitio.
  '/trabajos/maxtecno-calculadora-de-cuotas-y-contenido-con-ia/': '/trabajos/calculadora-cuotas-mercado-pago/',
}
