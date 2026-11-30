// props copied from the approved stills.js (same drawing code), exported for scene.js
import { NOW, room, W, H, ctx, INK, SK, MUSTARD, RED, spen, text, strokedText, title, glowBlob, armTube, steve, snug, hand, drop, paper, panel, boilFrame, quad, roundPoly, ellipsePts, hash } from './flat.js';
export const WALL = '#3a3552', DESK = '#6b4a35';
export const PL_Y = 1500;
export function capText(lines, stress) {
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
export function glow(x, y, r, rgb, a) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
export function tint(x, y, r, rgb, a) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
export function wall(deskY, deskX = -40) {   // house room (cream striped wall, wood floor) + a desk
  room(0.1, { floorY: 1560 });
  if (deskY) { const p = spen(NOW(), 41, 7); quad([[deskX, deskY], [W + 40, deskY], [W + 40, deskY + 70], [deskX, deskY + 70]], '#d6a874', p, 7); quad([[deskX + 10, deskY + 70], [W + 40, deskY + 70], [W + 40, 1560], [deskX + 10, 1560]], '#a9784d', p, 7); }
}
// ---------- props ----------
export function padlock(cx, cy, Hh, open, body = "#f0c14b", t = NOW()) {   // cy = centre of the whole lock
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
export function mark(kind, cx, cy, size, rot = 0, col) {   // 'x' or 'tick', thick slammed stroke
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const paths = kind === 'x' ? [[[-1, -1], [1, 1]], [[1, -1], [-1, 1]]] : [[[-1.0, 0.05], [-0.3, 0.8], [1.15, -0.9]]];
  for (const [w, c] of [[size * 0.25, INK], [size * 0.17, col]]) { ctx.strokeStyle = c; ctx.lineWidth = w; for (const pth of paths) { ctx.beginPath(); pth.forEach(([x, y], i) => i ? ctx.lineTo(x * size / 2, y * size / 2) : ctx.moveTo(x * size / 2, y * size / 2)); ctx.stroke(); } }
  ctx.restore();
}
export function burst(cx, cy, r0, r1, n, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + 0.2, rr = r0 + hash(i + 3) * 40; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); ctx.lineTo(cx + Math.cos(a) * (rr + r1 - r0), cy + Math.sin(a) * (rr + r1 - r0)); ctx.stroke(); } ctx.restore(); }
export function laptop(x0, y0, w, h, screenFill, content, o = {}) {   // screen rect; keyboard base below. content(x0,y0,w,h) draws inside the screen
  const p = spen(NOW(), 50, 7), bz = 22;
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
export function imprint(X, hcY, s, a = 0.8) {   // red key-grid on the forehead: 3 x 4 small squares
  const g = 2.0 * s, sq = 1.5 * s, cy = hcY - 8.4 * s;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = X + (c - 1.5) * g - sq / 2, y = cy + (r - 1) * g - sq / 2; ctx.fillStyle = `rgba(200,40,45,${a})`; ctx.beginPath(); ctx.roundRect(x, y, sq, sq, sq * 0.2); ctx.fill(); }
}
export function chair(cx, seatY, floorY, rot, backTop) {   // office chair: backrest, seat, gas stem, 5-star base with wheels
  const p = spen(NOW(), 55, 7), pv = floorY - 30; ctx.save(); ctx.translate(cx, pv); ctx.rotate(rot); ctx.translate(-cx, -pv);
  quad(roundPoly([[cx - 105, backTop], [cx + 105, backTop], [cx + 95, seatY - 40], [cx - 95, seatY - 40]], 40), '#3d4252', p, 8);
  p.line([[cx, seatY + 30], [cx, floorY - 40]], 20, '#20232c');
  for (const dx of [-230, -120, 120, 230]) { p.line([[cx, floorY - 42], [cx + dx, floorY - 22]], 14, '#20232c'); ctx.fillStyle = '#12141a'; ctx.beginPath(); ctx.arc(cx + dx, floorY - 12, 15, 0, 7); ctx.fill(); }
  p.line([[cx, floorY - 42], [cx - 20, floorY - 6]], 14, '#20232c'); ctx.fillStyle = '#12141a'; ctx.beginPath(); ctx.arc(cx - 20, floorY, 15, 0, 7); ctx.fill();
  quad(roundPoly([[cx - 200, seatY - 20], [cx + 200, seatY - 20], [cx + 180, seatY + 40], [cx - 180, seatY + 40]], 26), '#4c5266', p, 8);
  ctx.restore();
}

