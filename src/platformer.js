// ===== platformer.js: game loop, input, drawing, platform levels =====
'use strict';
const VW = 960, VH = 540, TS = 32, ROWS = 17, GROUND = 14;

const Game = {
  cv: null, ctx: null, scene: null, keys: new Set(), pressed: new Set(), t: 0, last: 0,
  init() {
    this.cv = $('#cv'); this.ctx = this.cv.getContext('2d');
    const fit = () => {
      const s = Math.min(window.innerWidth / VW, window.innerHeight / VH);
      const g = $('#game'); g.style.width = VW * s + 'px'; g.style.height = VH * s + 'px';
      document.documentElement.style.setProperty('--s', s);
    };
    window.addEventListener('resize', fit); fit();
    window.addEventListener('keydown', e => {
      if (e.target && e.target.tagName === 'INPUT') return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      if (Dialogue.active) { Dialogue.onKey && Dialogue.onKey(e.key); return; }
      if (!this.keys.has(e.key)) this.pressed.add(e.key);
      this.keys.add(e.key);
      this.scene && this.scene.onKey && this.scene.onKey(e.key);
    });
    window.addEventListener('keyup', e => this.keys.delete(e.key));
    // touch pad
    document.querySelectorAll('#pad [data-k]').forEach(b => {
      const k = b.dataset.k;
      const on = e => { e.preventDefault(); SFX.ensure(); if (Dialogue.active) { if (k === 'e') Dialogue.onKey && Dialogue.onKey('Enter'); return; } if (!this.keys.has(k)) this.pressed.add(k); this.keys.add(k); this.scene && this.scene.onKey && this.scene.onKey(k); };
      const off = e => { e.preventDefault(); this.keys.delete(k); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
    });
    requestAnimationFrame(ts => this.frame(ts));
  },
  setScene(s) { this.scene = s; this.keys.clear(); this.pressed.clear(); s && s.enter && s.enter(); $('#pad').classList.toggle('show', !!(s && s.pad)); },
  down(...ks) { return ks.some(k => this.keys.has(k)); },
  hit(...ks) { return ks.some(k => this.pressed.has(k)); },
  frame(ts) {
    const dt = Math.min(1 / 30, (ts - this.last) / 1000 || 0); this.last = ts; this.t += dt;
    if (this.scene) {
      if (!Dialogue.active && this.scene.update) this.scene.update(dt);
      this.ctx.save(); this.scene.draw && this.scene.draw(this.ctx, dt); this.ctx.restore();
    }
    this.pressed.clear();
    requestAnimationFrame(t => this.frame(t));
  },
};

// ---------- drawing helpers ----------
const SKIES = {
  day: ['#7ec8f2', '#cfefff'], evening: ['#f59e6b', '#ffd59e'], night: ['#0f1a3a', '#36407a'],
  tower: ['#a7d3f5', '#e9f6ff'], class: ['#f7e7c4', '#fff6e3'],
};
function sky(ctx, mode, camX = 0) {
  const [a, b] = SKIES[mode] || SKIES.day;
  const g = ctx.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, a); g.addColorStop(1, b);
  ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  if (mode === 'night') {
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 60; i++) { const x = (i * 137 + 50 - camX * 0.05) % VW, y = (i * 71) % 260; ctx.globalAlpha = 0.3 + 0.7 * Math.abs(Math.sin(Game.t + i)); ctx.fillRect((x + VW) % VW, y, 2, 2); }
    ctx.globalAlpha = 1; ctx.fillStyle = '#fdf6c3'; ctx.beginPath(); ctx.arc(800, 80, 34, 0, 7); ctx.fill();
  } else {
    ctx.fillStyle = mode === 'evening' ? '#ffe9a8' : '#fff7b0'; ctx.beginPath(); ctx.arc(820, 90, 40, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 6; i++) { const x = ((i * 260 - camX * 0.15 + Game.t * 8) % (VW + 300) + VW + 300) % (VW + 300) - 150, y = 50 + (i * 53) % 140; cloud(ctx, x, y); }
  }
  // far skyline
  ctx.fillStyle = mode === 'night' ? '#1b2552' : mode === 'evening' ? '#d9826a' : '#9cc3dd';
  for (let i = 0; i < 40; i++) {
    const w = 60 + (i * 37) % 70, h = 90 + (i * 53) % 150, x = ((i * 95 - camX * 0.3) % 3800 + 3800) % 3800 - 200;
    if (x > VW + 100) continue;
    ctx.fillRect(x, GROUND * TS - h, w, h);
    if (i % 7 === 0) { ctx.fillRect(x + w / 2 - 6, GROUND * TS - h - 30, 12, 30); }
  }
}
function cloud(ctx, x, y) { ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.arc(x + 25, y - 10, 26, 0, 7); ctx.arc(x + 52, y, 20, 0, 7); ctx.fill(); }
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
function emoji(ctx, e, x, y, size) { ctx.font = `${size}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, x, y); }
function label(ctx, text, x, y, size = 16, color = '#1d2433', bg = null, pad = 6) {
  ctx.font = `700 ${size}px "Nunito","Trebuchet MS",sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (bg) { const w = ctx.measureText(text).width + pad * 2; ctx.fillStyle = bg; rr(ctx, x - w / 2, y - size * 0.75, w, size * 1.5, 8); ctx.fill(); }
  ctx.fillStyle = color; ctx.fillText(text, x, y);
}
function drawHero(ctx, x, y, face, run, air, g, hurt) {
  // x,y = bottom-centre
  if (hurt && Math.floor(Game.t * 20) % 2) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(face, 1);
  const leg = air ? 4 : Math.sin(run * 14) * 6;
  const o = (typeof SAVE !== 'undefined' && SAVE.outfit) || {};             // World 3: clothes bought in the shop
  const skirt = o.top && o.top.t === 'vestido' ? o.top.c : o.bottom && o.bottom.t === 'falda' ? o.bottom.c : null;
  ctx.fillStyle = skirt ? '#c98c5a' : (o.bottom ? o.bottom.c : '#26324d'); ctx.fillRect(-8 + leg * 0.4, -12, 6, 12); ctx.fillRect(2 - leg * 0.4, -12, 6, 12);
  if (o.shoes) { ctx.fillStyle = o.shoes.c; ctx.fillRect(-9 + leg * 0.4, -3, 8, 3); ctx.fillRect(1 - leg * 0.4, -3, 8, 3); }
  if (skirt) { ctx.fillStyle = skirt; ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(10, -14); ctx.lineTo(14, -4); ctx.lineTo(-14, -4); ctx.fill(); }
  ctx.fillStyle = o.top ? o.top.c : '#16a3a0'; rr(ctx, -11, -30, 22, 20, 6); ctx.fill();          // shirt (teal by default)
  if (!o.top) { ctx.fillStyle = '#f2c94c'; ctx.fillRect(-11, -18, 22, 3); }                       // stripe
  if (o.acc && o.acc.t === 'corbata') { ctx.fillStyle = o.acc.c; ctx.fillRect(-1, -29, 3, 14); }
  if (o.acc && o.acc.t === 'bufanda') { ctx.fillStyle = o.acc.c; ctx.fillRect(-10, -31, 20, 5); ctx.fillRect(3, -28, 5, 12); }
  // head (side view, facing +x): neck, face, nose, then hair / beard, ear, eye
  const SKIN = '#c98c5a', SKIN_D = '#a86f43', HAIR = '#2b1d14';
  ctx.fillStyle = SKIN; ctx.fillRect(-3, -33, 6, 5);                                   // neck
  ctx.beginPath(); ctx.ellipse(0, -40, 10, 11, 0, 0, 7); ctx.fill();                   // face
  ctx.beginPath(); ctx.ellipse(9.5, -38.5, 2.4, 2.8, 0, 0, 7); ctx.fill();             // nose
  ctx.fillStyle = HAIR;
  if (g === 'f') {
    ctx.beginPath(); ctx.moveTo(-10.5, -26); ctx.quadraticCurveTo(-13, -53, 1, -52);  // long hair down the back
    ctx.quadraticCurveTo(11, -51.5, 10.5, -43); ctx.quadraticCurveTo(5, -47, -2, -46); // fringe
    ctx.quadraticCurveTo(-5, -40, -3, -26); ctx.closePath(); ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(-10, -35); ctx.quadraticCurveTo(-12.5, -52, 1, -52);   // short hair: nape → crown
    ctx.quadraticCurveTo(10.5, -52, 10, -45); ctx.quadraticCurveTo(5, -47.5, -1, -45.5); // quiff → hairline
    ctx.quadraticCurveTo(-4.5, -44, -5, -39); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-5.5, -41); ctx.lineTo(-8.6, -33);                       // beard: sideburn → jaw
    ctx.arc(0, -40, 11.2, 2.36, 0.25, true);                                             //   → round the chin
    ctx.quadraticCurveTo(8, -36.5, 4.5, -35.5);                                          //   moustache
    ctx.quadraticCurveTo(-1, -33, -4, -40); ctx.closePath(); ctx.fill();                 //   trimmed cheek line back up
    ctx.fillStyle = '#9b5a3c'; ctx.fillRect(4.5, -34.4, 3.5, 1.2);                      // mouth
  }
  if (g !== 'f') { ctx.fillStyle = SKIN; ctx.beginPath(); ctx.ellipse(-3.5, -39.5, 2.4, 3, 0, 0, 7); ctx.fill();
    ctx.fillStyle = SKIN_D; ctx.beginPath(); ctx.ellipse(-3.2, -39.5, 1.1, 1.7, 0, 0, 7); ctx.fill(); } // ear
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(5, -41.5, 2.4, 2.6, 0, 0, 7); ctx.fill();  // eye
  ctx.fillStyle = '#111'; ctx.beginPath(); ctx.ellipse(6, -41.3, 1.3, 1.8, 0, 0, 7); ctx.fill();
  ctx.fillStyle = HAIR; ctx.fillRect(2.5, -45.6, 6, 1.4);                              // eyebrow
  if (o.acc && o.acc.t === 'gafas') {                                                   // sunglasses: lens + arm to the ear
    ctx.fillStyle = '#111'; ctx.fillRect(-3, -42.6, 6, 1.3);
    rr(ctx, 1.5, -44.5, 8.5, 5.5, 2.2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(3, -43.4, 2.5, 1.2);
  }
  if (o.acc && o.acc.t === 'gorra') { ctx.fillStyle = o.acc.c; ctx.beginPath(); ctx.arc(0, -46, 11, Math.PI, 0); ctx.fill(); ctx.fillRect(0, -48, 16, 3); }
  if (o.acc && o.acc.t === 'sombrero') { ctx.fillStyle = o.acc.c; ctx.fillRect(-16, -50, 32, 4); rr(ctx, -9, -62, 18, 13, 3); ctx.fill(); }
  ctx.restore();
}
// col / eye / k: Equis (World 9) is black with yellow eyes, the kittens are drawn small (k < 1)
function drawCat(ctx, x, y, t, face = 1, col = '#8f98a8', eye = '#7CFC9A', k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(face * k, k);
  const b = Math.sin(t * 18) * 2;
  ctx.fillStyle = col;
  rr(ctx, -16, -16 + b * 0.3, 28, 12, 6); ctx.fill();                       // body
  ctx.beginPath(); ctx.arc(14, -18, 9, 0, 7); ctx.fill();                   // head
  ctx.beginPath(); ctx.moveTo(8, -24); ctx.lineTo(10, -33); ctx.lineTo(15, -26); ctx.fill();
  ctx.beginPath(); ctx.moveTo(15, -26); ctx.lineTo(20, -33); ctx.lineTo(21, -23); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-15, -12); ctx.quadraticCurveTo(-28, -18 + b, -24, -30); ctx.stroke(); // tail
  ctx.fillRect(-12, -6, 4, 6 + b); ctx.fillRect(6, -6, 4, 6 - b);
  ctx.fillStyle = eye; ctx.fillRect(16, -21, 3, 3);                        // eye (green: Zeta, yellow: Equis)
  ctx.restore();
}

// ---------- level building ----------
function buildLevel(def) {
  const W = def.width, map = new Uint8Array(W * ROWS);
  const set = (x, y, v) => { if (x >= 0 && x < W && y >= 0 && y < ROWS) map[y * W + x] = v; };
  for (let x = 0; x < W; x++) for (let y = GROUND; y < ROWS; y++) set(x, y, 1);
  for (const [gx, gw] of def.gaps || []) for (let x = gx; x < gx + gw; x++) for (let y = GROUND; y < ROWS; y++) set(x, y, 0);
  for (const [px, py, pw, t] of def.plats || []) for (let x = px; x < px + pw; x++) set(x, py, t === 'p' ? 5 : 2);
  for (const [sx, sh] of def.steps || []) for (let i = 0; i < sh; i++) for (let y = GROUND - 1 - i; y < GROUND; y++) set(sx + i, y, 2);
  const qmap = {};
  for (const [qx, qy, c] of def.q || []) { set(qx, qy, 3); qmap[qy * W + qx] = c; }
  const coins = [];
  for (const [cx, cy, n] of def.coins || []) for (let i = 0; i < (n || 1); i++) coins.push({ x: (cx + i) * TS + 16, y: cy * TS + 16, got: false });
  const stickers = (def.stickers || []).map(([x, y, es]) => mkSticker(x * TS + 16, y * TS + 16, es));
  const npcs = (def.npcs || []).map(([x, id, script, opt]) => Object.assign({ x: x * TS + 16, y: GROUND * TS, id, script, talked: false }, opt || {}));
  const enemies = (def.enemies || []).map(x => ({ x: x * TS, y: GROUND * TS - 22, vx: -50, alive: true, w: 26, h: 22, sq: 0 }));
  const signs = (def.signs || []).map(([x, es, en]) => ({ x: x * TS + 16, es, en, seen: false }));
  // World 6: fruit stalls that drop rolling oranges (jump over them; like pigeons, they only cost hearts)
  const stalls = (def.fruit || []).map(x => ({ x: x * TS, t: 1 + Math.random() }));
  // World 7: terrace umbrellas you bounce on (a springy top) and waiters with trays who walk the terraces (only hearts)
  const umbrellas = (def.umbrellas || []).map(([x, y]) => ({ x: x * TS + 16, y: y * TS, sq: 0 }));
  const waiters = (def.waiters || []).map(x => ({ x: x * TS, x0: x * TS, vx: 55, w: 26, h: 52, t: 0 }));
  // World 8: firecrackers on the ground (they fizz, then «¡PUM!»; only hearts) and hail (weather zones: [x, 'rain'|'hail'|'sun'])
  const crackers = (def.petardos || []).map(x => ({ x: x * TS + 16, t: 1 + Math.random() * 2 }));
  return { def, W, map, qmap, coins, stickers, npcs, enemies, signs, stalls, umbrellas, waiters, crackers, hail: [], hailT: 1, rolls: [], pops: [], parts: [] };
}
function mkSticker(x, y, es) {
  const v = VOCAB.find(e => e.es === es && e.u >= 0);
  return { x, y, es, v, got: false, pic: v ? (v.num != null ? String(v.num) : v.pic) : '💬', say: v ? stickerSay(v) : es };
}
function stickerSay(v) {
  // turn the album entry into something natural to say aloud
  let s = v.es.replace(/\s*\([^)]*\)/g, '').split(' / ')[0];
  return s.replace(/^el\/la /, 'el ').replace(/^[¡¿]?(.*?)[!?.]?$/, '$1');
}

// ---------- platform scene ----------
function PlatformScene(def, onFinish) {
  const L = buildLevel(def);
  const P = { x: 3 * TS, y: GROUND * TS, vx: 0, vy: 0, w: 22, h: 50, ground: true, face: 1, run: 0, inv: 0, coy: 0, buf: 0, hearts: 3, safeX: 3 * TS };
  const seenB = new Set();
  let camX = 0, near = null, time = def.time || 'day', wx = 'sun', finished = false, zetas = (def.zeta || []).map(x => ({ x: x * TS, y: GROUND * TS, run: false, gone: false }));
  // World 9: the black cat Equis runs ahead like Zeta; rival runners (charId) pass you; flags («¡Ánimo!») along the Gymkhana route
  const equis = (def.equis || []).map(x => ({ x: x * TS, y: GROUND * TS, run: false, gone: false }));
  const runners = (def.runners || []).map(([x, id]) => ({ x: x * TS, id, run: false }));
  const flags = (def.banderas || []).map(x => ({ x: x * TS + 16, got: false }));
  const solid = (tx, ty) => { if (tx < 0 || tx >= L.W) return true; if (ty < 0) return false; if (ty >= ROWS) return false; const v = L.map[ty * L.W + tx]; return v === 1 || v === 2 || v === 3 || v === 4; };
  const tile = (tx, ty) => (tx < 0 || tx >= L.W || ty < 0 || ty >= ROWS) ? 0 : L.map[ty * L.W + tx];
  const sc = {
    pad: true,
    enter() { UI.clear(); hud(); if (def.intro) setTimeout(() => Dialogue.run(def.intro), 300); },
    resume() { hud(); },
    onKey(k) {
      if ((k === 'e' || k === 'Enter' || k === 'ArrowDown' || k === 's') && near) talk(near);
      if (k === 'Escape') Screens.map();
    },
    update(dt) {
      if (finished) return;
      const left = Game.down('ArrowLeft', 'a', 'A'), right = Game.down('ArrowRight', 'd', 'D');
      const acc = P.ground ? 1900 : 1300, max = 250;
      if (left) { P.vx = Math.max(-max, P.vx - acc * dt); P.face = -1; }
      else if (right) { P.vx = Math.min(max, P.vx + acc * dt); P.face = 1; }
      else { P.vx *= P.ground ? Math.pow(0.0008, dt) : Math.pow(0.2, dt); if (Math.abs(P.vx) < 5) P.vx = 0; }
      if (Game.hit(' ', 'ArrowUp', 'w', 'W', 'z')) P.buf = 0.14;
      P.buf -= dt; P.coy -= dt;
      if (P.buf > 0 && (P.ground || P.coy > 0)) { P.vy = -640; P.ground = false; P.coy = 0; P.buf = 0; SFX.jump(); }
      if (!Game.down(' ', 'ArrowUp', 'w', 'W', 'z') && P.vy < -250) P.vy = -250;
      P.vy = Math.min(900, P.vy + 1750 * dt);
      // horizontal move
      P.x += P.vx * dt;
      const top = P.y - P.h, l = P.x - P.w / 2, r = P.x + P.w / 2;
      for (let ty = Math.floor(top / TS); ty <= Math.floor((P.y - 1) / TS); ty++) {
        if (P.vx > 0 && solid(Math.floor(r / TS), ty)) { P.x = Math.floor(r / TS) * TS - P.w / 2 - 0.01; P.vx = 0; }
        if (P.vx < 0 && solid(Math.floor(l / TS), ty)) { P.x = (Math.floor(l / TS) + 1) * TS + P.w / 2 + 0.01; P.vx = 0; }
      }
      // vertical move
      const prevY = P.y; P.y += P.vy * dt;
      const wasGround = P.ground; P.ground = false;
      const lx = Math.floor((P.x - P.w / 2 + 2) / TS), rx = Math.floor((P.x + P.w / 2 - 2) / TS);
      if (P.vy >= 0) {
        const ty = Math.floor(P.y / TS);
        for (let tx = lx; tx <= rx; tx++) {
          const t = tile(tx, ty);
          if (solid(tx, ty) || (t === 5 && prevY <= ty * TS + 1)) { P.y = ty * TS; P.vy = 0; P.ground = true; }
        }
      } else {
        const ty = Math.floor((P.y - P.h) / TS);
        for (let tx = lx; tx <= rx; tx++) if (solid(tx, ty)) { P.y = (ty + 1) * TS + P.h; P.vy = 30; bumpBlock(tx, ty); break; }
      }
      if (wasGround && !P.ground) P.coy = 0.1;
      if (P.ground && !gapNear(P.x)) P.safeX = P.x;
      if (P.ground) P.run += dt * Math.abs(P.vx) / 200;
      if (P.y > ROWS * TS + 60) { hurt(true); }
      if (P.inv > 0) P.inv -= dt;
      // time of day changes
      for (const [x, m] of def.timeAt || []) if (P.x > x * TS) time = m;
      // World 8: the weather changes along the street; hail only costs hearts, and the umbrella (a ? block) keeps it off
      wx = 'sun'; for (const [x, m] of def.weather || []) if (P.x > x * TS) wx = m;
      if (P.umb > 0) P.umb -= dt;
      if (wx === 'hail') { L.hailT -= dt; if (L.hailT <= 0) { L.hailT = 0.5 + Math.random() * 0.5; L.hail.push({ x: P.x + Math.random() * 760 - 260, y: -10, vy: 300 + Math.random() * 120 }); } }
      for (const h of L.hail) {
        h.y += h.vy * dt; if (h.y > GROUND * TS) h.gone = true;
        if (!h.gone && Math.abs(h.x - P.x) < 14 && h.y > P.y - P.h && h.y < P.y) {
          h.gone = true;
          if (P.umb > 0) floatText(h.x, P.y - P.h - 20, '☂️ ¡Plin!');
          else if (P.inv <= 0) { hurt(false); floatText(h.x, P.y - P.h - 20, '¡Ay! ¡Graniza!'); }
        }
      }
      L.hail = L.hail.filter(h => !h.gone);
      for (const c of L.crackers) {
        if (Math.abs(c.x - P.x) > 600) continue;
        c.t -= dt;
        if (c.t <= 0) {
          c.t = 2.2 + Math.random() * 1.2; SFX.bump(); floatText(c.x, GROUND * TS - 60, '¡PUM!');
          if (Math.abs(c.x - P.x) < 34 && P.y > GROUND * TS - 40 && P.inv <= 0) hurt(false);
        }
      }
      // coins & stickers
      for (const c of L.coins) if (!c.got && Math.abs(c.x - P.x) < 20 && Math.abs(c.y - (P.y - 25)) < 34) { c.got = true; SAVE.coins++; SFX.coin(); hud(); }
      for (const s of L.stickers) if (!s.got && Math.abs(s.x - P.x) < 24 && Math.abs(s.y - (P.y - 25)) < 38) collectSticker(s);
      for (const p of L.pops) { p.vy += 900 * dt; p.y += p.vy * dt; p.t -= dt; if (p.sticker && p.vy > 0 && p.y >= p.y0 - 40) { p.vy = 0; p.y = p.y0 - 40; } }
      L.pops = L.pops.filter(p => p.t > 0 || p.sticker && !p.sticker.got);
      for (const p of L.pops) if (p.sticker && !p.sticker.got) { p.sticker.x = p.x; p.sticker.y = p.y; if (Math.abs(p.x - P.x) < 26 && Math.abs(p.y - (P.y - 25)) < 40) collectSticker(p.sticker); }
      // enemies
      for (const e of L.enemies) {
        if (!e.alive) { e.sq += dt; continue; }
        e.x += e.vx * dt;
        const fx = Math.floor((e.x + (e.vx > 0 ? e.w : 0)) / TS);
        if (solid(fx, GROUND - 1) || !solid(fx, GROUND)) e.vx *= -1;
        if (Math.abs(e.x + e.w / 2 - P.x) < (e.w + P.w) / 2 - 2 && P.y > e.y - 4 && P.y - P.h < e.y + e.h) {
          if (P.vy > 50 && P.y - e.y < 16) { e.alive = false; P.vy = -420; SFX.bump(); SAVE.coins++; hud(); floatText(e.x, e.y - 20, '¡Adiós, paloma!'); }
          else if (P.inv <= 0) hurt(false);
        }
      }
      // rolling fruit (World 6 stalls): a stall near you drops an orange every ~3 s; it rolls left along the street
      for (const s of L.stalls) {
        if (Math.abs(s.x - P.x) > 520 || s.x < P.x - 60) continue;
        s.t -= dt; if (s.t <= 0) { s.t = 2.6 + Math.random(); L.rolls.push({ x: s.x, y: GROUND * TS - 12, vx: -170, a: 0 }); }
      }
      for (const o of L.rolls) {
        o.x += o.vx * dt; o.a += o.vx * dt / 12;
        if (!solid(Math.floor(o.x / TS), GROUND)) o.gone = true;
        if (Math.abs(o.x - P.x) < 18 && P.y > o.y - 10 && P.y - P.h < o.y + 10 && P.inv <= 0) { o.gone = true; hurt(false); floatText(o.x, o.y - 30, '¡Uy, una naranja!'); }
      }
      L.rolls = L.rolls.filter(o => !o.gone && o.x > camX - 60);
      // terrace umbrellas (World 7): land on the top and you bounce high
      for (const u of L.umbrellas) {
        if (u.sq > 0) u.sq -= dt;
        if (P.vy > 0 && Math.abs(P.x - u.x) < 46 && prevY <= u.y + 2 && P.y >= u.y) { P.y = u.y; P.vy = -860; P.ground = false; u.sq = 0.25; SFX.jump(); }
      }
      // waiters with trays (World 7): they walk 3 tiles each way; jump over them, or bounce off the tray
      for (const w of L.waiters) {
        w.x += w.vx * dt; w.t += dt;
        if (w.x > w.x0 + 3 * TS || w.x < w.x0 - 3 * TS) { w.vx *= -1; w.x = Math.max(w.x0 - 3 * TS, Math.min(w.x0 + 3 * TS, w.x)); }
        const wy = GROUND * TS;
        if (Math.abs(w.x - P.x) < (w.w + P.w) / 2 - 2 && P.y > wy - w.h - 4 && P.y - P.h < wy) {
          if (P.vy > 50 && P.y - (wy - w.h) < 16) { P.vy = -460; SFX.bump(); floatText(w.x, wy - w.h - 20, '¡Ay, mi bandeja!'); }
          else if (P.inv <= 0) { hurt(false); floatText(w.x, wy - w.h - 20, '¡Perdona!'); }
        }
      }
      for (const b of def.buildings || []) if (!seenB.has(b) && Math.abs((b[0] + b[1] / 2) * TS - P.x) < 120) { seenB.add(b); if (b[3]) { countExposure(b[3].toLowerCase()); persist(); } }
      // signs
      for (const s of L.signs) {
        const d = Math.abs(s.x - P.x);
        if (d < 70 && !s.seen) { s.seen = true; const t = T(s.es); countExposure(t); persist(); Voice.say(t); }
      }
      // zeta
      for (const z of zetas) {
        if (z.gone) continue;
        if (!z.run && z.x - P.x < 260) { z.run = true; Voice.say('¡Miau!', { v: CHARS.z.v }); }
        if (z.run) { z.x += 420 * dt; z.y = GROUND * TS - Math.abs(Math.sin(z.x / 60)) * 26; if (z.x - camX > VW + 80) z.gone = true; }
      }
      for (const z of equis) {
        if (z.gone) continue;
        if (!z.run && z.x - P.x < 240) { z.run = true; Voice.say('¡Miau!', { v: CHARS.z.v, pitch: 0.8 }); }
        if (z.run) { z.x += 380 * dt; z.y = GROUND * TS - Math.abs(Math.sin(z.x / 60)) * 30; if (z.x - camX > VW + 80) z.gone = true; }
      }
      for (const r of runners) { if (!r.run && Math.abs(r.x - P.x) < 300) r.run = true; if (r.run && r.x < L.W * TS) r.x += 300 * dt; }
      for (const f of flags) if (!f.got && Math.abs(f.x - P.x) < 34) { f.got = true; SFX.coin(); floatText(f.x, GROUND * TS - 110, '🏁 ¡Ánimo!'); }
      // NPC proximity
      near = null;
      for (const n of L.npcs) if (Math.abs(n.x - P.x) < 46 && P.ground) near = n;
      $('#pad').classList.toggle('talk', !!near);
      // exit
      if (P.x > def.exit * TS) {
        const need = def.exitNeeds && L.npcs.find(n => n.script === def.exitNeeds && !n.talked);
        if (need) { P.x = def.exit * TS - 4; P.vx = -80; if (!sc._warned || Game.t - sc._warned > 3) { sc._warned = Game.t; UI.toast(T(def.exitMsg || '¿Y Zeta? Habla con la gente.')); Voice.say(T(def.exitMsg || '¿Y Zeta? Habla con la gente.')); } }
        else { finished = true; SFX.good(); setTimeout(() => onFinish(), 500); }
      }
      camX = Math.max(0, Math.min(L.W * TS - VW, P.x - VW * 0.4));
    },
    draw(ctx) {
      sky(ctx, time, camX);
      if (wx === 'rain' || wx === 'hail') {   // World 8: grey sky, dark clouds, rain
        ctx.fillStyle = 'rgba(80,92,110,.42)'; ctx.fillRect(0, 0, VW, VH);
        ctx.fillStyle = 'rgba(70,78,92,.9)'; for (let i = 0; i < 6; i++) cloud(ctx, ((i * 190 - camX * 0.2) % (VW + 200) + VW + 200) % (VW + 200) - 100, 46 + (i % 2) * 22);
        if (wx === 'rain') { ctx.strokeStyle = 'rgba(220,235,250,.7)'; ctx.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = (i * 53 + Game.t * 40) % VW, y = (i * 71 + Game.t * 520) % VH; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y + 14); ctx.stroke(); } }
      }
      ctx.translate(-Math.round(camX), 0);
      // falla monuments (World 8): drawn behind the tiles; climb them on their plats / steps
      for (const [fx, fw, fh] of def.fallas || []) {
        const x = fx * TS, w = fw * TS, h = fh * TS, g = GROUND * TS;
        if (x > camX + VW || x + w < camX) continue;
        ctx.fillStyle = '#a67c62'; ctx.beginPath(); ctx.moveTo(x, g); ctx.lineTo(x + w * 0.3, g - h); ctx.lineTo(x + w * 0.7, g - h); ctx.lineTo(x + w, g); ctx.fill();
        ['🤡', '🐉', '🎭', '👑', '🐈', '🎺'].forEach((e, i) => emoji(ctx, e, x + w * (0.25 + (i % 3) * 0.25), g - h * (0.2 + Math.floor(i / 3) * 0.45), 40));
      }
      // buildings behind
      for (const [bx, bw, bh, lab, col, door] of def.buildings || []) {
        const x = bx * TS, w = bw * TS, h = bh * TS, y = GROUND * TS - h;
        if (x > camX + VW || x + w < camX) continue;
        ctx.fillStyle = col || '#e8c39e'; ctx.fillRect(x, y, w, h);
        ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(x, y, w, 8);
        ctx.fillStyle = time === 'night' ? '#ffe28a' : '#bfe3f7';
        for (let wy = y + 24; wy < GROUND * TS - 70; wy += 46) for (let wx = x + 18; wx < x + w - 30; wx += 44) ctx.fillRect(wx, wy, 22, 28);
        ctx.fillStyle = '#6b4a35'; ctx.fillRect(x + w / 2 - 18, GROUND * TS - 56, 36, 56);
        if (lab) label(ctx, lab, x + w / 2, y + 26, 17, '#fff', '#c0392b');
      }
      // exit arch
      const ex = def.exit * TS;
      ctx.fillStyle = '#f2c94c'; ctx.fillRect(ex, GROUND * TS - 120, 10, 120); ctx.fillRect(ex + 70, GROUND * TS - 120, 10, 120); ctx.fillRect(ex, GROUND * TS - 130, 80, 16);
      label(ctx, def.exitLabel || '➜', ex + 40, GROUND * TS - 150, 18, '#1d2433', '#fff');
      // tiles
      const x0 = Math.floor(camX / TS), x1 = Math.min(L.W - 1, x0 + Math.ceil(VW / TS) + 1);
      for (let ty = 0; ty < ROWS; ty++) for (let tx = x0; tx <= x1; tx++) {
        const v = L.map[ty * L.W + tx]; if (!v) continue;
        const x = tx * TS, y = ty * TS;
        if (v === 1) {
          ctx.fillStyle = time === 'night' ? '#4b4f63' : '#b9b3a7'; ctx.fillRect(x, y, TS, TS);
          if (ty === GROUND) { ctx.fillStyle = time === 'night' ? '#6d7288' : '#dcd6c9'; ctx.fillRect(x, y, TS, 8); ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(x + TS - 2, y, 2, 8); }
        } else if (v === 2) {
          ctx.fillStyle = '#c8643c'; ctx.fillRect(x, y, TS, TS); ctx.fillStyle = '#e07b4f'; ctx.fillRect(x + 2, y + 2, TS - 4, 12); ctx.fillRect(x + 2, y + 17, 12, 13); ctx.fillRect(x + 17, y + 17, 13, 13);
        } else if (v === 3) {
          const b = (L.bump && L.bump.k === ty * L.W + tx) ? -Math.max(0, L.bump.t) * 40 : 0;
          ctx.fillStyle = '#f5b82e'; rr(ctx, x + 1, y + 1 + b, TS - 2, TS - 2, 5); ctx.fill(); ctx.strokeStyle = '#a86b00'; ctx.lineWidth = 2; ctx.stroke();
          label(ctx, '?', x + 16, y + 17 + b, 20, '#8a4b00');
        } else if (v === 4) { ctx.fillStyle = '#9b7b5b'; rr(ctx, x + 1, y + 1, TS - 2, TS - 2, 5); ctx.fill(); }
        else if (v === 5) { ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x, y, TS, 10); ctx.fillStyle = '#a07850'; ctx.fillRect(x, y, TS, 4); }
      }
      if (L.bump) { L.bump.t -= 1 / 60; if (L.bump.t < -0.2) L.bump = null; }
      // signs
      for (const s of L.signs) {
        ctx.fillStyle = '#6b4a35'; ctx.fillRect(s.x - 3, GROUND * TS - 70, 6, 70);
        const t = T(s.es); ctx.font = '700 15px Nunito,sans-serif'; const w = Math.max(90, ctx.measureText(t).width + 20);
        ctx.fillStyle = '#fffbea'; rr(ctx, s.x - w / 2, GROUND * TS - 104, w, 38, 8); ctx.fill(); ctx.strokeStyle = '#6b4a35'; ctx.lineWidth = 3; ctx.stroke();
        label(ctx, t, s.x, GROUND * TS - 85, 15);
      }
      // coins
      for (const c of L.coins) if (!c.got) { const sx = Math.abs(Math.cos(Game.t * 4 + c.x)); ctx.fillStyle = '#f2c94c'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 10 * sx + 1, 11, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b8860b'; if (sx > 0.5) label(ctx, '€', c.x, c.y + 1, 13, '#8a5a00'); }
      // stickers
      for (const s of L.stickers.concat(L.pops.filter(p => p.sticker).map(p => p.sticker))) if (!s.got) {
        const by = s.y + Math.sin(Game.t * 3 + s.x) * 4;
        ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(s.x, by, 21, 0, 7); ctx.fill(); ctx.strokeStyle = '#f2c94c'; ctx.lineWidth = 3; ctx.stroke();
        if (s.v && s.v.num != null) label(ctx, s.pic, s.x, by + 1, 18, '#c0392b'); else emoji(ctx, s.pic, s.x, by + 2, 24);
      }
      for (const p of L.pops) if (!p.sticker) { label(ctx, '€', p.x, p.y, 18, '#b8860b'); }
      // enemies (palomas)
      for (const e of L.enemies) {
        if (!e.alive && e.sq > 0.4) continue;
        ctx.save(); ctx.translate(e.x + e.w / 2, e.y + e.h); if (e.vx > 0) ctx.scale(-1, 1);
        if (!e.alive) ctx.scale(1, 0.4);
        ctx.fillStyle = '#7d8597'; ctx.beginPath(); ctx.ellipse(0, -11, 14, 10, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#5f6677'; ctx.beginPath(); ctx.arc(-11, -20, 7, 0, 7); ctx.fill();
        ctx.fillStyle = '#e8a33d'; ctx.beginPath(); ctx.moveTo(-17, -20); ctx.lineTo(-23, -18); ctx.lineTo(-17, -16); ctx.fill();
        ctx.fillStyle = '#ff6b6b'; ctx.fillRect(-13, -22, 3, 3);
        ctx.fillStyle = '#e8a33d'; const f = Math.sin(Game.t * 16 + e.x) * 3; ctx.fillRect(-4 + f, -2, 3, 4); ctx.fillRect(3 - f, -2, 3, 4);
        ctx.restore();
      }
      // fruit stalls + rolling oranges (World 6)
      for (const s of L.stalls) {
        if (s.x > camX + VW + 60 || s.x < camX - 120) continue;
        const y = GROUND * TS;
        ctx.fillStyle = '#8b5e3c'; ctx.fillRect(s.x - 34, y - 40, 68, 40);
        for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#fdfefe' : '#e67e22'; ctx.fillRect(s.x - 40 + k * 14, y - 76, 14, 16); }
        ctx.fillStyle = '#6b4a35'; ctx.fillRect(s.x - 38, y - 62, 4, 22); ctx.fillRect(s.x + 34, y - 62, 4, 22);
        emoji(ctx, '🍊', s.x - 14, y - 46, 20); emoji(ctx, '🍊', s.x + 6, y - 46, 20); emoji(ctx, '🍊', s.x - 4, y - 56, 20);
      }
      for (const o of L.rolls) { ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.a); emoji(ctx, '🍊', 0, 0, 24); ctx.restore(); }
      // firecrackers + hail (World 8)
      for (const c of L.crackers) {
        if (c.x > camX + VW + 40 || c.x < camX - 40) continue;
        const g = GROUND * TS;
        ctx.fillStyle = '#c0392b'; rr(ctx, c.x - 7, g - 22, 14, 22, 3); ctx.fill(); ctx.fillStyle = '#f4d03f'; ctx.fillRect(c.x - 7, g - 14, 14, 4);
        ctx.strokeStyle = '#5a3a20'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(c.x, g - 22); ctx.quadraticCurveTo(c.x + 6, g - 30, c.x + 2, g - 34); ctx.stroke();
        if (c.t < 0.9 && Math.floor(Game.t * 14) % 2) emoji(ctx, '✨', c.x + 2, g - 38, 18);
        if (c.t > 2.0) emoji(ctx, '💥', c.x, g - 30, 34 + (c.t - 2) * 30);
      }
      ctx.fillStyle = '#fdfefe'; for (const h of L.hail) { ctx.beginPath(); ctx.arc(h.x, h.y, 5, 0, 7); ctx.fill(); }
      // terrace umbrellas + tables (World 7)
      for (const u of L.umbrellas) {
        if (u.x > camX + VW + 80 || u.x < camX - 80) continue;
        const g = GROUND * TS, sq = u.sq > 0 ? 6 : 0;
        ctx.fillStyle = '#6b4a35'; ctx.fillRect(u.x - 3, u.y, 6, g - u.y);
        ctx.fillStyle = '#c9a074'; rr(ctx, u.x - 26, g - 30, 52, 8, 3); ctx.fill(); ctx.fillRect(u.x - 3, g - 22, 6, 22);
        for (let k = 0; k < 6; k++) { ctx.fillStyle = k % 2 ? '#fdfefe' : '#c0392b'; ctx.beginPath(); ctx.moveTo(u.x, u.y - 26 + sq); ctx.lineTo(u.x - 48 + k * 16, u.y + sq); ctx.lineTo(u.x - 32 + k * 16, u.y + sq); ctx.fill(); }
        emoji(ctx, '🍺', u.x - 14, g - 40, 16); emoji(ctx, '🫒', u.x + 12, g - 38, 14);
      }
      // waiters with trays (World 7)
      for (const w of L.waiters) {
        if (w.x > camX + VW + 60 || w.x < camX - 60) continue;
        const g = GROUND * TS, step = Math.sin(w.t * 10) * 3;
        ctx.fillStyle = '#fdfefe'; rr(ctx, w.x - 12, g - 44, 24, 26, 6); ctx.fill();
        ctx.fillStyle = '#1d2433'; ctx.fillRect(w.x - 10, g - 18, 7, 18 + step); ctx.fillRect(w.x + 3, g - 18, 7, 18 - step);
        ctx.fillStyle = '#1d2433'; ctx.fillRect(w.x - 5, g - 44, 10, 4);
        emoji(ctx, '🧑🏻', w.x, g - 56, 26);
        ctx.fillStyle = '#95a5a6'; ctx.fillRect(w.x + (w.vx > 0 ? 6 : -34), g - 54, 28, 4);
        emoji(ctx, '☕', w.x + (w.vx > 0 ? 20 : -20), g - 62, 16);
      }
      // NPCs
      for (const n of L.npcs) {
        const ci = charInfo(n.id);
        ctx.fillStyle = ci.c || '#5b7bd5'; rr(ctx, n.x - 13, n.y - 34, 26, 26, 7); ctx.fill();
        ctx.fillStyle = '#2d3142'; ctx.fillRect(n.x - 10, n.y - 10, 7, 10); ctx.fillRect(n.x + 3, n.y - 10, 7, 10);
        emoji(ctx, ci.e, n.x, n.y - 50 + Math.sin(Game.t * 2 + n.x) * 1.5, 34);
        if (near === n) { label(ctx, '💬 ' + (('ontouchstart' in window) ? '' : 'E'), n.x, n.y - 88, 16, '#1d2433', '#fff'); }
        else if (!n.talked) emoji(ctx, '💬', n.x + 18, n.y - 74 + Math.sin(Game.t * 5) * 3, 18);
        label(ctx, ci.n, n.x, n.y + 12, 12, '#fff', 'rgba(0,0,0,.45)', 4);
      }
      for (const z of zetas) if (!z.gone) drawCat(ctx, z.x, z.y, Game.t);
      for (const z of equis) if (!z.gone) drawCat(ctx, z.x, z.y, Game.t, 1, '#1d1d24', '#f4d03f', 1.15);
      for (const f of flags) {
        ctx.fillStyle = '#7f8c8d'; ctx.fillRect(f.x - 2, GROUND * TS - 96, 4, 96);
        emoji(ctx, f.got ? '✅' : '🚩', f.x + 14, GROUND * TS - 86, 30);
      }
      for (const r of runners) {
        if (r.x > camX + VW + 60 || r.x < camX - 60) continue;
        const ci = charInfo(r.id), bob = Math.abs(Math.sin(Game.t * 14)) * 4;
        ctx.fillStyle = ci.c || '#5b7bd5'; rr(ctx, r.x - 13, GROUND * TS - 34 - bob, 26, 26, 7); ctx.fill();
        emoji(ctx, ci.e, r.x, GROUND * TS - 50 - bob, 34); label(ctx, ci.n, r.x, GROUND * TS + 12, 12, '#fff', 'rgba(0,0,0,.45)', 4);
      }
      drawHero(ctx, P.x, P.y, P.face, P.run, !P.ground, SAVE.hero.g, P.inv > 0);
      if (P.umb > 0) emoji(ctx, '☂️', P.x, P.y - P.h - 22, 34);
      for (const f of L.parts) { f.t -= 1 / 60; f.y -= 0.6; ctx.globalAlpha = Math.max(0, f.t); label(ctx, f.s, f.x, f.y, 15, '#fff', 'rgba(0,0,0,.55)'); ctx.globalAlpha = 1; }
      L.parts = L.parts.filter(f => f.t > 0);
    },
  };
  sc.dbg = { P, L, tp: x => { P.x = x * TS; P.y = GROUND * TS - 2; P.vy = 0; } };
  function gapNear(x) { const tx = Math.floor(x / TS); for (let d = -2; d <= 2; d++) if (!solid(tx + d, GROUND)) return true; return false; }
  function floatText(x, y, s) { L.parts.push({ x, y, s, t: 1.4 }); }
  function hud() {
    let h = $('#hud'); if (!h) { h = el('div', { id: 'hud' }); UI.root.append(h); }
    h.innerHTML = `<span>${'❤️'.repeat(P.hearts)}${'🤍'.repeat(3 - P.hearts)}</span><span>💶 ${SAVE.coins}</span><span class="ttl">${esc(def.title || '')}</span><button id="hudmap">🗺️</button>`;
    $('#hudmap').onclick = () => Screens.map();
  }
  function hurt(fell) {
    SFX.hurt(); P.hearts--; P.inv = 1.4;
    if (fell) { P.x = P.safeX - 40; P.y = GROUND * TS - 40; P.vx = 0; P.vy = 0; }
    else { P.vy = -300; P.vx = -P.face * 200; }
    if (P.hearts <= 0) {
      P.hearts = 3; P.x = 3 * TS; P.y = GROUND * TS; P.safeX = P.x;
      UI.toast('¡Ay! Otra vez. 💪<br><small>Oops! Again.</small>'); Voice.say('¡Ay! Otra vez.');
      L.enemies.forEach(e => { e.alive = true; e.sq = 0; }); L.rolls.length = 0;
    }
    hud();
  }
  function bumpBlock(tx, ty) {
    const k = ty * L.W + tx; SFX.bump();
    if (L.map[k] !== 3) return;
    L.map[k] = 4; L.bump = { k, t: 0.2 };
    const c = L.qmap[k], x = tx * TS + 16, y = ty * TS;
    if (c === 'paraguas') { P.umb = 14; SFX.sticker(); floatText(x, y - 20, '☂️ ¡Un paraguas!'); countExposure('el paraguas'); persist(); return; }   // World 8
    if (!c || c === 'coin') { SAVE.coins++; SFX.coin(); hud(); L.pops.push({ x, y, vy: -380, t: 0.55 }); }
    else { const s = mkSticker(x, y - 10, c); L.pops.push({ x, y: y - 10, y0: y, vy: -300, t: 99, sticker: s }); }
  }
  function collectSticker(s) {
    s.got = true; SFX.sticker();
    const v = s.v; const first = v && !SAVE.exp[v.id];
    countExposure(s.say); persist();
    UI.toast(`<span class="tpic">${s.v && s.v.num != null ? `<b class="numpic">${s.pic}</b>` : s.pic}</span> <b>${esc(s.say)}</b>${first ? '<br><small>📒 ¡Nuevo cromo! (new sticker)</small>' : ''}`, 2000);
    Voice.say(s.say);
  }
  function talk(n) {
    P.vx = 0; near = null;
    const lines = typeof n.script === 'string' ? SCRIPTS[n.script] : n.script;
    Dialogue.run(lines, () => { n.talked = true; if (n.after) n.after(); });
  }
  return sc;
}

// background scenes for menus
const TitleBG = { draw(ctx) { sky(ctx, 'day', Game.t * 30); ctx.fillStyle = '#b9b3a7'; ctx.fillRect(0, GROUND * TS, VW, VH); drawCat(ctx, ((Game.t * 160) % (VW + 200)) - 100, GROUND * TS - 4 - Math.abs(Math.sin(Game.t * 6)) * 20, Game.t); drawHero(ctx, ((Game.t * 160) % (VW + 200)) - 260, GROUND * TS, 1, Game.t, false, SAVE.hero.g); } };
const MapBG = { draw(ctx) { const g = ctx.createLinearGradient(0, 0, VW, VH); g.addColorStop(0, '#fdf1d8'); g.addColorStop(1, '#f6d7a7'); ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH); ctx.strokeStyle = 'rgba(140,90,40,.12)'; ctx.lineWidth = 2; for (let i = 0; i < 20; i++) { ctx.beginPath(); ctx.moveTo(0, i * 30); ctx.lineTo(VW, i * 30 + 60); ctx.stroke(); } } };
