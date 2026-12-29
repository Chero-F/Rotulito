{
const $ = i => document.getElementById(i), esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const PRECIO = '$2.900', VENDE = true, EJ = { nombre: 'Valentina', apellido: 'Gómez', grado: '3.º B', escuela: 'Escuela Manuel Belgrano' };
const FAM = { may: 'Grandstander,sans-serif', imp: 'Andika,sans-serif', cur: '"Playwrite AR",cursive' };
const CRUZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"><path d="M5 5L19 19M19 5L5 19"/></svg>';
let st = { nombre: '', apellido: '', grado: '', escuela: '', letra: 'cur', diseno: 'capibara', papel: '', cuaderno: 'n3', hoja: 'a4', nivel: 'primaria', materias: NIVELES.primaria.m.slice(), propias: [] };
let kit, visto = 0, espera;

const dis = id => DISENOS.find(d => d.id === (id || st.diseno)), papelDe = d => PAPELES.find(p => p.id === d.papel), papel = () => PAPELES.find(p => p.id === st.papel) || papelDe(dis());
const listo = () => st.nombre.trim().length > 0;
const datos = () => listo() ? st : { ...st, ...EJ, grado: st.grado || EJ.grado, escuela: st.escuela || EJ.escuela };
const suelto = (d, parte, vb, extra = '') => d.art ? aSVG({ sim: {} }, parte === 'todo' ? d.art.back.concat(d.art.front) : d.art[parte], vb, 'aria-hidden="true" ' + extra) : '';

function monograma(d, vb) { // el diseño sin dibujo muestra la inicial
  const n = (datos().nombre.trim() || 'A')[0].toLocaleUpperCase('es'), p = vb.startsWith('0') ? papel() : papelDe(d), K = { d: { art: null, m: d.m }, t: tema(p), letra: st.letra, nombre: n };
  return aSVG({ sim: {} }, [bicho(K, 0, 206, 200)], vb, 'aria-hidden="true"');
}

function colores() {
  const T = tema(papel()), r = document.documentElement.style;
  for (const [k, v] of Object.entries({ c: T.c, on: T.on, soft: T.soft, mid: T.mid, txt: T.txt, deep: mix(T.c, '#140A28', 0.2) })) r.setProperty('--' + k, v);
}
function personaje(salta) {
  const d = dis();
  $('detras').innerHTML = d.art ? suelto(d, 'back', '0 -12 200 212') : monograma(d, '0 -12 200 212');
  $('adelante').innerHTML = suelto(d, 'front', '0 -12 200 212'); boceto();
  for (const i of ['detras', 'adelante']) { $(i).classList.remove('sube'); if (salta) { void $(i).offsetWidth; $(i).classList.add('sube'); } }
}
function marcas() {
  document.querySelectorAll('#letras button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.letra));
  document.querySelectorAll('#dibus [data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.diseno));
  document.querySelectorAll('#papeles button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === papel().id));
  document.querySelectorAll('#niveles button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.nivel));
  for (const [i, v] of [['cuadernos', st.cuaderno], ['pliegos', st.hoja]]) document.querySelectorAll(`#${i} button`).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
  $('eti').dataset.l = st.letra; document.documentElement.style.setProperty('--letra', FAM[st.letra]);
}
function materias() {
  const todas = [...NIVELES[st.nivel].m, ...st.propias];
  $('materias').innerHTML = todas.map(m => `<button type="button" class="chip" data-v="${esc(m)}" aria-pressed="${st.materias.includes(m)}">${esc(m)}</button>`).join('') +
    `<span class="suma"><input id="otra" maxlength="26" placeholder="Agregar otra" aria-label="Agregar otra materia"><button type="button" class="chip" id="sumar">Sumar</button></span>`;
}
function hojas() {
  kit = armarKit(datos());
  const c = kit.K.corto, q = kit.cuenta, car = q.caratulas;
  $('tkit').textContent = 'El kit de ' + c; $('bnom').textContent = 'Kit de ' + c;
  $('skit').textContent = `${kit.hojas.length} hojas ${kit.pli.t}, para ${kit.cua.t}. ${listo() ? 'Tocá una para verla en grande.' : 'Es un ejemplo: escribí el nombre arriba y cambia todo.'}`;
  $('bsub').textContent = listo() ? PRECIO + ', un solo pago' : 'Escribí el nombre para seguir';
  const visto = {}, caja = Math.min(...kit.hojas.map(h => h.W / h.H)); // las hojas repetidas y las carátulas se muestran una vez, como una pila
  $('hojas').innerHTML = kit.hojas.map((h, i) => {
    const esC = h.id.startsWith('caratula'), g = esC ? 'caratula' : h.id.replace(/-\d+$/, ''); if (visto[g]) return ''; visto[g] = 1;
    const v = kit.hojas.filter(x => (esC ? x.id.startsWith('caratula') : x.id.replace(/-\d+$/, '') === g)).length;
    return `<button type="button" data-i="${i}"><span class="hoja" style="aspect-ratio:${caja.toFixed(3)}"><span class="taco${v > 1 ? ' pila' : ''}"><span class="pap muestra">${hojaSVG(kit, h)}</span></span></span><b>${esC ? (car > 1 ? car + ' carátulas' : 'Carátula') : esc(h.n)}</b><small>${esC ? 'Una por materia. ' + esc(h.sub) : (v > 1 ? v + ' hojas. ' : '') + esc(h.sub)}</small></button>`;
  }).join('');
  $('escena').innerHTML = escena(kit);
  $('incluye').innerHTML = [[q.cuadernos, 'etiquetas para cuadernos'], [q.materias, 'etiquetas por materia'], [q.utiles, 'etiquetas para útiles'], [q.lapices, 'tiritas para lápices'], [q.redondas, 'redondas'], [car, car > 1 ? 'carátulas' : 'carátula'], [1, 'horario semanal'], [1, 'hoja para pintar']].map(([n, t]) => `<li><b>${n}</b>${t}</li>`).join('');
}
const guardar = () => { try { localStorage.setItem('rotulito', JSON.stringify(st)); } catch { } };
function cambio(ya) { guardar(); clearTimeout(espera); espera = setTimeout(hojas, ya ? 0 : 220); }
function elegir(id) { st.diseno = id; st.papel = ''; colores(); personaje(true); marcas(); cambio(); }

function dibujos() {
  $('dibus').innerHTML = DISENOS.map(d => `<button type="button" data-v="${d.id}" aria-pressed="${d.id === st.diseno}" aria-label="${d.n}" title="${d.n}" style="--b:${papelDe(d).c}">${d.art ? suelto(d, 'back', '-8 -14 216 214') : monograma(d, '-8 -14 216 214')}</button>`).join('') + '<button type="button" class="otro" id="abrepeque">Que elija el dueño</button>';
}

// ---------- pantalla del chico ----------
function abrirPeque() {
  const p = $('pistas');
  p.innerHTML = DISENOS.map(d => `<button type="button" class="pista" data-v="${d.id}" style="--b:${papelDe(d).c}" aria-label="${d.n}">${d.art ? suelto(d, 'todo', '-6 -14 212 214') : monograma(d, '-6 -14 212 214')}<span>${d.n}</span></button>`).join('');
  $('peque').showModal(); p.scrollLeft = p.clientWidth * DISENOS.findIndex(d => d.id === st.diseno);
}
const pista = () => Math.round($('pistas').scrollLeft / $('pistas').clientWidth);
const irPista = k => { const n = DISENOS.length, i = (pista() + k + n) % n; $('pistas').children[i].scrollIntoView({ behavior: Math.abs(i - pista()) > 1 ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }); };
const saltar = b => { b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); };

// ---------- ver una hoja ----------
function ver(i) {
  const n = kit.hojas.length; visto = (i + n) % n; const h = kit.hojas[visto];
  $('vt').textContent = h.n; $('vn').textContent = `${visto + 1} de ${n}`;
  $('vh').innerHTML = hojaSVG(kit, h); $('vh').style.width = `min(calc(100% - 32px), calc((100dvh - 170px) * ${h.W / h.H}))`;
  if (!$('visor').open) $('visor').showModal();
}

// mitad en lápiz, mitad pintado, para la sección de pedidos
function boceto() {
  const d = dis().art ? dis() : dis('hornero'), k = d.art.back.concat(d.art.front);
  $('boceto').innerHTML = aSVG({ sim: {} }, [{ clip: 'M-40,-60L100,-60L100,230L-40,230Z', k: lineas(k) }, { clip: 'M100,-60L240,-60L240,230L100,230Z', k }, S('M100,-14L100,216', '#2B2833', 2), G(124, -26, 1.9, 0, mini.lapiz)], '-14 -66 236 284', `role="img" aria-label="${d.n}, mitad en lápiz y mitad pintado"`);
}
// ---------- compra ----------
const cerrarBtn = `<button class="cerrar" type="button" data-cerrar aria-label="Cerrar">${CRUZ}</button>`;
// Con la venta cerrada no se habla de pagar ni se manda nada al servidor: solo se ofrece avisar.
const abierta = () => !!VENDE || new URLSearchParams(location.search).has('prueba');
function pedir() {
  if (!listo()) { $('nombre').focus({ preventScroll: true }); $('eti').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
  clearTimeout(espera); hojas();
  $('paso').innerHTML = `${cerrarBtn}<h2 id="ptit">Revisá que esté bien escrito</h2>
    <div class="control">${aSVG(kit, kit.sim.cua, '0 0 92 62', 'role="img" aria-label="Etiqueta terminada"')}</div>
    <p>Así se imprime en todas las hojas. Mirá las tildes, el grado y la escuela.</p>
    <p>Para ${kit.cua.t}, en hoja ${kit.pli.t}. La medida la podés cambiar después de comprar.</p>
    <div class="fila"><button class="btn claro" type="button" data-cerrar>Corregir</button><button class="btn" type="button" id="aPagar">${abierta() ? 'Está bien, ir a pagar' : 'Está bien, seguir'}</button></div>
    <p id="estado" role="status"></p><p class="chica">${abierta() ? `${PRECIO}, un solo pago con Mercado Pago. Al pagar aceptás los <a href="/terminos/">términos</a>.` : `Va a salir ${PRECIO}, en un solo pago. Todavía no estamos cobrando.`}</p>${VENDE ? `<details class="vende"><summary>Datos de quien vende</summary><p id="vendedor"></p></details>` : ''}`;
  $('paso').querySelector('.vende')?.addEventListener('toggle', vendedor, { once: true });
  if (!$('pedido').open) $('pedido').showModal();
}
async function vendedor() { // se piden recién al tocar: así no quedan escritos en la página ni los encuentra un buscador
  try {
    const x = await fetch('/api/vendedor', { method: 'POST', body: '{}' }); if (!x.ok) throw 0;
    $('vendedor').textContent = (await x.json()).texto;
  } catch { $('vendedor').textContent = 'No se pudieron cargar. Pedilos a contacto@rotulito.com.ar.'; }
}
async function pagar() {
  if (!abierta()) return cerrado();
  const b = $('aPagar'), e = $('estado'); b.disabled = true; b.textContent = 'Abriendo Mercado Pago'; e.textContent = '';
  try {
    const { nombre, apellido, grado, escuela, letra, diseno, papel, materias, cuaderno, hoja } = st;
    const x = await fetch('/api/compra', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ nombre, apellido, grado, escuela, letra, diseno, papel, materias, cuaderno, hoja, prueba: new URLSearchParams(location.search).get('prueba') || undefined }) }), o = await x.json();
    if (o.ok) { location.href = o.url; return; }
    if (o.motivo === 'cerrado') return cerrado();
    if (o.motivo === 'sin-clave') { e.textContent = 'Prueba: falta cargar la clave de Mercado Pago en Cloudflare.'; b.disabled = false; b.textContent = 'Está bien, ir a pagar'; return; }
    throw 0;
  } catch { e.textContent = 'No se pudo abrir el pago. Revisá la conexión y probá de nuevo: no se cobró nada.'; b.disabled = false; b.textContent = 'Está bien, ir a pagar'; }
}
function cerrado() { // todavía no se vende: se junta el contacto de quien quiso comprar
  $('paso').innerHTML = `${cerrarBtn}<h2 id="ptit">Todavía no abrimos</h2><p>Estamos terminando de preparar todo para la vuelta al cole. Dejanos tu mail o WhatsApp y te avisamos el día que abrimos. Tu kit queda guardado en este dispositivo.</p>
    <label class="campo">Tu mail o WhatsApp<input id="avisoContacto" maxlength="80"></label><p id="estado" role="status"></p><button class="btn" type="button" id="aAvisar">Avisame cuando abra</button>`;
  $('avisoContacto').focus();
}
async function avisar() {
  const contacto = $('avisoContacto').value.trim(), e = $('estado');
  try {
    const x = await fetch('/api/pedido', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ tipo: 'aviso', contacto }) });
    if (x.status === 400) { e.textContent = 'Poné un mail o un número de WhatsApp completo.'; return $('avisoContacto').focus(); }
    if (!x.ok) throw 0;
    $('paso').innerHTML = `${cerrarBtn}<h2 id="ptit">Listo, te avisamos</h2><p>Usamos ese contacto solo para eso.</p><button class="btn" type="button" data-cerrar>Seguir mirando</button>`;
  } catch { e.textContent = 'No se pudo guardar. Probá de nuevo en un rato.'; }
}

// ---------- arranque ----------
function iniciar() {
  let g; try { g = JSON.parse(localStorage.getItem('rotulito')); } catch { }
  if (g && LETRAS[g.letra] && NIVELES[g.nivel] && dis(g.diseno)) st = { ...st, ...g };
  const q = new URLSearchParams(location.search), qd = q.get('dibujo'), qn = q.get('nivel'); // enlaces de las guías: /?dibujo=dino y /?nivel=jardin
  if (DISENOS.some(d => d.id === qd)) st = { ...st, diseno: qd, papel: '' };
  if (Object.hasOwn(NIVELES, qn)) st = { ...st, nivel: qn, materias: NIVELES[qn].m.slice() };
  $('defs').innerHTML = defArana();
  $('letras').innerHTML = Object.entries({ may: 'MAMÁ', imp: 'Mamá', cur: 'Mamá' }).map(([k, t]) => `<button type="button" class="${k}" data-v="${k}"><b>${t}</b><small>${LETRAS[k].n[0] + LETRAS[k].n.slice(1).toLowerCase()}</small></button>`).join('');
  $('papeles').insertAdjacentHTML('beforeend', PAPELES.map(p => `<button type="button" data-v="${p.id}" style="--b:${p.c}" aria-label="${p.n}" title="${p.n}"></button>`).join(''));
  $('cuadernos').innerHTML = medidasCuaderno(st.cuaderno); $('pliegos').innerHTML = medidasHoja(st.hoja);
  $('niveles').innerHTML = Object.entries(NIVELES).map(([k, v]) => `<button type="button" class="chip" data-v="${k}">${v.n}</button>`).join('');
  document.querySelectorAll('.cerrar').forEach(b => b.innerHTML = CRUZ);
  for (const i of ['nombre', 'apellido', 'grado', 'escuela']) { $(i).value = st[i]; $(i).addEventListener('input', e => { st[i] = e.target.value.replace(/\s+/g, ' '); cambio(); if (i === 'nombre') { dibujos(); if (!dis().art) personaje(); } }); }
  $('grado').placeholder = EJ.grado = NIVELES[st.nivel].g;
  colores(); dibujos(); personaje(); marcas(); materias(); hojas();
}
$('eti').addEventListener('submit', e => e.preventDefault());
$('letras').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.letra = b.dataset.v; marcas(); if (!dis().art) personaje(); cambio(); } });
$('dibus').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.id === 'abrepeque' ? abrirPeque() : elegir(b.dataset.v); });
$('papeles').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.papel = b.dataset.v; colores(); marcas(); if (!dis().art) personaje(); cambio(); } });
$('cuadernos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.cuaderno = b.dataset.v; marcas(); cambio(1); } });
$('pliegos').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.hoja = b.dataset.v; marcas(); cambio(1); } });
$('niveles').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.nivel = b.dataset.v; st.materias = [...NIVELES[st.nivel].m, ...st.propias]; $('grado').placeholder = NIVELES[st.nivel].g; EJ.grado = NIVELES[st.nivel].g; marcas(); materias(); cambio(1); } });
const tope = () => { const t = st.materias.length >= 12; $('tope').hidden = !t; return t; };
const sumar = () => { const v = limpia($('otra').value.replace(/\s+/g, ' ').trim()); if (!v) return $('otra').focus(); if (![...NIVELES[st.nivel].m, ...st.propias].includes(v)) { if (tope()) return; st.propias.push(v); st.materias.push(v); } materias(); cambio(1); $('otra').focus(); };
$('materias').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'sumar') return sumar(); const m = b.dataset.v, i = st.materias.indexOf(m); if (i < 0) { if (tope()) return; st.materias.push(m); } else if (st.materias.length > 1) st.materias.splice(i, 1); if (st.materias.length < 12) $('tope').hidden = true; b.setAttribute('aria-pressed', st.materias.includes(m)); cambio(); });
$('materias').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'otra') { e.preventDefault(); sumar(); } });
$('hojas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ver(+b.dataset.i); });
$('vant').onclick = () => ver(visto - 1); $('vsig').onclick = () => ver(visto + 1);
$('visor').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') ver(visto - 1); if (e.key === 'ArrowRight') ver(visto + 1); });
$('pant').onclick = () => irPista(-1); $('psig').onclick = () => irPista(1);
$('peque').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); irPista(-1); } if (e.key === 'ArrowRight') { e.preventDefault(); irPista(1); } });
$('pistas').addEventListener('click', e => { const b = e.target.closest('.pista'); if (b) saltar(b); });
$('peste').onclick = () => { const b = $('pistas').children[pista()]; saltar(b); setTimeout(() => { $('peque').close(); elegir(b.dataset.v); }, 480); };
document.addEventListener('click', e => {
  if (e.target.closest('[data-pedir]')) return pedir();
  if (e.target.closest('[data-cerrar]')) return e.target.closest('dialog').close();
  if (e.target instanceof HTMLDialogElement) return e.target.close();
  const id = e.target.closest('button')?.id;
  if (id === 'aPagar') pagar(); else if (id === 'aAvisar') avisar();
});
iniciar();
}
