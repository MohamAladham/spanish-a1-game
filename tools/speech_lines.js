// Lists every sentence the game can say, with the voice profile that says it.
// Usage: node tools/speech_lines.js [--name Mohammed] [--surname García] [--phone 612345678]   (prints JSON)
// The hero fields are what the player types in: lines with a value that isn't listed here fall back to Web Speech.
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = f => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const ctx = { window: { addEventListener() {} }, document: {}, console, localStorage: null };
vm.createContext(ctx);
const files = JSON.parse(fs.readFileSync(path.join(__dirname, 'srclist.json'), 'utf8')).filter(f => !['audio_manifest.js', 'words.js'].includes(f));
vm.runInContext(files.map(src).join('\n') +
  '\n;globalThis.__ = {VOCAB, VOICES, NARR, Voice, CHARS, SCRIPTS, LEVELS, CLASS_A, CLASS_B, WORLD1, WORLDS, GEMS, NATS, JOBS, N_UNITS, LETTER_NAMES, T, charInfo, pickOptions, mkSticker, matchEntries, timePhrase, numWords, digitsWords, spell, SAVE};', ctx);
const G = ctx.__;

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1].split(',') : d; };
const names = arg('name', ['Mohammed']), surnames = arg('surname', ['García']), phones = arg('phone', ['612345678']);

const out = new Map(), shown = [];
// one entry per (voice, sentence); keys must match Voice.clip()
function add(text, v) {
  if (!text) return;
  shown.push(text);
  for (const s of G.Voice.sentences(text)) {
    const key = v + '|' + s.toLowerCase();
    if (!out.has(key)) out.set(key, { key, v, text: s });
  }
}
const word = (w, v = G.NARR) => { const key = v + '|' + w.toLowerCase(); if (!out.has(key)) out.set(key, { key, v, text: w }); };

// every hero the template can describe: him/her, each nationality, job, age, and the listed names
function heroes(tpl) {
  const dims = [['g', ['m', 'f']]];
  if (/\{(nat|from)\}/.test(tpl)) dims.push(['nat', G.NATS.map((_, i) => i)]);
  if (/\{job\}/.test(tpl)) dims.push(['job', G.JOBS.map((_, i) => i)]);
  if (/\{age/.test(tpl)) dims.push(['age', Array.from({ length: 75 }, (_, i) => i + 16)]);
  if (/\{(name|spellName)\}/.test(tpl)) dims.push(['name', names]);
  if (/\{(surname|spellSurname)\}/.test(tpl)) dims.push(['surname', surnames]);
  if (/\{phone/.test(tpl)) dims.push(['phone', phones]);
  let all = [{}];
  for (const [k, vals] of dims) all = all.flatMap(h => vals.map(x => Object.assign({}, h, { [k]: x })));
  return all;
}
const base = { name: '', g: 'm', nat: null, job: null, surname: '', age: 31, phone: '', email: '' };
function addT(tpl, who) {
  for (const h of heroes(tpl)) {
    G.SAVE.hero = Object.assign({}, base, h);
    add(G.T(tpl), typeof who === 'string' && !VOICE_IDS.has(who) ? G.charInfo(who).v : who);
  }
}
const VOICE_IDS = new Set(Object.keys(G.VOICES));

function walk(lines) {
  for (const L of lines) {
    if (L.es) addT(L.es, L.w || 'n');
    if (L.pick) for (const g of ['m', 'f']) { G.SAVE.hero = Object.assign({}, base, { g }); for (const o of G.pickOptions(L.pick)) add(o.es, G.charInfo('h').v); }
    for (const o of L.ch || []) { if (o.say !== false) addT(o.es, o.who || 'h'); if (o.r) walk(o.r); }
  }
}
for (const v of Object.values(G.SCRIPTS)) walk(v);
for (const L of Object.values(G.LEVELS)) {
  walk(L.intro || []); addT(L.exitMsg, 'n');
  for (const s of L.signs || []) addT(s[1], 'n');
  for (const s of L.stickers || []) add(G.mkSticker(0, 0, s[2]).say, G.NARR);
  for (const q of L.q || []) if (q[2] !== 'coin' && q[2] !== 'paraguas') add(G.mkSticker(0, 0, q[2]).say, G.NARR);
}
addT('¿Y Zeta? Habla con la gente.', 'n');
add('¡Miau!', G.CHARS.z.v);
add('¡Ay! Otra vez.', G.NARR);

// screens
for (const s of ['¡Hola! ¿Dónde está Zeta?', 'Él', 'Ella', 'Hola, me llamo Zeta. ¿Y tú?']) add(s, G.NARR);
for (const w of G.WORLDS) { add(w.es, G.NARR); for (const ep of w.episodes) add(ep.es, G.NARR); }
for (const g of Object.values(G.GEMS)) for (const m of g.matchAll(/<i>(.*?)<\/i>/g)) add(m[1], G.NARR);
// World 2+: mini-game sentences and ambient small talk, from each world's texts() / ambient()
for (const w of G.WORLDS) {
  for (const [t, who] of (w.texts ? w.texts() : [])) if (who) addT(t, who === 'n' ? G.NARR : who); else shown.push(G.T(t));  // on-screen only: its words can still be tapped
  for (const [t, whos] of (w.ambient ? w.ambient() : [])) for (const who of whos) addT(t, who);
  for (const [t, who] of (w.speech ? w.speech() : [])) addT(t, who === 'n' ? G.NARR : who);   // spoken only (wrong-answer lines, totals): not counted as content
}

// Deletrea (Carmen): letters, each word spelled, the player's name
const carmen = G.CHARS.carmen.v;
for (const l of Object.values(G.LETTER_NAMES)) { add(l, carmen); add('Esa es la ' + l + '.', carmen); }
for (const w of ['ZETA', 'HOLA', 'CITA', 'RELOJ', 'MADRID', 'GRACIAS', ...names.map(n => n.toUpperCase())]) add(G.spell(w) + '. ¡' + w + '!', carmen);
// La torre: every time on a 5-minute clock
for (let h = 1; h <= 12; h++) for (let m = 0; m < 60; m += 5) add('¿Qué hora es? ¡Ring! Esa hora no. ' + G.timePhrase(h, m), G.NARR);
// ¿Quién es? (Elena describes, the classmate answers)
const elena = G.CHARS.elena.v;
for (const p of [...G.CLASS_A, ...G.CLASS_B]) { add('No, no. Escucha otra vez. ' + p.desc, elena); add('¡Sí! ' + p.intro, p.v); }
// Bingo
add('¡Vamos a jugar al bingo! ¡Bingo! ¡Muy bien!', elena);
for (let n = 1; n <= 100; n++) { add('¡El ' + G.numWords(n) + '!', elena); add('No, el ' + G.numWords(n) + ' no.', elena); }
// Teléfono
add('El teléfono del bar es el ' + G.digitsWords('915247803') + '.', 'elvira_hi');
for (const d of G.N_UNITS.slice(0, 10)) add('No es el ' + d + '. Es el ' + d + '.', G.NARR);

// single letters / digits, so any spelled name or typed phone number can be pieced together
for (const v of new Set([G.NARR, carmen, 'alvaro', 'ximena'])) {
  for (const l of Object.values(G.LETTER_NAMES)) word(l, v);
  for (const d of G.N_UNITS.slice(0, 10)) word(d, v);
}
for (const v of ['alvaro', 'ximena']) word('Es el', v);  // "Es el {phoneW}."

// album cards a player can unlock
const seen = new Set(shown.flatMap(t => G.matchEntries(t)));
const maxU = Math.max(...G.WORLDS.map(w => w.unit));
for (const e of G.VOCAB) if ((e.u >= 1 && e.u <= maxU) || seen.has(e.id)) add(e.es.replace(/\s*\/\s*/g, ', ').replace(/[()]/g, ''), G.NARR);

// every word on screen can be tapped
const extra = ['Escucha la letra y cógela.', '¡Vamos a jugar al bingo! Escucha los números.', 'Nombre · Apellido · Nacionalidad · Edad · Profesión · Teléfono · Correo electrónico · Domicilio'];
for (const t of [...shown, ...extra]) for (const m of G.Voice.sentences(t).join(' ').matchAll(/[\p{L}\d]+(?:['’][\p{L}]+)?/gu)) word(m[0]);

process.stdout.write(JSON.stringify({ voices: G.VOICES, lines: [...out.values()] }, null, 1));
