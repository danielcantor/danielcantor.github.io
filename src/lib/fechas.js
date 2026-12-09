/* global __FECHAS__ */
// Fecha de última modificación de una ruta (AAAA-MM-DD), calculada con git en el build
// (ver scripts/fechas.js y vite.config.js). Undefined si la ruta no la tiene.
const fechas = typeof __FECHAS__ === 'undefined' ? {} : __FECHAS__

export const fechaModificacion = (path) => fechas[path]
