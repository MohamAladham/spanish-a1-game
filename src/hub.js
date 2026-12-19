// ===== hub.js: 🎒 Mis cosas (🔎 Pistas · 🗺️ Madrid postcards · 📔 Mi diario · 🎧 Escucha), 📮 Favores list, map hooks =====
'use strict';

// what's new for the 🎒 button: unseen clues, unseen postcards, finished worlds without a diary entry
function cosasNew() {
  const cards = allPostcards().filter(c => SAVE.done[c.ep] && !SAVE.cards[c.id]).length;
  const diary = WORLDS.filter(w => w.extras && w.extras.diary && worldDone(w.n) && !SAVE.diary[w.n]).length;
  return Clue.fresh() + cards + diary;
}
function worldDone(n) { const W = WORLDS.find(w => w.n === n); return !!(W && SAVE.done[W.episodes[W.episodes.length - 1].id]); }
const allPostcards = () => WORLDS.flatMap(w => ((w.extras && w.extras.postcards) || []).map(c => Object.assign({ world: w.n }, c)));
// Repaso: the background of a favour (ctx.where = its title)
function extraPlaceBg(where) {
  for (const w of WORLDS) for (const f of (w.extras && w.extras.favores) || []) if (f.title[0] === where) return f.bg;
  return null;
}

function cosasButton() {
  const n = cosasNew();
  return el('button', { class: 'wbtn cosasb', onclick: () => Screens.cosas() }, '🎒 Mis cosas' + (n ? ' (' + n + ')' : ''), el('small', { class: 'sub' }, 'My things'));
}

// map: ✨ on a finished last episode whose new ending (the boss) hasn't been played; 📮 Favores node
function mapExtras(W, nodes) {
  const X = W.extras; if (!X) return;
  const last = W.episodes[W.episodes.length - 1];
  if (X.boss && SAVE.done[last.id] && !SAVE.boss[W.n]) {
    const n = nodes.querySelector(`.node[style*="left:${last.x}%"]`);
    if (n) { n.classList.add('hasnew'); n.append(el('span', { class: 'newb', title: 'New ending: replay it' }, '✨')); }
  }
  // after the Gymkhana: Season 2 is coming (a locked node where the next world would be)
  if (W.review && worldDone(W.n) && !WORLDS.find(w => w.n === W.n + 1))
    nodes.append(el('button', { class: 'node lock season2', style: 'left:88%;top:86%', onclick: () => UI.toast('🔒 Temporada 2 · A2: ¡muy pronto!<br><small>Season 2 (A2): coming soon.</small>') },
      el('span', { class: 'ic' }, '🔒'), el('span', { class: 'lbl' }, 'Temporada 2 · A2'), el('span', { class: 'en on small' }, 'Season 2 · coming soon')));
  const fs = Favores.list(W.n);
  if (fs.length) {
    const open = fs.filter(f => Favores.open(f)).length, done = fs.filter(f => Favores.done(f)).length;
    nodes.append(el('button', { class: 'node favores' + (open ? '' : ' lock'), style: 'left:16%;top:86%', onclick: () => Screens.favores(W.n) },
      el('span', { class: 'ic' }, open ? '📮' : '🔒'), el('span', { class: 'lbl' }, 'Favores'), el('span', { class: 'en on small' }, 'Favours · ' + done + '/' + fs.length),
      Favores.pending(W.n) ? el('span', { class: 'newb' }, String(Favores.pending(W.n))) : null));
  }
}

// ---------- 📮 the favours of one world ----------
Screens.favores = function (n) {
  Game.setScene(MapBG);
  const p = UI.panel('favlist');
  const W = WORLDS.find(w => w.n === n);
  p.append(el('div', { class: 'maphead' },
    el('div', {}, el('h2', {}, '📮 Favores · ' + W.es), el('div', { class: 'en on' }, 'Small favours for the neighbours. Optional: they pay euros the first time.')),
    el('button', { class: 'xbtn', title: 'Close', onclick: () => Screens.map(n) }, '✕')));
  const list = el('div', { class: 'flist' });
  for (const f of Favores.list(n)) {
    const open = Favores.open(f), done = Favores.done(f), ci = charInfo(f.who);
    const ep = W.episodes.find(e => e.id === f.after);
    const b = el('button', { class: 'fcard' + (done ? ' done' : open ? ' open' : ' lock'), 'data-id': f.id, onclick: () => open ? Favores.start(n, f.id) : UI.toast('🔒 ' + (ep ? 'Primero: «' + ep.es + '».' : '') + '<br><small>First play that episode.</small>') },
      el('span', { class: 'ic' }, open ? f.icon : '🔒'), el('span', { class: 'face' }, ci.e),
      el('span', { class: 'ft' }, el('b', {}, f.title[0]), el('small', { class: 'sub' }, f.title[1] + ' · ' + ci.n)),
      el('span', { class: 'fpay' }, done ? '✓ ' + f.pay + ' €' : '💶 +' + f.pay + ' €'));
    list.append(b);
  }
  p.append(list, el('p', { class: 'hint' }, 'Mistakes cost nothing. Replay a favour any time to practise (it pays only once).'));
};

// ---------- 🎒 Mis cosas ----------
Screens.cosas = function (tab = 'pistas') {
  Game.setScene(MapBG);
  const p = UI.panel('cosas');
  const tabs = [['pistas', '🔎 Pistas', 'Clues'], ['madrid', '🗺️ Madrid', 'Postcards'], ['diario', '📔 Mi diario', 'My diary'], ['escucha', '🎧 Escucha', 'Audio only']];
  if (typeof W9_PRUEBAS !== 'undefined' && worldOpen(9)) tabs.push(['gymkhana', '🏆 Gymkhana', 'The final exam']);
  p.append(el('div', { class: 'maphead' },
    el('div', {}, el('h2', {}, '🎒 Mis cosas'), el('div', { class: 'en on' }, 'My things: clues, postcards, my diary and listening practice.')),
    el('button', { class: 'xbtn', title: 'Close', onclick: () => Screens.map() }, '✕')),
    el('div', { class: 'tabs' }, tabs.map(([k, es, en]) => el('button', { class: k === tab ? 'on' : '', 'data-tab': k, onclick: () => Screens.cosas(k) }, es, el('small', { class: 'sub' }, en)))));
  const body = el('div', { class: 'cbody' });
  p.append(body);
  ({ pistas: cosasPistas, madrid: cosasMadrid, diario: cosasDiario, escucha: cosasEscucha, gymkhana: cosasGymkhana })[tab](body);
};

const hv = () => charInfo('h').v;
function sayBtn(es, v) { return el('button', { class: 'tb', title: 'Listen', onclick: e => { e.stopPropagation(); Voice.say(es, { v: v || hv() }); } }, '🔊'); }

function cosasPistas(body) {
  const q = el('div', { class: 'cq' }, el('span', { class: 'bigq' }, '❓'),
    el('div', {}, UI.richText('¿Por qué se escapa Zeta? ¿Y quién es el gato negro?', null), el('div', { class: 'en on' }, 'Why does Zeta keep running away? And who is the black cat?')));
  body.append(q);
  for (const W of WORLDS) {
    const cs = (W.extras && W.extras.clues) || [];
    if (!cs.length) continue;
    const sec = el('div', { class: 'csec' }, el('h3', {}, W.es + ' · ' + cs.filter(c => SAVE.clues[c.id]).length + '/' + cs.length));
    for (const c of cs) {
      const got = SAVE.clues[c.id], ep = W.episodes.find(e => e.id === c.ep);
      if (!got) { sec.append(el('div', { class: 'clue lock' }, el('span', { class: 'cpic' }, '❔'), el('span', { class: 'small' }, '🔒 ' + (ep ? ep.es : '') + ' · (play this episode)'))); continue; }
      const es = c.notes.map(x => x[0]).join(' '), en = c.notes.map(x => x[1]).join(' ');
      sec.append(el('div', { class: 'clue' + (got === 1 ? ' fresh' : ''), 'data-id': c.id },
        el('span', { class: 'cpic' }, c.pic),
        el('div', { class: 'ctext' }, UI.richText(es, wordCtx(es, en, 'h', { where: ep ? ep.es : '' })), el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, en),
          el('div', { class: 'small' }, '📍 ' + (ep ? ep.es : ''))),
        el('div', { class: 'cbtns' }, sayBtn(es), el('button', { class: 'tb en-b', onclick: e => e.currentTarget.closest('.clue').querySelector('.en').classList.toggle('on') }, 'EN')),
        got === 1 ? el('span', { class: 'newb' }, '¡Nueva!') : null));
      SAVE.clues[c.id] = 2;
    }
    body.append(sec);
  }
  // the answer (World 9's extras.answer) once the last clue is given; before that, where it will come
  const W9 = WORLDS.find(w => w.extras && w.extras.answer), A = W9 && W9.extras.answer, last = W9 && W9.extras.clues[W9.extras.clues.length - 1];
  if (A && last && SAVE.clues[last.id]) {
    body.append(el('div', { class: 'csec solved' }, el('h3', {}, '✅ Caso cerrado'),
      el('div', { class: 'ctext' }, UI.richText(A.es, wordCtx(A.es, A.en, 'h', { where: 'Pistas' })), el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, A.en)),
      el('div', { class: 'row clist' }, A.list.map(([es, ok]) => el('span', { class: 'tb' }, es + ' ' + ok))),
      el('div', { class: 'cbtns' }, sayBtn(A.es), el('button', { class: 'tb en-b', onclick: e => e.currentTarget.closest('.csec').querySelector('.en').classList.toggle('on') }, 'EN'))));
  } else body.append(el('div', { class: 'csec soon' }, el('div', { class: 'small' }, '🔒 La respuesta, en La Gran Gymkhana de Lavapiés: el sábado, 21 de marzo. (The answer comes in the Gymkhana.)')));
  persist();
}

// ---------- 🗺️ Madrid: overview map + one postcard per place ----------
const MADRID_SVG = `<svg viewBox="0 0 100 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="60" fill="#f6ecd2"/>
<path d="M18 0 Q24 14 20 26 Q15 40 24 52 Q28 58 26 60" fill="none" stroke="#7fb8dc" stroke-width="2.4"/>
<rect x="62" y="26" width="16" height="14" rx="2" fill="#9fd08a"/><text x="70" y="38" font-size="2.6" text-anchor="middle" fill="#2f5d2a">Retiro</text>
<path d="M30 22 L60 20" stroke="#e0b070" stroke-width="1.6"/><text x="44" y="19" font-size="2.2" text-anchor="middle" fill="#8a5a20">Gran Vía</text>
<path d="M48 27 L80 18 L96 8" fill="none" stroke="#e0b070" stroke-width="1.2" stroke-dasharray="1.5 1"/><text x="88" y="16" font-size="2.2" fill="#8a5a20">Alcalá</text>
<text x="50" y="58" font-size="2.6" text-anchor="middle" fill="#a08060">MADRID</text></svg>`;
const VALENCIA_SVG = `<svg viewBox="0 0 100 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
<rect width="100" height="60" fill="#f6ecd2"/><rect x="84" width="16" height="60" fill="#8cc4e6"/><text x="92" y="32" font-size="5" text-anchor="middle" fill="#2c6a94">mar</text>
<path d="M0 22 Q20 18 34 28 Q48 38 62 34 Q74 30 84 38" fill="none" stroke="#9fd08a" stroke-width="6"/><text x="4" y="12" font-size="5" fill="#2f5d2a">Jardín del Turia</text>
<rect x="40" y="42" width="20" height="10" rx="3" fill="#f0c9a0"/><text x="50" y="58" font-size="5" text-anchor="middle" fill="#a08060">VALÈNCIA</text></svg>`;
function postcardCanvas(c, w = 320, h = 180) {
  const cv = el('canvas', { width: String(w), height: String(h), class: 'pccv' });
  const ctx = cv.getContext('2d'), keep = { bg: Stage.bg, cast: Stage.cast, board: Stage.board, speaker: Stage.speaker, cat: Stage.cat };
  try {
    Stage.bg = c.bg; Stage.cast = c.cast || []; Stage.board = c.board || ''; Stage.speaker = null; Stage.cat = !!c.cat;
    ctx.save(); ctx.scale(w / VW, h / VH); Stage.draw(ctx); ctx.restore();
  } catch (e) { /* a background that needs the game loop: plain card */ }
  Object.assign(Stage, keep);
  return cv;
}
function cosasMadrid(body) {
  const map = el('div', { class: 'mmap', html: MADRID_SVG });
  const card = el('div', { class: 'pcard2 empty' }, el('div', { class: 'small' }, '📮 Toca un lugar. (Tap a place on the map.)'));
  const show = c => {
    SAVE.cards[c.id] = 1; persist();
    map.querySelectorAll('.pin').forEach(x => x.classList.toggle('sel', x.dataset.id === c.id));
    const pin = map.querySelector(`.pin[data-id="${c.id}"]`); if (pin) pin.classList.remove('fresh');
    card.className = 'pcard2'; card.innerHTML = '';
    card.append(postcardCanvas(c), el('div', { class: 'pctext' },
      el('div', { class: 'pcplace' }, '📍 ' + c.place), UI.richText(T(c.es), wordCtx(T(c.es), T(c.en), 'h', { where: c.place })), el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, T(c.en)),
      el('div', { class: 'row' }, sayBtn(T(c.es)), el('button', { class: 'tb en-b', onclick: () => card.querySelector('.en').classList.toggle('on') }, 'EN'))));
    window.DBG = Object.assign(window.DBG || {}, { postcard: c.id });
    Voice.say(T(c.es), { v: hv() });
  };
  const inset = el('div', { class: 'vinset', html: VALENCIA_SVG });
  inset.append(el('button', { class: 'tb vclose', onclick: () => inset.classList.remove('on') }, '✕'));
  for (const c of allPostcards()) {
    const got = !!SAVE.done[c.ep];
    const b = el('button', { class: 'pin' + (got ? '' : ' lock') + (got && !SAVE.cards[c.id] ? ' fresh' : ''), 'data-id': c.id, style: `left:${c.pin[0]}%;top:${c.pin[1]}%`, title: got ? c.place : '?' }, got ? c.icon : '?');
    b.addEventListener('click', () => got ? show(c) : UI.toast('🔒 ?<br><small>Not visited yet</small>'));
    (c.map === 'valencia' ? inset : map).append(b);
  }
  if (inset.querySelector('.pin')) {
    const vNew = () => inset.querySelector('.pin.fresh') ? ' ✨' : '';
    const go = el('button', { class: 'vgo', title: 'València' }, '→ Valencia' + vNew());
    go.addEventListener('click', () => { inset.classList.toggle('on'); go.textContent = '→ Valencia' + vNew(); });
    map.append(go, inset);
  }
  const worlds = el('div', { class: 'row mworlds' }, WORLDS.map(w => el('button', { class: 'tb' + (worldOpen(w.n) ? '' : ' off'), onclick: () => worldOpen(w.n) ? Screens.map(w.n) : null }, '🗺️ ' + w.n + ' · ' + w.es)));
  const got = allPostcards().filter(c => SAVE.done[c.ep]).length;
  body.append(el('div', { class: 'small' }, '📮 ' + got + ' / ' + allPostcards().length + ' postales'), el('div', { class: 'mwrap' }, map, card), worlds);
}

// ---------- 📔 Mi diario ----------
function diaryCard(back) {
  const F = Diario.full(), [lo, hi] = Diario.TARGET;
  const box = el('div', { class: 'dcard' });
  box.append(el('div', { class: 'dhead' }, '📔 Mi diario', el('small', { class: 'sub' }, 'Your own text about your life in Spain (Evaluación final, task 15: 60–70 words)')));
  if (!F.words) {
    box.append(el('div', { class: 'small' }, 'Todavía no hay diario. Termina un mundo y escribe tu diario. (Finish a world to write your first entry.)'));
    return box;
  }
  const en = el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, F.en);
  const copyBox = el('div', { class: 'copywrap' });
  box.append(el('div', { class: 'dtext' }, UI.richText(F.es, wordCtx(F.es, F.en, 'h', { where: 'Mi diario' }))), en,
    el('div', { class: 'row' },
      el('span', { class: 'dcount' + (F.words >= lo && F.words <= hi ? ' okc' : '') }, F.words + ' / ' + lo + '–' + hi + ' palabras'),
      sayBtn(F.es), el('button', { class: 'tb en-b', onclick: () => en.classList.toggle('on') }, 'EN'),
      el('button', { class: 'tb dcopy', onclick: () => copyText(diaryMarkdown(), copyBox) }, '📋 Copiar')), copyBox);
  return box;
}
function diaryMarkdown() {
  const F = Diario.full();
  return F.words ? ['## Mi diario (' + F.words + ' palabras)', '', F.es, '', '_' + F.en + '_', ''].join('\n') : '';
}
function copyText(text, box) {
  const ok = () => UI.toast('📋 ¡Copiado!<br><small>Copied.</small>', 1800);
  window.DBG = Object.assign(window.DBG || {}, { copied: text });
  const fallback = () => { box.innerHTML = ''; const ta = el('textarea', { class: 'copybox', readonly: '' }); ta.value = text; box.append(ta); ta.focus(); ta.select(); try { if (document.execCommand('copy')) ok(); } catch (e) {} };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback); else fallback(); } catch (e) { fallback(); }
}
function cosasDiario(body) {
  body.append(diaryCard());
  for (const W of WORLDS) {
    const X = W.extras && W.extras.diary; if (!X) continue;
    const e = Diario.entry(W.n), can = worldDone(W.n);
    const row = el('div', { class: 'dworld' + (e ? ' has' : '') }, el('b', {}, W.n + ' · ' + X.title[0]), el('small', { class: 'sub' }, X.title[1]),
      e ? el('div', {}, UI.richText(e.es, wordCtx(e.es, e.en, 'h', { where: 'Mi diario' }))) : el('div', { class: 'small' }, can ? 'Sin escribir. (Not written yet.)' : '🔒 Termina el mundo ' + W.n + '. (Finish world ' + W.n + '.)'),
      can ? el('button', { class: 'tb dedit', 'data-w': String(W.n), onclick: () => Diario.build(W.n, () => Screens.cosas('diario')) }, e ? '✏️ Cambiar' : '✏️ Escribir') : null);
    body.append(row);
  }
}

// ---------- 🏆 Gymkhana (World 9): the passport and «Repite la Gymkhana» (the Evaluación final again, as an exam) ----------
function cosasGymkhana(body) {
  const done = worldDone(9), n = Object.keys(SAVE.gym.stamps).length;
  const grid = el('div', { class: 'gygrid' });
  W9_PRUEBAS.forEach(([es, en], i) => { const got = !!SAVE.gym.stamps[i + 1];
    grid.append(el('div', { class: 'gybox' + (got ? ' got' : '') }, el('span', { class: 'gyn' }, String(i + 1)), el('span', { class: 'gyname' }, es), el('small', { class: 'gyen' }, en), got ? el('span', { class: 'gystamp' }, '🐈') : null)); });
  body.append(el('div', { class: 'small' }, '🛂 ' + n + ' / 15 sellos'), grid);
  const runs = SAVE.gym.runs.slice(-3).reverse();
  if (runs.length) body.append(el('div', { class: 'csec' }, el('h3', {}, 'Tus últimas Gymkhanas'),
    runs.map(r => el('div', { class: 'small' }, dayStr(r.day) + ' · ✓ ' + r.ok.length + ' / ' + (r.ok.length + r.redo.length) + (r.redo.length ? ' · ↻ ' + r.redo.join(', ') : '')))));
  body.append(el('div', { class: 'gypass' },
    el('button', { class: 'big gyexam' + (done ? '' : ' off'), onclick: () => done ? Gymkhana.examen() : UI.toast('🔒 Termina La Gran Gymkhana.<br><small>Finish the Gymkhana first.</small>') },
      '▶ Repite la Gymkhana', el('small', { class: 'sub' }, 'The 15 tasks in a row, English off, like the real exam. Mistakes cost nothing.'))));
}

// ---------- 🎧 Escucha: finished scenes with the text hidden ----------
function cosasEscucha(body) {
  body.append(el('p', { class: 'hint' }, '🎧 Solo audio: listen to a scene you finished. The text is hidden: tap it to read it. Nothing in your game changes.'));
  for (const W of WORLDS) {
    const all = Listen.scenes(W.n);
    if (!all.length) continue;
    const sec = el('div', { class: 'csec' }, el('h3', {}, W.es));
    const row = el('div', { class: 'lrow2' });
    for (const s of all) {
      const ok = !!SAVE.done[s.ep];
      row.append(el('button', { class: 'tb lscene' + (ok ? '' : ' off'), 'data-ep': s.ep, onclick: () => ok ? Listen.play(W.n, s.ep) : UI.toast('🔒 ' + s.es) }, (ok ? s.icon : '🔒') + ' ' + s.es));
    }
    sec.append(row); body.append(sec);
  }
  body.append(el('p', { class: 'hint' }, 'From World 5 on, the voices speak a little faster. 🐢 and ⚙️ Voz lenta still slow them down everywhere.'));
}
