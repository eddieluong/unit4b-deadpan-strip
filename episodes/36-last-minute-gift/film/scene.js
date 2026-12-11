// UNIT 4B · Tập 27 "My gift plan vs. me at 11:58 PM" — split screen, 1080x1920, 22 s, loop.
// LEFT = PLAN (warm living room), RIGHT = REALITY (petrol-station shop, cold). Steve is the only voice.
import { onTwos, snapKey, poseTrack, walkCycle, shake, wordChunk, ease } from './lib/motion.js';
import { drawSteve, POSES } from './lib/chibi/chibi_skin.js';
import { COL } from './lib/rig_v3.js';
import { drawClerk } from './lib/chibi/chibi_clerk.js';

const ZK = 1.05, YOFF = -150;   // review fix: characters ~25 % bigger in each half
const W = 1080, H = 1920, PW = 538, FLOOR = 1380, S = 7, INK = COL.ink, DUR = 22.0, CUT = 21.9;
const cv = document.getElementById('c'), c = cv.getContext('2d');
const lerp = (a, b, k) => a + (b - a) * k, cl = k => Math.max(0, Math.min(1, k)), seg = (t, a, b) => cl((t - a) / (b - a));
const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const eio = ease.inOut, eo = ease.out;
const C2 = () => Object.assign(document.createElement('canvas'), { width: PW, height: H });
const DK = C2(), dk = DK.getContext('2d');
let WORDS = null;
const LINES = [
  { id: 'l1', char: 'steve', t: 0.20, text: 'Okay. Two MINUTES.' },
  { id: 'l2', char: 'steve', t: 1.95, text: 'I had a PLAN this year.' },
  { id: 'l3', char: 'steve', t: 4.10, text: 'Chocolate? GONE.' },
  { id: 'l4', char: 'steve', t: 5.55, text: 'Gift cards? SOLD out.' },
  { id: 'l5', char: 'steve', t: 7.45, text: "No no no, I'm still SHOPPING!" },
  { id: 'l6', char: 'steve', t: 9.30, text: 'Candle. Candles are THOUGHTFUL.' },
  { id: 'l8', char: 'steve', t: 13.25, text: "Nailed it. Next year, I'm EARLY." },
];

// ---------- drawing helpers ----------
function box(x, y, w, h, fill, r = 6, lw = 6) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function poly(pts, fill, lw = 6) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fillStyle = fill; c.fill(); if (lw) { c.strokeStyle = INK; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } }
function glow(x, y, r, rgba, mode = 'screen') { c.save(); c.globalCompositeOperation = mode; const g = c.createRadialGradient(x, y, 4, x, y, r); g.addColorStop(0, rgba); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function text(s, x, y, size, fill, font = 'Fredoka', align = 'center', stroke = null, lw = 8) {
  c.save(); c.font = `600 ${size}px ${font}`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.strokeText(s, x, y); } c.fillStyle = fill; c.fillText(s, x, y); c.restore();
}
function withCam(cm, fn, dx = 0, dy = 0) {
  for (let it = 0; cm.lock && cm.lock.k > 0 && it < (cm.lock.n || 1); it++) {   // review: dry pass finds the head, then the camera follows it so margins hold (the real pass overdraws)
    const n0 = DBG.heads.length, i0 = DBG.items.length, r0 = DBG.rig.length;
    c.save(); c.translate(PW / 2 + dx, 960 + dy + YOFF); c.scale(cm.z * ZK, cm.z * ZK); c.translate(-cm.cx, -cm.cy); fn(); c.restore();
    const h = DBG.heads.slice(n0).find(q => q.kind === cm.lock.kind);
    if (h) { cm.hd = h; cm.cx = lerp(cm.cx, cm.cx + (h.x - cm.lock.x0 - PW / 2) / (cm.z * ZK), cm.lock.k); cm.cy = lerp(cm.cy, cm.cy + (h.y - (cm.lock.y0 === undefined ? h.y : cm.lock.y0)) / (cm.z * ZK), cm.lock.k); }
    DBG.heads.length = n0; DBG.items.length = i0; DBG.rig.length = r0;
  }
  c.save(); c.translate(PW / 2 + dx, 960 + dy + YOFF); c.scale(cm.z * ZK, cm.z * ZK); c.translate(-cm.cx, -cm.cy); fn(); c.restore();
}
function camAt(keys, t) {
  let i = 0; while (i + 1 < keys.length && keys[i + 1].t <= t) i++;
  const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)], k = a === b ? 0 : eio(cl((t - a.t) / (b.t - a.t)));
  return { cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k), z: lerp(a.z, b.z, k) };
}
// review: if an IK target is out of reach, slide the character along the floor so the hand really lands on it (dry run on a scratch canvas)
const SCR = document.createElement('canvas').getContext('2d');
function reachX(fn, cam, pose, o) {
  let best = 0, bw = 0;
  const ret = fn(SCR, cam, pose, { t: o.t, ikR: o.ikR, ikL: o.ikL }); if (!ret.sk) return 0;
  const G = ret.sk.G, d = cam.dir || 1;
  for (const [tg, sh, A] of [[o.ikR, G.shR, G.aR], [o.ikL, G.shL, G.aL]]) {
    if (!tg) continue;
    const shx = cam.X + d * sh[0] * G.ppu, shy = cam.floor - sh[1] * G.ppu, R = (G.C.UA + G.C.FA) * G.ppu * 0.985, dy = tg.y - shy, dxT = tg.x - shx;
    const w = Math.sqrt(Math.max(0, R * R - dy * dy)); if (Math.abs(dxT) <= w) continue;
    const sft = dxT - Math.sign(dxT) * w; if (Math.abs(sft) > Math.abs(best)) best = sft;
  }
  return Math.max(-160, Math.min(160, best));
}
function shadow(x, w = 120) { c.save(); c.fillStyle = 'rgba(0,0,0,0.30)'; c.beginPath(); c.ellipse(x, FLOOR + 8, w, 18, 0, 0, 7); c.fill(); c.restore(); }

// ---------- the candle (the same object in both panels) ----------
// ---- debug hook (review): screen-space boxes for heads / faces / things that may cover a face
const DBG = { heads: [], items: [], rig: [] }; window.DBG = DBG;
const scr = (x, y) => { const m = c.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; };
function dbgHead(kind, ret, cam, pose) {
  const m = c.getTransform(), k = Math.hypot(m.a, m.b);
  let q = 1; if (ret.rh && Math.abs(ret.rh.y) > 8 && ret.hand) q = Math.abs((cam.floor - ret.hand.y) / ret.rh.y); else if (ret.rh && Math.abs(ret.rh.x) > 8 && ret.hand) q = Math.abs((ret.hand.x - cam.X) / ret.rh.x);
  const hx = cam.X + (cam.dir || 1) * ret.head[0] * q, hy = cam.floor + ret.head[1] * q, [x, y] = scr(hx, hy), R = HEADR * q * ((pose && pose.hs) ? pose.hs / 1 : 1);
  DBG.heads.push({ kind, x, y, r: R * k, q, k });
  if (ret.sk) {   // rig data for rig_check.py: joints in screen px (y down), IK targets, floor line
    const G = ret.sk.G, d = cam.dir || 1, J = p => { const [px, py] = scr(cam.X + d * p[0] * q * G.C.K, cam.floor - p[1] * q * G.C.K); return [px, py]; };
    const W = p => J(p), arm = A => ({ sh: W(A.sh), E: W(A.E), W: W(A.W) });
    const leg = Lg => Lg ? ({ K: W(Lg.K), A: W(Lg.A), shoe: Lg.shoe.map(W) }) : null;
    const tg = o => o ? scr(o.x, o.y) : null;
    DBG.rig.push({ kind, dir: d, hx: x, hy: y, hr: R * k, aR: arm(G.aR), aL: arm(G.aL), l1: leg(G.g.L1), l2: leg(G.g.L2), H: W(G.H), S: W(G.S), Cn: W(G.Cn), floorY: scr(0, cam.floor)[1], tgR: tg(ret.sk.o.ikR), tgL: tg(ret.sk.o.ikL), lift: ret.sk.P.lift || 0, k, UA: G.C.UA * q * G.C.K * k, FA: G.C.FA * q * G.C.K * k });
  }
  for (const [n, p] of [['hand', ret.hand], ['handL', ret.handL]]) if (p) { const [px, py] = scr(p.x, p.y); DBG.items.push({ n: kind + '.' + n, x: px, y: py, r: 26 * k }); }
}
const HEADR = 23;
function dbgRect(n, x0, y0, x1, y1) { const a = scr(x0, y0), b = scr(x1, y0), d = scr(x0, y1), e = scr(x1, y1), xs = [a[0], b[0], d[0], e[0]], ys = [a[1], b[1], d[1], e[1]]; DBG.items.push({ n, x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2, r: 0, rect: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] }); }
function dbgItem(n, x, y, r) { const m = c.getTransform(), k = Math.hypot(m.a, m.b), [sx, sy] = scr(x, y); DBG.items.push({ n, x: sx, y: sy, r: r * k }); }
function candle(x, y, sc = 1, o = {}) {
  dbgItem(o.front || o.held ? "candle" : "candle.bg", x, y - 59 * sc, 40 * sc); if (o.held) dbgRect("held:candle", x - 26 * sc, y - 118 * sc, x + 26 * sc, y);
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(sc * (o.sx || 1), sc * (o.sy || 1));
  const w = 52, h = 118;
  box(-w / 2, -h, w, h, '#f0e2c0', 10, 6);
  c.fillStyle = '#2f7d5a'; c.fillRect(-w / 2 + 3, -h * 0.62, w - 6, 22); c.fillStyle = '#e0b84a'; c.fillRect(-w / 2 + 3, -h * 0.62 + 8, w - 6, 6);
  c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(-w / 2 + 8, -h + 12, 6, 44);
  c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -h); c.lineTo(0, -h - 16); c.stroke();
  if (o.sticker !== false) { c.save(); c.translate(6, -h * 0.26); c.rotate(-0.12); box(-27, -14, 56, 30, '#fff3a8', 3, 3); text('$3.99', 1, 1, 17, INK); c.restore(); }
  if (o.dust) { c.save(); c.beginPath(); c.roundRect(-w / 2, -h, w, h, 10); c.clip(); c.fillStyle = 'rgba(160,160,150,0.42)'; c.fillRect(-w / 2, -h, w, h * 0.4); c.fillStyle = 'rgba(190,190,180,0.35)'; c.fillRect(-w / 2, -h, w, 14);
    c.strokeStyle = 'rgba(210,210,205,0.6)'; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-w / 2, -h); c.lineTo(-w / 2 + 14 + i * 9, -h + 40 + i * 6); c.stroke(); } c.restore(); }
  c.restore();
}

// =====================================================================================================
//  LEFT PANEL — the plan (warm living room)
// =====================================================================================================
const LTAB = { x0: 290, top: 1150 };
function homeLeftFar(t) {
  let g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#7a4a3c'); g.addColorStop(1, '#d99a68'); c.fillStyle = g; c.fillRect(-300, -300, PW + 600, FLOOR + 300);
  for (let x = -100; x < PW + 100; x += 70) { c.fillStyle = 'rgba(255,220,170,0.06)'; c.fillRect(x, 0, 34, FLOOR); }
  // window with falling snow (right half, above the table)
  const wx = 316, wy = 330, ww = 200, wh = 430;
  c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip();
  g = c.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#16214a'); g.addColorStop(1, '#3a4d86'); c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
  c.fillStyle = '#10152b'; for (let i = 0; i < 5; i++) c.fillRect(wx + i * 44 - 6, wy + wh - 110 - hash(i + 2) * 90, 40, 220);
  c.fillStyle = '#ffd27a'; for (let i = 0; i < 12; i++) if (hash(i * 3 + 1) > 0.4) c.fillRect(wx + 10 + (i % 5) * 40, wy + wh - 100 + Math.floor(i / 5) * 30, 8, 11);
  c.fillStyle = '#fff'; for (let i = 0; i < 34; i++) { const sp = 40 + hash(i) * 60, x = wx + ((hash(i + 9) * ww + t * 14 * (hash(i + 4) - 0.5)) % ww + ww) % ww, y = wy + ((hash(i + 5) * wh + t * sp) % wh); c.beginPath(); c.arc(x, y, 2 + hash(i + 7) * 3, 0, 7); c.fill(); }
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 9; c.strokeRect(wx, wy, ww, wh); c.lineWidth = 6; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh * 0.5); c.lineTo(wx + ww, wy + wh * 0.5); c.stroke();
  box(wx - 18, wy + wh, ww + 36, 22, '#e3cfa8', 6, 6);
  // wall garland
  c.strokeStyle = '#2f6a45'; c.lineWidth = 12; c.beginPath(); c.moveTo(-20, 250); c.quadraticCurveTo(140, 330, 300, 250); c.quadraticCurveTo(400, 200, 560, 270); c.stroke();
  for (let i = 0; i < 9; i++) { const x = i * 62, y = 250 + 58 * Math.sin(i * 0.35 + 0.2); c.fillStyle = (Math.floor(t * 2.5 + i) % 3 === 0) ? '#fff2a0' : ['#e85a4f', '#ffd84a', '#7ad0ff'][i % 3]; c.beginPath(); c.arc(x, y + 14, 9, 0, 7); c.fill(); }
  // tree (left)
  c.save(); c.translate(86, FLOOR);
  box(-14, -80, 28, 80, '#6b4a30', 4, 6);
  for (let i = 0; i < 4; i++) poly([[-130 + i * 22, -70 - i * 150], [130 - i * 22, -70 - i * 150], [0, -250 - i * 150]], i % 2 ? '#2f7d4a' : '#256b3e', 7);
  for (let i = 0; i < 12; i++) { const yy = -120 - (i % 6) * 90, xx = ((i * 53) % 150) - 75 * (1 - (6 - ((i % 6) + 1)) / 6 * 0.2); c.fillStyle = (Math.floor(t * 3 + i) % 4 === 0) ? '#fff6b0' : ['#e85a4f', '#ffd84a', '#7ad0ff', '#fff'][i % 4]; c.beginPath(); c.arc(xx * (1 - (-yy - 100) / 700), yy, 9, 0, 7); c.fill(); }
  c.fillStyle = '#ffe36a'; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 12 : 26, an = k * Math.PI / 5 - Math.PI / 2; c.lineTo(Math.cos(an) * r, -750 + Math.sin(an) * r); } c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  c.restore();
  // floor
  g = c.createLinearGradient(0, FLOOR, 0, H); g.addColorStop(0, '#7c5236'); g.addColorStop(1, '#3a261a'); c.fillStyle = g; c.fillRect(-300, FLOOR, PW + 600, H - FLOOR + 300);
  c.strokeStyle = 'rgba(30,18,10,0.45)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const y = FLOOR + 30 + i * i * 7 + i * 24; c.beginPath(); c.moveTo(-100, y); c.lineTo(PW + 100, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(-100, FLOOR); c.lineTo(PW + 100, FLOOR); c.stroke();
  // presents under the tree
  box(40, FLOOR - 56, 70, 56, '#d94f4f', 4, 5); box(100, FLOOR - 40, 54, 40, '#4f8fd9', 4, 5);
}
function giftBox(x, base, lid) {   // x = center, base y
  const w = 124, h = 150; dbgRect('gift:box', x - w / 2 - 6, base - h - 56, x + w / 2 + 6, base);
  box(x - w / 2, base - h, w, h, '#e0505a', 6, 6);
  c.fillStyle = '#ffe27a'; c.fillRect(x - 8, base - h, 16, h); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x - 8, base - h, 16, h);
  if (lid.nolid) { c.fillStyle = '#4a1219'; c.beginPath(); c.ellipse(x, base - h, w / 2 - 6, 9, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); return; }
  if (lid.open > 0.02) {   // candle visible in the open box
    if (!lid.hide) candle(x, base - h + 24, 1.0, { sticker: true });
    c.save(); c.translate(x, base - h - 70 * lid.open); c.rotate(-0.26 * lid.open + 0.0);
    box(-w / 2 - 6, -20, w + 12, 24, '#c83f4a', 5, 6); c.fillStyle = '#ffe27a'; c.fillRect(-8, -20, 16, 24); c.restore();
  } else {
    box(x - w / 2 - 6, base - h - 20, w + 12, 24, '#c83f4a', 5, 6); c.fillStyle = '#ffe27a'; c.fillRect(x - 8, base - h - 20, 16, 24);
    // bow
    c.fillStyle = '#ffd04a'; c.strokeStyle = INK; c.lineWidth = 4; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(x + sx * 20, base - h - 34, 20, 13, sx * 0.4, 0, 7); c.fill(); c.stroke(); }
    c.beginPath(); c.arc(x, base - h - 30, 9, 0, 7); c.fill(); c.stroke();
  }
}
function giftBag(x, base) {
  dbgRect('gift:bag', x - 78, base - 214, x + 78, base);
  box(x - 78, base - 150, 156, 150, '#4aa38a', 6, 6); c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - 70, base - 142, 22, 134);
  c.strokeStyle = '#ffe27a'; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 36, base - 150); c.quadraticCurveTo(x - 36, base - 214, x, base - 214); c.quadraticCurveTo(x + 36, base - 214, x + 36, base - 150); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x, base - 90, 20, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke();
  c.fillStyle = '#e0505a'; c.beginPath(); c.moveTo(x, base - 80); c.bezierCurveTo(x - 26, base - 108, x - 8, base - 118, x, base - 98); c.bezierCurveTo(x + 8, base - 118, x + 26, base - 108, x, base - 80); c.fill();
}
function clipboard(ticks) {
  const x = 458, y = 900 + DY, w = 148, h = 212; dbgRect('gift:clip', x - w / 2, y - 8, x + w / 2, y + h);
  c.save(); c.translate(x, y + h); c.rotate(-0.05); c.translate(-x, -(y + h));
  box(x - w / 2, y, w, h, '#b78a55', 8, 6); box(x - w / 2 + 12, y + 22, w - 24, h - 34, '#fffdf2', 3, 3); box(x - 28, y - 8, 56, 22, '#8c8c96', 6, 4);
  text('GIFTS', x, y + 46, 26, INK, 'Patrick Hand'); c.strokeStyle = INK; c.lineWidth = 2;
  [['Nana', 0], ['Penny', 1]].forEach(([n, i]) => { text(n, x - 38, y + 90 + i * 46, 30, INK, 'Patrick Hand', 'left'); c.beginPath(); c.moveTo(x - 46, y + 106 + i * 46); c.lineTo(x + 56, y + 106 + i * 46); c.stroke(); });
  ticks.forEach((k, i) => { if (k <= 0) return; c.save(); c.strokeStyle = '#1f9a4f'; c.lineWidth = 8; c.lineCap = 'round'; c.lineJoin = 'round'; const tx = x + 38, ty = y + 92 + i * 46; c.beginPath(); c.moveTo(tx - 16, ty - 2); c.lineTo(tx - 4 + 10 * Math.min(1, k * 2) - 10, ty + 14 * Math.min(1, k * 2)); if (k > 0.5) c.lineTo(tx - 4 + 28 * ((k - 0.5) * 2), ty + 14 - 34 * ((k - 0.5) * 2)); c.stroke(); c.restore(); });
  c.restore();
}
function mug(x, y, steam = true, t = 0, held = false) {
  if (held) dbgRect('held:mug', x - 30, y - 62, x + 64, y);
  box(x - 30, y - 62, 60, 62, '#f4f0ea', 14, 6); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.arc(x + 34, y - 32, 15, -1.2, 1.2); c.stroke(); c.fillStyle = '#6b3f26'; c.fillRect(x - 24, y - 58, 48, 8);
  if (steam) { c.save(); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 5; c.lineCap = 'round'; for (let i = 0; i < 2; i++) { c.beginPath(); const sx = x - 10 + i * 20; c.moveTo(sx, y - 72); c.bezierCurveTo(sx - 10, y - 90 - 4 * Math.sin(t * 4 + i), sx + 10, y - 104, sx, y - 124 + 4 * Math.sin(t * 3)); c.stroke(); } c.restore(); }
}
function table(x0, x1, top) {
  dbgRect('solid:table', x0, top + 24, x1, top + 70);
  box(x0, top, x1 - x0, 32, '#9a6a44', 6, 7); box(x0 + 14, top + 32, x1 - x0 - 28, 36, '#7d5434', 4, 5);
  box(x0 + 26, top + 68, 34, FLOOR - top - 68, '#7d5434', 4, 6); box(x1 - 60, top + 68, 34, FLOOR - top - 68, '#7d5434', 4, 6);
  c.fillStyle = '#c63d3d'; c.fillRect(x0 + 4, top - 2, x1 - x0 - 8, 8);   // runner
}
const sideShift = (t, a, b, h = 0) => lerp(a, b, eio(seg(t, h, h + 1)));

// =====================================================================================================
//  LEFT Steve poses
// =====================================================================================================
const BASE = { lean: 0, neck: 0, turn: 0.45, l1: [3, 5, 0], l2: [-3, 5, 0], aR: 8, eR: 10, aL: -8, eL: 10, hR: 'relaxed', hL: 'relaxed', face: 'content', blink: 0 };
const mk = o => ({ ...BASE, ...o });
const blinkAt = (t, face, ofs = 0) => (/closed/.test(face) ? 0 : (((t / 1.31 + 0.37 + ofs) % 1) < 0.07 ? 1 : 0));
const DY = 125, LTAB_TOP = 1150 + DY;
const boxX = 430, bagX0 = 340, GS = 0.55;   // gift props scale about their base: the whole face stays clear
const gy = y => LTAB_TOP + (y - LTAB_TOP) * GS;
function gs(x, base, fn) { c.save(); c.translate(x, base); c.scale(GS, GS); c.translate(-x, -base); fn(); c.restore(); }
const clipPt = (ix, iy) => [458 + (ix - 458) * GS, LTAB_TOP + (iy - (900 + DY + 212)) * GS];

// ---------- the punch, shared by both halves: the candle pops out and lands, then both heads snap across the split ----------
const PUNCH_T = 16.6, SNAP_T = 17.2, LAND_T = PUNCH_T + 0.4;
const ZPUSH = 0.78;
const HOLD = { x: 318, y: 912 }, HOFF = 34;   // x,y = wrist; the candle is gripped by its inner edge and sits HOFF px outward;   // panel-screen px of the held candle's centre in the left panel (the right panel mirrors x): >= 60 px from the split line, beside the face
const holdK = tc => eio(seg(tc, PUNCH_T, LAND_T)) - eio(seg(tc, 18.25, 18.65));
// the candle pops out, lands in the hand beside the face, is carried back to the table at 18.4-18.9
function holdApply(S, cm, tc) {
  const h = S.hold; if (!h || tc < PUNCH_T) return;
  const wx = cm.cx + (h.sx - PW / 2) / (cm.z * ZK), wy = cm.cy + (h.sy - 960 - YOFF) / (cm.z * ZK), k = h.k;   // target is held relative to the head (previous lock pass) so it cannot make the camera chase it
  
  const base = tc < 18.25 ? h.rest : h.back;
  if (k > 0.0005) { S.ikR = { x: lerp(base[0], wx, k), y: lerp(base[1], wy, k), bend: -1 }; S.pose = { ...S.pose, hR: 'grip' }; }
  const cd = candleArc(tc, h.rest[0], h.rest[1] + 59, wx + (h.px ? -HOFF : HOFF), wy + 59 * 1.95, 1.0, 1.95, 200, h.bias);
  if (tc < LAND_T) { S.cand = cd; S.hc = null; }
  else if (k > 0.0005) { S.cand = null; S.hc = { sc: lerp(1, 1.95, 1 - eio(seg(tc, 18.25, 18.65))), sx: cd.sx, sy: cd.sy }; }
  else { S.hc = null; S.cand = { x: h.back[0], y: LTAB_TOP, sc: 1, sx: 1, sy: 1, rot: 0 }; }
}
function candleArc(tc, x0, y0, x1, y1, sc0, sc1, peak = 250, bias = 0) {
  const p = cl((tc - PUNCH_T) / 0.4), e = eo(p), u = Math.max(0, tc - (PUNCH_T + 0.4));
  const sq = p >= 1 ? 1 - 0.16 * Math.exp(-u * 11) * Math.cos(u * 28) : 1 + 0.12 * Math.sin(Math.PI * p);
  return { x: lerp(x0, x1, e) + bias * Math.sin(Math.PI * p), y: lerp(y0, y1, e * e * (3 - 2 * e)) - peak * Math.sin(Math.PI * p), sc: lerp(sc0, sc1, e), sx: 1 / Math.sqrt(sq), sy: sq, rot: 0.5 * Math.sin(Math.PI * p) * (p < 1 ? 1 : 0) };
}
function punchPose(tc) {
  const pz = { hs: 1 };
  const k = poseTrack([
    { t: PUNCH_T, ...mk({ lean: 10, neck: 3, turn: 0.5, face: 'smug', ...pz }) },
    { t: PUNCH_T + 0.06, ease: 'snap', antic: 0.03, snap: 0.05, over: 0.06, settle: 0.1, ...mk({ lean: 6, neck: 2, turn: 0.5, face: 'blank', ...pz }) },
    { t: SNAP_T, ease: 'snap', antic: 0.04, snap: 0.05, over: 0.02, settle: 0.08, ...mk({ lean: 6, neck: -2, turn: 0.8, face: 'blank', hs: 1.05 }) },
    { t: 18.4, ease: 'ease', dur: 0.4, ...mk({ lean: 2, neck: -1, turn: 0.6, face: 'deadpan', hs: 1 }) }], tc);
  k.gaze = tc < SNAP_T + 0.04 ? [1.0, 2.2] : tc < 18.4 ? [3.4, 0] : [1.2, 0]; k.blink = 0; return k;
}
function lidFly(tc, x0, y0) {   // the box lid is flung out of the half, away from every face
  const lk = cl((tc - PUNCH_T) / 0.42); if (tc < PUNCH_T || lk >= 1) return null;
  return { x: x0 + 360 * lk, y: y0 + (-300 * lk + 640 * lk * lk), rot: 0.1 + 5 * lk };
}
function lidDraw(L, w = 124) { dbgItem("lid", L.x, L.y - 8, 70); c.save(); c.translate(L.x, L.y); c.rotate(L.rot); box(-w / 2 - 6, -20, w + 12, 24, '#c83f4a', 5, 6); c.fillStyle = '#ffe27a'; c.fillRect(-8, -20, 16, 24); c.restore(); }
function leftState(t) {
  const tc = onTwos(t);
  const o = { dir: 1, X: 225, pose: null, ikR: null, ikL: null, prop: null, bag: { x: bagX0, lift: 0 }, boxX, lid: { open: 0 }, ticks: [0, 0], mug: { x: 520, y: LTAB_TOP }, notes: false, pen: false };
  const sway = 2.2 * Math.sin(tc * 2.1);
  let k;
  if (tc < 1.7) {                                    // wrap: tying the bow
    const wob = Math.sin(tc * Math.PI * 6), wob2 = Math.cos(tc * Math.PI * 6);
    o.pose = mk({ lean: 16, neck: 4, turn: 0.55, face: 'content', hR: 'grip', hL: 'grip' });
    o.ikR = { x: boxX + 8 + 9 * wob, y: gy(LTAB_TOP - 186) + 6 * wob2, bend: -1 }; o.ikL = { x: boxX - 22 - 7 * wob2, y: gy(LTAB_TOP - 180) + 5 * wob, bend: -1 };
  } else if (tc < 3.5) {                             // tick the list
    const k1 = seg(tc, 1.95, 2.35), k2 = seg(tc, 2.6, 3.0); o.ticks = [k1, k2];
    const tgt = tc < 2.5 ? clipPt(492, 992 + DY) : clipPt(492, 1038 + DY); const dip = (tc >= 1.95 && tc < 2.35) || (tc >= 2.6 && tc < 3.0) ? 10 * Math.sin(((tc < 2.5 ? (tc - 1.95) / 0.4 : (tc - 2.6) / 0.4)) * Math.PI) : 0;
    o.pose = mk({ lean: 8, neck: 2, turn: 0.6, face: 'smug', hR: 'grip', aL: 6, eL: 14 });
    o.ikR = { x: tgt[0] - 6, y: tgt[1] - dip, bend: -1 }; o.pen = true;
  } else if (tc < 6.4) {                             // pat the box, straighten the bow
    const pat = tc >= 3.7 && tc < 4.4 ? (Math.floor((tc - 3.7) * 6) % 2 ? 0 : 1) : 0, bow = tc >= 5.0 && tc < 5.6;
    o.ticks = [1, 1];
    if (tc < 4.4) { o.pose = mk({ lean: 10, neck: 2, turn: 0.55, face: 'smug', hR: 'open' }); o.ikR = { x: boxX + 6, y: gy(LTAB_TOP - 190) - 14 * pat, bend: -1 }; }
    else if (tc < 5.0) { o.pose = mk({ lean: 2 + sway, neck: -2, turn: 0.4, face: 'smug', aR: 8, eR: 10 }); }
    else if (tc < 5.6) { o.pose = mk({ lean: 14, neck: 3, turn: 0.55, face: 'smug', hR: 'point' }); o.ikR = { x: boxX + 26 + 6 * Math.sin(tc * 20), y: gy(LTAB_TOP - 186), bend: -1 }; }
    else o.pose = mk({ lean: 1 + sway, neck: -1, turn: 0.4, face: 'content' });
  } else if (tc < 9.7) {                             // cocoa sip
    o.ticks = [1, 1];
    const mx = 520, my = LTAB_TOP - 31;
    const up = eio(seg(tc, 6.9, 7.45)) - eio(seg(tc, 8.55, 9.15));
    const hx = lerp(mx, 282, up), hy = lerp(my, 905, up);
    o.pose = mk({ lean: lerp(12, 2, up), neck: lerp(2, -6, up), turn: 0.5, face: up > 0.9 ? 'content_closed' : 'content', hR: 'grip' });
    o.ikR = { x: hx, y: hy, bend: -1 }; o.mug = { inHand: true, s: 1 + 0.6 * up };
    if (tc < 6.6) o.pose = mk({ lean: 12, neck: 2, turn: 0.5, face: 'content', hR: 'grip' });
  } else if (tc < 11.7) {                            // happy idle, humming
    o.ticks = [1, 1]; o.notes = true;
    o.pose = mk({ lean: 1 + sway, neck: 1 + 1.2 * Math.sin(tc * 3.2), turn: 0.45 + 0.04 * Math.sin(tc * 1.1), face: 'content', aR: 8 + 5 * Math.sin(tc * 3), tail: 4 * Math.sin(tc * 3) });
  } else if (tc < 13.25) {                           // slide the box into the bag
    o.ticks = [1, 1];
    const k = eio(seg(tc, 11.95, 12.75)); o.boxX = lerp(boxX, bagX0, k);
    o.pose = mk({ lean: 14, neck: 3, turn: 0.55, face: 'smug', hR: 'open' });
    o.ikR = { x: o.boxX + 62 * GS + 6, y: gy(LTAB_TOP - 70) - 24 * Math.sin(k * Math.PI), bend: -1 };
    if (tc < 11.95) { o.pose = mk({ lean: 1 + sway, turn: 0.45, face: 'content' }); o.ikR = null; }
    if (tc >= 12.85) { o.ikR = null; o.pose = mk({ lean: 2, turn: 0.45, face: 'smug', aR: 8 }); }
  } else if (tc < 16.6) {                            // both set the gift down
    o.ticks = [1, 1]; o.boxX = bagX0;
    const lift = tc < 13.65 ? Math.sin(seg(tc, 13.25, 13.65) * Math.PI) : 0;
    const bx = tc < 13.25 ? bagX0 : lerp(bagX0, 410, eio(seg(tc, 13.25, 13.6)));
    o.bag = { x: bx, lift: 26 * lift }; o.boxX = bx;
    if (tc < 13.65) {
      o.pose = mk({ lean: 14, neck: 3, turn: 0.5, face: 'smug', hR: 'grip' }); o.ikR = { x: bx + 64 * GS + 6, y: gy(LTAB_TOP - 100) - o.bag.lift, bend: -1 };
    } else o.pose = mk({ lean: 2 + 0.6 * Math.sin(tc * 2), neck: -2, turn: 0.35, face: 'smug', aR: 8, tail: 2 * Math.sin(tc * 2.4) });
    o.bag.x = bx;
  } else {                                           // the punch and after
    o.ticks = [1, 1]; o.boxX = 410; o.bag = { x: 410, lift: 0 };
    o.lid = { open: 1, hide: true, nolid: true };
    o.lidFly = lidFly(tc, 410, gy(1080));
    o.hold = { k: holdK(tc), rest: [410, LTAB_TOP - 150 * GS + 10 - 59], back: [470, LTAB_TOP - 59], sx: HOLD.x, sy: HOLD.y, bias: 140, px: 0, dxo: HOLD.x - 223 };
    if (tc < 19.2) {
      o.pose = punchPose(tc);
    }
    else {                                           // sip like nothing happened
      const up = eio(seg(tc, 19.3, 19.85)) - eio(seg(tc, 21.2, 21.8));
      const hx = lerp(520, 282, up), hy = lerp(LTAB_TOP - 31, 905, up);
      o.pose = mk({ lean: lerp(12, 2, up), neck: lerp(2, -6, up), turn: 0.5, face: 'content', hR: 'grip' }); o.ikR = { x: hx, y: hy, bend: -1 }; o.mug = { inHand: true, s: 1 + 0.6 * up };
    }
  }
  if (o.pose && o.pose.blink === 0 && !/closed|deadpan/.test(o.pose.face)) o.pose.blink = blinkAt(tc, o.pose.face);
  return o;
}
function drawLeft(t) {
  const L = leftState(t), tc = onTwos(t);
  const pk = eio(seg(t, 16.35, 16.95)) - eio(seg(t, 18.4, 18.9)), cm = { cx: lerp(272 + 4 * seg(t, 0, 16), 300, pk), cy: lerp(960, 975, pk), z: lerp(1 + 0.03 * seg(t, 0, 16), ZPUSH, pk) }; cm.lock = { kind: 'steveL', x0: -59 * pk, k: 0.97, n: t > 16.2 ? 6 : 1 };
  withCam(cm, () => {
    homeLeftFar(t);
    glow(270, 900, 520, 'rgba(255,170,80,0.28)');
    holdApply(L, cm, tc);
    // Steve first (table is in front of his hips)
    L.X = 225 + reachX(drawSteve, { X: 225, floor: FLOOR, s: S, dir: 1 }, L.pose, { t, ikR: L.ikR, ikL: L.ikL }); shadow(L.X, 110);
    const props = wp => {
      if (L.pen) { c.save(); c.translate(wp.x, wp.y); c.rotate(0.5); c.fillStyle = '#d83a3a'; c.fillRect(-4, -4, 8, 54); c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(-4, -4, 8, 54); c.restore(); }
      if (L.mug.inHand) { { const u = (L.mug.s - 1) / 0.6; c.save(); c.translate(wp.x, wp.y); c.rotate(-0.3 * u); c.scale(L.mug.s, L.mug.s); c.translate(-wp.x - 46 * u, -wp.y); mug(wp.x, wp.y + 31, false, t, true); c.restore(); } }
      if (L.hc) candle(wp.x + HOFF, wp.y + 59 * L.hc.sc, L.hc.sc, { held: true, sx: L.hc.sx, sy: L.hc.sy });
    };
    dbgHead('steveL', drawSteve(c, { X: L.X, floor: FLOOR, s: S, dir: 1 }, L.pose, { t, ikR: L.ikR, ikL: L.ikL, propR: props }), { X: L.X, floor: FLOOR, dir: 1 });
    table(LTAB.x0 - 6, PW + 40, LTAB_TOP);
    c.save(); c.translate(458, LTAB_TOP); c.scale(GS, GS); c.translate(-458, -(1112 + DY)); clipboard(L.ticks); c.restore();
    if (!L.mug.inHand && !L.mug.hide) mug(L.mug.x, LTAB_TOP, true, t);
    gs(L.bag.x, LTAB_TOP - L.bag.lift, () => giftBag(L.bag.x, LTAB_TOP - L.bag.lift + 0));
    // box sits above the table; once in the bag the bag front covers its lower half (drawn before bag at x==bag)
    c.save();
    const bx = L.boxX, inBag = Math.abs(bx - L.bag.x) < 4;
    if (!inBag || tc < 12.8) { gs(bx, LTAB_TOP, () => giftBox(bx, LTAB_TOP, L.lid)); } else { c.restore(); c.save(); gs(L.bag.x, LTAB_TOP - L.bag.lift, () => giftBox(L.bag.x, LTAB_TOP - L.bag.lift - 76, L.lid)); c.restore(); c.save(); gs(L.bag.x, LTAB_TOP - L.bag.lift, () => redrawBagFront(L.bag.x, LTAB_TOP - L.bag.lift)); }
    c.restore();
    if (L.lidFly) lidDraw(L.lidFly);
    if (L.cand) candle(L.cand.x, L.cand.y, L.cand.sc, { sx: L.cand.sx, sy: L.cand.sy, rot: L.cand.rot, front: true });
    // snowflakes in front (blurred)
    c.save(); c.filter = 'blur(3px)'; c.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 9; i++) { const x = (hash(i) * 600 - 30 + 20 * Math.sin(t * 0.8 + i)) , y = (hash(i + 3) * 2100 + t * (70 + 40 * hash(i + 2))) % 2100 - 100; c.beginPath(); c.arc(x, y, 5 + hash(i + 1) * 7, 0, 7); c.fill(); } c.restore();
    if (L.notes) for (let i = 0; i < 3; i++) { const a = (t * 0.7 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(a * Math.PI); text('♪', 300 + i * 40 + 18 * Math.sin(t * 2 + i), 640 - a * 140, 44, '#fff2c0', 'Fredoka', 'center', INK, 6); c.restore(); }
    // warm vignette dark near
    c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(30,14,8,0.85)'; c.fillRect(-60, 1810, PW + 120, 400); c.restore();
  });
  // warm grade
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(255,226,190)'; c.fillRect(0, 0, PW, H); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(255,150,60,0.07)'; c.fillRect(0, 0, PW, H); c.restore();
  vignette(0.5);
}
function redrawBagFront(x, base) {   // front half of the bag on top of the box
  c.save(); c.beginPath(); c.rect(x - 90, base - 130, 180, 140); c.clip(); giftBag(x, base); c.restore();
}
function vignette(a) { c.save(); const g = c.createRadialGradient(PW / 2, 940, 260, PW / 2, 960, 1100); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(8,4,10,${a})`); c.fillStyle = g; c.fillRect(0, 0, PW, H); c.restore(); }

// =====================================================================================================
//  RIGHT PANEL — reality: the petrol-station shop (world x: door -120 … counter 2300)
// =====================================================================================================
const FX = [1300, 1500, 1700, 1900, 2100];                 // ceiling lights; 2100 over the counter, 1300 over the candle
const OFF = { 2100: 7.6, 1900: 8.0, 1700: 8.4, 1500: 8.8 };  // the clerk kills them one by one
const CAND = { x: 1300, base: 1210 }, CHOC = { x0: 1470, x1: 1680 }, RACK = 1790, CNT = { x0: 2000, x1: 2300, top: 1130 }, CLERK_X = 2200, SWITCH = { x: 2062, y: 900 };
function lightOn(x, t) {
  if (x === 1300) return 1;
  const off = OFF[x]; let v = t < off ? 1 : 0;
  if (t >= off && t < off + 0.16) v = (Math.floor((t - off) * 30) % 2) ? 0.6 : 0.2;   // flicker, then dead
  if (t < off - 0.0) v = 1;
  if (t >= 11.95 && x >= 2100) v = Math.min(1, 0.3 + (Math.floor((t - 11.95) * 30) % 3 ? 1 : 0.4));   // counter lamp comes back (clunk)
  if (t >= 11.95 && x === 1900) v = t < 12.05 ? 0 : 0;
  return v;
}
const camKeys = [
  { t: 0.0, cx: 190, cy: 960, z: 1.0 }, { t: 1.25, cx: 1250, cy: 960, z: 1.0 }, { t: 2.2, cx: 1420, cy: 1000, z: 1.0 }, { t: 5.3, cx: 1410, cy: 1000, z: 1.0 },
  { t: 6.4, cx: 1690, cy: 1000, z: 1.0 }, { t: 7.3, cx: 1730, cy: 990, z: 1.0 }, { t: 7.6, cx: 1800, cy: 960, z: 0.78 }, { t: 8.95, cx: 1800, cy: 960, z: 0.78 },
  { t: 9.5, cx: 1440, cy: 960, z: 1.0 }, { t: 9.85, cx: 1458, cy: 960, z: 1.08 }, { t: 10.5, cx: 1462, cy: 960, z: 1.08 }, { t: 11.9, cx: 2025, cy: 1000, z: 1.05 }, { t: 13.2, cx: 2035, cy: 1000, z: 1.05 },
];
function storeBG(t, cx) {
  let g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#8fa6ad'); g.addColorStop(1, '#c9d8d6'); c.fillStyle = g; c.fillRect(cx - 900, -300, 1800, FLOOR + 300);
  // far gondolas (parallax layer): boxed products in cool colours
  for (let u = Math.floor((cx - 700) / 300); u < Math.floor((cx + 700) / 300) + 1; u++) {
    const x0 = u * 300; c.fillStyle = 'rgba(70,92,100,0.55)'; c.fillRect(x0 + 10, 560, 250, 820);
    for (let r = 0; r < 4; r++) { const y = 620 + r * 180; c.fillStyle = 'rgba(40,56,64,0.6)'; c.fillRect(x0 + 10, y + 140, 250, 12);
      for (let i = 0; i < 7; i++) { const hh = 70 + hash(u * 11 + r * 5 + i) * 60; c.fillStyle = ['#d94f4f', '#ffd84a', '#4f8fd9', '#e8e8e0', '#5bb07a', '#e08a3a'][Math.floor(hash(u * 3 + r * 7 + i * 2) * 6)]; c.globalAlpha = 0.75; c.fillRect(x0 + 20 + i * 34, y + 140 - hh, 28, hh); } c.globalAlpha = 1; }
  }
  // ceiling
  c.fillStyle = '#7e8e94'; c.fillRect(cx - 900, -300, 1800, 640); c.fillStyle = 'rgba(0,0,0,0.12)'; for (let x = Math.floor((cx - 900) / 120) * 120; x < cx + 900; x += 120) c.fillRect(x, 0, 4, 340);
  c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(cx - 900, 340); c.lineTo(cx + 900, 340); c.stroke();
}
function storeFloor(cx) {
  const g = c.createLinearGradient(0, FLOOR, 0, H); g.addColorStop(0, '#9cb0b0'); g.addColorStop(1, '#4a5a60'); c.fillStyle = g; c.fillRect(cx - 900, FLOOR, 1800, H - FLOOR + 300);
  c.strokeStyle = 'rgba(30,50,58,0.35)'; c.lineWidth = 4; for (let x = Math.floor((cx - 900) / 150) * 150; x < cx + 900; x += 150) { c.beginPath(); c.moveTo(x, FLOOR); c.lineTo(x - (x - cx) * 0.9, H + 100); c.stroke(); }
  for (let i = 0; i < 6; i++) { const y = FLOOR + 40 + i * i * 9 + i * 18; c.beginPath(); c.moveTo(cx - 900, y); c.lineTo(cx + 900, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(cx - 900, FLOOR); c.lineTo(cx + 900, FLOOR); c.stroke();
}
function door(th) {   // glass door at x -120..40, hinge on its right edge; th = opening angle in degrees
  const x1 = 40, w = 150, y0 = 500, h = 880, a = th * Math.PI / 180, xf = x1 - w * Math.cos(a), f = 1 + 0.13 * Math.sin(a), yc = y0 + h / 2;
  c.fillStyle = '#0f1830'; c.fillRect(-130, y0 - 20, 190, h + 20);   // night outside
  glow(-40, 700, 260, 'rgba(255,90,60,0.35)'); text('24H', -48, 640, 54, '#ff6a50', 'Fredoka');
  box(-140, y0 - 30, 20, h + 30, '#78888e', 4, 7); box(40, y0 - 30, 20, h + 30, '#78888e', 4, 7);
  poly([[x1, y0], [xf, yc - h / 2 * f], [xf, yc + h / 2 * f], [x1, y0 + h]], 'rgba(200,225,235,0.55)', 8);
  c.save(); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(xf + 26 * Math.cos(a), yc - 60 * f); c.lineTo(xf + 26 * Math.cos(a), yc + 120 * f); c.stroke(); c.restore();
}
function chocUnit(t) {
  const x0 = CHOC.x0, x1 = CHOC.x1;
  box(x0, 760, x1 - x0, 620, '#6e8a96', 6, 7);
  box(x0 - 10, 650, x1 - x0 + 20, 96, '#7a3b2a', 6, 7); text('CHOCOLATE', (x0 + x1) / 2, 698, 44, '#ffe9c8', 'Fredoka');
  for (let i = 0; i < 4; i++) { const y = 800 + i * 150; c.fillStyle = '#2d3c44'; c.fillRect(x0 + 8, y + 112, x1 - x0 - 16, 14); c.fillStyle = 'rgba(255,255,255,0.1)'; c.fillRect(x0 + 8, y, x1 - x0 - 16, 112); }
  // empty: a crumpled wrapper and one swinging price tag
  c.fillStyle = '#b87a3a'; c.beginPath(); c.arc(x0 + 40, 1262, 13, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke();
  const sw = 0.5 * Math.sin((t - 4.1) * 7) * Math.exp(-Math.max(0, t - 4.1) * 1.6) * (t >= 4.1 ? 1 : 0) + 0.06 * Math.sin(t * 3);
  c.save(); c.translate(x0 + 120, 955); c.rotate(sw); c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -4); c.lineTo(0, 12); c.stroke(); box(-30, 10, 60, 40, '#fff6d0', 4, 4); text('$1.99', 0, 31, 22, INK); c.restore();
}
function endCap(t) {
  box(CAND.x - 78, 780, 156, 600, '#6e8a96', 6, 7); box(CAND.x - 70, 800, 140, 20, '#2d3c44', 3, 4); box(CAND.x - 76, CAND.base, 152, 16, '#2d3c44', 3, 5);
  box(CAND.x - 86, 700, 172, 70, '#7a3b2a', 6, 6); text('SEASONAL', CAND.x, 736, 32, '#ffe9c8');
  if (t < 9.55) candle(CAND.x, CAND.base, 0.95, { dust: true });
}
function rack(t) {
  c.fillStyle = '#4a5a60'; c.fillRect(RACK - 5, 720, 10, 660); box(RACK - 54, 1360, 108, 26, '#4a5a60', 4, 5);
  const rot = t > 6.28 ? 11 * (1 - Math.exp(-(t - 6.28) * 2.4)) : 0;
  for (let k = 0; k < 4; k++) {
    const ang = rot + k * Math.PI / 2, co = Math.cos(ang), cx = RACK + 54 * Math.sin(ang), w = 18 + 50 * Math.abs(co), front = co > 0;
    c.fillStyle = front ? '#cfd9dc' : '#9aa8ac'; c.strokeStyle = INK; c.lineWidth = 5; c.fillRect(cx - w / 2, 770, w, 540); c.strokeRect(cx - w / 2, 770, w, 540);
    if (front) for (let r = 0; r < 4; r++) { c.strokeStyle = 'rgba(42,34,48,0.5)'; c.lineWidth = 3; c.strokeRect(cx - w / 2 + 6, 790 + r * 128, w - 12, 100); }
  }
  box(RACK - 62, 690, 124, 56, '#3f7a5a', 6, 6); text('GIFT', RACK, 718, 30, '#ffe9c8');
}
function counter(t) {
  dbgRect('solid:counter', CNT.x0, CNT.top + 22, CNT.x1 + 40, FLOOR);
  box(CNT.x0, CNT.top, CNT.x1 - CNT.x0 + 40, 26, '#e6efee', 4, 7); box(CNT.x0 + 6, CNT.top + 26, CNT.x1 - CNT.x0 + 28, FLOOR - CNT.top - 26, '#4d6b73', 4, 7);
  c.fillStyle = '#3c5760'; for (let i = 0; i < 3; i++) c.fillRect(CNT.x0 + 30 + i * 100, CNT.top + 56, 76, 160);
  // scanner
  box(2072, CNT.top - 14, 90, 14, '#26303a', 3, 4);
}
function register(t) {
  box(2210, CNT.top - 80, 90, 80, '#38444c', 6, 6); box(2220, CNT.top - 150, 76, 60, '#1b2a30', 6, 5);
  const price = t >= 12.45; c.fillStyle = price ? '#7bffb0' : '#27533d'; c.font = '600 28px Fredoka'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(price ? '3.99' : '0.00', 2258, CNT.top - 120);
}
function switchPanel(t) {
  box(SWITCH.x - 36, SWITCH.y - 90, 72, 190, '#dfe9ea', 6, 6);
  [2100, 1900, 1700, 1500].forEach((fx, i) => { const off = t >= OFF[fx]; box(SWITCH.x - 12, SWITCH.y - 74 + i * 42, 24, 30, off ? '#9aa8ac' : '#fff', 3, 3); c.fillStyle = off ? '#3d3d44' : '#ffd84a'; c.fillRect(SWITCH.x - 8, SWITCH.y - 66 + i * 42 + (off ? 14 : 0), 16, 10); });
}
function lightsFixtures(t) {
  for (const fx of FX) { const v = lightOn(fx, t); box(fx - 70, 330, 140, 26, v > 0.5 ? '#f4ffff' : '#6b7c82', 4, 6); }
}
function darkness(cm, t, dx = 0) {
  dk.setTransform(1, 0, 0, 1, 0, 0); dk.clearRect(0, 0, PW, H); dk.globalCompositeOperation = 'source-over'; dk.fillStyle = 'rgba(8,14,28,0.76)'; dk.fillRect(0, 0, PW, H);
  dk.globalCompositeOperation = 'destination-out';
  const on = FX.reduce((s, x) => s + lightOn(x, t), 0) / FX.length; dk.fillStyle = `rgba(0,0,0,${0.74 * on})`; dk.fillRect(0, 0, PW, H);
  dk.setTransform(cm.z * ZK, 0, 0, cm.z * ZK, PW / 2 - cm.z * ZK * cm.cx + dx, 960 + YOFF - cm.z * ZK * cm.cy);
  for (const fx of FX) {
    const v = lightOn(fx, t); if (v <= 0.01) continue; const fl = (fx === 1300 && t > 9.0) ? 0.93 + 0.07 * Math.sin(t * 61) : 1;
    dk.save(); dk.translate(fx, 980); dk.scale(1, 2.2); const g = dk.createRadialGradient(0, 0, 10, 0, 0, 260); g.addColorStop(0, `rgba(0,0,0,${0.96 * v * fl})`); g.addColorStop(0.55, `rgba(0,0,0,${0.6 * v * fl})`); g.addColorStop(1, 'rgba(0,0,0,0)'); dk.fillStyle = g; dk.fillRect(-280, -520, 560, 1040); dk.restore();
  }
  dk.setTransform(1, 0, 0, 1, 0, 0); dk.globalCompositeOperation = 'source-over';
  c.drawImage(DK, 0, 0);
}
function cones(t) {   // visible light cones from lit fixtures
  for (const fx of FX) { const v = lightOn(fx, t); if (v <= 0.05) continue; c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.16 * v; const g = c.createLinearGradient(0, 356, 0, 1380); g.addColorStop(0, 'rgba(220,255,255,1)'); g.addColorStop(1, 'rgba(120,200,210,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(fx - 64, 356); c.lineTo(fx + 64, 356); c.lineTo(fx + 210, 1380); c.lineTo(fx - 210, 1380); c.closePath(); c.fill(); c.restore(); }
}

// ---------- Steve in the store ----------
const STAND = mk({ lean: 3, neck: -3, turn: 0.55, l1: [4, 6, 0], l2: [-4, 8, 0], aR: 6, eR: 14, aL: -4, eL: 12, face: 'annoyed' });
function runPose(tc, t0, face, per = 0.45, str = 0.55) {
  const wc = walkCycle(tc - t0, { period: per, stride: str, dir: 1, style: 'run' });
  return mk({ lean: 14, neck: -8, turn: 0.55, l1: wc.l1, l2: wc.l2, aR: 18 + wc.aR * 1.15, eR: 78, aL: 18 + wc.aL * 1.15, eL: 78, hR: 'grip', hL: 'grip', face, lift: 7 * Math.max(0, Math.sin(4 * Math.PI * wc.phase)), headY: -1.2 * Math.abs(Math.cos(2 * Math.PI * wc.phase)) });
}
function walkPose(tc, t0, face, per = 0.6, str = 0.5) {
  const wc = walkCycle(tc - t0, { period: per, stride: str, dir: 1, style: 'normal' });
  return mk({ lean: 5, neck: 0, turn: 0.55, l1: wc.l1, l2: wc.l2, aR: 8 + wc.aR, eR: 14 + wc.eR, aL: -4 + wc.aL, eL: 14 + wc.eL, face, bob: wc.bob });
}
function steveStore(t) {
  const tc = onTwos(t);
  const o = { X: 130, dir: 1, pose: STAND, ikR: null, ikL: null, candle: null };
  const sway = 0.7 * Math.sin(tc * 2.3);
  if (tc < 1.2) { o.X = 130 + 1100 * (tc / 1.25); o.pose = runPose(tc, 0, 'panic'); }
  else if (tc < 2.4) {
    o.X = 1230 + 170 * eo(seg(tc, 1.25, 1.95));
    o.pose = poseTrack([
      { t: 1.2, ...mk({ lean: 20, neck: -4, l1: [18, 34, 6], l2: [-22, 44, -22], aR: 50, eR: 70, aL: 30, eL: 70, hR: 'grip', hL: 'grip', face: 'panic', turn: 0.55 }) },
      { t: 1.25, ease: 'snap', antic: 0.03, snap: 0.05, over: 0.1, settle: 0.2, ...mk({ lean: -16, neck: 6, turn: 0.5, l1: [46, 20, 14], l2: [-26, 38, -26], aR: 78, eR: 8, aL: -62, eL: 8, hR: 'open', hL: 'open', face: 'annoyed', sq: 0.97 }) },
      { t: 1.8, ease: 'ease', dur: 0.4, ...STAND }], tc);
    o.skid = tc;
  } else if (tc < 4.05) {
    o.X = 1400;
    o.pose = poseTrack([{ t: 2.4, ...STAND }, { t: 2.8, ease: 'snap', antic: 0.06, snap: 0.05, over: 0.08, settle: 0.12, ...mk({ lean: -3, neck: -4, turn: 0.45, aR: 152, eR: 0, hR: 'point', aL: -10, eL: 20, face: 'annoyed' }) }, { t: 3.5, ease: 'ease', dur: 0.3, ...STAND }], tc);
    o.pose = { ...o.pose, lean: o.pose.lean + sway };
  } else if (tc < 5.45) {
    o.X = 1400; const sweep = tc >= 4.94 ? eio(seg(tc, 4.94, 5.2)) : 0;
    o.pose = poseTrack([{ t: 4.0, ...STAND, face: 'blank' }, { t: 4.12, ease: 'snap', antic: 0.05, snap: 0.05, over: 0.08, settle: 0.1, ...mk({ lean: 12, neck: 5, turn: 0.45, hR: 'open', aL: -10, eL: 20, face: 'surprise', l1: [10, 12, 0] }) }], tc);
    if (tc >= 4.12) o.ikR = { x: 1520 + 120 * sweep, y: 972, bend: -1 };
  } else if (tc < 6.2) {
    o.X = 1400 + 290 * eio(seg(tc, 5.45, 6.2)); o.pose = walkPose(tc, 5.45, 'annoyed');
  } else if (tc < 7.4) {
    o.X = 1690;
    o.pose = poseTrack([{ t: 6.15, ...STAND }, { t: 6.26, ease: 'snap', antic: 0.05, snap: 0.04, over: 0.08, settle: 0.1, ...mk({ lean: 10, neck: 4, turn: 0.45, hR: 'open', aL: -10, eL: 20, face: 'annoyed', l1: [10, 12, 0] }) }, { t: 6.9, ease: 'ease', dur: 0.3, ...STAND, face: 'annoyed' }], tc);
    if (tc >= 6.26 && tc < 6.85) o.ikR = { x: 1775, y: 1000, bend: -1 };
  } else if (tc < 9.0) {
    o.X = 1690; const w = 2 * Math.PI * 3.1, ph = tc - 7.45, big = seg(tc, 8.5, 8.8);
    const base = poseTrack([{ t: 7.4, ...STAND, face: 'panic' }, { t: 7.5, ease: 'snap', antic: 0.06, snap: 0.05, over: 0.08, settle: 0.12, ...mk({ lean: -2, neck: -4, turn: 0.3, aR: 128, eR: 20, hR: 'open', aL: 128, eL: 20, hL: 'open', face: 'panic', l1: [6, 10, 0], l2: [-6, 10, 0] }) }], tc);
    o.pose = { ...base, aR: 112 + 22 * Math.sin(w * ph), aL: 98 + 16 * Math.sin(w * ph + Math.PI), eR: 20 + 20 * Math.abs(Math.sin(w * ph)), eL: 20 + 20 * Math.abs(Math.cos(w * ph)), lean: -2 + 5 * Math.sin(w * ph * 0.5), neck: -4 + 6 * Math.sin(w * ph * 0.5 + 1), hs: 1 + 0.12 * big, l1: [6 + 4 * Math.sin(w * ph), 10, 0], l2: [-6 - 4 * Math.sin(w * ph), 10, 0] };
  } else if (tc < 9.5) {
    o.dir = -1; o.X = 1690 - 150 * eio(seg(tc, 9.0, 9.45)); o.pose = runPose(tc, 9.0, 'panic');
  } else if (tc < 10.5) {
    o.dir = -1; o.X = 1540;
    const k = poseTrack([
      { t: 9.45, ...mk({ lean: 14, neck: 2, turn: 0.55, hR: 'open', aL: 30, eL: 40, face: 'hopeful', l1: [20, 28, 0], l2: [-14, 20, -10] }) },
      { t: 9.55, ease: 'snap', antic: 0.04, snap: 0.04, over: 0.06, settle: 0.1, ...mk({ lean: 16, neck: 4, turn: 0.5, hR: 'grip', aL: 30, eL: 40, face: 'surprise', l1: [14, 18, 0], l2: [-10, 14, -4] }) },
      { t: 9.9, ease: 'snap', antic: 0.1, snap: 0.07, over: 0.1, settle: 0.14, ...mk({ lean: -6, neck: -6, turn: 0.45, hR: 'grip', aR: 140, eR: 6, aL: 40, eL: 30, hL: 'grip', face: 'relief', l1: [6, 6, 0], l2: [-5, 6, 0] }) }], tc);
    o.pose = k; if (tc >= 9.55 && tc < 9.9) o.ikR = { x: CAND.x + 3 - 40 * seg(tc, 9.6, 9.8), y: 1172 + 80 * seg(tc, 9.6, 9.8), bend: -1 };
    o.candle = tc < 9.55 ? 'shelf' : 'hand';
  } else if (tc < 11.95) {
    o.X = 1540 + 260 * eio(seg(tc, 10.5, 11.9)); o.pose = { ...walkPose(tc, 10.5, 'relief', 0.62, 0.5), aR: 70, eR: 75, hR: 'grip', face: tc < 11.4 ? 'relief' : 'sheepish' }; o.candle = 'hand';
  } else if (tc < 13.25) {
    o.X = 1800;
    const place = seg(tc, 12.0, 12.22), take = seg(tc, 13.0, 13.2);
    o.pose = poseTrack([{ t: 11.9, ...mk({ lean: 4, neck: 2, turn: 0.5, aR: 70, eR: 75, hR: 'grip', face: 'sheepish' }) }, { t: 12.0, ease: 'snap', antic: 0.05, snap: 0.05, over: 0.08, settle: 0.12, ...mk({ lean: 12, neck: 6, turn: 0.4, hR: 'grip', face: 'sheepish' }) },
      { t: 12.6, ease: 'ease', dur: 0.25, ...mk({ lean: 4, neck: 10, turn: 0.4, aR: 85, eR: 15, hR: 'open', face: 'sheepish' }) }, { t: 13.0, ease: 'snap', antic: 0.03, snap: 0.05, over: 0.08, settle: 0.1, ...mk({ lean: -8, neck: -2, turn: 0.45, hR: 'grip', face: 'sheepish' }) }], tc);
    if (tc >= 12.0 && tc < 12.6) o.ikR = { x: 2020, y: 1090, bend: -1 };
    if (tc >= 12.6) { const u = eio(seg(tc, 12.6, 13.0)); o.ikR = { x: lerp(2020, 2070, u), y: lerp(1090, 1115, u), bend: -1 }; }
    o.candle = tc < 12.0 ? 'hand' : tc < 13.0 ? 'counter' : 'bagHand';
  } else o.vis = false;
  return o;
}
function dustPuff(t0, x, t) {
  const a = t - t0; if (a < 0 || a > 0.7) return; const k = a / 0.7;
  c.save(); for (let i = 0; i < 6; i++) { c.globalAlpha = (1 - k) * 0.55; c.fillStyle = '#e8eeee'; c.beginPath(); c.arc(x - 30 - i * 26 * (0.4 + k), FLOOR - 10 - 24 * k - i * 3, 18 + 26 * k, 0, 7); c.fill(); } c.restore();
}
function plasticBag(x, y, sc = 1, alpha = 0.6, held = false) {
  if (held) dbgRect('held:bag', x - 62 * sc, y - 176 * sc, x + 62 * sc, y);
  c.save(); c.translate(x, y); c.scale(sc, sc); c.globalAlpha = alpha; c.fillStyle = '#e9f2f4'; c.strokeStyle = 'rgba(42,34,48,0.8)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(-52, -130); c.quadraticCurveTo(-70, -60, -62, 0); c.lineTo(62, 0); c.quadraticCurveTo(70, -60, 52, -130); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-30, -130); c.quadraticCurveTo(-34, -172, 0, -176); c.quadraticCurveTo(34, -172, 30, -130); c.stroke(); c.restore();
}
function drawStoreSteve(t, S0) {
  const tc = onTwos(t);
  S0.X += reachX(drawSteve, { X: S0.X, floor: FLOOR, s: S, dir: S0.dir }, S0.pose, { t, ikR: S0.ikR, ikL: S0.ikL }); shadow(S0.X, 110);
  const prop = wp => {
    if (S0.candle === 'hand') { if (tc >= 9.9 && tc < 10.5) candle(wp.x, wp.y - 80 + 120 * 0.0 + 90, 0.92, { held: true }); else candle(wp.x + 4, wp.y + 40, 0.92, { held: true }); }
    else if (S0.candle === 'bagHand') plasticBag(wp.x, wp.y + 100, 0.85, 0.6, true), candle(wp.x, wp.y + 100, 0.7, {});
  };
  dbgHead('steveR', drawSteve(c, { X: S0.X, floor: FLOOR, s: S, dir: S0.dir }, { ...S0.pose, blink: S0.pose.blink || blinkAt(tc, S0.pose.face) }, { t, ikR: S0.ikR, ikL: S0.ikL, propR: prop }), { X: S0.X, floor: FLOOR, dir: S0.dir });
}
const CLERK_STAND = mk({ lean: 0, neck: 0, turn: 0.5, aR: 8, eR: 12, aL: -8, eL: 12, face: 'bored', l1: [2, 3, 0], l2: [-2, 3, 0] });
function drawClerkAt(t) {
  const tc = onTwos(t); let ikR = null, pose = { ...CLERK_STAND, lean: 0.5 * Math.sin(tc * 1.7) }, candleAt = null;
  // lights: five-finger flick per switch
  const beats = [7.6, 8.0, 8.4, 8.8];
  for (let i = 0; i < beats.length; i++) { const u = tc - (beats[i] - 0.14); if (u >= 0 && u < 0.5) { pose = { ...CLERK_STAND, lean: -2, turn: 0.55, aR: 100, eR: 10, hR: 'point', face: 'bored' }; ikR = { x: SWITCH.x + 14, y: SWITCH.y - 74 + i * 42 + (u < 0.14 ? -10 : 0), bend: -1 }; } }
  // scan: grabs the candle from the counter, sweeps it over the scanner, bags it, pushes it back
  if (tc >= 12.2 && tc < 13.25) {
    const a = seg(tc, 12.2, 12.5), b = seg(tc, 12.5, 12.7), d = seg(tc, 12.7, 13.0);
    const cx = tc < 12.5 ? lerp(2060, 2118, eio(a)) : tc < 12.7 ? 2118 : lerp(2118, 2092, eio(d)); const cy = CNT.top - (tc < 12.5 ? 0 : 0);
    candleAt = { x: cx, y: cy, bag: tc >= 12.75 };
    pose = { ...CLERK_STAND, lean: lerp(6, 0, seg(tc, 12.6, 12.9)), aR: 70, eR: 40, hR: 'grip', face: 'bored' }; ikR = { x: cx + 6, y: cy - 70, bend: -1 };
  }
  return { pose, ikR, candleAt };
}
function storeScene(t) {
  const cm = camAt(camKeys, t), tc = onTwos(t), S0 = steveStore(t), K = drawClerkAt(t); cm.lock = { kind: 'steveR', x0: 542, k: 0.97 };
  const [sx, sy] = (t >= 7.5 && t < 8.9) ? [3 * Math.sin(t * 61), 3 * Math.cos(t * 47)] : [0, 0];
  const swing = t < 1.4 ? 66 * Math.exp(-t * 2.6) * Math.cos(t * 6.8) + 8 : 0;
  withCam(cm, () => {
    // far layer at 0.8 parallax
    c.save(); c.translate(cm.cx * 0.2, 0); storeBG(t, cm.cx * 0.8 + 0); c.restore();
    lightsFixtures(t);
    storeFloor(cm.cx);
    door(Math.max(0, swing));
    switchPanel(t); endCap(t); chocUnit(t);
    if (S0.candle === 'shelf' || tc >= 9.55) { /* candle drawn by endCap until grabbed */ }
    rack(t);
    // clerk + counter
    shadow(CLERK_X, 100); const CX = CLERK_X + reachX(drawClerk, { X: CLERK_X, floor: FLOOR, s: 7.4, dir: -1 }, K.pose, { t, ikR: K.ikR });
    dbgHead('clerk', drawClerk(c, { X: CX, floor: FLOOR, s: 7.4, dir: -1 }, { ...K.pose, blink: blinkAt(tc, 'bored', 0.5) }, { t, ikR: K.ikR }), { X: CX, floor: FLOOR, dir: -1 });
    counter(t); register(t);
    if (!(t >= 9.55 && t < 13.0) && t >= 13.0) { }
    if (K.candleAt) { candle(K.candleAt.x, K.candleAt.y, 0.8); if (K.candleAt.bag) plasticBag(K.candleAt.x, K.candleAt.y, 0.8, 0.55); }
    else if (t >= 12.0 && t < 13.0 && !K.candleAt) candle(2060, CNT.top, 0.8);
    if (!S0.vis === false || S0.vis === undefined) drawStoreSteve(t, S0);
    dustPuff(1.25, S0.X, t);
    // price + beep
    if (t >= 12.45 && t < 13.2) { const a = t - 12.45; c.save(); c.translate(2090, 960 - 20 * eo(cl(a / 0.3))); c.scale(1 + 0.2 * Math.exp(-a * 12), 1 + 0.2 * Math.exp(-a * 12)); text('$3.99', 0, 0, 64, '#fff6b0', 'Patrick Hand', 'center', INK, 10); c.restore(); }
    if (t >= 12.45 && t < 12.6) { c.save(); c.strokeStyle = '#ff3a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(2072, CNT.top - 6); c.lineTo(2160, CNT.top - 6); c.stroke(); c.restore(); }
    cones(t);
  }, sx, sy);
  darkness(cm, t, sx);
  // note: darkness() draws in screen space after the transform is applied; handled inside via its own matrix
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(205,228,238)'; c.fillRect(0, 0, PW, H); c.globalCompositeOperation = 'screen'; c.fillStyle = 'rgba(40,120,120,0.07)'; c.fillRect(0, 0, PW, H); c.restore();
  vignette(0.42);
}

// =====================================================================================================
//  RIGHT PANEL — reality at home (mirrored cold dim room)
// =====================================================================================================
function homeRightFar(t, clockFlip) {
  let g = c.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#252f4c'); g.addColorStop(1, '#4a5a7e'); c.fillStyle = g; c.fillRect(-300, -300, PW + 600, FLOOR + 300);
  for (let x = -100; x < PW + 100; x += 70) { c.fillStyle = 'rgba(160,190,255,0.05)'; c.fillRect(x, 0, 34, FLOOR); }
  // window (mirror of the left one), moon, no snow
  const wx = 22, wy = 330, ww = 200, wh = 430;
  c.save(); c.beginPath(); c.rect(wx, wy, ww, wh); c.clip(); g = c.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, '#0b1230'); g.addColorStop(1, '#27386c'); c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
  c.fillStyle = '#e8eefc'; c.beginPath(); c.arc(wx + 140, wy + 110, 30, 0, 7); c.fill(); c.fillStyle = '#10152b'; for (let i = 0; i < 5; i++) c.fillRect(wx + i * 44 - 6, wy + wh - 110 - hash(i + 2) * 90, 40, 220); c.restore();
  c.strokeStyle = INK; c.lineWidth = 9; c.strokeRect(wx, wy, ww, wh); c.lineWidth = 6; c.beginPath(); c.moveTo(wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh); c.moveTo(wx, wy + wh * 0.5); c.lineTo(wx + ww, wy + wh * 0.5); c.stroke(); box(wx - 18, wy + wh, ww + 36, 22, '#8a93b0', 6, 6);
  // wall clock (big, readable) + sad bare tree stub
  const cx0 = 380, cy0 = 520; c.save(); c.translate(cx0, cy0); c.fillStyle = '#e9eef8'; c.beginPath(); c.arc(0, 0, 78, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.lineWidth = 4; c.beginPath(); c.moveTo(Math.sin(a) * 62, -Math.cos(a) * 62); c.lineTo(Math.sin(a) * 72, -Math.cos(a) * 72); c.stroke(); }
  const hh = clockFlip ? 11 + 58 / 60 : 0 + 10 / 60 + 12, mm = clockFlip ? 58 : 10; const ha = ((hh % 12) / 12) * 2 * Math.PI, ma = mm / 60 * 2 * Math.PI;
  c.lineCap = 'round'; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ha) * 40, -Math.cos(ha) * 40); c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(ma) * 58, -Math.cos(ma) * 58); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill(); c.restore();
  g = c.createLinearGradient(0, FLOOR, 0, H); g.addColorStop(0, '#4f4a5e'); g.addColorStop(1, '#1f1b28'); c.fillStyle = g; c.fillRect(-300, FLOOR, PW + 600, H - FLOOR + 300);
  c.strokeStyle = 'rgba(10,8,20,0.45)'; c.lineWidth = 4; for (let i = 0; i < 8; i++) { const y = FLOOR + 30 + i * i * 7 + i * 24; c.beginPath(); c.moveTo(-100, y); c.lineTo(PW + 100, y); c.stroke(); }
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(-100, FLOOR); c.lineTo(PW + 100, FLOOR); c.stroke();
}
const RHOME = { X: 364, bagX: 215 };   // the right half mirrors the left one: x_right = 589 - x_left
function homeRightState(t) {
  const tc = onTwos(t), o = { X: RHOME.X, dir: -1, pose: null, ikR: null, bagIn: 'hand', vis: true };
  if (tc < 13.65) {
    const put = tc >= 13.35;
    o.pose = poseTrack([{ t: 13.25, ...mk({ lean: 2, neck: 1, turn: 0.45, aR: 20, eR: 25, hR: 'grip', face: 'smug' }) }, { t: 13.35, ease: 'snap', antic: 0.05, snap: 0.05, over: 0.07, settle: 0.1, ...mk({ lean: 6, neck: -2, turn: 0.5, hR: 'grip', face: 'smug' }) }], tc);
    o.ikR = { x: RHOME.bagX, y: 1130, bend: -1 };
    o.bagIn = tc < 13.58 ? 'hand' : 'table';
  } else if (tc < 16.6) {                            // smug lean back on "Nailed it", nod on EARLY
    o.bagIn = 'table';
    const kb = eio(seg(tc, 13.65, 13.85)), kr = eio(seg(tc, 14.4, 14.9));
    const lean = (tc < 14.4 ? lerp(14, -8, kb) : lerp(-8, 1, kr)) + 1.2 * Math.sin(tc * 2.2);
    const nod = tc >= 15.8 && tc < 16.2 ? 11 * Math.sin(Math.PI * seg(tc, 15.8, 16.2)) : 0;
    o.pose = mk({ lean, neck: -2 + nod, turn: 0.35, face: 'smug', aR: 8 + (tc < 14.4 ? 0 : 6 * Math.sin(tc * 3)), tail: 2 * Math.sin(tc * 2.4) });
  } else if (tc < 19.3) {
    o.bagIn = 'table';
    o.pose = punchPose(tc);
    o.hold = { k: holdK(tc), rest: [RHOME.bagX, LTAB_TOP - 59], back: [150, LTAB_TOP - 59], sx: PW - HOLD.x, sy: HOLD.y, bias: -140, px: 542, dxo: -(HOLD.x - 223) };
  } else if (tc < 19.65) {                           // the clock flipped: recoil
    o.bagIn = 'table'; o.pose = poseTrack([{ t: 19.3, ...mk({ lean: 1, turn: 0.4, face: 'deadpan' }) }, { t: 19.38, ease: 'snap', antic: 0.04, snap: 0.04, over: 0.06, settle: 0.1, ...mk({ lean: -12, neck: -4, turn: 0.3, face: 'panic', aR: 40, eR: 50, aL: 40, eL: 50, hR: 'open', hL: 'open', hs: 1.1, l1: [8, 10, 0], l2: [-6, 12, 0] }) }], tc);
  } else if (tc < 20.6) {                            // bolts for the door (to the right)
    o.bagIn = 'table'; o.dir = 1; o.X = RHOME.X + 520 * eio(seg(tc, 19.65, 20.55)); o.pose = runPose(tc, 19.65, 'panic');
  } else o.vis = false;
  return o;
}
function homeRight(t) {
  const H0 = homeRightState(t), tc = onTwos(t), flip = t >= 19.3;
  const pk = eio(seg(t, 16.35, 16.95)) - eio(seg(t, 18.4, 18.9)), cm = { cx: lerp(589 - 276, 589 - 300, pk), cy: lerp(960, 975, pk), z: lerp(1, ZPUSH, pk) }; cm.lock = { kind: 'steveR', x0: 542 + 59 * pk, k: 0.97, n: t > 16.2 ? 6 : 1 }; const [sx, sy] = (t >= 20.5 && t < 20.7) ? [14 * Math.sin(t * 90), 8 * Math.cos(t * 70)] : [0, 0];
  withCam(cm, () => {
    holdApply(H0, cm, tc);
    homeRightFar(t, flip);
    // table mirrored (x 0..248)
    if (H0.vis) H0.X += reachX(drawSteve, { X: H0.X, floor: FLOOR, s: S, dir: H0.dir }, H0.pose, { t, ikR: H0.ikR }); shadow(H0.X, 110);
    if (H0.vis) dbgHead('steveR', drawSteve(c, { X: H0.X, floor: FLOOR, s: S, dir: H0.dir }, { ...H0.pose, blink: H0.pose.blink || blinkAt(tc, H0.pose.face, 0.2) }, { t, ikR: H0.ikR, propR: wp => { if (H0.bagIn === 'hand') { plasticBag(wp.x, wp.y + 120, 0.95, 0.6, true); candle(wp.x, wp.y + 120, 0.8, {}); } if (H0.hc) candle(wp.x - HOFF, wp.y + 59 * H0.hc.sc, H0.hc.sc, { held: true, sx: H0.hc.sx, sy: H0.hc.sy }); } }), { X: H0.X, floor: FLOOR, dir: H0.dir });
    table(-60, 305, LTAB_TOP);
    if (H0.bagIn === 'table') {
      const bx = RHOME.bagX;
      if (tc < PUNCH_T) { candle(bx, LTAB_TOP, 0.95, {}); plasticBag(bx, LTAB_TOP, 1.0, 0.55); }
      else { plasticBag(bx, LTAB_TOP, 1.0, 0.55); if (H0.cand) candle(H0.cand.x, H0.cand.y, H0.cand.sc, { sx: H0.cand.sx, sy: H0.cand.sy, rot: H0.cand.rot, front: true });  else if (tc >= 19.3) candle(150, LTAB_TOP, 1.0, { front: true }); }
    }
    c.save(); c.filter = 'blur(10px)'; c.fillStyle = 'rgba(10,8,20,0.9)'; c.fillRect(-60, 1810, PW + 120, 400); c.restore();
    // cold TV-ish glow from the window side
    glow(60, 560, 380, 'rgba(120,160,255,0.16)');
  }, sx, sy);
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(190,205,245)'; c.fillRect(0, 0, PW, H); c.restore();
  vignette(0.6);
}

// =====================================================================================================
//  captions, labels, frame
// =====================================================================================================
function labelPill(cx, str, flick = 1) {
  c.save(); c.globalAlpha = flick; c.font = '600 30px Fredoka'; const w = c.measureText(str).width + 44;
  c.fillStyle = 'rgba(14,10,18,0.62)'; c.beginPath(); c.roundRect(cx - w / 2, 214, w, 52, 26); c.fill(); text(str, cx, 241, 30, '#fff', 'Fredoka'); c.restore();
}
function labels(t) {
  const tt = t;
  labelPill(PW / 2, 'PLAN');
  let r = 'DEC 23 · 11:58 PM', fl = 1;
  if (tt >= 13.25 && tt < 19.3) r = 'DEC 24 · 12:10 AM'; else if (tt >= 19.3) r = 'DEC 23 · 11:58 PM';
  if ((tt >= 13.25 && tt < 13.4) || (tt >= 19.3 && tt < 19.45)) fl = (Math.floor(tt * 30) % 2) ? 1 : 0.25;
  labelPill(542 + PW / 2, r, fl);
  if (tt >= 19.45) { c.save(); c.translate(542 + PW / 2, 300); c.rotate(-0.04); c.font = '600 30px Fredoka'; const w = 190; c.fillStyle = '#ffd84a'; c.beginPath(); c.roundRect(-w / 2, -22, w, 44, 10); c.fill(); text('NEXT YEAR', 0, 1, 28, INK); c.restore(); }
}
function captions(t) {
  if (!WORDS) return; const ch = wordChunk(LINES, WORDS, t, 16); if (!ch) return;
  const age = t - ch.start, k = age < 0.1 ? 1.1 - 0.1 * cl(age / 0.1) : 1;
  c.save(); c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.font = '600 56px Fredoka';
  const gap = 16, wd = ch.words.map(o => c.measureText(o.w).width), tw = wd.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
  c.translate(542 + PW / 2, 1480); c.scale(k, k); let x = -tw / 2;
  ch.words.forEach((o, i) => { c.lineWidth = 11; c.strokeStyle = 'rgba(30,22,34,0.95)'; c.strokeText(o.w, x, 0); c.fillStyle = o.stress ? '#ffd84a' : '#fff'; c.fillText(o.w, x, 0); x += wd[i] + gap; });
  c.restore();
}
function frame(t) {
  c.save(); c.beginPath(); c.rect(0, 0, PW, H); c.clip(); drawLeft(t); c.restore();
  c.save(); c.beginPath(); c.rect(542, 0, PW, H); c.clip(); c.translate(542, 0); if (t < 13.25) storeScene(t); else homeRight(t); c.restore();
  c.fillStyle = '#0c0a10'; c.fillRect(538, 0, 4, H); c.fillStyle = 'rgba(255,240,220,0.5)'; c.fillRect(539.5, 0, 1, H);
  labels(t); captions(t);
}
function render(t) {
  window.T_NOW = t; DBG.heads.length = 0; DBG.items.length = 0; DBG.rig.length = 0; c.setTransform(1, 0, 0, 1, 0, 0); c.filter = 'none'; c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
  frame(t >= CUT ? t - CUT : t);   // loop: the last 0.1 s is already the opening again
}
window.render = render; window.DUR = DUR; window.L = LINES;
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  WORDS = await (await fetch('voice/words.json')).json();
  render(0); window.READY = true;
})();
