// Datos que cambian. Con ventas abiertas, armar.mjs no genera el sitio si falta alguno de los del vendedor.
export const SITIO = 'https://rotulito.com.ar';
export const PRECIO = '$2.900';
export const SIN_IMPUESTOS = ''; // "Precio sin impuestos nacionales", según la condición fiscal de quien factura
export const VENDEDOR = { nombre: '', cuit: '', domicilio: '', mail: 'contacto@rotulito.com.ar', dataFiscal: '' };
export const VENTAS = false; // tiene que coincidir con VENTAS de wrangler.jsonc
export const FECHA = '2026-12-24';
