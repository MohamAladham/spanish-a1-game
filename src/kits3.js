// ===== kits3.js: World 3 mini-games (describing people, clothes, family, likes). All Spanish comes from the world file. =====
// Every kit calls done() exactly once. Mistakes never cost anything: the character just says it again.
'use strict';

// ---------- drawn people (SVG) ----------
// p: { g: 'm'|'f', age: 'kid'|'young'|'old', h: 'tall'|'short', b: 'slim'|'fat', skin, hair (colour), len: 'short'|'long'|'bald',
//      curly, beard (colour|true), mous, goatee, glasses, sun, hat: 'cap'|'hat'|'beanie', hatC, scarf (colour), tie (colour),
//      top: { t: 'camiseta'|'camisa'|'jersey'|'vestido'|'abrigo', c, print }, bottom: { t: 'pantalones'|'falda', c }, shoes (colour) }
const SKIN = ['#f1c9a5', '#d9a77c', '#b57a4e', '#7a4a2a'];
function personSVG(p, mode = 'full') {
  const skin = p.skin || SKIN[1], hair = p.hair || '#2b1d14', top = p.top || { t: 'camiseta', c: '#16a3a0' }, bot = p.bottom || { t: 'pantalones', c: '#26324d' };
  const fat = p.b === 'fat', w = fat ? 50 : 36, x0 = 50 - w / 2, out = [];
  const add = s => out.push(s);
  // legs + bottom
  const legC = bot.t === 'falda' || top.t === 'vestido' ? skin : bot.c;
  add(`<rect x="${50 - 14}" y="120" width="12" height="84" rx="4" fill="${legC}"/><rect x="${50 + 2}" y="120" width="12" height="84" rx="4" fill="${legC}"/>`);
  if (top.t !== 'vestido' && bot.t === 'falda') add(`<path d="M${x0 + 1} 116 L${x0 - 7} 162 L${x0 + w + 7} 162 L${x0 + w - 1} 116 Z" fill="${bot.c}"/>`);
  const shoe = p.shoes || '#3b2a20';
  add(`<ellipse cx="${50 - 9}" cy="206" rx="10" ry="6" fill="${shoe}"/><ellipse cx="${50 + 9}" cy="206" rx="10" ry="6" fill="${shoe}"/>`);
  // arms (skin under short sleeves)
  const sleeve = top.t === 'camiseta' || top.t === 'vestido' ? 26 : 56;
  for (const ax of [x0 - 11, x0 + w + 1]) add(`<rect x="${ax}" y="64" width="10" height="58" rx="5" fill="${skin}"/><rect x="${ax}" y="64" width="10" height="${sleeve}" rx="5" fill="${top.c}"/>`);
  // torso
  if (top.t === 'vestido') add(`<path d="M${x0} 66 Q50 58 ${x0 + w} 66 L${x0 + w + 8} 168 L${x0 - 8} 168 Z" fill="${top.c}"/>`);
  else if (top.t === 'abrigo') add(`<rect x="${x0 - 2}" y="62" width="${w + 4}" height="104" rx="9" fill="${top.c}"/><line x1="50" y1="66" x2="50" y2="164" stroke="rgba(0,0,0,.3)" stroke-width="2"/><circle cx="46" cy="90" r="2" fill="#222"/><circle cx="46" cy="110" r="2" fill="#222"/>`);
  else {
    add(`<rect x="${x0}" y="62" width="${w}" height="60" rx="9" fill="${top.c}"/>`);
    if (top.t === 'camisa') add(`<path d="M42 62 L50 74 L58 62" fill="#fff" stroke="rgba(0,0,0,.25)"/><circle cx="50" cy="84" r="1.6" fill="#555"/><circle cx="50" cy="96" r="1.6" fill="#555"/><circle cx="50" cy="108" r="1.6" fill="#555"/>`);
    if (top.t === 'jersey') add(`<rect x="${x0}" y="114" width="${w}" height="8" rx="3" fill="rgba(0,0,0,.18)"/><path d="M42 62 Q50 70 58 62" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/>`);
  }
  if (top.print) add(`<text x="50" y="100" font-size="20" text-anchor="middle">${top.print}</text>`);
  if (p.tie) add(`<path d="M48 70 L52 70 L54 102 L50 108 L46 102 Z" fill="${p.tie}"/>`);
  // neck + head
  add(`<rect x="45" y="52" width="10" height="12" fill="${skin}"/><circle cx="50" cy="38" r="17" fill="${skin}"/>`);
  // hair
  const hl = p.len || 'short';
  if (hl === 'long') add(`<path d="M32 36 Q32 16 50 17 Q68 16 68 36 L70 78 Q64 82 60 76 L60 34 L40 34 L40 76 Q36 82 30 78 Z" fill="${hair}"/>`);
  if (hl !== 'bald') add(p.curly ? `<g fill="${hair}">${[[36, 26], [44, 20], [52, 19], [60, 22], [66, 30], [34, 34], [67, 38]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="7"/>`).join('')}</g>`
    : `<path d="M33 36 Q33 18 50 19 Q67 18 67 36 Q62 27 50 27 Q38 27 33 36 Z" fill="${hair}"/>`);
  else add(`<path d="M33 40 Q33 32 36 30 L36 42 Z M67 40 Q67 32 64 30 L64 42 Z" fill="${hair}"/>`);
  // face
  add(`<circle cx="44" cy="38" r="2" fill="#222"/><circle cx="56" cy="38" r="2" fill="#222"/><path d="M44 47 Q50 52 56 47" fill="none" stroke="#7a3b2a" stroke-width="1.8" stroke-linecap="round"/>`);
  if (p.age === 'old') add(`<path d="M38 31 L42 30 M58 30 L62 31" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/>`);
  const bc = typeof p.beard === 'string' ? p.beard : hair;
  if (p.beard) add(`<path d="M34 40 Q36 58 50 58 Q64 58 66 40 Q62 50 56 50 L44 50 Q38 50 34 40 Z" fill="${bc}"/>`);
  if (p.mous) add(`<path d="M42 45 Q50 40 58 45 Q50 46 42 45 Z" fill="${typeof p.mous === 'string' ? p.mous : hair}" stroke="${typeof p.mous === 'string' ? p.mous : hair}" stroke-width="2"/>`);
  if (p.goatee) add(`<path d="M46 52 Q50 62 54 52 Z" fill="${hair}"/>`);
  if (p.glasses) add(`<g fill="none" stroke="#222" stroke-width="1.8"><circle cx="44" cy="38" r="5"/><circle cx="56" cy="38" r="5"/><line x1="49" y1="38" x2="51" y2="38"/></g>`);
  if (p.sun) add(`<g fill="#111"><rect x="37" y="34" width="11" height="7" rx="2"/><rect x="52" y="34" width="11" height="7" rx="2"/><rect x="47" y="35" width="6" height="2"/></g>`);
  if (p.scarf) add(`<rect x="38" y="56" width="24" height="9" rx="4" fill="${p.scarf}"/><rect x="53" y="60" width="8" height="26" rx="3" fill="${p.scarf}"/>`);
  if (p.hat === 'cap') add(`<path d="M33 30 Q33 14 50 14 Q67 14 67 30 Z" fill="${p.hatC || '#c0392b'}"/><rect x="50" y="26" width="24" height="5" rx="2" fill="${p.hatC || '#c0392b'}"/>`);
  if (p.hat === 'hat') add(`<ellipse cx="50" cy="24" rx="28" ry="5" fill="${p.hatC || '#5a3a20'}"/><rect x="36" y="6" width="28" height="19" rx="5" fill="${p.hatC || '#5a3a20'}"/>`);
  if (p.hat === 'beanie') add(`<path d="M33 30 Q33 12 50 12 Q67 12 67 30 Z" fill="${p.hatC || '#2980b9'}"/><circle cx="50" cy="10" r="4" fill="${p.hatC || '#2980b9'}"/>`);
  const s = p.age === 'kid' ? 0.66 : p.h === 'short' ? 0.82 : 1;
  const body = `<g transform="translate(50 212) scale(${s}) translate(-50 -212)">${out.join('')}</g>`;
  const vb = mode === 'face' ? (p.age === 'kid' ? '20 70 60 64' : p.h === 'short' ? '18 34 64 64' : '16 0 68 68') : '0 0 100 214';
  return `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" class="psvg">${body}</svg>`;
}

// ---------- clothes icons (SVG, any colour) ----------
function clothSVG(t, c, print) {
  const k = '#00000033', P = d => `<path d="${d}" fill="${c}" stroke="${k}" stroke-width="1.5"/>`;
  const shapes = {
    camiseta: P('M18 10 L26 6 Q30 12 34 6 L42 10 L52 20 L45 27 L41 23 L41 54 L19 54 L19 23 L15 27 L8 20 Z'),
    camisa: P('M18 10 L26 6 L30 14 L34 6 L42 10 L52 20 L46 26 L42 23 L42 54 L18 54 L18 23 L14 26 L8 20 Z') + '<path d="M26 6 L30 14 L34 6" fill="#fff" stroke="#0003"/><circle cx="30" cy="24" r="1.4" fill="#444"/><circle cx="30" cy="34" r="1.4" fill="#444"/><circle cx="30" cy="44" r="1.4" fill="#444"/>',
    jersey: P('M18 9 Q30 15 42 9 L52 18 L50 52 L44 52 L42 26 L42 54 L18 54 L18 26 L16 52 L10 52 L8 18 Z') + '<rect x="18" y="49" width="24" height="5" fill="#0002"/>',
    vestido: P('M22 6 L26 6 Q30 11 34 6 L38 6 L40 22 L50 54 L10 54 L20 22 Z'),
    falda: P('M18 12 L42 12 L52 50 L8 50 Z') + '<rect x="18" y="12" width="24" height="5" fill="#0002"/>',
    pantalones: P('M17 6 L43 6 L46 56 L33 56 L30 22 L27 56 L14 56 Z'),
    vaqueros: P('M17 6 L43 6 L46 56 L33 56 L30 22 L27 56 L14 56 Z') + '<path d="M20 12 L40 12" stroke="#e6b450" stroke-width="1.2"/>',
    zapatillas: P('M8 38 Q8 28 18 28 L28 30 Q36 36 50 38 Q54 40 54 46 L8 46 Z') + '<rect x="8" y="44" width="46" height="4" rx="2" fill="#fff"/>',
    zapatos: P('M8 40 Q10 32 20 32 L30 34 Q40 38 52 40 Q54 46 50 46 L8 46 Z'),
    botas: P('M14 8 L28 8 L28 36 Q40 38 50 42 Q52 48 48 48 L14 48 Z'),
    gafas: '<g fill="#111"><rect x="8" y="24" width="19" height="12" rx="4"/><rect x="33" y="24" width="19" height="12" rx="4"/><rect x="26" y="26" width="8" height="3"/></g>',
    gorra: P('M12 34 Q12 14 30 14 Q48 14 48 34 Z') + `<rect x="40" y="30" width="16" height="5" rx="2" fill="${c}"/>`,
    sombrero: `<ellipse cx="30" cy="40" rx="26" ry="7" fill="${c}"/><rect x="17" y="18" width="26" height="23" rx="6" fill="${c}"/><rect x="17" y="33" width="26" height="4" fill="#0003"/>`,
    bufanda: P('M10 18 Q30 26 50 18 L50 28 Q30 36 10 28 Z') + P('M34 28 L44 28 L46 54 L36 54 Z'),
    corbata: P('M26 6 L34 6 L36 12 L32 14 L38 46 L30 56 L22 46 L28 14 L24 12 Z'),
    cinturon: `<rect x="4" y="24" width="52" height="11" rx="3" fill="${c}"/><rect x="22" y="21" width="14" height="17" rx="2" fill="none" stroke="#d4af37" stroke-width="3"/>`,
    guantes: P('M10 26 L10 50 L24 50 L28 30 L24 16 L22 28 L20 12 L17 28 L14 14 L13 28 Z') + P('M50 26 L50 50 L36 50 L32 30 L36 16 L38 28 L40 12 L43 28 L46 14 L47 28 Z'),
  };
  return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg" class="csvg">${shapes[t] || shapes.camiseta}${print ? `<text x="30" y="40" font-size="16" text-anchor="middle">${print}</text>` : ''}</svg>`;
}
// what the hero wears: SAVE.outfit (set in the clothes shop) on top of the default look
function heroLook() {
  const o = SAVE.outfit || {}, g = SAVE.hero.g;
  return { g, age: 'young', h: 'tall', skin: SKIN[2], hair: '#2b1d14', len: g === 'f' ? 'long' : 'short', beard: g === 'm',
    top: o.top ? { t: o.top.t, c: o.top.c } : { t: 'camiseta', c: '#16a3a0' }, bottom: o.bottom ? { t: o.bottom.t === 'falda' ? 'falda' : 'pantalones', c: o.bottom.c } : { t: 'pantalones', c: '#26324d' },
    shoes: o.shoes ? o.shoes.c : '#3b2a20', sun: o.acc && o.acc.t === 'gafas', hat: o.acc && o.acc.t === 'gorra' ? 'cap' : o.acc && o.acc.t === 'sombrero' ? 'hat' : null,
    hatC: o.acc && o.acc.c, scarf: o.acc && o.acc.t === 'bufanda' ? o.acc.c : null, tie: o.acc && o.acc.t === 'corbata' ? o.acc.c : null };
}
// prices in words (up to 199): "ciento veinte"
function euroWords(n) { return n <= 100 ? numWords(n, true) : 'ciento ' + numWords(n - 100, true); }
// "No, esa es la falda…" / "No, esos son los vaqueros…": the demonstrative agrees with the item's article
function thatIsFor(t, name) { return typeof t === 'string' ? t : t[name.split(' ')[0]] || t.el; }

// ---------- ¿Quién es? · Busca a la persona: hear a description, tap the person in the crowd ----------
// def: { bg, crowd: [{ id (CHARS id), p, x, y }], rounds: [{ who, say, en, target, intro, introEn }], wrong, wrongEn, title }
function BuscaPersona(def, done) {
  Stage.set(def.bg || 'park', [], '');
  const p = UI.panel('buscap');
  const top = mgBar('👀');
  const area = el('div', { class: 'crowd' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, area, foot);
  const btns = {};
  def.crowd.forEach(c => {
    const b = el('button', { class: 'cperson', 'data-id': c.id, style: `left:${c.x}%;bottom:${c.y || 4}%;z-index:${Math.round(100 - (c.y || 4))}`, html: personSVG(c.p) });
    b.append(el('span', { class: 'cname' }, '?'));
    b.addEventListener('click', () => tap(c, b));
    area.append(b); btns[c.id] = b;
  });
  let r = 0, busy = false, finished = false;
  const R = () => def.rounds[r];
  function round() {
    busy = false; foot.textContent = '👀 ' + (r + 1) + ' / ' + def.rounds.length;
    kitDbg({ bp: { target: R().target, r } });
    top.set(R().say, R().en, R().who);
  }
  function tap(c, b) {
    if (busy || finished) return;
    if (c.id !== R().target) {
      SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
      top.set(def.wrong + ' ' + R().say, def.wrongEn + ' ' + R().en, R().who);
      return;
    }
    busy = true; SFX.good(); b.classList.add('ok'); b.querySelector('.cname').textContent = charInfo(c.id).n;
    top.set(R().intro, R().introEn, c.id, { onend: () => setTimeout(() => {
      r++;
      if (r < def.rounds.length) round();
      else if (!finished) { finished = true; UI.clear(); done(); }
    }, 700) });
  }
  setTimeout(round, 400);
}

// ---------- La tienda de ropa: bring customers what they ask for, then dress the hero (SAVE.outfit) ----------
// def: { who, items: [{ id, t, c, print, name, en, price, cat, say, sayEn }], rounds: [{ who, say, en, target, yes, yesEn, pay }],
//        thatIs, outfit: { say, en, pay, payEn, none, noneEn, total, end, endEn } }
function Tienda(def, done) {
  Stage.set('shop', [], '');
  const p = UI.panel('tienda');
  const top = mgBar('🛍️');
  const shelf = el('div', { class: 'shelf' }), side = el('div', { class: 'tside' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'twrap' }, shelf, side));
  const prev = el('div', { class: 'tprev' }), wallet = el('div', { class: 'wallet' }), payB = el('button', { class: 'tpay', onclick: () => pay() }, '✓ Pagar');
  side.append(prev, wallet, foot);
  const items = {};
  def.items.forEach(it => {
    const b = el('button', { class: 'titem', 'data-id': it.id, html: clothSVG(it.t, it.c, it.print) }, el('span', { class: 'tag' }, it.price + ' €'));
    b.addEventListener('click', () => tapItem(it, b));
    shelf.append(b); items[it.id] = b;
  });
  let r = 0, phase = 'serve', busy = false, finished = false;
  const pick = {};   // cat -> item
  const total = () => Object.values(pick).reduce((s, it) => s + it.price, 0);
  function drawSide() {
    const look = heroLook();
    for (const [cat, it] of Object.entries(pick)) {
      if (cat === 'top') look.top = { t: it.t === 'vestido' ? 'vestido' : it.t, c: it.c, print: it.print };
      if (cat === 'bottom') look.bottom = { t: it.t === 'falda' ? 'falda' : 'pantalones', c: it.c };
      if (cat === 'shoes') look.shoes = it.c;
      if (cat === 'acc') Object.assign(look, { sun: it.t === 'gafas', hat: it.t === 'gorra' ? 'cap' : it.t === 'sombrero' ? 'hat' : null, hatC: it.c, scarf: it.t === 'bufanda' ? it.c : null, tie: it.t === 'corbata' ? it.c : null });
    }
    prev.innerHTML = phase === 'outfit' ? personSVG(look) : '';
    wallet.innerHTML = '';
    wallet.append(el('div', {}, '💶 ' + SAVE.coins + ' €'));
    if (phase === 'outfit') { wallet.append(el('div', { class: 'ttotal' }, 'Total: ' + total() + ' €')); wallet.append(payB); }
  }
  function round() {
    busy = false; foot.textContent = '🛍️ ' + (r + 1) + ' / ' + def.rounds.length;
    kitDbg({ td: { phase, target: def.rounds[r].target } });
    top.set(def.rounds[r].say, def.rounds[r].en, def.rounds[r].who); drawSide();
  }
  function tapItem(it, b) {
    if (busy || finished) return;
    if (phase === 'serve') {
      const R = def.rounds[r];
      if (it.id !== R.target) {
        SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
        top.set(thatIsFor(def.thatIs, it.name) + ' ' + it.name + '. ' + R.say, 'No, that\'s ' + it.en + '. ' + R.en, R.who);
        return;
      }
      busy = true; SFX.good(); b.classList.add('ok');
      if (R.pay) payCoins(R.pay);
      top.set(R.yes, R.yesEn, def.who, { onend: () => setTimeout(() => {
        b.classList.remove('ok'); r++;
        if (r < def.rounds.length) round(); else startOutfit();
      }, 600) });
    } else {
      SFX.coin();
      if (pick[it.cat] === it) { delete pick[it.cat]; b.classList.remove('sel'); }
      else { if (pick[it.cat]) items[pick[it.cat].id].classList.remove('sel'); pick[it.cat] = it; b.classList.add('sel'); }
      kitDbg({ td: { phase, picked: Object.keys(pick) } });
      drawSide();
      top.set(it.say, it.sayEn, def.who);
    }
  }
  function startOutfit() {
    phase = 'outfit'; busy = false; foot.textContent = '🪞';
    p.classList.add('outfit');
    kitDbg({ td: { phase, picked: [] } });
    drawSide(); top.set(def.outfit.say, def.outfit.en, def.who);
  }
  function pay() {
    if (busy || finished || phase !== 'outfit') return;
    busy = true;
    const O = def.outfit, n = total();
    if (!n) { top.set(O.none, O.noneEn, def.who, { onend: finish }); return; }
    payCoins(n);
    const outfit = {};
    for (const [cat, it] of Object.entries(pick)) outfit[cat] = { id: it.id, t: it.t, c: it.c };
    SAVE.outfit = Object.assign({}, SAVE.outfit || {}, outfit); persist();
    SFX.good(); drawSide();
    top.set(O.total.replace('{n}', euroWords(n)) + ' ' + O.end, O.totalEn.replace('{n}', n) + ' ' + O.endEn, def.who, { onend: finish });
  }
  function finish() { setTimeout(() => { if (!finished) { finished = true; UI.clear(); done(); } }, 600); }
  round();
}

// ---------- El álbum de fotos: hear who is who, put each photo in the family tree ----------
// def: { who, intro, introEn, end, endEn, wrongSlot, wrongSlotEn, lines: [[x1, y1, x2, y2]], fixed: [{ id, p, name, x, y }],
//        steps: [{ item: { id, p, name, wrong, wrongEn }, say, en, x, y }] }   (x, y in %)
function ArbolFamilia(def, done) {
  Stage.set('fiesta', [], '');
  const p = UI.panel('arbol');
  const top = mgBar('📒');
  const tree = el('div', { class: 'tree' }), tray = el('div', { class: 'tray ptray' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, el('div', { class: 'amwrap' }, tree, el('div', { class: 'trayw' }, tray, foot)));
  tree.innerHTML = `<svg class="tlines" viewBox="0 0 100 100" preserveAspectRatio="none">${def.lines.map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`).join('')}</svg>`;
  const photo = (o, name) => el('div', { class: 'photo', style: `left:${o.x}%;top:${o.y}%` }, el('div', { class: 'pface', html: personSVG(o.p, 'face') }), el('span', { class: 'plab' }, name));
  def.fixed.forEach(f => tree.append(photo(f, f.name)));
  let si = 0, sel = null, busy = false, finished = false;
  const S = () => def.steps[si];
  function drawTray() {
    tray.innerHTML = '';
    shuffle(def.steps.slice(si).map(s => s.item)).forEach(o => {
      const b = el('button', { class: 'it pit' + (sel === o.id ? ' sel' : ''), 'data-id': o.id, html: personSVG(o.p, 'face') });
      b.addEventListener('click', () => chooseItem(o));
      tray.append(b);
    });
    foot.textContent = '📒 ' + Math.min(si + 1, def.steps.length) + ' / ' + def.steps.length;
  }
  function drawSlots() {
    tree.querySelectorAll('.slot').forEach(s => s.remove());
    def.steps.slice(si).forEach((s, k) => {
      const b = el('button', { class: 'slot' + (sel ? ' live' : ''), 'data-k': String(si + k), style: `left:${s.x}%;top:${s.y}%` }, '?');
      b.addEventListener('click', () => chooseSlot(si + k));
      tree.append(b);
    });
    kitDbg({ af: { item: S().item.id, slot: si } });
  }
  function step() { sel = null; drawTray(); drawSlots(); top.set(S().say, S().en, def.who); }
  function chooseItem(o) {
    if (busy || finished) return;
    if (o.id !== S().item.id) {
      SFX.soft(); sel = null; drawTray(); drawSlots();
      top.set(o.wrong + ' ' + S().say, o.wrongEn + ' ' + S().en, def.who);
      return;
    }
    sel = o.id; SFX.coin(); drawTray(); drawSlots();
  }
  function chooseSlot(k) {
    if (busy || finished) return;
    if (!sel) { SFX.soft(); tray.classList.add('shake'); setTimeout(() => tray.classList.remove('shake'), 400); return; }
    if (k !== si) {
      SFX.soft(); const sl = tree.querySelector(`.slot[data-k="${k}"]`); if (sl) { sl.classList.add('shake'); setTimeout(() => sl.classList.remove('shake'), 400); }
      top.set(def.wrongSlot + ' ' + S().say, def.wrongSlotEn + ' ' + S().en, def.who);
      return;
    }
    SFX.good(); busy = true;
    const s = S(); tree.append(photo({ x: s.x, y: s.y, p: s.item.p }, s.item.name)); tree.lastChild.classList.add('pop');
    si++; sel = null;
    setTimeout(() => {
      busy = false;
      if (si < def.steps.length) step();
      else { busy = true; drawTray(); tree.querySelectorAll('.slot').forEach(x => x.remove()); top.set(def.end, def.endEn, def.who, { onend: () => setTimeout(() => { if (!finished) { finished = true; UI.clear(); done(); } }, 700) }); }
    }, 650);
  }
  busy = true; drawTray();
  top.set(def.intro, def.introEn, def.who, { onend: () => setTimeout(() => { busy = false; step(); }, 300) });
}

// ---------- ¿A ti también?: someone says what they like / don't like; answer también / tampoco / sí / no ----------
// def: { opts: [{ k, es, en }], again, againEn, end, endEn, rounds: [{ who, pic, say, en, pos, same, sameEn, diff, diffEn }] }
// pos = true for "me gusta / me encanta", false for "no me gusta". Valid: pos → también | no; not pos → tampoco | sí.
function ATiTambien(def, done) {
  Stage.set('fiesta', [], '');
  const p = UI.panel('atitambien');
  const top = mgBar('🎉');
  const card = el('div', { class: 'tcard' }), btns = el('div', { class: 'tbtns' }), foot = el('div', { class: 'small kitfoot' });
  p.append(top.bar, card, btns, foot);
  let r = 0, busy = false, finished = false, same = 0;
  const R = () => def.rounds[r];
  def.opts.forEach(o => {
    countExposure(o.es);
    // plain text: a tappable word inside the button would swallow the tap (it opens the gloss instead of answering)
    const b = el('button', { class: 'abtn', 'data-k': o.k }, el('span', {}, o.es), el('span', { class: 'en' + (SAVE.settings.showEN ? ' on' : '') }, o.en));
    b.addEventListener('click', () => answer(o, b));
    btns.append(b);
  });
  function round() {
    busy = false; card.innerHTML = '';
    const ci = charInfo(R().who);
    card.append(el('span', { class: 'tface' }, ci.e), el('span', { class: 'tpic' }, R().pic), el('b', { class: 'tname' }, ci.n));
    foot.textContent = '🤝 ' + same + ' · ' + (r + 1) + ' / ' + def.rounds.length;
    kitDbg({ at: { pos: R().pos, r } });
    top.set(R().say, R().en, R().who);
  }
  function answer(o, b) {
    if (busy || finished) return;
    const ok = R().pos ? (o.k === 'tambien' || o.k === 'no') : (o.k === 'tampoco' || o.k === 'si');
    if (!ok) {
      SFX.soft(); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400);
      top.set(def.again + ' ' + R().say, def.againEn + ' ' + R().en, R().who, { rate: 0.85 });
      return;
    }
    busy = true; SFX.good(); b.classList.add('ok');
    const agree = o.k === 'tambien' || o.k === 'tampoco'; if (agree) same++;
    top.set(o.es, o.en, 'h', { onend: () => setTimeout(() => {
      b.classList.remove('ok');
      top.set(agree ? R().same : R().diff, agree ? R().sameEn : R().diffEn, R().who, { onend: () => setTimeout(() => {
        r++;
        if (r < def.rounds.length) round();
        else { foot.textContent = '🤝 ' + same; const low = same < 3 && def.endLow; top.set(low ? def.endLow : def.end, low ? def.endLowEn : def.endEn, def.who, { onend: () => setTimeout(() => { if (!finished) { finished = true; UI.clear(); done(); } }, 600) }); }
      }, 500) });
    }, 250) });
  }
  setTimeout(round, 400);
}

const PERFIL_LABELS = 'Correo electrónico · Nombre completo · Fecha de nacimiento · Contraseña · Nombre de usuario';
// ---------- Instagram: the hero's profile fills in while Irene explains (like Form), and posts to look at ----------
const Perfil = {
  box: null,
  show() {
    this.hide();
    if (!SAVE.insta) SAVE.insta = {};
    this.box = el('div', { class: 'insta' });
    $('#dlgroot').append(this.box);
    countExposure(PERFIL_LABELS); persist();
    this.draw();
  },
  set(k, v) { if (!SAVE.insta) SAVE.insta = {}; SAVE.insta[k] = v; persist(); this.draw(); },
  draw() {
    if (!this.box) return;
    const I = SAVE.insta || {}, h = SAVE.hero, b = this.box;
    const year = new Date().getFullYear() - (h.age || 31);
    const rows = [['Correo electrónico', I.mail ? (h.email || 'hola@correo.es') : ''], ['Nombre completo', I.full ? (h.name || 'Mohammed') + ' ' + (h.surname || 'García') : ''],
      ['Fecha de nacimiento', I.birth ? '•• / •• / ' + year : ''], ['Contraseña', I.pass ? '••••••••••••' : ''],
      ['Nombre de usuario', I.user ? '@' + (h.name || 'mohammed').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') + '_y_zeta' : '']];
    b.innerHTML = '';
    b.append(el('div', { class: 'ih' }, '📷 Instagram'));
    if (I.done) {
      b.append(el('div', { class: 'iprof' }, el('div', { class: 'iav', html: I.photo ? personSVG(heroLook(), 'face') : '' }),
        el('div', {}, el('b', {}, rows[4][1] || '@'), el('div', { class: 'small' }, '0 publicaciones · ' + (I.follow || 0) + ' seguidos'))));
      for (const [k, ke] of [['bio', 'bioEn'], ['likes', 'likesEn']]) if (h[k]) { const es = T(h[k]); countExposure(es); b.append(el('div', { class: 'ibio' }, UI.richText(es, wordCtx(es, T(h[ke] || ''), 'h')))); }
    } else {
      rows.forEach(([k, v]) => b.append(el('div', { class: 'fr' }, el('span', {}, k), el('b', {}, v))));
      if (I.photo) b.append(el('div', { class: 'iav', html: personSVG(heroLook(), 'face') }));
    }
  },
  // a post: { user, pic, likes, caption: [es, en], comments: [[user, es, en]] }
  post(P) {
    this.hide();
    this.box = el('div', { class: 'insta post' });
    $('#dlgroot').append(this.box);
    const rt = ([es, en]) => { countExposure(es); return UI.richText(es, wordCtx(es, en, 'n')); };
    this.box.append(el('div', { class: 'ih' }, '📷 ' + P.user), el('div', { class: 'ipic' }, P.pic), el('div', { class: 'ilikes' }, '❤️ ' + P.likes + ' me gusta'),
      el('div', { class: 'icap' }, rt(P.caption)), ...P.comments.map(([u, es, en]) => el('div', { class: 'icom' }, el('b', {}, u + ' '), rt([es, en]))));
  },
  hide() { if (this.box) this.box.remove(); this.box = null; },
};
