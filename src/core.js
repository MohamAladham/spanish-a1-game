// ===== core.js: storage, voice, words, templates =====
'use strict';

// ---------- save ----------
const SAVE_KEY = 'zeta-a1-save-v1';
const DEFAULT_SAVE = () => ({
  hero: { name: '', g: 'm', nat: null, job: null, surname: '', age: 31, phone: '', email: '' },
  exp: {},        // vocab id -> times met in context
  look: {},       // token -> times tapped for English (kept for old saves; SAVE.words has the details)
  words: {},      // lowercase word -> { w, en, n, ok, first, last, ctx: [{ es, en, who, where, wid?, v?, face? }] }
  done: {},       // episode id -> true
  coins: 0,
  gems: {},       // world -> true
  world: 1,       // world shown on the map
  outfit: null,   // World 3: clothes bought in the shop { top, bottom, shoes, acc: { id, t, c } }
  insta: null,    // World 3: the hero's Instagram profile { mail, full, birth, pass, user, photo, bio, likes, done }
  clues: {},      // 🔎 clue id -> 1 (new) | 2 (seen in the notebook)
  quests: {},     // 📮 favour id -> { done: true, n: times played }
  boss: {},       // world -> true once its language "boss" is won
  diary: {},      // 📔 world -> { slotId: option index } (Mi diario)
  cards: {},      // 🗺️ postcard id -> 1 once seen
  gym: { stamps: {}, runs: [] },   // 🏆 World 9: passport stamps (prueba k -> 1) and «Repite la Gymkhana» runs { day, ok: [k], redo: [k] }
  // 🔁 Repaso del día (spaced repetition). items: key ('v' + album id, or 'w:' + tapped word) -> { b: box 0–5, due, last: day numbers, seen, miss }
  review: { v: 1, items: {}, days: {} },   // days: 'YYYY-MM-DD' -> { n: cards answered, nu: new album words, ok: 👍 }
  settings: { rate: 0.95, slow: false, showEN: false, tu: true },   // tu = 🗣️ Tu turno (shadowing) on chosen lines
});
let SAVE = DEFAULT_SAVE();
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const old = JSON.parse(raw);
      SAVE = Object.assign(DEFAULT_SAVE(), old);
      SAVE.settings = Object.assign(DEFAULT_SAVE().settings, old.settings || {});   // new settings keys get defaults too
    }
  } catch (e) { /* storage blocked: play without saving */ }
  // review is nested too: an old or partial one keeps what it has and gets the missing parts
  const R = SAVE.review && typeof SAVE.review === 'object' ? SAVE.review : {};
  SAVE.review = Object.assign(DEFAULT_SAVE().review, R);
  for (const k of ['items', 'days']) if (!SAVE.review[k] || typeof SAVE.review[k] !== 'object') SAVE.review[k] = {};
  // gym (World 9) is nested too: old saves get it empty
  const G = SAVE.gym && typeof SAVE.gym === 'object' ? SAVE.gym : {};
  SAVE.gym = { stamps: G.stamps && typeof G.stamps === 'object' ? G.stamps : {}, runs: Array.isArray(G.runs) ? G.runs : [] };
  try { migrateWords(); } catch (e) {}
  try { migrateReview(); } catch (e) {}
  try { if (typeof migrateExtras === 'function') migrateExtras(); } catch (e) {}
}
function persist() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); } catch (e) {}
}

// ---------- worlds: each src/worlds/wN.js pushes { n, unit, es, en, episodes } ----------
const WORLDS = [];
const worldOf = id => WORLDS.find(w => w.episodes.some(e => e.id === id));
// a world opens once the last episode of the world before it is done
function worldOpen(n) { const prev = WORLDS.find(w => w.n === n - 1); return n === 1 || !!(prev && SAVE.done[prev.episodes[prev.episodes.length - 1].id]); }

// ---------- text helpers ----------
const EMOJI_RE = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}‍️]/gu;
function stripEmoji(s) { return s.replace(EMOJI_RE, '').replace(/\s+/g, ' ').trim(); }
function tokens(s) {
  return stripEmoji(s).toLowerCase()
    .replace(/[¡!¿?.,;:«»"“”()…\-–—]/g, ' ')
    .split(/\s+/).filter(Boolean);
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

// ---------- numbers in words ----------
const N_UNITS = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte','veintiuno','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const N_TENS = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
// apocope=true for a masculine noun after it: "veintiún años", "treinta y un años"
function numWords(n, apocope) {
  let w;
  if (n === 100) w = 'cien';
  else if (n < 30) w = N_UNITS[n];
  else { const t = Math.floor(n / 10) * 10, u = n % 10; w = N_TENS[t] + (u ? ' y ' + N_UNITS[u] : ''); }
  if (apocope) w = w.replace(/veintiuno$/, 'veintiún').replace(/ y uno$/, ' y un').replace(/^uno$/, 'un');
  return w;
}
function digitsWords(d) { return d.split('').filter(c => /\d/.test(c)).map(c => N_UNITS[+c]).join(', '); }

// ---------- alphabet ----------
const LETTER_NAMES = { a:'a', b:'be', c:'ce', d:'de', e:'e', f:'efe', g:'ge', h:'hache', i:'i', j:'jota', k:'ka', l:'ele', m:'eme', n:'ene', 'ñ':'eñe', o:'o', p:'pe', q:'cu', r:'erre', s:'ese', t:'te', u:'u', v:'uve', w:'uve doble', x:'equis', y:'i griega', z:'zeta' };
function spell(word) {
  const n = word.toLowerCase().normalize('NFD').replace(/[̀-̂̄-ͯ]/g, '').normalize('NFC');
  return n.split('').filter(c => LETTER_NAMES[c]).map(c => LETTER_NAMES[c]).join(', ');
}

// ---------- hero data ----------
const NATS = [
  { m: 'palestino', f: 'palestina', flag: '🇵🇸', from: 'Palestina', en: 'Palestinian' },
  { m: 'marroquí', f: 'marroquí', flag: '🇲🇦', from: 'Marruecos', en: 'Moroccan' },
  { m: 'español', f: 'española', flag: '🇪🇸', from: 'España', en: 'Spanish' },
  { m: 'colombiano', f: 'colombiana', flag: '🇨🇴', from: 'Colombia', en: 'Colombian' },
  { m: 'ucraniano', f: 'ucraniana', flag: '🇺🇦', from: 'Ucrania', en: 'Ukrainian' },
  { m: 'senegalés', f: 'senegalesa', flag: '🇸🇳', from: 'Senegal', en: 'Senegalese' },
  { m: 'pakistaní', f: 'pakistaní', flag: '🇵🇰', from: 'Pakistán', en: 'Pakistani' },
  { m: 'chino', f: 'china', flag: '🇨🇳', from: 'China', en: 'Chinese' },
];
const JOBS = [
  { m: 'informático', f: 'informática', pic: '🧑‍💻', en: 'IT worker' },
  { m: 'profesor', f: 'profesora', pic: '🧑‍🏫', en: 'teacher' },
  { m: 'médico', f: 'médica', pic: '🧑‍⚕️', en: 'doctor' },
  { m: 'enfermero', f: 'enfermera', pic: '💉', en: 'nurse' },
  { m: 'cocinero', f: 'cocinera', pic: '🧑‍🍳', en: 'cook' },
  { m: 'camarero', f: 'camarera', pic: '🤵', en: 'waiter' },
  { m: 'abogado', f: 'abogada', pic: '⚖️', en: 'lawyer' },
  { m: 'estudiante', f: 'estudiante', pic: '🧑‍🎓', en: 'student' },
];

// ---------- templates ----------
// {name} {surname} {nat} {from} {job} {age} {ageW} {spellName} {spellSurname} {phoneW} {email} {o|a}
function T(s) {
  const h = SAVE.hero, g = h.g;
  const nat = h.nat != null ? NATS[h.nat] : NATS[0];
  const job = h.job != null ? JOBS[h.job] : JOBS[0];
  return s
    .replace(/\{([^{}|]*)\|([^{}|]*)\}/g, (_, m, f) => (g === 'f' ? f : m))
    .replace(/\{name\}/g, h.name || 'Mohammed')
    .replace(/\{surname\}/g, h.surname || 'García')
    .replace(/\{nat\}/g, nat[g])
    .replace(/\{from\}/g, nat.from)
    .replace(/\{job\}/g, job[g])
    .replace(/\{jobEn\}/g, job.en).replace(/\{natEn\}/g, nat.en)   // for `en` lines only
    .replace(/\{age\}/g, String(h.age))
    .replace(/\{ageW\}/g, numWords(h.age, true))
    .replace(/\{spellName\}/g, spell(h.name || 'Mohammed'))
    .replace(/\{spellSurname\}/g, spell(h.surname || 'García'))
    .replace(/\{phone\}/g, (h.phone || '612345678').replace(/(\d{3})(?=\d)/g, '$1 '))
    .replace(/\{phoneW\}/g, digitsWords(h.phone || '612345678'))
    .replace(/\{email\}/g, h.email || 'hola@correo.es');
}

// ---------- vocabulary matching (shared with tools/coverage.js) ----------
let FORM_INDEX = null; // first token -> [{id, toks}]
function buildIndex() {
  FORM_INDEX = new Map();
  for (const e of VOCAB) for (const f of e.forms) {
    const toks = tokens(f); if (!toks.length) continue;
    if (!FORM_INDEX.has(toks[0])) FORM_INDEX.set(toks[0], []);
    FORM_INDEX.get(toks[0]).push({ id: e.id, toks });
  }
}
function matchEntries(text) {
  if (!FORM_INDEX) buildIndex();
  const t = tokens(text), found = new Set();
  for (let i = 0; i < t.length; i++) {
    const c = FORM_INDEX.get(t[i]); if (!c) continue;
    for (const f of c) {
      let ok = true;
      for (let k = 1; k < f.toks.length; k++) if (i + k >= t.length || (f.toks[k] !== '*' && t[i + k] !== f.toks[k])) { ok = false; break; }   // '*' = any one word (World 8: más * que)
      if (ok) found.add(f.id);
    }
  }
  return [...found];
}
function countExposure(text) {
  for (const id of matchEntries(text)) SAVE.exp[id] = (SAVE.exp[id] || 0) + 1;
}

// word -> English for tap-to-gloss
function glossFor(tok) {
  const t = tok.toLowerCase();
  if (GLOSS[t]) return GLOSS[t];
  if (!FORM_INDEX) buildIndex();
  const c = FORM_INDEX.get(t);
  if (c) { const one = c.find(f => f.toks.length === 1); if (one) return VOCAB[one.id].en; }
  return null;
}

// ---------- my words: every word tapped for English, with the sentence it was in ----------
const LETTER_WORDS = new Set(Object.values(LETTER_NAMES));
// "eme, o, hache, a, eme…": a name spelled letter by letter
function isSpelling(es) {
  const parts = stripEmoji(es || '').toLowerCase().replace(/[.!?¡¿…]/g, '').split(/,\s*/);
  return parts.filter(x => LETTER_WORDS.has(x.trim())).length >= 3;
}
// proper names, the hero's own name, numbers in digits and letter names are not "words to learn"
function skipWord(word, ctx) {
  const k = String(word || '').toLowerCase();
  if (!/\p{L}/u.test(k) || k === 'zeta') return true;
  const g = glossFor(k) || '';
  if (/^\(name/.test(g)) return true;
  const h = SAVE.hero || {};
  if ([h.name, h.surname].some(n => n && n.toLowerCase().split(/[\s-]+/).includes(k))) return true;
  if (LETTER_WORDS.has(k) && (/^the letter/.test(g) || (ctx && isSpelling(ctx.es)))) return true;
  return false;
}
// old saves only have SAVE.look (word -> taps): copy those into SAVE.words, without a sentence
function migrateWords() {
  if (!SAVE.words || typeof SAVE.words !== 'object') SAVE.words = {};
  for (const [k, n] of Object.entries(SAVE.look || {})) {
    if (SAVE.words[k] || skipWord(k)) continue;
    SAVE.words[k] = { w: k, en: glossFor(k) || '', n: +n || 1, ok: 0, first: 0, last: 0, ctx: [] };
  }
}
// ctx: { es, en, who, where } (+ wid = CHARS id, v = voice profile, face) of the sentence the word was in
function recordWord(word, ctx) {
  if (!word || skipWord(word, ctx)) return null;
  if (!SAVE.words) SAVE.words = {};
  const k = word.toLowerCase(), now = Date.now();
  const e = SAVE.words[k] || (SAVE.words[k] = { w: word, en: '', n: 0, ok: 0, first: now, last: now, ctx: [] });
  if (word === k) e.w = word;           // prefer the lowercase spelling once it has been seen
  e.en = glossFor(k) || e.en || '';
  e.n = (e.n || 0) + 1; e.last = now; if (!e.first) e.first = now;
  if ((e.ok || 0) >= 2) e.ok = 1;         // (legacy field of the old Repaso: kept, no longer read)
  reviewTapped(k);                        // you needed the English: the word is due today
  if (!Array.isArray(e.ctx)) e.ctx = [];
  if (ctx && ctx.es) {
    const c = { es: ctx.es, en: ctx.en || '', who: ctx.who || '', where: ctx.where || '' };
    for (const f of ['wid', 'v', 'face']) if (ctx[f]) c[f] = ctx[f];
    e.ctx = [c, ...e.ctx.filter(x => x.es !== c.es)].slice(0, 3);   // max 3 different sentences, newest first
  }
  return e;
}
function wordList() { return Object.entries(SAVE.words || {}).map(([key, e]) => Object.assign({ key, n: 0, ok: 0, ctx: [] }, e)); }
// Words to bring back in later worlds' dialogue (ambient lines, favours): words DUE for review first (most overdue),
// then the lowest box, then the most taps. Learned words that aren't due are left out.
// Each: { key (lowercase word: the tapped spelling, or the album entry), w, en, n (taps), b, due, tapped, item, vid? (album id) }.
// Test a line with focusHit(): album items match every form (tengo, tienes → tener).
function getFocusWords(n = 8) {
  const t = today(), taps = tapsByItem();
  return Object.entries(SAVE.review.items).map(([k, it]) => reviewInfo(k, it, taps))
    .filter(x => x && (x.due <= t || x.b < LEARNED_BOX))
    .sort((a, b) => (b.due <= t) - (a.due <= t) || (a.due <= t ? a.due - b.due : 0) || a.b - b.b || b.n - a.n)
    .slice(0, n);
}
// the focus word that `text` contains, as the lowercase token to highlight (UI.richText hl), or null
function focusHit(text, focus) {
  const t = tokens(text); let ids = null;
  for (const f of focus || []) {
    if (f.vid == null) { if (t.includes(f.key)) return f.key; continue; }
    ids = ids || matchEntries(text);
    if (ids.includes(f.vid)) return hlToken(text, f.vid);
  }
  return null;
}
// the first token of `text` where one of the album entry's forms starts
function hlToken(text, vid) {
  const t = tokens(text);
  for (const f of VOCAB[vid].forms) {
    const ft = tokens(f); if (!ft.length) continue;
    for (let i = 0; i + ft.length <= t.length; i++) if (ft.every((x, k) => t[i + k] === x)) return t[i];
  }
  return null;
}
// Candidates [{ es, ... }] with the ones that hold a focus word first (each gets hl = that word), the rest shuffled.
// Favours use it to pick which neighbour, item or place to ask about.
function focusFirst(cands, n) {
  const focus = getFocusWords(8);
  const sc = shuffle(cands).map(c => { const hit = focusHit(T(c.es || c.say || ''), focus); return Object.assign({}, c, hit ? { hl: hit } : {}); });
  sc.sort((a, b) => (b.hl ? 1 : 0) - (a.hl ? 1 : 0));
  return n ? sc.slice(0, n) : sc;
}

// ---------- spaced repetition: every word you met comes back after 1, 3, 7, 21 and 60 days ----------
// 👍 moves a word up one box; 🤔 puts it back in box 0 (due tomorrow). Nothing is ever deleted, and mistakes cost nothing.
const REVIEW_DAYS = [1, 3, 7, 21, 60];   // 👍 in box b → box b+1, back in REVIEW_DAYS[b] days (box 5: every 60 days)
const LEARNED_BOX = 4;                    // "learned" = it came back after a 7-day gap and you still understood it
const ROUND_MAX = 15, NEW_PER_DAY = 10;   // one Repaso del día ≈ 5 minutes
// local calendar days since 1970 (DBG.dayShift moves "today", for tests)
function today() {
  const d = new Date(), shift = (typeof window !== 'undefined' && window.DBG && +window.DBG.dayShift) || 0;
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) + shift;
}
function dayStr(n) { return new Date(n * 864e5).toISOString().slice(0, 10); }
// one schedule item per meaning: a tapped word that is an album entry shares that entry's item ('v' + id)
function reviewKey(word) {
  const k = String(word || '').toLowerCase();
  if (GLOSS[k]) return 'w:' + k;
  if (!FORM_INDEX) buildIndex();
  const c = FORM_INDEX.get(k), one = c && c.find(f => f.toks.length === 1);
  return one ? 'v' + one.id : 'w:' + k;
}
// item key -> { taps, words: [tapped word keys] }
function tapsByItem() {
  const m = {};
  for (const [k, e] of Object.entries(SAVE.words || {})) {
    if (skipWord(k)) continue;
    const key = reviewKey(k), r = m[key] || (m[key] = { taps: 0, words: [] });
    r.taps += +e.n || 0; r.words.push(k);
  }
  return m;
}
function reviewInfo(key, it, taps) {
  const tp = (taps || tapsByItem())[key];
  const vid = key[0] === 'v' ? +key.slice(1) : null;
  if (vid != null && !VOCAB[vid]) return null;
  const word = tp ? tp.words[0] : vid == null ? key.slice(2) : null;
  const w = word || VOCAB[vid].es;
  const en = vid != null ? VOCAB[vid].en : (((SAVE.words || {})[word] || {}).en || glossFor(word) || '');
  const o = { key: w.toLowerCase(), item: key, w, en, n: tp ? tp.taps : 0, tapped: !!tp, b: it ? it.b : 0, due: it ? it.due : today() };
  if (vid != null) o.vid = vid;
  return o;
}
// old saves: every tapped word gets an item from the old 👍 count (0 → box 0 today, 1 → box 1 today, "learned" → box 2 in 3 days)
function migrateReview() {
  const R = SAVE.review, t = today();
  for (const [k, e] of Object.entries(SAVE.words || {})) {
    if (skipWord(k)) continue;
    const key = reviewKey(k);
    if (R.items[key]) continue;
    const ok = +e.ok || 0;
    R.items[key] = ok >= 2 ? { b: 2, due: t + 3, last: 0, seen: 0, miss: 0 } : { b: ok >= 1 ? 1 : 0, due: t, last: 0, seen: 0, miss: 0 };
  }
}
// a word tapped for its English: due today (and back to box 1 at most)
function reviewTapped(word) {
  if (!SAVE.review) return;
  const key = reviewKey(word), t = today(), it = SAVE.review.items[key];
  if (!it) SAVE.review.items[key] = { b: 0, due: t, last: 0, seen: 0, miss: 0 };
  else if (it.due > t || it.b > 1) { it.b = Math.min(it.b, 1); it.due = t; }
}
// today's round: due items (most overdue first, tapped words first), then new album words you met (≤ NEW_PER_DAY a day)
function reviewQueue(max = ROUND_MAX) {
  const R = SAVE.review, t = today(), taps = tapsByItem();
  const due = Object.entries(R.items).filter(([k, it]) => it.due <= t && (k[0] !== 'v' || VOCAB[+k.slice(1)]))
    .sort((a, b) => a[1].due - b[1].due || !!taps[b[0]] - !!taps[a[0]] || a[1].b - b[1].b).map(([k]) => k).slice(0, max);
  const room = Math.min(max - due.length, NEW_PER_DAY - ((R.days[dayStr(t)] || {}).nu || 0));
  if (room <= 0) return due;
  // album entries that are already in the schedule as a tapped word ('w:semana' = la semana) don't come twice
  const tappedIds = new Set();
  if (!FORM_INDEX) buildIndex();
  for (const k of Object.keys(taps)) if (k.startsWith('w:')) for (const f of FORM_INDEX.get(k.slice(2)) || []) if (f.toks.length === 1) tappedIds.add(f.id);
  const fresh = VOCAB.filter(v => v.u >= 1 && SAVE.exp[v.id] && !R.items['v' + v.id] && !tappedIds.has(v.id))
    .sort((a, b) => a.u - b.u || b.core - a.core || SAVE.exp[a.id] - SAVE.exp[b.id] || a.id - b.id);
  return due.concat(fresh.slice(0, room).map(v => 'v' + v.id));
}
// one answer: good = 👍 (understood), false = 🤔. Returns the item.
function reviewAnswer(key, good) {
  const R = SAVE.review, t = today(), isNew = !R.items[key];
  const it = R.items[key] || (R.items[key] = { b: 0, due: t, last: 0, seen: 0, miss: 0 });
  it.seen = (it.seen || 0) + 1; it.last = t;
  if (good && isNew && key[0] === 'v') { it.b = 3; it.due = t + REVIEW_DAYS[3]; }   // met in the story, never needed English: 21 days
  else if (good) { it.due = t + REVIEW_DAYS[Math.min(it.b, REVIEW_DAYS.length - 1)]; it.b = Math.min(5, it.b + 1); }
  else { it.b = 0; it.due = t + 1; it.miss = (it.miss || 0) + 1; }
  const d = R.days[dayStr(t)] || (R.days[dayStr(t)] = { n: 0, nu: 0, ok: 0 });
  d.n++; if (isNew) d.nu++; if (good) d.ok++;
  return it;
}
// Mis palabras: "✓ Ya la sé" = reviewSet(key, 4, 21) · "↩︎ Otra vez" = reviewSet(key, 0, 0)
function reviewSet(key, b, inDays) {
  const it = SAVE.review.items[key] || (SAVE.review.items[key] = { b: 0, due: 0, last: 0, seen: 0, miss: 0 });
  it.b = b; it.due = today() + inDays;
}
function reviewDoneToday() { return ((SAVE.review.days[dayStr(today())] || {}).n || 0) > 0; }

// Listening gets a little faster from World 5 on (9 = La Gran Gymkhana). Used by Dialogue and mgBar, not by Voice:
// 🐢 (rate 0.75) and the slow setting still work everywhere.
const WORLD_RATE = { 5: 1.05, 6: 1.08, 7: 1.08, 8: 1.1, 9: 1.1 };
function worldRate(n) { return WORLD_RATE[n == null ? SAVE.world : n] || 1; }

// ---------- voice: recorded neural clips (dist/audio), Web Speech for anything unrecorded ----------
// One recorded voice per profile; characters pick a profile with `v` (src/worlds/wN.js).
// tools/gen_audio.py records every sentence the game can say with these settings (rate defaults to -5%).
const VOICES = {
  elvira:    { tts: 'es-ES-ElviraNeural', pitch: '+0Hz' },   // narrator
  elvira_hi: { tts: 'es-ES-ElviraNeural', pitch: '+8Hz' },
  elvira_lo: { tts: 'es-ES-ElviraNeural', pitch: '-6Hz' },
  ximena:    { tts: 'es-ES-XimenaNeural', pitch: '+0Hz' },   // hero (ella)
  ximena_hi: { tts: 'es-ES-XimenaNeural', pitch: '+8Hz' },
  ximena_lo: { tts: 'es-ES-XimenaNeural', pitch: '-6Hz' },
  alvaro:    { tts: 'es-ES-AlvaroNeural', pitch: '+0Hz' },   // hero (él)
  alvaro_hi: { tts: 'es-ES-AlvaroNeural', pitch: '+7Hz' },
  alvaro_lo: { tts: 'es-ES-AlvaroNeural', pitch: '-9Hz' },
  zeta:      { tts: 'es-ES-XimenaNeural', pitch: '+40Hz', rate: '+10%' },
};
const NARR = 'elvira';
// macOS novelty voices (Eddy, Grandma…) sound robotic: never pick them as the fallback
const NOVELTY_VOICE = /Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Albert|Bahh|Bells|Boing|Bubbles|Cellos|Wobble|Jester|Organ|Superstar|Trinoids|Whisper|Zarvox|Bad News|Good News/;
const Voice = {
  voice: null, ok: false, isSpain: false, clips: 0, audio: null, _finish: null,
  init() {
    this.clips = typeof AUDIO !== 'undefined' ? Object.keys(AUDIO).length : 0;
    if (!('speechSynthesis' in window)) return;
    const score = v => (/^es[-_]ES/i.test(v.lang) ? 100 : 0) + (/premium|enhanced|mejorada|natural|neural/i.test(v.name) ? 50 : 0)
      + (/google/i.test(v.name) ? 30 : 0) + (/m[oó]nica|jorge/i.test(v.name) ? 20 : 0) - (NOVELTY_VOICE.test(v.name) ? 500 : 0);
    const choose = () => {
      const es = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)).sort((a, b) => score(b) - score(a));
      this.voice = es[0] || null;
      this.ok = !!this.voice;
      this.isSpain = !!(this.voice && /^es[-_]ES/i.test(this.voice.lang));
    };
    choose();
    speechSynthesis.onvoiceschanged = choose;
  },
  // "¿Qué hora es? Son las dos." -> ['¿Qué hora es?', 'Son las dos.']  (clips are recorded per sentence)
  sentences(text) {
    const clean = stripEmoji(text).replace(/«|»/g, '').replace(/\s*[←→➜]+\s*/g, ', ');
    return (clean.match(/[^.!?…]+(?:[.!?…]+|$)/g) || [])
      .map(s => s.replace(/(,\s*)+/g, ', ').replace(/^[\s,]+|[\s,]+$/g, '')).filter(s => /[\p{L}\d]/u.test(s));
  },
  clip(v, s) {
    if (!this.clips) return null;
    const k = s.toLowerCase();
    return AUDIO[v + '|' + k] || AUDIO[NARR + '|' + k] || null;
  },
  plan(text, v) {
    const steps = [];
    for (const s of this.sentences(text)) {
      const c = this.clip(v, s);
      if (c) { steps.push({ clip: c, text: s }); continue; }
      // a spelled name or a phone number: one clip per letter / digit
      // ("Es el seis, uno, dos…": the first part may be a recorded lead-in + one letter / digit)
      const parts = s.replace(/[.!?…¡¿]/g, '').split(/,\s*/).map(p => p.trim());
      const m = parts[0].match(/^(.+)\s(\S+)$/);
      if (m && !this.clip(v, parts[0])) parts.splice(0, 1, m[1], m[2]);
      const cs = parts.length > 1 ? parts.map(p => this.clip(v, p)) : [];
      if (cs.length && cs.every(Boolean)) cs.forEach((c, i) => steps.push({ clip: c, text: parts[i] }));
      else steps.push({ text: s });
    }
    return steps;
  },
  // opts: v (voice profile), rate, onend (always called exactly once, even if interrupted)
  say(text, opts = {}) {
    this.stop();
    const steps = this.plan(text, opts.v || NARR);
    let done = false, i = 0, guard = 0;
    const finish = () => {
      if (done) return;
      done = true; clearTimeout(guard);
      if (this._finish === finish) this._finish = null;
      opts.onend && setTimeout(opts.onend, 0);
    };
    this._finish = finish;
    // ended events are unreliable in some browsers: never leave a caller waiting
    if (opts.onend) guard = setTimeout(finish, 2000 + text.length * 120 / ((opts.rate || 1) * (SAVE.settings.slow ? 0.75 : 1)));
    const next = () => {
      if (done) return;
      if (i >= steps.length) { finish(); return; }
      const s = steps[i++];
      if (s.clip) this.playClip(s, opts.rate, next, () => !done);
      else this.speak(s.text, opts.rate, next);
    };
    next();
  },
  playClip(step, rate, next, live) {
    const a = this.audio || (this.audio = new Audio());
    const fallback = () => { if (live()) this.speak(step.text, rate, next); };
    a.onended = next; a.onerror = fallback;
    a.src = 'audio/' + step.clip + '.mp3';
    a.defaultPlaybackRate = a.playbackRate = Math.max(0.6, (rate || 1) * (SAVE.settings.slow ? 0.75 : 1));
    a.preservesPitch = a.webkitPreservesPitch = true;
    a.play().catch(fallback);
  },
  speak(text, rate, next) {
    if (!('speechSynthesis' in window)) { setTimeout(next, 300); return; }
    const u = new SpeechSynthesisUtterance(text);
    if (this.voice) u.voice = this.voice;
    u.lang = 'es-ES';
    u.rate = (rate || 1) * (SAVE.settings.slow ? 0.68 : SAVE.settings.rate);
    u.onend = u.onerror = next;
    speechSynthesis.speak(u);
  },
  stop() {
    if (this.audio) { this.audio.onended = this.audio.onerror = null; this.audio.pause(); }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (this._finish) this._finish();
  },
};

// ---------- tiny sound effects (WebAudio) ----------
const SFX = {
  ctx: null,
  ensure() { if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } return this.ctx; },
  tone(f, d, type = 'square', v = 0.06, slide = 0) {
    const c = this.ensure(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    if (slide) o.frequency.linearRampToValueAtTime(f + slide, c.currentTime + d);
    g.gain.value = v; g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + d);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d);
  },
  coin() { this.tone(988, 0.08); setTimeout(() => this.tone(1319, 0.18), 70); },
  jump() { this.tone(320, 0.15, 'square', 0.04, 260); },
  bump() { this.tone(140, 0.1, 'triangle', 0.08); },
  good() { [660, 880, 1100].forEach((f, i) => setTimeout(() => this.tone(f, 0.12, 'triangle', 0.07), i * 80)); },
  soft() { this.tone(300, 0.15, 'sine', 0.05, -80); },
  hurt() { this.tone(200, 0.25, 'sawtooth', 0.05, -150); },
  sticker() { [784, 988, 1175, 1568].forEach((f, i) => setTimeout(() => this.tone(f, 0.1, 'triangle', 0.06), i * 60)); },
};
