// Counts how often each album word of Unidad N appears in World N's fixed content.
// Usage: node tools/coverage.js [--unit N] [--gloss] [--where]      (default: --unit 1)
//   Two numbers per word: guaranteed = lines EVERY player sees (main path; see tools/content_walk.js) and
//   all = every line the game could show (all answer branches, optional NPCs, wrong-answer replies).
//   The gate uses the guaranteed count: core words ≥3, extra words ≥1; for N > 1 also ≥40 recycled words from earlier units.
//   Unit 1 also checks the CSV rows "Extra (not in book)" (u = 0) as extra words.
//   Grammar points and useful phrases: tools/grammar_coverage.js.
const { G, worldOf, worldTree, evaluate, flatten, ambientOf } = require('./content_walk');
const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
const N = +(arg('unit') || 1);
const W = worldOf(N);
if (!W) { console.error('No world for unit ' + N + ' (worlds: ' + G.WORLDS.map(w => w.unit).join(', ') + ')'); process.exit(2); }
const tree = worldTree(N);
const { all, g } = evaluate(tree.node, t => G.matchEntries(t));
const flat = flatten(tree.node), ambient = ambientOf(W);
const where = {};
for (const x of flat) for (const id of G.matchEntries(x.text)) (where[id] = where[id] || new Set()).add(x.src + (x.sure ? '' : '?'));

const unit = G.VOCAB.filter(v => v.u === N || (N === 1 && v.u === 0));
const need = v => (v.core ? 3 : 1);
const short = unit.filter(v => (g.get(v.id) || 0) < need(v));
const cnt = (m, f) => unit.filter(v => f(v) && (m.get(v.id) || 0) >= need(v)).length;
console.log(`World ${N} · lines of Spanish: ${flat.length}, guaranteed ${flat.filter(x => x.sure).length} (+ ${ambient.length} ambient lines, not counted)`);
for (const [lab, m] of [['guaranteed', g], ['all paths ', all]])
  console.log(`Unit ${N} words met (${lab}): ${cnt(m, () => true)}/${unit.length}  (core ≥3: ${cnt(m, v => v.core)}/${unit.filter(v => v.core).length}, extra ≥1: ${cnt(m, v => !v.core)}/${unit.filter(v => !v.core).length})` +
    (N === 1 ? `  · extra rows (not in book): ${cnt(m, v => v.u === 0)}/${unit.filter(v => v.u === 0).length}` : ''));
let recycledOk = true;
if (N > 1) {
  const rec = m => G.VOCAB.filter(v => v.u >= 1 && v.u < N && m.get(v.id)).length;
  recycledOk = rec(g) >= 40;
  console.log(`Recycled from earlier units: ${rec(g)} different words guaranteed, ${rec(all)} all paths ${recycledOk ? '✓' : '(target ≥40)'}`);
}
for (const w of tree.warn) console.log('⚠ ' + w);
if (short.length) { console.log('\nBelow target (guaranteed / all paths):'); for (const v of short) console.log(`  ${v.core ? '⭐' : '  '} ${v.es.padEnd(40)} ${g.get(v.id) || 0}x / ${all.get(v.id) || 0}x`); }
if (process.argv.includes('--where')) for (const v of unit) console.log(`  ${String(g.get(v.id) || 0).padStart(3)}x/${String(all.get(v.id) || 0).padEnd(3)} ${v.es.padEnd(40)} ${[...(where[v.id] || [])].slice(0, 6).join(', ')}`);
if (process.argv.includes('--gloss')) {
  const miss = new Map();
  for (const t of [...flat.map(x => x.text), ...ambient]) for (const tok of G.tokens(t)) if (!/^[\d.,]+$/.test(tok) && !G.glossFor(tok)) miss.set(tok, (miss.get(tok) || 0) + 1);
  console.log('\nNo gloss (' + miss.size + '):\n' + [...miss.keys()].sort().join(' '));
}
process.exitCode = short.length || !recycledOk ? 1 : 0;
