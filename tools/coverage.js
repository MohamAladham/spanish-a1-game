// Counts how often each album word of Unidad N appears in World N's fixed content.
// Usage: node tools/coverage.js [--unit N] [--gloss] [--where] [--recycle]      (default: --unit 1)
//   --recycle lists the core words of earlier units that never come back in a later world (a summary is always printed).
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

// A review world (World 9, La Gran Gymkhana: W.review) has no CSV unit of its own. Its gate (approved 2026-12-11):
// the last unit's core words ≥1 (its first later world), ≥300 different earlier words, and a report of every core word met.
const REVIEW = !!W.review, LAST = Math.max(...G.VOCAB.map(v => v.u));
const unit = REVIEW ? G.VOCAB.filter(v => v.u === LAST && v.core) : G.VOCAB.filter(v => v.u === N || (N === 1 && v.u === 0));
const need = v => (REVIEW ? 1 : v.core ? 3 : 1);
const short = unit.filter(v => (g.get(v.id) || 0) < need(v));
const cnt = (m, f) => unit.filter(v => f(v) && (m.get(v.id) || 0) >= need(v)).length;
console.log(`World ${N} · lines of Spanish: ${flat.length}, guaranteed ${flat.filter(x => x.sure).length} (+ ${ambient.length} ambient lines, not counted)`);
if (REVIEW) for (const [lab, m] of [['guaranteed', g], ['all paths ', all]])
  console.log(`Review world · Unit ${LAST} core words ≥1 (${lab}): ${cnt(m, () => true)}/${unit.length}`);
else for (const [lab, m] of [['guaranteed', g], ['all paths ', all]])
  console.log(`Unit ${N} words met (${lab}): ${cnt(m, () => true)}/${unit.length}  (core ≥3: ${cnt(m, v => v.core)}/${unit.filter(v => v.core).length}, extra ≥1: ${cnt(m, v => !v.core)}/${unit.filter(v => !v.core).length})` +
    (N === 1 ? `  · extra rows (not in book): ${cnt(m, v => v.u === 0)}/${unit.filter(v => v.u === 0).length}` : ''));
let recycledOk = true;
if (N > 1) {
  const minRec = REVIEW ? 300 : 40;
  const rec = m => G.VOCAB.filter(v => v.u >= 1 && v.u < N && m.get(v.id)).length;
  recycledOk = rec(g) >= minRec;
  console.log(`Recycled from earlier units: ${rec(g)} different words guaranteed, ${rec(all)} all paths ${recycledOk ? '✓' : '(target ≥' + minRec + ')'}`);
  if (REVIEW) {
    const core = G.VOCAB.filter(v => v.u >= 1 && v.u <= LAST && v.core), met = m => core.filter(v => m.get(v.id)).length;
    console.log(`Core words of Units 1–${LAST} met here (report, target ≥450): ${met(g)}/${core.length} guaranteed · ${met(all)}/${core.length} all paths`);
    for (let u = 1; u <= LAST; u++) { const cu = core.filter(v => v.u === u); console.log(`  Unit ${u}: ${cu.filter(v => g.get(v.id)).length}/${cu.length}`); }
  }
}
for (const w of tree.warn) console.log('⚠ ' + w);
if (short.length) { console.log('\nBelow target (guaranteed / all paths):'); for (const v of short) console.log(`  ${v.core ? '⭐' : '  '} ${v.es.padEnd(40)} ${g.get(v.id) || 0}x / ${all.get(v.id) || 0}x`); }
if (process.argv.includes('--where')) for (const v of unit) console.log(`  ${String(g.get(v.id) || 0).padStart(3)}x/${String(all.get(v.id) || 0).padEnd(3)} ${v.es.padEnd(40)} ${[...(where[v.id] || [])].slice(0, 6).join(', ')}`);
// Recycling (report only for now; becomes a gate as Worlds 4–8 are built): ⭐ core words of an earlier unit that never come
// back in ANY later world. Summary in every run; --recycle lists the words.
{
  const units = G.WORLDS.map(w => w.unit).sort((a, b) => a - b);
  const per = {};
  for (const u of units) { const r = evaluate(worldTree(u).node, t => G.matchEntries(t)); per[u] = { g: r.g, all: r.all, amb: new Set(ambientOf(worldOf(u)).flatMap(t => G.matchEntries(t))) }; }
  console.log('\nRecycling: core words of earlier units that come back in a later world (guaranteed / only optional paths / only ambient / never)');
  for (const u of units) {
    const later = units.filter(x => x > u);
    if (!later.length) { console.log(`  Unit ${u}: no later world yet (checked from World ${u + 1} on)`); continue; }
    const core = G.VOCAB.filter(v => v.u === u && v.core);
    const inG = v => later.some(x => (per[x].g.get(v.id) || 0) > 0), inAll = v => later.some(x => (per[x].all.get(v.id) || 0) > 0);
    const inAmb = v => later.some(x => per[x].amb.has(v.id));
    const back = core.filter(inG), optOnly = core.filter(v => !inG(v) && inAll(v));
    const ambOnly = core.filter(v => !inAll(v) && inAmb(v)), never = core.filter(v => !inAll(v) && !inAmb(v));
    console.log(`  Unit ${u} → Worlds ${later.join(', ')}: ${back.length}/${core.length} guaranteed · ${optOnly.length} only optional · ${ambOnly.length} only ambient · ${never.length} never`);
    if (process.argv.includes('--recycle')) {
      if (never.length) console.log('    never: ' + never.map(v => v.es).join(', '));
      if (ambOnly.length) console.log('    only ambient: ' + ambOnly.map(v => v.es).join(', '));
      if (optOnly.length) console.log('    only optional: ' + optOnly.map(v => v.es).join(', '));
    }
  }
}
if (process.argv.includes('--gloss')) {
  const miss = new Map();
  for (const t of [...flat.map(x => x.text), ...ambient]) for (const tok of G.tokens(t)) if (!/^[\d.,]+$/.test(tok) && !G.glossFor(tok)) miss.set(tok, (miss.get(tok) || 0) + 1);
  console.log('\nNo gloss (' + miss.size + '):\n' + [...miss.keys()].sort().join(' '));
}
process.exitCode = short.length || !recycledOk ? 1 : 0;
