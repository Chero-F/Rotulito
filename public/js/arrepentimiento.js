{
const $ = i => document.getElementById(i);
$('farre').addEventListener('submit', async e => {
  e.preventDefault(); const d = Object.fromEntries(['nombre', 'contacto', 'compra', 'motivo', 'web'].map(i => [i, $('a' + i).value.trim()])), er = $('aerror'), b = $('aenviar');
  er.hidden = true; b.disabled = true;
  try {
    const x = await fetch('/api/arrepentimiento', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) });
    if (x.status === 400) { er.textContent = 'Falta tu nombre, o un mail o WhatsApp completo para contestarte.'; er.hidden = false; }
    else if (!x.ok) throw 0;
    else { const o = await x.json(); $('acodigo').textContent = o.codigo; $('farre').hidden = true; $('alisto').hidden = false; $('alisto').focus(); }
  } catch { er.textContent = 'No se pudo mandar. Probá de nuevo o escribinos por mail.'; er.hidden = false; }
  b.disabled = false;
});
}
