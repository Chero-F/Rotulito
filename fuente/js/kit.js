// Motor del kit: una hoja es una lista de formas en milímetros. La misma lista se dibuja en pantalla (SVG) y en el PDF.

// ---------- colores ----------
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const full = h => h.length === 4 ? '#' + [...h.slice(1)].map(c => c + c).join('') : h;
const mix = (a, b, t) => { a = hex(full(a)); b = hex(full(b)); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function tema(papel) {
  const c = papel.c;
  return { c, on: papel.on || '#FFFFFF', hi: mix(c, '#FFFFFF', 0.24), lo: mix(c, '#140A28', 0.24), soft: mix(c, '#FFFFFF', 0.9), mid: mix(c, '#FFFFFF', 0.62), txt: papel.on ? '#8A6200' : mix(c, '#140A28', 0.12), ink: '#241E30', gris: '#767184' };
}

// ---------- letras ----------
const LETRAS = {
  may: { n: 'MAYÚSCULA', para: 'Jardín y primer grado', s: 1.06, asc: 0.65, desc: 0.03, lh: 0.84, fix: t => t.toLocaleUpperCase('es') },
  imp: { n: 'Imprenta', para: 'Se lee fácil', s: 1, asc: 0.75, desc: 0.2, lh: 1.08, fix: t => t },
  cur: { n: 'Cursiva', para: 'La que enseña la escuela', s: 0.82, asc: 1.05, desc: 0.45, lh: 1.72, fix: t => t, grosor: 26 },
  txt: { s: 1, asc: 0.7, desc: 0.2, lh: 1.1, fix: t => t }
};
const limpia = (t, f = 'txt') => [...t.normalize('NFC')].filter(c => f === 'cur' ? FONTS.cur.c.includes(c) : FONTS[f].g[c]).join('');
const _run = new Map();
function run(f, t) {
  const key = f + t; if (_run.has(key)) return _run.get(key);
  t = limpia(LETRAS[f].fix(t), f);
  let x = 0; const it = [];
  if (f === 'cur') {
    const F = FONTS.cur, s = [...(' ' + t + ' ')];
    for (let i = 1; i < s.length - 1; i++) {
      const p = F.P.charCodeAt(F.c.indexOf(s[i - 1])) - 65, n = F.N.charCodeAt(F.c.indexOf(s[i + 1])) - 65;
      for (const [g, a, dx, dy] of F.r[F.w[F.t[s[i]][p]][n]]) { if (F.g[g]) it.push([F.g[g], x + dx, dy]); x += a; }
    }
  } else {
    const F = FONTS[f], s = [...t];
    s.forEach((c, i) => { const [a, d] = F.g[c]; if (d) it.push([d, x, 0]); x += a + (F.k[c + (s[i + 1] || '')] || 0); });
  }
  const r = { w: x / 1000, it }; if (_run.size > 900) _run.clear(); _run.set(key, r); return r;
}
const ancho = (f, t, z) => run(f, t).w * z * LETRAS[f].s;
// al: 0 izquierda, 0.5 centro, 1 derecha
function texto(f, t, x, y, z, color, al = 0, trazo) {
  const r = run(f, t), k = z * LETRAS[f].s / 1000, g = LETRAS[f].grosor;
  return { g: [k, 0, 0, -k, x - r.w * 1000 * k * al, y], k: r.it.map(([d, dx, dy]) => ({ g: [1, 0, 0, 1, dx, dy], k: [trazo ? { d, f: '#ffffff', s: color, w: trazo / k } : g ? { d, f: color, s: color, w: g } : { d, f: color }] })) };
}
// Mete un texto en una caja: baja el tamaño y, si conviene, lo parte en dos renglones.
function caja(f, t, x, y, w, h, z, color, al = 0, o = {}) {
  t = t.trim(); if (!t) return [];
  const L = LETRAS[f], s = L.s, fit = ls => Math.min(z, w / Math.max(...ls.map(l => run(f, l).w * s), 0.01), h / ((L.asc + L.desc + (ls.length - 1) * L.lh) * s));
  let best = [t], bz = fit([t]); const pal = t.split(/\s+/);
  if (pal.length > 1 && o.lin !== 1) {
    const cortes = pal.slice(1).map((_, i) => [pal.slice(0, i + 1).join(' '), pal.slice(i + 1).join(' ')]), largo = ls => Math.max(...ls.map(l => run(f, l).w));
    const ls = cortes.reduce((a, b) => largo(b) < largo(a) ? b : a), q = fit(ls); // el corte más parejo
    if (q > bz * 1.12) { best = ls; bz = q; }
  }
  const alto = (L.asc + L.desc + (best.length - 1) * L.lh) * s * bz, y0 = y + (h - alto) * (o.va ?? 0.5) + L.asc * s * bz;
  return best.map((l, i) => texto(f, l, x + w * al, y0 + i * L.lh * s * bz, bz, color, al, o.trazo));
}

// ---------- piezas ----------
const arana = (T, d, x, y, w, h, z = 0.5) => ({ clip: d, k: [{ d: rr(x, y, w, h, 0), f: T.c }, { tile: 1, x, y, w, h, z, hi: T.hi, lo: T.lo }] });
const linea = (x1, y1, x2, y2, s, w = 0.25) => S(`M${x1},${y1}L${x2},${y2}`, s, w);
const puntos = (x1, x2, y, s) => { let d = ''; for (let x = x1; x <= x2; x += 1.3) d += `M${x.toFixed(2)},${y}L${(x + 0.05).toFixed(2)},${y}`; return S(d, s, 0.38); };
// Personaje de z mm de ancho, parado en (x, y). Sin dibujo: un redondel con la inicial.
function bicho(K, x, y, z, parte) {
  const D = K.d.art, k = z / 200;
  if (D) return { g: [k, 0, 0, k, x, y - z], k: [{ use: (parte || 'todo') }] };
  if (parte === 'front') return { k: [] };
  const r = z * 0.36, cx = x + z * 0.52, cy = y - z * 0.5;
  return { k: [C(cx, cy, r + z * 0.03, '#FFFFFF'), { ...arana(K.t, `M${cx - r},${cy}A${r},${r} 0 1 1 ${cx + r},${cy}A${r},${r} 0 1 1 ${cx - r},${cy}Z`, cx - r, cy - r, 2 * r, 2 * r, z / 90) }, ...caja(K.letra, (K.nombre.trim() || 'A')[0].toLocaleUpperCase('es'), cx - r * 0.8, cy - r * 0.72, r * 1.6, r * 1.44, z, K.t.on, 0.5)] };
}
const icono = (K, i, x, y, z, rot = 0) => G(x, y, z / 40, rot, mini[K.d.m[i % K.d.m.length]]);

function pie(K, titulo, W = 210, H = 297) {
  const y = H - 9, g = '#8A8597', n = [];
  n.push(S(`M11,${y}L61,${y}M11,${y - 1.4}L11,${y + 1.4}M61,${y - 1.4}L61,${y + 1.4}` + [1, 2, 3, 4].map(i => `M${11 + i * 10},${y - 0.7}L${11 + i * 10},${y + 0.7}`).join(''), g, 0.25));
  n.push(texto('txt', 'Si esta línea mide 5 cm, se imprimió bien', 64, y + 1, 2.7, g), texto('txt', titulo, W - 11, y + 1, 2.7, g, 1));
  return n;
}
const grilla = (cols, filas, w, h, gx, gy, x0, y0, id) => { const o = []; for (let j = 0; j < filas; j++) for (let i = 0; i < cols; i++) o.push({ g: [1, 0, 0, 1, x0 + i * (w + gx), y0 + j * (h + gy)], k: [{ use: typeof id === 'function' ? id(j * cols + i) : id }] }); return o; };

// ---------- etiquetas ----------
function etCuaderno(K) {
  const T = K.t, w = 92, h = 62, d = rr(0, 0, w, h, 5), n = [arana(T, d, 0, 0, w, h, 0.42)], x = 9.5;
  n.push({ d: rr(4, 4, w - 8, h - 8, 2.6), f: '#FFFFFF' }, { d: rr(5.3, 5.3, w - 10.6, h - 10.6, 1.8), s: T.c, w: 0.35 });
  n.push(...caja(K.letra, K.completo, x, 8, w - 2 * x, 19, 12.5, T.ink));
  const cap = (t, y) => n.push(texto('txt', t, x, y, 3.5, T.txt));
  cap('Grado', 34.6); n.push(...(K.grado ? caja('txt', K.grado, x + 13.5, 30.2, 30, 6.4, 5.2, T.ink, 0, { lin: 1 }) : [puntos(x + 13.5, 53, 34.8, T.txt)]));
  cap('Materia', 43.2); n.push(puntos(x + 13.5, 53, 43.4, T.txt));
  n.push(...caja('txt', K.escuela, x, 47.2, 45, 7, 3.7, T.ink, 0));
  if (K.d.art) n.push({ clip: rr(4, 4, w - 8, h - 8, 2.6), k: [C(72, 45.5, 17.6, mix(T.c, '#FFFFFF', 0.76))] });
  n.push({ clip: d, k: [bicho(K, 54, 62.4, 36)] });
  return n;
}
function etMateria(K, m) {
  const T = K.t, w = 92, h = 40, d = rr(0, 0, w, h, 5), n = [arana(T, d, 0, 0, w, h, 0.42)];
  n.push({ clip: rr(0, 0, w, 27, 5), k: [bicho(K, 3, 27.4, 27, 'back')] }, { clip: d, k: [{ d: rr(0, 27, w, 14, 0), f: '#FFFFFF' }] }, { d, s: T.c, w: 0.7 }, bicho(K, 3, 27.4, 27, 'front'));
  n.push(...caja('txt', m, 34, 3.5, 54, 20, 10.5, T.on, 0));
  n.push(...caja(K.letra, K.completo, 34, 28.3, 42, 10, 6, T.ink, 0), ...caja('txt', K.grado, 77, 29, 12, 8.6, 4, T.txt, 1, { lin: 1 }));
  return n;
}
function etLapiz(K) {
  const T = K.t, w = 60, h = 8.2, d = rr(0, 0, w, h, 1.6), n = [{ d, f: '#FFFFFF' }];
  n.push({ clip: d, k: [{ d: rr(0, 0, 9, h, 0), f: T.c }, { d: rr(w - 5, 0, 5, h, 0), f: T.c }] }, C(4.5, 4.1, 3.4, '#FFFFFF'), icono(K, 0, 4.5, 4.1, 5.4), { d, s: T.c, w: 0.3 });
  return n.concat(caja(K.letra, K.completo, 11, 0.7, 42, 6.8, 5.4, T.ink, 0.5, { lin: 1 }));
}
function etRedonda(K) {
  const T = K.t, d = 'M0,20A20,20 0 1 1 40,20A20,20 0 1 1 0,20Z', n = [arana(T, d, 0, 0, 40, 40, 0.36)];
  n.push({ clip: 'M0,-5L40,-5L40,27L0,27Z', k: [bicho(K, 7.5, 27.4, 25, 'back')] }, { clip: d, k: [{ d: rr(0, 27, 40, 13, 0), f: '#FFFFFF' }] }, bicho(K, 7.5, 27.4, 25, 'front'), { d, s: T.c, w: 0.8 });
  return n.concat(caja(K.letra, K.corto, 6.5, K.d.art ? 29 : 28, 27, 7, 6.4, T.ink, 0.5, { lin: 1 }));
}
function etUtil(K, i) {
  const T = K.t, w = 45, h = 18.6, d = rr(0, 0, w, h, 3), n = [{ d, f: i ? T.soft : '#FFFFFF' }, { clip: d, k: [{ d: rr(0, h - 2.6, w, 2.6, 0), f: T.c }] }, { d, s: T.c, w: 0.35 }, icono(K, i, 7.6, 8, 10.5, i ? 8 : -8)];
  return n.concat(caja(K.letra, K.completo, 14.4, 1.6, 28.6, 13, 6.4, T.ink));
}

// ---------- hojas ----------
function caratula(K, m) {
  const T = K.t, d = rr(9, 9, 192, 270, 7), n = [arana(T, d, 9, 9, 192, 270, 0.72)], a = rr(19, 19, 172, 250, 3);
  let q = ''; for (let x = 25; x < 191; x += 6) q += `M${x},19L${x},269`; for (let y = 25; y < 269; y += 6) q += `M19,${y}L191,${y}`;
  n.push({ d: a, f: '#FFFFFF' }, { clip: a, k: [S(q, mix(T.c, '#FFFFFF', 0.82), 0.22)] });
  if (K.d.art) n.push({ clip: a, k: [C(105, 211, 66, mix(T.c, '#FFFFFF', 0.76))] });
  n.push({ clip: d, k: [bicho(K, K.d.art ? 38 : 48, K.d.art ? 279.6 : 281, K.d.art ? 134 : 114, 'back')] });
  n.push({ d: rr(31, 32, 148, 92, 5), f: T.c }, { d: rr(33.4, 34.4, 143.200, 87.200, 3.4), f: '#FFFFFF' }, { d: rr(35.4, 36.4, 139.200, 83.200, 2.2), s: T.c, w: 0.5 });
  n.push(...caja('txt', m, 42, 41, 126, 34, 23, T.txt, 0.5), puntos(50, 160, 80, T.txt), ...caja(K.letra, K.completo, 42, 83, 126, 20, 13, T.ink, 0.5, { lin: 1 }));
  n.push(...caja('txt', [K.grado, K.anio].filter(Boolean).join(', '), 42, 106, 126, 9, 6.6, T.gris, 0.5, { lin: 1 }));
  const p = [[40, 142, 15, -12, 0], [170, 146, 15, 14, 1], [33, 186, 12, 10, 1], [177, 192, 12, -10, 0]];
  for (const [x, y, z, r, i] of p) n.push(icono(K, i, x, y, z, r));
  n.push(bicho(K, 38, 279.6, 134, 'front'));
  return n;
}
function horario(K) {
  const T = K.t, W = 297, H = 210, n = [], x0 = 11, y0 = 46, cw = 50.4, hw = 23, rh = 16.6, F = 8, w = hw + cw * 5, h = 11 + rh * F, dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  if (K.d.art) n.push(C(235.6, y0 - 17, 19, mix(T.c, '#FFFFFF', 0.76)));
  n.push({ clip: `M0,0L${W},0L${W},${y0 + 0.5}L0,${y0 + 0.5}Z`, k: [bicho(K, 215.6, y0 + 0.4, 40, 'back')] });
  n.push(...caja(K.letra, K.corto, x0 + 2, 11, 150, 21, 21, T.ink, 0, { lin: 1, va: 0.5 }), texto('txt', 'Horario de la semana' + (K.grado ? ', ' + K.grado : ''), x0 + 2.5, 40, 6.4, T.txt));
  const d = rr(x0, y0, w, h, 4);
  n.push({ d, f: '#FFFFFF' }, { clip: d, k: [arana(T, rr(x0, y0, w, 11, 0), x0, y0, w, 11, 0.5), { d: rr(x0, y0 + 11, hw, h, 0), f: T.soft }] });
  let q = ''; for (let i = 0; i < 5; i++) q += `M${x0 + hw + cw * i},${y0 + 11}L${x0 + hw + cw * i},${y0 + h}`; for (let j = 1; j < F; j++) q += `M${x0},${y0 + 11 + rh * j}L${x0 + w},${y0 + 11 + rh * j}`;
  n.push(S(q, T.mid, 0.3), { d, s: T.c, w: 0.8 }, ...caja('txt', 'Hora', x0, y0 + 1, hw, 9, 5.4, T.on, 0.5));
  dias.forEach((t, i) => n.push(...caja('txt', t, x0 + hw + cw * i, y0 + 1, cw, 9, 5.8, T.on, 0.5)));
  n.push(bicho(K, 215.6, y0 + 0.4, 40, 'front'));
  return n.concat(pie(K, 'Horario', W, H));
}
const OSC = new Set(['#1F1A24', '#15142A', '#23273A', '#35200F']);
function lineas(ns, k = 1) { // el mismo dibujo, vaciado para pintar
  const o = [];
  for (const n of ns) {
    if (n.sh || (n.clip && !n.keep)) continue;
    if (n.k) { const e = n.g ? Math.hypot(n.g[0], n.g[1]) : 1; o.push({ ...n, k: lineas(n.k, k * e) }); }
    else if (n.f === '#fff') o.push(n);
    else if (n.f) o.push(OSC.has(n.f) ? { d: n.d, f: '#2B2833' } : { d: n.d, f: '#FFFFFF', s: '#2B2833', w: 2 / k });
    else o.push({ d: n.d, s: '#2B2833', w: Math.min(n.w, 2.4 / k) });
  }
  return o;
}
function pintar(K) {
  const D = K.d, n = [{ d: rr(11, 11, 188, 268, 6), s: '#2B2833', w: 0.8 }];
  n.push(...caja('may', K.corto, 24, 20, 162, 40, 44, '#2B2833', 0.5, { trazo: 0.8 }), texto('txt', 'Pintame como quieras', 105, 72, 6.4, '#767184', 0.5));
  if (D.art) n.push({ clip: 'M11,0L199,0L199,279L11,279Z', k: [G(24, 117.4, 0.81, 0, lineas(D.art.back.concat(D.art.front)))] });
  const p = D.art ? [[34, 92, 20, -12, 0], [176, 96, 20, 12, 1]] : [[58, 120, 40, -12, 0], [150, 128, 40, 12, 1], [62, 220, 40, 12, 1], [146, 226, 40, -14, 0], [104, 176, 46, 0, 0]];
  for (const [x, y, z, r, i] of p) n.push(G(x, y, z / 40, r, lineas(mini[D.m[i]], 0.6)));
  return n;
}

const NIVELES = {
  jardin: { n: 'Jardín', g: 'Sala de 5', m: ['Comunicaciones', 'Cuaderno viajero', 'Carpeta', 'Merienda', 'Muda de ropa', 'Música', 'Plástica', 'Educación Física', 'Biblioteca', 'Inglés'] },
  primaria: { n: 'Primaria', g: '3.º B', m: ['Lengua', 'Matemática', 'Ciencias Naturales', 'Ciencias Sociales', 'Inglés', 'Música', 'Plástica', 'Educación Física', 'Tecnología', 'Comunicaciones'] },
  secundaria: { n: 'Secundaria', g: '1.º año', m: ['Lengua y Literatura', 'Matemática', 'Biología', 'Física', 'Química', 'Historia', 'Geografía', 'Inglés', 'Formación Ética', 'Educación Física'] }
};

// datos: { nombre, apellido, grado, escuela, letra, diseno, papel, materias } -> { sim, hojas }
function armarKit(e) {
  const d = DISENOS.find(x => x.id === e.diseno) || DISENOS[0], papel = PAPELES.find(x => x.id === (e.papel || d.papel)) || PAPELES[0];
  const K = { d, t: tema(papel), letra: e.letra, nombre: e.nombre, corto: e.nombre.trim(), completo: (e.nombre.trim() + ' ' + e.apellido.trim()).trim(), grado: e.grado.trim(), escuela: e.escuela.trim(), anio: '2027' };
  const sim = {}, ms = e.materias.length ? e.materias : ['Cuaderno'];
  if (d.art) { sim.back = d.art.back; sim.front = d.art.front; sim.todo = d.art.back.concat(d.art.front); }
  sim.cua = etCuaderno(K); sim.lap = etLapiz(K); sim.red = etRedonda(K); sim.ut0 = etUtil(K, 0); sim.ut1 = etUtil(K, 1);
  ms.forEach((m, i) => { sim['m' + i] = etMateria(K, m); });
  const A = (id, n, sub, k) => ({ id, n, sub, W: 210, H: 297, k });
  const hojas = [
    A('cuadernos', 'Etiquetas para cuadernos', '8 de 92 × 62 mm', grilla(2, 4, 92, 62, 4, 4, 11, 13, 'cua').concat(pie(K, 'Etiquetas para cuadernos'))),
    A('materias', 'Etiquetas por materia', '12 de 92 × 40 mm', grilla(2, 6, 92, 40, 4, 4, 11, 13, i => 'm' + i % ms.length).concat(pie(K, 'Etiquetas por materia'))),
    A('utiles', 'Etiquetas para útiles', '48 de 45 × 19 mm', grilla(4, 12, 45, 18.6, 3, 3.4, 10.5, 13, i => 'ut' + ((i % 4 + (i >> 2)) % 2)).concat(pie(K, 'Etiquetas para útiles'))),
    A('lapices', 'Tiritas para lápices', '81 de 60 × 8 mm', grilla(3, 27, 60, 8.2, 4, 1.5, 11, 13, 'lap').concat(pie(K, 'Tiritas para lápices'))),
    A('redondas', 'Redondas para botella y vianda', '24 de 40 mm', grilla(4, 6, 40, 40, 6, 4, 16, 13, 'red').concat(pie(K, 'Etiquetas redondas'))),
    ...ms.map((m, i) => A('caratula-' + i, 'Carátula de ' + m, 'Hoja A4 entera', caratula(K, m))),
    { id: 'horario', n: 'Horario de la semana', sub: 'A4 apaisada, para la heladera', W: 297, H: 210, k: horario(K) },
    A('pintar', 'Hoja para pintar', 'Con su nombre en letras huecas', pintar(K))
  ];
  return { K, sim, hojas, etiquetas: 8 + 12 + 48 + 81 + 24 };
}

// ---------- pantalla ----------
let _uid = 0;
const defArana = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><path id="arana" d="${ARANA}" fill="none"/></defs></svg>`; // va una sola vez en la página
function aSVG(kit, nodos, vb, attrs = '') {
  const u = 'k' + (++_uid), defs = [], hecho = {}; let c = 0;
  const v = n => +n.toFixed(3);
  const go = ns => ns.map(n => {
    if (n.use) { if (!hecho[n.use]) { hecho[n.use] = 1; const s = go(kit.sim[n.use]); defs.push(`<g id="${u}${n.use}">${s}</g>`); } return `<use href="#${u}${n.use}"/>`; }
    if (n.tile) { const id = `${u}t${++c}`; defs.push(`<pattern id="${id}" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="translate(${n.x} ${n.y}) scale(${n.z})"><use href="#arana" transform="translate(.7 .7)" stroke="${n.lo}" stroke-width="1"/><use href="#arana" stroke="${n.hi}" stroke-width=".8"/></pattern>`); return `<path d="${rr(n.x, n.y, n.w, n.h, 0)}" fill="url(#${id})"/>`; }
    if (n.clip) { const id = `${u}c${++c}`; defs.push(`<clipPath id="${id}"><path d="${n.clip}"/></clipPath>`); return `<g clip-path="url(#${id})">${go(n.k)}</g>`; }
    if (n.k) return n.g ? `<g transform="matrix(${n.g.map(v).join(' ')})">${go(n.k)}</g>` : go(n.k);
    return `<path d="${n.d}" fill="${n.f || 'none'}"${n.s ? ` stroke="${n.s}" stroke-width="${v(n.w)}"` : ''}/>`;
  }).join('');
  const cuerpo = go(nodos);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" stroke-linecap="round" stroke-linejoin="round" ${attrs}><defs>${defs.join('')}</defs>${cuerpo}</svg>`;
}
const hojaSVG = (kit, h) => aSVG(kit, h.k, `0 0 ${h.W} ${h.H}`, 'aria-hidden="true"');

// Útiles con las etiquetas puestas, para mostrar cómo quedan.
function escena(kit) {
  const T = kit.K.t, n = [], osc = mix(T.c, '#140A28', 0.2), U = (id, x, y, z, r) => G(x, y, z, r, [{ use: id }]), sh = '#00000018';
  const cuad = (x, y, r, w, h, id, z, lx, ly, alt) => G(x, y, 1, r, [
    { d: rr(5, 6, w, h, 6), f: '#D9D5E2' }, { d: rr(3, 2, w, h - 4, 4), f: '#FFFFFF' }, { d: rr(3, 2, w, h - 4, 4), s: '#C9C5D6', w: 0.6 },
    alt ? { d: rr(0, 0, w, h, 5), f: alt } : arana(T, rr(0, 0, w, h, 5), 0, 0, w, h, 0.95), { d: `M5,0L13,0L13,${h}L5,${h}A5,5 0 0 1 0,${h - 5}L0,5A5,5 0 0 1 5,0Z`, f: alt ? mix(alt, '#140A28', 0.16) : osc }, U(id, lx, ly, z, 0)]);
  n.push(cuad(150, 24, 7, 132, 168, 'm0', 1.18, 19, 24, T.mid), cuad(26, 20, -5, 142, 184, 'cua', 1.26, 20, 26));
  const lap = (x, y, r, c) => G(x, y, 1, r, [{ d: rr(-3, 3, 138, 11, 4), f: '#D9D5E2' }, { d: rr(-6, 0, 12, 10.4, 4), f: '#FF9FB6' }, { d: rr(2, 0, 9, 10.4, 0), f: '#C5CEDD' }, { d: rr(10, 0, 104, 10.4, 0), f: c }, { d: rr(10, 0, 104, 3.4, 0), f: mix(c, '#FFFFFF', 0.28) }, { d: rr(10, 7.4, 104, 3, 0), f: mix(c, '#140A28', 0.16) }, P('M114,0L132,5.2L114,10.4Z', '#F6DDB4'), P('M126,3.4L132,5.2L126,7Z', c), U('lap', 22, 1.1, 1, 0)]);
  n.push(lap(316, 32, 4, '#FFC21F'), lap(326, 58, -5, '#E5383B'));
  // botella
  n.push(G(338, 92, 1, 4, [{ d: rr(5, 26, 56, 128, 15), f: '#D9D5E2' }, { d: rr(0, 20, 56, 128, 15), f: '#A9DCF2' }, { d: rr(0, 20, 14, 128, 9), f: '#CDEDFA' }, { d: rr(44, 26, 8, 112, 4), f: '#8CCBE8' }, { d: rr(8, 0, 40, 24, 6), f: T.c }, { d: rr(8, 16, 40, 8, 3), f: osc }, U('red', 5, 58, 1.16, 0)]));
  // vianda
  n.push(G(412, 104, 1, -4, [{ d: rr(5, 7, 92, 104, 14), f: '#D9D5E2' }, { d: rr(0, 0, 92, 104, 14), f: '#FFE08A' }, { d: rr(0, 0, 92, 38, 14), f: '#FFCB3D' }, { d: rr(0, 24, 92, 14, 0), f: '#FFCB3D' }, S('M0,38L92,38', '#E0A60F', 1.2), { d: rr(37, 31, 18, 15, 4), f: '#FFFFFF' }, U('ut0', 11, 58, 1.55, 0)]));
  return aSVG(kit, n, '0 0 520 262', 'role="img" aria-label="Cuadernos, lápices, una botella y una vianda con las etiquetas puestas"');
}
