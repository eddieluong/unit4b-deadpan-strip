// UNIT 4B · Tập 25 "47 years. Same wrapping paper." (lead Nana). 1080x1920, timeline from voice/film_timeline.json (total 20.42 s).
import { onTwos, snapKey, poseTrack, walkCycle, shake, wordChunk, ease } from './lib/motion.js';
import { SV, NN } from './lib/chibi/adapt.js';

const W = 1080, H = 1920, cv = document.getElementById('c'), c = cv.getContext('2d');

// debug: clip stack (screen-space rects) so rig_check can tell when a clip hides a character's legs
{ const st = []; let lastR = null; globalThis.__clipStack = [];
  const sv = c.save.bind(c), rs = c.restore.bind(c), rc = c.rect.bind(c), cl = c.clip.bind(c);
  c.save = () => { st.push(globalThis.__clipStack.slice()); return sv(); };
  c.restore = () => { if (st.length) globalThis.__clipStack = st.pop(); return rs(); };
  c.rect = (x, y, w, h) => { lastR = [x, y, w, h, c.getTransform()]; return rc(x, y, w, h); };
  c.clip = (...a) => { if (lastR) { const [x, y, w, h, m] = lastR, p = m.transformPoint(new DOMPoint(x, y)), q = m.transformPoint(new DOMPoint(x + w, y + h)); globalThis.__clipStack = [...globalThis.__clipStack, [Math.min(p.x, q.x), Math.min(p.y, q.y), Math.max(p.x, q.x), Math.max(p.y, q.y)]]; lastR = null; } return cl(...a); };
}
const { drawSteve } = SV, drawNana = NN.drawNana, INK = '#2a2230', FLOOR = 1420;
const lerp = (a, b, k) => a + (b - a) * k, cl = k => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const eio = ease.inOut, eo = ease.out;
let TL = null, WORDS = null, LINES = [];
// ---- timeline constants (seconds) ----
const K = { cut2: 1.95, cut3: 4.9, cut4: 7.86, notebook: [10.9, 11.75], cut6: 12.19, rip: 14.8, cut7: 14.91, cut7b: 15.04, cut8: 15.83, tag: [16.25, 17.03], cut9: 17.03, cut10: 18.67,
  take: 2.7, put: 5.0, antic: 5.22, burst: 5.45, shove: 7.9, hop: 8.15, sit: 8.35, click: 8.75, bowHit: 8.98, steveGo: 9.2, steveTake: 9.7, snatch: 18.72, f1: 19.0, f2: 19.3, f3: 19.6, tuck: 19.82, burst2: 20.02 };

// ---------- extra Steve faces + poses (rig_v3 schema) ----------
Object.assign(SV.FACES, {
  guilty: { eL: { o: 0.8, s: 1, px: -0.3, py: 1.2, r: 1.9 }, eR: { o: 0.8, s: 1, px: -0.3, py: 1.2, r: 1.9 }, bL: { dy: -1.4, rot: 12 }, bR: { dy: -1.4, rot: 12 }, m: { k: 'frown', w: 4.6 } },
  shock: { eL: { o: 1.1, s: 1.34, px: 0, py: 0, r: 1.5 }, eR: { o: 1.1, s: 1.34, px: 0, py: 0, r: 1.5 }, bL: { dy: -5.2, rot: 8, arch: 2 }, bR: { dy: -5.2, rot: 8, arch: 2 }, m: { k: 'o', w: 4.2, open: 5.4 } },
  flinch: { eL: { o: 0.05, s: 1, closed: 1 }, eR: { o: 0.05, s: 1, closed: 1 }, bL: { dy: 0.8, rot: 14 }, bR: { dy: 0.8, rot: 14 }, m: { k: 'frown', w: 6 } },
  sweat: { eL: { o: 0.95, s: 1.12, px: 0.4, py: 1.4, r: 1.7 }, eR: { o: 0.95, s: 1.12, px: 0.4, py: 1.4, r: 1.7 }, bL: { dy: -2.6, rot: 14, arch: 1 }, bR: { dy: -2.6, rot: 14, arch: 1 }, m: { k: 'frown', w: 5.4 } },
  read: { eL: { o: 0.62, s: 1, px: 0.2, py: 1.6, r: 1.8 }, eR: { o: 0.62, s: 1, px: 0.2, py: 1.6, r: 1.8 }, bL: { dy: 0.4, rot: 0 }, bR: { dy: 0.4, rot: 0 }, m: { k: 'line', w: 4.6 } },
  deadpan: { eL: { o: 0.55, s: 1, px: 0, py: 0.2, r: 1.8 }, eR: { o: 0.55, s: 1, px: 0, py: 0.2, r: 1.8 }, bL: { dy: 0.6, rot: 0 }, bR: { dy: 0.6, rot: 0 }, m: { k: 'line', w: 5 } },
});
const SP = {
  stand: { lean: 2, neck: 0, turn: 0.5, aR: 6, eR: 10, aL: -6, eL: 10, hR: 'relaxed', hL: 'relaxed' },
  give: { lean: 2, neck: 0, turn: 0.5, aR: 52, eR: 36, hR: 'open', aL: 48, eL: 40, hL: 'open' },
  hands_up: { lean: -2, neck: 4, turn: 0.55, aR: 112, eR: 24, hR: 'open', aL: 100, eL: 30, hL: 'open' },
  hold: { lean: 3, neck: 2, turn: 0.5, aR: 12, eR: 40, hR: 'relaxed', aL: 8, eL: 46, hL: 'relaxed' },
  recoil: { lean: -15, neck: 7, turn: 0.45, l1: [-6, 8, 0], l2: [8, 14, 0], aR: 128, eR: 16, hR: 'open', aL: 118, eL: 20, hL: 'open' },
  flinch: { lean: -9, neck: 10, turn: 0.5, aR: 90, eR: 40, hR: 'open', aL: 82, eL: 46, hL: 'open' },
  frozen: { lean: 5, neck: 4, turn: 0.5, aR: 56, eR: 52, hR: 'grip', aL: 48, eL: 58, hL: 'grip' },
  read: { lean: 5, neck: 10, turn: 0.45, aR: 84, eR: 56, hR: 'grip', aL: 78, eL: 62, hL: 'grip' },
  front: { lean: 0, neck: 0, turn: 0.04, aR: 26, eR: 46, hR: 'grip', aL: 22, eL: 52, hL: 'grip' },
};
const blinkAt = (t, face) => (/closed|flinch/.test(face || '') ? 0 : (((t / 1.13 + 0.37) % 1) < 0.075 ? 1 : 0));

// ---------- drawing helpers ----------
function box(x, y, w, h, fill, r = 6, lw = 6) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function poly(pts, fill, lw = 6) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function glow(x, y, r, rgba, mode = 'screen') { c.save(); c.globalCompositeOperation = mode; const g = c.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, rgba); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function camT(zoom, fx, fy, dx, dy, fn) { c.save(); c.translate(540 + dx, 960 + dy); c.scale(zoom, zoom); c.translate(-fx, -fy); fn(); c.restore(); }
function grade(mul, add, vig = 0.5, addAlpha = 1) {
  c.save(); if (mul) { c.globalCompositeOperation = 'multiply'; c.fillStyle = mul; c.fillRect(0, 0, W, H); }
  if (add) { c.globalCompositeOperation = 'screen'; c.globalAlpha = addAlpha; c.fillStyle = add; c.fillRect(0, 0, W, H); }
  c.restore();
  c.save(); const g = c.createRadialGradient(540, 940, 520, 540, 960, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(20,8,12,${vig})`); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
let _c2; const C2 = () => _c2 || (_c2 = Object.assign(document.createElement('canvas'), { width: W, height: H }));

// ---------- wrapping paper pieces ----------
const KINDS = [['#c8453f', '#f0cf6a'], ['#3f7d57', '#efe6cf'], ['#4a6fb0', '#f3efe2'], ['#b8528a', '#f6dfa6'], ['#d99a3d', '#7a4a30']];
function sheet(x, y, w, h, rot, k, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); const [a, b] = KINDS[k % 5];
  c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 4); c.fillStyle = a; c.fill();
  c.save(); c.clip(); c.fillStyle = b; c.globalAlpha = 0.55;
  if (k % 3 === 0) { for (let i = -w; i < w; i += 22) { c.beginPath(); c.moveTo(i, -h / 2); c.lineTo(i + 10, -h / 2); c.lineTo(i + 10 + h, h / 2); c.lineTo(i + h, h / 2); c.fill(); } }
  else if (k % 3 === 1) { for (let i = -w / 2 + 12; i < w / 2; i += 24) for (let j = -h / 2 + 12; j < h / 2; j += 24) { c.beginPath(); c.arc(i + (j % 48 ? 0 : 12), j, 4.5, 0, 7); c.fill(); } }
  else { c.strokeStyle = b; c.lineWidth = 3; for (let i = -w / 2 + 16; i < w / 2; i += 34) for (let j = -h / 2 + 14; j < h / 2; j += 34) { c.beginPath(); c.moveTo(i - 7, j); c.lineTo(i + 7, j); c.moveTo(i, j - 7); c.lineTo(i, j + 7); c.stroke(); } }
  c.globalAlpha = 0.22; c.fillStyle = '#000'; c.fillRect(-w / 2, -h / 2 + h * 0.33, w, 3); c.fillRect(-w / 2, -h / 2 + h * 0.66, w, 3); c.fillRect(-w / 2 + w * 0.5, -h / 2, 3, h);
  c.restore(); c.strokeStyle = INK; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 4); c.stroke(); c.restore();
}
// the red faded present: sz = width; o: {tear 0..1, tag, tapeY, rot}
function regProp(name, hand, side, x, y, w, h) { const m = c.getTransform(), p = m.transformPoint(new DOMPoint(x, y)), q = m.transformPoint(new DOMPoint(hand.x, hand.y)); window.__dbg.props.push({ name, side, x: p.x, y: p.y, hw: w / 2 * m.a, hh: h / 2 * m.a, hx: q.x, hy: q.y }); }
function present(x, y, sz, rot = 0, o = {}) {
  { const m = c.getTransform(), p = m.transformPoint(new DOMPoint(x, y)); window.__dbg.objs.push({ n: 'present', x: p.x, y: p.y, sz: sz * m.a }); }
  c.save(); c.translate(x, y); c.rotate(rot); const w = sz, h = sz * 0.78, s = sz / 200;
  c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 6 * s); c.fillStyle = '#b9534b'; c.fill();
  c.save(); c.clip();
  c.fillStyle = '#cf8274'; c.globalAlpha = 0.65; c.fillRect(-w * 0.5, -h * 0.5, w * 0.36, h * 0.46); c.fillRect(w * 0.14, h * 0.02, w * 0.4, h * 0.5);      // faded patches
  c.globalAlpha = 1; c.fillStyle = '#e4c85a'; c.globalAlpha = 0.75; c.fillRect(-w * 0.16, -h * 0.5, 26 * s, h);                               // old tape strip (the one that gets peeled)
  c.fillRect(-w * 0.5, h * 0.18, w, 20 * s);
  c.globalAlpha = 0.5; c.strokeStyle = '#f2d98a'; c.lineWidth = 3 * s; for (let i = -w; i < w; i += 30 * s) { c.beginPath(); c.moveTo(i, -h / 2); c.lineTo(i + h, h / 2); c.stroke(); }
  c.globalAlpha = 1;
  if (o.tear) { c.fillStyle = '#f5eedf'; c.strokeStyle = '#6a3a30'; c.lineWidth = 3 * s; const L = o.tear * w * 0.5; c.beginPath(); c.moveTo(w * 0.5, -h * 0.1); for (let i = 0; i <= 8; i++) c.lineTo(w * 0.5 - L * i / 8, -h * 0.1 + (i % 2 ? 6 : -6) * s * Math.min(1, i / 2)); c.lineTo(w * 0.5 - L * 0.9, -h * 0.1 + 18 * s * o.tear); c.lineTo(w * 0.5, h * 0.06); c.closePath(); c.fill(); c.stroke(); }
  c.restore(); c.strokeStyle = INK; c.lineWidth = 6 * s; c.lineJoin = 'round'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 6 * s); c.stroke();
  if (o.tag !== false) { poly([[w * 0.5 - 40 * s, -h * 0.5 - 4 * s], [w * 0.5 + 10 * s, -h * 0.5 - 34 * s], [w * 0.5 + 26 * s, -h * 0.5 + 6 * s], [w * 0.5 - 22 * s, -h * 0.5 + 20 * s]], '#efe3c4', 4 * s); c.fillStyle = '#5a4a3a'; c.fillRect(w * 0.5 - 10 * s, -h * 0.5 - 18 * s, 22 * s, 3 * s); }
  c.restore();
}
function bow(x, y, sz, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); const s = sz / 60;
  for (const sx of [-1, 1]) { c.save(); c.scale(sx, 1); poly([[0, 0], [46 * s, -28 * s], [52 * s, 10 * s], [8 * s, 8 * s]], '#d8403a', 5 * s); poly([[0, 8 * s], [18 * s, 40 * s], [32 * s, 34 * s], [6 * s, 4 * s]], '#c0302c', 4 * s); c.restore(); }
  c.beginPath(); c.arc(0, 2 * s, 11 * s, 0, 7); c.fillStyle = '#f1c445'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5 * s; c.stroke(); c.restore();
}
function tagCard(x, y, w, rot, lines) {   // a small manilla tag with handwriting
  c.save(); c.translate(x, y); c.rotate(rot); const h = w * 0.62, s = w / 300;
  poly([[-w / 2 + 26 * s, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2 + 26 * s, h / 2], [-w / 2, 0]], '#eadcb6', 6 * s);
  c.fillStyle = '#fbf2d4'; c.beginPath(); c.arc(-w / 2 + 30 * s, 0, 9 * s, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3 * s; c.stroke();
  c.fillStyle = '#3a2f4a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `400 ${34 * s}px "Patrick Hand"`;
  lines.forEach((ln, i) => c.fillText(ln, 12 * s, (-h * 0.2 + i * h * 0.34)));
  c.restore();
}

// ---------- Nana's flat (3 depth layers) ----------
const DR = { x: 700, y: 1040, w: 390, hf: 124, fy: 1070 };   // dresser top + top drawer face
const HANDLE = { x: DR.x + DR.w / 2 + 10, y: DR.fy + 56 };
function doily(x, y, rx, ry) { c.save(); c.fillStyle = '#f7f0e0'; c.strokeStyle = 'rgba(42,34,48,0.5)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, r = 1 + (i % 2 ? 0 : 0.07); c.lineTo(x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r); } c.closePath(); c.fill(); c.stroke(); c.fillStyle = 'rgba(190,170,140,0.45)'; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; c.beginPath(); c.ellipse(x + Math.cos(a) * rx * 0.55, y + Math.sin(a) * ry * 0.55, rx * 0.09, ry * 0.12, 0, 0, 7); c.fill(); } c.restore(); }
function flatFar(t) {
  let g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#e6c79b'); g.addColorStop(1, '#d4a574'); c.fillStyle = g; c.fillRect(-200, -200, W + 400, FLOOR + 200);
  for (let x = -100; x < W + 100; x += 76) { c.fillStyle = 'rgba(150,70,60,0.07)'; c.fillRect(x, 0, 26, 1180); }
  for (let y = 40; y < 1160; y += 90) for (let x = -20; x < W + 80; x += 76) { c.fillStyle = 'rgba(150,70,60,0.10)'; c.beginPath(); c.arc(x + 38 + ((y / 90) % 2 ? 38 : 0), y, 5, 0, 7); c.fill(); }
  // window with snow
  const wx = 70, wy = 330, ww = 330, wh = 520;
  c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
  g = c.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#1b2750'); g.addColorStop(1, '#4a5d8f'); c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
  c.fillStyle = '#f2f4fa'; for (let i = 0; i < 46; i++) { const sx = wx + ((hash(i) * ww + Math.sin(t * 0.9 + i) * 12 + t * 8 * hash(i + 4)) % ww + ww) % ww, sy = wy + ((hash(i + 50) * wh + t * (36 + 40 * hash(i + 9))) % wh), r = 2 + 3 * hash(i + 21); c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill(); }
  c.fillStyle = '#d9e0f0'; c.fillRect(wx, wy + wh - 40, ww, 40); c.restore();
  c.strokeStyle = INK; c.lineWidth = 9; c.strokeRect(wx, wy, ww, wh); c.lineWidth = 6; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh * 0.52); c.lineTo(wx + ww, wy + wh * 0.52); c.stroke();
  box(wx - 22, wy + wh, ww + 44, 24, '#e9d9b8', 6, 6);
  poly([[wx - 40, wy - 20], [wx + 60, wy - 20], [wx + 40, wy + wh + 30], [wx - 40, wy + wh + 30]], '#9a3b3f', 7); poly([[wx + ww - 60, wy - 20], [wx + ww + 40, wy - 20], [wx + ww + 40, wy + wh + 30], [wx + ww - 40, wy + wh + 30]], '#9a3b3f', 7);   // curtains
  box(wx - 50, wy - 38, ww + 100, 22, '#6b4a34', 6, 6);
  // photo frames on the wall + clock
  box(470, 330, 120, 150, '#6b4a34', 6, 6); box(482, 342, 96, 126, '#d5c4a4', 4, 3); c.fillStyle = 'rgba(80,60,60,0.55)'; c.beginPath(); c.arc(530, 392, 18, 0, 7); c.fill(); c.fillRect(502, 414, 56, 40);
  box(640, 400, 90, 110, '#6b4a34', 6, 6); box(650, 410, 70, 90, '#cfd8c6', 4, 3);
  // wainscot + floor
  c.fillStyle = '#8c5b3e'; c.fillRect(-100, 1180, W + 200, FLOOR - 1180); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-100, 1180); c.lineTo(W + 100, 1180); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = -60; x < W + 60; x += 150) c.fillRect(x, 1200, 118, 200);
  g = c.createLinearGradient(0, FLOOR, 0, H); g.addColorStop(0, '#7a4f33'); g.addColorStop(1, '#3c2517'); c.fillStyle = g; c.fillRect(-200, FLOOR, W + 400, H - FLOOR + 200);
  c.strokeStyle = 'rgba(30,18,10,0.45)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = FLOOR + 30 + i * i * 7 + i * 24; c.beginPath(); c.moveTo(-100, y); c.lineTo(W + 100, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(-100, FLOOR); c.lineTo(W + 100, FLOOR); c.stroke();
  // rug
  c.save(); c.fillStyle = '#a24a4a'; c.beginPath(); c.ellipse(430, 1560, 520, 120, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#e6c9a0'; c.lineWidth = 7; c.beginPath(); c.ellipse(430, 1560, 450, 88, 0, 0, 7); c.stroke(); c.restore();
}
function armchair() {
  box(-110, 1010, 300, 410, '#7a4a58', 22, 7); box(-110, 1180, 360, 210, '#8c5868', 22, 7); box(-70, 1400, 40, 24, '#4c2a2d', 4, 5); box(190, 1400, 40, 24, '#4c2a2d', 4, 5);
  box(180, 1130, 90, 90, '#946070', 20, 6); doily(-20, 1110, 54, 20); doily(210, 1130, 36, 14);
}
function dresserBase(t, st) {
  box(DR.x, DR.y, DR.w, FLOOR - DR.y, '#8f5a3a', 8, 7); box(DR.x - 14, DR.y - 14, DR.w + 28, 30, '#a56b46', 8, 7);
  doily(780, DR.y - 14, 70, 11); doily(1020, DR.y - 14, 56, 10);
  // lower drawers
  for (const [yy, hh] of [[1210, 96], [1318, 96]]) { box(DR.x + 14, yy, DR.w - 28, hh, '#9f6a44', 6, 6); box(HANDLE.x - 34, yy + hh / 2 - 7, 68, 14, '#d9b45a', 7, 5); }
  // lamp on the dresser (warm light source)
  box(1034, DR.y - 150, 16, 140, '#d9b45a', 5, 5); poly([[985, DR.y - 150], [1100, DR.y - 150], [1076, DR.y - 250], [1009, DR.y - 250]], '#f3d896', 7); box(1010, DR.y - 22, 64, 12, '#6b4a34', 4, 5);
}
function drawerFace(st) {   // top drawer: st.open 0..1 (face slides toward the camera), st.bulge papers poking out
  const o = st.open, fy = DR.fy + 26 * o, sc = 1 + 0.06 * o;
  c.save(); c.translate(DR.x + DR.w / 2, fy + DR.hf / 2); c.scale(sc, sc); c.translate(-(DR.x + DR.w / 2), -(fy + DR.hf / 2));
  if (o > 0.02) { c.fillStyle = '#2d1c16'; c.fillRect(DR.x + 12, DR.fy - 6, DR.w - 24, 40 + 26 * o); }
  if (st.bulge > 0) { for (let i = 0; i < 6; i++) sheet(DR.x + 58 + i * 56, DR.fy - 10 - st.bulge * (14 + 10 * hash(i)), 78, 54, (hash(i + 3) - 0.5) * 0.5, i + 1); }
  box(DR.x + 14, fy, DR.w - 28, DR.hf, '#9f6a44', 6, 6); box(HANDLE.x - 36, fy + 49, 72, 15, '#d9b45a', 7, 5); c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(DR.x + 22, fy + 8, DR.w - 44, 8);
  c.restore();
}
// paper burst: flies out of the drawer mouth and lands in a pile near (px0..px1)
function burstSheets(t, t0, o = {}) {
  const n = o.n || 16, px0 = o.px0 ?? 340, px1 = o.px1 ?? 680, out = [];
  for (let i = 0; i < n; i++) {
    const h1 = hash(i * 3 + (o.seed || 0)), h2 = hash(i * 7 + 2 + (o.seed || 0)), h3 = hash(i * 11 + 5 + (o.seed || 0));
    const ts = t0 + h1 * 0.14, d = 0.62 + 0.4 * h2, u = (t - ts) / d; if (u < 0) continue;
    const sx = DR.x + 60 + h3 * (DR.w - 120), sy = DR.fy + 20, ex = lerp(px0, px1, h2), ey = 1360 + 80 * h3 - (i % 4) * 8;
    const k = Math.min(1, u), A = (o.up || 340) + 200 * h1;
    let x = lerp(sx, ex, eo(k)), y = lerp(sy, ey, k * k) - A * 4 * k * (1 - k);
    let rot = (h1 - 0.5) * 6 * (1 - k) + (h3 - 0.5) * 0.8;
    if (u > 1) { const b = u - 1; y -= Math.abs(Math.sin(b * 14)) * 22 * Math.exp(-b * 9); }
    out.push({ x, y, rot, k: i, fly: u < 1, w: 120 + 40 * h2, h: 80 + 24 * h1 });
  }
  return out;
}
function drawBurst(list) { list.forEach(s => window.__dbg.sheets.push({ id: s.k, x: s.x, y: s.y, fly: !!s.fly })); for (const s of list) sheet(s.x, s.y, s.w, s.h, s.rot, s.k); }

// ---------- character drivers ----------
const STEVE_S = 7.2, NANA_S = 7.6;
window.__dbg = { heads: [], arms: [], rigs: [], props: [], sheets: [], objs: [], occ: [], fg: [] };
function recHead(who, cam, pose, r, HR) { const m = c.getTransform(), p = m.transformPoint(new DOMPoint(cam.X + r.head[0] * cam.s * cam.dir, (r.floor ?? cam.floor) + r.head[1] * cam.s)); window.__dbg.heads.push({ who, x: p.x, y: p.y, r: HR * cam.s * ((pose && pose.hs) || 1) * m.a }); }
function steveDraw(cam, pose, t, o = {}) { const r = drawSteve(c, cam, pose, { t, ...o }); recHead('steve', cam, pose, r, 16); r.hw = { x: cam.X + r.rh[0] * cam.s * cam.dir, y: cam.floor + r.rh[1] * cam.s }; r.hd = { x: cam.X + r.head[0] * cam.s * cam.dir, y: cam.floor + r.head[1] * cam.s }; return r; }
function nanaDraw(cam, pose, t, o = {}) { const r = drawNana(c, cam, pose, { t, ...o }); recHead('nana', cam, pose, r, 17.4); r.hd = { x: cam.X + r.head[0] * cam.s * cam.dir, y: cam.floor + r.head[1] * cam.s }; return r; }
function nanaHeadAt(pose, s, dir, hx, hy) { const r = drawNana(DUMMY, { X: 0, floor: 0, s, dir }, pose, {}); return { X: hx - r.head[0] * s * dir, floor: hy - r.head[1] * s, s, dir }; }
const DUMMY = document.createElement('canvas').getContext('2d');

// ---------- the wide flat shot (1.95 – 12.19) ----------
function wideState(t, tc) {
  const S = { pose: null, x: 330, face: 'guilty', present: 'steve' }, N = { x: 640, pose: null, face: 'sweet_smile', dir: -1, hip: null, ikR: null, present: null };
  // ---- Steve ----
  const stKeys = [
    { t: 0, ...SP.give, face: 'guilty' },
    { t: 2.9, ease: 'ease', dur: 0.35, ...SP.give, aR: 14, eR: 30, aL: 10, eL: 34, face: 'guilty' },
    { t: 3.0, ease: 'snap', antic: 0.04, snap: 0.07, over: 0.1, settle: 0.16, ...SP.give, lean: -3, neck: 6, aR: 34, eR: 84, aL: 30, eL: 88, hR: 'open', hL: 'open', face: 'guilty' },
    { t: 3.6, ease: 'ease', dur: 0.6, ...SP.hands_up, aR: 40, eR: 36, aL: 34, eL: 40, face: 'guilty' },
    { t: 5.45, ease: 'snap', antic: 0.05, snap: 0.06, over: 0.1, settle: 0.2, ...SP.recoil, face: 'shock' },
    { t: 6.35, ease: 'ease', dur: 0.4, ...SP.stand, face: 'guilty' },
    { t: 8.98, ease: 'snap', antic: 0, snap: 0.04, over: 0.08, settle: 0.14, ...SP.flinch, face: 'flinch' },
    { t: 9.2, ease: 'ease', dur: 0.2, ...SP.stand, face: 'blank' },
    { t: 9.7, ease: 'snap', antic: 0.08, snap: 0.07, over: 0.08, settle: 0.14, ...SP.hold, face: 'guilty' },
    { t: 11.6, ease: 'ease', dur: 0.5, ...SP.hold, lean: 6, face: 'sweat' },
  ];
  S.pose = poseTrack(stKeys, tc);
  S.x = t < K.steveGo ? 390 - 28 * snapKey(t, K.burst, { antic: 0.05, snap: 0.08, over: 0.1, settle: 0.3, oAmt: 1.2, uAmt: 0.95 }) : lerp(362, 500, eio(seg(t, K.steveGo, K.steveGo + 0.5)));
  if (t >= K.steveGo && t < K.steveGo + 0.5) { const w = walkCycle(tc - K.steveGo, { period: 0.4, stride: 0.7, dir: 1, style: 'normal' }); S.pose = { ...S.pose, l1: w.l1, l2: w.l2 }; }
  { const ph = ((t - 2.0) % 1.5) / 1.5; S.pose.gaze = t < 2.0 || t > 5.4 ? [0, 0] : [ph < 0.3 ? 1.2 : ph < 0.55 ? 0 : ph < 0.85 ? 1.1 : -0.3, ph < 0.55 ? 0.3 : -0.2]; }
  S.pose.blink = blinkAt(tc, S.pose.face);
  S.present = t < K.take ? 'steve' : t < K.put ? 'nana' : t < K.steveTake ? 'dresser' : 'steve';
  // ---- Nana ----
  const T0 = K.cut2;
  if (t < 2.8) {   // glide in from the right, then take the present with a snap
    const k = eio(seg(t, 2.0, 2.65)), x = lerp(1130, 820, k), w = walkCycle(t - 2.0, { period: 0.5, stride: 0.5, dir: 1, style: 'glide' });
    N.x = x;
    const ready = t >= 2.55 ? snapKey(t, K.take - 0.06, { antic: 0.04, snap: 0.05, over: 0.08, settle: 0.12 }) : 0;
    N.pose = { ...NN.POSES.stand, l1: k < 1 ? w.l1 : [0, 0, 0], l2: k < 1 ? w.l2 : [0, 0, 0], aR: 8 + 40 * ready, eR: 14 + 60 * ready, hR: ready > 0.5 ? 'open' : 'relaxed', aL: 8 + 28 * ready, eL: 14 + 70 * ready, face: t < 2.55 ? 'glare' : 'sweet_smile' };
    N.present = t >= K.take ? 'cradle' : null;
  } else if (t < 4.8) {   // stroke the paper
    const sx = Math.sin(tc * 5.2) * 7, sy = Math.cos(tc * 5.2) * 3;
    N.x = 820; N.pose = { ...NN.POSES.stroke, aR: 46 + sx * 1.6, eR: 68 + sy * 1.6, neck: -6 + 7 * Math.sin(tc * 3.1), roll: 6 * Math.sin(tc * 2.1 + 1), lean: 13 + 2.5 * Math.sin(tc * 2.6), face: 'sweet_smile', talk: 0 }; N.present = 'cradle';
  } else if (t < K.put + 0.2) {   // slip to the dresser and set the present down
    const k = eio(seg(t, 4.8, 5.0)), w = walkCycle(t - 4.8, { period: 0.5, stride: 0.5, dir: 1, style: 'glide' });
    N.x = lerp(820, 840, k); N.pose = { ...NN.POSES.cradle, l1: k < 1 ? w.l1 : [0, 0, 0], l2: k < 1 ? w.l2 : [0, 0, 0], face: 'sweet_smile' }; N.present = t < K.put ? 'cradle' : null;
  } else if (t < K.burst) {   // anticipation: lean back, grip the handle
    const k = seg(t, K.put + 0.2, K.antic), kk = eio(seg(t, K.antic, K.burst));
    N.x = 840; N.pose = { ...NN.POSES.yank, lean: lerp(8, -4, k) + 0 * kk, neck: -4, face: 'strain', l1: [8, 6, 0], l2: [-9, 12, -10] }; N.ikR = { x: HANDLE.x, y: HANDLE.y + 4, bend: -1 };
  } else if (t < 5.9) {   // yank -> pose snaps to arms open
    const s1 = snapKey(t, K.burst, { antic: 0, snap: 0.05, over: 0.1, settle: 0.3, oAmt: 1.3, uAmt: 0.95 });
    N.x = 840; N.pose = { ...NN.POSES.yank, lean: lerp(-4, 22, Math.min(1, s1)), face: t < 5.7 ? 'strain' : 'proud', l1: [10, 8, 0], l2: [-10, 14, -12] }; N.ikR = t < 5.6 ? { x: HANDLE.x + 14, y: HANDLE.y + 8, bend: -1 } : null;
    if (t >= 5.6) N.pose = { ...NN.POSES.present, face: 'proud' };
  } else if (t < K.shove) {   // "I KEEP." arms open, proud
    const bob = Math.sin((t - 5.9) * 4.5) * 1.6;
    N.x = 840; N.pose = { ...NN.POSES.present, aR: NN.POSES.present.aR + bob, aL: NN.POSES.present.aL - bob, face: t > 6.0 && t < 6.8 ? 'proud' : 'sweet_smile', lean: 3 };
  } else if (t < K.hop) {   // shove the drawer in
    const k = snapKey(t, K.shove, { antic: 0.08, snap: 0.06, over: 0.06, settle: 0.1 });
    N.x = 840; N.pose = { ...NN.POSES.yank, lean: lerp(10, 22, Math.max(0, k)), face: 'strain', l1: [10, 8, 0], l2: [-10, 14, -12], aL: 40, eL: 20, hL: 'open' }; N.ikR = { x: HANDLE.x - 30, y: HANDLE.y + 10 + 6 * Math.sin(tc * 30), bend: -1 };
  } else {   // hop up, bounce, perch
    const jk = seg(t, K.hop, K.sit), seatY = DR.y - 12, standHip = FLOOR + NN.measure(NN.POSES.perch) * NANA_S;
    N.x = lerp(840, 900, eio(jk));
    let bounce = 0; if (t >= K.sit) { const u = t - K.sit; bounce = u < 0.4 ? 22 * Math.abs(Math.sin(u / 0.4 * Math.PI * 2)) * (1 - u / 0.4 * 0.4) : 0; }
    N.hip = t < K.sit ? lerp(FLOOR - 360, seatY, eo(jk)) - 130 * Math.sin(jk * Math.PI) : seatY - bounce * 0.0 + (t < K.click ? Math.abs(Math.sin((t - K.sit) / 0.4 * Math.PI * 2)) * -10 : 0);
    if (t < K.sit) N.hip = lerp(standHipOf(), seatY, eo(jk)) - 150 * Math.sin(jk * Math.PI);
    const sw = Math.sin(tc * 7.5) * 14;
    N.pose = { ...NN.POSES.perch, l1: [86, 86 - 6 + sw, 0], l2: [84, 80 - sw, 0], face: t < K.click ? 'strain' : t < 11.5 ? 'smug_sweet' : 'smug_sweet', lean: 7 };
    if (t >= K.click) N.pose.lean = 7 + 3 * Math.sin(tc * 2.5);
    if (t < K.sit) { N.pose.l1 = [lerp(10, 86, jk), lerp(8, 86, jk), 0]; N.pose.l2 = [lerp(-10, 84, jk), lerp(14, 80, jk), 0]; }
    if (t >= K.sit && t < K.click) { N.pose.face = 'strain'; N.pose.aR = 12; N.pose.eR = 22; N.pose.aL = 10; N.pose.eL = 20; N.pose.hR = 'grip'; N.pose.hL = 'grip'; }
    if (t >= K.click) { N.pose.aR = -4 + 2 * Math.sin(tc * 3); N.pose.eR = 34; N.pose.hR = 'relaxed'; N.pose.aL = -6; N.pose.eL = 36; }
    if (t > 11.78 && t < 12.1) N.pose.neck = -3 + 9 * Math.sin((t - 11.78) / 0.32 * Math.PI);   // nod on ROLL
  }
  N.pose.blink = blinkAt(tc + 0.4, N.pose.face);
  return { S, N };
}
function standHipOf() { return FLOOR + NN.measure(NN.POSES.stand) * NANA_S; }
function wideCamera(t) {
  let z, fx, fy, dx = 0, dy = 0;
  if (t < K.cut3) { z = lerp(1.0, 1.07, seg(t, K.cut2, K.cut3)); fx = 600; fy = 1000; }
  else if (t < K.cut4) { z = lerp(0.98, 1.0, seg(t, K.cut3, K.cut4)) + 0.06 * Math.exp(-(t - K.burst) * 6) * (t > K.burst ? 1 : 0); fx = 560; fy = 1000; [dx, dy] = shake(t, K.burst, 14, 0.2); }
  else { z = lerp(1.0, 1.15, eio(seg(t, K.cut4, K.cut6))); fx = lerp(620, 690, seg(t, K.cut4, K.cut6)); fy = 1010; }
  return { z, fx, fy, dx, dy };
}
function shotWide(t, tc) {
  const { S, N } = wideState(t, tc), cm = wideCamera(t);
  const bl = burstSheets(t, K.burst, { n: 16 });
  const landed = bl.filter(s => !s.fly), flying = bl.filter(s => s.fly);
  let open = t < K.burst ? 0 : t < K.click ? Math.min(1, 1.6 * (1 - Math.exp(-(t - K.burst) * 14))) : 1 - snapKey(t, K.click, { antic: 0, snap: 0.04, over: 0.05, settle: 0.1, oAmt: 1.1, uAmt: 1 });
  if (t >= K.click) open = Math.max(0, open);
  const bulge = t < K.burst ? 0.35 : t < K.shove ? 1 : t < K.click ? 0.8 : 0;
  camT(cm.z, cm.fx, cm.fy, cm.dx, cm.dy, () => {
    flatFar(t); armchair(); dresserBase(t); drawerFace({ open, bulge });
    // present on the dresser top (after 5.0 until Steve takes it)
    if (S.present === 'dresser') { const u = seg(t, K.put, K.put + 0.35), P0 = { x: 639, y: 1281 }, P1 = { x: 760, y: DR.y - 14 - 62 }; present(lerp(P0.x, P1.x, u), lerp(P0.y, P1.y, u) - 150 * 4 * u * (1 - u), 190, lerp(-0.12, -0.06, u) + 0.5 * Math.sin(u * Math.PI), {}); }
    // Steve (shadow first)
    c.save(); c.fillStyle = 'rgba(0,0,0,0.26)'; c.beginPath(); c.ellipse(S.x, FLOOR + 8, 90, 16, 0, 0, 7); c.fill(); c.restore();
    const sr = steveDraw({ X: S.x, floor: FLOOR, s: STEVE_S, dir: 1 }, S.pose, t, { propR: wp => { if (S.present === 'steve') { const u = t >= K.steveTake ? seg(t, K.steveTake, K.steveTake + 0.3) : 1, tx = wp.x + 40, ty = wp.y - 6; if (u >= 1) { regProp('present', wp, 'R', tx, ty, 200, 156); present(tx, ty, 200, 0.1, { tear: 0.0 }); } else { const P1 = { x: 760, y: DR.y - 14 - 62 }; present(lerp(P1.x, tx, eo(u)), lerp(P1.y, ty, eo(u)) - 130 * 4 * u * (1 - u), lerp(190, 200, u), lerp(-0.06, 0.1, u) - 0.4 * Math.sin(u * Math.PI), {}); } } } });
    drawBurst(flying);
    // Nana
    c.save(); c.fillStyle = 'rgba(0,0,0,0.26)'; c.beginPath(); c.ellipse(N.x, FLOOR + 8, 80, 14, 0, 0, 7); c.fill(); c.restore();
    const ncam = { X: N.x, floor: FLOOR, s: NANA_S, dir: N.dir }; if (N.hip !== null) ncam.hipY = N.hip;
    const nr = nanaDraw(ncam, N.pose, t, { ikR: N.ikR || undefined, propR: wp => { if (N.present === 'cradle') { regProp('present', wp, 'R', wp.x - 28, wp.y - 8, 190, 148); present(wp.x - 28, wp.y - 8, 190, -0.12, { tear: 0 }); } } });
    // bow: pops out on the click, flies to Steve's forehead, stays
    if (t >= K.click) {
      const u = (t - K.click) / (K.bowHit - K.click), fh = { x: sr.hd.x + 30, y: sr.hd.y - 92 };
      if (u < 1) { const sx = 860, sy = DR.fy - 6; bow(lerp(sx, fh.x, u) , lerp(sy, fh.y, u) - 260 * 4 * u * (1 - u), 66, u * 9); }
      else { const sq = snapKey(t, K.bowHit, { antic: 0, snap: 0.04, over: 0.1, settle: 0.2, oAmt: 1.35, uAmt: 0.95 }); bow(fh.x, fh.y, 66 * (0.8 + 0.2 * sq), -0.3); }
    }
    // paper in flight/landed: after the characters so the avalanche buries Steve's shoes
    drawBurst(landed);
    // near layer: dark blurred foreground (armchair edge) for depth
    c.save(); c.filter = 'blur(8px)'; c.fillStyle = 'rgba(30,14,16,0.92)'; c.beginPath(); c.moveTo(-60, 1500); c.lineTo(150, 1560); c.lineTo(190, 2000); c.lineTo(-60, 2000); c.closePath(); c.fill(); c.fillRect(1040, 1650, 120, 400); c.restore();
    // lamp glow
    glow(1050, 800, 640, 'rgba(255,190,100,0.26)');
  });
  if (t >= K.burst && t < K.burst + 0.07) { c.save(); c.fillStyle = 'rgba(190,225,255,0.22)'; c.fillRect(0, 0, W, H); c.restore(); }
  grade('rgb(255,228,196)', 'rgba(255,150,60,0.05)', 0.5);
  // impact lines at the burst
  const a = t - K.burst; if (a >= 0 && a < 0.3) { c.save(); c.translate(830, 1180); c.globalAlpha = 1 - a / 0.3; c.strokeStyle = '#fff2a0'; c.lineWidth = 9; c.lineCap = 'round'; for (let i = 0; i < 9; i++) { const an = Math.PI + 0.2 + i * 0.28, r0 = 110 + 190 * (a / 0.3); c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0 * 0.8 - 20); c.lineTo(Math.cos(an) * (r0 + 50), Math.sin(an) * (r0 + 50) * 0.8 - 20); c.stroke(); } c.restore(); }
}

// ---------- S1: frame 1 (0 – 1.95): huge magnified eyes + hands ripping the present ----------
const HK = { s: 17, y: 1190, py: 1700 };
function shotHook(t, tc) {
  const snap = snapKey(t, 0.5, { antic: 0.04, snap: 0.05, over: 0.1, settle: 0.2, oAmt: 1.3, uAmt: 0.96 });
  const wideK = t >= 0.5 ? 1 : 0, ripK = t < 0.5 ? 0.3 + 0.4 * seg(t, 0, 0.5) : 0.7;
  const z = 1 + 0.03 * seg(t, 0, 1.95) + 0.04 * seg(t, 0.5, 1.0) + 0.03 * (t >= 0.5 ? snap - 1 + 1 : 0) * Math.exp(-(t - 0.5) * 6);
  const pose = { ...NN.POSES.lean_in, lean: 4, neck: 0, turn: 0.05, face: t < 0.5 ? 'glare' : 'wide', hs: 1 + 0.12 * Math.max(0, snap - 1) * 1.6 + (t >= 0.5 ? 0.05 : 0), blink: 0, gaze: [t < 0.5 ? 0 : -0.9 * Math.sin((t - 0.5) * 9), t < 0.5 ? 1.1 : 0.4 + 0.5 * Math.cos((t - 0.5) * 7)], roll: t < 0.5 ? 0 : -7 * Math.sin(seg(t, 0.5, 1.0) * Math.PI) };
  pose.talk = (t > 0.25 && t < 1.8) ? 1 : 0;
  const cam = nanaHeadAt(pose, HK.s, 1, 540, HK.y);
  camT(z, 540, 960, 0, 0, () => {
    // soft warm blur behind (flat colours of her flat)
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d9b384'); g.addColorStop(1, '#6a3f2c'); c.fillStyle = g; c.fillRect(-100, -100, W + 200, H + 200);
    c.save(); c.filter = 'blur(14px)'; box(40, 200, 300, 520, '#26335e', 8, 0); box(780, 300, 300, 420, '#9a3b3f', 8, 0); c.restore();
    nanaDraw(cam, pose, t, {});
    glow(560, 400, 600, 'rgba(255,196,110,0.22)');
    // Steve's hands ripping: two big hands around the tear, present filling the lower half
    const tear = ripK, sh = t < 0.5 ? 6 * Math.sin(t * 60) : 10 * Math.sin(t * 38) * Math.exp(-(t - 0.5) * 2);
    c.save(); c.translate(540, HK.py); present(0, 0, 880, -0.02 + (t >= 0.5 ? 0 : 0.01 * Math.sin(t * 40)), { tear, tag: true });
    c.restore();
    const hx = 540 + 880 * 0.5 - 880 * 0.5 * tear * 0.9;
    // flap of torn paper lifting under the fingers (moves from frame 0)
    { const L = tear * 880 * 0.5, tx = 540 + 440 - L, ty = HK.py - 68, lift = 0.5 + 0.5 * Math.sin(t * 22), ang = 0.35 + 0.35 * lift;
      c.save(); c.translate(tx, ty); c.rotate(-ang); poly([[0, 0], [150, -14], [170, 16], [8, 22]], '#f5eedf', 6); c.restore(); }
    NNhand('grip', hx - 30 + sh, HK.py - 140 + sh, 0, 1, 7); NNhand('grip', hx + 90, HK.py - 50, 24, -1, 7);
  });
  grade('rgb(255,230,200)', 'rgba(255,150,60,0.05)', 0.55);
}
function NNhand(shape, x, y, ang, side, sc) { c.save(); NN.drawHand(c, shape, x, y, ang, side, sc * 1.6); c.restore(); }

// ---------- S6: OTS peel (12.19 – 14.91): over Nana's shoulder looking DOWN at the box ----------
function steveHeadAt(pose, sc, dir, hx, hy) { const r = drawSteve(DUMMY, { X: 0, floor: 0, s: sc, dir }, pose, {}); return { X: hx - r.head[0] * sc * dir, floor: hy - r.head[1] * sc, s: sc, dir }; }
function steveHand(shape, x, y, ang, side, sc) { const k = ['skin', 'skinSh'], o = k.map(q => NN.COL[q]); k.forEach(q => NN.COL[q] = SV.COL[q]); NNhand(shape, x, y, ang, side, sc); k.forEach((q, i) => NN.COL[q] = o[i]); }
function sleeve(x0, y0, x1, y1, bend) {   // tapered, bent, shaded forearm in perspective (wide at the camera, narrow at the wrist) + cuff
  const mx = (x0 + x1) / 2 + bend * 2.4, my = (y0 + y1) / 2 - 40, W0 = 290, W1 = 120, N = 22, L = [], R = [], P = [];
  { const m = c.getTransform(); for (let i = 0; i <= 8; i++) { const u = i / 8, x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1, p = m.transformPoint(new DOMPoint(x, y)); window.__dbg.arms.push({ x: p.x, y: p.y, r: lerp(W0, W1, Math.pow(u, 0.7)) * m.a }); } }
  for (let i = 0; i <= N; i++) {
    const u = i / N, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, d = u * u, x = a * x0 + b * mx + d * x1, y = a * y0 + b * my + d * y1;
    const tx = 2 * (1 - u) * (mx - x0) + 2 * u * (x1 - mx), ty = 2 * (1 - u) * (my - y0) + 2 * u * (y1 - my), n = Math.hypot(tx, ty), nx = -ty / n, ny = tx / n, w = lerp(W0, W1, Math.pow(u, 0.7)) * (1 + 0.1 * Math.sin(u * 3.1)) / 2;
    L.push([x + nx * w, y + ny * w]); R.push([x - nx * w, y - ny * w]); P.push([x, y, nx, ny, w]);
  }
  const path = (A, B) => { c.beginPath(); A.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); B.slice().reverse().forEach(p => c.lineTo(p[0], p[1])); c.closePath(); };
  c.save(); c.lineJoin = 'round';
  path(L, R); c.fillStyle = SV.COL.shirt; c.fill();
  c.save(); c.clip(); c.fillStyle = 'rgba(120,60,10,0.28)'; path(R.map((p, i) => [lerp(p[0], P[i][0], 0.45), lerp(p[1], P[i][1], 0.45)]), R); c.fill();         // shade side
  c.strokeStyle = 'rgba(120,60,10,0.35)'; c.lineWidth = 6; for (const u of [0.2, 0.38, 0.55]) { const k = Math.round(u * N), p = P[k]; c.beginPath(); c.moveTo(p[0] + p[2] * p[4] * 0.9, p[1] + p[3] * p[4] * 0.9); c.quadraticCurveTo(p[0], p[1] + 10, p[0] - p[2] * p[4] * 0.9, p[1] - p[3] * p[4] * 0.9); c.stroke(); } c.restore();
  path(L, R); c.strokeStyle = INK; c.lineWidth = 7; c.stroke();
  const e = P[N - 3], q = P[N - 1], cl = [[e[0] + e[2] * e[4] * 1.05, e[1] + e[3] * e[4] * 1.05], [q[0] + q[2] * q[4] * 1.05, q[1] + q[3] * q[4] * 1.05], [q[0] - q[2] * q[4] * 1.05, q[1] - q[3] * q[4] * 1.05], [e[0] - e[2] * e[4] * 1.05, e[1] - e[3] * e[4] * 1.05]];
  poly(cl, '#f3ecda', 6);   // cuff
  c.restore();
  c.save(); c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 78; c.beginPath(); c.moveTo(x1 - (x1 - mx) * 0.02, y1 - (y1 - my) * 0.02); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = SV.COL.skin; c.lineWidth = 64; c.stroke(); c.restore();
}
function shotPeel(t, tc) {
  // FRONT shot (round 4): Nana and Steve stand BEHIND a counter (it hides their lower bodies); the present lies on the counter, lid seen from above.
  // One pair of arms only: Steve's own arms reach the tape (IK), no foreground arms.
  const T6 = K.cut6, STEP = 0.3, ticks = Math.floor((tc - T6) / STEP), tt = (tc - T6) % STEP, tick = 0.07 > tt ? 1 - tt / 0.07 : 0;   // a visible peel step every 0.3 s, on twos
  const pf = Math.min(1, (ticks + eo(seg(tt, 0, 0.1))) / 9);
  const rip = t >= K.rip, pk = rip ? seg(t, K.rip, K.rip + 0.09) : 0;
  const pr = seg(t, T6, K.cut7), z = 1 + 0.15 * eio(pr), PX = 540, PY = 300, dz = (1 - z) * (PY - 960), dzx = (1 - z) * (PX - 540);   // push-in about the top of the frame: the buns stay in
  const dart = (t > 12.55 && t < 13.05) || (t > 13.95 && t < 14.3) ? -1.3 : 0;   // Steve's eyes dart to Nana and back
  const trem = 3.2 * Math.sin(tc * 53) + 2 * Math.cos(tc * 37), trem2 = 2.4 * Math.cos(tc * 49);
  const CT = 985;   // counter back edge: everything below is hidden behind it
  const LX = 550, LY = 880, xg = 505 + 125 * pf, hx = xg + 34 + (rip ? 60 * pk : 0) + trem * 0.5, hy = 848 + (rip ? -80 * pk : 0) + trem2 * 0.5 + tick * 2;
  const nPose = { ...NN.POSES.lean_in, lean: 8 + 8 * pr, neck: -4 + 3 * Math.sin(tc * 2.0), turn: 0.45, face: 'hawk', blink: 0, gaze: [0.5, 1.3] };
  const nCam = nanaHeadAt(nPose, 8, 1, 290, 690);
  const sPose = { ...SP.stand, lean: 6, neck: 6, turn: 0.55, face: 'sweat', blink: (((t / 1.4) % 1) < 0.06) ? 1 : 0, gaze: [dart, 0.3], hR: 'pinch', hL: 'open' }, sCam = steveHeadAt(sPose, 8, 1, 800, 650);
  camT(z, 540, 960, dzx, dz + tick * 3, () => {
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#caa27a'); g.addColorStop(1, '#5a3626'); c.fillStyle = g; c.fillRect(-300, -300, W + 600, H + 600);
    c.save(); c.filter = 'blur(16px)'; box(-40, 500, 340, 500, '#26335e', 8, 0); box(900, 700, 300, 300, '#8f5a3a', 8, 0); c.restore();
    { const m = c.getTransform(), p = m.transformPoint(new DOMPoint(0, CT)); window.__dbg.occ.push({ name: 'counter', x0: -1000, y0: p.y, x1: 3000, y1: 4000 }); }
    // counter: top surface + front face
    g = c.createLinearGradient(0, CT, 0, CT + 60); g.addColorStop(0, '#d9a56a'); g.addColorStop(1, '#b98552'); c.fillStyle = g; c.fillRect(-300, CT, W + 600, 60);
    g = c.createLinearGradient(0, CT + 60, 0, H + 300); g.addColorStop(0, '#7a4a2a'); g.addColorStop(1, '#3a2216'); c.fillStyle = g; c.fillRect(-300, CT + 60, W + 600, H);
    c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-300, CT + 60); c.lineTo(W + 300, CT + 60); c.stroke();
    c.strokeStyle = 'rgba(30,16,8,0.45)'; c.lineWidth = 5; for (const x of [180, 540, 900]) { c.beginPath(); c.moveTo(x, CT + 60); c.lineTo(x, H + 300); c.stroke(); }
    // the present on the counter: front face + lid (seen from above, squashed)
    c.save(); c.fillStyle = '#9d3f3a'; c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.roundRect(LX - 150, LY + 62, 300, 75, 6); c.fill(); c.stroke();
    c.fillStyle = '#e8c15a'; c.fillRect(LX - 8, LY + 62, 16, 75); c.restore();
    c.save(); c.translate(LX, LY); c.scale(0.3, 0.16); present(0, 0, 1000, 0, { tear: 0.0, tag: true }); c.restore();
    // tape: glued part lies on the lid, the peeled part lifts to Steve's fingers
    c.save(); c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 17;
    const tapePath = () => { c.beginPath(); if (!rip) { c.moveTo(505, LY - 8); c.lineTo(xg, LY - 8); c.quadraticCurveTo(xg + 16, LY - 8 - 6, hx, hy + 14); } else { c.moveTo(hx - 60, hy + 70 + 30 * pk); c.quadraticCurveTo(hx - 20, hy + 40, hx, hy + 14); } };
    tapePath(); c.stroke(); c.strokeStyle = 'rgba(236,209,106,0.97)'; c.lineWidth = 11; tapePath(); c.stroke(); c.restore();
    // the pair
    c.save(); c.beginPath(); c.rect(-300, -300, W + 600, CT + 300); c.clip();
    const nr = nanaDraw(nCam, nPose, t, {}); steveDraw(sCam, sPose, t, { ikR: { x: hx - 6, y: hy + 6, bend: -1 }, ikL: { x: 560 + trem2 * 0.4, y: LY + 6, bend: 1 } }); c.restore();
    // Nana's glasses glint once
    { const gk = seg(t, 13.55, 13.8); if (gk > 0 && gk < 1) { const gx = nr.hd.x - 60 + 120 * gk, gy = nr.hd.y + 8; c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = Math.sin(gk * Math.PI); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(gx - 6, gy - 34); c.lineTo(gx + 14, gy - 34); c.lineTo(gx + 2, gy + 34); c.lineTo(gx - 18, gy + 34); c.fill();
      c.lineWidth = 6; c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(gx - 30, gy); c.lineTo(gx + 30, gy); c.moveTo(gx, gy - 30); c.lineTo(gx, gy + 30); c.stroke(); c.restore(); } }
    // sweat drops: one forms on Steve's temple and falls, a second follows
    const drop = (t0, t1, t2, x0, y0, big) => { if (t < t0 || t > t2) return; const f = seg(t, t0, t1), fall = seg(t, t1, t2), r = (0.35 + 0.65 * f) * big, x = x0 + 4 * fall, y = y0 + 330 * fall * fall; c.save(); c.fillStyle = '#bfe6ff'; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - 32 * r); c.quadraticCurveTo(x + 24 * r, y, x, y + 20 * r); c.quadraticCurveTo(x - 24 * r, y, x, y - 32 * r); c.fill(); c.stroke(); c.restore(); };
    drop(12.45, 13.25, 13.75, 952, 565, 1); drop(13.7, 14.2, 14.75, 960, 560, 0.85);
  });
  grade('rgb(255,226,190)', 'rgba(255,140,60,0.04)', 0.62);
}

// ---------- S7a: STEVEN! snap (14.91 – 15.04) and S7b the freeze (to 15.83) ----------
function shotSnapFace(t, tc) {
  const f = Math.floor((t - K.cut7) * 30), pose = { ...NN.POSES.horrified, lean: 0, neck: 0, turn: 0.1, face: 'horrified', blink: 0, talk: 1, hs: 1.04 + 0.03 * (f % 2) };
  const cam = nanaHeadAt(pose, 16, 1, 540 + (f % 2 ? 10 : -10), 1000 + (f % 2 ? 6 : -6));
  let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b3a66'); g.addColorStop(1, '#101830'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  // speed lines
  c.save(); c.strokeStyle = 'rgba(210,230,255,0.55)'; c.lineWidth = 6; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2 + 0.1, r0 = 520 + 40 * hash(i), r1 = 1300; c.beginPath(); c.moveTo(540 + Math.cos(a) * r0, 900 + Math.sin(a) * r0 * 1.2); c.lineTo(540 + Math.cos(a) * r1, 900 + Math.sin(a) * r1 * 1.2); c.stroke(); } c.restore();
  nanaDraw(cam, pose, t, {});
  c.save(); c.fillStyle = f === 0 ? 'rgba(220,240,255,0.8)' : 'rgba(150,200,255,0.16)'; c.fillRect(0, 0, W, H); c.restore();
}
function shotFreeze(t, tc) {
  const dt = t - K.cut7b, [sx, sy] = shake(t, K.cut7b, 16, 0.22);
  const sPose = { ...SP.frozen, face: 'guilty', blink: 0 }, nPose = { ...NN.POSES.horrified, face: 'horrified', talk: t < 15.83 ? 1 : 0, l1: [86, 86, 0], l2: [84, 80, 0], lean: -6 + 2 * Math.sin(tc * 30), blink: 0 };
  camT(1.18, 740, 1010, sx, sy, () => {
    flatFar(t); armchair(); dresserBase(t); drawerFace({ open: 0, bulge: 0 });
    c.save(); c.fillStyle = 'rgba(0,0,0,0.26)'; c.beginPath(); c.ellipse(600, FLOOR + 8, 90, 16, 0, 0, 7); c.fill(); c.restore();
    steveDraw({ X: 600, floor: FLOOR, s: STEVE_S, dir: 1 }, sPose, t, { propR: wp => { regProp('present', wp, 'R', wp.x + 54, wp.y - 24, 190, 148); present(wp.x + 54, wp.y - 24, 190, 0.1, { tear: 0.18 }); } });
    nanaDraw({ X: 900, hipY: DR.y - 12, s: NANA_S, dir: -1 }, nPose, t, {});
    const bl = burstSheets(t, K.burst, { n: 16 }); drawBurst(bl);
    glow(1050, 800, 640, 'rgba(255,190,100,0.20)');
  });
  const k = seg(t, K.cut7b, K.cut7b + 0.5);
  grade('rgb(205,222,255)', 'rgba(120,170,255,0.06)', 0.6);
  if (dt < 0.09) { c.save(); c.fillStyle = `rgba(190,225,255,${0.25 * (1 - dt / 0.09)})`; c.fillRect(0, 0, W, H); c.restore(); }
}

// ---------- S8: unfold + tag insert (15.83 – 17.03) ----------
function shotUnfold(t, tc) {
  const u = seg(t, 15.9, 16.3), ins = t >= K.tag[0];
  if (!ins) {
    const z = 1.2 + 0.06 * seg(t, K.cut8, K.tag[0]);
    const sPose = { ...SP.read, face: 'read', blink: 0 };
    camT(z, 620, 960, 0, 0, () => {
      flatFar(t); armchair(); dresserBase(t); drawerFace({ open: 0, bulge: 0 });
      steveDraw({ X: 560, floor: FLOOR, s: STEVE_S, dir: 1 }, sPose, t, { propR: wp => {
        // paper unfolds from a small bundle to a sheet held between his hands
        const w = lerp(120, 380, eo(u)), h = lerp(90, 300, eo(u)); regProp('paper', wp, 'R', wp.x + 20, wp.y - 20, w, h); sheet(wp.x + 20, wp.y - 20, w, h, -0.05 + 0.05 * (1 - u), 0);
        c.save(); c.globalAlpha = 0.6 + 0.4 * u; poly([[wp.x + 10, wp.y - 10 - h / 2 + 24], [wp.x + 80, wp.y - h / 2 + 4], [wp.x + 96, wp.y - h / 2 + 40], [wp.x + 30, wp.y - h / 2 + 52]], '#efe3c4', 4); c.restore(); } });
      nanaDraw({ X: 900, hipY: DR.y - 12, s: NANA_S, dir: -1 }, { ...NN.POSES.perch, aR: -20, eR: 20, hR: "point", l1: [86, 86, 0], l2: [84, 80, 0], face: 'wide', blink: 0 }, t, {});
      const bl = burstSheets(t, K.burst, { n: 16 }); drawBurst(bl);
    });
    grade('rgb(255,228,196)', 'rgba(255,150,60,0.05)', 0.5);
  } else {   // insert: the faded tag on the inside of the paper, slow push-in
    const k = seg(t, K.tag[0], K.tag[1]), z = 1 + 0.08 * k;
    c.fillStyle = '#c8453f'; c.fillRect(0, 0, W, H);
    camT(z, 540, 960, 0, 0, () => {
      sheet(540, 960, 1500, 1200, 0, 0); c.save(); c.globalAlpha = 0.4; c.fillStyle = '#7a4a30'; c.fillRect(-100, 0, W + 200, 40); c.restore();
      c.save(); c.fillStyle = 'rgba(210,150,100,0.35)'; c.fillRect(0, 0, W, H); c.restore();
      tagCard(540, 900, 820, -0.05, ['To Nana', 'Merry Xmas 1979']);
      c.save(); c.fillStyle = '#e4c85a'; c.globalAlpha = 0.8; c.fillRect(150, 560, 130, 34); c.restore();
    });
    grade('rgb(255,228,196)', null, 0.6);
  }
}

// ---------- S9: punch (17.03 – 18.67) neutral grade ----------
function shotPunch(t, tc) {
  const z = 1 + 0.03 * seg(t, K.cut9, K.cut10), nod = (t > 17.5 && t < 17.8) ? Math.sin((t - 17.5) / 0.3 * Math.PI) : (t > 18.1 && t < 18.4 ? Math.sin((t - 18.1) / 0.3 * Math.PI) : 0);
  const sPose = { ...SP.front, face: 'deadpan', blink: ((t / 1.6) % 1) < 0.05 ? 1 : 0, hs: 1.0, talk: 0 };
  const nPose = { ...NN.POSES.beam, l1: [86, 86, 0], l2: [84, 80, 0], neck: -2 + 9 * nod, face: 'beam', blink: 0 };
  camT(z, 560, 1000, 0, 0, () => {
    flatFar(t); armchair(); dresserBase(t); drawerFace({ open: 0, bulge: 0 });
    c.save(); c.filter = 'blur(1px)'; nanaDraw({ X: 860, hipY: DR.y - 12, s: NANA_S * 1.05, dir: -1 }, nPose, t, {}); c.restore();
    c.save(); c.filter = 'blur(6px)'; c.globalAlpha = 0.9; c.fillStyle = 'rgba(0,0,0,0)'; c.restore();
    steveDraw({ X: 400, floor: 1650, s: 10.2, dir: 1 }, sPose, t, { propR: wp => { regProp('paper', wp, 'R', wp.x + 30, wp.y + 10, 300, 230); c.save(); sheet(wp.x + 30, wp.y + 10, 300, 230, 0.03, 0); poly([[wp.x + 100, wp.y - 100], [wp.x + 160, wp.y - 96], [wp.x + 158, wp.y - 50], [wp.x + 104, wp.y - 58]], '#efe3c4', 4); c.restore(); } });
    const bl = burstSheets(t, K.burst, { n: 16 }); c.save(); c.translate(0, 230); drawBurst(bl); c.restore();
  });
  grade('rgb(236,238,244)', null, 0.5);   // neutral: no warm tint
}

// ---------- S10: button (18.67 – 20.42) ----------
function shotButton(t, tc) {
  const z = 1.02, [sx, sy] = shake(t, K.burst2, 18, 0.2);
  const snatchK = snapKey(t, K.snatch, { antic: 0.04, snap: 0.05, over: 0.06, settle: 0.1 });
  const fold = (t < K.f1) ? 0 : t < K.f2 ? 1 : t < K.f3 ? 2 : 3;
  const folded = [[380, 300], [190, 300], [190, 150], [110, 110]][fold];
  const nPose = { ...NN.POSES.fold, aR: 42 + 3 * Math.sin(tc * 20) * (fold && t < K.tuck ? 1 : 0), face: t < K.tuck ? 'content' : 'beam', blink: 0 };
  const sPose = { ...SP.hold, hR: 'open', hL: 'open', face: 'blank', aR: 6, eR: 10, aL: -6, eL: 10, blink: 0 };
  camT(z, 560, 1000, sx, sy, () => {
    flatFar(t); armchair(); dresserBase(t);
    const open = t < K.burst2 ? 0 : Math.min(1, 1.6 * (1 - Math.exp(-(t - K.burst2) * 14)));
    drawerFace({ open, bulge: t < K.burst2 ? 0.5 + 0.4 * seg(t, 19.7, K.burst2) : 1 });
    steveDraw({ X: 440, floor: FLOOR, s: STEVE_S, dir: 1 }, { ...sPose, face: 'blank' }, t, {});
    const hand = { x: lerp(540, 700, 0), y: 1090 };
    nanaDraw({ X: 790, floor: FLOOR, s: NANA_S, dir: -1 }, { ...nPose, aR: 38, eR: 70 }, t, { propR: wp => {
      if (t < K.snatch) return;
      if (t < K.tuck) { regProp('paper', wp, 'R', wp.x - 16, wp.y - 10, folded[0] * 0.75, folded[1] * 0.75); c.save(); sheet(wp.x - 16, wp.y - 10 + (t < K.f1 ? -20 * (1 - snatchK) : 0), folded[0] * 0.75, folded[1] * 0.75, -0.04 * (fold % 2 ? 1 : -1), 0); c.restore(); }
    } });
    // snap pops at each fold
    for (const [tf, nm] of [[K.f1, 1], [K.f2, 2], [K.f3, 3]]) { const a = t - tf; if (a >= 0 && a < 0.16) { c.save(); c.translate(750, 1130); c.globalAlpha = 1 - a / 0.16; c.strokeStyle = '#fff2a0'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const an = -2.4 + i * 0.5, r0 = 50 + 60 * (a / 0.16); c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); c.lineTo(Math.cos(an) * (r0 + 26), Math.sin(an) * (r0 + 26)); c.stroke(); } c.restore(); } }
    if (t >= K.burst2) { drawBurst(burstSheets(t, K.burst2, { n: 14, seed: 9, px0: 420, px1: 720, up: 380 })); }
    glow(1050, 800, 640, 'rgba(255,190,100,0.24)');
  });
  grade('rgb(255,228,196)', 'rgba(255,150,60,0.05)', 0.5);
}

// ---------- notebook insert (10.9 – 11.75): PAPER BOUGHT: 0 ----------
function notebookInsert(t) {
  const k = seg(t, K.notebook[0], K.notebook[1]), z = 1.02 + 0.07 * k, rot = -0.04 + 0.02 * k;
  c.fillStyle = '#6b3b3f'; c.fillRect(0, 0, W, H);
  camT(z, 540, 960, 0, 0, () => {
    c.save(); c.translate(540, 940); c.rotate(rot);
    box(-420, -560, 840, 1120, '#f1e8cd', 14, 8); c.strokeStyle = 'rgba(70,110,170,0.5)'; c.lineWidth = 3; for (let y = -460; y < 520; y += 64) { c.beginPath(); c.moveTo(-400, y); c.lineTo(400, y); c.stroke(); }
    c.strokeStyle = 'rgba(200,70,70,0.6)'; c.beginPath(); c.moveTo(-300, -540); c.lineTo(-300, 540); c.stroke();
    for (let i = 0; i < 9; i++) { c.fillStyle = '#c9c9d0'; c.beginPath(); c.arc(-420, -480 + i * 118, 20, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }
    c.fillStyle = '#3a2f4a'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = '400 92px "Patrick Hand"'; const wr = seg(t, K.notebook[0] + 0.05, K.notebook[0] + 0.35); c.save(); c.beginPath(); c.rect(-380, -300, 780 * wr, 300); c.clip(); c.fillText('PAPER BOUGHT:', -380, -200); c.restore();
    const zr = seg(t, K.notebook[0] + 0.35, K.notebook[0] + 0.5), pop = zr > 0 ? 1 + 0.3 * Math.sin(zr * Math.PI) : 0;
    if (zr > 0) { c.save(); c.translate(0, 0); c.scale(pop, pop); c.font = '400 330px "Patrick Hand"'; c.fillStyle = '#c8453f'; c.textAlign = 'center'; c.fillText('0', 0, 90); c.strokeStyle = '#c8453f'; c.lineWidth = 9; c.beginPath(); c.ellipse(0, 90, 130, 170, 0, 0, 7 * zr); c.stroke(); c.restore(); }
    // tally: forty-seven years of ticks
    c.strokeStyle = 'rgba(58,47,74,0.7)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-340 + i * 36, 330); c.lineTo(-340 + i * 36, 410); c.stroke(); } c.beginPath(); c.moveTo(-362, 405); c.lineTo(-180, 340); c.stroke();
    c.restore();
  });
  grade('rgb(255,230,200)', null, 0.55);
}

// ---------- captions ----------
function captions(t) {
  if (!WORDS || window.NOCAP) return;
  const ch = wordChunk(LINES, WORDS, t, 16); if (!ch) return;
  const age = t - ch.start, k = age < 0.1 ? 1.1 - 0.1 * cl(age / 0.1) : 1;
  c.save(); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = '600 56px Fredoka';
  const gap = 16, wd = ch.words.map(o => c.measureText(o.w).width), tw = wd.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
  c.translate(540, 1480); c.scale(k, k); let x = -tw / 2;
  ch.words.forEach((o, i) => { c.lineWidth = 11; c.strokeStyle = 'rgba(30,22,34,0.95)'; c.strokeText(o.w, x, 0); c.fillStyle = o.stress ? '#ffd84a' : '#fff'; c.fillText(o.w, x, 0); x += wd[i] + gap; });
  c.restore();
}
const TEXT = { l1: "Don't you DARE.", l2: 'That paper has YEARS left in it.', l3: 'I fold. I KEEP. I reuse.', l5: 'Forty-seven years. Never bought a ROLL.', l6: 'Now. SLOWLY.', l7: 'STEVEN!', l9: 'This is the same paper.' };

const SHOTS = [[0, shotHook], [K.cut2, shotWide], [K.cut6, shotPeel], [K.cut7, shotSnapFace], [K.cut7b, shotFreeze], [K.cut8, shotUnfold], [K.cut9, shotPunch], [K.cut10, shotButton]];
function render(t) {
  window.__dbg = { heads: [], arms: [], rigs: [], props: [], sheets: [], objs: [], occ: [], fg: [] }; window.T_NOW = t; c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.textAlign = 'left';
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  let k = 0; while (k + 1 < SHOTS.length && SHOTS[k + 1][0] <= t) k++;
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip();
  if (t >= K.notebook[0] && t < K.notebook[1]) notebookInsert(t); else SHOTS[k][1](t, onTwos(t));
  c.restore();
  captions(t);
}
window.render = render;
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) { const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f); }
  TL = await (await fetch('voice/film_timeline.json')).json();
  WORDS = {}; LINES = [];
  for (const l of TL.lines) { WORDS[l.id] = l.words; LINES.push({ id: l.id, char: l.who, t: l.at, text: TEXT[l.id] }); }
  window.DUR = TL.total;
  render(0); window.READY = true;
})();
