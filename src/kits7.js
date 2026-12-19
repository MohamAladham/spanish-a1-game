// ===== kits7.js: World 7 kits (shared with later worlds). All Spanish comes from the world files. =====
// Every kit calls done() exactly once. Mistakes never cost anything: the character just says it again.
// Las normas, Cata de sabores, La vuelta al mundo, ¿Verdad o mentira?, La entrevista, Las mesas and the boss use the Escena kit;
// La cuenta uses Form + Escena + Puesto (kits6.js).
'use strict';

// ---------- the bar plan (Bar Pablo seen from above): the front door at the bottom, «al fondo» = the top ----------
// Spots are % of the plan. The kitchen and the toilets are at the back (top); the bar counter runs down the left;
// tables 1–6 in the middle (3 and 6 by the window, on the right); the terrace (7, 8) outside the door.
const BAR_SPOTS = {
  cocina: { x: 11, y: 12, pic: '🍳', label: 'la cocina' },
  barra: { x: 11, y: 52, pic: '☕🍺', label: 'la barra' },
  servicios: { x: 91, y: 11, pic: '🚻', label: 'los servicios' },
  m1: { x: 34, y: 30, pic: '🍽️', label: 'mesa 1' }, m2: { x: 55, y: 30, pic: '🍽️', label: 'mesa 2' }, m3: { x: 77, y: 30, pic: '🍽️', label: 'mesa 3' },
  m4: { x: 34, y: 60, pic: '🍽️', label: 'mesa 4' }, m5: { x: 55, y: 60, pic: '🍽️', label: 'mesa 5' }, m6: { x: 77, y: 60, pic: '🍽️', label: 'mesa 6' },
  t7: { x: 40, y: 90, pic: '⛱️', label: 'mesa 7' }, t8: { x: 70, y: 90, pic: '⛱️', label: 'mesa 8' },
};
function barPlanDecor() {   // the walls, the window and the door, drawn as decor in the plan
  return [{ pic: '🪟', x: 97, y: 45, size: 1.4 }, { pic: '🚪', x: 55, y: 78, size: 1.3 }, { pic: '🪴', x: 24, y: 78, size: 1.3 }];
}

// ---------- Camarero (El camarero): traer = towards the speaker, llevar = away from the speaker ----------
// def: { who (Pablo, at the bar), face, bg, board, intro, introEn, wrong, wrongEn, end, endEn, tips (true = the tips jar pays coins),
//        seats: { spot: charId }, rounds: [{ who, say, en, item: { pic, label }, from (spot), to (spot), yes, yesEn }] }
// Tap the thing (or drag it), then tap where it goes. The speaker's place glows. A wrong place: the speaker says it again
// (slower the second time) and, after two misses, the right place pulses. Every served round drops a coin in the tips jar.
function Camarero(def, done) {
  Stage.set(def.bg || 'barra', [], def.board == null ? '' : def.board);
  const p = UI.panel('camarero');
  const top = mgBar(def.face || '🍽️');
  const plan = el('div', { class: 'cplan' }), jar = el('div', { class: 'cjar' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'cawrap' }, plan, el('div', { class: 'row' }, jar, foot)));
  const rounds = def.rounds;
  let r = 0, busy = true, finished = false, misses = 0, picked = false, tips = 0, token = null;
  const who = R => R.who || def.who;
  const spots = {};
  for (const d of barPlanDecor()) plan.append(el('div', { class: 'edecor', style: `left:${d.x}%;top:${d.y}%;font-size:${d.size}em` }, d.pic));
  for (const [id, s] of Object.entries(BAR_SPOTS)) {
    const sitter = def.seats && def.seats[id];
    const b = el('button', { class: 'cspot c-' + id, 'data-spot': id, style: `left:${s.x}%;top:${s.y}%` },
      el('span', { class: 'cpic' }, s.pic), sitter ? el('span', { class: 'cwho' }, charInfo(sitter).e) : null, el('span', { class: 'clab' }, s.label));
    countExposure(s.label);
    b.addEventListener('click', () => drop(id, b));
    spots[id] = b; plan.append(b);
  }
  function drawJar() { jar.textContent = '🫙 ' + tips + ' €'; }
  function round() {
    const R = rounds[r]; busy = false; misses = 0; picked = false;
    Object.values(spots).forEach(b => b.classList.remove('talk', 'hint', 'ok', 'no'));
    const at = Object.keys(def.seats || {}).find(k => def.seats[k] === who(R)) || R.at;
    if (at && spots[at]) spots[at].classList.add('talk');
    if (token) token.remove();
    const s = BAR_SPOTS[R.from];
    token = el('button', { class: 'ctoken', style: `left:${s.x + 6}%;top:${s.y - 8}%` }, el('span', { class: 'cpic' }, R.item.pic), el('span', { class: 'clab' }, R.item.label));
    countExposure(R.item.label);
    token.addEventListener('click', e => { e.stopPropagation(); if (token._dragged) { token._dragged = false; return; } if (busy || finished) return; picked = !picked; token.classList.toggle('on', picked); SFX.coin(); });
    // drag: press on the thing, let go over a place
    token.addEventListener('pointerdown', e => { if (busy || finished) return; token.setPointerCapture(e.pointerId); token._drag = { x: e.clientX, y: e.clientY, moved: false }; });
    token.addEventListener('pointermove', e => {
      const d = token._drag; if (!d) return;
      if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 10) d.moved = true;
      if (d.moved) { const b = plan.getBoundingClientRect(); token.style.left = ((e.clientX - b.left) / b.width * 100) + '%'; token.style.top = ((e.clientY - b.top) / b.height * 100) + '%'; }
    });
    token.addEventListener('pointerup', e => {
      const d = token._drag; token._drag = null; if (!d || !d.moved) return;
      e.preventDefault(); e.stopPropagation(); token._dragged = true; setTimeout(() => { token._dragged = false; }, 300);
      token.style.pointerEvents = 'none';
      const under = document.elementFromPoint(e.clientX, e.clientY);
      token.style.pointerEvents = '';
      const b = under && under.closest('.cspot');
      if (b) { picked = true; drop(b.getAttribute('data-spot'), b); } else back();
    });
    plan.append(token);
    foot.textContent = '🍽️ ' + (r + 1) + ' / ' + rounds.length;
    kitDbg({ ca: { r, n: rounds.length, from: R.from, to: R.to } });
    top.set(R.say, R.en, who(R));
  }
  function back() { const s = BAR_SPOTS[rounds[r].from]; token.style.left = (s.x + 6) + '%'; token.style.top = (s.y - 8) + '%'; }
  function drop(id, b) {
    if (busy || finished || !picked) return;
    const R = rounds[r];
    if (id === R.from) return;   // put it back where it was: nothing happens
    if (id === R.to) {
      busy = true; SFX.good(); b.classList.add('ok'); tips++; drawJar(); r++;
      const s = BAR_SPOTS[id]; token.style.left = (s.x + 6) + '%'; token.style.top = (s.y - 8) + '%'; token.classList.remove('on');
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(next, 500) });
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake', 'no'); setTimeout(() => b.classList.remove('shake', 'no'), 450);
    picked = false; token.classList.remove('on'); back();
    if (misses > 1 && spots[R.to]) spots[R.to].classList.add('hint');
    top.set(T(def.wrong) + ' ' + R.say, T(def.wrongEn) + ' ' + R.en, who(R), { rate: misses > 1 ? 0.8 : undefined });
  }
  function next() { if (finished) return; if (r < rounds.length) round(); else end(); }
  function end() {
    if (def.tips && tips) { SAVE.coins += tips; persist(); UI.toast('🫙 +' + tips + ' €<br><small>Tips</small>', 1800); }
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 600) }); else fin();
  }
  drawJar();
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}

// ---------- Comanda (La comanda): each diner orders from the menú del día board → tap their dishes; the notepad writes them ----------
// def: { who (the waiter's boss), face, bg, board (the board title), cols: [{ title, items: [{ id, pic, label }] }],
//        intro, introEn, wrong, wrongEn, end, endEn, table ('Mesa 6'),
//        rounds: [{ who, say, en, want: [id…] (any order), yes, yesEn }] }
// A dish the diner didn't order: they say it again (slower the second time). Order doesn't matter inside a round.
function Comanda(def, done) {
  Stage.set(def.bg || 'barra', [], '');
  const p = UI.panel('comanda');
  const top = mgBar(def.face || '📝');
  const board = el('div', { class: 'mboard' }), pad = el('div', { class: 'mpad' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'mwrap2' }, board, el('div', { class: 'mside' }, pad, foot)));
  const rounds = def.rounds, btns = {}, labelOf = {};
  let r = 0, busy = true, finished = false, misses = 0, got = [];
  const who = R => R.who || def.who;
  board.append(el('div', { class: 'mtitle' }, def.board || 'MENÚ DEL DÍA'));
  if (def.board) countExposure(def.board);
  for (const c of def.cols) {
    countExposure(c.title);
    const col = el('div', { class: 'mcol' }, el('b', {}, c.title));
    for (const it of c.items) {
      labelOf[it.id] = it.label; countExposure(it.label);
      const b = el('button', { class: 'mdish', 'data-id': it.id }, el('span', { class: 'mpic' }, it.pic), el('span', { class: 'mlab' }, it.label));
      b.addEventListener('click', () => tap(it, b));
      btns[it.id] = b; col.append(b);
    }
    board.append(col);
  }
  const lines = [];
  function drawPad() {
    pad.innerHTML = '';
    pad.append(el('div', { class: 'mphead' }, '📝 ' + (def.table || 'Mesa')));
    lines.forEach(l => pad.append(el('div', { class: 'mpline' }, el('b', {}, l.n + ': '), l.d.join(', '))));
  }
  function round() {
    const R = rounds[r]; busy = false; misses = 0; got = [];
    Object.values(btns).forEach(b => b.classList.remove('on'));
    lines.push({ n: charInfo(who(R)).n, d: [] }); drawPad();
    foot.textContent = '📝 ' + (r + 1) + ' / ' + rounds.length;
    kitDbg({ cm: { r, n: rounds.length, want: R.want.slice(), got: [] } });
    top.set(R.say, R.en, who(R));
  }
  function tap(it, b) {
    if (busy || finished) return;
    const R = rounds[r];
    if (got.includes(it.id)) return;
    if (R.want.includes(it.id)) {
      SFX.good(); b.classList.add('on'); got.push(it.id);
      lines[lines.length - 1].d.push(labelOf[it.id]); drawPad();
      kitDbg({ cm: { r, n: rounds.length, want: R.want.slice(), got: got.slice() } });
      if (got.length < R.want.length) return;
      busy = true; r++;
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(() => { if (r < rounds.length) round(); else end(); }, 500) });
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
    top.set(T(def.wrong) + ' ' + R.say, T(def.wrongEn) + ' ' + R.en, who(R), { rate: misses > 1 ? 0.8 : undefined });
  }
  function end() {
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 700) }); else fin();
  }
  drawPad();
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}

// ---------- Plato (¿Qué lleva?): hear what a dish has in it → put every ingredient on the plate; then «sin…» → take one off ----------
// def: { who (the cook / waiter who answers), face, bg, intro, introEn, end, endEn,
//        wrong ('No, {d} no lleva {x}.'), wrongEn, things: [{ id, pic, label, x? }],
//        rounds: [{ who (the customer), ask, askEn, say (the answer), en, dish ('la ensalada'), dishEn, pic (dish), need: [id…],
//                   sin?: id, sinSay, sinEn, yes, yesEn }] }
// A wrong ingredient: «No, la ensalada no lleva jamón.» and the answer again. `speech()` records one wrong line per dish × thing.
function Plato(def, done) {
  Stage.set(def.bg || 'barra', [], '');
  const p = UI.panel('plato');
  const top = mgBar(def.face || '🥗');
  const plate = el('div', { class: 'lplate' }), name = el('div', { class: 'lname' }), shelf = el('div', { class: 'kshelf' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'kwrap' }, name, plate, shelf, foot));
  const rounds = def.rounds, btns = {};
  let r = 0, busy = true, finished = false, misses = 0, on = [], phase = 'add';
  const who = R => R.who || def.who;
  def.things.forEach(t => {
    countExposure(t.label);
    const b = el('button', { class: 'kthing', 'data-id': t.id }, el('span', { class: 'kpic' }, t.pic), el('span', { class: 'klab' }, t.label));
    b.addEventListener('click', () => add(t, b));
    btns[t.id] = b; shelf.append(b);
  });
  function drawPlate() {
    plate.innerHTML = '';
    plate.append(el('span', { class: 'ldish' }, rounds[r] ? rounds[r].pic : '🍽️'));
    for (const id of on) {
      const t = def.things.find(x => x.id === id);
      const b = el('button', { class: 'lon', 'data-id': id, title: t.label }, t.pic);
      b.addEventListener('click', () => remove(id, b));
      plate.append(b);
    }
  }
  function round() {
    const R = rounds[r]; busy = true; misses = 0; on = []; phase = 'add';
    Object.values(btns).forEach(b => b.classList.remove('on'));
    name.textContent = ''; name.append(UI.richText(R.dish, wordCtx(R.dish, R.dishEn || '', 'n')));
    countExposure(R.dish);
    drawPlate();
    foot.textContent = '🥗 ' + (r + 1) + ' / ' + rounds.length;
    kitDbg({ pl: { r, n: rounds.length, need: R.need.slice(), sin: R.sin || null, phase } });
    const answer = () => { busy = false; top.set(R.say, R.en, def.who); };
    if (R.ask) top.set(R.ask, R.askEn, who(R), { onend: () => setTimeout(answer, 300) }); else answer();
  }
  function add(t, b) {
    if (busy || finished || phase !== 'add') return;
    const R = rounds[r];
    if (on.includes(t.id)) return;
    if (R.need.includes(t.id)) {
      SFX.good(); b.classList.add('on'); on.push(t.id); drawPlate();
      if (R.need.every(id => on.includes(id))) {
        busy = true;
        if (R.sin) {
          phase = 'sin';
          kitDbg({ pl: { r, n: rounds.length, need: R.need.slice(), sin: R.sin, phase } });
          top.set(R.sinSay, R.sinEn, who(R), { onend: () => { busy = false; } });
        } else ok();
      }
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
    top.set(T(def.wrong).replace('{d}', R.dish).replace('{x}', t.label) + ' ' + R.say,
      T(def.wrongEn).replace('{d}', R.dishEn || R.dish).replace('{x}', t.label) + ' ' + R.en, def.who, { rate: misses > 1 ? 0.8 : undefined });
  }
  function remove(id, b) {
    if (busy || finished || phase !== 'sin') return;
    const R = rounds[r];
    if (id === R.sin) { on = on.filter(x => x !== id); btns[id].classList.remove('on'); SFX.good(); drawPlate(); busy = true; ok(); return; }
    misses++; SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
    top.set(R.sinSay, R.sinEn, who(R), { rate: misses > 1 ? 0.8 : undefined });
  }
  function ok() {
    const R = rounds[r]; r++;
    top.set(R.yes || def.yes, R.yesEn || def.yesEn, R.sin ? who(R) : def.who, { onend: () => setTimeout(() => { if (r < rounds.length) round(); else end(); }, 500) });
  }
  function end() {
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 700) }); else fin();
  }
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}
