// ===== kits6.js: World 6 kits (shared with later worlds). All Spanish comes from the world files. =====
// Every kit calls done() exactly once. Mistakes never cost anything: the character just says it again.
// La lista, ¿Uno o muchos?, Los mercados de Madrid and the boss use the Escena kit; La receta uses Secuencia (kits4.js).
'use strict';

// ---------- Puesto (a market stall): hear what someone wants, tap it; hear the price, pay it with coins ----------
// def: { who (the seller), face, bg, board, items: [{ id, pic, label, price (chalkboard text) }],
//        rounds: [{ who, say, en, target, yes, yesEn } | { who, say, en, pay: cents, yes, yesEn }],
//        wrong, wrongEn, over ('¡Uy! Es demasiado.'), overEn, end, endEn, charge (true = take the euros from SAVE.coins) }
// A pay round: tap coins (2 €, 1 €, 50 c, 20 c, 10 c) into the tray until it is exactly the price. Too much → the seller
// says so and gives the coins back (no penalty). The real coins are taken once at the end, rounded (payCoins: whole euros).
const PUESTO_COINS = [[200, '2 €'], [100, '1 €'], [50, '50 c'], [20, '20 c'], [10, '10 c']];
const centsLabel = c => (c / 100).toFixed(2).replace('.', ',') + ' €';
function Puesto(def, done) {
  Stage.set(def.bg || 'mercado', [], def.board || '');
  const p = UI.panel('puesto');
  const top = mgBar(def.face || '🧺');
  const stall = el('div', { class: 'pstall' }), payBox = el('div', { class: 'ppay' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'pwrap' }, def.board ? el('div', { class: 'pboard' }, def.board) : null, stall, payBox, foot));
  const rounds = def.rounds;
  let r = 0, busy = true, finished = false, misses = 0, tray = [], spent = 0;
  const who = R => R.who || def.who;
  def.items.forEach(it => {
    const b = el('button', { class: 'pitem', 'data-id': it.id }, el('span', { class: 'ppic' }, it.pic), el('span', { class: 'plab' }, it.label), it.price ? el('span', { class: 'pprice' }, it.price) : null);
    countExposure(it.label); if (it.price) countExposure(it.price);
    b.addEventListener('click', () => tapItem(it, b));
    stall.append(b);
  });
  function round() {
    const R = rounds[r]; busy = false; misses = 0; tray = [];
    stall.querySelectorAll('.pitem').forEach(b => b.classList.remove('ok', 'no'));
    p.classList.toggle('paying', R.pay != null);
    drawPay();
    foot.textContent = '🧺 ' + (r + 1) + ' / ' + rounds.length;
    kitDbg({ pu: { r, n: rounds.length, target: R.target || null, pay: R.pay == null ? null : R.pay } });
    top.set(R.say, R.en, who(R));
  }
  const sum = () => tray.reduce((a, b) => a + b, 0);
  function drawPay() {
    payBox.innerHTML = '';
    const R = rounds[r]; if (!R || R.pay == null) return;
    const coins = el('div', { class: 'pcoins' }, PUESTO_COINS.map(([v, lab]) => {
      const b = el('button', { class: 'pcoin c' + v, 'data-v': String(v) }, lab);
      b.addEventListener('click', () => addCoin(v));
      return b;
    }));
    const inTray = el('div', { class: 'ptray' }, tray.length ? tray.map(v => el('span', { class: 'pcoin small c' + v }, PUESTO_COINS.find(c => c[0] === v)[1])) : el('span', { class: 'small' }, '👆 💶'));
    const back = el('button', { class: 'tb', title: 'Give the coins back', onclick: () => { if (busy) return; tray = []; drawPay(); } }, '↩️');
    payBox.append(coins, el('div', { class: 'prow' }, inTray, el('b', { class: 'psum' }, centsLabel(sum())), back));
  }
  function addCoin(v) {
    if (busy || finished) return;
    const R = rounds[r]; if (R.pay == null) return;
    tray.push(v); SFX.coin(); drawPay();
    const s = sum();
    if (s === R.pay) {
      busy = true; SFX.good(); spent += R.pay; r++;
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(next, 600) });
    } else if (s > R.pay) {
      busy = true; misses++; SFX.soft();
      top.set(T(def.over) + ' ' + R.say, T(def.overEn) + ' ' + R.en, who(R), { rate: misses > 1 ? 0.8 : undefined, onend: () => { busy = false; tray = []; drawPay(); } });
    }
  }
  function tapItem(it, b) {
    if (busy || finished) return;
    const R = rounds[r]; if (R.pay != null) return;
    if (it.id === R.target) {
      busy = true; SFX.good(); b.classList.add('ok'); r++;
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(next, 600) });
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake', 'no'); setTimeout(() => b.classList.remove('shake'), 400);
    top.set(T(def.wrong) + ' ' + R.say, T(def.wrongEn) + ' ' + R.en, who(R), { rate: misses > 1 ? 0.8 : undefined });
  }
  function next() { if (finished) return; if (r < rounds.length) round(); else end(); }
  function end() {
    if (def.charge && spent) payCoins(spent / 100);
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 600) }); else fin();
  }
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}

// ---------- Telescopio: from the roof terrace, find who is doing what in a busy street ----------
// def: { who (Manolo), face, bg, intro, introEn, wrong ('No, mira bien: {x}.'), wrongEn, end, endEn,
//        people: [{ id, p (personSVG attributes) | pic (an animal), act (emoji prop), x, y (% of the wide street), doing, doingEn }],
//        decor: [{ pic, x, y, size }], rounds: [{ who, say, en, target, yes, yesEn }] }
// The street is 2.4× wider than the view: drag it (or ◀ ▶, arrow keys) to look around. Everything outside the round lens is
// darker. A wrong tap: Manolo says what that person IS doing («No, mira bien: ese señor está leyendo el periódico.»), then the round again.
function Telescopio(def, done) {
  Stage.set(def.bg || 'terraza', [], '');
  const p = UI.panel('telescopio');
  const top = mgBar(def.face || '🔭');
  const street = el('div', { class: 'tstreet' }), view = el('div', { class: 'tview' }, street), lens = el('div', { class: 'tlens' });
  view.append(lens);
  const foot = el('div', { class: 'small kitfoot' });
  const left = el('button', { class: 'tb', title: 'Left', onclick: () => pan(-0.25) }, '◀'), right = el('button', { class: 'tb', title: 'Right', onclick: () => pan(0.25) }, '▶');
  p.append(top.bar, el('div', { class: 'twrap' }, view, el('div', { class: 'row' }, left, foot, right)));
  const WIDE = 2.4;
  let off = 0, r = 0, busy = true, finished = false, misses = 0, lx = 50, ly = 50;
  const rounds = def.rounds;
  const who = R => R.who || def.who;
  for (const d of def.decor || []) street.append(el('div', { class: 'tdecor', style: `left:${d.x}%;top:${d.y}%;font-size:${d.size || 2}em` }, d.pic));
  for (const q of def.people) {
    const b = el('button', { class: 'tperson', 'data-id': q.id, style: `left:${q.x}%;top:${q.y}%` },
      q.p ? el('span', { class: 'eperson', html: personSVG(q.p) }) : el('span', { class: 'tpic' }, q.pic || '🐈'), q.act ? el('span', { class: 'tact' }, q.act) : null);
    b.addEventListener('click', e => { if (moved) return; e.stopPropagation(); tap(q, b); });
    street.append(b);
  }
  function place() {
    street.style.width = (WIDE * 100) + '%';
    street.style.transform = `translateX(${-off * (WIDE - 1) / WIDE * 100}%)`;
    lens.style.background = `radial-gradient(circle at ${lx}% ${ly}%, transparent 0 4.2em, rgba(10,14,30,.55) 4.4em)`;
  }
  function pan(d) { off = Math.max(0, Math.min(1, off + d)); place(); }
  // drag to look around; a short tap is a tap on a person
  let dragX = null, moved = false;
  view.addEventListener('pointerdown', e => { dragX = e.clientX; moved = false; aim(e); });
  view.addEventListener('pointermove', e => {
    aim(e);
    if (dragX == null) return;
    const dx = e.clientX - dragX;
    if (Math.abs(dx) > 8) { moved = true; off = Math.max(0, Math.min(1, off - dx / view.clientWidth / (WIDE - 1))); dragX = e.clientX; place(); }
  });
  const stop = () => { dragX = null; setTimeout(() => { moved = false; }, 0); };
  view.addEventListener('pointerup', stop); view.addEventListener('pointerleave', stop);
  function aim(e) { const b = view.getBoundingClientRect(); lx = (e.clientX - b.left) / b.width * 100; ly = (e.clientY - b.top) / b.height * 100; place(); }
  const key = e => { if (finished) return; if (e.key === 'ArrowLeft') pan(-0.15); if (e.key === 'ArrowRight') pan(0.15); };
  window.addEventListener('keydown', key);
  function round() {
    const R = rounds[r]; busy = false; misses = 0;
    foot.textContent = '🔭 ' + (r + 1) + ' / ' + rounds.length;
    kitDbg({ tel: { r, n: rounds.length, target: R.target } });
    top.set(R.say, R.en, who(R));
  }
  function tap(q, b) {
    if (busy || finished) return;
    const R = rounds[r];
    if (q.id === R.target) {
      busy = true; SFX.good(); b.classList.add('ok'); r++;
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(() => { b.classList.remove('ok'); if (r < rounds.length) round(); else end(); }, 600) });
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake', 'no'); setTimeout(() => b.classList.remove('shake', 'no'), 450);
    busy = true;
    top.set(T(def.wrong).replace('{x}', q.doing), T(def.wrongEn).replace('{x}', q.doingEn || q.doing), def.who,
      { onend: () => { busy = false; if (!finished && rounds[r] === R) top.set(R.say, R.en, who(R), { rate: misses > 1 ? 0.8 : undefined }); } });
  }
  function end() {
    if (finished) return;
    const fin = () => { if (finished) return; finished = true; window.removeEventListener('keydown', key); UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 600) }); else fin();
  }
  place();
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}

// ---------- Cocina: do each step of the recipe (tap the tool, then the food) ----------
// def: { who (the cook), face, bg, intro, introEn, wrong, wrongEn, end, endEn, start (pan picture),
//        things: [{ id, pic, label }], steps: [{ say, en, need: [id, id?] (in order), pan (picture after the step), flip?, yes, yesEn }] }
// The pan in the middle changes after every step; a `flip` step turns it over (dale la vuelta).
function Cocina(def, done) {
  Stage.set(def.bg || 'cocina', [], '');
  const p = UI.panel('cocina');
  const top = mgBar(def.face || '🍳');
  const shelf = el('div', { class: 'kshelf' }), pan = el('div', { class: 'kpan' }, def.start || '🍳'), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'kwrap' }, pan, shelf, foot));
  let s = 0, got = 0, busy = true, finished = false, misses = 0;
  const btns = {};
  def.things.forEach(t => {
    countExposure(t.label);
    const b = el('button', { class: 'kthing', 'data-id': t.id }, el('span', { class: 'kpic' }, t.pic), el('span', { class: 'klab' }, t.label));
    b.addEventListener('click', () => tap(t, b));
    btns[t.id] = b; shelf.append(b);
  });
  function step() {
    const S = def.steps[s]; busy = false; misses = 0; got = 0;
    Object.values(btns).forEach(b => b.classList.remove('on'));
    foot.textContent = '🍳 ' + (s + 1) + ' / ' + def.steps.length;
    kitDbg({ co: { s, n: def.steps.length, need: S.need.slice(), got } });
    top.set(S.say, S.en, def.who);
  }
  function tap(t, b) {
    if (busy || finished) return;
    const S = def.steps[s];
    if (t.id === S.need[got]) {
      SFX.good(); b.classList.add('on'); got++;
      kitDbg({ co: { s, n: def.steps.length, need: S.need.slice(), got } });
      if (got < S.need.length) return;
      busy = true; s++;
      if (S.flip) { pan.classList.remove('flip'); void pan.offsetWidth; pan.classList.add('flip'); }
      setTimeout(() => { pan.textContent = S.pan || pan.textContent; }, S.flip ? 350 : 0);
      top.set(S.yes || def.yes, S.yesEn || def.yesEn, def.who, { onend: () => setTimeout(() => { if (s < def.steps.length) step(); else end(); }, 500) });
      return;
    }
    if (S.need.slice(0, got).includes(t.id)) return;   // tapped the tool again: nothing happens
    misses++; SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
    top.set(T(def.wrong) + ' ' + S.say, T(def.wrongEn) + ' ' + S.en, def.who, { rate: misses > 1 ? 0.8 : undefined });
  }
  function end() {
    if (finished) return;
    const fin = () => { if (finished) return; finished = true; UI.clear(); done(); };
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 700) }); else fin();
  }
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(step, 300) }); else setTimeout(step, 300);
}
