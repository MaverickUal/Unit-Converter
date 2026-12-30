const $ = id => document.getElementById(id);
// Linear units hold their size in a base unit (metre, gram, litre). Temperature has its own formulas.
const KINDS = {
  Length: {m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254},
  Weight: {kg: 1000, g: 1, mg: 0.001, pound: 453.59237, ounce: 28.349523125},
  Volume: {litre: 1, ml: 0.001, 'US gallon': 3.785411784, 'US cup': 0.2365882365, 'tablespoon (US)': 0.01478676478},
  Temperature: {'°C': 1, '°F': 1, K: 1}
};
const toC = {'°C': v => v, '°F': v => (v - 32) * 5 / 9, K: v => v - 273.15};
const fromC = {'°C': v => v, '°F': v => v * 9 / 5 + 32, K: v => v + 273.15};

function fill(sel, names, pick) {
  sel.replaceChildren(...names.map(n => { const o = document.createElement('option'); o.value = o.textContent = n; return o; }));
  sel.value = pick;
}
function setKind() {
  const names = Object.keys(KINDS[$('kind').value]);
  fill($('ua'), names, names[0]); fill($('ub'), names, names[1]);
  convert('a');
}
function convert(from) {
  const k = $('kind').value, table = KINDS[k];
  const src = from === 'a' ? 'a' : 'b', dst = src === 'a' ? 'b' : 'a';
  const us = $('u' + src).value, ud = $('u' + dst).value;
  const v = parseFloat($(src).value.replace(',', '.'));
  if (isNaN(v)) { $(dst).value = ''; $('line').textContent = 'Enter a number.'; return; }
  const out = k === 'Temperature' ? fromC[ud](toC[us](v)) : v * table[us] / table[ud];
  $(dst).value = +out.toPrecision(10);
  const a = src === 'a' ? [v, us, $(dst).value, ud] : [$(dst).value, ud, v, us];
  $('line').textContent = a[0] + ' ' + a[1] + ' = ' + a[2] + ' ' + a[3];
}
Object.keys(KINDS).forEach(k => { const o = document.createElement('option'); o.value = o.textContent = k; $('kind').append(o); });
$('kind').onchange = setKind;
$('a').oninput = () => convert('a'); $('b').oninput = () => convert('b');
$('ua').onchange = () => convert('a'); $('ub').onchange = () => convert('a');
$('swap').onclick = () => { const t = $('ua').value; $('ua').value = $('ub').value; $('ub').value = t; convert('a'); };
setKind();
