// Tập 23 "Forgot Why" — shared props: kitchen, sofa, thought bubble, mug, coffee machine, chalk outline.
import { W, H, ctx, INK, SK, MUSTARD, spen, text, quad, roundPoly, ellipsePts, snug, hash } from './flat.js';

export function kitchenWall(y0 = 300, floorY = 1420) {
  ctx.fillStyle = '#d9e6d2'; ctx.fillRect(0, 0, W, floorY);
  for (let x = 0; x < W; x += 120) { ctx.fillStyle = 'rgba(120,150,110,0.12)'; ctx.fillRect(x, 0, 60, floorY); }
  ctx.fillStyle = '#b79a72'; ctx.fillRect(0, floorY, W, H - floorY);
  spen(0.1, 41, 6).line([[0, floorY], [W, floorY]], 8, INK);
}
export function livingWall(floorY = 1420) {
  ctx.fillStyle = '#e6d3c0'; ctx.fillRect(0, 0, W, floorY);
  for (let x = 0; x < W; x += 140) { ctx.fillStyle = 'rgba(160,110,90,0.12)'; ctx.fillRect(x, 0, 70, floorY); }
  ctx.fillStyle = '#9b7a5a'; ctx.fillRect(0, floorY, W, H - floorY);
  spen(0.1, 42, 6).line([[0, floorY], [W, floorY]], 8, INK);
}
export function doorway(x0, x1, top, floorY, inside) {   // inside(): draws the other room, clipped to the opening
  ctx.save(); ctx.beginPath(); ctx.rect(x0, top, x1 - x0, floorY - top); ctx.clip(); inside(); ctx.restore();
  const p = spen(0.1, 43, 9); ctx.fillStyle = '#f4efe4';
  ctx.fillRect(x0 - 50, top - 40, x1 - x0 + 100, 40); ctx.fillRect(x0 - 50, top, 50, floorY - top); ctx.fillRect(x1, top, 50, floorY - top);
  p.line([[x0, top], [x0, floorY]], 8, INK); p.line([[x1, top], [x1, floorY]], 8, INK); p.line([[x0 - 50, top - 40], [x1 + 50, top - 40]], 8, INK);
}
export function fridge(x, yb, w, h, withCat = true, catPose = {}) {
  const p = spen(0.1, 44, 8), pts = [[x, yb - h], [x + w, yb - h], [x + w, yb], [x, yb]];
  quad(pts, '#eef2f4', p, 8); p.line([[x, yb - h * 0.62], [x + w, yb - h * 0.62]], 7, INK);
  ctx.fillStyle = '#9aa4ad'; ctx.fillRect(x + w - 34, yb - h * 0.9, 14, h * 0.2); ctx.fillRect(x + w - 34, yb - h * 0.55, 14, h * 0.3);
  if (withCat) snug(x + w * 0.5, yb - h, 10, { eyes: 'dot', lid: 0.5, mouth: 'line', tail: 0.5, fx: [], ...catPose });
}
export function coffeeMachine(x, yb, w, h) {
  const p = spen(0.1, 45, 8);
  quad([[x, yb - h], [x + w, yb - h], [x + w, yb], [x, yb]], '#3d3d4a', p, 8);
  quad([[x - 10, yb - h], [x + w + 10, yb - h], [x + w + 10, yb - h + 60], [x - 10, yb - h + 60]], '#55556a', p, 8);
  ctx.fillStyle = '#ff5a4a'; ctx.beginPath(); ctx.arc(x + w - 40, yb - h + 130, 14, 0, 7); ctx.fill();
  ctx.fillStyle = '#2a2a33'; ctx.fillRect(x + w * 0.4, yb - h * 0.62, w * 0.2, 40);   // spout
  ctx.fillStyle = '#1b1b22'; ctx.fillRect(x + w * 0.1, yb - 70, w * 0.8, 24);          // drip tray
}
export function mug(x, y, w = 130, col = '#f4f0ea', fill = 0) {   // (x,y) = bottom centre
  const p = spen(0.1, 46, 6), h = w * 1.05;
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x + w * 0.52, y - h * 0.5, w * 0.26, -1.4, 1.4); ctx.stroke(); ctx.restore();
  quad(roundPoly([[x - w / 2, y - h], [x + w / 2, y - h], [x + w * 0.42, y], [x - w * 0.42, y]], 14), col, p, 7);
  if (fill > 0) { ctx.fillStyle = '#4a2c1c'; ctx.beginPath(); ctx.rect(x - w * 0.44 + 6, y - h * (0.15 + 0.7 * fill), w * 0.88 - 12, h * 0.7 * fill); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,0.0)';
}
export function bubble(cx, cy, rx, ry, tailFrom, o = {}) {   // thought bubble with 2 tail circles toward tailFrom=[x,y]
  const p = spen(0.1, 47, 8); const e = ellipsePts(cx, cy, rx, ry, 40);
  ctx.save(); ctx.fillStyle = o.fill || '#ffffff';
  ctx.beginPath(); e.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill(); p.outline(e, true, 9);
  const [tx, ty] = tailFrom; for (const [k, r] of [[0.55, 34], [0.2, 20]]) {
    const x = tx + (cx - tx) * k, y = ty + (cy + ry - ty) * k, ee = ellipsePts(x, y, r, r, 20);
    ctx.fillStyle = o.fill || '#fff'; ctx.beginPath(); ee.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill(); p.outline(ee, true, 7);
  }
  ctx.restore();
}
export function bang(cx, cy, size, col = '#ffc21a') {   // the bright "!"
  ctx.save(); ctx.font = `600 ${size}px Fredoka`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.strokeText('!', cx, cy); ctx.fillStyle = col; ctx.fillText('!', cx, cy); ctx.restore();
}
export function sofa(cx, seatY, w) {
  const p = spen(0.1, 48, 8), l = cx - w / 2, r = cx + w / 2;
  quad(roundPoly([[l, seatY - 360], [r, seatY - 360], [r, seatY + 20], [l, seatY + 20]], 60), '#7a5a9a', p, 9);        // back
  quad(roundPoly([[l - 60, seatY - 120], [l + 40, seatY - 120], [l + 40, seatY + 160], [l - 60, seatY + 160]], 30), '#6a4c88', p, 9);  // arm L
  quad(roundPoly([[r - 40, seatY - 120], [r + 60, seatY - 120], [r + 60, seatY + 160], [r - 40, seatY + 160]], 30), '#6a4c88', p, 9);  // arm R
  quad(roundPoly([[l + 20, seatY], [r - 20, seatY], [r - 20, seatY + 200], [l + 20, seatY + 200]], 36), '#8f6cb0', p, 9);  // seat
  const d = ellipsePts(cx, seatY + 40, w * 0.36, 40, 30); ctx.fillStyle = 'rgba(40,20,70,0.22)'; ctx.beginPath(); d.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill();  // the dent
}
export function chalk(pts, closed = true) {   // chalk outline: white dashed rough line
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.setLineDash([34, 20]);
  ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); if (closed) ctx.closePath(); ctx.stroke(); ctx.restore();
}
export function marker(n, x, y) {   // yellow evidence tent
  const p = spen(0.1, 50 + n, 6);
  quad([[x - 50, y], [x + 50, y], [x + 28, y - 100], [x - 28, y - 100]], '#ffd23a', p, 7);
  text(String(n), x, y - 48, 62, INK);
}
export function dreamFx(o = {}) {   // dream colour shift + VHS lines + border + tag; draw AFTER the scene, BEFORE title/caption
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(150,120,255,0.55)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = 'rgba(255,90,200,0.10)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.fillStyle = 'rgba(20,10,40,0.16)'; for (let y = (o.off || 0) % 10; y < H; y += 10) ctx.fillRect(0, y, W, 4); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#c9a6ff'; ctx.lineWidth = 26; ctx.setLineDash([46, 22]); ctx.strokeRect(22, 22, W - 44, H - 44); ctx.restore();
}
export function vhsTag(x, y) {
  ctx.save(); ctx.fillStyle = 'rgba(20,10,40,0.85)'; ctx.beginPath(); ctx.roundRect(x - 110, y - 40, 220, 80, 16); ctx.fill(); ctx.restore();
  text('◀◀ PLAY', x, y + 2, 40, '#ff9ae0');
}
