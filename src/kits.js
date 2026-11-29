// ===== kits.js: shared mini-game kits (World 2+). All Spanish comes from the world files. =====
// Every kit calls done() exactly once. Mistakes never cost anything: the character just says it again.
'use strict';

// top bar: face + tappable Spanish + English + 🔊 🐢 EN. set() shows, counts and says a line.
function mgBar(face) {
  const txt = el('div', { class: 'mgtxt' });
  const fc = el('span', { class: 'face' }, face);
  const bar = el('div', { class: 'mgtop' }, fc, txt);
  let cur = null;
  const say = (rate, onend) => cur && Voice.say(cur.es, { v: cur.v, rate: rate == null ? worldRate() : rate, onend });   // 🐢 passes its own rate
  bar.append(el('button', { class: 'tb', title: 'Repeat', onclick: () => say() }, '🔊'), el('button', { class: 'tb', title: 'Slowly', onclick: () => say(0.7) }, '🐢'),
    el('button', { class: 'tb en-b', title: 'English', onclick: () => { const e = txt.querySelector('.en'); if (e) e.classList.toggle('on'); } }, 'EN'));
  return {
    bar, say,
    set(es, en, who, opts = {}) {
      es = T(es); en = T(en || '');   // templates ({name}, {o|a}) in kit lines
      const ci = charInfo(who || 'n');
      fc.textContent = opts.face || (who && who !== 'n' ? ci.e : face);
      cur = { es, v: opts.v || ci.v };
      countExposure(es); persist();
      txt.innerHTML = '';
      txt.append(UI.richText(es, wordCtx(es, en, who || 'n'), opts.hl), el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, en || ''));
      if (!opts.silent) say(opts.rate, opts.onend);
    },
  };
}
const kitDbg = o => { window.DBG = Object.assign(window.DBG || {}, o); };

// ---------- Anuncios: listen to what someone needs, pick the flat ad that fits ----------
// rounds: [{ who, say, en, yes, yesEn, ads: [{ pic, title: [es, en], lines: [[es, en]], price: [es, en], say, ok, no, noEn }] }]
function Anuncios(rounds, done, opts = {}) {
  Stage.set(opts.bg || 'bar', [], '');
  const p = UI.panel('anuncios');
  const top = mgBar('📱');
  const grid = el('div', { class: 'ads' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, grid, foot);
  let r = 0, busy = false, finished = false;
  function round() {
    const R = rounds[r]; busy = false;
    grid.innerHTML = ''; foot.textContent = '📱 ' + (r + 1) + ' / ' + rounds.length;
    R.ads.forEach((a, i) => {
      const rt = ([es, en]) => { countExposure(es); return UI.richText(es, wordCtx(es, en, 'n')); };
      const card = el('div', { class: 'ad', 'data-i': String(i) },
        el('div', { class: 'adhead' }, el('span', { class: 'adpic' }, a.pic), el('b', {}, rt(a.title))),
        el('ul', {}, a.lines.map(l => el('li', {}, rt(l)))),
        el('div', { class: 'adprice' }, rt(a.price)),
        el('div', { class: 'adbtns' },
          el('button', { class: 'tb', title: 'Listen', onclick: e => { e.stopPropagation(); countExposure(a.say); Voice.say(a.say); } }, '🔊'),
          el('button', { class: 'adpick', onclick: e => { e.stopPropagation(); choose(i, card); } }, '✓ ¡Este!')));
      grid.append(card);
    });
    kitDbg({ adsOk: R.ads.findIndex(a => a.ok) });
    top.set(R.say, R.en, R.who);
  }
  function choose(i, card) {
    if (busy || finished) return;
    const R = rounds[r], a = R.ads[i];
    if (a.ok) {
      busy = true; SFX.good(); card.classList.add('ok');
      top.set(R.yes, R.yesEn, R.who, { onend: () => setTimeout(() => {
        r++;
        if (r < rounds.length) round();
        else if (!finished) { finished = true; UI.clear(); done(); }
      }, 700) });
    } else {
      SFX.soft(); card.classList.add('shake', 'no'); setTimeout(() => card.classList.remove('shake'), 400);
      top.set(a.no, a.noEn, R.who, { onend: () => setTimeout(() => { if (rounds[r] === R && !busy) top.set(R.say, R.en, R.who); }, 300) });
    }
  }
  round();
}

// ---------- Amuebla el piso (Escucha y haz): hear where something is, put it there ----------
// rooms: [{ name, view: 'plan' | 'wall', who, intro, introEn, end, endEn,
//           fixed: [{ id, pic, shape, name, x, y, size }],
//           steps: [{ item: { id, pic, shape, name, size }, say, en, spots: [[x, y], ...], ok }] }]
// x, y = % of the room. Tap (or drag) the right object, then tap (or drop on) the right place.
function Amuebla(rooms, done) {
  Stage.set('flat', [], '');
  const p = UI.panel('amuebla');
  const top = mgBar('🧑‍🎨');
  const room = el('div', { class: 'room' }), tray = el('div', { class: 'tray' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'amwrap' }, room, el('div', { class: 'trayw' }, tray, foot)));
  let ri = 0, si = 0, sel = null, busy = false, finished = false;
  const R = () => rooms[ri], S = () => R().steps[si];
  function thing(o) {
    const d = el('div', { class: 'thing' + (o.shape ? ' sh-' + o.shape : '') }, o.shape ? '' : o.pic);
    d.style.fontSize = (o.size || 1) + 'em';
    return d;
  }
  // label: true = always (fixed anchors), 'fresh' = shown for a few seconds after placing, false = none (no pile-up of names)
  function put(o, x, y, z, label = true) {
    const d = el('div', { class: 'put', style: `left:${x}%;top:${y}%;z-index:${z || 2}` }, thing(o), label ? el('span', { class: 'plab' + (label === 'fresh' ? ' fresh' : '') }, o.name) : null);
    room.append(d); return d;
  }
  function drawRoom() {
    room.innerHTML = ''; room.className = 'room ' + R().view;
    R().fixed.forEach(f => put(f, f.x, f.y, f.z || 1).classList.add('fixed'));
    R().steps.slice(0, si).forEach(s => put(s.item, s.spots[s.ok][0], s.spots[s.ok][1], s.z || 3, false));
  }
  function drawTray() {
    tray.innerHTML = '';
    const left = shuffle(R().steps.slice(si).map(s => s.item));
    left.forEach(o => {
      const b = el('button', { class: 'it' + (sel === o.id ? ' sel' : ''), 'data-id': o.id }, thing(Object.assign({}, o, { size: 1 })));
      b.addEventListener('pointerdown', e => dragStart(e, o, b));
      tray.append(b);
    });
    foot.textContent = R().name + ' · ' + Math.min(si + 1, R().steps.length) + ' / ' + R().steps.length;
  }
  function drawSpots() {
    room.querySelectorAll('.spot').forEach(s => s.remove());
    S().spots.forEach(([x, y], k) => {
      const b = el('button', { class: 'spot' + (sel ? ' live' : ''), 'data-k': String(k), style: `left:${x}%;top:${y}%` }, '');
      b.addEventListener('click', () => chooseSpot(k));
      room.append(b);
    });
    kitDbg({ am: { item: S().item.id, ok: S().ok } });
  }
  function ask() { top.set(S().say, S().en, R().who); }
  function step() { sel = null; drawTray(); drawSpots(); ask(); }
  function chooseItem(o) {
    if (busy || finished) return false;
    if (o.id !== S().item.id) {
      SFX.soft(); sel = null; drawTray(); drawSpots();
      const art = (R().phr && R().phr.thatIs) || 'No, eso es';
      top.set(art + ' ' + o.name + '. ' + S().say, 'No, that\'s ' + (o.en || o.name) + '. ' + S().en, R().who);
      return false;
    }
    sel = o.id; SFX.coin(); drawTray(); drawSpots(); return true;
  }
  function chooseSpot(k) {
    if (busy || finished) return;
    if (!sel) { SFX.soft(); tray.classList.add('shake'); setTimeout(() => tray.classList.remove('shake'), 400); return; }
    if (k !== S().ok) {
      SFX.soft();
      const sp = room.querySelector(`.spot[data-k="${k}"]`); if (sp) { sp.classList.add('shake'); setTimeout(() => sp.classList.remove('shake'), 400); }
      top.set((R().phr && R().phr.notThere || 'No, ahí no.') + ' ' + S().say, 'No, not there. ' + S().en, R().who);
      return;
    }
    SFX.good(); busy = true;
    const s = S(); put(s.item, s.spots[s.ok][0], s.spots[s.ok][1], s.z || 3, 'fresh').classList.add('pop');
    room.querySelectorAll('.spot').forEach(x => x.remove());
    si++; sel = null;
    const next = () => { busy = false; if (si < R().steps.length) step(); else endRoom(); };
    setTimeout(next, 650);
  }
  function endRoom() {
    busy = true; drawTray();
    top.set(R().end, R().endEn, R().who, { onend: () => setTimeout(() => {
      ri++; si = 0; busy = false;
      if (ri < rooms.length) startRoom();
      else if (!finished) { finished = true; UI.clear(); done(); }
    }, 600) });
  }
  function startRoom() {
    drawRoom(); sel = null; drawTray(); room.querySelectorAll('.spot').forEach(x => x.remove());
    busy = true;
    top.set(R().intro, R().introEn, R().who, { onend: () => setTimeout(() => { busy = false; step(); }, 300) });
  }
  // drag: press an object in the tray, move, drop it on a place (a plain tap just picks it up)
  function dragStart(e, o, b) {
    if (busy || finished) return;
    e.preventDefault();
    const x0 = e.clientX, y0 = e.clientY; let ghost = null;
    const move = ev => {
      if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 10) {
        if (!chooseItem(o)) { cleanup(); return; }
        ghost = el('div', { class: 'ghost' }, thing(Object.assign({}, o, { size: 1 }))); document.body.append(ghost);
      }
      if (ghost) { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; }
    };
    const up = ev => {
      cleanup();
      if (!ghost) { chooseItem(o); return; }
      ghost.remove();
      const t = document.elementFromPoint(ev.clientX, ev.clientY), sp = t && t.closest('.spot');
      if (sp) chooseSpot(+sp.dataset.k);
    };
    const cleanup = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  }
  startRoom();
}

// ---------- Por el barrio: follow the directions to a place, choose how to get there ----------
// def: { home: [x, y], places: [{ id, pic, name, art, x, y }], rounds: [{ who, say, en, target, yes, yesEn,
//        trans: { say, en, opts: [{ pic, es, en, ok, r, rEn }] } }] }
function PorElBarrio(def, done) {
  Stage.set('day', [], '');
  const p = UI.panel('barriomap');
  const top = mgBar('🗺️');
  const map = el('div', { class: 'bmap' }), side = el('div', { class: 'bside' }), foot = el('div', { class: 'small kitfoot' });
  const hero = el('div', { class: 'bhero' }, charInfo('h').e);
  p.append(top.bar, el('div', { class: 'bwrap2' }, map, el('div', { class: 'bsidew' }, side, foot)));
  map.append(el('div', { class: 'street h1' }), el('div', { class: 'street h2' }), el('div', { class: 'street v1' }), el('div', { class: 'street v2' }), el('div', { class: 'street v3' }));
  const names = def.places.map(pl => pl.name).join(' · '); countExposure(names); persist();
  def.places.forEach(pl => {
    const b = el('button', { class: 'bplace', 'data-id': pl.id, style: `left:${pl.x}%;top:${pl.y}%` }, el('span', { class: 'ic' }, pl.pic), el('span', { class: 'nm' }, pl.name));   // plain text: a tappable word would swallow the tap on the button
    b.addEventListener('click', () => tapPlace(pl, b));
    map.append(b);
  });
  map.append(hero);
  const moveHero = (x, y) => { hero.style.left = x + '%'; hero.style.top = y + '%'; };
  moveHero(...def.home);
  let r = 0, phase = 'place', busy = false, finished = false;
  const Rr = () => def.rounds[r];
  function round() {
    const R = Rr(); busy = false; side.innerHTML = '';
    foot.textContent = '🧭 ' + (r + 1) + ' / ' + def.rounds.length;
    if (R.trans) { phase = 'trans'; askTrans(); } else { phase = 'place'; top.set(R.say, R.en, R.who); }
    kitDbg({ bm: { phase, target: R.target, okTrans: R.trans ? R.trans.opts.findIndex(o => o.ok) : -1 } });
  }
  function askTrans() {
    const T_ = Rr().trans;
    side.innerHTML = '';
    T_.opts.forEach((o, i) => {
      const b = el('button', { class: 'tbtn', 'data-i': String(i) }, el('span', { class: 'ic' }, o.pic), el('span', {}, o.es));
      countExposure(o.es);
      b.addEventListener('click', () => chooseTrans(i, b));
      side.append(b);
    });
    top.set(T_.say, T_.en, Rr().who);
  }
  function chooseTrans(i, b) {
    if (busy || finished || phase !== 'trans') return;
    const R = Rr(), o = R.trans.opts[i];
    busy = true;
    if (o.ok) {
      SFX.good(); b.classList.add('ok');
      top.set(o.r, o.rEn, R.who, { onend: () => setTimeout(() => {
        busy = false; phase = 'place'; side.innerHTML = '';
        side.append(el('div', { class: 'bpick' }, o.pic));
        kitDbg({ bm: { phase, target: R.target, okTrans: -1 } });
        top.set(R.say, R.en, R.who);
      }, 400) });
    } else {
      SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
      top.set(o.r, o.rEn, R.who, { onend: () => setTimeout(() => { busy = false; if (phase === 'trans' && Rr() === R) top.set(R.trans.say, R.trans.en, R.who); }, 300) });
    }
  }
  function tapPlace(pl, b) {
    if (busy || finished) return;
    const R = Rr();
    if (phase !== 'place') { SFX.soft(); return; }
    if (pl.id !== R.target) {
      SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
      const art = def.thatIs || 'No, eso es';
      top.set(art + ' ' + pl.art + '. ' + R.say, 'No, that\'s ' + (pl.en || pl.art) + '. ' + R.en, R.who);
      return;
    }
    busy = true; SFX.good(); b.classList.add('ok'); moveHero(pl.x, pl.y + 9);
    top.set(R.yes, R.yesEn, R.who, { onend: () => setTimeout(() => {
      b.classList.remove('ok'); r++;
      if (r < def.rounds.length) round();
      else if (!finished) { finished = true; UI.clear(); done(); }
    }, 700) });
  }
  setTimeout(round, 400);
}
