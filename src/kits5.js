// ===== kits5.js: World 5 kits (shared with later worlds). All Spanish comes from the world files. =====
// Every kit calls done() exactly once. Mistakes never cost anything: the character just says it again.
// La sala de espera and El botiquín use the Escena kit (extras.js); Pedir cita and 112 use Teléfono; the health card uses Form.
'use strict';

// ---------- Cuerpo (¿Dónde le duele?): hear where it hurts, tap that part of the body ----------
// def: { who (the nurse), face, bg, intro, introEn, names: { part: 'el codo' }, wrong ('No, eso es {x}.'), wrongEn ('No, that\'s {x}.'),
//        rounds: [{ who (the patient), view: 'body' | 'face', say, en, target (part), yes, yesEn }], end, endEn }
// Two views: the whole body (front + back) and a big face. A zone can stand for several words (oreja = oído, cuello = garganta).
// One part hurts (me duele la rodilla) → only the tapped knee lights up; two (me duelen los pies) → both light up.
// A wrong tap: the nurse names what you tapped («No, eso es el codo.») and the patient says it again (slower the second time).
const CUERPO_ZONES = {
  // per view: [parts (space-separated), x, y, w, h, pair? (1 / 2 = left / right one of two)] in the SVG's own units (body 400×300, face 300×300). Later zones sit on top.
  body: [
    ['cabeza', 92, 18, 36, 46], ['pelo cabeza', 90, 10, 40, 16],
    ['cuello garganta', 101, 64, 18, 14],
    ['hombro', 64, 80, 26, 18, 1], ['hombro', 130, 80, 26, 18, 2],
    ['pecho', 82, 86, 56, 34], ['estomago tripa', 84, 120, 52, 46],
    ['brazo', 50, 96, 20, 32, 1], ['brazo', 150, 96, 20, 32, 2],
    ['codo', 44, 126, 20, 18, 1], ['codo', 156, 126, 20, 18, 2],
    ['brazo', 40, 144, 20, 26, 1], ['brazo', 160, 144, 20, 26, 2],
    ['mano', 34, 170, 24, 18, 1], ['mano', 162, 170, 24, 18, 2],
    ['dedo', 32, 188, 22, 14, 1], ['dedo', 166, 188, 22, 14, 2],
    ['pierna', 84, 168, 24, 46, 1], ['pierna', 112, 168, 24, 46, 2],
    ['rodilla', 84, 212, 24, 18, 1], ['rodilla', 112, 212, 24, 18, 2],
    ['pierna', 84, 230, 24, 26, 1], ['pierna', 112, 230, 24, 26, 2],
    ['tobillo', 84, 256, 24, 12, 1], ['tobillo', 112, 256, 24, 12, 2],
    ['pie', 72, 268, 34, 18, 1], ['pie', 114, 268, 34, 18, 2],
    ['espalda', 258, 84, 64, 82],
  ],
  face: [
    ['cabeza', 60, 40, 180, 230], ['pelo cabeza', 64, 22, 172, 50], ['frente', 92, 74, 116, 34],
    ['oreja oido', 40, 128, 30, 56, 1], ['oreja oido', 230, 128, 30, 56, 2],
    ['ojo', 96, 112, 42, 26, 1], ['ojo', 162, 112, 42, 26, 2],
    ['nariz', 134, 132, 32, 42],
    ['boca', 104, 180, 92, 52],
    ['muelas', 108, 192, 18, 22, 1], ['muelas', 174, 192, 18, 22, 2],
    ['dientes', 128, 188, 44, 14], ['lengua', 132, 206, 36, 18],
    ['cuello garganta', 116, 262, 68, 38],
  ],
};
function cuerpoSVG(view) {
  const skin = SKIN[1], line = '#5a3a20';
  const zones = (CUERPO_ZONES[view] || []).map(([parts, x, y, w, h, pair], i) =>
    `<rect class="czone" data-i="${i}" data-parts="${parts}" data-pair="${pair || 0}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`).join('');
  if (view === 'face') return `<svg viewBox="0 0 300 300" class="cbody face">
    <rect x="116" y="240" width="68" height="60" fill="${skin}" stroke="${line}" stroke-width="3"/>
    <ellipse cx="55" cy="156" rx="16" ry="28" fill="${skin}" stroke="${line}" stroke-width="3"/><ellipse cx="245" cy="156" rx="16" ry="28" fill="${skin}" stroke="${line}" stroke-width="3"/>
    <ellipse cx="150" cy="150" rx="92" ry="112" fill="${skin}" stroke="${line}" stroke-width="3"/>
    <path d="M62 120 Q62 30 150 34 Q238 30 238 120 Q222 70 150 72 Q78 70 62 120Z" fill="#3b2a20"/>
    <path d="M98 110 q20 -10 38 0 M164 110 q20 -10 38 0" stroke="#3b2a20" stroke-width="5" fill="none"/>
    <ellipse cx="117" cy="125" rx="16" ry="9" fill="#fff" stroke="${line}" stroke-width="2"/><circle cx="117" cy="125" r="6" fill="#4a2d16"/>
    <ellipse cx="183" cy="125" rx="16" ry="9" fill="#fff" stroke="${line}" stroke-width="2"/><circle cx="183" cy="125" r="6" fill="#4a2d16"/>
    <path d="M150 134 q-12 30 -6 36 q6 4 14 0" stroke="${line}" stroke-width="3" fill="none"/>
    <path d="M108 190 Q150 178 192 190 Q186 232 150 232 Q114 232 108 190Z" fill="#7a1f1f" stroke="${line}" stroke-width="3"/>
    <rect x="128" y="189" width="44" height="12" rx="3" fill="#fff"/><rect x="111" y="193" width="15" height="14" rx="3" fill="#f4f1e8"/><rect x="174" y="193" width="15" height="14" rx="3" fill="#f4f1e8"/>
    <ellipse cx="150" cy="216" rx="18" ry="9" fill="#e5737a"/>
    ${zones}</svg>`;
  // the whole body: front (left) and back (right)
  const fig = (cx, back) => `<g>
    <rect x="${cx - 9}" y="62" width="18" height="18" fill="${skin}" stroke="${line}" stroke-width="2"/>
    <circle cx="${cx}" cy="42" r="24" fill="${skin}" stroke="${line}" stroke-width="2"/>
    <path d="M${cx - 25} 40 Q${cx - 24} 12 ${cx} 14 Q${cx + 24} 12 ${cx + 25} 40 Q${cx + 12} ${back ? 58 : 26} ${cx} ${back ? 60 : 26} Q${cx - 12} ${back ? 58 : 26} ${cx - 25} 40Z" fill="#3b2a20"/>
    ${back ? '' : `<circle cx="${cx - 9}" cy="42" r="3" fill="#333"/><circle cx="${cx + 9}" cy="42" r="3" fill="#333"/><path d="M${cx - 7} 54 q7 5 14 0" stroke="#333" stroke-width="2" fill="none"/>`}
    <path d="M${cx - 38} 82 L${cx + 38} 82 L${cx + 30} 168 L${cx - 30} 168Z" fill="${back ? '#1f8a70' : '#16a3a0'}" stroke="${line}" stroke-width="2"/>
    <path d="M${cx - 36} 84 L${cx - 56} 136 L${cx - 64} 176" stroke="${skin}" stroke-width="14" stroke-linecap="round" fill="none"/>
    <path d="M${cx + 36} 84 L${cx + 56} 136 L${cx + 64} 176" stroke="${skin}" stroke-width="14" stroke-linecap="round" fill="none"/>
    <circle cx="${cx - 66}" cy="182" r="9" fill="${skin}" stroke="${line}" stroke-width="2"/><circle cx="${cx + 66}" cy="182" r="9" fill="${skin}" stroke="${line}" stroke-width="2"/>
    <path d="M${cx - 70} 188 l-3 10 M${cx - 65} 190 l-1 10 M${cx - 60} 189 l1 9 M${cx + 70} 188 l3 10 M${cx + 65} 190 l1 10 M${cx + 60} 189 l-1 9" stroke="${line}" stroke-width="3" stroke-linecap="round"/>
    <path d="M${cx - 24} 166 L${cx - 2} 166 L${cx - 4} 266 L${cx - 22} 266Z" fill="#26324d"/><path d="M${cx + 2} 166 L${cx + 24} 166 L${cx + 22} 266 L${cx + 4} 266Z" fill="#26324d"/>
    <ellipse cx="${cx - 22}" cy="276" rx="16" ry="7" fill="#333"/><ellipse cx="${cx + 22}" cy="276" rx="16" ry="7" fill="#333"/></g>`;
  return `<svg viewBox="0 0 400 300" class="cbody body">${fig(110, false)}${fig(290, true)}${zones}</svg>`;
}
function Cuerpo(def, done) {
  Stage.set(def.bg || 'consulta', [], def.board || '');
  const p = UI.panel('cuerpo');
  const top = mgBar(def.face || '🩺');
  const box = el('div', { class: 'cbox' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'cwrap' }, box, foot));
  const rounds = def.rounds;
  let r = 0, busy = true, finished = false, misses = 0;
  const who = R => R.who || def.who;
  const partsOf = z => z.getAttribute('data-parts').split(' ');
  function round() {
    const R = rounds[r]; busy = false; misses = 0;
    box.innerHTML = cuerpoSVG(R.view || 'body');
    box.querySelectorAll('.czone').forEach(z => z.addEventListener('click', e => { e.stopPropagation(); tap(z); }));
    foot.textContent = '🩺 ' + (r + 1) + ' / ' + rounds.length;
    kitDbg({ cu: { r, n: rounds.length, target: R.target, view: R.view || 'body' } });
    top.set(R.say, R.en, who(R));
  }
  function tap(z) {
    if (busy || finished) return;
    const R = rounds[r], parts = partsOf(z);
    if (parts.includes(R.target)) {
      busy = true; SFX.good();
      // one part (la rodilla): the tapped one lights up; two (los pies): both
      const plural = /\bme duelen|\bte duelen|\ble duelen|\bnos duelen|\bos duelen|\bles duelen/i.test(R.say);
      box.querySelectorAll('.czone').forEach(x => { if (x === z || (plural && partsOf(x).includes(R.target) && x.getAttribute('data-pair') !== '0')) x.classList.add('ok'); });
      r++;
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(() => { if (r < rounds.length) round(); else end(); }, 600) });
      return;
    }
    misses++; SFX.soft(); z.classList.add('no'); setTimeout(() => z.classList.remove('no'), 500);
    // the nurse names the part you tapped, then the patient says it again
    const named = parts.find(k => def.names[k]) || parts[0], name = def.names[named] || '';
    const w = T(def.wrong).replace('{x}', name), wEn = T(def.wrongEn).replace('{x}', (def.namesEn || {})[named] || name);
    busy = true;
    top.set(w, wEn, def.who, { onend: () => { busy = false; if (!finished && rounds[r] === R) top.set(R.say, R.en, who(R), { rate: misses > 1 ? 0.8 : undefined }); } });
  }
  function end() {
    if (finished) return;
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 600) }); else fin();
  }
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}
