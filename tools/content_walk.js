// Shared by tools/coverage.js and tools/grammar_coverage.js: loads src/ and turns world N into a tree of the lines it shows.
//   worldTree(N) -> node.  Nodes: { t: 'text', text, src } | { t: 'seq', items } | { t: 'alt', items } (the player sees ONE
//   of them) | { t: 'opt', item } (the player may never see it).
//   evaluate(node, match) -> { all: Map, g: Map }: all = every line the game could show (the old count),
//   g = "guaranteed path": what EVERY player sees. alt -> per key the minimum over its branches; opt -> 0.
// What is guaranteed (mirrors Dialogue.run in src/ui.js and PlatformScene in src/platformer.js):
//   - scripts and levels named in an episode's play(); a level's intro, signs, building labels and its exitNeeds NPC script;
//   - every choice label (all are on screen); the branch of the option the player picks (min over the non-`again` options);
//   - mini-game sentences from WORLDn.texts() without a tag. Tag 'opt' = only if the player taps it / answers wrong;
//     tag 'alt:<group>' = the player sees one sentence of that group.
// Not guaranteed: other NPCs, ? blocks, stickers, exitMsg, `again` options' replies, ambient lines, speech(), Bingo numbers.
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = f => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
const files = JSON.parse(fs.readFileSync(path.join(__dirname, 'srclist.json'), 'utf8')).filter(f => !['audio_manifest.js', 'words.js'].includes(f));
const ctx = { window: { addEventListener() {} }, document: {}, console, localStorage: null };
vm.createContext(ctx);
vm.runInContext(files.map(src).join('\n') +
  '\n;globalThis.__ = {VOCAB, SCRIPTS, LEVELS, CLASS_A, CLASS_B, TOWER_TIMES, WORLDS, INLINE, NATS, JOBS, T, matchEntries, tokens, glossFor, timePhrase, stickerSay, mkSticker, digitsWords, pickOptions, SAVE};', ctx);
const G = ctx.__;
G.SAVE.hero = { name: 'Mohammed', g: 'm', nat: 0, job: 0, surname: 'García', age: 31, phone: '612345678', email: 'm@correo.es' };

const text = (s, src) => ({ t: 'text', text: G.T(s), src });
const seq = items => ({ t: 'seq', items: items.filter(Boolean) });
const alt = items => ({ t: 'alt', items });
const opt = item => ({ t: 'opt', item });

// one dialogue script -> node
function lines(ls, src) {
  const out = [];
  for (const L of ls || []) {
    if (L.es) out.push(text(L.es, src));
    if (L.pick) {
      const os = G.pickOptions(L.pick);
      for (const o of os) out.push(text(o.es, src + ':pick'));
      out.push(alt(os.map(o => text(o.es, src + ':pick'))));
    }
    if (L.ch) {
      for (const o of L.ch) out.push(text(o.es, src));                       // every label is on screen
      const branch = o => seq([o.say === false ? null : text(o.es, src), lines(o.r, src + ':reply')]);
      const go = L.ch.filter(o => !o.again), back = L.ch.filter(o => o.again);
      for (const o of back) out.push(opt(branch(o)));
      if (go.length) out.push(alt(go.map(branch)));
    }
  }
  return seq(out);
}

const worldOf = n => G.WORLDS.find(w => w.unit === n);
const keyOfWorld = (k, n) => (n === 1 ? !/^w\d/.test(k) : k.startsWith('w' + n)) && !/^w\d+amb/.test(k);

function level(key, L, n, used) {
  const items = [lines(L.intro, key)];
  for (const s of L.signs || []) items.push(text(s[1], key + ':sign'));
  for (const b of L.buildings || []) if (b[3]) items.push(text(b[3].toLowerCase(), key + ':building'));
  const extra = [];
  if (L.exitMsg) extra.push(text(L.exitMsg, key + ':exitMsg'));
  for (const s of L.stickers || []) extra.push(text(G.mkSticker(0, 0, s[2]).say, key + ':sticker'));
  for (const q of L.q || []) if (q[2] !== 'coin' && q[2] !== 'paraguas') extra.push(text(G.mkSticker(0, 0, q[2]).say, key + ':qblock'));
  for (const [, , sk] of L.npcs || []) {
    if (!G.SCRIPTS[sk] || !keyOfWorld(sk, n)) continue;      // ambient slots are filled at random: never counted
    used.add(sk);
    if (sk === L.exitNeeds) items.push(lines(G.SCRIPTS[sk], sk));
    else extra.push(lines(G.SCRIPTS[sk], sk));
  }
  return seq([...items, opt(seq(extra))]);
}

// mini-game sentences of World 1 (hard-coded kits, data in w1.js)
function world1Kits() {
  const g = [];
  for (const p of [...G.CLASS_A, ...G.CLASS_B]) g.push(text(p.desc, 'quien'), text(p.intro, 'quien'));       // QuienEs uses every classmate
  for (const [h, m] of G.TOWER_TIMES) g.push(text('¿Qué hora es? ' + G.timePhrase(h, m), 'torre'));        // Torre asks every time
  ['ZETA', 'HOLA', 'CITA', 'RELOJ', 'MADRID', 'GRACIAS'].forEach(w => g.push(text(w, 'deletrea')));
  g.push(text('El teléfono del bar es el ' + G.digitsWords('915247803'), 'telefono'));
  g.push(text('Nombre · Apellido · Nacionalidad · Edad · Profesión · Teléfono · Correo electrónico · Domicilio', 'form'));
  return seq(g);
}

// WORLDn.texts(): [text, speaker, source, tag?]
function kitTexts(W) {
  if (!W.texts) return null;
  const plain = [], opts = [], groups = new Map();
  for (const [t, , s, tag] of W.texts()) {
    const node = text(t, s);
    if (!tag) plain.push(node);
    else if (tag === 'opt') opts.push(node);
    else if (tag.startsWith('alt:')) { if (!groups.has(tag)) groups.set(tag, []); groups.get(tag).push(node); }
    else throw new Error('Unknown texts() tag: ' + tag);
  }
  return seq([...plain, ...[...groups.values()].map(alt), opt(seq(opts))]);
}

function worldTree(n) {
  const W = worldOf(n);
  if (!W) return null;
  const used = new Set(), main = [], warn = [];
  for (const ep of W.episodes) {
    main.push(text(ep.es, 'map'));
    const body = ep.play.toString();
    for (const m of body.matchAll(/(SCRIPTS|LEVELS)\.(\w+)/g)) {
      const [, kind, k] = m;
      if (kind === 'SCRIPTS') { used.add(k); main.push(lines(G.SCRIPTS[k], k)); }
      else main.push(level(k, G.LEVELS[k], n, used));
    }
  }
  if (n === 1) main.push(world1Kits());
  const kits = kitTexts(W); if (kits) main.push(kits);
  // scripts of this world that no episode or level reaches directly: counted for all-paths only (as before)
  const rest = Object.keys(G.SCRIPTS).filter(k => keyOfWorld(k, n) && !used.has(k));
  for (const k of rest) {
    if (G.SCRIPTS[k].some(L => L.run)) warn.push(`script ${k} runs a mini-game but no episode reaches it`);
  }
  return { node: seq([...main, opt(seq(rest.map(k => lines(G.SCRIPTS[k], k))))]), W, warn, rest };
}

function evaluate(node, match) {
  const add = (a, b, f = 1) => { for (const [k, v] of b) a.set(k, (a.get(k) || 0) + v * f); return a; };
  function ev(n) {
    if (n.t === 'text') { const m = new Map(); for (const k of match(n.text)) m.set(k, (m.get(k) || 0) + 1); return { all: m, g: new Map(m) }; }
    if (n.t === 'seq') { const all = new Map(), g = new Map(); for (const c of n.items) { const r = ev(c); add(all, r.all); add(g, r.g); } return { all, g }; }
    if (n.t === 'opt') return { all: ev(n.item).all, g: new Map() };
    // alt: every branch counts for all-paths; guaranteed = per key the smallest count over the branches
    const rs = n.items.map(ev), all = new Map(), g = new Map();
    for (const r of rs) add(all, r.all);
    if (rs.length) for (const [k, v] of rs[0].g) { const mn = Math.min(v, ...rs.slice(1).map(r => r.g.get(k) || 0)); if (mn) g.set(k, mn); }
    return { all, g };
  }
  return ev(node);
}

// every text node (for --gloss / --where), with whether it is guaranteed
function flatten(node, out = [], sure = true) {
  if (node.t === 'text') out.push({ text: node.text, src: node.src, sure });
  else if (node.t === 'opt') flatten(node.item, out, false);
  else if (node.t === 'alt') for (const c of node.items) flatten(c, out, sure && node.items.length === 1);
  else for (const c of node.items) flatten(c, out, sure);
  return out;
}

const ambientOf = W => (W.ambient ? W.ambient().map(([t]) => G.T(t)) : []);

module.exports = { G, worldOf, worldTree, evaluate, flatten, ambientOf };
