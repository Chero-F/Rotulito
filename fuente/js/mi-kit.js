// Página de entrega: espera la confirmación del pago, trae el armado del PDF y lo baja.
{
const $ = i => document.getElementById(i), caja = $('entrega'), k = new URLSearchParams(location.search).get('k') || '';
const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), poner = (t, h) => { caja.innerHTML = `<h1>${t}</h1>${h}`; };
let vueltas = 0, archivo, kit, datos;
history.replaceState(null, '', k ? '/mi-kit/?k=' + encodeURIComponent(k) : '/mi-kit/'); // saca los datos que agrega Mercado Pago
async function mirar() {
  if (!/^[a-z2-7]{26}$/.test(k)) return poner('Este link no está completo', '<p>Abrí el que te quedó al terminar la compra. Si no lo encontrás, <a href="/contacto/">escribinos</a> con el mail que usaste en Mercado Pago.</p>');
  let o; try { const x = await fetch('/api/kit/' + k); o = x.status === 404 ? { estado: 'no' } : await x.json(); } catch { o = { estado: 'pendiente' }; }
  if (o.estado === 'no') return poner('No encontramos esta compra', '<p>Fijate que el link esté entero o <a href="/contacto/">escribinos</a>.</p>');
  if (o.estado === 'devuelta') return poner('Esta compra se devolvió', '<p>El dinero vuelve por Mercado Pago. Si no fue así, <a href="/contacto/">escribinos</a>.</p>');
  if (o.estado === 'pagada') return entregar(o.datos);
  vueltas++;
  poner(vueltas < 12 ? 'Estamos confirmando el pago' : 'El pago todavía no se acreditó', `<p>${vueltas < 12 ? 'Suele tardar unos segundos. No cierres esta página.' : 'Algunos medios, como el efectivo, tardan más. Guardá este link: apenas se acredite, el kit aparece acá.'}</p><p><a href="/">Volver al inicio</a></p>`);
  setTimeout(mirar, vueltas < 12 ? 5000 : 30000);
}
const resumen = () => `${kit.hojas.length} hojas ${kit.pli.t}, para ${kit.cua.t}. ${kit.etiquetas} etiquetas.`;
async function entregar(d) {
  datos = d; $('defs').innerHTML = defArana(); kit = armarKit(d);
  const T = kit.K.t, s = document.documentElement.style; for (const [a, v] of Object.entries({ c: T.c, on: T.on, soft: T.soft, mid: T.mid, txt: T.txt, deep: mix(T.c, '#140A28', 0.2) })) s.setProperty('--' + a, v);
  const wa = 'https://wa.me/?text=' + encodeURIComponent('Kit escolar de ' + kit.K.corto + ', para bajar e imprimir: ' + location.href);
  poner('El kit de ' + esc(kit.K.corto) + ' está listo', `<div class="control">${aSVG(kit, kit.sim.cua, '0 0 92 62', 'role="img" aria-label="Etiqueta terminada"')}</div>
    <p><button class="btn" type="button" id="bajar">Bajar el PDF</button></p><p id="estado" role="status">${resumen()}</p>
    <p class="avisa">Al imprimir elegí tamaño real, 100&nbsp;%. Si la línea de abajo mide 5&nbsp;cm, salió bien. <a href="/como-imprimir/">Cómo imprimirlo</a></p>
    <h2>¿Necesitás otra medida?</h2><p>Cambiala acá y bajá el PDF de nuevo, sin pagar otra vez.</p>
    <div class="medidas"><fieldset><legend>Carpeta o cuaderno</legend><div class="opciones" id="cuadernos">${medidasCuaderno(kit.cua.id)}</div></fieldset><fieldset><legend>Hoja para imprimir</legend><div class="opciones" id="pliegos">${medidasHoja(kit.pli.id)}</div></fieldset></div>
    <h2>Guardá este link</h2><p>Es tuyo: sirve para volver a bajar el kit cuando quieras. No lo publiques, porque quien lo tenga puede abrirlo.</p>
    <p class="fila"><a class="btn claro" href="${wa}" target="_blank" rel="noopener">Mandármelo por WhatsApp</a><button class="btn claro" type="button" id="copiar">Copiar el link</button></p>
    <p>¿Hay un error en el nombre? <a href="/contacto/">Escribinos</a> y te lo corregimos sin cargo.</p>`);
}
const traer = () => window.__pdf ||= new Promise((ok, mal) => { const s = document.createElement('script'); s.src = `/api/kit/${k}/pdf.js`; s.onload = ok; s.onerror = () => { window.__pdf = null; mal(); }; document.head.append(s); });
document.addEventListener('click', async e => {
  const m = e.target.closest('.medida');
  if (m) { const q = m.parentElement; datos = { ...datos, [q.id === 'pliegos' ? 'hoja' : 'cuaderno']: m.dataset.v }; kit = armarKit(datos); archivo = null; for (const b of q.children) b.setAttribute('aria-pressed', b === m); $('estado').textContent = resumen(); return; }
  const id = e.target.closest('button')?.id;
  if (id === 'copiar') { try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Link copiado'; } catch { e.target.textContent = 'Copialo desde la barra de direcciones'; } }
  if (id !== 'bajar') return;
  const b = e.target, est = $('estado'), nom = ('Kit ' + kit.K.completo + (kit.pli.id === 'a4' && kit.cua.id === 'n3' ? '' : ' ' + kit.cua.n + ' en hoja ' + kit.pli.n)).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w .-]/g, '') + '.pdf'; b.disabled = true; est.textContent = 'Armando el PDF.';
  try { await traer(); archivo ||= await aPDF(kit, 'Kit escolar de ' + kit.K.completo); const a = document.createElement('a'); a.href = URL.createObjectURL(archivo); a.download = nom; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); est.textContent = 'Se bajó como ' + nom + '.'; }
  catch { est.textContent = 'No se pudo armar el PDF. Revisá la conexión y tocá de nuevo.'; }
  b.disabled = false;
});
mirar();
}
