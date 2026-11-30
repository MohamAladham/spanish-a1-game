// ===== minigames.js: stage scenes + World 1 mini-games =====
'use strict';

// ---------- Stage: background for dialogue scenes ----------
const Stage = {
  bg: 'airport', cast: [], board: '', speaker: null, cat: false,
  set(bg, cast, board) { this.bg = bg; this.cast = cast || []; if (board != null) this.board = board; Game.setScene(this); },
  draw(ctx) {
    const b = this.bg, t = Game.t;
    if (b === 'airport') {
      ctx.fillStyle = '#dfe9f2'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#9ed0f0'; for (let i = 0; i < 4; i++) ctx.fillRect(40 + i * 230, 40, 200, 200);
      emoji(ctx, '✈️', ((t * 60) % 1100) - 80, 110, 46);
      ctx.fillStyle = '#263248'; rr(ctx, 330, 270, 300, 70, 8); ctx.fill(); label(ctx, 'SALIDAS · LLEGADAS', 480, 290, 16, '#ffd34d'); label(ctx, 'MADRID 08:00', 480, 318, 18, '#7df9a5');
      ctx.fillStyle = '#c7cfd8'; ctx.fillRect(0, 380, VW, 160);
    } else if (b === 'office') {
      ctx.fillStyle = '#f3e4c8'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#8b5e3c'; ctx.fillRect(0, 330, VW, 30); ctx.fillStyle = '#a8754d'; ctx.fillRect(0, 360, VW, 180);
      ctx.fillStyle = '#263248'; rr(ctx, 360, 40, 240, 90, 10); ctx.fill(); label(ctx, 'Nº', 410, 85, 26, '#ffd34d'); label(ctx, this.board || '38', 510, 85, 46, '#7df9a5');
      label(ctx, '🏛️ AYUNTAMIENTO DE MADRID · EMPADRONAMIENTO', 480, 170, 17, '#5a3a20', 'rgba(255,255,255,.7)');
    } else if (b === 'class') {
      ctx.fillStyle = '#fbefd6'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#2f5d50'; rr(ctx, 230, 40, 500, 200, 10); ctx.fill(); ctx.strokeStyle = '#8b5e3c'; ctx.lineWidth = 10; ctx.stroke();
      ctx.font = '600 30px "Chalkboard SE","Comic Sans MS",cursive'; ctx.fillStyle = '#f5f5f0'; ctx.textAlign = 'center';
      (this.board || 'Español A1').split('\n').forEach((l, i) => ctx.fillText(l, 480, 110 + i * 42));
      ctx.fillStyle = '#c99a6b'; for (let i = 0; i < 3; i++) ctx.fillRect(110 + i * 280, 420, 180, 18);
    } else if (b === 'bar') {
      ctx.fillStyle = '#3b2a20'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#ffd98a'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(80 + i * 160, 60, 14, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#6e4b33'; ctx.fillRect(0, 330, VW, 40); ctx.fillStyle = '#4d3424'; ctx.fillRect(0, 370, VW, 170);
      emoji(ctx, '☕', 300, 312, 30); emoji(ctx, '🍾', 360, 305, 34); emoji(ctx, '🍻', 620, 308, 34); label(ctx, 'BAR PABLO', 480, 150, 30, '#ffd34d');
    } else if (b === 'flat') {
      // an empty Madrid flat: wall, big window, parquet floor
      ctx.fillStyle = '#f4efe6'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#9ed0f0'; rr(ctx, 600, 50, 230, 200, 6); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 10; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(715, 50); ctx.lineTo(715, 250); ctx.moveTo(600, 150); ctx.lineTo(830, 150); ctx.stroke();
      emoji(ctx, '☀️', 790, 90, 34);
      ctx.fillStyle = '#8b6b4a'; rr(ctx, 290, 120, 110, 240, 4); ctx.fill(); ctx.fillStyle = '#f2c94c'; ctx.beginPath(); ctx.arc(385, 250, 6, 0, 7); ctx.fill();
      ctx.fillStyle = '#c9a074'; ctx.fillRect(0, 360, VW, 180);
      ctx.strokeStyle = 'rgba(90,60,30,.25)'; ctx.lineWidth = 2;
      for (let y = 380; y < VH; y += 26) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
      if (this.board) label(ctx, this.board, 480, 40, 18, '#5a3a20', 'rgba(255,255,255,.75)');
    } else if (b === 'terraza') {
      sky(ctx, 'night', t * 6);
      ctx.fillStyle = '#5a4a5f'; ctx.fillRect(0, 380, VW, 160);
      ctx.fillStyle = '#8a7a8f'; ctx.fillRect(0, 372, VW, 12);
      ctx.strokeStyle = '#333'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 120); ctx.quadraticCurveTo(480, 210, VW, 120); ctx.stroke();
      for (let i = 0; i < 14; i++) { const x = 40 + i * 68, y = 120 + Math.sin(Math.PI * x / VW) * 64; ctx.fillStyle = ['#ffd34d', '#ff8a8a', '#8af5c8'][i % 3]; ctx.globalAlpha = 0.6 + 0.4 * Math.abs(Math.sin(t * 2 + i)); ctx.beginPath(); ctx.arc(x, y + 8, 7, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1; emoji(ctx, '🪴', 70, 345, 60); emoji(ctx, '🪴', 890, 345, 60);
      if (this.board) label(ctx, this.board, 480, 40, 18, '#fff', 'rgba(0,0,0,.4)');
    } else if (b === 'park') {
      // El Retiro: grass, trees, the lake
      sky(ctx, 'day', t * 8);
      ctx.fillStyle = '#7fbf6a'; ctx.fillRect(0, 330, VW, 210);
      ctx.fillStyle = '#5fa8d3'; ctx.beginPath(); ctx.ellipse(700, 360, 230, 34, 0, 0, 7); ctx.fill();
      for (let i = 0; i < 7; i++) emoji(ctx, '🌳', 40 + i * 150, 300 + (i % 2) * 14, 70);
      emoji(ctx, '🚣', 640 + Math.sin(t / 2) * 60, 352, 34);
      if (this.board) label(ctx, this.board, 480, 40, 18, '#1d4d2b', 'rgba(255,255,255,.8)');
    } else if (b === 'shop') {
      // a clothes shop: racks and a mirror
      ctx.fillStyle = '#fbeee6'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#e3c9b8'; ctx.fillRect(0, 380, VW, 160);
      ctx.strokeStyle = '#8b6b4a'; ctx.lineWidth = 6;
      for (const x of [80, 640]) { ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x + 240, 120); ctx.stroke(); }
      ['#c0392b', '#f1c40f', '#2980b9', '#27ae60', '#8e44ad', '#ecf0f1', '#2c3e50', '#e67e22'].forEach((c, i) => { ctx.fillStyle = c; rr(ctx, (i < 4 ? 95 : 655) + (i % 4) * 56, 128, 44, 90, 6); ctx.fill(); });
      ctx.fillStyle = '#cfe8f5'; rr(ctx, 420, 90, 120, 230, 60); ctx.fill(); ctx.strokeStyle = '#d4af37'; ctx.lineWidth = 8; ctx.stroke();
      label(ctx, this.board || 'TIENDA DE ROPA', 480, 40, 22, '#fff', '#c0392b');
    } else if (b === 'fiesta') {
      // the roof terrace in the late afternoon: a birthday party
      sky(ctx, 'evening', t * 6);
      ctx.fillStyle = '#7a6a6f'; ctx.fillRect(0, 380, VW, 160); ctx.fillStyle = '#9a8a8f'; ctx.fillRect(0, 372, VW, 12);
      ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, 110); ctx.quadraticCurveTo(480, 190, VW, 110); ctx.stroke();
      for (let i = 0; i < 12; i++) { const x = 50 + i * 80; emoji(ctx, ['🎈', '🎉', '🎈'][i % 3], x, 120 + Math.sin(Math.PI * x / VW) * 60 + Math.sin(t * 2 + i) * 4, 30); }
      emoji(ctx, '🎂', 870, 345, 54); emoji(ctx, '🪴', 70, 345, 60);
      label(ctx, this.board || '¡Feliz cumpleaños!', 480, 40, 20, '#fff', 'rgba(192,57,43,.85)');
    } else if (b === 'metro') {
      // a metro station: tiled vault, the station name, the platform edge and a train passing
      ctx.fillStyle = '#e9edf0'; ctx.fillRect(0, 0, VW, VH);
      ctx.strokeStyle = 'rgba(40,60,80,.12)'; ctx.lineWidth = 1;
      for (let x = 0; x < VW; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 330); ctx.stroke(); }
      for (let y = 0; y < 330; y += 12) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(VW, y); ctx.stroke(); }
      ctx.fillStyle = '#1f4e9c'; ctx.fillRect(0, 150, VW, 40);
      label(ctx, this.board || 'SOL', 480, 170, 24, '#fff');
      const tx = ((t * 260) % 2400) - 1200;
      ctx.fillStyle = '#c0392b'; rr(ctx, tx, 236, 900, 96, 14); ctx.fill();
      ctx.fillStyle = '#d6eaf8'; for (let i = 0; i < 8; i++) { rr(ctx, tx + 30 + i * 108, 252, 70, 40, 6); ctx.fill(); }
      ctx.fillStyle = '#f4d03f'; ctx.fillRect(0, 336, VW, 8);
      ctx.fillStyle = '#9aa3ab'; ctx.fillRect(0, 344, VW, 196);
    } else if (b === 'plaza') {
      // Plaza Mayor: red facades with arches and balconies, cobbles, a TV camera
      sky(ctx, 'day', t * 6);
      ctx.fillStyle = '#a5432f'; ctx.fillRect(0, 70, VW, 300);
      ctx.fillStyle = '#5a2a1f'; for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { ctx.fillRect(30 + i * 78, 96 + j * 62, 26, 38); }
      ctx.strokeStyle = '#2c1a14'; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(24 + i * 78, 136 + j * 62); ctx.lineTo(62 + i * 78, 136 + j * 62); ctx.stroke(); }
      ctx.fillStyle = '#3b1f17'; for (let i = 0; i < 12; i++) { ctx.beginPath(); ctx.moveTo(14 + i * 80, 372); ctx.lineTo(14 + i * 80, 300); ctx.arc(44 + i * 80, 300, 30, Math.PI, 0); ctx.lineTo(74 + i * 80, 372); ctx.fill(); }
      ctx.fillStyle = '#c8b9a6'; ctx.fillRect(0, 372, VW, 168);
      ctx.strokeStyle = 'rgba(80,60,40,.18)'; ctx.lineWidth = 2; for (let x = 0; x < VW; x += 30) { ctx.beginPath(); ctx.moveTo(x, 372); ctx.lineTo(x - 40, VH); ctx.stroke(); }
      emoji(ctx, '🎥', 880, 330, 46);
      label(ctx, this.board || 'PLAZA MAYOR', 480, 40, 20, '#fff', 'rgba(90,42,31,.85)');
    } else if (b === 'consulta') {
      // the centro de salud: pale green walls, the turn screen (board = the number), waiting-room chairs, a poster, the doctor's door
      ctx.fillStyle = '#e3f1ea'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#b9d9c8'; ctx.fillRect(0, 250, VW, 10);
      ctx.fillStyle = '#263248'; rr(ctx, 370, 36, 220, 84, 10); ctx.fill(); label(ctx, 'TURNO', 430, 78, 20, '#ffd34d'); label(ctx, this.board || '17', 530, 78, 42, '#7df9a5');
      ctx.fillStyle = '#fdfefe'; rr(ctx, 80, 60, 150, 170, 6); ctx.fill(); ctx.strokeStyle = '#1e8449'; ctx.lineWidth = 4; ctx.stroke();
      emoji(ctx, '🧼', 155, 110, 40); label(ctx, 'Hay que lavarse', 155, 170, 14, '#1e5a3a'); label(ctx, 'las manos', 155, 192, 14, '#1e5a3a');
      ctx.fillStyle = '#c9e3d6'; rr(ctx, 730, 70, 130, 280, 6); ctx.fill(); ctx.fillStyle = '#7fb89a'; ctx.beginPath(); ctx.arc(845, 220, 7, 0, 7); ctx.fill();
      label(ctx, 'CONSULTA 3', 795, 100, 15, '#1e5a3a', 'rgba(255,255,255,.8)');
      ctx.fillStyle = '#cfd8dc'; ctx.fillRect(0, 360, VW, 180);
      ctx.fillStyle = '#5d8aa8'; for (let i = 0; i < 5; i++) { rr(ctx, 60 + i * 120, 318, 90, 14, 4); ctx.fill(); ctx.fillRect(66 + i * 120, 332, 8, 30); ctx.fillRect(136 + i * 120, 332, 8, 30); }
      label(ctx, '🏥 CENTRO DE SALUD LAVAPIÉS', 480, 160, 17, '#1e5a3a', 'rgba(255,255,255,.75)');
    } else if (b === 'farmacia') {
      // Nuria's pharmacy: the green cross, shelves of boxes, the counter
      ctx.fillStyle = '#f2fbf5'; ctx.fillRect(0, 0, VW, VH);
      ctx.fillStyle = '#27ae60'; ctx.fillRect(450, 30, 60, 160); ctx.fillRect(400, 80, 160, 60);
      ctx.fillStyle = '#d5c4a1'; for (const x of [40, 640]) for (let j = 0; j < 3; j++) ctx.fillRect(x, 80 + j * 80, 280, 8);
      const box = ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6', '#1abc9c', '#e67e22'];
      for (const x of [50, 650]) for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { ctx.fillStyle = box[(i + j) % 6]; ctx.fillRect(x + i * 33, 48 + j * 80, 24, 32); }
      ctx.fillStyle = '#7fb89a'; ctx.fillRect(0, 300, VW, 60); ctx.fillStyle = '#5e9c7c'; ctx.fillRect(0, 300, VW, 8);
      ctx.fillStyle = '#e8e2d6'; ctx.fillRect(0, 360, VW, 180);
      label(ctx, this.board || 'FARMACIA', 480, 230, 22, '#fff', '#27ae60');
    } else if (b === 'tower') {
      sky(ctx, 'evening', t * 20);
    } else {
      sky(ctx, b === 'night' ? 'night' : 'day', t * 10);
      ctx.fillStyle = b === 'night' ? '#4b4f63' : '#b9b3a7'; ctx.fillRect(0, GROUND * TS, VW, VH);
    }
    // cast
    const n = this.cast.length;
    this.cast.forEach((id, i) => {
      const x = n === 1 ? 480 : 170 + i * (620 / Math.max(1, n - 1)), y = 330;
      const ci = charInfo(id), sp = this.speaker === id;
      if (id === 'z') { drawCat(ctx, x, y + 8, sp ? t : 0); return; }
      if (id === 'h') { ctx.save(); ctx.translate(x, y); ctx.scale(1.6, 1.6); drawHero(ctx, 0, 0, 1, 0, false, SAVE.hero.g); ctx.restore(); return; }
      emoji(ctx, ci.e, x, y - 50 - (sp ? Math.abs(Math.sin(t * 6)) * 6 : 0), sp ? 92 : 80);
    });
    if (this.cat) drawCat(ctx, 860, 340, t);
  },
};

// ---------- Deletrea: catch the letter you hear ----------
const CONFUSE = { b: 'vdp', v: 'bdu', d: 'bte', c: 'zsk', z: 'csx', s: 'zcx', g: 'jhq', j: 'ghy', h: 'jgk', e: 'ide', i: 'eyl', m: 'nñe', n: 'mñl', 'ñ': 'nmy', r: 'lde', l: 'rni', t: 'dce', a: 'oeh', o: 'auq', q: 'kgc', k: 'qcj', p: 'btd', f: 'esh', u: 'ovw', y: 'ill', x: 'szk', w: 'vbu' };
function Deletrea(words, done) {
  let wi = 0, pos = 0, blocks = [], hx = VW / 2, msg = '', wait = 0, finished = false;
  const W = () => words[wi].toLowerCase();
  const say = () => Voice.say(LETTER_NAMES[W()[pos]], { v: CHARS.carmen.v, rate: 0.9 });
  function wave(delay = 0.6) {
    blocks = []; wait = delay;
    const tgt = W()[pos], pool = (CONFUSE[tgt] || 'aeo').split('').filter(c => c !== tgt);
    const set = shuffle([tgt, ...shuffle(pool).slice(0, 2)]);
    const lanes = shuffle([150, 330, 510, 690, 830]).slice(0, 3);
    set.forEach((ch, i) => blocks.push({ ch, x: lanes[i], y: 120 - i * 25, vy: 125 + wi * 8 }));
  }
  const sc = {
    pad: true,
    enter() {
      UI.clear();
      const top = el('div', { class: 'mgtop' }, el('span', { class: 'face' }, '👩🏻‍💼'), el('div', {}, UI.richText('Escucha la letra y cógela.', wordCtx('Escucha la letra y cógela.', 'Listen to the letter and catch it.', 'carmen')), el('div', { class: 'en' }, 'Listen to the letter and catch it.')),
        el('button', { class: 'tb', onclick: () => say() }, '🔊'), el('button', { class: 'tb en-b', onclick: () => top.querySelector('.en').classList.toggle('on') }, 'EN'));
      UI.root.append(top);
      wave(1.2); setTimeout(say, 900);
      const cv = Game.cv;
      sc._move = e => { const r = cv.getBoundingClientRect(); hx = (e.clientX - r.left) / r.width * VW; };
      cv.addEventListener('pointermove', sc._move); cv.addEventListener('pointerdown', sc._move);
    },
    onKey(k) { if (k === 'r' || k === 'R') say(); },
    update(dt) {
      if (finished) return;
      if (Game.down('ArrowLeft', 'a')) hx -= 520 * dt; if (Game.down('ArrowRight', 'd')) hx += 520 * dt;
      hx = Math.max(40, Math.min(VW - 40, hx));
      if (wait > 0) { wait -= dt; return; }
      for (const b of blocks) {
        b.y += b.vy * dt;
        if (!b.done && b.y > 400 && b.y < 470 && Math.abs(b.x - hx) < 46) {
          b.done = true;
          if (b.ch === W()[pos]) {
            SFX.good(); pos++;
            if (pos >= W().length) {
              const w = words[wi]; msg = w; countExposure(w); persist();
              Voice.say(spell(w) + '. ¡' + w + '!', { v: CHARS.carmen.v });
              blocks = []; wait = 99;
              setTimeout(() => { wi++; pos = 0; msg = ''; if (wi >= words.length) { finished = true; sc.cleanup(); done(); } else { wave(0.5); setTimeout(say, 500); } }, 2600);
              return;
            }
            wave(0.4); setTimeout(say, 450); return;
          } else { SFX.soft(); Voice.say('Esa es la ' + LETTER_NAMES[b.ch] + '.', { v: CHARS.carmen.v }); b.bad = 1; }
        }
      }
      if (blocks.length && blocks.every(b => b.y > VH + 20 || b.done && b.bad)) { if (blocks.some(b => b.y < VH + 20)) return; wave(0.3); setTimeout(say, 350); }
    },
    cleanup() { Game.cv.removeEventListener('pointermove', sc._move); Game.cv.removeEventListener('pointerdown', sc._move); UI.clear(); },
    draw(ctx) {
      Stage.bg = 'office'; Stage.cast = []; Stage.draw(ctx);
      // word slots
      const w = W ? (words[wi] || '') : '', n = w.length, sx = VW / 2 - n * 26;
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = i < pos || msg ? '#fff' : 'rgba(255,255,255,.5)'; rr(ctx, sx + i * 52, 190, 44, 54, 8); ctx.fill();
        if (i < pos || msg) label(ctx, w[i].toUpperCase(), sx + i * 52 + 22, 218, 30, '#c0392b');
      }
      label(ctx, `${Math.min(wi + 1, words.length)} / ${words.length}`, VW - 60, 200, 16, '#5a3a20');
      for (const b of blocks) {
        if (b.done && !b.bad) continue;
        ctx.globalAlpha = b.bad ? 0.35 : 1;
        ctx.fillStyle = '#f5b82e'; rr(ctx, b.x - 30, b.y - 30, 60, 60, 10); ctx.fill(); ctx.strokeStyle = '#a86b00'; ctx.lineWidth = 3; ctx.stroke();
        label(ctx, b.ch.toUpperCase(), b.x, b.y + 2, 34, '#5a3000'); ctx.globalAlpha = 1;
      }
      // basket hero
      drawHero(ctx, hx, 500, 1, Game.t, false, SAVE.hero.g);
      ctx.fillStyle = '#6b4a35'; rr(ctx, hx - 40, 430, 80, 16, 6); ctx.fill();
    },
  };
  sc.dbg = () => ({ blocks, target: W()[pos], setHx: v => { hx = v; } });
  Game.setScene(sc);
}

// ---------- La torre del reloj ----------
function timePhrase(h, m) {
  const base = hh => hh === 1 ? 'Es la una' : 'Son las ' + numWords(hh).replace(/^uno$/, 'una');
  if (m === 0) return base(h) + ' en punto.';
  if (m <= 30) return base(h) + ' y ' + { 5: 'cinco', 10: 'diez', 15: 'cuarto', 20: 'veinte', 25: 'veinticinco', 30: 'media' }[m] + '.';
  const nh = h % 12 + 1;
  return base(nh) + ' menos ' + { 35: 'veinticinco', 40: 'veinte', 45: 'cuarto', 50: 'diez', 55: 'cinco' }[m] + '.';
}
function drawClock(ctx, x, y, r, h, m, crack) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#7a4b2a'; ctx.beginPath(); ctx.arc(0, 0, r + 8, 0, 7); ctx.fill();
  ctx.fillStyle = '#fffdf3'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.fillStyle = '#333';
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.fillRect(Math.sin(a) * (r - 8) - 2, -Math.cos(a) * (r - 8) - 2, 4, 4); }
  [[12, 0], [3, 1], [6, 2], [9, 3]].forEach(([n, i]) => { const a = i * Math.PI / 2; label(ctx, String(n), Math.sin(a) * (r - 20), -Math.cos(a) * (r - 20) + 1, 13, '#333'); });
  ctx.strokeStyle = '#222'; ctx.lineCap = 'round';
  const ha = ((h % 12) + m / 60) * Math.PI / 6, ma = m * Math.PI / 30;
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ha) * r * 0.5, -Math.cos(ha) * r * 0.5); ctx.stroke();
  ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ma) * r * 0.8, -Math.cos(ma) * r * 0.8); ctx.stroke();
  ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(0, 0, 4, 0, 7); ctx.fill();
  if (crack) { ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-r * .6, -r * .3); ctx.lineTo(-r * .1, 0); ctx.lineTo(-r * .3, r * .4); ctx.lineTo(r * .2, r * .6); ctx.stroke(); }
  ctx.restore();
}
function Torre(times, done) {
  const tiers = times.map(([h, m]) => {
    const cand = [[h, (60 - m) % 60], [h % 12 + 1, m], [(h + 10) % 12 + 1, m], [h, (m + 30) % 60], [(h + 1) % 12 + 1, (m + 15) % 60]]
      .filter(([a, b]) => !(a === h && b === m) && b % 5 === 0);
    const uniq = []; for (const c of shuffle(cand)) if (!uniq.some(u => u[0] === c[0] && u[1] === c[1])) uniq.push(c);
    const opts = shuffle([[h, m, true], ...uniq.slice(0, 2).map(c => [c[0], c[1], false])]);
    return { h, m, say: timePhrase(h, m), opts, crack: [false, false, false] };
  });
  const TIER = 170, X = [230, 480, 730];
  let level = 0, cam = 0, hero = { x: 480, y: 470 }, hop = null, sel = 1, finished = false, bar;
  const tierY = i => 470 - (i + 1) * TIER;
  const tierCtx = () => { const t = tiers[level]; return wordCtx('¿Qué hora es? ' + t.say, 'What time is it? — ' + t.h + ':' + String(t.m).padStart(2, '0'), 'n'); };
  const sayTier = () => { const s = tiers[level].say; countExposure(s); persist(); Voice.say('¿Qué hora es? ' + s); if (bar) { bar.querySelector('.rich').replaceWith(UI.richText('¿Qué hora es? — ' + s, tierCtx())); } };
  function jump(k) {
    if (hop || finished) return;
    const o = tiers[level].opts[k];
    const from = { x: hero.x, y: hero.y }, to = { x: X[k], y: tierY(level) - 46 };
    hop = { from, to, t: 0, ok: o[2], k };
    SFX.jump();
  }
  const sc = {
    pad: false,
    enter() {
      UI.clear();
      bar = el('div', { class: 'mgtop' }, el('span', { class: 'face' }, '🕰️'), el('div', {}, UI.richText('¿Qué hora es?', wordCtx('¿Qué hora es?', 'What time is it?', 'n')), el('div', { class: 'en' }, 'Listen and jump onto the clock that shows that time.')),
        el('button', { class: 'tb', onclick: () => sayTier() }, '🔊'), el('button', { class: 'tb', onclick: () => Voice.say(tiers[level].say, { rate: 0.7 }) }, '🐢'),
        el('button', { class: 'tb en-b', onclick: () => bar.querySelector('.en').classList.toggle('on') }, 'EN'));
      UI.root.append(bar);
      setTimeout(sayTier, 600);
      sc._click = e => {
        const r = Game.cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * VW, y = (e.clientY - r.top) / r.height * VH + cam;
        X.forEach((cx, k) => { if (Math.hypot(cx - x, tierY(level) - 60 - y) < 70) jump(k); });
      };
      Game.cv.addEventListener('pointerdown', sc._click);
    },
    onKey(k) {
      if (k === '1' || k === '2' || k === '3') jump(+k - 1);
      if (k === 'ArrowLeft') sel = Math.max(0, sel - 1);
      if (k === 'ArrowRight') sel = Math.min(2, sel + 1);
      if (k === ' ' || k === 'Enter' || k === 'ArrowUp') jump(sel);
      if (k === 'r') sayTier();
    },
    update(dt) {
      if (hop) {
        hop.t += dt / 0.55;
        const t = Math.min(1, hop.t), a = hop.from, b = hop.to;
        hero.x = a.x + (b.x - a.x) * t; hero.y = a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * 120;
        if (t >= 1) {
          if (hop.ok) {
            SFX.good(); hero.y = b.y + 46 - 46; level++; sel = hop.k;
            if (level >= tiers.length) { finished = true; hop = null; setTimeout(() => { Game.cv.removeEventListener('pointerdown', sc._click); UI.clear(); done(); }, 900); return; }
            hop = null; setTimeout(sayTier, 350);
          } else {
            SFX.soft(); tiers[level].crack[hop.k] = true;
            Voice.say('¡Ring! Esa hora no. ' + tiers[level].say);
            hop = { from: { x: hero.x, y: hero.y }, to: { x: hop.from.x, y: hop.from.y }, t: 0, ok: null, back: true };
          }
        }
        if (hop && hop.back && hop.t >= 1) hop = null;
      }
      const target = Math.min(0, tierY(level) - 330);
      cam += (target - cam) * Math.min(1, dt * 4);
    },
    draw(ctx) {
      sky(ctx, level > tiers.length * 0.6 ? 'evening' : 'tower', 0);
      ctx.translate(0, -cam);
      ctx.fillStyle = '#c98f5c'; ctx.fillRect(120, tierY(tiers.length) - 60, 720, 800 + tiers.length * TIER);
      ctx.fillStyle = '#b27a4a';
      for (let y = 470; y > tierY(tiers.length) - 60; y -= 40) for (let x = 120 + ((y / 40) % 2) * 30; x < 840; x += 60) ctx.fillRect(x, y, 56, 36);
      ctx.fillStyle = '#7a4b2a'; ctx.fillRect(100, 470, 760, 80);
      tiers.forEach((tr, i) => {
        if (i < level - 1 || i > level + 2) return;
        const y = tierY(i);
        tr.opts.forEach((o, k) => {
          ctx.fillStyle = '#7a4b2a'; ctx.fillRect(X[k] - 70, y, 140, 16);
          const shake = tr.crack[k] && hop && hop.back ? Math.sin(Game.t * 60) * 3 : 0;
          drawClock(ctx, X[k] + shake, y - 62, 44, o[0], o[1], tr.crack[k]);
          if (i === level && k === sel && !('ontouchstart' in window)) { ctx.strokeStyle = '#ffd34d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(X[k], y - 62, 58, 0, 7); ctx.stroke(); }
          if (i === level) label(ctx, String(k + 1), X[k] + 56, y - 110, 14, '#fff', 'rgba(0,0,0,.4)', 5);
        });
      });
      // zeta at top
      const ty = tierY(tiers.length) - 10;
      ctx.fillStyle = '#7a4b2a'; ctx.fillRect(380, ty, 200, 16); drawCat(ctx, 480, ty, Game.t);
      drawHero(ctx, hero.x, hero.y, 1, 0, !!hop, SAVE.hero.g);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      label(ctx, `${Math.min(level + 1, tiers.length)} / ${tiers.length}`, VW - 60, VH - 30, 18, '#fff', 'rgba(0,0,0,.4)');
    },
  };
  sc.dbg = { right: () => { if (level < tiers.length) jump(tiers[level].opts.findIndex(o => o[2])); }, level: () => level };
  Game.setScene(sc);
}

// ---------- ¿Quién es?  (listen to a description, tap the classmate) ----------
function QuienEs(people, done) {
  Stage.set('class', [], '¿Quién es?');
  const p = UI.panel('quien');
  const todo = shuffle(people.map((_, i) => i));
  let cur = null;
  const head = el('div', { class: 'mgtop' }, el('span', { class: 'face' }, '👩🏼‍🏫'), el('div', { class: 'qdesc' }), el('button', { class: 'tb', onclick: () => sayDesc() }, '🔊'), el('button', { class: 'tb', onclick: () => sayDesc(0.7) }, '🐢'),
    el('button', { class: 'tb en-b', onclick: () => head.querySelector('.en') && head.querySelector('.en').classList.toggle('on') }, 'EN'));
  const grid = el('div', { class: 'cards' });
  p.append(head, grid);
  const cards = people.map((pp, i) => {
    const c = el('button', { class: 'pcard' }, el('span', { class: 'face' }, pp.face), el('span', { class: 'flag' }, pp.flag + ' ' + pp.job), el('span', { class: 'nm' }, '?'));
    c.dataset.i = i; c.addEventListener('click', () => tap(i, c)); grid.append(c); return c;
  });
  function sayDesc(rate) { const d = people[cur]; Voice.say(d.desc, { v: CHARS.elena.v, rate }); }
  function nextQ() {
    if (!todo.length) { setTimeout(() => { UI.clear(); done(); }, 600); return; }
    cur = todo.shift(); window.DBG = Object.assign(window.DBG || {}, { quienCur: cur });
    const d = people[cur]; countExposure(d.desc); persist();
    const q = head.querySelector('.qdesc'); q.innerHTML = '';
    q.append(UI.richText(d.desc, wordCtx(d.desc, d.en, 'elena')), el('div', { class: 'en' }, d.en));
    sayDesc();
  }
  function tap(i, c) {
    if (cur == null || c.classList.contains('ok')) return;
    if (i === cur) {
      SFX.good(); c.classList.add('ok'); c.querySelector('.nm').textContent = people[i].name;
      const intro = people[i].intro; countExposure(intro); persist();
      const pid = Object.keys(CHARS).find(k => CHARS[k].n === people[i].name);
      const bub = el('div', { class: 'bubble' }, UI.richText(intro, wordCtx(intro, people[i].introEn, pid || 'n', { who: people[i].name, v: people[i].v, face: people[i].face })), el('div', { class: 'en' }, people[i].introEn));
      c.append(bub); bub.addEventListener('click', e => { e.stopPropagation(); bub.querySelector('.en').classList.toggle('on'); });
      const q = head.querySelector('.qdesc'); q.innerHTML = '';
      q.append(el('span', { class: 'okmsg' }, '✓ ¡Sí! Es ' + people[i].name + '.'));
      cur = null;
      Voice.say('¡Sí! ' + intro, { v: people[i].v, onend: () => setTimeout(nextQ, 700) });
    } else {
      SFX.soft(); c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 400);
      Voice.say('No, no. Escucha otra vez. ' + people[cur].desc, { v: CHARS.elena.v });
    }
  }
  setTimeout(nextQ, 500);
}

// ---------- Bingo ----------
function Bingo(rounds, done) {
  Stage.set('class', [], '¡BINGO!');
  let r = 0;
  function round() {
    const [lo, hi] = rounds[r];
    const p = UI.panel('bingo');
    const nums = shuffle(Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)).slice(0, 16);
    const called = new Set(), marked = new Set(); let last = null, timer = null, over = false;
    const top = el('div', { class: 'mgtop' }, el('span', { class: 'face' }, '👩🏼‍🏫'), el('div', { class: 'call' }, UI.richText('¡Vamos a jugar al bingo! Escucha los números.', wordCtx('¡Vamos a jugar al bingo! Escucha los números.', 'Let\'s play bingo! Listen to the numbers.', 'elena')), el('div', { class: 'en' }, 'Let\'s play bingo! Listen to the numbers and tap them.')),
      el('button', { class: 'tb', onclick: () => last != null && Voice.say(callText(last), { v: CHARS.elena.v }) }, '🔊'), el('button', { class: 'tb en-b', onclick: () => top.querySelector('.en') && top.querySelector('.en').classList.toggle('on') }, 'EN'));
    const card = el('div', { class: 'bcard' });
    const hist = el('div', { class: 'hist' });
    p.append(top, el('div', { class: 'bwrap' }, card, el('div', {}, el('div', { class: 'small' }, `Ronda ${r + 1} de ${rounds.length} · ${lo}–${hi}`), hist)));
    const callText = n => '¡El ' + numWords(n) + '!';
    nums.forEach(n => {
      const c = el('button', { class: 'bcell', 'data-n': String(n) }, String(n));
      c.addEventListener('click', () => {
        if (over) return;
        if (called.has(n)) { marked.add(n); c.classList.add('on'); SFX.coin(); check(); }
        else { c.classList.add('shake'); setTimeout(() => c.classList.remove('shake'), 400); SFX.soft(); Voice.say('No, el ' + numWords(n) + ' no.', { v: CHARS.elena.v }); }
      });
      card.append(c);
    });
    function check() {
      const g = i => marked.has(nums[i]);
      const lines = [];
      for (let i = 0; i < 4; i++) { lines.push([0, 1, 2, 3].map(k => i * 4 + k)); lines.push([0, 1, 2, 3].map(k => k * 4 + i)); }
      lines.push([0, 5, 10, 15], [3, 6, 9, 12]);
      if (lines.some(l => l.every(g))) {
        over = true; clearTimeout(timer); SFX.good(); SAVE.coins += 5; persist();
        Voice.say('¡Bingo! ¡Muy bien!', { v: CHARS.elena.v });
        UI.toast('🎉 ¡Bingo! +5 💶');
        setTimeout(() => { r++; if (r < rounds.length) round(); else { UI.clear(); done(); } }, 2200);
      }
    }
    function call() {
      if (over) return;
      const onCard = nums.filter(n => !called.has(n)), off = [];
      for (let n = lo; n <= hi; n++) if (!called.has(n) && !nums.includes(n)) off.push(n);
      const pool = (Math.random() < 0.65 && onCard.length) || !off.length ? onCard : off;
      if (!pool.length) return;
      last = pick(pool); called.add(last); window.DBG = Object.assign(window.DBG || {}, { called: [...called] });
      const t = callText(last); countExposure(t); persist();
      const c = top.querySelector('.call'); c.innerHTML = ''; c.append(UI.richText(t, wordCtx(t, 'Number ' + last + '!', 'elena')), el('div', { class: 'en' }, String(last)));
      hist.prepend(el('span', { class: 'h' }, numWords(last)));
      Voice.say(t, { v: CHARS.elena.v, onend: () => { timer = setTimeout(call, 2600); } });
    }
    setTimeout(() => Voice.say('¡Vamos a jugar al bingo!', { v: CHARS.elena.v, onend: () => setTimeout(call, 600) }), 300);
  }
  round();
}

// ---------- Teléfono: dial the number you hear ----------
function Telefono(opts, done) {
  Stage.set(opts.bg || 'night', ['h'], '');
  const p = UI.panel('phone');
  const digits = opts.digits; let pos = 0;
  const words = digitsWords(digits); window.DBG = Object.assign(window.DBG || {}, { phone: digits });
  const scr = el('div', { class: 'pscreen' }, '');
  const pid = Object.keys(CHARS).find(k => CHARS[k].e === opts.face && CHARS[k].v === opts.v);   // the face on the phone is a character (Ana)
  const pes = opts.say + ' ' + words + '.', pen = opts.en + ' ' + digits.replace(/(\d{3})(?=\d)/g, '$1 ');
  const top = el('div', { class: 'mgtop' }, el('span', { class: 'face' }, opts.face || '📱'), el('div', {}, UI.richText(pes, wordCtx(pes, pen, pid || 'n', { v: opts.v, face: opts.face })), el('div', { class: 'en' }, pen)),
    el('button', { class: 'tb', onclick: () => sayNum() }, '🔊'), el('button', { class: 'tb', onclick: () => sayNum(0.65) }, '🐢'),
    el('button', { class: 'tb en-b', onclick: () => top.querySelector('.en').classList.toggle('on') }, 'EN'));
  top.querySelector('.rich').classList.add('blur');
  top.querySelector('.rich').addEventListener('click', e => e.currentTarget.classList.remove('blur'), true);
  const pad = el('div', { class: 'keys' });
  '123456789·0⌫'.split('').forEach(k => {
    const b = el('button', { class: 'key' + (k === '·' ? ' ghost' : '') }, k);
    b.addEventListener('click', () => press(k)); pad.append(b);
  });
  p.append(top, el('div', { class: 'phonebox' }, el('div', { class: 'small' }, '📱 Escucha y marca el número. (tap the text to read it)'), scr, pad));
  function sayNum(rate) { Voice.say(opts.say + ' ' + words + '.', { rate, v: opts.v }); }
  function press(k) {
    if (k === '·' || pos >= digits.length) return;
    if (k === '⌫') return;
    if (k === digits[pos]) { pos++; SFX.coin(); scr.textContent = digits.slice(0, pos).replace(/(\d{3})(?=\d)/g, '$1 '); Voice.say(N_UNITS[+k], { rate: 1.1 });
      if (pos === digits.length) { SFX.good(); setTimeout(() => { UI.clear(); done(); }, 900); } }
    else { SFX.soft(); scr.classList.add('shake'); setTimeout(() => scr.classList.remove('shake'), 400); Voice.say('No es el ' + N_UNITS[+k] + '. Es el ' + N_UNITS[+digits[pos]] + '.'); }
  }
  countExposure(opts.say + ' ' + words); persist();
  setTimeout(() => sayNum(), 500);
}
