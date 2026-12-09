// Datos generales del sitio. Es el único lugar donde hay que tocar
// nombre, dominio, contacto y redes.
export const site = {
  name: 'Daniel Cantor',
  url: 'https://danielcantor.com.ar',
  locale: 'es_AR',
  city: 'Buenos Aires',
  email: 'hola@danielcantor.com.ar',
  phoneDisplay: '+54 9 11 7344-8378',
  whatsapp: '5491173448378',
  whatsappMessage: 'Hola Daniel, vi tu web y quería hacerte una consulta.',
  defaultDescription:
    'Diseño web en Buenos Aires: creación de sitios web para pymes, asesoría e-commerce y consultoría SEO para mejorar tu posicionamiento web.',
  // TODO: foto de perfil (por ejemplo '/img/perfil.webp'). Cuando esté, se suma al JSON-LD de la persona.
  photo: '',
  defaultImage: '/img/og-image.jpg',
  defaultImageAlt: 'Daniel Cantor: diseño web, e-commerce y SEO para pymes en Buenos Aires',
  defaultImageWidth: 1200,
  defaultImageHeight: 630,
  social: {
    // TODO: completar con los perfiles reales.
    linkedin: 'https://www.linkedin.com/in/danielcantor19/',
    instagram: '',
    github: 'https://github.com/danielcantor',
  },
}

export function whatsappUrl(message = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function absoluteUrl(path = '/') {
  return new URL(path, site.url).toString()
}
