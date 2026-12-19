// ===== words.js: 📝 Mis palabras (the words you tapped) + 🔁 Repaso del día (spaced repetition, in real sentences) =====
'use strict';

// episode name (ctx.where) -> Stage background. Add every new world's episode names here (WORKFLOW.md checklist).
const PLACE_BG = { 'El aeropuerto': 'airport', 'La calle': 'day', 'El Ayuntamiento': 'office', 'La torre del reloj': 'tower', 'La clase de español': 'class', 'La noche': 'night',
  'El anuncio': 'bar', 'El barrio': 'day', 'El piso': 'flat', 'Amuebla el piso': 'flat', 'Por el barrio': 'day', 'La terraza': 'terraza',
  'La foto': 'flat', 'El Retiro': 'park', '¿Quién es?': 'park', 'La tienda de ropa': 'shop', 'La fiesta': 'fiesta', 'Los tejados': 'terraza',
  'La lista de la compra': 'flat', 'Al mercado': 'day', 'En el mercado': 'mercado', 'El telescopio': 'azotea', 'La tortilla': 'cocina', 'La merienda': 'azotea', 'La noche del sábado': 'night',
  'El vídeo': 'flat', 'Por la mañana': 'day', 'La encuesta': 'plaza', 'Las tareas': 'flat', 'La clase': 'class', 'A las diez': 'night',
  '¡Achís!': 'flat', 'Al centro de salud': 'day', 'La sala de espera': 'consulta', 'La consulta': 'consulta', 'La farmacia': 'farmacia', '¡Ayuda!': 'night',
  'El primer día': 'barra', '¡No queda pan!': 'day', 'La hora del aperitivo': 'barra', 'El menú del día': 'barra', '¿Verdad o mentira?': 'barra', 'La cena': 'barra', 'De vuelta a Lavapiés': 'night',
  '¿Qué tiempo hace?': 'lluvia', 'Tiempo libre': 'class', 'Nubes y claros': 'day', 'La maleta': 'fisio', 'Rumbo a Valencia': 'atocha', 'La mascletà': 'valencia', 'La cremà': 'valencia',
  'La noche de las Fallas': 'fallas',
  'La salida': 'patio', '¡A correr!': 'shop', '¡A correr por Lavapiés!': 'day', 'Fotos, cine y contenedores': 'plazalav', 'Las doce en punto': 'plazalav',
  'La tarde': 'azotea', 'La gran final': 'plazalav', 'Los tejados de Lavapiés': 'night', 'La Gran Gymkhana': 'plazalav' };
function placeBg(where) { return PLACE_BG[where] || (typeof extraPlaceBg === 'function' && extraPlaceBg(where)) || null; }

// the hero may have been tapped before typing a name: always show the hero's current name and voice
function ctxVoice(x) { return (x.wid === 'h' ? charInfo('h').v : x.v) || charInfo(x.wid || 'n').v || NARR; }
function ctxPlace(x) { return [x.wid === 'h' ? charInfo('h').n : x.who, x.where].filter(Boolean).join(' · '); }

// schedule of a tapped word (SAVE.words key)
const itemOf = wordKey => SAVE.review.items[reviewKey(wordKey)] || null;
const isLearned = wordKey => { const it = itemOf(wordKey); return !!it && it.b >= LEARNED_BOX; };
// "Próximo repaso: mañana" (Next review: tomorrow)
function nextLabel(due) {
  const d = due - today();
  if (d <= 0) return ['hoy', 'today'];
  if (d === 1) return ['mañana', 'tomorrow'];
  return ['dentro de ' + d + ' días', 'in ' + d + ' days'];
}
const albumSay = v => v.es.replace(/\s*\/\s*/g, ', ').replace(/[()]/g, '');   // how the album card says it (recorded)

// ---------- a real sentence from the game for every album word: vocab id -> [{ es, en, wid, who, v, where, bg }] ----------
// Only lines with an English translation and a recorded voice for that speaker; shortest first. Built once, at the first review.
let REVIEW_SENT = null, REVIEW_TOK = null;   // REVIEW_TOK: lowercase token -> the same sentence objects
function reviewSentences() {
  if (REVIEW_SENT) return REVIEW_SENT;
  const idx = REVIEW_SENT = {}, place = {};
  REVIEW_TOK = {};
  // which episode runs each script / level (and the NPC scripts of its levels)
  for (const W of WORLDS) for (const ep of W.episodes) {
    for (const [, kind, k] of String(ep.play).matchAll(/(SCRIPTS|LEVELS)\.(\w+)/g)) {
      if (kind === 'SCRIPTS') { place[k] = place[k] || ep.es; continue; }
      if (!LEVELS[k]) continue;
      place['L:' + k] = place['L:' + k] || ep.es;
      for (const n of LEVELS[k].npcs || []) if (n[2] && !place[n[2]]) place[n[2]] = ep.es;
    }
  }
  const add = (es, en, wid, where, bg) => {
    if (!es || !en) return;
    const s = T(es), e = T(en), ci = charInfo(wid), v = ci.v || NARR;
    if (tokens(s).length > 16 || Voice.plan(s, v).some(p => !p.clip)) return;   // short lines with a recorded voice only
    const x = { es: s, en: e, wid, who: wid === 'n' ? 'Narrador' : ci.n, v, where: where || '', bg: bg || '' };
    for (const id of matchEntries(s)) {
      const l = idx[id] || (idx[id] = []);
      if (!l.some(y => y.es === s)) l.push(x);
    }
    for (const tk of new Set(tokens(s))) {   // words that aren't album entries (muy, de...): by token
      const l = REVIEW_TOK[tk] || (REVIEW_TOK[tk] = []);
      if (!l.some(y => y.es === s)) l.push(x);
    }
  };
  const walk = (ls, where, bg) => {
    for (const L of ls || []) {
      if (L.stage) bg = L.stage[0];
      if (L.es) add(L.es, L.en, L.w || 'n', where, bg);
      for (const o of L.ch || []) { if (o.say !== false) add(o.es, o.en, o.who || 'h', where, bg); if (o.r) walk(o.r, where, bg); }
    }
  };
  for (const [k, ls] of Object.entries(SCRIPTS)) if (!/^w\d+amb/.test(k)) walk(ls, place[k], null);   // ambient slots change at runtime
  for (const [k, L] of Object.entries(LEVELS)) walk(L.intro, place['L:' + k], null);
  for (const m of [idx, REVIEW_TOK]) for (const k in m) m[k].sort((a, b) => a.es.length - b.es.length);
  return idx;
}

// one review card: the word, its meaning, and the sentence it comes back in
function reviewCard(key) {
  const info = reviewInfo(key, SAVE.review.items[key]);
  if (!info) return null;
  const vid = info.vid, tp = tapsByItem()[key];
  let x = null, hl = null;
  const mine = tp ? tp.words.flatMap(k => ((SAVE.words[k] || {}).ctx || []).map(c => [c, k])) : [];
  if (mine.length) { const [c, k] = pick(mine); x = c; hl = k; }                          // a sentence you tapped it in
  else {                                                                                    // else one from the story
    const all = reviewSentences(), tok = info.key;
    const s = (vid != null ? all[vid] || [] : (REVIEW_TOK[tok] || [])).slice(0, 3);
    if (s.length) { x = pick(s); hl = vid != null ? hlToken(x.es, vid) : tok; }
  }
  const V = vid != null ? VOCAB[vid] : null;
  const pic = V ? (V.num != null ? String(V.num) : V.pic && V.pic !== '💬' ? V.pic : '') : '';
  return { key, vid, w: info.w, en: info.en, pic, x, hl: hl || (tp ? tp.words[0] : info.key),
    text: x ? x.es : V ? albumSay(V) : info.w, bg: (x && (x.bg || placeBg(x.where))) || 'class' };
}

// three meanings to choose from (picture + English): the right one and two others you can tell apart
function reviewOptions(c) {
  const norm = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const used = new Set([norm(c.en)]), inLine = new Set(c.x ? matchEntries(c.x.es) : []);
  const maxU = Math.max(1, ...WORLDS.map(w => w.unit));
  let pool;
  if (c.vid != null) {
    const me = VOCAB[c.vid];
    const ok = v => v.id !== me.id && v.u >= 1 && v.u <= maxU && v.en && !inLine.has(v.id);
    const pic = v => (v.num != null ? String(v.num) : v.pic && v.pic !== '💬' ? v.pic : '');
    pool = shuffle(VOCAB.filter(v => ok(v) && v.topic === me.topic)).concat(shuffle(VOCAB.filter(v => ok(v) && v.topic !== me.topic && SAVE.exp[v.id])))
      .map(v => ({ en: v.en, pic: pic(v) }));
  } else {
    pool = shuffle(Object.entries(GLOSS).filter(([k, g]) => k !== c.key && !/^\(|letter|·/.test(g) && g.length < 28)).map(([, g]) => ({ en: g, pic: '' }));
  }
  const wrong = [];
  for (const o of pool) { if (wrong.length >= 2) break; if (used.has(norm(o.en))) continue; used.add(norm(o.en)); wrong.push(o); }
  return shuffle([{ en: c.en, pic: c.pic, ok: true }, ...wrong]);
}

// ---------- Markdown for "📋 Copiar para Claude" ----------
function reviewMarkdown() {
  const R = SAVE.review, t = today(), items = Object.entries(R.items);
  const taps = tapsByItem();
  const boxes = [0, 1, 2, 3, 4, 5].map(b => items.filter(([, it]) => it.b === b).length).join(' · ');
  const unseen = VOCAB.filter(v => v.u >= 1 && SAVE.exp[v.id] && !R.items['v' + v.id]).length;
  const week = Object.entries(R.days).filter(([d]) => d > dayStr(t - 7) && d <= dayStr(t));
  const sum = k => week.reduce((s, [, d]) => s + (d[k] || 0), 0);
  const hard = items.filter(([, it]) => it.miss).sort((a, b) => b[1].miss - a[1].miss).slice(0, 12)
    .map(([k, it]) => { const i = reviewInfo(k, it, taps); return i ? i.w + ' (' + i.en + ') ×' + it.miss : ''; }).filter(Boolean);
  return ['## 🔁 Repaso del día (1 · 3 · 7 · 21 · 60 días)', '',
    '- Palabras en el repaso: ' + items.length + ' (tocadas para ver el inglés: ' + items.filter(([k]) => taps[k]).length + ', del álbum: ' + items.filter(([k]) => !taps[k]).length + ') · del álbum, todavía sin repasar: ' + unseen,
    '- Para hoy: ' + reviewQueue(Infinity).length + ' · aprendidas (caja ≥' + LEARNED_BOX + '): ' + items.filter(([, it]) => it.b >= LEARNED_BOX).length,
    '- Cajas (0–5): ' + boxes,
    '- Últimos 7 días: ' + week.length + (week.length === 1 ? ' día' : ' días') + ' de repaso, ' + sum('n') + (sum('n') === 1 ? ' tarjeta, ' : ' tarjetas, ') + sum('ok') + ' 👍',
    '- Más difíciles (🤔): ' + (hard.join(', ') || '—'), ''].join('\n');
}
function wordsMarkdown() {
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  const date = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const cell = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
  const status = e => (isLearned(e.key) ? 'aprendida' : 'por aprender');
  const rep = e => { const it = itemOf(e.key); return it ? 'caja ' + it.b + '/5 · ' + dayStr(it.due) : ''; };
  const all = wordList().sort((a, b) => isLearned(a.key) - isLearned(b.key) || b.n - a.n || (b.last || 0) - (a.last || 0));
  const rows = all.map(e => {
    const x = (e.ctx || [])[0];
    const frase = x ? x.es + (x.en ? ' (' + x.en + ')' : '') + (ctxPlace(x) ? ' — ' + ctxPlace(x) : '') : '';
    return '| ' + [e.w, e.en, e.n, status(e), rep(e), frase].map(cell).join(' | ') + ' |';
  });
  const diary = typeof diaryMarkdown === 'function' ? diaryMarkdown() : '';   // 📔 Mi diario (hub.js), so Claude can read it too
  return ['# Mis palabras · ' + date, '', '| Palabra | English | Taps | Estado | Repaso | Frase |', '|---|---|---|---|---|---|', ...rows, '',
    reviewMarkdown(), ...(diary ? [diary] : [])].join('\n');
}

function copyWords(box) {
  const text = wordsMarkdown();
  window.DBG = Object.assign(window.DBG || {}, { copied: text });
  const ok = () => UI.toast('📋 ¡Copiado!<br><small>Copied. Paste it in your chat with Claude.</small>', 2200);
  const fallback = () => {
    box.innerHTML = '';
    const ta = el('textarea', { class: 'copybox', readonly: '' }); ta.value = text;
    box.append(ta);
    ta.focus(); ta.select();
    let done = false;
    try { done = document.execCommand('copy'); } catch (e) {}
    box.append(el('div', { class: 'small' }, done ? '✓ Copiado. (Copied.)' : 'Selecciona el texto y cópialo. (Select the text and copy it.)'));
    if (done) ok();
  };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  } catch (e) { fallback(); }
}

// ---------- 📝 Mis palabras ----------
function ctxLine(x, key) {
  const v = ctxVoice(x);
  const en = el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, x.en);
  return el('div', { class: 'wctx' },
    el('div', { class: 'wsay' }, UI.richText(x.es, x, key)), en,
    el('div', { class: 'wmeta' },
      el('span', { class: 'small' }, (x.face ? x.face + ' ' : '') + ctxPlace(x)),
      el('button', { class: 'tb', title: 'Listen', onclick: () => Voice.say(x.es, { v }) }, '🔊'),
      el('button', { class: 'tb', title: 'Slowly', onclick: () => Voice.say(x.es, { v, rate: 0.75 }) }, '🐢'),
      el('button', { class: 'tb en-b', title: 'English', onclick: () => en.classList.toggle('on') }, 'EN')));
}

function wordCard(e, redraw) {
  const c = el('div', { class: 'wcard', 'data-k': e.key });
  const it = itemOf(e.key), [nes, nen] = nextLabel(it ? it.due : today());
  c.append(el('div', { class: 'whead' },
    el('b', { class: 'ww' }, e.w),
    el('button', { class: 'tb', title: 'Listen', onclick: () => Voice.say(e.w) }, '🔊'),
    el('span', { class: 'wen' }, e.en || '—'),
    el('span', { class: 'taps', title: 'Times you tapped it' }, '👆×' + e.n)));
  if (e.ctx && e.ctx.length) e.ctx.forEach(x => c.append(ctxLine(x, e.key)));
  else c.append(el('div', { class: 'small' }, 'Sin frase. (No sentence saved: you tapped it before this update.)'));
  c.append(el('div', { class: 'wfoot' },
    el('span', { class: 'wnext small' }, '🔁 Próximo repaso: ' + nes, el('small', { class: 'sub' }, 'Next review: ' + nen)),
    el('button', { class: 'okw', onclick: () => { reviewSet(reviewKey(e.key), LEARNED_BOX, REVIEW_DAYS[3]); persist(); SFX.good(); redraw(); } },
      '✓ Ya la sé', el('small', { class: 'sub' }, 'I know it: back in 21 days'))));
  return c;
}

Screens.words = function (from = 'map') {
  Game.setScene(MapBG);
  const p = UI.panel('words');
  const redraw = () => { const y = p.scrollTop; Screens.words(from); $('.panel.words').scrollTop = y; };
  const all = wordList();
  const pend = all.filter(e => !isLearned(e.key)).sort((a, b) => b.n - a.n || (b.last || 0) - (a.last || 0));
  const learned = all.filter(e => isLearned(e.key)).sort((a, b) => (b.last || 0) - (a.last || 0));
  const q = reviewQueue().length;
  const back = () => (from === 'title' ? Screens.title() : Screens.map());
  p.append(el('div', { class: 'maphead' },
    el('div', {}, el('h2', {}, '📝 Mis palabras'), el('div', { class: 'en on' }, 'My words: the words you tapped in the story.')),
    el('button', { class: 'xbtn', title: 'Close', onclick: back }, '✕')));
  const copyBox = el('div', { class: 'copywrap' });
  if (typeof diaryCard === 'function' && Diario.full().words) p.append(diaryCard());   // 📔 Mi diario: read and copy it here too
  if (all.length || q) {
    p.append(el('div', { class: 'row' },
      q ? el('button', { class: 'wbtn gold', onclick: () => Repaso.start() }, '🔁 Repaso del día', el('small', { class: 'sub' }, 'Daily review · ' + q + (q === 1 ? ' word' : ' words'))) : null,
      el('button', { class: 'wbtn copy', onclick: () => copyWords(copyBox) }, '📋 Copiar para Claude', el('small', { class: 'sub' }, 'Copy for Claude'))), copyBox);
  }
  const list = el('div', { class: 'wlist' });
  if (!all.length) {
    list.append(el('div', { class: 'wempty' }, el('p', {}, 'Todavía no hay palabras. Toca una palabra en la historia.'),
      el('p', { class: 'en on' }, 'No words yet. Tap a word in the story.')));
  } else if (!pend.length) {
    list.append(el('div', { class: 'wempty' }, el('p', {}, '¡Muy bien! No tienes palabras pendientes.'), el('p', { class: 'en on' }, 'Well done! No words left to learn.')));
  }
  pend.forEach(e => list.append(wordCard(e, redraw)));
  p.append(list);
  if (learned.length) {
    const det = el('details', { class: 'learned' }, el('summary', {}, '✓ Aprendidas (' + learned.length + ')', el('small', { class: 'sub' }, 'Learned words: they still come back every few weeks')));
    learned.forEach(e => det.append(el('div', { class: 'lrow', 'data-k': e.key },
      el('b', {}, e.w), el('span', { class: 'wen' }, e.en || ''),
      el('button', { class: 'tb', title: 'Listen', onclick: () => Voice.say(e.w) }, '🔊'),
      el('button', { class: 'again', onclick: () => { reviewSet(reviewKey(e.key), 0, 0); persist(); redraw(); } }, '↩︎ Otra vez', el('small', { class: 'sub' }, 'Back to my list: review today')))));
    p.append(det);
  }
};

// ---------- 🔁 Repaso del día ----------
// Each word comes back in a real sentence of the game, said by the same person, in the same place, with its recorded voice.
// You listen, then tap what the highlighted word means. Right = 👍 (the word moves up a box), wrong or "No lo sé" = 🤔
// (box 0, back tomorrow): the sentence comes again, slowly, with its English. Nothing is lost. No grammar.
const Repaso = {
  box: null,
  start() {
    const list = reviewQueue();
    if (!list.length) { Screens.map(); UI.toast('✓ Todo hecho por hoy. ¡Hasta mañana!<br><small>Done for today. See you tomorrow!</small>', 2200); return; }
    UI.clear(); Form.hide(); Voice.stop(); this.close();
    let i = 0, onKey = null;
    const stats = { n: 0, ok: 0, learned: 0 };
    const box = this.box = el('div', { class: 'dlg repaso' });
    $('#dlgroot').append(box);
    Game.setScene({ draw: ctx => Stage.draw(ctx), onKey: k => onKey && onKey(k) });
    window.DBG = Object.assign(window.DBG || {}, { repaso: list.slice(), rv: { list: list.slice(), i: 0 } });

    const next = () => { i++; if (i >= list.length) this.finish(stats); else show(); };
    const show = () => {
      Voice.stop(); UI.closeGloss();
      const key = list[i], c = reviewCard(key);
      if (!c) { next(); return; }
      const x = c.x;
      // scene: the place and the person who said it
      const wid = x && x.wid && (x.wid === 'h' || (x.wid !== 'n' && CHARS[x.wid])) ? x.wid : null;
      Stage.bg = c.bg;
      Stage.cast = wid && wid !== 'h' ? [wid, 'h'] : ['h'];
      Stage.board = Stage.bg === 'class' ? 'Repaso' : Stage.bg === 'office' ? '38' : '';
      Stage.speaker = wid;
      const ci = charInfo(wid || 'n');
      const v = x ? ctxVoice(x) : NARR;
      const say = slow => Voice.say(c.text, { v, rate: slow ? 0.75 : 1 });
      countExposure(c.text); persist();

      box.innerHTML = '';
      const face = x ? (x.face || (wid ? ci.e : '📖')) : '📝';
      box.append(el('div', { class: 'who' }, el('span', { class: 'face' }, face),
        el('span', { class: 'nm' }, x ? ctxPlace(x) || 'Narrador' : 'Mis palabras'),
        el('span', { class: 'cnt' }, (i + 1) + ' / ' + list.length)));
      box.append(el('button', { class: 'tb xbtn', title: 'Back to the map', onclick: () => { this.close(); Screens.map(); } }, '✕'));
      const enLine = el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, x ? x.en : '');
      const gl = el('div', { class: 'wgl' }, el('b', {}, c.w), ' = ' + (c.en || '?'));
      const sayEl = x ? el('div', { class: 'say' + (wid ? '' : ' narr') }, UI.richText(x.es, x, c.hl))
        : el('div', { class: 'say bigword' }, UI.richText(c.w, null, c.hl));
      if (!x) sayEl.querySelectorAll('.w').forEach(w => w.classList.add('hl'));
      // looking the word up first is fine, but then it counts as 🤔 (honest, no penalty)
      let peeked = false;
      sayEl.querySelectorAll('.w.hl').forEach(w => w.addEventListener('click', () => { peeked = true; }));
      const target = (sayEl.querySelector('.w.hl') || {}).textContent || c.w;
      box.append(sayEl, enLine,
        el('div', { class: 'rq' }, '¿Qué significa «', el('b', {}, target), '»?', el('small', { class: 'sub' }, 'What does «' + target + '» mean?')), gl);
      const tools = [
        el('button', { class: 'tb', title: 'Repeat', onclick: () => say(false) }, '🔊'),
        el('button', { class: 'tb', title: 'Slowly', onclick: () => say(true) }, '🐢'),
        el('button', { class: 'tb en-b', title: 'English', onclick: () => enLine.classList.toggle('on') }, 'EN')];
      const opts = reviewOptions(c);
      const answers = el('div', { class: 'answers ropts' });
      const btns = opts.map((o, k) => el('button', { class: 'ropt', 'data-i': String(k), onclick: () => answer(o, btns[k]) },
        el('span', { class: 'num' }, String(k + 1)), o.pic ? el('span', { class: 'rpic' }, o.pic) : null, el('span', { class: 'ren' }, o.en)));
      const noBtn = el('button', { class: 'no', onclick: () => answer(null, null) }, '🤔 No lo sé', el('small', { class: 'sub' }, 'I don\'t know'));
      answers.append(...btns, noBtn);
      const toolRow = el('div', { class: 'rtools' }, ...tools);
      box.append(answers, toolRow);
      window.DBG.rv = { list: list.slice(), i, key, correct: opts.findIndex(o => o.ok), target, text: c.text, v, bg: c.bg, sentence: !!x };
      let answered = false;   // one answer per word, even with a double tap
      const answer = (o, b) => {
        if (answered) return; answered = true; onKey = null;
        const good = !!(o && o.ok) && !peeked;
        const before = (SAVE.review.items[key] || {}).b || 0;
        const it = reviewAnswer(key, good); persist();
        stats.n++; if (good) stats.ok++; if (good && before < LEARNED_BOX && it.b >= LEARNED_BOX) stats.learned++;
        btns.forEach((x2, k) => { x2.disabled = true; if (opts[k].ok) x2.classList.add('good'); });
        noBtn.disabled = true;
        if (b && !opts[btns.indexOf(b)].ok) b.classList.add('bad');
        const [nes, nen] = nextLabel(it.due);
        const note = el('div', { class: 'rnext' }, (good ? '✓ ' : '') + 'Próximo repaso: ' + nes, el('small', { class: 'sub' }, 'Next review: ' + nen));
        if (good) {
          SFX.good(); answers.after(note);
          setTimeout(() => { if (this.box === box) next(); }, 1100);
          return;
        }
        // 🤔: hear it again, slowly, with the English; no penalty
        SFX.soft();
        enLine.classList.add('on'); gl.classList.add('on');
        answers.after(note);
        toolRow.prepend(el('button', { class: 'nextb', onclick: () => { onKey = null; next(); } }, '▶ Siguiente', el('small', { class: 'sub' }, 'Next')));
        onKey = k => { if (k === 'Enter' || k === ' ' || k === 'ArrowRight') { onKey = null; next(); } else if (k === 'r') say(false); };
        say(true);
      };
      onKey = k => { const n = parseInt(k, 10); if (n >= 1 && n <= opts.length) answer(opts[n - 1], btns[n - 1]); else if (k === '0' || k === '?') answer(null, null); else if (k === 'r') say(false); };
      setTimeout(() => { if (this.box === box && !answered) say(false); }, 250);
    };
    show();
  },
  close() { Voice.stop(); UI.closeGloss(); if (this.box) this.box.remove(); this.box = null; },
  finish(s) {
    this.close();
    Game.setScene(MapBG);
    const p = UI.panel('repasofin');
    const more = reviewQueue().length;
    const later = Object.values(SAVE.review.items).map(it => it.due).filter(d => d > today());
    const [nes, nen] = nextLabel(later.length ? Math.min(...later) : today() + 1);
    p.append(el('div', { class: 'bigpic' }, '🎉'),
      el('h2', {}, '¡Muy bien!' + (more ? '' : ' Hasta mañana.')),
      el('p', { class: 'en on' }, 'Well done!' + (more ? '' : ' See you tomorrow.')),
      el('p', {}, 'Hoy: ' + s.n + (s.n === 1 ? ' palabra' : ' palabras') + ' · 👍 ' + s.ok + '.'),
      el('p', { class: 'en on' }, 'Today: you reviewed ' + s.n + (s.n === 1 ? ' word' : ' words') + ' and understood ' + s.ok + '.'),
      ...(s.learned ? [el('p', {}, '✓ ' + s.learned + (s.learned === 1 ? ' palabra aprendida.' : ' palabras aprendidas.'), el('small', { class: 'sub' }, s.learned + (s.learned === 1 ? ' word' : ' words') + ' learned'))] : []),
      el('p', { class: 'small' }, 'Próximo repaso: ' + nes, el('small', { class: 'sub' }, 'Next review: ' + nen)),
      el('div', { class: 'row' },
        el('button', { class: 'big', onclick: () => Screens.map() }, '🗺️ Volver al mapa', el('small', { class: 'sub' }, 'Back to the map')),
        more ? el('button', { class: 'wbtn gold again', onclick: () => Repaso.start() }, '🔁 Otra ronda', el('small', { class: 'sub' }, 'One more round · ' + more)) : null,
        el('button', { class: 'wbtn', onclick: () => Screens.words('map') }, '📝 Mis palabras', el('small', { class: 'sub' }, 'My words'))));
    Voice.say('¡Muy bien!', { v: 'elvira_hi' });
  },
};
