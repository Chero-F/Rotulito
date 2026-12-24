// Datos que cambian. Con ventas abiertas, armar.mjs no genera el sitio si falta alguno de los del vendedor.
export const SITIO = 'https://rotulito.com.ar';
export const PRECIO = '$2.900';
export const SIN_IMPUESTOS = '$2.900'; // monotributo: no factura IVA, así que coincide con el final
// Decisión de Jero: su nombre no va en ninguna página. Se ve solo antes de pagar, en "Datos de quien vende", que se abre al tocarlo.
// Ese lugar no se puede sacar: la Resolución 270/2020 pide nombre, domicilio, mail y CUIT antes de contratar.
// Mientras VENTAS sea false no se publican en ningún lado. dataFiscal: el código del Formulario 960/D que da ARCA.
export const VENDEDOR = { nombre: 'Jerónimo Follis', cuit: '20-44672032-6', domicilio: 'Av. O’Higgins 5300, Córdoba', mail: 'contacto@rotulito.com.ar', dataFiscal: '' };
export const VENTAS = process.env.MUESTRA === 'si' || false; // tiene que coincidir con VENTAS de wrangler.jsonc
export const FECHA = '2026-12-24';
