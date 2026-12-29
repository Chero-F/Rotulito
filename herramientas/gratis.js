// Hojas gratis para completar a mano. Corre en el navegador después de arana, fonts, art, kit y pdf.txt; lo llama gratis.py.
const _k = (diseno, o = {}) => { const d = DISENOS.find(x => x.id === diseno), papel = PAPELES.find(x => x.id === (o.papel || d.papel)); return { d, t: tema(papel), letra: 'imp', nombre: '', corto: '', completo: '', grado: '', escuela: '', anio: '2027' }; };
const _sim = (K, o) => ({ back: K.d.art.back, front: K.d.art.front, todo: K.d.art.back.concat(K.d.art.front), ...o });
// Pie: la línea para controlar la medida y de dónde salió la hoja.
const _pie = (W, H) => { const n = pie({}, '', W, H); return [n[0], n[1], texto('txt', 'Con el nombre impreso: rotulito.com.ar', W - 11, H - 8, 3.3, '#4A4658', 1)]; };
const _campo = (K, t, x1, x2, y, z = 3.5) => [texto('txt', t, x1, y, z, K.t.txt), puntos(x1 + ancho('txt', t, z) + 1.6, x2, y + 0.3, K.t.txt)];

function rotulo(K) { // el de cuaderno, con renglones para escribir
  const T = K.t, w = 92, h = 62, d = rr(0, 0, w, h, 5), n = [arana(T, d, 0, 0, w, h, 0.42)];
  n.push({ d: rr(4, 4, w - 8, h - 8, 2.6), f: '#FFFFFF' }, { d: rr(5.3, 5.3, w - 10.6, h - 10.6, 1.8), s: T.c, w: 0.35 }, { clip: rr(4, 4, w - 8, h - 8, 2.6), k: [C(73, 47, 16.4, mix(T.c, '#FFFFFF', 0.76))] });
  n.push(..._campo(K, 'Nombre', 9.5, 82, 17.5, 3.8), ..._campo(K, 'Grado', 9.5, 54, 29.6), ..._campo(K, 'Materia', 9.5, 54, 41.6), ..._campo(K, 'Escuela', 9.5, 54, 53.4));
  n.push({ clip: d, k: [bicho(K, 56.5, 62.4, 33)] }); return n;
}
function tirita(K) { // para lápices, con lugar para el nombre
  const T = K.t, w = 60, h = 8.2, d = rr(0, 0, w, h, 1.6);
  return [{ d, f: '#FFFFFF' }, { clip: d, k: [{ d: rr(0, 0, 9, h, 0), f: T.c }, { d: rr(w - 5, 0, 5, h, 0), f: T.c }] }, C(4.5, 4.1, 3.4, '#FFFFFF'), icono(K, 0, 4.5, 4.1, 5.4), puntos(12, 52, 6.2, T.txt), { d, s: T.c, w: 0.3 }];
}
function horarioLibre(K) {
  const n = horario(K); n.push(texto('txt', 'Nombre', 13.5, 24, 6, K.t.txt), puntos(36, 150, 24.4, K.t.txt)); return n;
}
function horarioPintar(K) { // el mismo horario en líneas, para colorear
  const x0 = 11, y0 = 46, cw = 50.4, hw = 23, rh = 16.6, w = hw + cw * 5, h = 11 + rh * 8, ink = '#2B2833', n = [], a = K.d.art;
  n.push({ clip: `M0,0L297,0L297,${y0}L0,${y0}Z`, k: [{ g: [0.21, 0, 0, 0.21, 213, y0 - 42], k: lineas(a.back, 0.21 * 4) }] });
  n.push(texto('may', 'Horario', 13, 24, 17, ink, 0, 0.6), texto('txt', 'Nombre', 13.5, 36, 6, ink), puntos(36, 150, 36.4, ink));
  let q = ''; for (let i = 0; i < 5; i++) q += `M${x0 + hw + cw * i},${y0}L${x0 + hw + cw * i},${y0 + h}`; for (let j = 0; j < 8; j++) q += `M${x0},${y0 + 11 + rh * j}L${x0 + w},${y0 + 11 + rh * j}`;
  n.push({ d: rr(x0, y0, w, h, 4), f: '#FFFFFF', s: ink, w: 0.8 }, S(q, ink, 0.35), ...caja('txt', 'Hora', x0, y0 + 1, hw, 9, 5.4, ink, 0.5));
  ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'].forEach((t, i) => n.push(...caja('txt', t, x0 + hw + cw * i, y0 + 1, cw, 9, 5.8, ink, 0.5)));
  [[176, 22, 0], [196, 34, 1]].forEach(([x, y, i]) => n.push(G(x, y, 0.32, i ? 10 : -10, lineas(mini[K.d.m[i]], 0.32 * 2.4))));
  n.push({ g: [0.21, 0, 0, 0.21, 213, y0 - 42], k: lineas(a.front, 0.21 * 4) }); return n;
}
const caratulaLibre = (K, m) => caratula(K, m).concat(puntos(66, 160, 98, K.t.txt), texto('txt', 'Nombre', 50, 98, 5, K.t.txt));

// Mayúscula y minúscula juntas y centradas, para que la M y la W no pisen a su compañera.
const _par = (f, c, cx, y, z, a, b, sep = 0.12) => { const m = c.toLocaleLowerCase('es'), w1 = ancho(f, c, z), w2 = ancho(f, m, z), g = z * sep, x = cx - (w1 + g + w2) / 2; return [texto(f, c, x, y, z, a), texto(f, m, x + w1 + g, y, z, b)]; };
const ABC = [...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'], T_ABC = () => tema(PAPELES.find(p => p.id === 'agua'));
function abcTitulo(T, t, s, W = 210) { return [arana(T, rr(11, 11, W - 22, 25, 5), 11, 11, W - 22, 25, 0.5), ...caja('txt', t, 18, 13, W - 36, 13, 10.5, '#FFFFFF', 0.5, { lin: 1 }), ...caja('txt', s, 18, 26, W - 36, 7, 4.6, '#FFFFFF', 0.5, { lin: 1 })]; }
function abcTodo() { // cada letra en las tres formas que ve un chico
  const T = T_ABC(), n = abcTitulo(T, 'Abecedario', 'Imprenta mayúscula, imprenta minúscula y cursiva'), w = 36, h = 39.2, x0 = 11, y0 = 41;
  ABC.forEach((c, i) => {
    const f = Math.floor(i / 5), x = x0 + (i % 5) * (w + 2) + (f === 5 ? 1.5 * (w + 2) : 0), y = y0 + f * (h + 1.6);
    n.push({ d: rr(x, y, w, h, 3), f: '#FFFFFF', s: T.mid, w: 0.5 }, { d: `M${x},${y + 19.6}L${x + w},${y + 19.6}`, s: T.mid, w: 0.3 });
    n.push(..._par('imp', c, x + w / 2, y + 14.2, 15.5, T.ink, T.txt, 0.24), ..._par('cur', c, x + w / 2, y + 32.8, 11.6, T.ink, T.txt, 0.2));
  }); return n;
}
function abcCursiva() {
  const T = T_ABC(), n = abcTitulo(T, 'Abecedario en cursiva', 'Mayúscula y minúscula'), w = 45.5, h = 31.4;
  ABC.forEach((c, i) => {
    const f = Math.floor(i / 4), x = 11 + (i % 4) * (w + 2) + (f === 6 ? (w + 2) / 2 : 0), y = 41 + f * (h + 1.7);
    n.push({ d: rr(x, y, w, h, 3), f: '#FFFFFF', s: T.mid, w: 0.5 }, ..._par('cur', c, x + w / 2, y + 21, 18, T.ink, T.txt, 0.16));
  }); return n;
}
function abcPractica() { // el modelo y dos para repasar, sobre renglones
  const T = T_ABC(), n = abcTitulo(T, 'Cursiva para practicar', 'Mirá el modelo, repasá las grises y seguí en el renglón vacío'), h = 26, claro = '#C9C6D2';
  ABC.forEach((c, i) => {
    const x = 11 + (i % 3) * 63.6, y = 41 + Math.floor(i / 3) * h, w = 60.8, b = y + 12.6;
    n.push(linea(x, b, x + w, b, T.mid, 0.3), linea(x, b - 4.1, x + w, b - 4.1, mix(T.c, '#FFFFFF', 0.82), 0.25), linea(x, y + 22.6, x + w, y + 22.6, T.mid, 0.3), linea(x, y + 18.5, x + w, y + 18.5, mix(T.c, '#FFFFFF', 0.82), 0.25));
    const veces = 'MW'.includes(c) ? 2 : 3, paso = w / veces;
    for (let q = 0; q < veces; q++) n.push(..._par('cur', c, x + paso * (q + 0.5), b, 10.4, q ? claro : T.ink, q ? claro : T.txt, 0.08));
  }); return n;
}

// Cada archivo: nombre, título del PDF y sus hojas.
function gratis() {
  const o = {}, hoja = (k, W = 210, H = 297) => ({ W, H, k: k.concat(_pie(W, H)) });
  for (const [id, n] of [['capibara', 'capibara'], ['dino', 'dinosaurio'], ['unicornio', 'unicornio']]) {
    const K = _k(id), q = acomodar(210, 297, 92, 62);
    o['rotulos-para-cuadernos-' + n] = { t: 'Rótulos para cuadernos, ' + n, kit: { sim: _sim(K, { r: rotulo(K) }), hojas: [hoja(q.pone(Array(q.n).fill('r')))] } };
    o['horario-escolar-' + n] = { t: 'Horario escolar, ' + n, kit: { sim: _sim(K), hojas: [hoja(horarioLibre(K), 297, 210)] } };
  }
  const D = _k('dino'); o['horario-escolar-para-pintar'] = { t: 'Horario escolar para pintar', kit: { sim: _sim(D), hojas: [hoja(horarioPintar(D), 297, 210)] } };
  const Z = _k('zorro'), P = acomodar(210, 297, 60, 8.2, 1, 4, 1.5); o['etiquetas-para-lapices'] = { t: 'Etiquetas para lápices', kit: { sim: _sim(Z, { l: tirita(Z) }), hojas: [hoja(P.pone(Array(P.n).fill('l')))] } };
  const M = ['Lengua', 'Matemática', 'Ciencias Naturales', 'Ciencias Sociales', 'Inglés'], Q = _k('capibara');
  o['caratulas-carpeta-n3'] = { t: 'Carátulas para carpeta N.º 3', kit: { sim: _sim(Q), hojas: M.map(m => { const x = 10, y = 21.5; return hoja([{ g: [0.8, 0, 0, 0.8, x + 16.8, y + 4.8], k: caratulaLibre(Q, m) }, corte([x, y, x + 190, y], [x, y + 240, x + 190, y + 240], [x, y, x, y + 240], [x + 190, y, x + 190, y + 240])]); }) } };
  o['caratulas-a4'] = { t: 'Carátulas A4', kit: { sim: _sim(Q), hojas: M.map(m => ({ W: 210, H: 297, k: caratulaLibre(Q, m).concat(texto('txt', 'Con el nombre impreso: rotulito.com.ar', 199, 291.500, 3.3, '#4A4658', 1)) })) } };
  o['abecedario-imprenta-y-cursiva'] = { t: 'Abecedario en imprenta y cursiva', kit: { sim: {}, hojas: [hoja(abcTodo()), hoja(abcCursiva()), hoja(abcPractica())] } };
  return o;
}
