// Compras, pedidos y arrepentimientos de Rotulito. El resto son archivos fijos de public/.
import PDF from "./pdf.txt";

const API = "https://api.mercadopago.com"; // MP_API solo existe en las pruebas
const DISENOS = ["capibara", "dino", "espacio", "unicornio", "hornero", "ajolote", "gato", "auto", "liso"];
const PAPELES = ["", "azul", "celeste", "agua", "verde", "amarillo", "naranja", "rojo", "rosa", "violeta"];
const POR_DIA = { pedidos: 300, compras: 2000, arrepentimientos: 200 };
const r = (status, o) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const t = (v, max) => String(v ?? "").replace(/[\u0000-\u0009\u000b-\u001f]/g, "").trim().slice(0, max);
const uno = (v, lista) => (lista.includes(v) ? v : lista[0]);
const ID = /^[a-z2-7]{26}$/;
const nuevoId = (n = 26) => [...crypto.getRandomValues(new Uint8Array(n))].map((b) => "abcdefghijklmnopqrstuvwxyz234567"[b & 31]).join("");

async function leer(req) {
  if (req.method !== "POST") throw r(405, { ok: false });
  if (req.headers.get("origin") !== new URL(req.url).origin) throw r(403, { ok: false });
  const s = await req.text();
  if (s.length > 8000) throw r(413, { ok: false });
  try { return Object(JSON.parse(s)); } catch { throw r(400, { ok: false }); }
}
async function cupo(env, tabla, campo) {
  const { n } = await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${tabla} WHERE ${campo} >= ?`).bind(new Date().toISOString().slice(0, 10)).first();
  if (n >= POR_DIA[tabla]) throw r(429, { ok: false });
}
async function mp(env, ruta, cuerpo) {
  const x = await fetch((env.MP_API || API) + ruta, { method: cuerpo ? "POST" : "GET", headers: { authorization: `Bearer ${env.MP_TOKEN}`, "content-type": "application/json" }, body: cuerpo && JSON.stringify(cuerpo) });
  if (!x.ok) throw new Error(`Mercado Pago ${x.status} en ${ruta.split("?")[0]}`);
  return x.json();
}

// ---------- compra ----------
async function comprar(req, env) {
  const d = await leer(req);
  const prueba = !!env.CODIGO_PRUEBA && d.prueba === env.CODIGO_PRUEBA; // compra real antes de abrir, entrando con ?prueba=...
  if (env.VENTAS !== "si" && !prueba) return r(503, { ok: false, motivo: "cerrado" });
  if (!env.MP_TOKEN) return r(503, { ok: false, motivo: prueba ? "sin-clave" : "cerrado" });
  const datos = {
    nombre: t(d.nombre, 28), apellido: t(d.apellido, 32), grado: t(d.grado, 14), escuela: t(d.escuela, 56),
    letra: uno(d.letra, ["cur", "may", "imp"]), diseno: uno(d.diseno, DISENOS), papel: uno(d.papel, PAPELES),
    materias: (Array.isArray(d.materias) ? d.materias : []).slice(0, 12).map((m) => t(m, 26)).filter(Boolean),
  };
  if (!datos.nombre || !datos.materias.length) return r(400, { ok: false });
  await cupo(env, "compras", "creada");
  const id = nuevoId(), precio = Number(env.PRECIO), aca = new URL(req.url).origin, vuelta = `${aca}/mi-kit/?k=${id}`;
  await env.DB.prepare("INSERT INTO compras (id, datos, precio, creada) VALUES (?, ?, ?, ?)").bind(id, JSON.stringify(datos), precio, new Date().toISOString()).run();
  const p = await mp(env, "/checkout/preferences", { // sin el nombre del chico: Mercado Pago no lo necesita
    items: [{ id: "kit", title: "Kit de etiquetas escolares para imprimir", quantity: 1, currency_id: "ARS", unit_price: precio }],
    external_reference: id, back_urls: { success: vuelta, pending: vuelta, failure: vuelta }, auto_return: "approved",
    notification_url: `${aca}/api/mp`, statement_descriptor: "ROTULITO",
  });
  return r(200, { ok: true, id, url: p.init_point });
}

// La única fuente de verdad es Mercado Pago: se consulta el pago y se compara referencia, moneda y monto.
async function confirmar(env, id) {
  const c = await env.DB.prepare("SELECT * FROM compras WHERE id = ?").bind(id).first();
  if (!c) return null;
  const { results = [] } = await mp(env, `/v1/payments/search?external_reference=${id}&sort=date_created&criteria=desc`);
  const suyos = results.filter((p) => p.external_reference === id && p.currency_id === "ARS" && p.transaction_amount >= c.precio);
  const ok = suyos.find((p) => p.status === "approved"), dev = suyos.find((p) => p.status === "refunded" || p.status === "charged_back");
  const estado = ok ? "pagada" : dev ? "devuelta" : c.estado === "pagada" ? "pagada" : "pendiente", p = ok || dev;
  await env.DB.prepare("UPDATE compras SET estado = ?, pago_id = COALESCE(?, pago_id), mail = COALESCE(?, mail), pagada = CASE WHEN ? = 'pagada' THEN COALESCE(pagada, ?) ELSE pagada END, revisada = ? WHERE id = ?")
    .bind(estado, p ? String(p.id) : null, p?.payer?.email || null, estado, new Date().toISOString(), Date.now(), id).run();
  return { ...c, estado };
}
async function kit(env, id, queremosPdf) {
  let c = await env.DB.prepare("SELECT * FROM compras WHERE id = ?").bind(id).first();
  if (!c) return r(404, { ok: false });
  if (c.estado === "pendiente" && env.MP_TOKEN && Date.now() - c.revisada > 4000) c = await confirmar(env, id);
  if (!queremosPdf) return r(200, { ok: true, estado: c.estado, datos: c.estado === "pagada" ? JSON.parse(c.datos) : null });
  if (c.estado !== "pagada") return r(402, { ok: false });
  await env.DB.prepare("UPDATE compras SET bajadas = bajadas + 1, primera_bajada = COALESCE(primera_bajada, ?) WHERE id = ?").bind(new Date().toISOString(), id).run();
  return new Response(PDF, { headers: { "content-type": "text/javascript; charset=utf-8", "cache-control": "no-store" } });
}
async function aviso(req, env) { // Mercado Pago avisa que un pago cambió; el aviso solo sirve para ir a consultarlo
  if (req.method !== "POST") return r(405, { ok: false });
  const q = new URL(req.url).searchParams, b = await req.json().catch(() => ({}));
  const pago = String(b?.data?.id ?? q.get("data.id") ?? q.get("id") ?? ""), tema = b?.type || q.get("topic") || q.get("type");
  if (tema !== "payment" || !/^\d{1,20}$/.test(pago) || !env.MP_TOKEN) return r(200, { ok: true });
  const p = await mp(env, `/v1/payments/${pago}`).catch((e) => { if (/ 404 /.test(e.message)) return null; throw e; });
  if (p && ID.test(p.external_reference || "")) await confirmar(env, p.external_reference);
  return r(200, { ok: true });
}

// ---------- pedidos y arrepentimiento ----------
const contactoOk = (c) => /^\S+@\S+\.\S{2,}$/.test(c) || c.replace(/\D/g, "").length >= 8;
async function pedir(req, env) {
  const d = await leer(req);
  if (d.web) return r(200, { ok: true }); // casilla trampa para robots
  const tipo = uno(d.tipo, ["", "dibujo", "sala", "otro", "aviso"]), datos = { que: t(d.que, 1500), cuando: t(d.cuando, 40), contacto: t(d.contacto, 80) };
  if (!tipo || !contactoOk(datos.contacto) || (tipo !== "aviso" && !datos.que)) return r(400, { ok: false });
  await cupo(env, "pedidos", "fecha");
  await env.DB.prepare("INSERT INTO pedidos (id, tipo, datos, fecha) VALUES (?, ?, ?, ?)").bind(nuevoId(), tipo, JSON.stringify(datos), new Date().toISOString()).run();
  return r(200, { ok: true });
}
async function arrepentirse(req, env) {
  const d = await leer(req);
  if (d.web) return r(200, { ok: true, codigo: "" });
  const datos = { nombre: t(d.nombre, 80), contacto: t(d.contacto, 80), compra: t(d.compra, 200), motivo: t(d.motivo, 600) };
  if (!datos.nombre || !contactoOk(datos.contacto)) return r(400, { ok: false });
  await cupo(env, "arrepentimientos", "fecha");
  const fecha = new Date().toISOString(), codigo = `R${fecha.slice(2, 10).replace(/-/g, "")}-${nuevoId(5).toUpperCase()}`;
  await env.DB.prepare("INSERT INTO arrepentimientos (codigo, datos, fecha) VALUES (?, ?, ?)").bind(codigo, JSON.stringify(datos), fecha).run();
  return r(200, { ok: true, codigo });
}

export default {
  async fetch(req, env) {
    const { pathname: p } = new URL(req.url);
    if (!p.startsWith("/api/")) return env.ASSETS.fetch(req);
    try {
      if (p === "/api/compra") return await comprar(req, env);
      if (p === "/api/mp") return await aviso(req, env);
      if (p === "/api/pedido") return await pedir(req, env);
      if (p === "/api/arrepentimiento") return await arrepentirse(req, env);
      const m = p.match(/^\/api\/kit\/([a-z2-7]{26})(\/pdf\.js)?$/);
      if (m && req.method === "GET") return await kit(env, m[1], !!m[2]);
      return r(404, { ok: false });
    } catch (e) {
      if (e instanceof Response) return e;
      console.error(e.message);
      return r(500, { ok: false });
    }
  },
};
