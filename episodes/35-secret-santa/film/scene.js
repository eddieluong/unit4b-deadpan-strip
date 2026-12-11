// UNIT 4B · Tập 26 "Limit: three dollars." — Penny's Secret Santa rules. 1080x1920, ~22.9 s. Timings from timeline.json (voice clip lengths).
import { onTwos, snapKey, poseTrack, shake, wordChunk, ease } from './lib/motion.js';
import { drawSteve, drawHand } from './lib/chibi/chibi_skin.js';
import { COL } from './lib/rig_v3.js';
import { drawPenny, PENNY_POSES as PP, drawNana, NANA_POSES as NP, drawTed } from './lib/chibi/chibi_skin.js';

const W = 1080, H = 1920, cv = document.getElementById('c'), c = cv.getContext('2d');
const INK = '#2a2230';
const lerp = (a, b, k) => a + (b - a) * k, cl = k => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const eio = ease.inOut, eo = ease.out;
let TL = null, WORDS = null, DUR = 22.85;

// ---------- helpers ----------
function box(x, y, w, h, fill, r = 6, lw = 6) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function poly(pts, fill, lw = 6) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function glow(x, y, r, rgba, mode = 'screen') { c.save(); c.globalCompositeOperation = mode; const g = c.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, rgba); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function camT(zoom, fx, fy, dx, dy, fn) { c.save(); c.translate(540 + dx, 960 + dy); c.scale(zoom, zoom); c.translate(-fx, -fy); fn(); c.restore(); }
function grade(mul, add, vig = 0.5, addAlpha = 1) {
  c.save(); if (mul) { c.globalCompositeOperation = 'multiply'; c.fillStyle = mul; c.fillRect(0, 0, W, H); }
  if (add) { c.globalCompositeOperation = 'screen'; c.globalAlpha = addAlpha; c.fillStyle = add; c.fillRect(0, 0, W, H); }
  c.restore();
  c.save(); const g = c.createRadialGradient(540, 940, 520, 540, 960, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(8,6,16,${vig})`); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
function fitText(str, maxW, size, font = 'Patrick Hand', weight = '400') { c.font = `${weight} ${size}px ${font}`; const w = c.measureText(str).width; if (w > maxW) { size = Math.floor(size * maxW / w); c.font = `${weight} ${size}px ${font}`; } return size; }
function txt(str, x, y, size, col, maxW = 9999, align = 'center', font = 'Patrick Hand', weight = '400') {
  c.save(); c.textAlign = align; c.textBaseline = 'middle'; fitText(str, maxW, size, font, weight); c.fillStyle = col; c.fillText(str, x, y); c.restore();
}
const shadow = (x, y, w) => { c.save(); c.fillStyle = 'rgba(10,14,28,0.30)'; c.beginPath(); c.ellipse(x, y + 6, w, w * 0.16, 0, 0, 7); c.fill(); c.restore(); };

// ---------- props ----------
function recP(kind, x, y, R, id) { if (!window.DBG) return; const M = c.getTransform(); window.DBG.push({ kind, cx: M.a * x + M.c * y + M.e, cy: M.b * x + M.d * y + M.f, R: R * M.a, sc: M.a, id }); }
function slip(x, y, rot, w, h, label = 'PENNY', col = '#c8312b', lw = 5) {
  recP('slip', x, y, w / 2, window.SLIPID); c.save(); c.translate(x, y); c.rotate(rot); box(-w / 2, -h / 2, w, h, '#f7f1de', 4, lw);
  if (label) txt(label, 0, 4, h * 0.56, col, w * 0.84, 'center', 'Patrick Hand'); c.restore();
}
function gift(x, y, rot, s = 1, tag = '$40') {
  recP('gift', x, y, 62 * s);
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  box(-62, -50, 124, 100, '#d8433a', 8, 6); c.fillStyle = '#f6d36a'; c.fillRect(-9, -50, 18, 100); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(-9, -50, 18, 100);
  c.fillStyle = '#f6d36a'; c.fillRect(-62, -8, 124, 16); c.strokeRect(-62, -8, 124, 16);
  c.fillStyle = '#f6d36a'; c.beginPath(); c.ellipse(-22, -62, 24, 14, -0.4, 0, 7); c.ellipse(22, -62, 24, 14, 0.4, 0, 7); c.fill(); c.stroke();
  box(-38, -4, 76, 46, '#fff6dc', 5, 4); txt(tag, 0, 20, 40, '#2a7a3a', 66, 'center', 'Fredoka', '600'); c.restore();
}
function stapleGun(x, y, dirSign, press, ang = 0, gs = 1) {   // handle at (x,y), nose points to world-left when dirSign=-1
  recP('gun', x, y, 20);
  c.save(); c.translate(x, y); c.scale(dirSign * gs, gs); c.rotate(ang * dirSign);
  box(-18, -12, 54, 26, '#3a3f4a', 6, 5);                             // base
  c.save(); c.translate(-18, -12); c.rotate(press ? 0.02 : -0.18); box(-6, -22, 92, 24, '#d8433a', 7, 5); c.restore();   // red top jaw
  c.fillStyle = '#c9ced6'; c.fillRect(66, 10, 16, 6);
  c.restore();
}
function clipboard(x, y, rot, s = 1) { recP('clip', x, y, 30 * s); c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); box(-34, -46, 68, 92, '#8a5a36', 6, 5); box(-27, -38, 54, 78, '#f7f1de', 3, 3); box(-14, -52, 28, 14, '#cfd3d8', 4, 4); c.strokeStyle = '#7a8aa5'; c.lineWidth = 3; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-18, -22 + i * 16); c.lineTo(18, -22 + i * 16); c.stroke(); } c.restore(); }
function santaHat(x, y, rot, s = 1, slips = 0, up = false) {
  if (window.DBG) { const M = c.getTransform(); window.DBG.push({ kind: 'hat', cx: M.a * x + M.c * y + M.e, cy: M.b * x + M.d * y + M.f, R: 55 * s * M.a }); }
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  // opening up (brim at the top), slips poking out
  for (let i = 0; i < slips; i++) { c.save(); c.translate(-30 + i * 22, -52 - (i % 2) * 10); c.rotate(-0.3 + i * 0.22); box(-12, -22, 24, 34, '#f7f1de', 2, 3); c.restore(); }
  poly([[-56, 0], [56, 0], [44, 46], [0, 62], [-44, 46]], '#d8433a', 6);
  box(-64, -14, 128, 28, '#fbfaf5', 14, 6);
  c.beginPath(); c.arc(-52, 58, 14, 0, 7); c.fillStyle = '#fbfaf5'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  c.restore();
}
function sheetPaper(x, y, w, h, rot, lines, o = {}) {   // lines: [{t, size, col}] from the top; staples at the top corners
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(rot);
  c.save(); c.fillStyle = 'rgba(30,16,8,0.28)'; c.fillRect(-w / 2 + 6, -h / 2 + 9, w, h); c.restore();
  box(-w / 2, -h / 2, w, h, o.fill || '#f8f4e6', 3, 5);
  let yy = -h / 2 + (o.pad || 30);
  for (const L of lines) { txt(L.t, 0, yy, L.size, L.col || '#2a2230', w - 30, 'center', L.font || 'Patrick Hand', L.weight || '400'); yy += L.size * 1.02 + (L.gap || 0); }
  for (const sx of [-1, 1]) { c.fillStyle = '#aeb6c0'; c.fillRect(sx * (w / 2 - 22) - 8, -h / 2 + 5, 16, 5); c.strokeStyle = INK; c.lineWidth = 1.6; c.strokeRect(sx * (w / 2 - 22) - 8, -h / 2 + 5, 16, 5); }
  c.restore();
}

// ---------- lobby ----------
const FLOORY = 1450;
const BOARD = { x: 650, y: 1050, w: 376, h: 440 }, OFFS = [0, 100, 180, 260], SH = 120;
function lobbyFar(t) {
  let g = c.createLinearGradient(0, 0, 0, FLOORY); g.addColorStop(0, '#5c7088'); g.addColorStop(1, '#8fa3b5'); c.fillStyle = g; c.fillRect(-500, -300, 2400, FLOORY + 300);
  for (let x = -500; x < 1900; x += 130) { c.fillStyle = 'rgba(255,255,255,0.035)'; c.fillRect(x, -300, 60, FLOORY + 300); }
  // ceiling strip lights
  for (const lx of [100, 700, 1300]) { box(lx, 230, 340, 26, '#e7f1fb', 8, 5); glow(lx + 170, 250, 360, 'rgba(210,235,255,0.26)'); }
  // wainscot
  c.fillStyle = '#3f5166'; c.fillRect(-500, 1180, 2400, FLOORY - 1180); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-500, 1180); c.lineTo(1900, 1180); c.stroke();
  c.fillStyle = '#56697f'; c.fillRect(-500, 1170, 2400, 12);
  // floor
  g = c.createLinearGradient(0, FLOORY, 0, 2000); g.addColorStop(0, '#9aa5b0'); g.addColorStop(1, '#4a535e'); c.fillStyle = g; c.fillRect(-500, FLOORY, 2400, 1800);
  c.strokeStyle = 'rgba(30,40,56,0.35)'; c.lineWidth = 3;
  for (let i = -12; i <= 24; i++) { c.beginPath(); c.moveTo(i * 120, FLOORY); c.lineTo(540 + (i * 120 - 540) * 1.9, 2000); c.stroke(); }
  for (let i = 0; i < 6; i++) { const y = FLOORY + 14 + i * i * 15 + i * 16; c.beginPath(); c.moveTo(-500, y); c.lineTo(1900, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(-500, FLOORY); c.lineTo(1900, FLOORY); c.stroke();
}
function mailboxes() {
  const x0 = 70, y0 = 640, cw = 82, ch = 70;
  box(x0 - 14, y0 - 14, cw * 4 + 28, ch * 4 + 28, '#7d8896', 8, 7);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
    const x = x0 + k * cw, y = y0 + r * ch; box(x + 3, y + 3, cw - 6, ch - 6, '#c7a24a', 5, 4);
    c.fillStyle = INK; c.fillRect(x + 18, y + 18, cw - 36, 6); txt(String(4 * r + k + 1) + 'B', x + cw / 2, y + ch - 17, 16, '#5a4616', 60);
    if ((r * 4 + k) % 5 === 2) { poly([[x + 14, y + 20], [x + cw - 14, y + 20], [x + cw - 20, y + 4], [x + 20, y + 4]], '#f4efe2', 3); }
  }
  txt('MAIL', x0 + cw * 2, y0 - 46, 34, '#e7eef6', 200, 'center', 'Fredoka', '600');
}
function liftDoor(t) {
  const x0 = 1096, y0 = 560, w = 300, h = FLOORY - y0;
  box(x0 - 26, y0 - 36, w + 52, h + 36, '#6b7785', 6, 8);
  box(x0, y0, w / 2 - 2, h, '#b9c3cc', 3, 6); box(x0 + w / 2 + 2, y0, w / 2 - 2, h, '#b9c3cc', 3, 6);
  c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x0 + 24, y0 + 10, 30, h - 20); c.fillRect(x0 + w / 2 + 28, y0 + 10, 30, h - 20);
  box(x0 + w / 2 - 56, y0 - 100, 112, 54, '#10151f', 8, 6); txt('L', x0 + w / 2, y0 - 72, 40, '#ff6a4a', 100, 'center', 'Fredoka', '600');
  box(x0 - 78, y0 + 380, 44, 96, '#9aa4ad', 8, 5); c.fillStyle = '#ffd36a'; c.beginPath(); c.arc(x0 - 56, y0 + 410, 9, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
}
function corkboard() { /* the board is drawn with its sheets in boardDraw */ }
function lobbyMid(t) {
  mailboxes(); liftDoor(t);
  // header plate
  box(BOARD.x + 40, BOARD.y - 72, BOARD.w - 80, 52, '#223045', 8, 6); txt('LOBBY NOTICES', BOARD.x + BOARD.w / 2, BOARD.y - 46, 32, '#e7eef6', BOARD.w - 110, 'center', 'Fredoka', '600');
}
function lobby(t) { lobbyFar(t); lobbyMid(t); }

// ---------- chunks (staples) & board ----------
let CH = [], SHEETS = [], FILL = [], SPOTS = [], BTN = 0;
function init() {
  const { l1, l2, l3, l4, chunk_btn } = TL;
  const C = [0.3, l2 + 1.62, l3 + 2.14, l4 + 2.0];
  SPOTS = C.map((t, k) => ({ t, p: [BOARD.x + 40, BOARD.y + 55 + OFFS[k]] }));
  SHEETS = [
    { t: -1, y: 0, rot: -0.02, lines: [{ t: 'SECRET SANTA', size: 36, col: '#2a2230' }, { t: 'LIMIT: $3', size: 58, col: '#c8312b', font: 'Fredoka', weight: '600' }] },
    { t: C[1], y: 1, rot: 0.025, lines: [{ t: 'RULE 2', size: 24, col: '#6a6a7a' }, { t: 'RECEIPTS REQUIRED', size: 38, col: '#2a2230', font: 'Fredoka', weight: '600' }] },
    { t: C[2], y: 2, rot: -0.02, lines: [{ t: 'RULE 3', size: 24, col: '#6a6a7a' }, { t: 'RE-GIFTING MANDATORY', size: 36, col: '#2a2230', font: 'Fredoka', weight: '600' }] },
    { t: C[3], y: 3, rot: 0.02, lines: [{ t: 'RULE 4', size: 24, col: '#6a6a7a' }, { t: 'PENNY KEEPS', size: 40, col: '#c8312b', font: 'Fredoka', weight: '600' }, { t: 'THE CHANGE', size: 40, col: '#c8312b', font: 'Fredoka', weight: '600' }] },
  ];
  FILL = [];
  for (let i = 0; i < 12; i++) FILL.push({ t: C[3] + 0.1 + i * 0.075, x: BOARD.x - 40 + hash(i * 3.1) * (BOARD.w + 40), y: BOARD.y - 20 + hash(i * 5.7) * (BOARD.h - 60), rot: (hash(i * 7.3) - 0.5) * 2.4, w: 150 + hash(i + 9) * 80, h: 100 + hash(i + 4) * 60, k: i });
  BTN = chunk_btn;
  CH = [...C, ...FILL.map(f => f.t), BTN];
}
const boardShake = t => { let sx = 0, sy = 0; for (const ck of CH) { const [a, b] = shake(t, ck, 11, 0.16); sx += a; sy += b; } return [sx, sy]; };
function burst(x, y, t, ck) {
  const a = t - ck; if (a < 0 || a > 0.22) return; c.save(); c.globalAlpha = 1 - a / 0.22; c.strokeStyle = '#fff6c0'; c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const an = i * 0.9 + 0.3, r0 = 16 + 80 * (a / 0.22); c.beginPath(); c.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0); c.lineTo(x + Math.cos(an) * (r0 + 26), y + Math.sin(an) * (r0 + 26)); c.stroke(); }
  c.restore();
}
function boardDraw(t, o = {}) {
  const [sx, sy] = boardShake(t);
  c.save(); c.translate(sx, sy);
  const { x, y, w, h } = BOARD;
  box(x - 18, y - 18, w + 36, h + 36, '#7a5233', 8, 8);
  box(x, y, w, h, '#c89a62', 4, 5);
  for (let i = 0; i < 160; i++) { c.fillStyle = hash(i) > 0.5 ? 'rgba(120,76,36,0.35)' : 'rgba(250,220,170,0.35)'; c.fillRect(x + hash(i * 1.7) * w, y + hash(i * 2.9) * h, 4, 3); }
  const flutter = (t > CH[2] && t < CH[2] + 0.9) ? Math.sin((t - CH[2]) * 40) * 0.035 * Math.exp(-(t - CH[2]) * 3) : 0;
  for (const s of SHEETS) {
    if (t < s.t) continue; const age = t - s.t, pop = age < 0.14 ? 1 + 0.16 * (1 - age / 0.14) : 1, drop = age < 0.14 ? -22 * (1 - age / 0.14) : 0;
    c.save(); c.translate(x + w / 2, y + 28 + OFFS[s.y] + 60 + drop); c.scale(pop, pop); c.translate(-(x + w / 2), -(y + 28 + OFFS[s.y] + 60));
    sheetPaper(x + 20, y + 28 + OFFS[s.y], w - 40, SH, s.rot + flutter * (s.y % 2 ? -1 : 1), s.lines);
    c.restore();
  }
  for (const f of FILL) {
    if (t < f.t) continue; const age = t - f.t, pop = age < 0.1 ? 1 + 0.4 * (1 - age / 0.1) : 1;
    c.save(); c.translate(f.x, f.y); c.scale(pop, pop); sheetPaper(-f.w / 2, -f.h / 2, f.w, f.h, f.rot, [{ t: ['LIMIT $3', 'KEEP RECEIPT', 'NO PEEKING', 'RULE 5', 'CHANGE: PENNY', 'LIMIT $3'][f.k % 6], size: 30 }], { pad: 34 }); c.restore();
  }
  if (t >= BTN) {
    const age = t - BTN, pop = age < 0.16 ? 1 + 0.2 * (1 - age / 0.16) : 1;
    c.save(); c.translate(x + w / 2, y + h / 2 + 10); c.scale(pop, pop);
    sheetPaper(-170, -120, 340, 240, 0.03, [{ t: 'NEXT YEAR:', size: 46, col: '#2a2230', font: 'Fredoka', weight: '600' }, { t: 'LIMIT $2', size: 92, col: '#c8312b', font: 'Fredoka', weight: '600' }], { pad: 54 }); c.restore();
  }
  c.restore();
  for (const s of SPOTS) burst(s.p[0], s.p[1], t, s.t);
  burst(x + w / 2, y + h / 2, t, BTN);
  for (const f of FILL) burst(f.x, f.y, t, f.t);
}

// near layer (screen space): fake plastic tree with ONE bulb, blurred, lower-left; warms the scene
function nearTree(t) {
  c.save(); c.filter = 'blur(7px)';
  poly([[-80, 1920], [-60, 1260], [90, 1260], [170, 1920]], 'rgba(14,34,28,0.96)', 0);
  poly([[-100, 1360], [40, 1010], [150, 1360]], 'rgba(18,48,36,0.96)', 0); poly([[-90, 1130], [30, 800], [140, 1130]], 'rgba(20,56,40,0.96)', 0);
  c.restore();
  c.save(); c.filter = 'blur(2px)'; c.fillStyle = '#ffd06a'; c.beginPath(); c.arc(60, 1150, 22, 0, 7); c.fill(); c.restore();
  const fl = 1 + 0.06 * Math.sin(t * 9);
  glow(60, 1150, 560 * fl, 'rgba(255,170,70,0.38)'); glow(60, 1150, 140, 'rgba(255,230,160,0.55)');
}
function lobbyGrade(t, spot = 0) {
  grade('rgb(240,240,246)', null, 0.38); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,170,90,0.05)'; c.fillRect(0, 0, W, H); c.restore();
  c.save(); c.globalCompositeOperation = 'screen'; const g = c.createRadialGradient(60, 1150, 40, 60, 1150, 900); g.addColorStop(0, 'rgba(255,170,80,0.14)'); g.addColorStop(1, 'rgba(255,170,80,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  if (spot > 0) {   // reveal spotlight
    c.save(); const g2 = c.createRadialGradient(560, 1020, 150, 560, 1020, 900); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(1, `rgba(4,6,14,${0.9 * spot})`); c.fillStyle = g2; c.fillRect(0, 0, W, H); c.restore();
    glow(560, 900, 520, `rgba(255,240,210,${0.22 * spot})`);
  }
}

// ---------- characters over time ----------
const blinkAt = (t, face) => (((t / 1.17 + 0.41) % 1) < 0.07 ? 1 : 0);
const SPOSE = {
  hold_gift: { lean: 1, neck: -2, turn: 0.5, aR: 66, eR: 72, hR: 'grip', aL: -6, eL: 10, hL: 'relaxed' },
  hide: { lean: -3, neck: -3, turn: 0.75, aR: -20, eR: -6, hR: 'grip', aL: -8, eL: 8, hL: 'relaxed' },
  side_eye: { lean: -1, neck: -3, turn: 0.4, aR: -16, eR: -4, hR: 'grip', aL: -8, eL: 8, hL: 'relaxed' },
  reach: { lean: 8, neck: 2, turn: 0.6, aR: 96, eR: 20, hR: 'open', aL: -8, eL: 10, hL: 'relaxed' },
  slip: { lean: 4, neck: 0, turn: 0.55, aR: 70, eR: 62, hR: 'grip', aL: -8, eL: 10, hL: 'relaxed' },
  grab: { lean: 12, neck: 4, turn: 0.6, aR: 100, eR: 6, hR: 'grip', aL: -10, eL: 10, hL: 'relaxed' },
  hold_up: { lean: -2, neck: -6, turn: 0.6, aR: 160, eR: 12, hR: 'grip', aL: -8, eL: 10, hL: 'relaxed' },
};
function stevePose(t) {
  const { l1, l2, l3, l4, r5, l5, r7, reveal } = TL;
  const keys = [
    { t: 0, ...SPOSE.hold_gift, face: 'hopeful' },
    { t: 1.45, ease: 'snap', antic: 0.05, snap: 0.07, over: 0.08, settle: 0.12, ...SPOSE.hold_gift, lean: -4, neck: 6, face: 'crushed' },
    { t: 2.6, ease: 'snap', antic: 0.06, snap: 0.07, over: 0.08, settle: 0.12, ...SPOSE.hide, face: 'nervous' },
    { t: l3 + 1.0, ease: 'ease', dur: 0.2, ...SPOSE.side_eye, face: 'side_eye' },
    { t: r5, ease: 'ease', dur: 0.2, ...SPOSE.reach, face: 'determined' },
    { t: r5 + 0.3, ease: 'snap', antic: 0.04, snap: 0.07, over: 0.06, settle: 0.1, ...SPOSE.slip, face: 'determined' },
    { t: l5, ease: 'hold', ...SPOSE.slip, face: 'deadpan' },
    { t: r7, ease: 'ease', dur: 0.12, ...SPOSE.grab, face: 'determined' },
    { t: r7 + 0.35, ease: 'snap', antic: 0.06, snap: 0.08, over: 0.08, settle: 0.1, ...SPOSE.hold_up, face: 'determined' },
    { t: reveal + 0.1, ease: 'ease', dur: 0.2, ...SPOSE.hold_up, aR: 130, face: 'realise' },
  ];
  const p = poseTrack(keys, t); p.blink = blinkAt(t, p.face); return p;
}
function pennyFace(t) {
  const { l1, l2, l3, l4, r5, l5, r7, reveal, l6, btn } = TL;
  return t < 0.3 ? 'bossy' : t < 0.8 ? 'smugP' : t < l2 - 0.1 ? 'bossy' : t < l3 - 0.1 ? 'officious' : t < l4 - 0.1 ? 'smugP' : t < r5 ? 'smugP' : t < r7 ? 'squint' : t < reveal - 0.05 ? 'uh_oh' : t < l6 ? 'smugP' : t < btn ? 'sweet' : 'gleeful';
}
function pennyTarget(t) {
  // gun hand world target: after each CHUNK the hand drops to a low wind-up spot (away from the face), then snaps onto the next spot
  const Wf = (S, tt) => [S.p[0] + 110 + 6 * Math.sin(tt * 7), Math.max(S.p[1] + 175, 1450) + 8 * Math.cos(tt * 6)];
  let k = SPOTS.findIndex(s => t <= s.t + 0.04); if (k < 0) k = SPOTS.length - 1;
  const S = SPOTS[k], Wk = Wf(S, t);
  let pos0;
  if (k > 0) { const P0 = SPOTS[k - 1], u1 = eio(seg(t, P0.t + 0.04, P0.t + 0.32)), w0 = Wf(P0, t); pos0 = [lerp(P0.p[0], w0[0], u1), lerp(P0.p[1], w0[1], u1)]; }
  else pos0 = [S.p[0] + 120, S.p[1] - 70];
  if (t < S.t - 0.04) { const u = eio(seg(t, S.t - 0.36, S.t - 0.04)); return [lerp(pos0[0], Wk[0], u), lerp(pos0[1], Wk[1], u)]; }
  const u = eo(seg(t, S.t - 0.04, S.t + 0.02)); return [lerp(Wk[0], S.p[0], u), lerp(Wk[1], S.p[1], u)];
}
function pennyPose(t) {
  const { l4, r5, l5, r7, reveal, l6, btn } = TL;
  const C4 = SPOSE && SPOTS[3].t;
  const keys = [
    { t: 0, ...PP.staple_wind, face: pennyFace(0) },
    { t: 0.26, ease: 'ease', dur: 0.04, ...PP.staple, face: 'smugP' },
    { t: 0.3, ease: 'snap', antic: 0.02, snap: 0.05, over: 0.1, settle: 0.15, ...PP.staple, lean: 2, face: 'smugP' },
    { t: 0.8, ease: 'ease', dur: 0.3, ...PP.staple_wind, face: 'bossy' },
    { t: C4 - 0.02, ease: 'ease', dur: 0.1, ...PP.staple, face: 'gleeful' },
    { t: C4, ease: 'snap', antic: 0.02, snap: 0.06, over: 0.1, settle: 0.2, ...PP.recoil, face: 'gleeful' },
    { t: C4 + 0.12, ease: 'ease', dur: 0.2, ...PP.recoil, lean: -8, neck: 2, aR: 40, eR: 24, aL: -22, eL: 14, hR: 'relaxed', hL: 'relaxed', face: 'gleeful' },
    { t: r5, ease: 'ease', dur: 0.2, ...PP.offer_hat, aL: 95, face: 'smugP' },
    { t: l5, ease: 'ease', dur: 0.25, ...PP.squint, aR: 28, eR: 36, hR: 'relaxed', aL: 8, eL: 18, face: 'squint' },
    { t: r7, ease: 'snap', antic: 0.03, snap: 0.07, over: 0.08, settle: 0.1, ...PP.uh_oh, face: 'uh_oh' },
    { t: reveal + 0.35, ease: 'ease', dur: 0.3, ...PP.smug, face: 'smugP' },
    { t: l6 - 0.2, ease: 'ease', dur: 0.25, ...PP.lean_cam, aL: 22, eL: 22, hL: 'relaxed', face: 'sweet' },
    { t: btn, ease: 'ease', dur: 0.25, ...PP.staple_wind, aL: -8, eL: 14, hL: 'relaxed', face: 'gleeful' },
  ];
  const p = poseTrack(keys, t); p.face = pennyFace(t); p.blink = blinkAt(t + 0.3, p.face); return p;
}
const stapleAt = t => SPOTS.some(s => t >= s.t - 0.03 && t < s.t + 0.09);

// ---------- shots ----------
const PENNY_X = 530, PENNY_DIR = 1, PENNY_FLOOR = 1560, PENNY_S = 7.7, STEVE_X = 1000, STEVE_FLOOR = 1480, STEVE_S = 6.5;
function drawPennyMain(t, tc, X, floor, s, dir, o = {}) {
  const { r5, btn } = TL; const p = pennyPose(tc); const C4 = SPOTS[3].t;
  const stapling = tc < C4 + 0.001 || (tc >= btn - 0.4 && o.btnTarget);
  const slide = tc >= C4 ? -14 * dir * eo(seg(tc, C4, C4 + 0.3)) * (tc < r5 ? 1 : 0) : 0;
  const ikT = stapling ? (o.btnTarget ? o.btnTarget(tc) : pennyTarget(tc)) : null;
  const hat = tc >= r5 && tc < TL.r7 + 0.4;
  const opts = {
    t, ikR: ikT ? { x: ikT[0], y: ikT[1], bend: -1 } : undefined,
    propR: wp => { if (ikT || o.gun || (tc >= C4 && tc < r5)) stapleGun(wp.x, wp.y, dir, stapleAt(tc), 0); },
    propL: wl => { if (o.noProps) return; if (!hat) clipboard(wl.x - dir * 6, wl.y - 10, -0.1 * dir, s / 8.5); else if (!o.noHat) santaHat(wl.x + (o.hatDx ?? 0), wl.y - 36 + (o.hatDy ?? 0), 0.1 * dir, s / 9, o.slips ?? 5); },
  };
  shadow(X + slide, floor, 120 * s / 11);
  return rec('penny', drawPenny(c, { X: X + slide, floor, s, dir }, p, opts), X + slide, floor, s, dir);
}
function drawSteveMain(t, tc, X, floor, s, dir, o = {}) {
  const p = stevePose(tc); const hidden = tc >= 2.6 && tc < TL.r5, carrying = tc < TL.r5 - 0.05;
  shadow(X, floor, 100 * s / 7.6);
  if (carrying && hidden) { c.save(); c.translate(X - dir * 60 * s / 7.6, floor - 190 * s / 7.6); gift(0, 0, 0.18, 1.0 * s / 7.6); c.restore(); }
  return rec('steve', drawSteve(c, { X, floor, s, dir }, p, { t, propR: wp => { if (carrying && !hidden) gift(wp.x + dir * (-4), wp.y - 62 * s / 7.6, -0.12 * dir, 1.35 * s / 7.6); }, ...(o.opts || {}) }), X, floor, s, dir);
}
function nanaPose(t) {
  const { l3 } = TL; const k = seg(t, l3 + 0.2, l3 + 0.5), nod = (t > l3 + 0.5 && t < l3 + 2.4) ? Math.max(0, Math.sin((t - l3 - 0.5) * 9)) : 0;
  return { ...NP.cradle, lean: 8 + 6 * nod, face: 'sweet_smile', blink: blinkAt(t + 0.2, '') };
}
function drawNanaMain(t, tc, X, floor, s, dir) {
  shadow(X, floor, 80 * s / 6);
  return rec('nana', drawNana(c, { X, floor, s, dir }, nanaPose(tc), { t, propR: wp => { c.save(); c.translate(wp.x + dir * 4, wp.y - 26 * s / 6); c.rotate(-0.1); box(-24 * s / 6, -20 * s / 6, 48 * s / 6, 40 * s / 6, '#f4c6d6', 4, 4); c.strokeStyle = '#d8789a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-24 * s / 6, 0); c.lineTo(24 * s / 6, 0); c.moveTo(0, -20 * s / 6); c.lineTo(0, 20 * s / 6); c.stroke(); c.restore(); } }), X, floor, s, dir);
}
window.DBG = null; window.DBGDRAW = false; let HEADR = 38 * 0.56;
function rec(kind, r, X, floor, s, dir) {   // debug hook: head circle + hand points in SCREEN px (after camera)
  if (!window.DBG || !r || !r.head) return r;
  const M = c.getTransform(), P = (x, y) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f];
  const [cx, cy] = P(X + dir * r.head[0] * s, floor + r.head[1] * s), R = HEADR * s * M.a;
  window.DBG.push({ kind, dbg: r._dbg, X: X, floor, s, dir, cx, cy, R, hand: r.hand ? P(r.hand.x, r.hand.y) : null, handL: r.handL ? P(r.handL.x, r.handL.y) : null, sc: M.a });
  if (window.DBGDRAW) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.strokeStyle = '#0f0'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke(); c.restore(); }
  return r;
}
const world = (t, cam, fn, spot = 0) => {
  camT(cam.z * (cam.k ?? 1.0), cam.fx, cam.fy, cam.dx || 0, cam.dy || 0, () => { lobby(t); boardDraw(t); fn(); });
  nearTree(t); lobbyGrade(t, spot);
};

function shotMain(t, tc) {   // two-shot: Penny at the board, Steve holding the $40 (rows 1, 3 and 8; also the loop frame)
  const { l3, l4, r5 } = TL;
  let z = 0.98 + 0.03 * seg(t, 0, 1.4), fx = 745, fy = 1190;
  if (t >= 2.6) { z = 1.0 + 0.03 * seg(t, 2.6, 4.5); }
  if (t >= 11.1) { z = 1.0 + 0.03 * seg(t, 11.1, r5); fy = 1200; fx = 714; }
  let [sx, sy] = (t >= SPOTS[3].t) ? shake(t, SPOTS[3].t, 20, 0.22) : [0, 0];
  if (t < 1.0) { const [a, b] = shake(t, SPOTS[0].t, 14, 0.18); sx += a; sy += b; z += 0.03 * Math.exp(-Math.max(0, t - SPOTS[0].t) * 8) * (t >= SPOTS[0].t ? 1 : 0); }
  world(t, { z, fx, fy, dx: sx, dy: sy }, () => {
    if (t < TL.r5) drawSteveMain(t, tc, STEVE_X, STEVE_FLOOR, STEVE_S, -1);
    drawPennyMain(t, tc, PENNY_X, PENNY_FLOOR, PENNY_S, PENNY_DIR);
  });
}
function pennyArm(t, tgt, B) {   // arm-only for board inserts: tapered blue sleeve from off-screen to the gun hand, gun in the hand
  const Wr = tgt, dx = Wr[0] - B[0], dy = Wr[1] - B[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, wB = 62, wW = 30;
  c.save(); c.lineJoin = 'round';
  c.beginPath(); c.moveTo(B[0] + nx * wB, B[1] + ny * wB); c.lineTo(Wr[0] + nx * wW, Wr[1] + ny * wW); c.lineTo(Wr[0] - nx * wW, Wr[1] - ny * wW); c.lineTo(B[0] - nx * wB, B[1] - ny * wB); c.closePath();
  c.fillStyle = '#3f63b8'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.16)'; c.beginPath(); c.moveTo(B[0] - nx * wB, B[1] - ny * wB); c.lineTo(Wr[0] - nx * wW, Wr[1] - ny * wW); c.lineTo(Wr[0] - nx * wW * 0.3, Wr[1] - ny * wW * 0.3); c.lineTo(B[0] - nx * wB * 0.3, B[1] - ny * wB * 0.3); c.closePath(); c.fill();
  const cu = 0.1, C0 = [Wr[0] - dx * cu, Wr[1] - dy * cu], wC = wW * 1.1;
  c.beginPath(); c.moveTo(Wr[0] + nx * wC, Wr[1] + ny * wC); c.lineTo(Wr[0] - nx * wC, Wr[1] - ny * wC); c.lineTo(C0[0] - nx * wC, C0[1] - ny * wC); c.lineTo(C0[0] + nx * wC, C0[1] + ny * wC); c.closePath(); c.fillStyle = '#f4efe2'; c.fill(); c.stroke();
  c.restore();
  // gun held every frame: handle is in the fist (gun origin = fist centre), fingers wrap the body, thumb on top
  const GS = 1.7, gx = Wr[0] + 30, gy = Wr[1] - 2;
  stapleGun(gx, gy, 1, stapleAt(t), 0, GS); recP('armhand', gx, gy + 6, 10);
  { // fist wrapped round the grip: palm blob over the rear of the body, 4 curled fingers, thumb over the top jaw
    const SK = '#eebd92', fx0 = gx - 4, fy0 = gy + 10; c.save(); c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = INK; c.fillStyle = SK;
    c.beginPath(); c.ellipse(fx0, fy0, 40, 30, 0, 0, 7); c.fill(); c.stroke();
    for (let i = 0; i < 4; i++) { const yy = fy0 - 16 + i * 12; c.beginPath(); c.ellipse(fx0 + 22, yy, 22, 8.5, 0, 0, 7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(fx0 - 8, fy0 - 28, 24, 10, -0.35, 0, 7); c.fill(); c.stroke();
    c.restore();
  }
}
function shotBoard(t, tc) {   // insert on the board: the gun arm comes in from the left, the sheet slaps on at the CHUNK; Nana nods in the background (8.09)
  window.SHOTN = t < TL.l3 + 0.25 ? 'shotBoard' : 'shotBoard2';   // the cut at 6.2 is a new camera set-up
  const k = t < TL.l3 + 0.25 ? 0 : 1, sp = SPOTS[k ? 2 : 1], [sx, sy] = shake(t, sp.t, 18, 0.2);
  const zz = k ? lerp(1.18, 1.26, seg(t, TL.l3 + 0.25, 8.6)) : lerp(1.4, 1.5, seg(t, 4.5, 6.2)), fx = k ? 880 : 850, fy = k ? 1260 : 1270;
  world(t, { z: zz, fx, fy, dx: sx, dy: sy }, () => {
    if (k) drawNanaMain(t, tc, 1135, 1500, 6.2, -1);
    const h = pennyTarget(t); pennyArm(t, h, [h[0] - 520, h[1] + 470]);
  });
}
function shotSteveReact(t, tc) {   // Steve side-eye reaction close-up
  const u = seg(t, 8.5, 9.7);
  world(t, { z: lerp(2.05, 2.25, u), fx: 1005, fy: 1150 }, () => { drawSteveMain(t, tc, STEVE_X, STEVE_FLOOR, STEVE_S, -1); });
}
function shotPennyMed(t, tc) {   // Penny medium at the board: "Rule four. Penny keeps the CHANGE."
  const u = seg(t, 9.7, 11.1), z = lerp(1.62, 1.78, u);
  world(t, { z, fx: 541, fy: 1253 }, () => { drawPennyMain(t, tc, PENNY_X, PENNY_FLOOR, PENNY_S, PENNY_DIR); });
}
function shotSteveClose(t, tc) {   // ~1.4-2.6 s: counterpoint, Steve's crushed face + the $40 tag
  const u = t - 1.4;
  world(t, { z: 1.75 + 0.12 * seg(t, 1.4, 2.6), k: 0.88, fx: 1020, fy: 880 }, () => { drawSteveMain(t, tc, STEVE_X, STEVE_FLOOR, STEVE_S, -1); });
  const k = eo(seg(u, 0.1, 0.3)), pop = 1 + 0.08 * Math.sin(u * 20) * Math.exp(-u * 6);
  if (k > 0) { c.save(); c.translate(320, 1250); c.rotate(-0.14); c.scale(k * pop, k * pop); c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(-150 + 8, -90 + 10, 300, 180); box(-150, -90, 300, 180, '#fff6d8', 6, 6); txt('GIFT', 0, -48, 40, '#6a6a7a', 260, 'center', 'Fredoka', '600'); txt('$40', 0, 28, 110, '#c8312b', 260, 'center', 'Fredoka', '600'); c.restore(); }
}
function shotWide(t, tc) {   // row 5: Steve, Nana, Ted draw slips from the Santa hat (0.25 s each)
  const { r5 } = TL; const u = t - r5;
  world(t, { z: 0.77, fx: 690, fy: 1130 }, () => {
    const dirs = [[725, 1500, 7.0], [560, 1490, 6.2], [440, 1480, 6.0]];
    rec('ted', drawTed(c, { X: 235, floor: 1470, s: 6.2, dir: 1 }, { face: u > 0.5 ? 'sweet' : 'curious', lift: 14, aR: u > 0.5 ? 90 : 35 }, { t }), 235, 1470, 6.2, 1);
    drawNanaMain(t, tc, 457, 1490, 6.2, 1);
    drawSteveMain(t, tc, 722, 1500, 6.8, 1);
    drawPennyMain(t, tc, 1070, 1520, 7.7, -1, { slips: 6 });
    // slips flying out of the hat to each hand at 0.25 s each
    [[0, 722], [0.25, 457], [0.5, 235]].forEach(([d, tx], i) => { const k = seg(u, d, d + 0.25); if (k > 0 && k < 1) { const hx = 1010, hy = 1290; const x = lerp(hx, tx + 40, eo(k)), y = lerp(hy, 1350, eo(k)) - 4 * Math.sin(Math.PI * k); slip(x, y, -0.4 + k * 1.2, 60, 42, '', '#c8312b', 3); } });
  });
}
function insertShot(t, tc, who) {   // close-up: a hand shows the slip, big "PENNY"
  const { ins1, ins2, ins3 } = TL; const t0 = [ins1, ins2, ins3][who], u = t - t0, k = eo(seg(u, 0, 0.1)), pop = 1 + 0.06 * Math.sin(u * 30) * Math.exp(-u * 12);
  const sleeve = ['#f2b632', '#a07ed6', '#c9ebd0'][who];
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#34465c'); g.addColorStop(1, '#1b2432'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  glow(300, 400, 700, 'rgba(255,190,110,0.30)');
  c.save(); c.filter = 'blur(14px)'; for (let i = 0; i < 6; i++) { c.fillStyle = `rgba(${200 + i * 8},${180},${120},0.18)`; c.beginPath(); c.arc(100 + i * 190, 260 + hash(i) * 200, 70 + hash(i + 2) * 40, 0, 7); c.fill(); } c.restore();
  // sleeve + hand holding the slip
  c.save(); c.translate(540, 1100 + (1 - k) * 160);
  c.save(); c.scale(pop, pop); c.translate(0, -520); slip(0, 0, -0.06, 760, 470, 'PENNY', '#c8312b', 8); c.restore();
  const skin = ['#c98f68', '#f6e3d3', '#e4e8e4'][who];
  { // tapered sleeve arm from the lower right to the wrist, cuff, then a real chibi hand gripping the slip's lower edge
    const B = [430, 960], Wr = [70, -215], dx = Wr[0] - B[0], dy = Wr[1] - B[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, wB = 105, wW = 62;
    c.save(); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(B[0] + nx * wB, B[1] + ny * wB); c.lineTo(Wr[0] + nx * wW, Wr[1] + ny * wW); c.lineTo(Wr[0] - nx * wW, Wr[1] - ny * wW); c.lineTo(B[0] - nx * wB, B[1] - ny * wB); c.closePath();
    c.fillStyle = sleeve; c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.16)'; c.beginPath(); c.moveTo(B[0] - nx * wB, B[1] - ny * wB); c.lineTo(Wr[0] - nx * wW, Wr[1] - ny * wW); c.lineTo(Wr[0] - nx * wW * 0.3, Wr[1] - ny * wW * 0.3); c.lineTo(B[0] - nx * wB * 0.3, B[1] - ny * wB * 0.3); c.closePath(); c.fill();
    // cuff
    const cu = 0.08, C0 = [Wr[0] - dx * cu, Wr[1] - dy * cu], wC = wW * 1.08;
    c.beginPath(); c.moveTo(Wr[0] + nx * wC, Wr[1] + ny * wC); c.lineTo(Wr[0] - nx * wC, Wr[1] - ny * wC); c.lineTo(C0[0] - nx * wC, C0[1] - ny * wC); c.lineTo(C0[0] + nx * wC, C0[1] + ny * wC); c.closePath(); c.fillStyle = '#f4efe2'; c.fill(); c.stroke();
    c.restore();
  }
  drawHand(c, 'grip', 62, -275, 8, 1, 46, skin);
  c.restore();
  // 3 tiny "hands up" tells under the slip
  txt(['STEVE', 'NANA', 'TED'][who], 540, 1680, 54, 'rgba(255,255,255,0.55)', 400, 'center', 'Fredoka', '600');
  grade('rgb(214,226,246)', null, 0.5);
}
function shotSquint(t, tc) {   // row 6: Penny squints, hat in hand
  const { l5 } = TL;
  world(t, { z: 1.45 + 0.03 * seg(t, l5, l5 + 1.3), fx: 570, fy: 1230 }, () => {
    drawPennyMain(t, tc, PENNY_X, PENNY_FLOOR, PENNY_S, PENNY_DIR, { slips: 3 });
  });
}
function shotGrab(t, tc) {   // rows 7-8: Steve reaches in from the right, takes the hat out of Penny's raised hand, tips it out; the reveal
  const { r7, reveal } = TL; const u = t - r7; const TK = r7 + 0.36;
  const spot = cl(seg(t, reveal - 0.05, reveal + 0.2)) * (1 - seg(t, reveal + 1.2, reveal + 1.6));
  const SX = lerp(940, 868, eio(seg(t, TK + 0.04, TK + 0.34))), up = [SX - 240, 600];
  const tip = eio(seg(t, r7 + 0.8, reveal)) * 2.6;
  world(t, { z: 1.12, fx: 710, fy: 1120 }, () => {
    // Penny first (her hand tells Steve where the hat is); she holds the hat until the take
    const pr = drawPennyMain(t, tc, PENNY_X, PENNY_FLOOR, PENNY_S, PENNY_DIR, { noHat: t >= TK, noProps: t >= TK, hatDx: 0 });
    const pl = pr && pr.handL ? [pr.handL.x, pr.handL.y] : [PENNY_X + 130, 1010];
    const hat0 = [pl[0] + 62, pl[1]];   // the hat hangs 62 left of Steve's grip
    const k = eio(seg(t, r7 + 0.02, TK)), k2 = eio(seg(t, TK + 0.04, r7 + 0.75));
    const ik = k2 > 0 ? [lerp(hat0[0], up[0] + 62, Math.min(1, k2 * 1.8)), lerp(hat0[1], up[1], k2 * k2)] : [lerp(SX - 120, hat0[0], k), lerp(1100, hat0[1], k)];
    const sr = drawSteveMain(t, tc, SX, 1500, 7.6, -1, { opts: { ikR: { x: ik[0], y: ik[1], bend: -1 }, propR: () => { } } });
    const hh = sr && sr.hand ? [sr.hand.x, sr.hand.y] : ik;
    if (t >= TK) santaHat(hh[0] - 62, hh[1] - 36, t < r7 + 0.75 ? 0.1 : tip, 0.95, t < reveal ? 5 : 0);
    const hh0 = hh[1] - 20; if (t >= reveal) for (let i = 0; i < 46; i++) {
      const a0 = t - reveal - hash(i) * 0.5; if (a0 < 0) continue; const x0 = hh[0] - 62 + (hash(i * 2) - 0.5) * 100, fl = 1490 + hash(i * 9) * 50;
      const Y = a => hh0 + 900 * a * a * 1.3 + 520 * a; let a = a0; if (Y(a) > fl) { a = 0; while (Y(a) < fl) a += 0.01; a = Math.min(a, a0); }
      const x = x0 + (hash(i * 5) - 0.5) * 520 * a + Math.sin(a * 8 + i) * 20; window.SLIPID = i; slip(x, Math.min(Y(a), fl), Math.min(a, 0.9) * 6 * (hash(i + 3) - 0.5) * 3, 76, 54, 'PENNY', '#c8312b', 3);
    }
  }, spot);
  if (t >= reveal && t < reveal + 0.05) { c.save(); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(0, 0, W, H); c.restore(); }
}
function shotQuestion(t, tc) {   // row 9: Penny leans into the lens, push-in
  const { l6, btn } = TL; const u = t - l6;
  world(t, { z: lerp(1.5, 2.3, eio(seg(t, l6, l6 + 2.0))), fx: lerp(520, 610, eio(seg(t, l6, l6 + 2.0))), k: 0.88, fy: lerp(1300, 1060, eio(seg(t, l6, l6 + 2.0))) }, () => {
    drawPennyMain(t, tc, PENNY_X, PENNY_FLOOR, PENNY_S, PENNY_DIR, { noHat: true, noProps: true });
  }, 0);
}
function shotButton(t, tc) {   // row 10: she staples the NEXT YEAR notice
  const { btn, chunk_btn } = TL;
  const tgt = tt => { const P = [BOARD.x + 30, BOARD.y + BOARD.h / 2 + 20], Wk = [P[0] - 85, P[1] + 45]; const u = eio(seg(tt, chunk_btn - 0.4, chunk_btn - 0.04)); const v = eo(seg(tt, chunk_btn - 0.04, chunk_btn + 0.02)); return tt < chunk_btn - 0.04 ? [lerp(P[0] - 10, Wk[0], u), lerp(P[1] + 120, Wk[1], u)] : [lerp(Wk[0], P[0], v), lerp(Wk[1], P[1], v)]; };
  const [sx, sy] = shake(t, chunk_btn, 16, 0.2);
  const zz = lerp(1.2, 1.4, eio(seg(t, btn, chunk_btn)));
  world(t, { z: zz, fx: 640, fy: 1130, dx: sx, dy: sy }, () => {
    drawPennyMain(t, tc, PENNY_X, PENNY_FLOOR, PENNY_S, PENNY_DIR, { btnTarget: tgt, gun: true, noHat: true });
    if (Math.abs(t - chunk_btn) < 0.05) { /* gun press handled */ }
  });
}
function shotsAt(t) {
  const { l5, ins1, ins2, ins3, r5, r7, l6, btn, cut } = TL;
  if (t >= cut) return shotMain(t, t);   // loop frame: back to frame 1's composition (pre-CHUNK)
  return null;
}
const SHOTS = () => [[0, shotMain], [1.4, shotSteveClose], [2.6, shotMain], [4.5, shotBoard], [8.5, shotSteveReact], [9.7, shotPennyMed], [11.1, shotMain], [TL.r5, shotWide], [TL.l5, shotSquint], [TL.ins1, (t, tc) => insertShot(t, tc, 0)], [TL.ins2, (t, tc) => insertShot(t, tc, 1)], [TL.ins3, (t, tc) => insertShot(t, tc, 2)], [TL.ins3 + 0.4, shotSquint], [TL.r7, shotGrab], [TL.l6, shotQuestion], [TL.btn, shotButton], [TL.cut, shotLoop]];
function shotLoop(t, tc) { shotMain(0, 0); }   // hard cut back to frame 1's composition (pre-CHUNK): the video loops

// ---------- captions ----------
const LN = () => [{ id: 'l1', char: 'penny', t: TL.l1, text: 'Secret Santa. Limit: three DOLLARS.' }, { id: 'l2', char: 'penny', t: TL.l2, text: 'Rule two. Receipts REQUIRED.' }, { id: 'l3', char: 'penny', t: TL.l3, text: 'Rule three. Re-gifting is MANDATORY!' }, { id: 'l4', char: 'penny', t: TL.l4, text: 'Rule four. Penny keeps the CHANGE.' }, { id: 'l5', char: 'penny', t: TL.l5, text: 'No peeking. No SWAPPING.' }];
function captions(t) {
  if (!WORDS || t >= TL.cut) return;
  if (t >= TL.l6) {   // the engagement question, full sentence, 2 lines, until the end of the shot
    const age = t - TL.l6, k = age < 0.12 ? 1.12 - 0.12 * (age / 0.12) : 1;
    c.save(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = '600 82px Fredoka'; c.translate(540, 1470); c.scale(k, k);
    const rows = [['WHAT\'S THE LIMIT', null], ['AT ', 'YOUR', ' WORK?']];
    c.lineWidth = 16; c.strokeStyle = 'rgba(30,22,34,0.96)';
    c.strokeText(rows[0][0], 0, -52); c.fillStyle = '#fff'; c.fillText(rows[0][0], 0, -52);
    const a = 'AT ', b = 'YOUR', d = ' WORK?', wa = c.measureText(a).width, wb = c.measureText(b).width, wd = c.measureText(d).width, x0 = -(wa + wb + wd) / 2;
    c.textAlign = 'left'; c.strokeText(a, x0, 52); c.fillStyle = '#fff'; c.fillText(a, x0, 52); c.strokeText(b, x0 + wa, 52); c.fillStyle = '#ffd84a'; c.fillText(b, x0 + wa, 52); c.strokeText(d, x0 + wa + wb, 52); c.fillStyle = '#fff'; c.fillText(d, x0 + wa + wb, 52);
    c.restore(); return;
  }
  const ch = wordChunk(LN(), WORDS, t, 16); if (!ch) return;
  const age = t - ch.start, k = age < 0.1 ? 1.1 - 0.1 * cl(age / 0.1) : 1;
  c.save(); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = '600 60px Fredoka';
  const gap = 16, wd = ch.words.map(o => c.measureText(o.w).width), tw = wd.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
  c.translate(540, 1480); c.scale(k, k); let x = -tw / 2;
  ch.words.forEach((o, i) => { c.lineWidth = 12; c.strokeStyle = 'rgba(30,22,34,0.95)'; c.strokeText(o.w, x, 0); c.fillStyle = o.stress ? '#ffd84a' : '#fff'; c.fillText(o.w, x, 0); x += wd[i] + gap; });
  c.restore();
}
function render(t) {
  window.T_NOW = t; c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  const S = SHOTS(); let k = 0; while (k + 1 < S.length && S[k + 1][0] <= t) k++;
  window.SHOTN = S[k][1].name; c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); S[k][1](t, onTwos(t)); c.restore();
  captions(t);
}
window.render = render;
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  TL = await (await fetch('timeline.json')).json(); DUR = TL.DUR; window.DUR = DUR; init();
  const w = await (await fetch('voice/words.json')).json(), sd = TL.voice_seed;
  WORDS = {}; for (let n = 1; n <= 6; n++) WORDS['l' + n] = w[`${sd}_l${n}.wav`];
  render(0); window.READY = true;
})();
