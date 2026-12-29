// Datos que cambian. Con ventas abiertas, armar.mjs no genera el sitio si falta alguno de los del vendedor.
export const SITIO = 'https://rotulito.com.ar';
export const PRECIO = '$2.900';
export const SIN_IMPUESTOS = '$2.900'; // monotributo: no factura IVA, así que coincide con el final
// Decisión de Jero: su nombre no va en ninguna página. Tampoco va en ningún archivo público: src/index.js lo entrega solo cuando alguien, antes de pagar, toca "Datos de quien vende".
// Ese lugar no se puede sacar: la Resolución 270/2020 pide nombre, domicilio, mail y CUIT antes de contratar.
// Mientras VENTAS sea false no se publican en ningún lado. dataFiscal: el link del Formulario 960/D que da ARCA para rotulito.com.ar; el logo va solo en el inicio, que es lo que pide la norma.
export const VENDEDOR = { nombre: 'Jerónimo Follis', cuit: '20-44672032-6', domicilio: 'Av. O’Higgins 5300, Córdoba', mail: 'contacto@rotulito.com.ar', dataFiscal: 'http://qr.afip.gob.ar/?qr=CL-odUk9aUPgFy9-u3SqxQ,,' };
export const VENTAS = true; // tiene que coincidir con VENTAS de wrangler.jsonc
export const FECHA = '2026-12-24'; // de las páginas que no dicen otra cosa
export const FECHA_INICIO = '2026-12-29'; // último cambio de contenido del inicio
