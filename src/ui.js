// ===== ui.js: DOM overlay — dialogue, gloss, toasts, menus, album =====
'use strict';
const $ = (sel, root = document) => root.querySelector(sel);
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

const UI = {
  root: null, layer: null,
  init() { this.root = $('#ui'); },
  clear() { this.root.innerHTML = ''; this.closeGloss(); },
  // A full-screen DOM panel (menus, album, mini-games)
  panel(cls) { this.clear(); const p = el('div', { class: 'panel ' + (cls || '') }); this.root.append(p); return p; },
  toast(html, ms = 1800) {
    const t = el('div', { class: 'toast', html });
    this.root.append(t);
    setTimeout(() => t.classList.add('out'), ms);
    setTimeout(() => t.remove(), ms + 400);
  },
  // Spanish text with every word tappable for English.
  // ctx (optional) = the sentence it belongs to { es, en, who, where, wid, v }: saved with the tapped word (Mis palabras).
  // hl (optional) = a lowercase word to highlight.
  richText(text, ctx, hl) {
    const wrap = el('span', { class: 'rich' });
    const parts = text.split(/([\p{L}\d]+(?:['’][\p{L}]+)?)/u);
    for (const p of parts) {
      if (!p) continue;
      if (/^[\p{L}\d]/u.test(p)) {
        const w = el('span', { class: 'w' + (hl && p.toLowerCase() === hl ? ' hl' : '') }, p);
        w.addEventListener('click', ev => { ev.stopPropagation(); UI.gloss(w, p, ctx); });
        wrap.append(w);
      } else wrap.append(p);
    }
    return wrap;
  },
  gloss(anchor, word, ctx) {
    this.closeGloss();
    const g = glossFor(word);
    const k = word.toLowerCase();
    SAVE.look[k] = (SAVE.look[k] || 0) + 1;
    try { recordWord(word, ctx); } catch (e) {}
    persist();
    Voice.say(word, { queue: false });
    const box = el('div', { class: 'gloss' },
      el('b', {}, word), el('span', {}, g ? ' = ' + g : ' — tap EN for the whole line'));
    document.body.append(box);
    const r = anchor.getBoundingClientRect();
    box.style.left = Math.max(6, Math.min(window.innerWidth - box.offsetWidth - 6, r.left + r.width / 2 - box.offsetWidth / 2)) + 'px';
    box.style.top = (r.top - box.offsetHeight - 8 + window.scrollY) + 'px';
    this._gloss = box;
    setTimeout(() => document.addEventListener('click', this._closer = () => this.closeGloss(), { once: true }), 0);
  },
  closeGloss() { if (this._gloss) { this._gloss.remove(); this._gloss = null; } },
};

// context for UI.richText: the sentence, its English, who says it and where (the current episode)
function wordCtx(es, en, wid, extra) {
  const ci = charInfo(wid || 'n');
  return Object.assign({ es, en: en || '', who: wid && wid !== 'n' ? ci.n : 'Narrador', wid: wid || 'n', v: ci.v, where: Episodes.where || '' }, extra);
}

// ---------- characters ----------
function charInfo(id) {
  if (id === 'h') {
    return { n: SAVE.hero.name || 'Tú', e: SAVE.hero.g === 'f' ? '👩🏽' : '🧔🏽', v: SAVE.hero.g === 'f' ? 'ximena' : 'alvaro' };
  }
  return CHARS[id] || { n: '', e: '', v: NARR };
}

// ---------- dialogue ----------
const Dialogue = {
  active: false, onKey: null, audioOnly: false,   // audioOnly: 🎧 Solo audio replay (extras.js → Listen)
  run(lines, done) {
    this.active = true;
    const box = el('div', { class: 'dlg' });
    $('#dlgroot').append(box);
    let i = 0;
    const finish = () => { box.remove(); this.active = false; this.onKey = null; Voice.stop(); done && done(); };
    const next = () => { i++; if (i >= lines.length) finish(); else show(); };
    const show = () => {
      const L = lines[i], ao = Dialogue.audioOnly;   // 🎧 Solo audio: no side effects, text hidden until tapped
      if (L.run && ao) { next(); return; }
      if (L.run) { box.style.display = 'none'; this.onKey = null; this.active = false; Episodes.runInline(L.run, () => { this.active = true; box.style.display = ''; next(); }); return; }
      if (L.do && !ao) { L.do(); }
      if (L.clue && !ao) Clue.give(L.clue);
      if (L.stage) Stage.set(...L.stage);
      if (L.board != null) Stage.board = L.board;
      if (!L.es && !L.ch && !L.pick && !L.input) { next(); return; }
      Stage.speaker = L.w;
      box._line = (box._line || 0) + 1;   // Tu turno checks it is still on this line
      box.innerHTML = '';
      const ci = charInfo(L.w || 'n');
      const es = T(L.es || ''), en = T(L.en || '');
      countExposure(es); persist();
      const rate = (L.rate || 1) * worldRate();
      const speak = (slow) => Voice.say(es, { v: ci.v, rate: slow ? 0.75 : rate });
      const head = el('div', { class: 'who' },
        L.w && L.w !== 'n' ? el('span', { class: 'face' }, ci.e) : null,
        L.w && L.w !== 'n' ? el('span', { class: 'nm' }, ci.n) : el('span', { class: 'nm narr' }, '📖'));
      const txt = el('div', { class: 'say' + (L.w === 'n' || !L.w ? ' narr' : '') }, L.pic ? el('span', { class: 'bigpic' }, L.pic) : null, UI.richText(es, wordCtx(es, en, L.w || 'n'), L.hl));
      if (ao) { const r = txt.querySelector('.rich'); r.classList.add('blur'); r.addEventListener('click', e => { if (r.classList.contains('blur')) { e.stopPropagation(); r.classList.remove('blur'); } }, true); }
      const enLine = el('div', { class: 'en' + (SAVE.settings.showEN && !ao ? ' on' : '') }, en);
      const tools = el('div', { class: 'tools' },
        el('button', { class: 'tb', title: 'Repeat', onclick: e => { e.stopPropagation(); speak(false); } }, '🔊'),
        el('button', { class: 'tb', title: 'Slowly', onclick: e => { e.stopPropagation(); speak(true); } }, '🐢'),
        el('button', { class: 'tb en-b', title: 'English', onclick: e => { e.stopPropagation(); box.querySelectorAll('.en').forEach(x => x.classList.toggle('on')); } }, 'EN'));
      box.append(head, txt, enLine, tools);
      if (L.tu && SAVE.settings.tu !== false && !ao && !L.ch && !L.pick && !L.input) TuTurno.start(box, es, ci.v, rate);
      else speak(false);
      if (L.ch || L.pick) {
        const opts = L.pick ? pickOptions(L.pick) : L.ch;
        const list = el('div', { class: 'choices' });
        opts.forEach((o, k) => {
          const oes = T(o.es), oen = T(o.en || ''); countExposure(oes);
          const b = el('button', { class: 'choice' }, el('span', { class: 'num' }, String(k + 1)), UI.richText(oes, wordCtx(oes, oen, o.who || 'h')),
            el('span', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, oen));
          b.addEventListener('click', () => choose(o));
          list.append(b);
        });
        box.append(list);
        this.onKey = (key) => { const n = parseInt(key, 10); if (n >= 1 && n <= opts.length) choose(opts[n - 1]); };
        persist();
        const choose = (o) => {
          this.onKey = null;
          if (o.set && !Dialogue.audioOnly) Object.assign(SAVE.hero, o.set), persist();
          if (o.pay && !Dialogue.audioOnly) payCoins(o.pay);
          const said = { w: o.who || 'h', es: o.es, en: o.en, tu: o.tu };
          const after = () => (o.again ? show() : next());
          const seq = (o.say === false ? [] : [said]).concat(o.r || []);
          box.style.display = 'none';
          Dialogue.active = false;
          Dialogue.run(seq, () => { Dialogue.active = true; box.style.display = ''; after(); });
        };
      } else if (L.input && !ao) {
        const f = inputField(L.input, () => next());
        box.append(f);
        this.onKey = null;
      } else {
        box.append(el('div', { class: 'next' }, '▶'));
        box.onclick = () => next();
        this.onKey = (key) => { if (key === ' ' || key === 'Enter' || key === 'e' || key === 'ArrowDown') next(); };
        return;
      }
      box.onclick = null;
    };
    show();
  },
};

// euros: pay with the coins you collected (never below 0: if you're short, the shop lets it go)
function payCoins(price) {
  const cents = Math.round(price * 100), have = SAVE.coins * 100;
  if (have >= cents) { SAVE.coins = Math.floor((have - cents) / 100); UI.toast('💶 −' + String(price.toFixed(2)).replace('.', ',') + ' €'); }
  else UI.toast('💶 ' + SAVE.coins + ' €… 😅<br><small>Not enough coins: it\'s on the house!</small>', 2200);
  persist();
}

function pickOptions(kind) {
  const g = SAVE.hero.g;
  if (kind === 'nat') return NATS.map((n, i) => ({ es: n.flag + ' Soy ' + n[g] + '.', en: 'I\'m ' + n.en + '.', set: { nat: i } }));
  if (kind === 'job') return JOBS.map((j, i) => ({ es: j.pic + ' Soy ' + j[g] + '.', en: 'I\'m a/an ' + j.en + '.', set: { job: i } }));
  return [];
}

function inputField(kind, done) {
  const h = SAVE.hero;
  const wrap = el('form', { class: 'inp' });
  let input;
  if (kind === 'age') {
    input = el('input', { type: 'number', min: '16', max: '90', value: String(h.age || 31) });
  } else if (kind === 'phone') {
    input = el('input', { type: 'tel', inputmode: 'numeric', maxlength: '9', placeholder: '6__ ___ ___', value: h.phone || '' });
  } else {
    const ph = { name: 'Tu nombre (your first name)', surname: 'Tu apellido (your surname)', email: 'nombre@correo.es' }[kind];
    input = el('input', { type: kind === 'email' ? 'email' : 'text', placeholder: ph, maxlength: '30', value: h[kind] || '' });
  }
  input.addEventListener('click', e => e.stopPropagation());
  input.addEventListener('keydown', e => e.stopPropagation());
  const ok = el('button', { type: 'submit', class: 'okb' }, 'Vale ✓');
  wrap.append(input, ok);
  wrap.addEventListener('submit', e => {
    e.preventDefault(); e.stopPropagation();
    let v = input.value.trim();
    if (kind === 'age') { v = Math.max(16, Math.min(90, parseInt(v, 10) || 31)); h.age = v; }
    else if (kind === 'phone') { v = v.replace(/\D/g, ''); if (v.length < 9) { input.classList.add('shake'); setTimeout(() => input.classList.remove('shake'), 400); return; } h.phone = v.slice(0, 9); }
    else if (kind === 'name') h.name = (v || 'Mohammed').replace(/\s+/g, ' ').slice(0, 20);
    else if (kind === 'surname') h.surname = (v || 'García').slice(0, 24);
    else if (kind === 'email') h.email = v || (h.name || 'hola').toLowerCase().replace(/[^a-z0-9]/g, '') + '@correo.es';
    persist(); done();
  });
  setTimeout(() => input.focus(), 50);
  return wrap;
}

// ---------- registration form overlay (Ayuntamiento) ----------
const Form = {
  box: null, iv: null,
  // def (optional, World 5 health card): { title, labels: [..], rows: hero => [[label, value]] }; no def = the empadronamiento form
  show(def) {
    this.hide();
    this.box = el('div', { class: 'form' });
    $('#dlgroot').append(this.box);
    const lab = def ? def.labels.join(' · ') : 'Nombre · Apellido · Nacionalidad · Edad · Profesión · Teléfono · Correo electrónico · Domicilio';
    countExposure(lab); persist();
    const draw = () => {
      const h = SAVE.hero, g = h.g;
      const rows = def ? def.rows(h) : [['Nombre', h.name], ['Apellido', h.surname], ['Nacionalidad', h.nat != null ? NATS[h.nat][g] : ''], ['Edad', h.age && h.surname ? h.age : ''],
        ['Profesión', h.job != null && h.surname ? JOBS[h.job][g] : ''], ['Teléfono', h.phone], ['Correo electrónico', h.email], ['Domicilio', h.addr || '¿?']];
      this.box.innerHTML = '<div class="fh">' + esc(def ? def.title : '📝 Hoja de empadronamiento') + '</div>' + rows.map(([k, v]) => `<div class="fr"><span>${esc(k)}</span><b>${esc(v || '')}</b></div>`).join('');
    };
    draw(); this.iv = setInterval(draw, 400);
  },
  hide() { if (this.box) this.box.remove(); this.box = null; clearInterval(this.iv); },
};

// "📝 Mis palabras" button (title + map), with the number of words in today's 🔁 Repaso del día
function wordsButton(from) {
  const n = reviewQueue().length;
  return el('button', { class: 'wbtn', onclick: () => Screens.words(from) }, '📝 Mis palabras' + (n ? ' (' + n + ')' : ''), el('small', { class: 'sub' }, 'My words'));
}

// ---------- screens ----------
const Screens = {
  title() {
    Game.setScene(TitleBG);
    const p = UI.panel('title');
    p.append(
      el('div', { class: 'logo' }, el('span', { class: 'cat' }, '🐈'), el('h1', {}, '¿Dónde está Zeta?')),
      el('p', { class: 'sub' }, 'Una aventura en Madrid · A1'),
      el('button', { class: 'big', onclick: () => { SFX.ensure(); Voice.say('¡Hola! ¿Dónde está Zeta?'); SAVE.hero.name ? Screens.map() : Screens.setup(); } }, '▶  Jugar'),
      el('div', { class: 'row' },
        el('button', { onclick: () => Screens.album() }, '📒 Álbum'),
        wordsButton('title'),
        el('button', { onclick: () => Screens.settings() }, '⚙️ Ajustes')),
      el('p', { class: 'hint' }, Voice.clips ? '🔊 Natural Spain-Spanish voices (' + Voice.clips + ' recorded lines)' : Voice.ok ? (Voice.isSpain ? '🔊 Voice: ' + Voice.voice.name + ' (Spain)' : '🔊 Voice: ' + Voice.voice.name + ' — no Spain-Spanish voice found') : '🔇 No Spanish voice found. On Mac: System Settings → Accessibility → Spoken Content → System voice → Manage Voices → Spanish (Spain).'),
    );
  },
  setup() {
    const p = UI.panel('setup');
    p.append(el('h2', {}, '¿Quién eres?'), el('p', { class: 'en on' }, 'Who are you?'));
    const row = el('div', { class: 'row' });
    [['m', '🧔🏽', 'Él'], ['f', '👩🏽', 'Ella']].forEach(([g, e, l]) => {
      row.append(el('button', { class: 'herocard', onclick: () => { SAVE.hero.g = g; persist(); Voice.say(l); Episodes.start('w1e1'); } }, el('span', { class: 'face' }, e), el('b', {}, l)));
    });
    p.append(row);
  },
  map(wn) {
    Game.setScene(MapBG);
    const open = WORLDS.filter(w => worldOpen(w.n));
    const W = WORLDS.find(w => w.n === (wn || SAVE.world)) || open[open.length - 1] || WORLDS[0];
    if (!worldOpen(W.n)) return Screens.map(open[open.length - 1].n);
    SAVE.world = W.n; persist();
    const p = UI.panel('map');
    const inW = v => (W.review ? v.u >= 1 && v.u < W.unit : v.u === W.unit);   // World 9 (review): the whole A1 album
    const total = VOCAB.filter(inW).length, seen = VOCAB.filter(v => inW(v) && SAVE.exp[v.id]).length;
    const prevW = WORLDS.find(w => w.n === W.n - 1), nextW = WORLDS.find(w => w.n === W.n + 1);
    p.append(el('div', { class: 'maphead' },
      el('div', { class: 'wsw' },
        prevW ? el('button', { class: 'tb wprev', title: prevW.en, onclick: () => Screens.map(prevW.n) }, '◀') : null,
        el('div', {}, el('h2', {}, W.es), el('div', { class: 'en on' }, W.en)),
        nextW && worldOpen(nextW.n) ? el('button', { class: 'tb wnext', title: nextW.en, onclick: () => Screens.map(nextW.n) }, '▶') : null),
      el('div', { class: 'stats' }, '💶 ' + SAVE.coins + '   📒 ' + seen + '/' + total)));
    const nodes = el('div', { class: 'nodes' });
    W.episodes.forEach((ep, i) => {
      const prevDone = i === 0 || SAVE.done[W.episodes[i - 1].id];
      const st = SAVE.done[ep.id] ? 'done' : prevDone ? 'open' : 'lock';
      const n = el('button', { class: 'node ' + st, style: `left:${ep.x}%;top:${ep.y}%`, onclick: () => { if (st !== 'lock') { Voice.say(ep.es); Episodes.start(ep.id); } else UI.toast('🔒 Primero, el episodio anterior.<br><small>First, the previous episode.</small>'); } },
        el('span', { class: 'ic' }, st === 'lock' ? '🔒' : ep.icon), el('span', { class: 'lbl' }, (i + 1) + '. ' + ep.es), el('span', { class: 'en on small' }, ep.en),
        st === 'done' ? el('span', { class: 'tick' }, '✓') : null);
      nodes.append(n);
    });
    // the next world, once this one is finished
    if (nextW && worldOpen(nextW.n)) nodes.append(el('button', { class: 'node open nextworld', style: 'left:88%;top:86%', onclick: () => { Voice.say(nextW.es); Screens.map(nextW.n); } },
      el('span', { class: 'ic' }, '➜'), el('span', { class: 'lbl' }, nextW.es), el('span', { class: 'en on small' }, nextW.en)));
    // 🔁 Repaso del día: today's spaced-repetition round (≤ 15 words, about 5 minutes); never blocks progress
    const q = reviewQueue().length, doneToday = reviewDoneToday();
    if (q || doneToday) nodes.append(el('button', { class: 'node repaso' + (doneToday ? ' today' : ''), style: 'left:50%;top:86%',
      onclick: () => (q ? Repaso.start() : UI.toast('✓ Todo hecho por hoy. ¡Hasta mañana!<br><small>Done for today. See you tomorrow!</small>', 2200)) },
      el('span', { class: 'ic' }, '🔁'), el('span', { class: 'lbl' }, doneToday ? 'Repaso hecho' + (q ? ' · ' + q + ' más' : '') : 'Repaso del día'),
      el('span', { class: 'en on small' }, doneToday ? 'Daily review done' + (q ? ' · ' + q + ' more' : '') : 'Daily review · ' + q + (q === 1 ? ' word' : ' words') + ' · ~5 min'),
      doneToday ? el('span', { class: 'tick' }, '✓') : null));
    if (typeof mapExtras === 'function') mapExtras(W, nodes);   // 📮 Favores node, ✨ badges (hub.js)
    p.append(nodes);
    p.append(el('div', { class: 'row bottom' },
      el('button', { onclick: () => Screens.album(W.review ? 8 : W.unit) }, '📒 Álbum'),
      wordsButton('map'),
      typeof cosasButton === 'function' ? cosasButton() : null,
      SAVE.gems[W.n] ? el('button', { onclick: () => Screens.gem(W.n) }, '💎 Gema ' + W.n) : null,
      el('button', { onclick: () => Screens.settings() }, '⚙️ Ajustes'),
      el('button', { onclick: () => Screens.title() }, '🏠')));
  },
  album(unit) {
    if (!unit) { const w = WORLDS.find(x => x.n === SAVE.world); unit = w ? Math.min(8, w.unit) : 1; }
    Game.setScene(MapBG);
    const p = UI.panel('album');
    const tabs = el('div', { class: 'tabs' });
    for (let u = 1; u <= 8; u++) {
      const items = VOCAB.filter(v => v.u === u), s = items.filter(v => SAVE.exp[v.id]).length;
      tabs.append(el('button', { class: u === unit ? 'on' : '', onclick: () => Screens.album(u) }, 'U' + u + ' · ' + s + '/' + items.length));
    }
    const items = VOCAB.filter(v => v.u === unit);
    const seen = items.filter(v => SAVE.exp[v.id]).length;
    p.append(el('div', { class: 'maphead' }, el('div', {}, el('h2', {}, '📒 Mi álbum'), el('div', { class: 'en on' }, 'Stickers unlock when you meet a word in the story. Gold = met 3+ times.')),
      el('button', { onclick: () => Screens.map() }, '✕')), tabs,
      el('div', { class: 'prog' }, el('div', { class: 'bar', style: `width:${(100 * seen / items.length).toFixed(1)}%` }), el('span', {}, `${seen} / ${items.length}`)));
    const grid = el('div', { class: 'grid' });
    let topic = '';
    for (const v of items) {
      if (v.topic !== topic) { topic = v.topic; grid.append(el('div', { class: 'topic' }, topic)); }
      const n = SAVE.exp[v.id] || 0;
      const pic = v.num != null ? String(v.num) : (v.pic || '💬');
      const card = el('button', { class: 'stk' + (n ? '' : ' locked') + (n >= 3 ? ' gold' : '') },
        el('span', { class: 'pic' + (v.num != null ? ' numpic' : '') }, n ? pic : '?'),
        el('span', { class: 'es' }, n ? v.es : '· · ·'),
        el('span', { class: 'en' }, v.en),
        v.core ? el('span', { class: 'star' }, '⭐') : null,
        n ? el('span', { class: 'cnt' }, '×' + n) : null);
      card.addEventListener('click', () => { if (!n) { UI.toast('Find this word in the story to unlock it.'); return; } card.classList.toggle('flip'); Voice.say(v.es.replace(/\s*\/\s*/g, ', ').replace(/[()]/g, '')); });
      grid.append(card);
    }
    p.append(grid);
  },
  settings() {
    const p = UI.panel('settings');
    const s = SAVE.settings;
    const tog = (label, key, en) => el('label', { class: 'set' }, el('input', { type: 'checkbox', ...(s[key] ? { checked: '' } : {}), onchange: e => { s[key] = e.target.checked; persist(); } }), el('span', {}, label), el('small', {}, en));
    p.append(el('h2', {}, '⚙️ Ajustes'),
      tog('🐢 Voz lenta', 'slow', 'Slow voice everywhere'),
      tog('EN siempre', 'showEN', 'Always show the English line (try to keep this off!)'),
      tog('🗣️ Tu turno', 'tu', 'On some lines: hear it, say it aloud, hear it again'),
      el('p', { class: 'hint' }, 'Tap any Spanish word for its meaning. Words you tap come back more often in the story.'),
      el('div', { class: 'row' },
        el('button', { onclick: () => { Voice.say('Hola, me llamo Zeta. ¿Y tú?'); } }, '🔊 Probar voz'),
        el('button', { onclick: () => { if (confirm('Delete all progress?')) { SAVE = DEFAULT_SAVE(); persist(); Screens.title(); } } }, '🗑️ Reset')),
      el('button', { class: 'big', onclick: () => Screens.title() }, '✓ Vale'));
  },
  gem(world) {
    const p = UI.panel('gem');
    p.append(el('div', { class: 'maphead' }, el('h2', {}, '💎 Gema de gramática · ' + (world === 9 ? 'La Gran Gymkhana' : 'Unidad ' + world)), el('button', { onclick: () => Screens.map() }, '✕')));
    const body = el('div', { class: 'gembody', html: GEMS[world] });
    body.querySelectorAll('i').forEach(i => { i.addEventListener('click', () => Voice.say(i.textContent)); });
    p.append(body, el('button', { class: 'big', onclick: () => Screens.map() }, '✓ Vale'));
  },
};
