// ===== kits9.js: La Gran Gymkhana (World 9) — the passport, prueba 15 (read your diary aloud) and «Repite la Gymkhana». =====
// All Spanish comes from the world file (W9_PASAPORTE, W9_EXAMEN, the diary options of Worlds 1–8). Every kit calls done()
// exactly once. Mistakes never cost anything. CSS prefix .gy*.
'use strict';

// ---------- 🛂 Pasaporte: 15 boxes, one stamp per prueba, and the teams' scoreboard ----------
// show(0, done) = the empty passport (Elena's intro); show(k, done) = stamp prueba k (saved in SAVE.gym.stamps).
const Pasaporte = {
  show(k, done) {
    const P = W9_PASAPORTE;
    if (k > 0) { SAVE.gym.stamps[k] = 1; persist(); SFX.good(); }
    const p = UI.panel('pasaporte');
    const top = mgBar('🛂');
    const grid = el('div', { class: 'gygrid' });
    P.pruebas.forEach(([es, en], i) => {
      const n = i + 1, got = !!SAVE.gym.stamps[n] || (k > 0 && n <= k);
      grid.append(el('div', { class: 'gybox' + (got ? ' got' : '') + (n === k ? ' new' : ''), 'data-k': String(n) },
        el('span', { class: 'gyn' }, String(n)), el('span', { class: 'gyname' }, es), el('small', { class: 'gyen' }, en),
        got ? el('span', { class: 'gystamp' }, '🐈') : null));
    });
    const score = P.marcador(k);
    const board = el('div', { class: 'gyscore' }, P.equipos.map(([ic, name], i) => el('span', { class: 'gyteam' + (i === 0 ? ' me' : '') }, ic + ' ' + name + ' · ' + score[i])));
    let finished = false;
    const go = el('button', { class: 'big gygo', onclick: () => { if (finished) return; finished = true; Voice.stop(); UI.clear(); done(); } }, '✓ ¡Seguimos!', el('small', { class: 'sub' }, 'Go on'));
    p.append(top.bar, el('div', { class: 'gywrap' }, grid, board, go));
    if (k > 0) { const s = P.sello(k); top.set(s.es, s.en, 'elena'); } else top.set(P.intro, P.introEn, 'elena');
    countExposure(P.pruebas.map(x => x[0]).join(' · ')); persist();
    kitDbg({ gy: { k, stamps: Object.keys(SAVE.gym.stamps).length } });
  },
};

// ---------- Gymkhana: prueba 15 «Mi vida en España» + the exam mode ----------
const Gymkhana = {
  // the worlds whose diary the text is made of (Worlds 1–8)
  diaryWorlds() { return WORLDS.filter(w => w.extras && w.extras.diary); },
  // Prueba 15: fill any empty diary line first, then read the whole text aloud line by line (🗣️ Tu turno), then the word count.
  leer(done) {
    const missing = this.diaryWorlds().filter(w => !SAVE.diary[w.n] || Object.keys(SAVE.diary[w.n]).length < w.extras.diary.slots.length).map(w => w.n);
    const next = () => {
      const n = missing.shift();
      if (n == null) return this.texto(done);
      UI.toast('📔 Mundo ' + n + ': falta tu diario.<br><small>World ' + n + ': your diary line is missing.</small>', 2200);
      Diario.build(n, next);
    };
    next();
  },
  lines() {
    const out = [];
    for (const w of this.diaryWorlds()) {
      const X = w.extras.diary, d = SAVE.diary[w.n] || {};
      for (const s of X.slots) if (d[s.id] != null) { const o = s.opts[d[s.id]]; out.push({ w: 'h', es: o.es, en: o.en, tu: 1 }); }
    }
    return out;
  },
  // the whole text on a card (count + ✓), then the reading, then the count again
  texto(done) {
    const F = Diario.full(), [lo, hi] = Diario.TARGET, ok = F.words >= lo && F.words <= hi;
    const p = UI.panel('leer');
    const top = mgBar('📔');
    let finished = false;
    const start = el('button', { class: 'big gygo', onclick: () => {
      if (finished) return; finished = true; Voice.stop(); UI.clear();
      kitDbg({ leer: { phase: 'read', words: F.words } });
      Dialogue.run(this.lines(), () => this.fin(F, done));
    } }, '🗣️ ¡A leer!', el('small', { class: 'sub' }, 'Read it aloud'));
    p.append(top.bar, el('div', { class: 'gywrap' },
      el('div', { class: 'dcard' }, el('div', { class: 'dhead' }, '📔 Mi vida en España', el('small', { class: 'sub' }, 'Your text from Worlds 1–8')),
        el('div', { class: 'dtext' }, UI.richText(F.es, wordCtx(F.es, F.en, 'h', { where: 'Mi diario' }))),
        el('div', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, F.en),
        el('span', { class: 'dcount' + (ok ? ' okc' : '') }, F.words + ' / ' + lo + '–' + hi + ' palabras')), start));
    top.set(W9_LEER.intro, W9_LEER.introEn, W9_LEER.who);
    kitDbg({ leer: { phase: 'card', words: F.words } });
  },
  fin(F, done) {
    const [lo, hi] = Diario.TARGET, ok = F.words >= lo && F.words <= hi;
    const p = UI.panel('leer');
    const top = mgBar('📔');
    let finished = false;
    p.append(top.bar, el('div', { class: 'gywrap' },
      el('div', { class: 'gycount' + (ok ? ' okc' : '') }, (ok ? '✓ ' : '') + F.words + ' palabras'),
      el('button', { class: 'big gygo', onclick: () => { if (finished) return; finished = true; Voice.stop(); UI.clear(); done(); } }, '✓ ¡Hecho!', el('small', { class: 'sub' }, 'Done'))));
    const L = W9_LEER.fin(F.words, ok); top.set(L[0], L[1], W9_LEER.who);
    kitDbg({ leer: { phase: 'done', words: F.words, ok } });
  },

  // 🏆 «Repite la Gymkhana»: the 15 pruebas in a row, English off, rounds shuffled; a mistake (SFX.soft) marks the task ↻.
  examen() {
    UI.clear(); Form.hide(); Perfil.hide(); Voice.stop();
    SAVE.world = 9; Episodes.cur = null; Episodes.where = 'La Gran Gymkhana';
    const showEN = SAVE.settings.showEN; SAVE.settings.showEN = false;
    const soft = SFX.soft, res = [];
    let miss = 0;
    SFX.soft = function () { miss++; return soft.apply(this, arguments); };
    const list = W9_EXAMEN.slice();
    const next = () => {
      const t = list.shift();
      if (!t) { SFX.soft = soft; SAVE.settings.showEN = showEN; return this.resultado(res); }
      miss = 0;
      const name = W9_PRUEBAS[t.k - 1][0];
      UI.toast('🏆 ' + t.k + ' / 15 · ' + name, 1600);
      kitDbg({ gyx: { k: t.k, phase: 'run' } });
      t.run(() => { res.push({ k: t.k, ok: miss === 0 }); UI.clear(); setTimeout(next, 300); });
    };
    next();
  },
  resultado(res) {
    const ok = res.filter(r => r.ok).map(r => r.k), redo = res.filter(r => !r.ok).map(r => r.k);
    SAVE.gym.runs.push({ day: today(), ok, redo });
    if (SAVE.gym.runs.length > 10) SAVE.gym.runs = SAVE.gym.runs.slice(-10);
    // the units of the tasks that needed a repeat (task 15 is the diary: no unit of its own)
    const units = [...new Set(redo.filter(k => k < 15).flatMap(k => W9_PRUEBAS[k - 1][2]))].sort((a, b) => a - b);
    const pushed = this.repasar(units);
    persist();
    Game.setScene(MapBG);
    const p = UI.panel('gyres');
    p.append(el('div', { class: 'maphead' }, el('div', {}, el('h2', {}, '🏆 Repite la Gymkhana'), el('div', { class: 'en on' }, ok.length + ' / ' + res.length + ' at the first try')),
      el('button', { class: 'xbtn', title: 'Close', onclick: () => Screens.cosas('gymkhana') }, '✕')));
    const list = el('div', { class: 'gyreslist' });
    for (const r of res) {
      const [es, en] = W9_PRUEBAS[r.k - 1];
      list.append(el('div', { class: 'gyresrow' + (r.ok ? ' ok' : ' redo'), 'data-k': String(r.k) }, el('b', {}, (r.ok ? '✓ ' : '↻ ') + r.k + ' · ' + es), el('small', { class: 'sub' }, en)));
    }
    p.append(list);
    if (units.length) {
      p.append(el('div', { class: 'gyrep' }, el('b', {}, '📚 Para repasar'), el('small', { class: 'sub' }, 'To review: the gem of each unit, and ' + pushed + ' of its words are in today\'s 🔁 Repaso.'),
        el('div', { class: 'row' }, units.map(u => el('button', { class: 'tb', onclick: () => Screens.gem(u) }, '💎 Gema ' + u)))));
    } else p.append(el('div', { class: 'gyrep' }, el('b', {}, '🌟 ¡Todo a la primera!'), el('small', { class: 'sub' }, 'Everything at the first try.')));
    p.append(el('button', { class: 'big', onclick: () => Screens.cosas('gymkhana') }, '✓ Vale'));
    kitDbg({ gyx: { phase: 'end', ok, redo, units, pushed } });
  },
  // the words of the weak units come back today: met core words, fewest meetings first, 8 per unit, never a "learned" one
  repasar(units) {
    let n = 0;
    for (const u of units) {
      const words = VOCAB.filter(v => v.u === u && v.core && SAVE.exp[v.id]).sort((a, b) => (SAVE.exp[a.id] || 0) - (SAVE.exp[b.id] || 0));
      let k = 0;
      for (const v of words) {
        if (k >= 8) break;
        const key = 'v' + v.id, it = SAVE.review.items[key];
        if (it && it.b >= LEARNED_BOX) continue;
        reviewSet(key, it ? Math.min(it.b, 1) : 0, 0); k++; n++;
      }
    }
    return n;
  },
};

if (typeof document !== 'undefined' && document.head && document.createElement) {
  const st = document.createElement('style');
  st.textContent = `
.panel.pasaporte, .panel.leer { justify-content: flex-start; padding-top: 4.6em; gap: .4em; }
.gywrap { display: flex; flex-direction: column; align-items: center; gap: .5em; width: 94%; max-width: 54em; min-height: 0; background: rgba(255,248,234,.92); border-radius: .7em; padding: .5em; }
.gygrid { display: grid; grid-template-columns: repeat(5, 1fr); gap: .35em; width: 100%; }
.gybox { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 3.6em; padding: .25em .2em; background: #fffaf0; border: .14em dashed #c9a074; border-radius: .5em; text-align: center; line-height: 1.1; }
.gybox .gyn { position: absolute; left: .3em; top: .15em; font-size: .7em; color: #a08060; font-weight: 800; }
.gybox .gyname { font-size: .78em; font-weight: 700; }
.gybox .gyen { font-size: .6em; color: #8a7a6a; }
.gybox.got { border-style: solid; border-color: var(--teal); background: #e8f8f5; }
.gybox .gystamp { position: absolute; right: .2em; bottom: .1em; font-size: 1.3em; transform: rotate(-14deg); opacity: .9; }
.gybox.new .gystamp { animation: gystamp .7s ease-out; }
@keyframes gystamp { 0% { transform: scale(3) rotate(-30deg); opacity: 0; } 60% { transform: scale(.9) rotate(-10deg); opacity: 1; } 100% { transform: scale(1) rotate(-14deg); } }
.gyscore { display: flex; flex-wrap: wrap; justify-content: center; gap: .3em .8em; font-size: .78em; }
.gyteam { padding: .1em .5em; background: rgba(255,255,255,.8); border-radius: 1em; }
.gyteam.me { background: #fdebd0; font-weight: 800; }
.gycount { font-size: 2.4em; font-weight: 800; color: #a04000; }
.gycount.okc { color: var(--teal); }
.gyreslist { display: grid; grid-template-columns: repeat(3, 1fr); gap: .3em; width: 100%; max-width: 54em; }
.gyresrow { display: flex; flex-direction: column; padding: .3em .5em; border-radius: .5em; background: #e8f8f5; font-size: .8em; }
.gyresrow.redo { background: #fdebd0; }
.gyrep { display: flex; flex-direction: column; align-items: center; gap: .3em; }
.gypass { display: flex; flex-direction: column; gap: .5em; align-items: center; }
@media (max-width: 700px) { .gygrid { grid-template-columns: repeat(3, 1fr); } .gyreslist { grid-template-columns: 1fr 1fr; } }`;
  document.head.append(st);
}
