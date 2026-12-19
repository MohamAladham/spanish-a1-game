// ===== extras.js: 🔎 clues · 🗣️ Tu turno · 🎧 Solo audio · 🧩 Ordena la frase · ⭐ Escena (the language "boss" + favour
// tasks) · 📮 Favores · 📔 Mi diario. All Spanish comes from each world's `extras` (src/worlds/wN.js).
// Mistakes never cost anything: the character just says it again (slower the second time).
'use strict';

const extrasOf = n => { const w = WORLDS.find(x => x.n === n); return (w && w.extras) || null; };
const allClues = () => WORLDS.flatMap(w => ((w.extras && w.extras.clues) || []).map(c => Object.assign({ world: w.n }, c)));

// ---------- 🔎 clues: picture + short notes in the hero's notebook ----------
const Clue = {
  give(id) {
    if (SAVE.clues[id]) return;
    const c = allClues().find(x => x.id === id);
    if (!c) return;
    SAVE.clues[id] = 1; persist(); SFX.sticker();
    UI.toast(`<span class="tpic">${c.pic}</span> <b>🔎 ¡Nueva pista!</b><br><small>New clue: 🎒 Mis cosas → 🔎</small>`, 2400);
  },
  fresh() { return Object.values(SAVE.clues || {}).filter(v => v === 1).length; },
};
// a finished episode always holds its clues (one may sit on an optional NPC the player skipped)
function grantEpisodeClues(epId) { for (const c of allClues()) if (c.ep === epId && !SAVE.clues[c.id]) SAVE.clues[c.id] = 1; }
// called by loadSave(): new save objects for old saves + clues of episodes finished before this update
function migrateExtras() {
  for (const k of ['clues', 'quests', 'boss', 'diary', 'cards']) if (!SAVE[k] || typeof SAVE[k] !== 'object') SAVE[k] = {};
  for (const id of Object.keys(SAVE.done || {})) if (SAVE.done[id]) grantEpisodeClues(id);
}

// ---------- 🗣️ Tu turno (shadowing): hear the line, say it aloud, hear it again. No microphone. ----------
// A tapped word, 🔊 or 🐢 cuts the line, and Voice then calls onend at once (by design: callers never wait forever).
// So every step checks busy() and waits for silence instead of trusting onend alone. Voice itself is untouched.
const TuTurno = {
  // is a recorded clip or the browser voice playing right now?
  busy() {
    const a = Voice.audio;
    return !!Voice._finish && (!!(a && !a.paused && !a.ended) || ('speechSynthesis' in window && (speechSynthesis.speaking || speechSynthesis.pending)));
  },
  // fn() once nothing has played for ~0.3 s (at most ~12 s: some browsers never report the end of the browser voice)
  quiet(live, fn) {
    let calm = 0, n = 0;
    const tick = () => { if (!live()) return; calm = this.busy() ? 0 : calm + 1; if (calm >= 2 || ++n > 80) fn(); else setTimeout(tick, 150); };
    setTimeout(tick, 150);
  },
  // called by Dialogue instead of Voice.say for a `tu` line; box._line tells whether the dialogue is still on that line
  start(box, es, v, rate) {
    const tok = box._line;
    const live = () => box.isConnected && box._line === tok && box.style.display !== 'none';
    // the pause to repeat: longer for long lines and with 🐢 slow voice on, never shorter in the faster later worlds
    const ms = Math.min(9000, (1600 + es.length * 75) / Math.min(1, (rate || 1) * (SAVE.settings.slow ? 0.75 : 1)));
    const fill = el('div', { class: 'tufill' });
    const msg = el('span', { class: 'tumsg' });
    const strip = el('div', { class: 'tuturno' }, el('span', { class: 'tuic' }, '🗣️'), msg, el('div', { class: 'tubar' }, fill));
    const say = (es2, en2) => { msg.innerHTML = ''; msg.append(UI.richText(es2, null), el('small', { class: 'sub' }, en2)); };
    const phase = p => { window.DBG = Object.assign(window.DBG || {}, { tu: { es, phase: p } }); };
    const old = box.querySelector('.tuturno'); if (old) old.remove();
    // 1. listen (the strip is there from the start, so you know to wait before tapping ▶)
    say('Escucha.', 'Listen.'); box.append(strip); phase('listen');
    Voice.say(es, { v, rate, onend: () => live() && this.quiet(live, you) });
    // 2. your turn: the bar fills while it's quiet and starts again if something plays (🔊, a tapped word)
    function you() {
      strip.className = 'tuturno'; say('¡Tu turno! Repite en voz alta.', 'Your turn: say it aloud.'); phase('you');
      let left = ms;
      fill.style.transition = 'width 100ms linear'; fill.style.width = '0';
      const tick = () => {
        if (!live()) return;
        left = TuTurno.busy() ? ms : left - 100;
        fill.style.width = (100 * (1 - left / ms)) + '%';
        if (left <= 0) again(); else setTimeout(tick, 100);
      };
      setTimeout(tick, 100);
    }
    // 3. the line again; if it was cut, it plays once more after the interruption
    function again() {
      strip.className = 'tuturno again'; say('Escucha otra vez.', 'Listen again.'); phase('again');
      Voice.say(es, { v, rate, onend: () => {
        if (!live()) return;
        if (TuTurno.busy()) { TuTurno.quiet(live, again); return; }
        strip.className = 'tuturno done'; say('¡Muy bien!', 'Well done!'); phase('done');
      } });
    }
  },
};

// ---------- 🎧 Solo audio: replay finished scenes with the text hidden (tap to reveal) ----------
// Dialogue.audioOnly skips input / run / do / clue lines and choice set / pay, so a replay never changes the save.
const Listen = {
  // a world's scenes, read from its episodes' play(): dialogue scripts, or a level's NPC chats played in a row
  scenes(n) {
    const W = WORLDS.find(w => w.n === n); if (!W) return [];
    const out = [];
    for (const ep of W.episodes) {
      const body = ep.play.toString(), st = body.match(/Stage\.set\('(\w+)',\s*\[([^\]]*)\]/);
      const cast = st ? st[2].split(',').map(s => s.trim().replace(/'/g, '')).filter(x => x && x !== 'z') : ['h'];
      const parts = [];
      for (const m of body.matchAll(/(SCRIPTS|LEVELS)\.(\w+)/g)) {
        if (m[1] === 'SCRIPTS' && SCRIPTS[m[2]]) parts.push({ key: m[2], bg: st ? st[1] : 'day', cast });
        if (m[1] === 'LEVELS' && LEVELS[m[2]]) {
          const L = LEVELS[m[2]], bg = L.time === 'night' ? 'night' : 'day';
          for (const [, id, key] of L.npcs || []) if (SCRIPTS[key] && !/amb\d/.test(key) && !/^(vecin|paseante)/.test(id)) parts.push({ key, bg, cast: [id, 'h'] });
        }
      }
      if (parts.length) out.push({ ep: ep.id, es: ep.es, en: ep.en, icon: ep.icon, parts });
    }
    return out;
  },
  lines(scene) {
    const out = [];
    for (const p of scene.parts) { out.push({ stage: [p.bg, p.cast, ''] }); out.push(...SCRIPTS[p.key]); }
    return out;
  },
  play(n, epId) {
    const s = this.scenes(n).find(x => x.ep === epId); if (!s) return;
    UI.clear(); Form.hide(); Perfil.hide(); Voice.stop();
    Episodes.cur = null; Episodes.where = s.es;
    Dialogue.audioOnly = true;
    const x = el('button', { class: 'tb listenx', title: 'Stop', onclick: () => this.stop() }, '✕ Salir');
    $('#dlgroot').append(x); this.x = x;
    window.DBG = Object.assign(window.DBG || {}, { listen: { ep: epId, lines: s.parts.length } });
    Stage.set(s.parts[0].bg, s.parts[0].cast, '');
    Dialogue.run(this.lines(s), () => this.end(true));
  },
  stop() { $('#dlgroot').querySelectorAll('.dlg').forEach(b => b.remove()); Dialogue.active = false; Dialogue.onKey = null; this.end(false); },
  end(all) {
    Dialogue.audioOnly = false; Voice.stop();
    if (this.x) this.x.remove(); this.x = null;
    if (all) UI.toast('🎧 ¡Muy bien!<br><small>Scene finished</small>', 1600);
    Screens.cosas('escucha');
  },
};

// ---------- 🧩 Ordena la frase: hear a sentence, tap the word cards into order ----------
// def: { who, intro, introEn, items: [{ es, en }], end, endEn }
function Ordena(def, done) {
  const p = UI.panel('ordena');
  const top = mgBar('🧩');
  const row = el('div', { class: 'ordrow' }), tray = el('div', { class: 'ordtray' }), foot = el('div', { class: 'small kitfoot' });
  const okb = el('button', { class: 'big ordok', onclick: () => check() }, '✓ ¡Ya!');
  p.append(top.bar, el('div', { class: 'ordwrap' }, el('div', { class: 'small ordhint' }, '👂 Escucha y ordena la frase. (Listen and put the words in order.)'), row, tray, el('div', { class: 'row' }, okb, foot)));
  let i = 0, target = [], placed = [], pool = [], misses = 0, busy = true, finished = false;
  const split = s => T(s).split(/\s+/).filter(Boolean);
  const blur = () => { const r = top.bar.querySelector('.mgtxt .rich'); if (r) { r.classList.add('blur'); r.addEventListener('click', e => { if (r.classList.contains('blur')) { e.stopPropagation(); r.classList.remove('blur'); } }, true); } };
  const unblur = () => { const r = top.bar.querySelector('.mgtxt .rich'); if (r) r.classList.remove('blur'); };
  function draw() {
    row.innerHTML = ''; tray.innerHTML = '';
    if (!placed.length) row.append(el('span', { class: 'small ordempty' }, '…'));
    placed.forEach((c, k) => { const b = el('button', { class: 'ordcard in', 'data-k': String(c.k) }, c.w); b.onclick = () => { if (busy) return; placed.splice(k, 1); pool.push(c); draw(); }; row.append(b); });
    pool.forEach((c, k) => { const b = el('button', { class: 'ordcard', 'data-k': String(c.k) }, c.w); b.onclick = () => { if (busy) return; pool.splice(k, 1); placed.push(c); SFX.coin(); draw(); }; tray.append(b); });
    okb.disabled = busy || pool.length > 0;
    window.DBG = Object.assign(window.DBG || {}, { ord: { target: target.slice(), placed: placed.map(c => c.w), i } });
  }
  function start() {
    const it = def.items[i];
    target = split(it.es); misses = 0; placed = [];
    let cards = target.map((w, k) => ({ k, w }));
    for (let t = 0; t < 8 && cards.length > 1 && cards.every((c, k) => c.w === target[k]); t++) cards = shuffle(cards);
    pool = cards; busy = false;
    foot.textContent = '🧩 ' + (i + 1) + ' / ' + def.items.length;
    top.set(it.es, it.en, def.who); blur(); draw();
  }
  function check() {
    if (busy || finished || pool.length) return;
    const it = def.items[i], got = placed.map(c => c.w);
    if (got.join(' ') === target.join(' ')) {
      busy = true; SFX.good(); row.classList.add('ok'); draw(); unblur();
      top.say(undefined, () => setTimeout(() => {
        row.classList.remove('ok'); i++;
        if (i < def.items.length) start(); else end();
      }, 600));
      return;
    }
    misses++; SFX.soft();
    const j = got.findIndex((w, k) => w !== target[k]);
    pool.push(...placed.splice(j)); row.classList.add('shake'); setTimeout(() => row.classList.remove('shake'), 400);
    draw();
    top.say(misses > 1 ? 0.75 : undefined);   // the sentence again, slower the second time
  }
  function end() {
    if (def.end) { busy = true; draw(); top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 500) }); } else fin();
  }
  function fin() { if (finished) return; finished = true; UI.clear(); done(); }
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(start, 300) }); else setTimeout(start, 300);
  draw();
}

// ---------- ⭐ Escena: hear a line, tap the right thing in a drawn scene ----------
// The language "boss" (def.track = { world }: each right answer brings the hero one step closer to Zeta) and the favour tasks.
// def: { who, bg, board, blur, track, intro, introEn, end, endEn, wrong, wrongEn, scene,
//        rounds: [...] | pool: [...] + pick: n (focusFirst: rounds with your tapped words first),
//        round: { who, say, en, yes, yesEn, scene, item: { pic | cloth: [t, c] }, target, things: [thing] } }
// thing: { id, x, y, ok, pic, size, p (person), clock: [h, m], num, label, bld: { h, c, win } }   (x, y in %)
function doors(num, nums) {   // a street of numbered doors (Rosa's letters, Pablo's bar)
  const all = shuffle([num, ...nums.filter(n => n !== num)]).slice(0, 6);
  return all.map((n, k) => ({ id: 'd' + n, pic: '🚪', num: n, x: 10 + k * 16, y: 62, ok: n === num }));
}
function Escena(def, done) {
  Stage.set(def.bg || 'day', [], def.board || '');
  const p = UI.panel('escena');
  const top = mgBar(def.face || '👂');
  const track = def.track ? el('div', { class: 'etrack' }) : null;
  const scene = el('div', { class: 'escene' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'ewrap' }, track, scene, foot));
  const rounds = def.pool ? focusFirst(def.pool, def.pick || def.pool.length) : def.rounds;
  let r = 0, busy = true, finished = false, misses = 0;
  const who = R => R.who || def.who;
  const blur = () => { if (!def.blur) return; const x = top.bar.querySelector('.mgtxt .rich'); if (x) { x.classList.add('blur'); x.addEventListener('click', e => { if (x.classList.contains('blur')) { e.stopPropagation(); x.classList.remove('blur'); } }, true); } };
  function drawTrack() {
    if (!track) return;
    track.innerHTML = '';
    for (let k = 0; k <= rounds.length; k++) track.append(el('span', { class: 'estep' + (k < r ? ' past' : '') }, k === r ? charInfo('h').e : k === rounds.length ? '🐈' : '·'));
  }
  function render(t) {
    const kids = [];
    if (t.bld) kids.push(el('span', { class: 'ebld', style: `height:${t.bld.h || 8}em;background:${t.bld.c || '#8a6f5c'}` },
      Array.from({ length: Math.max(2, Math.floor((t.bld.h || 8) / 1.5)) * 2 }, () => el('i', { style: `background:${t.bld.win || '#ffe9a8'}` }))));
    if (t.p) kids.push(el('span', { class: 'eperson', html: personSVG(t.p) }));
    if (t.ps) kids.push(el('span', { class: 'egroup' }, t.ps.map(q => el('span', { class: 'eperson', html: personSVG(q) }))));   // a group (W4 ¿Quién lo dice?)
    if (t.sign) { t.sign.forEach(l => countExposure(l)); kids.push(el('span', { class: 'esign' }, t.sign.map((l, i) => el(i ? 'span' : 'b', {}, l)))); }   // a door sign (W4 opening hours)
    if (t.clock) { const c = el('canvas', { width: '120', height: '120', class: 'eclock' }); drawClock(c.getContext('2d'), 60, 60, 50, t.clock[0], t.clock[1]); kids.push(c); }
    if (t.pic) kids.push(el('span', { class: 'epic', style: t.size ? `font-size:${t.size}em` : '' }, t.pic));
    if (t.num != null) kids.push(el('span', { class: 'enum' }, String(t.num)));
    if (t.label) kids.push(el('span', { class: 'elab' }, t.label));
    return kids;
  }
  function round() {
    const R = rounds[r]; busy = false; misses = 0;
    scene.innerHTML = ''; scene.className = 'escene ' + (R.scene || def.scene || '');
    for (const d of R.decor || def.decor || []) scene.append(el('div', { class: 'edecor', style: `left:${d.x}%;top:${d.y}%;font-size:${d.size || 2}em` }, d.pic));
    if (R.item) scene.append(el('div', { class: 'eitem', html: R.item.cloth ? clothSVG(R.item.cloth[0], R.item.cloth[1]) : '' }, R.item.pic || ''));
    R.things.forEach((t, i) => {
      const b = el('button', { class: 'ething' + (t.bld ? ' isbld' : '') + (t.spot ? ' spot' : ''), 'data-i': String(i), style: `left:${t.x}%;top:${t.y}%` + (t.bg ? `;background:${t.bg}` : '') }, render(t));
      b.addEventListener('click', () => tap(i, b));
      scene.append(b);
    });
    foot.textContent = (def.track ? '⭐ ' : '👂 ') + (r + 1) + ' / ' + rounds.length;
    drawTrack();
    window.DBG = Object.assign(window.DBG || {}, { esc: { r, ok: R.things.findIndex(t => isOk(R, t)), n: rounds.length, boss: !!def.track } });
    top.set(R.say, R.en, who(R), { hl: R.hl }); blur();
  }
  const isOk = (R, t) => (R.target ? t.id === R.target : !!t.ok);
  function tap(i, b) {
    if (busy || finished) return;
    const R = rounds[r], t = R.things[i];
    if (isOk(R, t)) {
      busy = true; SFX.good(); b.classList.add('ok'); r++; drawTrack();
      top.set(R.yes || def.yes, R.yesEn || def.yesEn, who(R), { onend: () => setTimeout(() => { if (r < rounds.length) round(); else end(); }, 600) });
      return;
    }
    misses++; SFX.soft(); b.classList.add('shake', 'no'); setTimeout(() => b.classList.remove('shake'), 400);
    const w = R.wrong || def.wrong || 'No, eso no. Escucha otra vez.', wEn = R.wrongEn || def.wrongEn || 'No, not that. Listen again.';
    top.set(w + ' ' + R.say, wEn + ' ' + R.en, who(R), { rate: misses > 1 ? 0.8 : undefined, hl: R.hl });
    if (misses < 2) blur();
  }
  function end() {
    if (def.track && def.track.world) { SAVE.boss[def.track.world] = true; persist(); }
    if (def.end) top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(fin, 500) }); else fin();
  }
  function fin() { if (finished) return; finished = true; UI.clear(); done(); }
  drawTrack();
  if (def.intro) top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(round, 300) }); else setTimeout(round, 300);
}

// ---------- 📮 Favores: small optional favours for the neighbours; they pay euros the first time ----------
// favour: { id, after (episode id), icon, title: [es, en], who, bg, cast, pay, intro: [lines], kits: [kit], thanks: [lines], again: [lines] }
// kit: { kit: 'escena' | 'ordena' | 'barrio', def } | { kit: 'talk', bg, cast, lines }
const Favores = {
  list(n) { const X = extrasOf(n); return (X && X.favores) || []; },
  open(f) { return !f.after || !!SAVE.done[f.after]; },
  done(f) { return !!(SAVE.quests[f.id] && SAVE.quests[f.id].done); },
  pending(n) { return this.list(n).filter(f => this.open(f) && !this.done(f)).length; },
  start(n, id) {
    const f = this.list(n).find(x => x.id === id); if (!f || !this.open(f)) return;
    UI.clear(); Form.hide(); Perfil.hide(); Voice.stop();
    SAVE.world = n; Episodes.cur = f.id; Episodes.where = f.title[0];
    const first = !this.done(f);
    const kits = f.kits.slice();
    const stage = () => Stage.set(f.bg, f.cast || [f.who, 'h'], f.board || '');
    const next = () => {
      const k = kits.shift();
      if (!k) return finish();
      if (k.kit === 'talk') { Stage.set(k.bg || f.bg, k.cast || [f.who, 'h'], ''); Dialogue.run(k.lines, next); }
      else if (k.kit === 'escena') Escena(k.def, () => { stage(); next(); });
      else if (k.kit === 'ordena') { Stage.set(k.bg || f.bg, [], ''); Ordena(k.def, () => { stage(); next(); }); }
      else if (k.kit === 'barrio') PorElBarrio(k.def, () => { stage(); next(); });
      else if (k.kit === 'puesto') Puesto(k.def, () => { stage(); next(); });   // World 6: buy at a stall + pay
    };
    const finish = () => {
      stage();
      Dialogue.run(first ? f.thanks : (f.again || f.thanks), () => {
        const q = SAVE.quests[f.id] || (SAVE.quests[f.id] = { done: false, n: 0 });
        q.n = (q.n || 0) + 1;
        if (!q.done) { q.done = true; SAVE.coins += f.pay; UI.toast('📮 ¡Favor hecho! 💶 +' + f.pay + ' €<br><small>Favour done</small>', 2200); }
        persist(); Perfil.hide(); Screens.favores(n);
      });
    };
    stage();
    Dialogue.run(f.intro, next);
  },
};

// ---------- 📔 Mi diario: your own diary entry, built by choosing (Evaluación final task 15) ----------
// X.diary: { title: [es, en], intro, introEn, slots: [{ id, opts: [{ es, en }] }] }
const Diario = {
  TARGET: [60, 70],
  entry(n) {
    const X = extrasOf(n), d = SAVE.diary[n];
    if (!X || !X.diary || !d) return null;
    const got = X.diary.slots.map(s => (d[s.id] != null ? s.opts[d[s.id]] : null)).filter(Boolean);
    return got.length ? { es: got.map(o => T(o.es)).join(' '), en: got.map(o => T(o.en)).join(' ') } : null;
  },
  full() {
    const parts = WORLDS.map(w => this.entry(w.n)).filter(Boolean);
    const es = parts.map(x => x.es).join(' '), en = parts.map(x => x.en).join(' ');
    return { es, en, words: this.count(es), parts: parts.length };
  },
  count(s) { return stripEmoji(s || '').split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length; },
  build(n, done) {
    const X = extrasOf(n).diary, pick = Object.assign({}, SAVE.diary[n] || {});
    const p = UI.panel('diario');
    const top = mgBar('📔');
    const slots = el('div', { class: 'dslots' }), prev = el('div', { class: 'dprev' }), btns = el('div', { class: 'row' });
    p.append(top.bar, el('div', { class: 'dwrap' }, slots, prev, btns));
    const v = charInfo('h').v;
    const chosen = () => X.slots.map(s => (pick[s.id] != null ? s.opts[pick[s.id]] : null)).filter(Boolean);
    let finished = false;
    function draw() {
      slots.innerHTML = '';
      X.slots.forEach((s, si) => {
        const box = el('div', { class: 'dslot' }, el('span', { class: 'dnum' }, String(si + 1)));
        s.opts.forEach((o, k) => {
          const es = T(o.es), en = T(o.en);
          const b = el('button', { class: 'dopt' + (pick[s.id] === k ? ' on' : ''), 'data-s': s.id, 'data-k': String(k) },
            el('span', { class: 'num' }, String.fromCharCode(97 + k)), UI.richText(es, wordCtx(es, en, 'h')), el('span', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, en));
          b.addEventListener('click', () => { pick[s.id] = k; SFX.coin(); Voice.say(es, { v }); draw(); });
          box.append(b);
        });
        slots.append(box);
      });
      const c = chosen(), es = c.map(o => T(o.es)).join(' '), en = c.map(o => T(o.en)).join(' ');
      prev.innerHTML = '';
      prev.append(el('div', { class: 'dhead' }, '📔 ' + X.title[0], el('small', { class: 'sub' }, X.title[1])),
        c.length ? el('div', { class: 'dtext' }, UI.richText(es, wordCtx(es, en, 'h'))) : el('div', { class: 'small' }, 'Elige una frase en cada línea. (Choose one sentence in each line.)'),
        c.length ? el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, en) : null);
      btns.innerHTML = '';
      const all = c.length === X.slots.length;
      btns.append(
        el('button', { class: 'tb', title: 'Listen', onclick: () => c.length && Voice.say(es, { v }) }, '🔊 Escúchalo'),
        el('button', { class: 'tb en-b', title: 'English', onclick: () => p.querySelectorAll('.en').forEach(x => x.classList.toggle('on')) }, 'EN'),
        el('button', { class: 'big dsave' + (all ? '' : ' off'), onclick: () => save() }, '✓ Guardar', el('small', { class: 'sub' }, 'Save')));
      window.DBG = Object.assign(window.DBG || {}, { diario: { n, slots: X.slots.map(s => ({ id: s.id, n: s.opts.length })), pick: Object.assign({}, pick) } });
    }
    function save() {
      if (finished) return;
      if (chosen().length < X.slots.length) { SFX.soft(); slots.classList.add('shake'); setTimeout(() => slots.classList.remove('shake'), 400); return; }
      finished = true; SAVE.diary[n] = pick; persist(); SFX.good();
      UI.toast('📔 ¡Guardado!<br><small>Saved: 🎒 Mis cosas and 📝 Mis palabras</small>', 2000);
      UI.clear(); done();
    }
    top.set(X.intro, X.introEn, 'n');
    draw();
  },
};

// ---------- every sentence of a world's extras, for WORLDn.texts() / speech() (coverage, glosses, recorded audio) ----------
// Tags: the boss and the diary are on every player's path (no tag); favours, clue notes and postcards are optional ('opt').
function extrasTexts(X) {
  const out = [], add = (t, who, src, tag) => { if (t) out.push(tag ? [t, who, src, tag] : [t, who, src]); };
  const walk = (ls, src, tag) => { for (const L of ls || []) { add(L.es, L.w || 'n', src, tag); for (const o of L.ch || []) { if (o.say !== false) add(o.es, o.who || 'h', src, tag); walk(o.r, src, tag); } } };
  const esc = (d, src, tag) => {
    add(d.intro, d.who, src, tag); add(d.end, d.who, src, tag);
    const rs = d.pool || d.rounds || [], some = d.pool && (d.pick || rs.length) < rs.length;
    for (const R of rs) { add(R.say, R.who || d.who, src, some ? 'opt' : tag); add(R.yes || d.yes, R.who || d.who, src, some ? 'opt' : tag); }
  };
  if (X.boss) esc(X.boss, 'boss');
  if (X.diary) { add(X.diary.intro, 'n', 'diario'); for (const s of X.diary.slots) for (const o of s.opts) add(o.es, 'h', 'diario'); }
  for (const c of X.clues || []) for (const n of c.notes) add(n[0], 'h', 'pista', 'opt');
  for (const c of X.postcards || []) add(c.es, 'h', 'postal', 'opt');
  for (const f of X.favores || []) {
    const src = 'favor:' + f.id;
    walk(f.intro, src, 'opt'); walk(f.thanks, src, 'opt'); walk(f.again, src, 'opt');
    for (const k of f.kits) {
      if (k.kit === 'talk') walk(k.lines, src, 'opt');
      if (k.kit === 'escena') esc(k.def, src, 'opt');
      if (k.kit === 'ordena') { add(k.def.intro, k.def.who, src, 'opt'); add(k.def.end, k.def.who, src, 'opt'); for (const it of k.def.items) add(it.es, k.def.who, src, 'opt'); }
      if (k.kit === 'barrio') for (const R of k.def.rounds) { add(R.say, R.who, src, 'opt'); add(R.yes, R.who, src, 'opt'); }
      if (k.kit === 'puesto') { add(k.def.intro, k.def.who, src, 'opt'); add(k.def.end, k.def.who, src, 'opt'); for (const R of k.def.rounds) { add(R.say, R.who || k.def.who, src, 'opt'); add(R.yes, R.who || k.def.who, src, 'opt'); } for (const it of k.def.items) add(it.label, null, src, 'opt'); }
    }
  }
  return out;
}
// sentences only a kit says (wrong answers): recorded, not counted
function extrasSpeech(X) {
  const out = [];
  const esc = d => { const ws = new Set([d.who, ...(d.pool || d.rounds || []).map(R => R.who).filter(Boolean)]); for (const w of ws) out.push([d.wrong || 'No, eso no. Escucha otra vez.', w]); };
  if (X.boss) esc(X.boss);
  for (const f of X.favores || []) for (const k of f.kits) {
    if (k.kit === 'escena') esc(k.def);
    if (k.kit === 'barrio') for (const R of k.def.rounds) for (const pl of k.def.places) if (pl.id !== R.target) out.push([(k.def.thatIs || 'No, eso es') + ' ' + pl.art + '.', R.who]);
    if (k.kit === 'puesto') for (const R of k.def.rounds) out.push([R.pay != null ? k.def.over : k.def.wrong, R.who || k.def.who]);
  }
  return out;
}
