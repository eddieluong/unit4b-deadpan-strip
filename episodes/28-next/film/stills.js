// UNIT 4B · Tập 19 "New Password" — 3 KEY STILLS (hook, climax, ending), full-bleed 9:16. render(0|1|2).
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, text, strokedText, title, glowBlob, armTube, steve, snug, hand, drop, paper, panel, boilFrame, quad, roundPoly, ellipsePts, hash } from './flat.js';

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
function wall(deskY) {
  ctx.fillStyle = WALL; ctx.fillRect(0, 0, W, H);
  for (let x = -30; x < W; x += 180) { ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fillRect(x, 0, 90, H); }
  if (deskY) { ctx.fillStyle = DESK; ctx.fillRect(0, deskY, W, H - deskY); spen(0.1, 41, 7).line([[-20, deskY], [W + 20, deskY]], 8, '#2a1c14'); }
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
function chair(cx, seatY, floorY, rot = 0) {
  const p = spen(0.1, 55, 7); ctx.save(); ctx.translate(cx, seatY); ctx.rotate(rot); ctx.translate(-cx, -seatY);
  p.line([[cx, seatY + 30], [cx, floorY - 40]], 18, '#20232c');
  for (const dx of [-170, -90, 90, 170]) { p.line([[cx, floorY - 40], [cx + dx, floorY - 14]], 12, '#20232c'); ctx.fillStyle = '#12141a'; ctx.beginPath(); ctx.arc(cx + dx, floorY - 6, 13, 0, 7); ctx.fill(); }
  quad(roundPoly([[cx - 190, seatY - 12], [cx + 190, seatY - 12], [cx + 170, seatY + 38], [cx - 170, seatY + 38]], 24), '#3d4252', p, 8);
  ctx.restore();
}

// ---------- STILL 1 · HOOK ----------
function still1() {
  wall(1330);
  const hcY = 560, s = 13, X = 540, Y = hcY + 80 * s;
  glow(540, 1000, 900, '255,40,40', 0.45);
  ctx.save(); ctx.translate(0, 40);
  steve(X, Y, s, { eyes: 'wide', brow: 'worried', mouth: 'wavy_open', look: 0.5, legPts: [], fx: ['sweat'] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [75, 1000], [60, 1230]], 52, MUSTARD, 33);          // left arm hugging the lid
  armTube([[X + 8 * s, Y - 60 * s], [1000, 960], [990, 1120]], 52, MUSTARD, 34);        // right arm comes round the side
  laptop(140, 720, 800, 600, '#2a0d1c', (x0, y0, w, h) => {
    glowBlob(x0 + 260, y0 + 300, 520, 'rgba(255,60,60,0.45)');
    padlock(x0 + 260, y0 + 302, 540, false, '#f0c14b');
    mark('x', x0 + 270, y0 + 340, 400, -0.12, '#e5262b'); burst(x0 + 270, y0 + 340, 255, 310, 12, '#ffd84a');
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#e5262b'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(x0 + 520, y0 + 210, 262, 190, 20); ctx.fill(); ctx.stroke();
    ["CAN'T BE", 'YOUR OLD', 'PASSWORD'].forEach((l, i) => text(l, x0 + 651, y0 + 262 + i * 58, 44, '#b01a20'));
  }, { baseH: 100 });
  // right hand on Enter (in front of the keyboard)
  const ex = 860, ey = 1415;
  ctx.fillStyle = '#c8312b'; ctx.fillRect(ex - 50, ey - 14, 100, 30);
  armTube([[990, 1120], [1000, 1300], [ex + 10, ey - 30]], 52, MUSTARD, 35);
  hand(ex, ey - 20, 44, 0, SK, 72);
  drop(785, 640, 30);
  ctx.restore();
  tint(540, 900, 1100, '255,120,110', 0.7);
  title(['POV: your new password', "can't be your old one"]);
  capText(['Same as ALWAYS.'], ['ALWAYS']);
}

// ---------- STILL 2 · CLIMAX ----------
function still2() {
  wall(1330);
  glow(780, 1050, 1000, '60,255,120', 0.35);
  // router on a shelf, Snuggles leaping off it
  const p = spen(0.1, 60, 6);
  quad([[610, 760], [960, 760], [960, 790], [610, 790]], '#5a4430', p, 6);
  quad(roundPoly([[640, 690], [930, 690], [930, 760], [640, 760]], 12), '#e7e9ee', p, 6);
  for (const ax of [680, 890]) p.line([[ax, 690], [ax + (ax < 780 ? -22 : 22), 590]], 9, '#2c303c');
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#3be26a' : '#ff5a4a'; ctx.beginPath(); ctx.arc(715 + i * 46, 725, 8, 0, 7); ctx.fill(); }
  ctx.save(); ctx.translate(800, 560); ctx.rotate(0.35); ctx.translate(-800, -560);
  snug(800, 640, 7.5, { eyes: 'wide', mouth: 'O', lid: 0, tail: 1, tilt: 8 });
  ctx.restore();
  p.line([[720, 640], [700, 690]], 6, '#ffffff'); p.line([[770, 690], [765, 740]], 6, '#ffffff');
  text('!', 660, 480, 120, '#ffd84a', 'Fredoka', -0.2); text('!', 960, 470, 120, '#ffd84a', 'Fredoka', 0.2);
  const s = 10, X = 400, Y = 1330, hcY = Y - 80 * s;
  chair(X, Y - 38 * s + 22, 1330, -0.12);
  ctx.save(); ctx.translate(X, 900); ctx.rotate(-0.1); ctx.translate(-X, -900);
  steve(X, Y, s, { eyes: 'happy', brow: 'raised', mouth: 'grin', tilt: 6, legPts: [[[-3, 38], [-13, 30], [-13, 10], [-14, 0]], [[3, 38], [13, 30], [14, 10], [15, 0]]] }, 0, 0, false);
  const shY = Y - 60 * s;
  armTube([[X - 8 * s, shY], [X - 190, shY - 130], [X - 270, shY - 300]], 50, MUSTARD, 33);
  armTube([[X + 8 * s, shY], [X + 190, shY - 130], [X + 270, shY - 300]], 50, MUSTARD, 34);
  hand(X - 275, shY - 325, 42, 0, SK, 71); hand(X + 275, shY - 325, 42, 0, SK, 72);
  imprint(X, hcY, s);
  ctx.restore();
  // spin streaks
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const [r, a0, a1] of [[330, 0.2, 1.0], [300, 2.9, 3.7]]) { ctx.beginPath(); ctx.ellipse(X, 1130, r, 60, 0, a0, a1); ctx.stroke(); }
  ctx.restore();
  laptop(620, 900, 400, 290, '#0b2a18', (x0, y0, w, h) => {
    glowBlob(x0 + 140, y0 + 150, 300, 'rgba(60,255,120,0.4)');
    padlock(x0 + 130, y0 + 150, 250, true, '#f0c14b');
    mark('tick', x0 + 290, y0 + 160, 170, 0, '#2fd45f');
  }, { baseH: 70, noBase: true });
  tint(520, 800, 1200, '150,255,170', 0.7);
  title(['POV: your new password', "can't be your old one"]);
  capText(['YES! ACCEPTED!'], ['ACCEPTED']);
}

// ---------- STILL 3 · ENDING ----------
function still3() {
  wall(1360);
  glow(540, 1250, 800, '170,200,255', 0.3);
  const s = 17, X = 540, hcY = 780, Y = hcY + 80 * s;
  ctx.save(); ctx.translate(0, 40);
  steve(X, Y, s, { eyes: 'dot', lid: 0.35, brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [150, 1180], [200, 1290]], 56, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [930, 1180], [880, 1290]], 56, MUSTARD, 34);
  imprint(X, hcY, s, 0.85);
  laptop(190, 1130, 700, 300, '#101a2c', (x0, y0, w, h) => {
    text('CONFIRM PASSWORD', x0 + w / 2, y0 + 70, 52, '#dfe8ff');
    ctx.fillStyle = '#f4f7ff'; ctx.beginPath(); ctx.roundRect(x0 + 60, y0 + 130, w - 120, 90, 14); ctx.fill();
    ctx.fillStyle = INK; ctx.fillRect(x0 + 90, y0 + 150, 6, 50);
  }, { noBase: true });
  ctx.restore();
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
