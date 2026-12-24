// Formulario de pedidos: otro dibujo, toda la sala, cumpleaños. Se usa en el inicio y en la página para salas.
{
const $ = i => document.getElementById(i), f = $('fpedido');
const TIPOS = {
  dibujo: { n: 'Otro dibujo', t: 'Contanos qué dibujo quiere', p: 'Mi perro Toto, marrón con una oreja blanca', a: 'Cuanto más detalle, mejor sale. No hacemos personajes de películas o juegos, ni escudos de clubes.' },
  sala: { n: 'Toda la sala o el grado', t: 'Pegá la lista de nombres, uno por renglón', p: 'Valentina Gómez\nJoaquín Peña\nEmma Ríos', a: 'Podés sumar qué dibujo va para cada uno.' },
  otro: { n: 'Cumpleaños u otra cosa', t: 'Contanos qué estás armando', p: 'Cumple de 6, quiere ajolotes: etiquetas para bolsitas y botellas', a: 'Decinos cuántos chicos son y qué te gustaría imprimir.' }
};
const ped = { tipo: f.dataset.tipo || 'dibujo', que: '', cuando: '', contacto: '' };
function verPedido() {
  const t = TIPOS[ped.tipo], n = ped.que.split('\n').filter(l => l.trim()).length;
  $('ptipos').innerHTML = Object.entries(TIPOS).map(([k, v]) => `<button type="button" class="chip" data-v="${k}" aria-pressed="${k === ped.tipo}">${v.n}</button>`).join('');
  $('pque-t').textContent = t.t; $('pque').placeholder = t.p;
  $('pque-n').textContent = ped.tipo === 'sala' && n ? (n === 1 ? '1 chico en la lista.' : n + ' chicos en la lista.') : t.a;
}
async function mandar() {
  const c = ped.contacto.trim(), mal = !ped.que.trim() ? ['pque', ped.tipo === 'sala' ? 'Falta la lista de nombres.' : 'Falta contarnos qué necesitás.'] : !/^\S+@\S+\.\S{2,}$/.test(c) && c.replace(/\D/g, '').length < 8 ? ['pcontacto', 'Poné un mail o un número de WhatsApp completo, para poder contestarte.'] : null;
  const e = $('perror'), b = $('penviar'); e.hidden = !mal; if (mal) { e.textContent = mal[1]; return $(mal[0]).focus(); }
  b.disabled = true;
  try {
    const x = await fetch('/api/pedido', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...ped, web: $('pweb').value }) });
    if (!x.ok) throw 0;
    f.hidden = true; $('rpedido').hidden = false; $('rpedido').focus();
  } catch { e.hidden = false; e.textContent = 'No se pudo mandar. Lo que escribiste sigue acá: probá de nuevo en un rato.'; }
  b.disabled = false;
}
for (const i of ['que', 'cuando', 'contacto']) $('p' + i).addEventListener('input', e => { ped[i] = e.target.value; $('perror').hidden = true; if (i === 'que') verPedido(); });
f.addEventListener('submit', e => { e.preventDefault(); mandar(); });
$('ptipos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { ped.tipo = b.dataset.v; verPedido(); $('ptipos').querySelector(`[data-v=${ped.tipo}]`).focus(); } });
$('otroPedido').onclick = () => { ped.que = $('pque').value = ''; $('rpedido').hidden = true; f.hidden = false; verPedido(); $('pque').focus(); };
verPedido();
}
