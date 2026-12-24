# Rotulito

Sitio rotulito.com.ar: kits de etiquetas escolares con nombre, en PDF.

- `public/`: sitio listo para publicar. No se edita a mano: lo genera `node fuente/armar.mjs`.
- `fuente/`: textos (`paginas.mjs`, `inicio.html`), estilos, datos que cambian (`datos.mjs`) y `js/`.
- `src/index.js`: compra con Mercado Pago, entrega, pedidos y arrepentimientos. `src/pdf.txt` arma el PDF y se entrega solo si la compra está paga.
- `migrations/`: estructura de la base D1 `rotulito`.
- `herramientas/`: tipografías, trama de papel araña e imágenes.

Para abrir la venta: completar `VENDEDOR` y poner `VENTAS = true` en `fuente/datos.mjs`, `"VENTAS": "si"` en `wrangler.jsonc`, y cargar el secreto `MP_TOKEN` en Cloudflare. El generador se detiene si falta un dato.
No poner `immutable` en archivos con dirección fija: un 404 durante una publicación queda guardado en el navegador.
