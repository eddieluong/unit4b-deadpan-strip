// UNIT 4B · Step 0 beat: Tập 23 0:09-0:15 re-made on the new baseline (rig_v3, snap timing, depth, grades). 6.0 s, 1080x1920.
import { onTwos, snapKey, poseTrack, walkCycle, shake, wordChunk, ease } from '../lib/motion.js';
import { drawSteve, POSES, COL } from '../lib/rig_v3.js';

const W = 1080, H = 1920, cv = document.getElementById('c'), c = cv.getContext('2d');
const INK = COL.ink, DUR = 6.0;
const lerp = (a, b, k) => a + (b - a) * k, cl = k => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const eio = ease.inOut, eo = ease.out;
let WORDS = null;
const LINES = [{ id: 'l1', char: 'steve', t: 0.30, text: 'FRIDGE?' }, { id: 'l2', char: 'steve', t: 1.45, text: 'No?' }, { id: 'l3', char: 'steve', t: 2.80, text: 'Old trick, go BACK.' }];

// ---------- small drawing helpers ----------
function box(x, y, w, h, fill, r = 6, lw = 6) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function poly(pts, fill, lw = 6) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function glow(x, y, r, rgba, mode = 'screen') { c.save(); c.globalCompositeOperation = mode; const g = c.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, rgba); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function camT(zoom, fx, fy, dx, dy, fn) { c.save(); c.translate(540 + dx, 960 + dy); c.scale(zoom, zoom); c.translate(-fx, -fy); fn(); c.restore(); }
function lemon(x, y, r, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.moveTo(-r * 1.25, 0); c.quadraticCurveTo(-r * 1.1, -r * 0.95, 0, -r * 0.98); c.quadraticCurveTo(r * 1.1, -r * 0.95, r * 1.3, 0); c.quadraticCurveTo(r * 1.1, r * 0.95, 0, r * 0.98); c.quadraticCurveTo(-r * 1.1, r * 0.95, -r * 1.25, 0); c.closePath();
  c.fillStyle = '#e9d23a'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.lineJoin = 'round'; c.stroke();
  c.fillStyle = '#c7ae24'; c.beginPath(); c.ellipse(r * 0.2, r * 0.45, r * 0.9, r * 0.32, 0, 0, 7); c.globalAlpha = 0.5; c.fill(); c.globalAlpha = 1;
  c.fillStyle = 'rgba(255,255,255,0.7)'; c.beginPath(); c.ellipse(-r * 0.4, -r * 0.42, r * 0.28, r * 0.12, -0.5, 0, 7); c.fill();
  c.fillStyle = '#8a7a20'; c.beginPath(); c.arc(r * 1.22, 0, r * 0.1, 0, 7); c.fill();
  c.restore();
}

// ---------- kitchen (3 depth layers) ----------
const FLOOR = 1400;
function kitchenFar(t, o = {}) {
  let g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, o.wallTop || '#5d443f'); g.addColorStop(1, o.wallBot || '#b58660'); c.fillStyle = g; c.fillRect(-200, -200, W + 400, FLOOR + 200);
  for (let x = -100; x < W + 100; x += 90) { c.fillStyle = 'rgba(255,230,200,0.045)'; c.fillRect(x, 0, 44, FLOOR); }
  // backsplash tiles
  c.fillStyle = 'rgba(236,222,196,0.30)'; c.fillRect(-100, 1010, W + 200, 190);
  c.strokeStyle = 'rgba(42,34,48,0.22)'; c.lineWidth = 3; for (let x = -100; x < W + 100; x += 60) { c.beginPath(); c.moveTo(x, 1010); c.lineTo(x, 1200); c.stroke(); } for (let y = 1010; y <= 1200; y += 47) { c.beginPath(); c.moveTo(-100, y); c.lineTo(W + 100, y); c.stroke(); }
  // night window with city lights
  const wx = 70, wy = 300, ww = 290, wh = 480;
  c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
  g = c.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#0d1633'); g.addColorStop(1, '#2b3965'); c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
  c.fillStyle = '#f4efd2'; c.beginPath(); c.arc(wx + 210, wy + 90, 26, 0, 7); c.fill();
  for (let i = 0; i < 9; i++) { const bx = wx + i * 34 - 6, bh = 120 + hash(i + 3) * 170; c.fillStyle = '#10152b'; c.fillRect(bx, wy + wh - bh, 30, bh); for (let k = 0; k < 7; k++) if (hash(i * 13 + k) > 0.45) { c.fillStyle = hash(i + k * 7) > 0.5 ? '#ffd27a' : '#fff0bd'; c.fillRect(bx + 5 + (k % 2) * 13, wy + wh - bh + 12 + Math.floor(k / 2) * 30, 8, 11); } }
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 9; c.strokeRect(wx, wy, ww, wh); c.lineWidth = 6; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh * 0.55); c.lineTo(wx + ww, wy + wh * 0.55); c.stroke();
  box(wx - 20, wy + wh, ww + 40, 24, '#d9c7a6', 6, 6);
  // upper cabinets
  box(400, 300, 190, 480, '#8d6a4c', 8, 7); box(412, 314, 78, 452, '#9c785a', 5, 4); box(498, 314, 80, 452, '#9c785a', 5, 4);
  box(905, 250, 220, 420, '#8d6a4c', 8, 7);
  // floor
  g = c.createLinearGradient(0, FLOOR, 0, H); g.addColorStop(0, o.floorTop || '#6a4a35'); g.addColorStop(1, '#2f2018'); c.fillStyle = g; c.fillRect(-200, FLOOR, W + 400, H - FLOOR + 200);
  c.strokeStyle = 'rgba(30,18,10,0.45)'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = FLOOR + 30 + i * i * 7 + i * 24; c.beginPath(); c.moveTo(-100, y); c.lineTo(W + 100, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(-100, FLOOR); c.lineTo(W + 100, FLOOR); c.stroke();
}
function kitchenMid(t, o = {}) {
  // counter + base cabinets (left), kettle, toaster; right counter
  box(-30, 1190, 650, 40, '#d9c7a6', 6, 7); box(-30, 1230, 650, 170, '#7f5a40', 6, 7);
  for (let i = 0; i < 4; i++) { box(-10 + i * 158, 1246, 148, 138, '#8d6a4c', 6, 5); box(52 + i * 158, 1262, 24, 10, '#cfd3d8', 4, 3); }
  box(130, 1080, 110, 110, '#c8d1d9', 18, 6); c.fillStyle = '#a0abb4'; c.fillRect(250, 1112, 26, 10); box(262, 1120, 16, 46, '#a0abb4', 6, 4);
  box(330, 1128, 130, 62, '#b9bec6', 12, 6); c.fillStyle = INK; c.fillRect(352, 1136, 36, 8); c.fillRect(402, 1136, 36, 8);
  box(895, 1190, 260, 40, '#d9c7a6', 6, 7); box(895, 1230, 260, 170, '#7f5a40', 6, 7);
  if (o.mug !== false) { const j = o.mugJ || 0; c.save(); c.translate(1010, 1190); c.rotate(j); box(-40, -80, 80, 80, '#f4f0ea', 14, 6); c.restore(); }
  // pendant lamp
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(500, -20); c.lineTo(500, 250); c.stroke();
  poly([[440, 330], [560, 330], [532, 250], [468, 250]], '#e3a82b', 7);
  c.fillStyle = '#fff4c8'; c.beginPath(); c.ellipse(500, 334, 44, 12, 0, 0, 7); c.fill();
}
const fridgeBox = { x0: 640, y0: 430, w: 300, h: 970 };
function doorGeom(th) {
  const { x0, y0, w, h } = fridgeBox, x1 = x0 + w, yc = y0 + h / 2, a = th * Math.PI / 180, xf = x1 - w * Math.cos(a), f = 1 + 0.15 * Math.sin(a);
  const hy = 1000; return { xf, f, yc, top: yc - h / 2 * f, bot: yc + h / 2 * f, handle: { x: xf + 30 * Math.cos(a), y: yc + (hy - yc) * f } };
}
function fridgeDraw(th, t) {
  const { x0, y0, w, h } = fridgeBox, x1 = x0 + w, open = cl(th / 20);
  box(x0, y0, w, h, '#dfe7ea', 10, 8);
  if (th > 0.5) {
    const ix = x0 + 20, iy = y0 + 20, iw = w - 40, ih = h - 40;
    let g = c.createLinearGradient(0, iy, 0, iy + ih); g.addColorStop(0, '#f1fbff'); g.addColorStop(1, '#8fbad4'); c.fillStyle = g; c.fillRect(ix, iy, iw, ih);
    c.strokeStyle = INK; c.lineWidth = 6; c.strokeRect(ix, iy, iw, ih);
    for (const fy of [0.24, 0.5, 0.74]) { c.fillStyle = 'rgba(190,225,240,0.9)'; c.fillRect(ix, iy + ih * fy, iw, 12); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(ix, iy + ih * fy, iw, 12); }
    lemon(ix + iw * 0.5, iy + ih * 0.5 - 34, 24);
    box(ix + 28, iy + ih * 0.74 - 64, 44, 64, '#d8e8c0', 6, 4); c.fillStyle = '#c8312b'; c.fillRect(ix + 28, iy + ih * 0.74 - 72, 44, 12);
    box(ix + iw - 90, iy + ih * 0.24 - 50, 56, 50, '#e8e2d2', 8, 4);
    glow(ix + iw / 2, iy + 30, 190, 'rgba(255,255,255,0.8)');
  }
  // door
  const d = doorGeom(th);
  poly([[x1, y0], [d.xf, d.top], [d.xf, d.bot], [x1, y0 + h]], '#eef2f4', 8);
  c.strokeStyle = INK; c.lineWidth = 6; const sy = y => d.yc + (y - d.yc) * d.f; const sx = k => lerp(d.xf, x1, k);
  c.beginPath(); c.moveTo(d.xf, sy(y0 + h * 0.22)); c.lineTo(x1, y0 + h * 0.22); c.stroke();
  const hx = d.handle.x, ha = th * Math.PI / 180;
  c.fillStyle = '#9aa4ad'; c.beginPath(); c.roundRect(hx - 8, sy(880), 16 * (0.35 + 0.65 * Math.cos(ha)) + 6, sy(1110) - sy(880), 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  // shade on the door's far side
  c.save(); c.globalAlpha = 0.14 * Math.sin(ha); c.fillStyle = '#10243a'; poly([[x1 - 40, y0], [d.xf, d.top], [d.xf, d.bot], [x1 - 40, y0 + h]], '#10243a', 0); c.restore();
}
function nearLayerA() {
  c.save(); c.filter = 'blur(9px)'; c.fillStyle = 'rgba(14,9,12,0.94)';
  c.beginPath(); c.moveTo(-40, 1560); c.lineTo(150, 1540); c.lineTo(300, 1990); c.lineTo(-40, 1990); c.closePath(); c.fill();
  c.fillRect(1030, -40, 100, 760); c.restore();
}
function doorFrame(shake0) {   // E: real door frame at left (near layer) with the hall beyond
  c.fillStyle = '#17110f'; c.fillRect(-50, 0, 170, H);
  c.fillStyle = '#34261c'; c.fillRect(110, 0, 140, H); c.fillStyle = '#4b382a'; c.fillRect(110, 0, 24, H); c.fillRect(110, 360, 140, 28);
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(250, 0); c.lineTo(250, H); c.moveTo(110, 0); c.lineTo(110, H); c.stroke();
}
function lightA(t, th) {
  // warm pendant pool + fridge cold cone
  glow(500, 880, 720, 'rgba(255,190,110,0.30)');
  const k = cl(th / 30);
  if (k > 0) {
    c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.42 * k;
    const g = c.createLinearGradient(780, 470, 640, 1500); g.addColorStop(0, 'rgba(170,220,255,1)'); g.addColorStop(1, 'rgba(60,110,170,0)'); c.fillStyle = g;
    c.beginPath(); c.moveTo(660, 470); c.lineTo(930, 470); c.lineTo(1140, 1560); c.lineTo(160, 1560); c.closePath(); c.fill(); c.restore();
    glow(790, 640, 480, `rgba(150,210,255,${0.35 * k})`);
  }
}
function grade(mul, add, vig = 0.55, addAlpha = 1) {
  c.save(); if (mul) { c.globalCompositeOperation = 'multiply'; c.fillStyle = mul; c.fillRect(0, 0, W, H); }
  if (add) { c.globalCompositeOperation = 'screen'; c.globalAlpha = addAlpha; c.fillStyle = add; c.fillRect(0, 0, W, H); }
  c.restore();
  c.save(); const g = c.createRadialGradient(540, 940, 520, 540, 960, 1150); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(8,4,10,${vig})`); c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
}
// ---------- face / pose timing ----------
const blinkAt = (t, face) => (face === 'smug_closed' ? 0 : (((t / 1.13 + 0.37) % 1) < 0.075 ? 1 : 0));
const P = POSES;

// ---------- shots ----------
const STEVE_S = 7.5, STEVE_X = 520, STEVE_FLOOR = 1425;
function shotA(t, tc) {
  const th = Math.max(0, 62 * snapKey(tc, 0.14, { antic: 0.03, snap: 0.06, over: 0.1, settle: 0.22, oAmt: 1.14, uAmt: 0.93 }));
  const keys = [
    { t: 0, ...P.reach_antic, face: 'blank' },
    { t: 0.14, ease: 'snap', antic: 0.05, snap: 0.06, over: 0.08, settle: 0.15, ...P.door_yank, face: 'hopeful' },
    { t: 0.62, ease: 'ease', dur: 0.3, ...P.door_yank, lean: 20, neck: 9, l1: [26, 14, 6], face: 'hopeful' },
  ];
  const pose = poseTrack(keys, tc); pose.lean += 0.7 * Math.sin(t * 5.2); pose.blink = blinkAt(tc, pose.face);
  const z = 1 + 0.045 * (t / 1.1), dg = doorGeom(th);
  camT(z, 640, 900, 0, 0, () => {
    kitchenFar(t); kitchenMid(t); fridgeDraw(th, t); lightA(t, th);
    drawSteve(c, { X: STEVE_X, floor: STEVE_FLOOR, s: STEVE_S, dir: 1 }, pose, { t, ikR: { x: dg.handle.x, y: dg.handle.y + 6 } });
    nearLayerA();
  });
  grade('rgb(255,226,190)', 'rgba(255,150,60,0.06)', 0.55);
  if (th > 4) { c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = `rgba(120,190,255,${0.10 * cl(th / 40)})`; c.fillRect(0, 0, W, H); c.restore(); }
}
function fridgeInterior(t, wipe) { }
function shotB(t, tc) {
  const keys = [
    { t: 1.10, ...P.peer, face: 'hopeful' },
    { t: 1.15, ease: 'hold', face: 'blank' },
    { t: 1.45, ease: 'snap', antic: 0.04, snap: 0.07, over: 0.08, settle: 0.12, ...P.peer, lean: 30, neck: 5, roll: 11, face: 'confused', l1: [22, 20, 0] },
    { t: 1.93, ease: 'hold', lean: 40, neck: 16, roll: 0, face: 'confused', l1: [30, 24, 0] },   // behind the shut door (dark): leans back/in
    { t: 1.99, ease: 'ease', dur: 0.04, lean: 24, neck: 0, roll: 0, face: 'confused' },          // anticipation: leans back 2 frames
    { t: 2.02, ease: 'snap', antic: 0, snap: 0.05, over: 0.07, settle: 0.1, ...P.peer, lean: 43, neck: 22, headX: 4, roll: -4, face: 'suspicious', l1: [30, 24, 0] },
  ];
  const pose = poseTrack(keys, tc); pose.lean = 6 + (pose.lean - 30) * 0.4; pose.sq = 0.8; pose.headY = 0; pose.headX = 0; pose.l1 = [6, 8, 0]; pose.l2 = [1, 6, 0]; pose.aL = 20; pose.aR = -20; pose.eL = 20; pose.eR = 20; pose.turn = 0.1;
  pose.blink = tc < 1.9 ? blinkAt(tc, pose.face) : 0;
  pose.hs = 1.16;
  pose.gaze = tc >= 2.02 && tc < 2.12 ? [-2.4, 2.3] : tc >= 2.12 ? [0.6, 0.4] : null;
  const z = 1 + 0.07 * seg(t, 1.1, 2.45), fx = 540, fy = 980;
  camT(z, fx, fy, 0, 0, () => {
    c.save(); c.filter = 'blur(12px)'; c.save(); c.translate(-90, 40); c.scale(1.2, 1.2); kitchenFar(t, { wallTop: '#3a2a2c', wallBot: '#6d4d38', floorTop: '#3d2a20' }); c.restore(); c.restore();
    c.fillStyle = 'rgba(8,16,36,0.55)'; c.fillRect(-100, -100, W + 200, H + 200);
    glow(540, 700, 900, 'rgba(110,180,255,0.30)');
    drawSteve(c, { X: 540, floor: 1860, s: 12, dir: 1 }, pose, { t });
    // cold front light on the face (fridge bulb is just above the camera)
    glow(560, 760, 560, 'rgba(150,210,255,0.22)');
    // NEAR layer: shelf rail + the ONE sad lemon + the bulb
    c.save(); c.filter = 'blur(2.5px)';
    c.fillStyle = 'rgba(16,40,62,0.92)'; c.fillRect(-60, 1500, W + 120, 60); c.fillStyle = 'rgba(150,200,230,0.5)'; c.fillRect(-60, 1500, W + 120, 10);
    c.fillStyle = 'rgb(8,16,28)'; c.fillRect(-60, 1560, W + 120, 500);
    c.restore();
    c.save(); c.filter = 'blur(3px)'; c.globalAlpha = 0.96; lemon(250, 1415, 92, -0.12); c.restore();
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.beginPath(); c.ellipse(250, 1508, 130, 14, 0, 0, 7); c.fill();
    glow(900, 120, 380, 'rgba(255,255,255,0.75)'); c.save(); c.filter = 'blur(3px)'; c.fillStyle = '#fffbe0'; c.beginPath(); c.arc(900, 120, 50, 0, 7); c.fill(); c.restore();
    c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(8,24,44,0.9)'; c.fillRect(-60, -60, 70, H + 120); c.fillRect(1070, -60, 70, H + 120); c.fillRect(-60, -80, W + 120, 70); c.restore();
  });
  // door-shut wipe (dark slab from the left): shuts 1.84-1.92, reopens 2.02-2.09, shuts 2.35-2.43
  let cov = 0;
  if (t >= 1.84 && t < 1.92) cov = eio(seg(t, 1.84, 1.92)); else if (t >= 1.92 && t < 2.02) cov = 1 - 0.04 * Math.sin((t - 1.92) * 60) * Math.exp(-(t - 1.92) * 20);
  else if (t >= 2.02 && t < 2.1) cov = 1 - eo(seg(t, 2.02, 2.1)) * 1.0; else if (t >= 2.35) cov = eio(seg(t, 2.35, 2.43));
  if (cov > 0.002) {
    const x = cov * (W + 90) - 90; c.save(); c.globalAlpha = (t >= 1.86 && t < 2.06) ? 0.45 : 1;
    let g = c.createLinearGradient(0, 0, x, 0); g.addColorStop(0, '#07101c'); g.addColorStop(1, '#14283f'); c.fillStyle = g;
    c.beginPath(); c.moveTo(-10, 0); c.lineTo(x + 40, 0); c.lineTo(x, H); c.lineTo(-10, H); c.closePath(); c.fill();
    c.fillStyle = 'rgba(170,215,250,0.85)'; c.beginPath(); c.moveTo(x + 40, 0); c.lineTo(x + 52, 0); c.lineTo(x + 12, H); c.lineTo(x, H); c.closePath(); c.fill(); c.restore();
  }
  grade('rgb(176,208,255)', 'rgba(40,90,170,0.10)', 0.65);
}
function shotC(t, tc) {
  const keys = [
    { t: 2.45, ...P.straighten, face: 'blank' },
    { t: 2.50, ease: 'ease', dur: 0.2, ...P.snap_ready, face: 'suspicious' },
    { t: 2.74, ease: 'snap', antic: 0, snap: 0.04, over: 0.08, settle: 0.12, ...P.snap_hit, face: 'smug' },
    { t: 3.20, ease: 'snap', antic: 0.05, snap: 0.06, over: 0.08, settle: 0.14, ...P.thumb_back, face: 'smug' },
  ];
  const pose = poseTrack(keys, tc); pose.blink = tc < 2.7 ? blinkAt(tc, pose.face) : 0;
  const punch = 1 + 0.035 * Math.exp(-Math.max(0, t - 2.74) * 14) * (t >= 2.74 ? 1 : 0);
  const z = (1 + 0.05 * seg(t, 2.45, 3.55)) * punch;
  camT(z, 540, 1000, 0, 0, () => {
    let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d1411'); g.addColorStop(1, '#3a281d'); c.fillStyle = g; c.fillRect(-100, -100, W + 200, H + 200);
    c.save(); c.filter = 'blur(10px)'; box(-60, 380, 360, 700, '#4a3426', 10, 0); box(820, 300, 360, 800, '#4a3426', 10, 0); box(-60, 1200, W + 120, 120, '#6b4d36', 10, 0); c.restore();
    glow(540, 700, 520, 'rgba(255,200,100,0.55)');
    // Steve into an offscreen so a gold rim can wrap him
    const off = C2(); const oc = off.getContext('2d'); oc.clearRect(0, 0, W, H);
    const out = drawSteve(oc, { X: 520, floor: 1700, s: 10.5, dir: 1 }, pose, { t });
    c.save(); c.shadowColor = 'rgba(255,200,90,0.95)'; c.shadowBlur = 28; c.shadowOffsetX = -12; c.shadowOffsetY = -6; c.drawImage(off, 0, 0); c.restore();
    c.drawImage(off, 0, 0);
    // snap sparks
    const a = t - 2.74;
    if (a >= 0 && a < 0.2) {
      const hp = { x: 520 + out.rh[0] * 10.5, y: 1700 + out.rh[1] * 10.5 }, k = a / 0.2;
      c.save(); c.translate(hp.x, hp.y); c.strokeStyle = '#fff6b0'; c.lineWidth = 8; c.lineCap = 'round'; c.globalAlpha = 1 - k;
      for (let i = 0; i < 9; i++) { const an = -2.2 + i * 0.55, r0 = 40 + 90 * k, r1 = r0 + 36; c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); c.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); c.stroke(); } c.restore();
    }
    c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(10,6,6,0.9)'; c.fillRect(-60, 1780, W + 120, 400); c.restore();
  });
  grade('rgb(255,226,170)', 'rgba(255,170,40,0.07)', 0.62);
}
let _c2; const C2 = () => _c2 || (_c2 = Object.assign(document.createElement('canvas'), { width: W, height: H }));
function shotD(t, tc) {
  const u = seg(tc, 3.55, 4.75), wk = Math.min(tc, 4.7);
  const x = lerp(840, 400, eio(Math.min(1, seg(tc, 3.55, 4.75)) ** 0.9));
  const wc = walkCycle(tc - 3.55, { period: 0.8, stride: 1.0, dir: 1, style: 'glide' });
  const AB = (Math.floor((tc - 3.55) / 0.4) % 2 === 0) ? P.moonwalk_A : P.moonwalk_B;
  const base = { ...AB, l1: wc.l1, l2: wc.l2, aR: AB.aR + wc.aR * 1.4, aL: AB.aL + wc.aL * 1.4, tail: 9 * Math.sin(tc * 14), face: 'smug_closed', x: 0, blink: 0 };
  const keys = [
    { t: 3.55, ...base },
    { t: 4.75, ease: 'snap', antic: 0.06, snap: 0.06, over: 0.08, settle: 0.12, ...P.moonwalk_A, l1: [6, 6, 0], l2: [-6, 8, 0], aR: 168, eR: 0, hR: 'point', aL: -30, eL: 14, face: 'smug_closed', tail: 6 },
  ];
  const pose = tc < 4.75 ? base : poseTrack(keys, tc);
  const z = 1 + 0.03 * seg(t, 3.55, 5.15), px = lerp(40, -40, seg(t, 3.55, 5.15));
  camT(z, 540, 900, px, 0, () => {
    kitchenFar(t); kitchenMid(t); fridgeDraw(0, t); lightA(t, 0);
    c.save(); c.fillStyle = 'rgba(0,0,0,0.28)'; c.beginPath(); c.ellipse(x, 1432, 70, 14, 0, 0, 7); c.fill(); c.restore();
    drawSteve(c, { X: tc < 4.75 ? x : 400, floor: 1425, s: 6.4, dir: 1 }, pose, { t });
    nearLayerA();
  });
  // dream grade: magenta/purple + scanlines + a tracking band
  grade('rgb(224,150,240)', 'rgba(150,30,170,0.28)', 0.7);
  c.save(); c.fillStyle = 'rgba(20,0,30,0.16)'; for (let y = 0; y < H; y += 6) c.fillRect(0, y, W, 2); c.restore();
  const by = ((t * 380) % (H + 200)) - 100; c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,170,255,0.10)'; c.fillRect(0, by, W, 46); c.restore();
  if (((t * 14) | 0) % 9 === 0) { c.save(); c.drawImage(cv, 0, 700, W, 40, 14, 700, W, 40); c.restore(); }
  // tiny PLAY tag
  c.save(); c.translate(54, 78); const bl = ((t * 2) | 0) % 2 === 0;
  box(0, 0, 128, 40, 'rgba(20,0,30,0.7)', 8, 0); c.fillStyle = '#ffd6ff'; for (const ox of [10, 26]) { c.beginPath(); c.moveTo(ox + 12, 10); c.lineTo(ox + 12, 30); c.lineTo(ox, 20); c.closePath(); c.fill(); }
  c.font = '600 20px Fredoka'; c.textBaseline = 'middle'; c.fillText('PLAY', 54, 21); if (bl) { c.fillStyle = '#ff4a6a'; c.beginPath(); c.arc(112, 20, 5, 0, 7); c.fill(); } c.restore();
}
function shotE(t, tc) {
  const bt = 5.45, wc = walkCycle(tc - 5.15, { period: 0.36, stride: 0.55, dir: -1, style: 'clumsy' });
  const walking = tc < bt;
  const xW = lerp(450, 326, seg(tc, 5.15, bt)), push = 22 * snapKey(tc, bt, { antic: 0, snap: 0.04, over: 0.1, settle: 0.2 });
  const wk = { ...P.walk_back_real, l1: wc.l1, l2: wc.l2, aR: 58 + wc.aR * 0.5, aL: -60 + wc.aL * 0.5, face: 'confused', x: 0, neck: 14 };
  const keys = [
    { t: 5.15, ...wk },
    { t: bt, ease: 'snap', antic: 0, snap: 0.04, over: 0.1, settle: 0.2, ...P.bonk, face: 'dazed' },
    { t: 5.62, ease: 'ease', dur: 0.3, ...P.dazed, face: 'dazed' },
  ];
  let pose = tc < bt ? wk : poseTrack(keys, tc);
  if (tc >= 5.62) { pose = { ...pose, lean: pose.lean + 3.5 * Math.sin((tc - 5.62) * 7), roll: 10 + 5 * Math.sin((tc - 5.62) * 9) }; }
  const [sx, sy] = shake(t, bt, 16, 0.14), z = 1 + 0.025 * seg(t, 5.15, 6.0), mugJ = t >= bt ? 0.28 * Math.exp(-(t - bt) * 7) * Math.sin((t - bt) * 40) : 0;
  const X = (tc < bt ? xW : 326 + push * 0.35) ;
  camT(z, 520, 960, sx, sy, () => {
    kitchenFar(t, { wallTop: '#6a5a58', wallBot: '#c9a47c', floorTop: '#7a5a42' });
    kitchenMid(t, { mugJ, mug: false }); fridgeDraw(0, t);
    // mug on a wall shelf near the frame
    box(290, 800, 250, 22, '#8d6a4c', 5, 6); c.save(); c.translate(400, 800); c.rotate(mugJ); box(-38, -74, 76, 74, '#f4f0ea', 14, 6); c.restore();
    c.save(); c.fillStyle = 'rgba(0,0,0,0.28)'; c.beginPath(); c.ellipse(X, 1432, 70, 14, 0, 0, 7); c.fill(); c.restore();
    drawSteve(c, { X, floor: 1425, s: 6.4, dir: 1 }, pose, { t });
    doorFrame();
  });
  grade('rgb(255,246,232)', null, 0.5);
  if (t >= bt && t < bt + 0.034) { c.save(); c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(0, 0, W, H); c.restore(); }
  // bonk burst
  const a = t - bt; if (a >= 0 && a < 0.28) { c.save(); c.translate(300, 1050); c.globalAlpha = 1 - a / 0.28; c.strokeStyle = '#fff2a0'; c.lineWidth = 10; c.lineCap = 'round'; for (let i = 0; i < 8; i++) { const an = -1.2 + i * 0.32, r0 = 60 + 150 * (a / 0.28); c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); c.lineTo(Math.cos(an) * (r0 + 40), Math.sin(an) * (r0 + 40)); c.stroke(); } c.restore(); }
}
const SHOTS = [[0, shotA], [1.10, shotB], [2.45, shotC], [3.55, shotD], [5.15, shotE]];

// ---------- captions (small, 1-3 words) ----------
function captions(t) {
  if (!WORDS) return;
  const ch = wordChunk(LINES, WORDS, t, 16); if (!ch) return;
  const age = t - ch.start, k = age < 0.1 ? 1.1 - 0.1 * cl(age / 0.1) : 1;
  c.save(); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = '600 56px Fredoka';
  const gap = 16, wd = ch.words.map(o => c.measureText(o.w).width), tw = wd.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
  c.translate(540, 1480); c.scale(k, k); let x = -tw / 2;
  ch.words.forEach((o, i) => { c.lineWidth = 11; c.strokeStyle = 'rgba(30,22,34,0.95)'; c.strokeText(o.w, x, 0); c.fillStyle = o.stress ? '#ffd84a' : '#fff'; c.fillText(o.w, x, 0); x += wd[i] + gap; });
  c.restore();
}
function render(t) {
  window.T_NOW = t; c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  let k = 0; while (k + 1 < SHOTS.length && SHOTS[k + 1][0] <= t) k++;
  c.save(); c.beginPath(); c.rect(0, 0, W, H); c.clip(); SHOTS[k][1](t, onTwos(t)); c.restore();
  captions(t);
}
window.render = render; window.DUR = DUR;
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  const w = await (await fetch('voice/step0/words.json')).json();
  WORDS = { l1: w['5101_l1.wav'], l2: w['5101_l2.wav'], l3: w['5101_l3.wav'] };
  render(0); window.READY = true;
})();
