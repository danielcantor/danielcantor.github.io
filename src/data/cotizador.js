// Calculadora de presupuesto de diseño web (/presupuesto-diseno-web/).
// Es el único archivo que hay que tocar para cambiar precios, opciones o textos de la calculadora.
//
// Cada precio es un rango { min, max } en la moneda de `moneda`. La calculadora suma los
// mínimos y los máximos de lo elegido y muestra "entre X y Y".
//
// ⚠️ PRECIOS DE EJEMPLO: todos los montos de abajo son inventados, solo para probar.
// Mientras `preciosDeEjemplo` sea true, la página muestra un aviso, no se indexa en Google
// y queda fuera del sitemap. Cuando cargues los precios reales, pasalo a false.

export const cotizador = {
  preciosDeEjemplo: true,

  // 'ARS' (pesos) o 'USD' (dólares).
  moneda: 'ARS',

  // Tipo de sitio: el precio base. `paginasIncluidas` es cuántas páginas entran en el base;
  // las que se agregan arriba de eso suman `paginaExtra` cada una.
  tipos: [
    {
      id: 'landing',
      nombre: 'Landing de una página',
      descripcion: 'Una sola página larga con todo: qué hacés, por qué elegirte y cómo contactarte.',
      paginasIncluidas: 1,
      precio: { min: 300000, max: 450000 }, // EJEMPLO
    },
    {
      id: 'institucional',
      nombre: 'Sitio institucional',
      descripcion: 'Hasta 6 secciones o páginas: inicio, servicios, nosotros, casos, contacto.',
      paginasIncluidas: 6,
      precio: { min: 650000, max: 950000 }, // EJEMPLO
    },
    {
      id: 'tienda',
      nombre: 'Tienda online',
      descripcion: 'Catálogo, carrito y cobro online con Mercado Pago u otros medios de pago.',
      paginasIncluidas: 6,
      precio: { min: 1200000, max: 1800000 }, // EJEMPLO
    },
  ],

  // Cada página arriba de las incluidas en el tipo de sitio. `maxExtras` es el tope del selector.
  paginaExtra: { min: 60000, max: 90000 }, // EJEMPLO
  maxExtras: 10,

  // Extras opcionales. `soloPara` limita un extra a ciertos tipos de sitio.
  // `porCantidad` lo convierte en un selector de cantidad (por ejemplo, cada 50 productos).
  extras: [
    {
      id: 'blog',
      nombre: 'Blog o novedades',
      descripcion: 'Para publicar artículos que ayudan a aparecer en Google.',
      precio: { min: 120000, max: 180000 }, // EJEMPLO
    },
    {
      id: 'idioma',
      nombre: 'Segundo idioma',
      descripcion: 'Todo el sitio también en inglés u otro idioma.',
      precio: { min: 150000, max: 250000 }, // EJEMPLO
    },
    {
      id: 'textos',
      nombre: 'Redacción de textos',
      descripcion: 'Escribo los textos de cada página pensando en tus clientes y en Google.',
      precio: { min: 100000, max: 200000 }, // EJEMPLO
    },
    {
      id: 'seo-local',
      nombre: 'SEO local inicial',
      descripcion: 'Perfil de Empresa en Google y páginas por zona para que te encuentren cerca.',
      precio: { min: 120000, max: 200000 }, // EJEMPLO
    },
    {
      id: 'turnos',
      nombre: 'Turnos o reservas online',
      descripcion: 'Que tus clientes saquen turno o reserven desde la web.',
      precio: { min: 100000, max: 180000 }, // EJEMPLO
    },
    {
      id: 'productos',
      nombre: 'Carga de productos',
      descripcion: 'Subo tus productos con fotos, precios y variantes. Se cobra cada 50 productos.',
      soloPara: ['tienda'],
      porCantidad: { unidad: 'bloques de 50 productos', max: 10 },
      precio: { min: 80000, max: 120000 }, // EJEMPLO (por cada bloque de 50)
    },
  ],

  // Entrega urgente: recargo en porcentaje sobre el total. `null` para no ofrecerla.
  urgencia: {
    nombre: 'Entrega urgente',
    descripcion: 'Lo priorizo para tenerlo en menos tiempo que el plazo habitual.',
    recargo: 30, // EJEMPLO (%)
  },

  // Mantenimiento mensual opcional. Se muestra aparte, como precio por mes. `null` para sacarlo.
  mantenimiento: {
    nombre: 'Mantenimiento mensual',
    descripcion: 'Actualizaciones, cambios chicos, copias de seguridad y control de que todo funcione.',
    precio: { min: 40000, max: 70000 }, // EJEMPLO (por mes)
  },

  // Aclaraciones que se muestran debajo del total.
  notas: [
    'Es un estimado: el presupuesto final y cerrado te lo paso después del diagnóstico gratis.',
    'No incluye hosting ni dominio. Te ayudo a contratarlos a tu nombre.', // EJEMPLO: confirmar si van incluidos.
  ],
}
