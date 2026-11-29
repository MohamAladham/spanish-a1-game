// ===== words.js: 📝 Mis palabras (the words you tapped) + 🔁 Repaso (hear them again, in their sentence) =====
'use strict';

// episode name (ctx.where) -> Stage background
const PLACE_BG = { 'El aeropuerto': 'airport', 'La calle': 'day', 'El Ayuntamiento': 'office', 'La torre del reloj': 'tower', 'La clase de español': 'class', 'La noche': 'night',
  'El anuncio': 'bar', 'El barrio': 'day', 'El piso': 'flat', 'Amuebla el piso': 'flat', 'Por el barrio': 'day', 'La terraza': 'terraza',
  'La foto': 'flat', 'El Retiro': 'park', '¿Quién es?': 'park', 'La tienda de ropa': 'shop', 'La fiesta': 'fiesta', 'Los tejados': 'terraza' };
const LEARNED = 2;   // 👍 twice = learned

// the hero may have been tapped before typing a name: always show the hero's current name and voice
function ctxVoice(x) { return (x.wid === 'h' ? charInfo('h').v : x.v) || charInfo(x.wid || 'n').v || NARR; }
function ctxPlace(x) { return [x.wid === 'h' ? charInfo('h').n : x.who, x.where].filter(Boolean).join(' · '); }

// ---------- Markdown for "📋 Copiar para Claude" ----------
function wordsMarkdown() {
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  const date = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const cell = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
  const status = e => (e.ok >= LEARNED ? 'aprendida' : e.ok > 0 ? 'casi (' + e.ok + '/' + LEARNED + ')' : 'pendiente');
  const all = wordList().sort((a, b) => (a.ok >= LEARNED) - (b.ok >= LEARNED) || b.n - a.n || (b.last || 0) - (a.last || 0));
  const rows = all.map(e => {
    const x = (e.ctx || [])[0];
    const frase = x ? x.es + (x.en ? ' (' + x.en + ')' : '') + (ctxPlace(x) ? ' — ' + ctxPlace(x) : '') : '';
    return '| ' + [e.w, e.en, e.n, status(e), frase].map(cell).join(' | ') + ' |';
  });
  const diary = typeof diaryMarkdown === 'function' ? diaryMarkdown() : '';   // 📔 Mi diario (hub.js), so Claude can read it too
  return ['# Mis palabras · ' + date, '', '| Palabra | English | Taps | Estado | Frase |', '|---|---|---|---|---|', ...rows, '', ...(diary ? [diary] : [])].join('\n');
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
  c.append(el('div', { class: 'whead' },
    el('b', { class: 'ww' }, e.w),
    el('button', { class: 'tb', title: 'Listen', onclick: () => Voice.say(e.w) }, '🔊'),
    el('span', { class: 'wen' }, e.en || '—'),
    el('span', { class: 'taps', title: 'Times you tapped it' }, '👆×' + e.n)));
  if (e.ctx && e.ctx.length) e.ctx.forEach(x => c.append(ctxLine(x, e.key)));
  else c.append(el('div', { class: 'small' }, 'Sin frase. (No sentence saved: you tapped it before this update.)'));
  c.append(el('button', { class: 'okw', onclick: () => { SAVE.words[e.key].ok = LEARNED; persist(); SFX.good(); redraw(); } },
    '✓ Ya la sé', el('small', { class: 'sub' }, 'I know it')));
  return c;
}

Screens.words = function (from = 'map') {
  Game.setScene(MapBG);
  const p = UI.panel('words');
  const redraw = () => { const y = p.scrollTop; Screens.words(from); $('.panel.words').scrollTop = y; };
  const all = wordList();
  const pend = all.filter(e => e.ok < LEARNED).sort((a, b) => b.n - a.n || (b.last || 0) - (a.last || 0));
  const learned = all.filter(e => e.ok >= LEARNED).sort((a, b) => (b.last || 0) - (a.last || 0));
  const back = () => (from === 'title' ? Screens.title() : Screens.map());
  p.append(el('div', { class: 'maphead' },
    el('div', {}, el('h2', {}, '📝 Mis palabras'), el('div', { class: 'en on' }, 'My words: the words you tapped in the story.')),
    el('button', { class: 'xbtn', title: 'Close', onclick: back }, '✕')));
  const copyBox = el('div', { class: 'copywrap' });
  if (typeof diaryCard === 'function' && Diario.full().words) p.append(diaryCard());   // 📔 Mi diario: read and copy it here too
  if (all.length) {
    p.append(el('div', { class: 'row' },
      pend.length >= 3 ? el('button', { class: 'wbtn gold', onclick: () => Repaso.start() }, '🔁 Repaso', el('small', { class: 'sub' }, 'Review')) : null,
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
    const det = el('details', { class: 'learned' }, el('summary', {}, '✓ Aprendidas (' + learned.length + ')', el('small', { class: 'sub' }, 'Learned words')));
    learned.forEach(e => det.append(el('div', { class: 'lrow', 'data-k': e.key },
      el('b', {}, e.w), el('span', { class: 'wen' }, e.en || ''),
      el('button', { class: 'tb', title: 'Listen', onclick: () => Voice.say(e.w) }, '🔊'),
      el('button', { class: 'again', onclick: () => { SAVE.words[e.key].ok = 0; persist(); redraw(); } }, '↩︎ Otra vez', el('small', { class: 'sub' }, 'Back to my list')))));
    p.append(det);
  }
};

// ---------- 🔁 Repaso ----------
// Each word comes back in its saved sentence, said by the same person in the same place. No grammar.
const Repaso = {
  box: null,
  start() {
    const list = getFocusWords(8);
    if (!list.length) { Screens.words('map'); return; }
    UI.clear(); Form.hide(); Voice.stop(); this.close();
    let i = 0, learned = 0, onKey = null;
    const box = this.box = el('div', { class: 'dlg repaso' });
    $('#dlgroot').append(box);
    Game.setScene({ draw: ctx => Stage.draw(ctx), onKey: k => onKey && onKey(k) });
    window.DBG = Object.assign(window.DBG || {}, { repaso: list.map(e => e.key) });

    const next = () => { i++; if (i >= list.length) this.finish(learned, list.length); else show(); };
    const show = () => {
      Voice.stop(); UI.closeGloss();
      const e = SAVE.words[list[i].key];
      if (!e) { next(); return; }
      const ctxs = e.ctx || [];
      const x = ctxs.length ? ctxs[Math.floor(Math.random() * ctxs.length)] : null;
      // scene: the place and the person who said it
      const wid = x && x.wid && (x.wid === 'h' || (x.wid !== 'n' && CHARS[x.wid])) ? x.wid : null;
      Stage.bg = (x && (PLACE_BG[x.where] || (typeof extraPlaceBg === 'function' && extraPlaceBg(x.where)))) || 'class';
      Stage.cast = wid && wid !== 'h' ? [wid, 'h'] : ['h'];
      Stage.board = Stage.bg === 'class' ? 'Repaso' : Stage.bg === 'office' ? '38' : '';
      Stage.speaker = wid;
      const ci = charInfo(wid || 'n');
      const v = x ? ctxVoice(x) : NARR;
      const text = x ? x.es : e.w;
      const say = slow => Voice.say(text, { v, rate: slow ? 0.75 : 1 });
      countExposure(text); persist();

      box.innerHTML = '';
      const face = x ? (x.face || (wid ? ci.e : '📖')) : '📝';
      box.append(el('div', { class: 'who' }, el('span', { class: 'face' }, face),
        el('span', { class: 'nm' }, x ? ctxPlace(x) || 'Narrador' : 'Mis palabras'),
        el('span', { class: 'cnt' }, (i + 1) + ' / ' + list.length)));
      box.append(el('button', { class: 'tb xbtn', title: 'Back to the map', onclick: () => { this.close(); Screens.map(); } }, '✕'));
      const enLine = el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, x ? x.en : '');
      const gl = el('div', { class: 'wgl' + (x ? '' : ' on') }, el('b', {}, e.w), ' = ' + (e.en || '?'));
      if (x) box.append(el('div', { class: 'say' + (wid ? '' : ' narr') }, UI.richText(x.es, x, e.key)), enLine, gl);
      else box.append(el('div', { class: 'say bigword' }, UI.richText(e.w, null, e.key)), gl);
      const answers = el('div', { class: 'answers' });
      const tools = [
        el('button', { class: 'tb', title: 'Repeat', onclick: () => say(false) }, '🔊'),
        el('button', { class: 'tb', title: 'Slowly', onclick: () => say(true) }, '🐢'),
        el('button', { class: 'tb en-b', title: 'English', onclick: () => { enLine.classList.toggle('on'); if (!x) gl.classList.toggle('on'); } }, 'EN')];
      let answered = false;   // one answer per word, even with a double tap
      const yes = () => {
        if (answered) return; answered = true;
        const before = e.ok || 0;
        e.ok = before + 1; persist(); SFX.good();
        if (before < LEARNED && e.ok >= LEARNED) { learned++; UI.toast('✓ ¡Aprendida! <b>' + esc(e.w) + '</b><br><small>Learned!</small>', 1200); }
        onKey = null; setTimeout(next, 350);
      };
      const notYet = () => {
        if (answered) return; answered = true;
        e.ok = 0; persist(); SFX.soft();
        enLine.classList.add('on'); gl.classList.add('on');
        answers.innerHTML = '';
        answers.append(el('button', { class: 'nextb', onclick: () => { onKey = null; next(); } }, '▶ Siguiente', el('small', { class: 'sub' }, 'Next')), ...tools);
        onKey = k => { if (k === 'Enter' || k === ' ' || k === 'ArrowRight') { onKey = null; next(); } else if (k === 'r') say(false); };
        say(true);   // once more, slowly
      };
      answers.append(
        el('button', { class: 'yes', onclick: yes }, '👍 Lo entiendo', el('small', { class: 'sub' }, 'I understand')),
        el('button', { class: 'no', onclick: notYet }, '🤔 Todavía no', el('small', { class: 'sub' }, 'Not yet')), ...tools);
      box.append(answers);
      onKey = k => { if (k === '1') yes(); else if (k === '2') notYet(); else if (k === 'r') say(false); };
      setTimeout(() => { if (this.box === box && box.contains(answers)) say(false); }, 250);
    };
    show();
  },
  close() { Voice.stop(); UI.closeGloss(); if (this.box) this.box.remove(); this.box = null; },
  finish(learned, total) {
    this.close();
    Game.setScene(MapBG);
    const p = UI.panel('repasofin');
    const pal = n => n + (n === 1 ? ' palabra aprendida' : ' palabras aprendidas');
    p.append(el('div', { class: 'bigpic' }, '🎉'),
      el('h2', {}, learned ? '¡Muy bien! ' + pal(learned) + '.' : '¡Muy bien!'),
      el('p', { class: 'en on' }, learned ? 'Well done! ' + learned + (learned === 1 ? ' word' : ' words') + ' learned.' : 'Well done!'),
      el('p', {}, 'Has repasado ' + total + (total === 1 ? ' palabra.' : ' palabras.')),
      el('p', { class: 'en on' }, 'You reviewed ' + total + (total === 1 ? ' word' : ' words') + '. 👍 twice = learned.'),
      el('div', { class: 'row' },
        el('button', { class: 'big', onclick: () => Screens.map() }, '🗺️ Volver al mapa', el('small', { class: 'sub' }, 'Back to the map')),
        el('button', { class: 'wbtn', onclick: () => Screens.words('map') }, '📝 Mis palabras', el('small', { class: 'sub' }, 'My words'))));
    Voice.say('¡Muy bien!', { v: 'elvira_hi' });
  },
};
