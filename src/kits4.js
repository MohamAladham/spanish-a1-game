// ===== kits4.js: World 4 kits (and shared with later worlds). All Spanish comes from the world files. =====
// Every kit calls done() exactly once. Mistakes never cost anything: the character just says it again.
// ¿Quién lo dice? and Los horarios use the Escena kit (extras.js) with groups of people (`ps`) and door signs (`sign`).
'use strict';

// ---------- Secuencia (picture cards): hear what happens, tap the pictures in that order ----------
// def: { who, face, bg, intro, introEn, hint, cards: [{ id, pic, cap, es, en }] (in story order), again, againEn, end, endEn }
// The story plays once (▶️ replays it); the cards in the tray show only the picture, the caption (a time) appears once placed.
// A right card says its sentence again; a wrong one shakes and the sentence of the next slot is said (slower the second time).
// Reused for W6 La tortilla.
function Secuencia(def, done) {
  Stage.set(def.bg || 'flat', [], '');
  const p = UI.panel('secuencia');
  const top = mgBar(def.face || '🎬');
  const row = el('div', { class: 'seqrow' }), tray = el('div', { class: 'seqtray' }), foot = el('div', { class: 'small kitfoot' });
  const replay = el('button', { class: 'tb', title: 'Play again', onclick: () => playAll() }, '▶️ Otra vez');
  p.append(top.bar, el('div', { class: 'seqwrap' },
    el('div', { class: 'small ordhint' }, def.hint || '👂 Escucha y toca las fotos en orden. (Listen and tap the pictures in order.)'),
    row, tray, el('div', { class: 'row' }, replay, foot)));
  const C = def.cards, N = C.length;
  let k = 0, misses = 0, gen = 0, finished = false;
  let order = shuffle(C.map((c, i) => i));
  if (order.every((v, i) => v === i)) order = order.slice(1).concat(order[0]);   // never already in order
  function draw() {
    row.innerHTML = '';
    for (let i = 0; i < N; i++) {
      const c = i < k ? C[i] : null;
      row.append(el('div', { class: 'seqslot' + (c ? ' ok' : '') }, el('span', { class: 'seqn' }, String(i + 1)),
        c ? el('span', { class: 'seqpic' }, c.pic) : null, c && c.cap ? el('span', { class: 'seqcap' }, c.cap) : null));
    }
    tray.innerHTML = '';
    order.forEach(i => {
      if (i < k) return;
      const b = el('button', { class: 'seqcard', 'data-i': String(i) }, el('span', { class: 'seqpic' }, C[i].pic));
      b.addEventListener('click', () => tap(i, b));
      tray.append(b);
    });
    foot.textContent = '🎬 ' + k + ' / ' + N;
    kitDbg({ seq: { k, n: N, next: k < N ? C[k].id : null } });
  }
  // the whole story, line by line; any tap stops it (gen)
  function playAll(then) {
    const g = ++gen; let i = 0;
    const step = () => {
      if (g !== gen || finished) return;
      if (i >= N) { if (then) then(); return; }
      const c = C[i++];
      top.set(c.es, c.en, def.who, { onend: () => setTimeout(step, 350) });
    };
    step();
  }
  function tap(i, b) {
    if (finished) return;
    gen++;
    if (i === k) {
      SFX.good(); misses = 0; k++; draw();
      const c = C[i];
      top.set(c.es, c.en, def.who, { onend: () => setTimeout(() => { if (k >= N && !finished) end(); }, 300) });
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake', 'no'); setTimeout(() => b.classList.remove('shake', 'no'), 450);
    top.set(def.again + ' ' + C[k].es, def.againEn + ' ' + C[k].en, def.who, { rate: misses > 1 ? 0.8 : undefined });
  }
  function end() {
    if (finished) return;
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 600) }); else fin();
  }
  draw();
  // the story starts after the intro, unless the player already tapped a card (a cut intro still fires onend)
  const g0 = gen, start = () => { if (gen === g0 && !finished) playAll(); };
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(start, 300) }); else setTimeout(start, 300);
}

// ---------- Horario (the week): hear when someone does a chore, tap those days on the calendar ----------
// def: { who, face, bg, intro, introEn, days: [[es, short], ×7], never: [es, en], rounds: [{ pic, say, en, days: [0..6] (none = nunca), yes, yesEn }],
//        wrong, wrongEn, end, endEn }
// Tap the days (or 🚫 nunca), then ✓. The calendar fills up with the pictures, so the week stays on screen.
function Horario(def, done) {
  Stage.set(def.bg || 'flat', [], '');
  const p = UI.panel('horario');
  const top = mgBar(def.face || '🗓️');
  const card = el('div', { class: 'tcard hcard' }), grid = el('div', { class: 'hgrid' }), foot = el('div', { class: 'small kitfoot' });
  const okb = el('button', { class: 'big ordok', onclick: () => check() }, '✓ ¡Ya!');
  p.append(top.bar, el('div', { class: 'hwrap' }, card, grid, el('div', { class: 'row' }, okb, foot)));
  const placed = Array.from({ length: 8 }, () => []);   // 0–6 = days, 7 = nunca
  let r = 0, sel = new Set(), busy = true, finished = false, misses = 0;
  const R = () => def.rounds[r];
  const want = rd => (rd.days && rd.days.length ? rd.days : [7]);
  for (const [es] of def.days) countExposure(es);
  countExposure(def.never[0]);
  function draw() {
    grid.innerHTML = '';
    for (let d = 0; d < 8; d++) {
      const name = d < 7 ? def.days[d] : ['🚫', def.never[0]];
      const cell = el('button', { class: 'hday' + (d === 7 ? ' never' : '') + (sel.has(d) ? ' on' : ''), 'data-d': String(d) },
        el('b', { class: 'hname' }, d < 7 ? name[1] : '🚫'), el('span', { class: 'hfull' }, d < 7 ? name[0] : name[1]),
        el('span', { class: 'hpics' }, placed[d].join('')));
      cell.addEventListener('click', () => toggle(d));
      grid.append(cell);
    }
    kitDbg({ hor: { r, want: want(R() || {}), sel: [...sel] } });
  }
  function toggle(d) {
    if (busy || finished) return;
    if (d === 7) sel = sel.has(7) ? new Set() : new Set([7]);
    else { sel.delete(7); sel.has(d) ? sel.delete(d) : sel.add(d); }
    SFX.coin(); draw();
  }
  function round() {
    busy = false; misses = 0; sel = new Set();
    card.innerHTML = '';
    card.append(el('span', { class: 'tpic' }, R().pic));
    foot.textContent = '🗓️ ' + (r + 1) + ' / ' + def.rounds.length;
    draw();
    top.set(R().say, R().en, R().who || def.who);
  }
  function check() {
    if (busy || finished) return;
    const w = want(R());
    const ok = w.length === sel.size && w.every(d => sel.has(d));
    if (ok) {
      busy = true; SFX.good();
      for (const d of w) placed[d].push(R().pic);
      sel = new Set(); draw();
      top.set(R().yes, R().yesEn, R().who || def.who, { onend: () => setTimeout(() => {
        r++;
        if (r < def.rounds.length) round();
        else top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(() => { if (!finished) { finished = true; UI.clear(); done(); } }, 700) });
      }, 500) });
      return;
    }
    misses++; SFX.soft(); grid.classList.add('shake'); setTimeout(() => grid.classList.remove('shake'), 400);
    sel = new Set(); draw();
    top.set(def.wrong + ' ' + R().say, def.wrongEn + ' ' + R().en, R().who || def.who, { rate: misses > 1 ? 0.8 : undefined });
  }
  draw();
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}
