// Webs demo: ejemplos de cada tipo de sitio de la calculadora, para mostrarle a un negocio
// cómo podría quedar su web antes de contratarla. Viven en /demos/<slug>/ (solo en español).
//
// Los negocios, las personas, los precios y las direcciones son INVENTADOS. Cada demo lleva un aviso
// visible, no se indexa en Google y queda fuera del sitemap (ver src/routes.js), para que nadie la
// confunda con un negocio real. La galería /demos/ sí se indexa.
//
// `tipo` es el id del tipo de sitio en src/data/cotizador.js: el botón "Quiero una así" abre la
// calculadora con ese tipo ya elegido. El diseño de cada demo está en src/demos/<Componente>.jsx.

export const demos = [
  {
    slug: 'nutricionista',
    tipo: 'landing',
    negocio: 'Paula Boceto · Nutrición',
    rubro: 'Nutricionista',
    titulo: 'Landing para una nutricionista',
    resumen: 'Una sola página para un profesional: qué hace, cómo trabaja y un selector de día y horario que arma el pedido de turno por WhatsApp.',
    incluye: ['Pedido de turno por WhatsApp', 'Modalidades presencial y online', 'Preguntas frecuentes'],
    colores: { fondo: '#f3efe4', tinta: '#23412f', acento: '#e7a63c' },
  },
  {
    slug: 'cafe',
    tipo: 'institucional',
    negocio: 'Café Borrador',
    rubro: 'Café y panadería de barrio',
    titulo: 'Sitio institucional para un café',
    resumen: 'Un comercio local con carta por categorías, horarios con aviso de abierto o cerrado, mapa y encargos de tortas por WhatsApp.',
    incluye: ['Carta con precios', 'Horarios y mapa', 'Encargos por WhatsApp'],
    colores: { fondo: '#fbf1e6', tinta: '#3b2317', acento: '#d9502b' },
  },
  {
    slug: 'tienda-accesorios',
    tipo: 'tienda',
    negocio: 'Maqueta',
    rubro: 'Tienda de accesorios',
    titulo: 'Tienda online de accesorios',
    resumen: 'Una tienda chica con catálogo filtrable, carrito que suma y resta, envío gratis desde un monto y checkout de muestra.',
    incluye: ['Catálogo con filtros', 'Carrito', 'Checkout de muestra'],
    colores: { fondo: '#ece9ff', tinta: '#16123a', acento: '#ff5c8a' },
  },
]

export const getDemo = (slug) => demos.find((d) => d.slug === slug)
