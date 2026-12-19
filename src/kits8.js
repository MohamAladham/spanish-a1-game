// ===== kits8.js: World 8 kits (Tiempo = the weather map of Spain, Carrera = the race in the Turia gardens). =====
// All Spanish comes from the world file. Every kit calls done() exactly once. Mistakes never cost anything: the character
// just says it again (slower the second time). The map of Spain is shared with the Escena scene `espana` (Las fiestas, the boss).
'use strict';

// ---------- the map of Spain (viewBox 100 × 80; stretched to its box, so things placed in % line up) ----------
// Region spots are % of the box: x = % of the width, y = % of the height.
const SPAIN_SPOTS = {
  norte: { x: 36, y: 15, label: 'el norte' },
  noreste: { x: 82, y: 25, label: 'el noreste' },
  centro: { x: 44, y: 45, label: 'el centro' },
  oeste: { x: 22, y: 55, label: 'el oeste' },
  este: { x: 66, y: 54, label: 'el este' },
  sureste: { x: 59, y: 74, label: 'el sureste' },
  sur: { x: 40, y: 82, label: 'el sur' },
  suroeste: { x: 22, y: 86, label: 'el suroeste' },
};
function spainSVG(opts = {}) {
  const pins = opts.cities === false ? '' : `
<circle cx="44" cy="35.8" r="1.3" fill="#c0392b"/><text x="44" y="33.6" font-size="2.6" text-anchor="middle" fill="#7b241c" font-weight="700">Madrid</text>
<circle cx="69.5" cy="44.5" r="1.3" fill="#c0392b"/><text x="74" y="43" font-size="2.6" text-anchor="start" fill="#7b241c" font-weight="700">Valencia</text>`;
  return `<svg viewBox="0 0 100 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="80" fill="#a9d6f0"/>
<path d="M58 8 L64 6 L80 10 L100 12 L100 0 L54 0 Z" fill="#dfe4d6"/><text x="80" y="5" font-size="2.6" text-anchor="middle" fill="#7f8c7a">FRANCIA</text>
<path d="M4.6 21.6 L9.9 21.6 L19 21.6 L25.1 24.4 L20.5 30 L19.8 37.6 L16.7 43.2 L19 50.8 L15.2 58.3 L16 65.8 L4.6 67.7 L2 60 L0 51.7 L2.5 40 L3.5 30 Z" fill="#e5e1d3"/>
<text x="8" y="45" font-size="2.4" text-anchor="middle" fill="#8a8470" transform="rotate(-80 8 45)">PORTUGAL</text>
<path d="M1.5 11.3 L8.4 7.5 L13.7 3.8 L28.9 6.1 L43.3 7.1 L50.2 8.5 L58.5 8 L66 10.5 L77.5 13.2 L85.1 16 L97.3 17.9 L93.5 21.5 L88.9 26.3 L81.3 29.1 L78.3 32.9 L72.2 39.5 L69.5 44.5 L73.7 51.7 L68.4 55 L66.9 62 L60.5 66.5 L55.5 70.5 L47 70.8 L38.8 70.5 L32.5 73.5 L29.6 77.1 L24.3 72.4 L16 65.8 L15.2 58.3 L19 50.8 L16.7 43.2 L19.8 37.6 L20.5 30 L25.1 24.4 L19 21.6 L9.9 21.6 L4.6 21.6 L3.2 16.5 Z" fill="#f6ecd2" stroke="#b08850" stroke-width=".5"/>
<ellipse cx="92" cy="44" rx="3.4" ry="2" fill="#f6ecd2" stroke="#b08850" stroke-width=".4"/><ellipse cx="97" cy="40.5" rx="1.4" ry=".9" fill="#f6ecd2" stroke="#b08850" stroke-width=".4"/>
<text x="52" y="78" font-size="2.4" text-anchor="middle" fill="#3d6f8f">el mar Mediterráneo</text>
<text x="5" y="77" font-size="2.2" text-anchor="start" fill="#3d6f8f">el océano Atlántico</text>
<g transform="translate(91 66)"><circle r="6.2" fill="rgba(255,255,255,.75)" stroke="#5a3a20" stroke-width=".3"/>
<path d="M0 -5.4 L1 0 L0 5.4 L-1 0 Z M-5.4 0 L0 -1 L5.4 0 L0 1 Z" fill="#5a3a20"/>
<text y="-6.8" font-size="2.2" text-anchor="middle" fill="#5a3a20" font-weight="800">N</text><text y="9" font-size="2.2" text-anchor="middle" fill="#5a3a20" font-weight="800">S</text>
<text x="-8" y=".8" font-size="2.2" text-anchor="middle" fill="#5a3a20" font-weight="800">O</text><text x="8" y=".8" font-size="2.2" text-anchor="middle" fill="#5a3a20" font-weight="800">E</text></g>${pins}
</svg>`;
}
// The Escena scene `espana` draws the same map (a CSS class can't call JS, so the rule is added once, in the browser only)
if (typeof document !== 'undefined' && document.head && document.createElement) {
  const st = document.createElement('style');
  st.textContent = `.escene.espana { background: url("data:image/svg+xml;utf8,${encodeURIComponent(spainSVG())}") center / 100% 100% no-repeat, #a9d6f0; }`;
  document.head.append(st);
}

// ---------- Tiempo (El hombre del tiempo): hear the forecast → put the weather sticker on that part of Spain ----------
// def: { who, face, bg, intro, introEn, wrong, wrongEn, end, endEn, stickers: [{ id, pic, label }],
//        rounds: [{ who?, say, en, region (SPAIN_SPOTS id), sticker (id), fixed?: true (the region is given: only the sticker), yes, yesEn }] }
// Tap a sticker and a region (either order), or drag the sticker onto the map. After two misses the right region pulses.
function Tiempo(def, done) {
  Stage.set(def.bg || 'tele', [], def.board == null ? 'TV' : def.board);
  const p = UI.panel('tiempo');
  const top = mgBar(def.face || '🌦️');
  const map = el('div', { class: 'timap', html: spainSVG() }), shelf = el('div', { class: 'kshelf tishelf' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'tiwrap' }, map, el('div', { class: 'tiside' }, shelf, foot)));
  const rounds = def.rounds, regs = {}, stks = {};
  let r = 0, busy = true, finished = false, misses = 0, selS = null, selR = null;
  const who = R => R.who || def.who;
  for (const [id, s] of Object.entries(SPAIN_SPOTS)) {
    const b = el('button', { class: 'tireg', 'data-reg': id, style: `left:${s.x}%;top:${s.y}%` }, el('span', { class: 'tipics' }), el('span', { class: 'tilab' }, s.label));
    countExposure(s.label);
    b.addEventListener('click', () => pickR(id));
    regs[id] = b; map.append(b);
  }
  def.stickers.forEach(t => {
    countExposure(t.label);
    const b = el('button', { class: 'kthing', 'data-st': t.id }, el('span', { class: 'kpic' }, t.pic), el('span', { class: 'klab' }, t.label));
    b.addEventListener('click', () => { if (b._dragged) { b._dragged = false; return; } pickS(t.id); });
    // drag a sticker onto a region
    b.addEventListener('pointerdown', e => { if (busy || finished) return; b._drag = { x: e.clientX, y: e.clientY, moved: false }; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
    b.addEventListener('pointermove', e => { const d = b._drag; if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) d.moved = true; });
    b.addEventListener('pointerup', e => {
      const d = b._drag; b._drag = null; if (!d || !d.moved) return;
      b._dragged = true;
      const hit = Object.entries(regs).find(([, rb]) => { const q = rb.getBoundingClientRect(); return e.clientX >= q.left - 14 && e.clientX <= q.right + 14 && e.clientY >= q.top - 14 && e.clientY <= q.bottom + 14; });
      if (hit) { selS = t.id; if (!rounds[r].fixed) selR = hit[0]; draw(); check(); }
    });
    stks[t.id] = b; shelf.append(b);
  });
  function draw() {
    Object.entries(stks).forEach(([id, b]) => b.classList.toggle('on', id === selS));
    Object.entries(regs).forEach(([id, b]) => b.classList.toggle('on', id === selR));
    const R = rounds[r] || {};
    kitDbg({ ti: { r, n: rounds.length, region: R.region || null, sticker: R.sticker || null, fixed: !!R.fixed, selS, selR } });
  }
  function pickS(id) { if (busy || finished) return; selS = selS === id ? null : id; SFX.coin(); draw(); if (selS && selR) check(); }
  function pickR(id) { if (busy || finished || rounds[r].fixed) return; selR = selR === id ? null : id; SFX.coin(); draw(); if (selS && selR) check(); }
  function round() {
    const R = rounds[r]; busy = false; misses = 0; selS = null; selR = R.fixed ? R.region : null;
    Object.values(regs).forEach(b => b.classList.remove('hint', 'ask'));
    if (R.fixed) regs[R.region].classList.add('ask');
    foot.textContent = '🌦️ ' + (r + 1) + ' / ' + rounds.length;
    draw();
    top.set(R.say, R.en, who(R));
  }
  function check() {
    if (busy || finished) return;
    const R = rounds[r];
    if (selS === R.sticker && selR === R.region) {
      busy = true; SFX.good();
      const t = def.stickers.find(x => x.id === selS);
      regs[R.region].querySelector('.tipics').textContent += t.pic;
      regs[R.region].classList.remove('hint', 'ask'); regs[R.region].classList.add('ok');
      selS = null; selR = null; r++; draw();
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(() => { if (r < rounds.length) round(); else end(); }, 500) });
      return;
    }
    misses++; SFX.soft(); map.classList.add('shake'); setTimeout(() => map.classList.remove('shake'), 400);
    selS = null; selR = R.fixed ? R.region : null; draw();
    if (misses >= 2) regs[R.region].classList.add('hint');
    top.set(T(def.wrong) + ' ' + R.say, T(def.wrongEn) + ' ' + R.en, who(R), { rate: misses > 1 ? 0.8 : undefined });
  }
  function end() {
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 700) }); else fin();
  }
  draw();
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}

// ---------- Carrera (La carrera): hear who is faster → tap the runners in the order they finish; then the race plays ----------
// def: { who (the commentator), face, bg, intro, introEn, wrong, wrongEn, end, endEn,
//        rounds: [{ who?, title (shown), pic (the sport), runners: [charId…], say, en, order: [id | [id, id] (a tie)…], yes, yesEn }] }
// Tap the winner first, then the second… A tie ([a, b]) shares one place, in any order. A wrong runner: the line again.
function Carrera(def, done) {
  Stage.set(def.bg || 'turia', [], def.board == null ? '' : def.board);
  const p = UI.panel('carrera');
  const top = mgBar(def.face || '🏁');
  const title = el('div', { class: 'crtitle' }), track = el('div', { class: 'crtrack' }), pod = el('div', { class: 'crpod' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'crwrap' }, title, track, pod, foot));
  const rounds = def.rounds;
  let r = 0, busy = true, finished = false, misses = 0, g = 0, placed = [], lanes = {};
  const who = R => R.who || def.who;
  const groups = R => R.order.map(x => (Array.isArray(x) ? x : [x]));
  const ord = n => ['1.º', '2.º', '3.º', '4.º', '5.º'][n] || (n + 1) + '.º';
  function drawPod() {
    const R = rounds[r]; pod.innerHTML = '';
    groups(R).forEach((grp, k) => {
      const got = placed.filter(x => x.g === k).map(x => charInfo(x.id).e).join('');
      pod.append(el('div', { class: 'crstep s' + Math.min(k, 3) + (got ? ' on' : '') }, el('span', { class: 'crwho' }, got || '❔'), el('b', {}, ord(k))));
    });
    kitDbg({ cr: { r, n: rounds.length, next: g < groups(R).length ? groups(R)[g].filter(id => !placed.some(x => x.id === id)) : [], placed: placed.map(x => x.id) } });
  }
  function round() {
    const R = rounds[r]; busy = false; misses = 0; g = 0; placed = []; lanes = {};
    title.textContent = (R.pic || '🏃') + ' ' + (R.title || ''); countExposure(R.title || '');
    track.innerHTML = '';
    R.runners.forEach(id => {
      const ci = charInfo(id);
      const b = el('button', { class: 'crrun', 'data-run': id }, el('span', { class: 'crface' }, ci.e), el('span', { class: 'crname' }, ci.n));
      b.addEventListener('click', () => tap(id, b));
      const lane = el('div', { class: 'crlane' }, b, el('span', { class: 'crflag' }, '🏁'));
      lanes[id] = b; track.append(lane);
    });
    foot.textContent = '🏁 ' + (r + 1) + ' / ' + rounds.length;
    drawPod();
    top.set(R.say, R.en, who(R));
  }
  function tap(id, b) {
    if (busy || finished || placed.some(x => x.id === id)) return;
    const R = rounds[r], G = groups(R);
    if (G[g].includes(id)) {
      SFX.coin(); placed.push({ id, g }); b.classList.add('on');
      if (G[g].every(x => placed.some(y => y.id === x))) g++;
      drawPod();
      if (g >= G.length) race();
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
    top.set(T(def.wrong) + ' ' + R.say, T(def.wrongEn) + ' ' + R.en, who(R), { rate: misses > 1 ? 0.8 : undefined });
  }
  function race() {
    busy = true; SFX.good();
    const R = rounds[r], n = groups(R).length;
    for (const x of placed) { const b = lanes[x.id]; b.style.transitionDuration = (1.4 + x.g * 0.7) + 's'; }
    requestAnimationFrame(() => { for (const x of placed) lanes[x.id].classList.add('go'); });
    setTimeout(() => {
      r++;
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(() => { if (r < rounds.length) round(); else end(); }, 500) });
    }, (1.4 + (n - 1) * 0.7) * 1000 + 200);
  }
  function end() {
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 700) }); else fin();
  }
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}
