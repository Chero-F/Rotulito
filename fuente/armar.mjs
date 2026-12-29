// Genera public/ a partir de fuente/. Uso: node fuente/armar.mjs
import { readFileSync as leer, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import * as D from './datos.mjs';
import { PAGINAS, formPedido } from './paginas.mjs';
const F = dirname(fileURLToPath(import.meta.url)), P = join(F, '../public');
const v = D.VENDEDOR;
if (D.VENTAS && !process.env.MUESTRA && !(v.nombre && v.cuit && v.domicilio && v.dataFiscal)) throw new Error('No se puede abrir la venta sin nombre, CUIT, domicilio y Data Fiscal de quien vende (fuente/datos.mjs).');
if (process.env.MUESTRA !== 'si' && D.VENTAS !== /"VENTAS":\s*"si"/.test(leer(join(F, '../wrangler.jsonc'), 'utf8'))) throw new Error('VENTAS no coincide entre datos.mjs y wrangler.jsonc.');
if (D.PRECIO.replace(/\D/g, '') !== leer(join(F, '../wrangler.jsonc'), 'utf8').match(/"PRECIO":\s*"(\d+)"/)[1]) throw new Error('El precio no coincide entre datos.mjs y wrangler.jsonc.');

rmSync(P, { recursive: true, force: true }); mkdirSync(join(P, 'js'), { recursive: true });
cpSync(join(F, 'letras'), join(P, 'letras'), { recursive: true }); if (existsSync(join(F, 'img'))) cpSync(join(F, 'img'), join(P, 'img'), { recursive: true }); cpSync(join(F, 'gratis'), join(P, 'gratis'), { recursive: true });
const poner = (r, s) => { const a = join(P, r); mkdirSync(dirname(a), { recursive: true }); writeFileSync(a, s); };
const ver = {}; // cada archivo lleva su huella en la dirección, así un cambio se ve enseguida
const huella = s => createHash('sha256').update(s).digest('hex').slice(0, 8);
for (const f of readdirSync(join(F, 'js'))) { let s = leer(join(F, 'js', f), 'utf8'); if (f === 'app.js') s = s.replace(/const PRECIO = '[^']*'/, `const PRECIO = '${D.PRECIO}', VENDE = ${D.VENTAS}`); poner('js/' + f, s); ver[f] = huella(s); }
const css = leer(join(F, 'estilo.css'), 'utf8'); poner('estilo.css', css);
const ARANA = leer(join(F, 'js/arana.js'), 'utf8').match(/const ARANA='([^']+)'/)[1];
poner('arana.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="600" height="600" fill="none" stroke-linecap="round"><path d="${ARANA}" transform="translate(.7 .7)" stroke="#140A28" stroke-opacity=".17"/><path d="${ARANA}" stroke="#fff" stroke-opacity=".15" stroke-width=".8"/></svg>`);
poner('icono.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0A807B"/><rect x="8" y="14" width="48" height="36" rx="7" fill="#fff"/><rect x="11.500" y="17.500" width="41" height="29" rx="4.500" fill="none" stroke="#0A807B" stroke-width="2"/><path d="M25 42V23h8.500a6 6 0 0 1 0 12H25M33 35l7 7" fill="none" stroke="#241E30" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>');

const js = (...fs) => fs.map(f => `<script defer src="/js/${f}?v=${ver[f]}"></script>`).join('\n');
const guias = PAGINAS.filter(p => p.guia), gratis = guias.filter(p => p.gratis);
const tapa = r => { const a = `/img/compartir/${r.replaceAll('/', '') || 'inicio'}.jpg`; return existsSync(join(F, a.slice(1))) ? a : '/img/portada.jpg'; }; // imagen al compartir: la hace herramientas/portadas.py
const cabeza = '<header><a class="logo" href="/">Rotulito</a><nav aria-label="Principal"><a href="/como-imprimir/">Cómo se imprime</a><a href="/#pedidos">Pedidos</a><a href="/#preguntas">Preguntas</a></nav></header>';
const pie = `<footer class="band arana"><div class="in"><a class="logo" href="/">Rotulito</a><div class="cols">
  <div><a href="/">Armar un kit</a><a href="/kits-para-la-sala/">Kits para toda la sala</a><a href="/dibujos/">Ver los dibujos</a><a href="/#pedidos">Pedir otro dibujo</a><a href="/contacto/">Contacto y reclamos</a></div>
  <div><b>Para bajar gratis</b>${gratis.map(g => `<a href="${g.ruta}">${g.gratis}</a>`).join('')}</div>
  <div><b>Guías</b>${guias.filter(g => !g.gratis && g.ruta !== '/dibujos/').map(g => `<a href="${g.ruta}">${g.h1}</a>`).join('')}</div>
  <div><a class="arre" href="/arrepentimiento/">BOTÓN DE ARREPENTIMIENTO</a><a href="/terminos/">Contratos de adhesión - Ley N° 24.240 de Defensa del Consumidor</a><a href="/privacidad/">Privacidad</a><!--DATAFISCAL--></div>
</div></div></footer>`;
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const plano = h => h.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
function pagina({ ruta, titulo, desc, cuerpo, scripts = '', datos = '', oculta, sinIndexar, lisa = 1 }) {
  const url = D.SITIO + ruta;
  poner(ruta.endsWith('.html') ? ruta.slice(1) : ruta.slice(1) + 'index.html', `<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}${ruta === '/' ? '' : ' | Rotulito'}</title>
<meta name="description" content="${desc}">
${oculta || sinIndexar ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_AR"><meta property="og:site_name" content="Rotulito">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${D.SITIO}${tapa(ruta)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`}
<meta name="theme-color" content="#0A807B">
<link rel="icon" href="/icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/icono-180.png">
<link rel="preload" href="/letras/gabarito-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/estilo.css?v=${huella(css)}">
${datos}
</head>
<body${lisa ? ' class="lisa"' : ''}>
${cuerpo}
${scripts}
</body>
</html>
`);
}

const pieLiso = pie.replace('<!--DATAFISCAL-->', '');
// ---------- inicio ----------
let ini = leer(join(F, 'inicio.html'), 'utf8').replace('<!--CABEZA-->', cabeza).replace('<!--PIE-->', pie.replace('<!--DATAFISCAL-->', D.VENTAS ? `<a class="fiscal" href="${v.dataFiscal}" target="_F960AFIPInfo" rel="noopener"><img src="https://www.afip.gob.ar/images/f960/DATAWEB.jpg" width="60" height="82" alt="Data Fiscal" loading="lazy"></a>` : '')).replace('<!--GRATIS-->', `<ul>${gratis.map(g => `<li><a href="${g.ruta}"><img src="/img/${g.img}.webp" width="520" height="520" alt="" loading="lazy">${g.gratis}</a></li>`).join('')}</ul>`).replace('<!--PEDIDO-->', formPedido('dibujo')).replaceAll('{{PRECIO}}', D.PRECIO)
  .replace('{{SIN_IMPUESTOS}}', (D.SIN_IMPUESTOS ? `<p class="chica">Precio sin impuestos nacionales: ${D.SIN_IMPUESTOS}</p>` : ''));
const faq = [...ini.matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/gs)].map(m => ({ '@type': 'Question', name: plano(m[1]), acceptedAnswer: { '@type': 'Answer', text: plano(m[2]) } }));
pagina({ ruta: '/', lisa: 0, titulo: 'Etiquetas y rótulos escolares con nombre para imprimir', desc: `Armá etiquetas y rótulos escolares con su nombre y bajalos en PDF: más de 150 etiquetas, carátulas y horario. Elegís dibujo, letra y tamaño de cuaderno. ${D.PRECIO}.`, cuerpo: ini,
  scripts: js('arana.js', 'fonts.js', 'art.js', 'kit.js', 'app.js', 'pedidos.js'),
  datos: ld({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': D.SITIO + '/#org', name: 'Rotulito', url: D.SITIO + '/', logo: D.SITIO + '/img/icono-180.png', email: v.mail },
    { '@type': 'WebSite', name: 'Rotulito', url: D.SITIO + '/', inLanguage: 'es-AR', publisher: { '@id': D.SITIO + '/#org' } },
    { '@type': 'Product', name: 'Kit de etiquetas escolares con nombre para imprimir', image: D.SITIO + '/img/portada.jpg', description: 'PDF con más de 150 etiquetas para cuadernos, útiles y lápices, carátulas por materia, horario y una hoja para pintar, con el nombre del chico.', brand: { '@type': 'Brand', name: 'Rotulito' },
      offers: { '@type': 'Offer', price: D.PRECIO.replace(/\D/g, ''), priceCurrency: 'ARS', url: D.SITIO + '/', availability: D.VENTAS ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder' } },
    { '@type': 'FAQPage', mainEntity: faq }] }) });

// ---------- el resto ----------
const cta = '<aside class="invita"><p>Escribí el nombre, elegí el dibujo y mirá el kit armado antes de pagar.</p><a class="btn" href="/">Armar un kit</a></aside>';
for (const p of PAGINAS) {
  const migas = p.oculta ? '' : `<p class="migas"><a href="/">Inicio</a> / ${p.gratis ? p.gratis : p.miga ? p.miga : p.guia ? 'Guías' : p.titulo}</p>`;
  const cuerpo = p.kit
    ? `<div class="band arana titular"><div class="in">${cabeza}</div></div><main class="band"><div class="entrega" id="entrega" aria-live="polite"><h1>Buscando tu kit</h1><noscript><p>Esta página necesita JavaScript para armar el PDF.</p></noscript></div></main><div id="defs"></div>${pieLiso}`
    : `<div class="band arana titular"><div class="in">${cabeza}${migas}<h1>${p.h1}</h1><p>${p.intro}</p></div></div>
<main class="band texto"><div class="in"${p.pedido || p.ancho ? ' style="max-width:1180px"' : ''}>${p.pedido ? `<div class="salas"><div>${p.cuerpo}</div>${formPedido(p.pedido)}</div>` : p.cuerpo.replace(/<table class="stack">.*?<\/table>/gs, t => { const h = [...t.matchAll(/<th>(.*?)<\/th>/g)].map(m => m[1]); return t.replace(/<tr>(<td>.*?)<\/tr>/gs, f => { let i = 0; return f.replace(/<td>/g, () => `<td data-l="${h[i++]}">`); }); })}${p.guia ? cta : ''}</div></main>
${pieLiso}`;
  const url = D.SITIO + p.ruta;
  pagina({ ...p, cuerpo, scripts: p.kit ? js('arana.js', 'fonts.js', 'art.js', 'kit.js', 'mi-kit.js') : p.pedido ? js('pedidos.js') : p.script ? js(p.script) : '',
    datos: p.guia ? ld({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Article', headline: p.h1, description: p.desc, datePublished: p.fecha || D.FECHA, dateModified: p.cambio || p.fecha || D.FECHA, inLanguage: 'es-AR', mainEntityOfPage: url, image: D.SITIO + tapa(p.ruta), author: { '@type': 'Organization', name: 'Rotulito', url: D.SITIO + '/' }, publisher: { '@type': 'Organization', name: 'Rotulito', url: D.SITIO + '/' } }, { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: D.SITIO + '/' }, { '@type': 'ListItem', position: 2, name: p.h1, item: url }] }] }) : '' });
}
const visibles = [{ ruta: '/', fecha: D.FECHA_INICIO }, ...PAGINAS.filter(p => !p.oculta && !p.sinIndexar)];
const fotos = p => [...new Set([...(p.cuerpo || '').matchAll(/<img src="(\/img\/[^"]+)"/g)].map(m => m[1]))].map(i => `<image:image><image:loc>${D.SITIO}${i}</image:loc></image:image>`).join('');
poner('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${visibles.map(p => `<url><loc>${D.SITIO}${p.ruta}</loc><lastmod>${p.cambio || p.fecha || D.FECHA}</lastmod>${fotos(p)}</url>`).join('\n')}\n</urlset>\n`);
poner('robots.txt', `User-agent: *\nDisallow: /api/\n\nSitemap: ${D.SITIO}/sitemap.xml\n`);
poner('d2412f36d88738fb8f9954ae0850a10c.txt', 'd2412f36d88738fb8f9954ae0850a10c'); // clave pública de IndexNow, para avisarle a Bing cuando cambia una página
poner('_headers', `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://www.afip.gob.ar; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
/gratis/*
  X-Robots-Tag: noindex
/mi-kit/*
  Referrer-Policy: no-referrer
  X-Robots-Tag: noindex
https://rotulito.jerofoll.workers.dev/*
  X-Robots-Tag: noindex
`);
console.log(visibles.length + ' páginas en el sitemap, ' + PAGINAS.filter(p => p.oculta).length + ' ocultas');
