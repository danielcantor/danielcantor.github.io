// Calculadora de presupuesto de diseño web:
// /presupuesto-diseno-web/ (español, en pesos) y /en/web-design-quote/ (inglés, en dólares).
// Es el único archivo que hay que tocar para cambiar precios, opciones o textos.
//
// Los precios se cargan en DÓLARES, como un rango { min, max } (si es un precio fijo, min y max iguales).
// En la página en español se muestran en pesos, con el dólar oficial del día (ver `dolar`).
// Lo que dice "EJEMPLO" todavía no lo definiste: mientras `preciosDeEjemplo` sea true,
// la página muestra un aviso, no se indexa en Google y queda fuera del sitemap.

export const cotizador = {
  preciosDeEjemplo: true,

  // Dólar para pasar a pesos: el oficial (precio de venta) del día, de DolarApi.
  // Se lee en el build (scripts/dolar.js) y el navegador lo actualiza cada 3 horas como mucho.
  // Si no se puede leer, la página en español muestra los precios en dólares.
  dolar: {
    api: 'https://dolarapi.com/v1/dolares/oficial',
    nombre: 'dólar oficial',
    fuente: { nombre: 'DolarApi', url: 'https://dolarapi.com' }, // Piden citarlos al usar sus datos.
  },

  // Tipo de sitio: el precio base. `paginasIncluidas` es cuántas páginas entran en el base.
  tipos: [
    {
      id: 'landing',
      paginasIncluidas: 1,
      precio: { min: 200, max: 200 },
      es: { nombre: 'Landing de una página', descripcion: 'Una sola página con todo: qué hacés, por qué elegirte y cómo contactarte.' },
      en: { nombre: 'One-page landing', descripcion: 'A single page with everything: what you do, why choose you and how to reach you.' },
    },
    {
      id: 'institucional',
      paginasIncluidas: 6,
      precio: { min: 300, max: 300 },
      es: { nombre: 'Sitio institucional', descripcion: 'Hasta 6 secciones o páginas: inicio, servicios, nosotros, casos, contacto.' },
      en: { nombre: 'Business website', descripcion: 'Up to 6 sections or pages: home, services, about, case studies, contact.' },
    },
    {
      id: 'tienda',
      paginasIncluidas: 6,
      precio: { min: 800, max: 800 },
      es: { nombre: 'Tienda online desde cero', descripcion: 'Catálogo, carrito y cobro online, desarrollada a medida.' },
      en: { nombre: 'Custom online store', descripcion: 'Catalog, cart and online payments, built from scratch.' },
    },
  ],

  // Cada página extra cuesta este porcentaje del precio de la landing.
  paginaExtra: { porcentajeDe: 'landing', porcentaje: 10 },
  maxExtras: 10,

  // Extras opcionales. `soloPara` limita un extra a ciertos tipos de sitio.
  // `porCantidad` lo convierte en un selector de cantidad (por ejemplo, cada 50 productos).
  extras: [
    {
      id: 'blog',
      precio: { min: 60, max: 60 }, // EJEMPLO
      es: { nombre: 'Blog o novedades', descripcion: 'Para publicar artículos que ayudan a aparecer en Google.' },
      en: { nombre: 'Blog or news', descripcion: 'To publish articles that help you show up on Google.' },
    },
    {
      id: 'idioma',
      precio: { min: 80, max: 80 }, // EJEMPLO
      es: { nombre: 'Segundo idioma', descripcion: 'Todo el sitio también en inglés u otro idioma.' },
      en: { nombre: 'Second language', descripcion: 'The whole site also in Spanish or another language.' },
    },
    {
      id: 'textos',
      precio: { min: 50, max: 50 }, // EJEMPLO
      es: { nombre: 'Redacción de textos', descripcion: 'Escribo los textos de cada página pensando en tus clientes y en Google.' },
      en: { nombre: 'Copywriting', descripcion: 'I write the copy for every page with your customers and Google in mind.' },
    },
    {
      id: 'seo-local',
      precio: { min: 60, max: 60 }, // EJEMPLO
      es: { nombre: 'SEO local inicial', descripcion: 'Perfil de Empresa en Google y páginas por zona para que te encuentren cerca.' },
      en: { nombre: 'Local SEO setup', descripcion: 'Google Business Profile and location pages so nearby customers find you.' },
    },
    {
      id: 'turnos',
      precio: { min: 50, max: 50 }, // EJEMPLO
      es: { nombre: 'Turnos o reservas online', descripcion: 'Que tus clientes saquen turno o reserven desde la web.' },
      en: { nombre: 'Online booking', descripcion: 'Let customers book appointments from your site.' },
    },
    {
      id: 'productos',
      soloPara: ['tienda'],
      porCantidad: { max: 10 },
      precio: { min: 40, max: 40 }, // EJEMPLO (por cada bloque de 50)
      es: { nombre: 'Carga de productos', descripcion: 'Subo tus productos con fotos, precios y variantes. Se cobra cada 50 productos.', unidad: 'bloques de 50 productos' },
      en: { nombre: 'Product upload', descripcion: 'I upload your products with photos, prices and variants. Priced per 50 products.', unidad: 'blocks of 50 products' },
    },
  ],

  // Entrega urgente: recargo en porcentaje sobre el total. `null` para no ofrecerla.
  urgencia: {
    recargo: 20,
    es: { nombre: 'Entrega urgente', descripcion: 'Lo tenés listo en 72 horas hábiles.' },
    en: { nombre: 'Rush delivery', descripcion: 'Ready in 72 business hours.' },
  },

  // Costos que se repiten y se muestran aparte del total. `null` para sacar alguno.
  // Mantenimiento: en dólares, por mes.
  mantenimiento: {
    precio: { min: 20, max: 20 }, // EJEMPLO (por mes)
    es: { nombre: 'Mantenimiento mensual', descripcion: 'Actualizaciones, cambios chicos, copias de seguridad y control de que todo funcione.' },
    en: { nombre: 'Monthly maintenance', descripcion: 'Updates, small changes, backups and making sure everything works.' },
  },

  // Hosting: precio en PESOS por año, tomado de las tarifas de DonWeb. Solo en español y solo para landings.
  // Consultado en donweb.com el 16/12/2026 (IVA incluido). Revisar antes de publicar: DonWeb cambia sus precios.
  hosting: {
    soloPara: ['landing'],
    precioArs: 46800, // Plan Personal pagando 12 meses ($3.900/mes).
    gestion: 10, // Porcentaje que se suma por contratarlo y configurarlo.
    es: {
      nombre: 'Hosting de DonWeb',
      descripcion: 'Plan Personal de DonWeb: lo contrato y configuro a tu nombre. Incluye el primer año más la gestión; después renueva a la tarifa de DonWeb.',
    },
  },

  // Aclaraciones que se muestran debajo del total.
  notas: {
    es: [
      'Es un estimado: el presupuesto final y cerrado te lo paso después del diagnóstico gratis.',
      'El dominio .com.ar se registra en NIC Argentina a tu nombre.',
    ],
    en: ['This is an estimate: you get a fixed quote after the free audit.', 'Prices in US dollars. Hosting and domain are not included.'],
  },
}
