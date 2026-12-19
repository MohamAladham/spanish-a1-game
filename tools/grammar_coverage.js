// Grammar points (04_Gramatica_A1.md) and useful phrases (05_Frases_utiles.md) per world. Checklist: tools/grammar_points.js.
// Usage: node tools/grammar_coverage.js [--unit N] [--where] [--list] [--all]      (default: --unit 1)
//   Gate for --unit N (on the guaranteed count, see tools/content_walk.js):
//     every point of unit N ≥3 in World N, and every point of units 1..N-1 ≥1 in World N.
//   Reported, never failing: unit-N points in later worlds (≥1 each; "not built yet" if missing) and later-unit points already used.
//   --where: where each point below target appears (sources with ? = not guaranteed). --list: every point of unit N with counts.
//   --all: a table of every unit × every built world.
const { G, worldOf, worldTree, evaluate, flatten } = require('./content_walk');
const POINTS = require('./grammar_points');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
const has = k => process.argv.includes('--' + k);
const N = +(arg('unit') || 1);
const norm = t => t.toLowerCase().replace(/[«»“”"]/g, '').replace(/\s+/g, ' ').trim();
const matchPoints = t => { const s = norm(t); return POINTS.filter(p => p.re.some(r => r.test(s))).map(p => p.id); };

const cache = {};
function counts(n) {
  if (cache[n] !== undefined) return cache[n];
  const tree = worldTree(n);
  if (!tree) return (cache[n] = null);
  const r = evaluate(tree.node, matchPoints);
  r.flat = flatten(tree.node);
  return (cache[n] = r);
}
const maxUnit = 8, built = G.WORLDS.map(w => w.unit).sort((a, b) => a - b);

if (has('all')) {
  console.log('Points met (guaranteed): unit-N points ≥3 in World N, earlier points ≥1 in later worlds\n');
  console.log('unit  points  ' + built.map(w => ('W' + w).padStart(9)).join(''));
  for (let u = 1; u <= maxUnit; u++) {
    const ps = POINTS.filter(p => p.unit === u);
    const cells = built.map(w => { const c = counts(w); const need = w === u ? 3 : 1; return (w < u ? '' : ps.filter(p => (c.g.get(p.id) || 0) >= need).length + '/' + ps.length).padStart(9); });
    console.log(`U${u}    ${String(ps.length).padStart(4)}    ${cells.join('')}`);
  }
  process.exit(0);
}

const W = worldOf(N);
if (!W) {
  console.log(`World ${N} is not built yet: ${POINTS.filter(p => p.unit === N).length} points of unit ${N} waiting.`);
  process.exit(0);
}
const C = counts(N);
const own = POINTS.filter(p => p.unit === N), earlier = POINTS.filter(p => p.unit < N), later = POINTS.filter(p => p.unit > N);
const gc = id => C.g.get(id) || 0, ac = id => C.all.get(id) || 0;
const ownShort = own.filter(p => gc(p.id) < 3), earlyShort = earlier.filter(p => gc(p.id) < 1);
const sum = (ps, need, m) => ps.filter(p => (m.get(p.id) || 0) >= need).length;
console.log(`World ${N} · grammar points + useful phrases (checklist: ${POINTS.length} entries)`);
console.log(`Unit ${N} points ≥3: ${sum(own, 3, C.g)}/${own.length} guaranteed · ${sum(own, 3, C.all)}/${own.length} all paths` +
  `   (grammar ${sum(own.filter(p => p.sec !== 'F'), 3, C.g)}/${own.filter(p => p.sec !== 'F').length}, phrases ${sum(own.filter(p => p.sec === 'F'), 3, C.g)}/${own.filter(p => p.sec === 'F').length})`);
if (N > 1) console.log(`Earlier units' points ≥1: ${sum(earlier, 1, C.g)}/${earlier.length} guaranteed · ${sum(earlier, 1, C.all)}/${earlier.length} all paths`);
console.log(`Later units' points already used (fine): ${sum(later, 1, C.g)}/${later.length} guaranteed`);

const whereOf = id => {
  const s = new Set();
  for (const x of C.flat) if (matchPoints(x.text).includes(id)) s.add(x.src + (x.sure ? '' : '?'));
  return [...s].slice(0, 6).join(', ');
};
const row = p => `  ${p.id.padEnd(22)} U${p.unit} ${String(gc(p.id)).padStart(2)}x / ${String(ac(p.id)).padEnd(3)} ${p.desc}` + (has('where') ? '   ← ' + whereOf(p.id) : '');
if (ownShort.length) { console.log(`\nUnit ${N} below 3 (guaranteed / all paths):`); ownShort.forEach(p => console.log(row(p))); }
if (earlyShort.length) { console.log(`\nEarlier units missing in World ${N} (guaranteed / all paths):`); earlyShort.forEach(p => console.log(row(p))); }
if (has('list')) { console.log(`\nAll unit ${N} points:`); own.forEach(p => console.log(row(p))); }

// report only: this unit's points in the later worlds
const after = [];
for (let w = N + 1; w <= maxUnit; w++) {
  const c = counts(w);
  if (!c) { after.push(`W${w}: not built yet`); continue; }
  after.push(`W${w}: ${own.filter(p => (c.g.get(p.id) || 0) >= 1).length}/${own.length}`);
}
console.log(`\nUnit ${N} points recycled later (≥1, report only): ${after.join(' · ')}`);
let evalShort = 0;
// A review world (World 9, La Gran Gymkhana: W.review) also checks the 15 Evaluación final tasks: each check needs ≥3
// guaranteed lines in its own prueba (sources named w9pK in scripts, pK / pK:… in texts()) that match one of its points.
// Task 15 (a 60–70-word text) checks Mi diario instead: every combination of the W1–8 options must give 60–70 words.
if (W.review) {
  const EVAL = [
    [1, 'personal questions', [['ser / tener / llamarse + Unit 1 questions', /^(f1\.|g2\.ser|g2\.tener|g11\.llamarse|g2\.use)/]]],
    [2, 'gustar / doler', [['doler', /^(g8\.doler|f8\.(cabezaFiebre|piernas|tripa))/], ['gustar / encantar', /^(g8\.(gustar|encantar|gustaInf|gustanPl|aName|scale|tambien|tampoco|aMi))/]]],
    [3, 'hay / está (kitchen)', [['hay / está', /^(g5\.|g2\.hay|f4\.enHay)/]]],
    [4, 'hay / está (bedroom)', [['hay / está', /^(g5\.|g2\.hay|f4\.enHay)/]]],
    [5, 'regular present', [['-ar / -er / -ir', /^g1\.(hablar|comer|vivir)/]]],
    [6, 'describe and compare families', [['describe', /^(g7\.|f5\.)/], ['compare', /^(g18\.|f12\.(masQue|tanComo))/]]],
    [7, 'se puede / no se puede', [['impersonal se', /^g16\.se/]]],
    [8, 'imperative (environment)', [['imperative', /^g15\./]]],
    [9, 'the time', [['the time', /^(g20\.|f3\.)/]]],
    [10, 'irregular present', [['irregular present', /^(g10\.|g11\.(?!llamarse))/]]],
    [11, 'questions about you', [['questions', /^(g16\.q|f1\.q|f12\.finde|f12\.tiempo|f6\.teGusta)/]]],
    [12, 'estar + gerund', [['estar + gerund', /^g14\./]]],
    [13, 'singular → plural', [['plural', /^(g3\.pl|g3\.adj|g3\.art\.(los|las|unos|unas))/]]],
    [14, 'answer → question', [['question words', /^g16\.q/]]],
  ];
  console.log('\nEvaluación final · each task ≥3 lines in its own prueba (guaranteed):');
  for (const [k, name, checks] of EVAL) {
    const inP = x => x.sure && new RegExp(`^(w9p${k}|p${k})(:|$)`).test(x.src);
    const res = checks.map(([lab, re]) => [lab, C.flat.filter(x => inP(x) && matchPoints(x.text).some(id => re.test(id))).length]);
    const ok = res.every(([, n]) => n >= 3); if (!ok) evalShort++;
    console.log(`  ${ok ? '✓' : '✗'} E${String(k).padEnd(2)} ${name.padEnd(30)} ${res.map(([l, n]) => l + ' ' + n).join(' · ')}`);
  }
  // E15: Mi diario of Worlds 1–8, every combination of options
  const words = s => s.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length;
  let lo = 0, hi = 0;
  for (const w of G.WORLDS) for (const sl of ((w.extras && w.extras.diary && w.extras.diary.slots) || [])) {
    const ns = sl.opts.map(o => words(G.T(o.es))); lo += Math.min(...ns); hi += Math.max(...ns);
  }
  const okD = lo >= 60 && hi <= 70; if (!okD) evalShort++;
  console.log(`  ${okD ? '✓' : '✗'} E15 a 60–70-word text (Mi diario)     every choice gives ${lo}–${hi} words`);
}
process.exitCode = ownShort.length || earlyShort.length || evalShort ? 1 : 0;
