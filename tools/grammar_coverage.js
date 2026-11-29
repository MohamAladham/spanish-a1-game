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
process.exitCode = ownShort.length || earlyShort.length ? 1 : 0;
