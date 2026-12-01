// UNIT 4B · Tập 21 "Sneeze on a work call" — 3 KEY STILLS (row 1 hook, row 9 peak, row 11 punch). render(0|1|2).
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, text, title, glowBlob, armTube, steve, hand, paper, panel, boilFrame, quad, roundPoly, ellipsePts, drop } from './flat.js';
import { capText, tint, glow, laptop, burst } from './props.js';
import { speed, arcs } from './extras.js';

const TITLE = ['POV: you have to sneeze', 'on a work call'];
function room() {
  ctx.fillStyle = '#e6d9c2'; ctx.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 120) { ctx.fillStyle = 'rgba(190,170,140,0.25)'; ctx.fillRect(x, 0, 60, 1180); }
  ctx.fillStyle = '#b98a5e'; ctx.fillRect(0, 1180, W, 740); spen(0.1, 5, 8).line([[0, 1180], [W, 1180]], 9, INK);
}
function faces6(x0, y0, w, h, wide = true) {
  const cw = w / 3, ch = h / 2, cols = ['#d7e3f4', '#f3e3d3', '#dbead9', '#efe0e8', '#e6e6d2', '#d9dff0'];
  for (let i = 0; i < 6; i++) {
    const cx = x0 + (i % 3) * cw, cy = y0 + Math.floor(i / 3) * ch; ctx.fillStyle = cols[i]; ctx.fillRect(cx + 3, cy + 3, cw - 6, ch - 6);
    const fx = cx + cw / 2, fy = cy + ch * 0.55, r = Math.min(cw, ch) * 0.3;
    ctx.fillStyle = '#e8bf98'; ctx.beginPath(); ctx.arc(fx, fy, r, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(fx, fy - r * 0.55, r * 1.0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#fff'; for (const dx of [-0.38, 0.38]) { ctx.beginPath(); ctx.arc(fx + dx * r, fy - r * 0.1, r * 0.22, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(fx + dx * r, fy - r * 0.1, r * 0.09, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; }
    spen(0.1, 90 + i, 4).line([[fx - r * 0.3, fy + r * 0.5], [fx + r * 0.3, fy + r * 0.5]], 4, INK);
  }
}
function nose(cx, cy, r) { const p = spen(0.1, 44, 7); quad(ellipsePts(cx, cy, r, r * 0.85, 28), '#e58f7e', p, 8); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(cx - r * 0.3, cy - r * 0.3, r * 0.25, r * 0.15, -0.5, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(80,30,30,0.85)'; for (const dx of [-0.38, 0.38]) { ctx.beginPath(); ctx.ellipse(cx + dx * r, cy + r * 0.38, r * 0.24, r * 0.17, dx * 0.6, 0, 7); ctx.fill(); } }
function mug(x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const p = spen(0.1, 66, 6); quad(roundPoly([[-r, -r], [r, -r], [r * 0.85, r], [-r * 0.85, r]], 14), '#f4f0ea', p, 7);
  ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(r * 1.05, 0, r * 0.55, -1.5, 1.5); ctx.stroke(); ctx.fillStyle = '#6b4328'; ctx.fillRect(-r + 6, -r, 2 * r - 12, 16); ctx.restore(); }
function deskLamp(bx, by, hx, hy, glare) {
  const p = spen(0.1, 31, 8); quad(ellipsePts(bx, by, 70, 18, 20), '#3a3f4e', p, 7);
  const jx = bx - 10, jy = by - 330; p.line([[bx, by - 10], [jx, jy]], 12, '#3a3f4e'); p.line([[jx, jy], [hx, hy]], 12, '#3a3f4e');
  ctx.fillStyle = '#7a8095'; ctx.beginPath(); ctx.arc(jx, jy, 16, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(hy - jy, hx - jx) + 1.57); quad([[-26, 0], [26, 0], [60, 80], [-60, 80]], '#ffd84a', p, 7); ctx.restore();
  if (glare) { for (let i = 0; i < 9; i++) { const a = 2.6 + i * 0.22; spen(0.1, 200 + i, 6).line([[hx + Math.cos(a) * 110, hy + 60 + Math.sin(a) * 110], [hx + Math.cos(a) * 250, hy + 60 + Math.sin(a) * 250]], 8, 'rgba(255,240,150,0.9)'); } glow(hx - 120, hy + 140, 380, '255,240,170', 0.45); }
}


const NOW_ = () => window.T_NOW ?? 0.1;
const PRESNEEZE_TILT = 18;
// pre-sneeze overlay: flared nose that follows the head tilt, tension lines, brows pulled together high
function presneezeFace(X, Y, s, hcY, tiltDeg, k = 1) {
  // subtle pre-sneeze only (no pink nose): two small ink nostril marks + flare ticks + scrunch lines + tension rays
  if (k <= 0.7) return;
  const a = tiltDeg * Math.PI / 180, px = X, py = Y - 64 * s, rot = (dx, dy) => [px + dx * Math.cos(a) - dy * Math.sin(a), py + dx * Math.sin(a) + dy * Math.cos(a)];
  const [nx, ny] = rot(45, hcY + 78 - py);
  ctx.save(); ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { const [fx, fy] = rot(45 + sx * 17, hcY + 96 - py); ctx.beginPath(); ctx.ellipse(fx, fy, 7, 11, a, 0, 7); ctx.fill();
    const [gx, gy] = rot(45 + sx * 34, hcY + 90 - py); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + sx * 16, gy - 12); ctx.stroke(); }
  ctx.restore();
  const sp = spen(NOW_(), 77, 6);
  for (const [dx, dy, l] of [[-40, -70, 40], [0, -88, 44], [40, -70, 40]]) { const [x0, y0] = rot(45 + dx, hcY + 78 + dy - py), [x1, y1] = rot(45 + dx * 1.5, hcY + 78 + dy - l - py); sp.line([[x0, y0], [x1, y1]], 7, INK); }
  for (let i = 0; i < 4; i++) { const ang = -2.3 + i * 0.35 + a, r0 = 120, r1 = 175; spen(NOW_(), 120 + i, 6).line([[nx + Math.cos(ang) * r0, ny + Math.sin(ang) * r0], [nx + Math.cos(ang) * r1, ny + Math.sin(ang) * r1]], 8, 'rgba(229,38,43,0.8)'); }
}
function still1() {
  room();
  deskLamp(1000, 1220, 960, 900, false);
  const s = 22, hcY = 760, X = 340, Y = hcY + 80 * s, TILT = PRESNEEZE_TILT;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'squint', brow: 'raised', mouth: 'small', look: 0, tilt: TILT, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [105, 1330], [215, 1175]], 60, MUSTARD, 33);
  hand(222, 1150, 46, 0, SK, 71);
  ctx.restore();
  presneezeFace(X, Y, s, hcY, TILT, 1);
  speed(120, 600, 60, 3, 'rgba(42,34,48,0.5)', 55, 8);
  laptop(480, 1000, 430, 280, '#10141c', (x, y, w, h) => faces6(x, y, w, h), { baseH: 60 });
  title(TITLE);
  capText(['Ah… AH—'], ['AH']);
}
function still2() {
  room();
  const s = 17, hcY = 800, X = 480, Y = hcY + 80 * s;
  laptop(40, 1260, 330, 170, '#10141c', (x, y, w, h) => faces6(x, y, w, h), { baseH: 0, noBase: true });
  deskLamp(1010, 1220, 730, 640, true);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'closed', brow: 'worried', mouth: 'scream', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [200, 1170], [120, 1060]], 50, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [800, 1180], [880, 1010]], 50, MUSTARD, 34);
  ctx.restore();
  burst(X, hcY + 70, 280, 350, 12, 'rgba(255,216,74,0.85)');
  // mug flying down-left toward the laptop, liquid arc trailing
  ctx.save(); ctx.strokeStyle = '#6b4328'; ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(300, 990); ctx.quadraticCurveTo(420, 860, 330, 780); ctx.stroke(); ctx.restore();
  mug(220, 1060, 56, -0.9);
  for (const [dx, dy] of [[-30, 70], [-60, 30], [30, 80], [-10, 110]]) drop(220 + dx, 1060 + dy, 12, '#6b4328');
  title(TITLE);
  capText(['AH-CHOO!'], ['CHOO']);
}
function still3() {
  room();
  deskLamp(1010, 1220, 960, 900, false);
  const s = 17, hcY = 780, X = 540, Y = hcY + 80 * s;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: 0.45, brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [300, 1300], [330, 1440]], 50, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [780, 1300], [750, 1440]], 50, MUSTARD, 34);
  // a few coffee drips on chin + tie
  const cy = hcY + 15 * s;
  for (const [dx, dy, r] of [[-60, -4, 14], [30, 8, 18], [90, -10, 11], [-10, 60, 14], [60, 90, 13]]) drop(X + dx, cy + dy, r, '#6b4328');
  ctx.fillStyle = '#6b4328'; ctx.beginPath(); ctx.ellipse(X + 8, 1225, 26, 40, 0.1, 0, 7); ctx.fill();
  ctx.restore();
  laptop(190, 1190, 700, 200, '#0b0d12', (x, y, w, h) => { text('Connection lost', x + w / 2, y + h / 2, 52, '#7c8499'); ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.moveTo(x + 40, y); ctx.lineTo(x + 140, y); ctx.lineTo(x + 60, y + h); ctx.lineTo(x, y + h); ctx.fill(); }, { baseH: 40 });
  for (const [dx, dy, r] of [[300, 1415, 16], [470, 1425, 12], [650, 1412, 14]]) drop(dx, dy, r, '#6b4328');
  glow(540, 1050, 560, '120,170,255', 0.3);
  title(TITLE);
  capText(['…Bless me.'], ['Bless']);
}
const STILLS = [still1, still2, still3];
function render(i) {
  window.T_NOW = 0.1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none';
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
