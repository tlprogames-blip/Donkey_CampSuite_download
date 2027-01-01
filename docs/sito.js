// Da riempire quando sono pronti: con un indirizzo qui, i pulsanti si accendono da soli.
const DEMO = '';     // indirizzo del file .apk della demo
const CHIAVE = '';   // indirizzo della pagina dove si chiede o si compra la chiave

{
  const $ = id => document.getElementById(id);
  const accendi = (id, url, testo) => { if (!url) return; const a = $(id); a.href = url; a.textContent = testo; a.removeAttribute('aria-disabled'); };
  accendi('demo', DEMO, 'Scarica la demo');
  accendi('chiave', CHIAVE, 'Chiedi la chiave');

  // Livella di prova: gradi di lato (+ = sinistra più alta) e in lunghezza (+ = davanti più alto).
  const RUOTE = [['anteriore sinistra', -1, 1, 88, 112], ['anteriore destra', 1, 1, 276, 112], ['posteriore sinistra', -1, -1, 88, 330], ['posteriore destra', 1, -1, 276, 330]];
  const tan = g => Math.tan(g * Math.PI / 180);
  const gradi = g => Math.abs(g).toLocaleString('it-IT', { minimumFractionDigits: 1 }) + '°';
  const disegna = () => {
    const l = +$('lato').value, a = +$('lungo').value;
    $('latoV').textContent = l ? gradi(l) + (l > 0 ? ' più alto a sinistra' : ' più alto a destra') : 'in piano';
    $('lungoV').textContent = a ? gradi(a) + (a > 0 ? ' più alto davanti' : ' più alto dietro') : 'in piano';
    const h = RUOTE.map(r => -r[1] * 90 * tan(l) + r[2] * 175 * tan(a)), max = Math.max(...h);
    const cm = h.map(x => Math.round(max - x));
    $('ruote').innerHTML = RUOTE.map(([, x, , rx, ry], i) => `<rect x="${rx}" y="${ry}" width="36" height="76" rx="10" fill="${cm[i] ? '#e2461f' : '#14233f'}" stroke="#14233f" stroke-width="6"/><text x="${x < 0 ? 78 : 322}" y="${ry + 48}" text-anchor="${x < 0 ? 'end' : 'start'}">${cm[i]} cm</text>`).join('');
    const k = Math.min(1, 40 / (Math.hypot(l, a) * 9 || 1)) * 9;
    $('bolla').setAttribute('cx', 200 - l * k); $('bolla').setAttribute('cy', 275 - a * k);
    const top = Math.max(...cm), alte = RUOTE.filter((r, i) => top && cm[i] === top).map(r => r[0]);
    $('esito').textContent = !alte.length ? 'In piano. Puoi tirare giù i piedini.'
      : alte.length === 1 ? `Alza di più la ruota ${alte[0]}: ${top} cm.`
      : `Alza le due ruote ${l && !a ? (l > 0 ? 'di destra' : 'di sinistra') : (a > 0 ? 'dietro' : 'davanti')}: ${top} cm.`;
  };
  for (const id of ['lato', 'lungo']) $(id).addEventListener('input', disegna);
  $('piano').addEventListener('click', () => { $('lato').value = $('lungo').value = 0; disegna(); });
  disegna();

  const s = $('schermi'), vai = v => s.scrollBy({ left: v * s.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  $('prima').addEventListener('click', () => vai(-1));
  $('dopo').addEventListener('click', () => vai(1));
}
