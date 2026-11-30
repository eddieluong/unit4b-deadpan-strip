// UNIT 4B · Tập 19 "New Password" — 3 KEY STILLS (hook, climax, ending), full-bleed 9:16. render(0|1|2).
import { room, W, H, ctx, INK, SK, MUSTARD, RED, spen, text, strokedText, title, glowBlob, armTube, steve, snug, hand, drop, paper, panel, boilFrame, quad, roundPoly, ellipsePts, hash } from './flat.js';

const WALL = '#3a3552', DESK = '#6b4a35';
const PL_Y = 1500;
function capText(lines, stress) {
  ctx.save(); let size = lines.length > 1 ? 86 : 100; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.font = `600 ${size}px Fredoka`; const widest = Math.max(...lines.map(l => ctx.measureText(l).width)); if (widest > 960) size = Math.floor(size * 960 / widest);
  ctx.font = `600 ${size}px Fredoka`;
  lines.forEach((ln, li) => {
    const ws = ln.split(' '), gap = 22, wd = ws.map(w => ctx.measureText(w).width); let x = 540 - (wd.reduce((a, b) => a + b, 0) + gap * (ws.length - 1)) / 2;
    const y = PL_Y + 40 + (li - (lines.length - 1) / 2) * (size + 8);
    ws.forEach((w, i) => { ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.strokeText(w, x, y); ctx.fillStyle = stress.some(s => w.startsWith(s)) ? '#ffd84a' : '#fff'; ctx.fillText(w, x, y); x += wd[i] + gap; });
  });
  ctx.restore();
}
function glow(x, y, r, rgb, a) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function tint(x, y, r, rgb, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function wall(deskY, deskX = -40) {   // house room (cream striped wall, wood floor) + a desk
  room(0.1, { floorY: 1560 });
  if (deskY) { const p = spen(0.1, 41, 7); quad([[deskX, deskY], [W + 40, deskY], [W + 40, deskY + 70], [deskX, deskY + 70]], '#d6a874', p, 7); quad([[deskX + 10, deskY + 70], [W + 40, deskY + 70], [W + 40, 1560], [deskX + 10, 1560]], '#a9784d', p, 7); }
}
// ---------- props ----------
function padlock(cx, cy, Hh, open, body = '#f0c14b', t = 0.1) {   // cy = centre of the whole lock
  const bw = Hh * 0.74, bh = Hh * 0.54, yT = cy + Hh / 2 - bh, R = bw * 0.29, p = spen(t, 80, Math.max(5, Hh * 0.016));
  let pts = []; for (let i = 0; i <= 18; i++) { const a = Math.PI - i / 18 * Math.PI; pts.push([cx + R * Math.cos(a), yT - R * 0.9 - R * 0.35 * 0 + (-Math.sin(a) * R) * -1 * -1 * 0]); }
  pts = [[cx - R, yT + 30]]; for (let i = 0; i <= 18; i++) { const a = Math.PI - i / 18 * Math.PI; pts.push([cx + R * Math.cos(a), yT - R * Math.sin(a) - R * 0.55]); } pts.push([cx + R, yT + 30]);
  if (open) { const px = cx + R, py = yT + 30; pts = pts.map(([x, y]) => { const dx = x - px, dy = y - py, a = 0.5; return [px + dx * Math.cos(a) - dy * Math.sin(a) + 8, py + dx * Math.sin(a) + dy * Math.cos(a) - Hh * 0.1]; }); }
  p.tube(pts, Hh * 0.075, '#c9d0dc');
  const poly = roundPoly([[cx - bw / 2, yT], [cx + bw / 2, yT], [cx + bw / 2, yT + bh], [cx - bw / 2, yT + bh]], Hh * 0.07, 8);
  ctx.fillStyle = body; ctx.beginPath(); poly.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill(); p.outline(poly, true, Math.max(6, Hh * 0.018));
  ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(cx - bw / 2 + 18, yT + 16, 14, bh - 60);
  ctx.fillStyle = '#3a2a1a'; ctx.beginPath(); ctx.arc(cx, yT + bh * 0.42, Hh * 0.06, 0, 7); ctx.fill(); ctx.fillRect(cx - Hh * 0.018, yT + bh * 0.42, Hh * 0.036, bh * 0.28);
}
function mark(kind, cx, cy, size, rot = 0, col) {   // 'x' or 'tick', thick slammed stroke
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const paths = kind === 'x' ? [[[-1, -1], [1, 1]], [[1, -1], [-1, 1]]] : [[[-1.0, 0.05], [-0.3, 0.8], [1.15, -0.9]]];
  for (const [w, c] of [[size * 0.25, INK], [size * 0.17, col]]) { ctx.strokeStyle = c; ctx.lineWidth = w; for (const pth of paths) { ctx.beginPath(); pth.forEach(([x, y], i) => i ? ctx.lineTo(x * size / 2, y * size / 2) : ctx.moveTo(x * size / 2, y * size / 2)); ctx.stroke(); } }
  ctx.restore();
}
function burst(cx, cy, r0, r1, n, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + 0.2, rr = r0 + hash(i + 3) * 40; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); ctx.lineTo(cx + Math.cos(a) * (rr + r1 - r0), cy + Math.sin(a) * (rr + r1 - r0)); ctx.stroke(); } ctx.restore(); }
function laptop(x0, y0, w, h, screenFill, content, o = {}) {   // screen rect; keyboard base below. content(x0,y0,w,h) draws inside the screen
  const p = spen(0.1, 50, 7), bz = 22;
  ctx.save(); if (o.rot) { ctx.translate(x0 + w / 2, y0 + h / 2); ctx.rotate(o.rot); ctx.translate(-(x0 + w / 2), -(y0 + h / 2)); }
  quad(roundPoly([[x0 - bz, y0 - bz], [x0 + w + bz, y0 - bz], [x0 + w + bz, y0 + h + bz], [x0 - bz, y0 + h + bz]], 16), '#2c303c', p, 8);
  ctx.fillStyle = screenFill; ctx.fillRect(x0, y0, w, h);
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); content(x0, y0, w, h); ctx.restore();
  if (!o.noBase) {
    const by = y0 + h + bz, bh = o.baseH ?? 110;
    quad([[x0 - bz - 40, by], [x0 + w + bz + 40, by], [x0 + w + bz + 90, by + bh], [x0 - bz - 90, by + bh]], '#aeb5c2', p, 8);
    p.line([[x0 - 20, by + 4], [x0 + w + 20, by + 4]], 6, '#7d8594');
    for (let r = 0; r < 3; r++) for (let c = 0; c < 14; c++) { const kx = x0 - 40 + c * ((w + 80) / 14) - r * 8 + 12, ky = by + 22 + r * 28; ctx.fillStyle = '#e9edf4'; ctx.fillRect(kx, ky, (w + 80) / 14 - 10, 20); }
  }
  ctx.restore();
}
function imprint(X, hcY, s, a = 0.8) {   // red key-grid on the forehead: 3 x 4 small squares
  const g = 2.0 * s, sq = 1.5 * s, cy = hcY - 8.4 * s;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = X + (c - 1.5) * g - sq / 2, y = cy + (r - 1) * g - sq / 2; ctx.fillStyle = `rgba(200,40,45,${a})`; ctx.beginPath(); ctx.roundRect(x, y, sq, sq, sq * 0.2); ctx.fill(); }
}
function chair(cx, seatY, floorY, rot, backTop) {   // office chair: backrest, seat, gas stem, 5-star base with wheels
  const p = spen(0.1, 55, 7), pv = floorY - 30; ctx.save(); ctx.translate(cx, pv); ctx.rotate(rot); ctx.translate(-cx, -pv);
  quad(roundPoly([[cx - 105, backTop], [cx + 105, backTop], [cx + 95, seatY - 40], [cx - 95, seatY - 40]], 40), '#3d4252', p, 8);
  p.line([[cx, seatY + 30], [cx, floorY - 40]], 20, '#20232c');
  for (const dx of [-230, -120, 120, 230]) { p.line([[cx, floorY - 42], [cx + dx, floorY - 22]], 14, '#20232c'); ctx.fillStyle = '#12141a'; ctx.beginPath(); ctx.arc(cx + dx, floorY - 12, 15, 0, 7); ctx.fill(); }
  p.line([[cx, floorY - 42], [cx - 20, floorY - 6]], 14, '#20232c'); ctx.fillStyle = '#12141a'; ctx.beginPath(); ctx.arc(cx - 20, floorY, 15, 0, 7); ctx.fill();
  quad(roundPoly([[cx - 200, seatY - 20], [cx + 200, seatY - 20], [cx + 180, seatY + 40], [cx - 180, seatY + 40]], 26), '#4c5266', p, 8);
  ctx.restore();
}

// ---------- STILL 1 · HOOK ----------
function still1() {
  wall(1395);
  const hcY = 665, s = 16, X = 540, Y = hcY + 80 * s;
  ctx.save();
  steve(X, Y, s, { eyes: 'wide', brow: 'worried', mouth: 'wavy_open', look: 0.5, legPts: [], fx: ['sweat'] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [75, 1050], [60, 1260]], 56, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [1005, 1000], [995, 1150]], 56, MUSTARD, 34);
  laptop(140, 815, 800, 525, '#2a0d1c', (x0, y0, w, h) => {
    glowBlob(x0 + 260, y0 + 270, 520, 'rgba(255,60,60,0.45)');
    padlock(x0 + 250, y0 + 262, 515, false, '#f0c14b');
    mark('x', x0 + 285, y0 + 315, 300, -0.12, '#e5262b'); burst(x0 + 285, y0 + 315, 190, 235, 12, '#ffd84a');
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#e5262b'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(x0 + 520, y0 + 200, 262, 190, 20); ctx.fill(); ctx.stroke();
    ["CAN'T BE", 'YOUR OLD', 'PASSWORD'].forEach((l, i) => text(l, x0 + 651, y0 + 252 + i * 58, 44, '#b01a20'));
  }, { baseH: 75 });
  const ex = 860, ey = 1388;
  ctx.fillStyle = '#c8312b'; ctx.fillRect(ex - 50, ey - 12, 100, 26);
  armTube([[995, 1150], [1005, 1290], [ex + 10, ey - 30]], 56, MUSTARD, 35);
  hand(ex, ey - 22, 42, 0, SK, 72);
  drop(800, 690, 34);
  ctx.restore();
  tint(540, 700, 380, '255,120,110', 0.75);   // red light on his face
  tint(540, 1050, 640, '255,150,140', 0.45);  // soft spill on the wall around the screen
  title(['POV: your new password', "can't be your old one"]);
  capText(['Same as ALWAYS.'], ['ALWAYS']);
}

// ---------- STILL 2 · CLIMAX ----------
function still2() {
  wall(1270, 640);
  const p = spen(0.1, 60, 6);
  quad([[690, 800], [1050, 800], [1050, 830], [690, 830]], '#5a4430', p, 6);                 // shelf
  quad(roundPoly([[720, 730], [1010, 730], [1010, 800], [720, 800]], 12), '#e7e9ee', p, 6);   // router
  for (const ax of [760, 970]) p.line([[ax, 730], [ax + (ax < 860 ? -22 : 22), 640]], 9, '#2c303c');
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#3be26a' : '#ff5a4a'; ctx.beginPath(); ctx.arc(795 + i * 46, 765, 8, 0, 7); ctx.fill(); }
  ctx.save(); ctx.translate(890, 600); ctx.rotate(0.35); ctx.translate(-890, -600);
  snug(890, 690, 7.5, { eyes: 'wide', mouth: 'O', lid: 0, tail: 1, tilt: 8 });
  ctx.restore();
  p.line([[790, 690], [770, 740]], 6, '#ffffff'); p.line([[840, 740], [835, 785]], 6, '#ffffff');
  text('!', 745, 520, 120, '#ffd84a', 'Fredoka', -0.2); text('!', 1040, 510, 120, '#ffd84a', 'Fredoka', 0.2);
  const s = 12, X = 415, Y = 1555, hcY = Y - 80 * s;
  const seatY = Y - 38 * s + 26;
  chair(X, seatY, 1555, -0.14, Y - 62 * s);
  ctx.save(); ctx.translate(X, 1100); ctx.rotate(-0.1); ctx.translate(-X, -1100);
  steve(X, Y, s, { eyes: 'happy', brow: 'raised', mouth: 'grin', tilt: 6, legPts: [[[-3, 38], [-13, 30], [-13, 10], [-14, 0]], [[3, 38], [13, 30], [14, 10], [15, 0]]] }, 0, 0, false);
  const shY = Y - 60 * s;
  armTube([[X - 8 * s, shY], [X - 230, shY - 150], [X - 320, shY - 350]], 58, MUSTARD, 33);
  armTube([[X + 8 * s, shY], [X + 230, shY - 150], [X + 320, shY - 350]], 58, MUSTARD, 34);
  hand(X - 325, shY - 375, 48, 0, SK, 71); hand(X + 325, shY - 375, 48, 0, SK, 72);
  imprint(X, hcY, s);
  // green rim light on the right side of his head (skin stays warm)
  ctx.save(); ctx.translate(X, hcY); ctx.rotate(6 * Math.PI / 180); ctx.strokeStyle = 'rgba(90,255,140,0.8)'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 15 * s - 9, -0.9, 0.9); ctx.stroke(); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (const [r, a0, a1] of [[300, 0.15, 1.0], [280, 3.0, 3.8], [340, 1.6, 2.2]]) { ctx.beginPath(); ctx.ellipse(X, 1300, r, 70, 0, a0, a1); ctx.stroke(); }
  ctx.restore();
  laptop(690, 940, 360, 250, '#0b2a18', (x0, y0, w, h) => {
    glowBlob(x0 + 130, y0 + 130, 280, 'rgba(60,255,120,0.4)');
    padlock(x0 + 120, y0 + 130, 230, true, '#f0c14b');
    mark('tick', x0 + 262, y0 + 140, 150, 0, '#2fd45f');
  }, { baseH: 60 });
  tint(870, 1060, 620, '170,255,180', 0.6);   // green spill on the wall and desk
  title(['POV: your new password', "can't be your old one"]);
  capText(['YES! ACCEPTED!'], ['ACCEPTED']);
}

// ---------- STILL 3 · ENDING ----------
function still3() {
  wall(1440);
  const s = 19, X = 540, hcY = 770, Y = hcY + 80 * s;
  steve(X, Y, s, { eyes: 'dot', lid: 0.35, brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [130, 1240], [190, 1370]], 60, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [950, 1240], [890, 1370]], 60, MUSTARD, 34);
  imprint(X, hcY, s, 0.85);
  laptop(170, 1170, 740, 300, '#101a2c', (x0, y0, w, h) => {
    text('CONFIRM PASSWORD', x0 + w / 2, y0 + 70, 54, '#dfe8ff');
    ctx.fillStyle = '#f4f7ff'; ctx.beginPath(); ctx.roundRect(x0 + 60, y0 + 130, w - 120, 90, 14); ctx.fill();
    ctx.fillStyle = INK; ctx.fillRect(x0 + 90, y0 + 150, 6, 50);
  }, { noBase: true });
  tint(540, 1000, 560, '200,220,255', 0.6);   // cold screen light on his face and the wall
  title(['POV: your new password', "can't be your old one"]);
  capText(['…What did I type.'], ['type']);
}
const STILLS = [still1, still2, still3];
function render(i) {
  window.T_NOW = 0.1;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none';
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); STILLS[Math.round(i)](); ctx.restore();
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(0.1));
}
window.render = render; window.TEXTS = () => []; window.DUR = 3;
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  render(0); window.READY = true;
})();
