// extras for Tập 20–22 stills: generic cast (non-Steve people), lobby + elevator, phone, lamp. Same pens/face code as the cast.
import { ctx, W, H, INK, SK, NOW, spen, lpen, quad, roundPoly, ellipsePts, armTube, hand, text, hash } from './flat.js';
import { face } from './lib/cast_v2.js';

// a plain person (feet at X,Y; s = scale, adult ~100 units). o: color, skin, hair, hairKind('short'|'bun'|'long'|'none'), dress, legs, armL, armR (local pts from shoulder), pose (face), headDy
export function person(X, Y, s, o = {}) {
  const col = o.color || '#6aa5c8', skin = o.skin || '#f0c9a4', hairC = o.hair || '#3b2a22', hy = 80 + (o.headDy || 0), r = 15;
  const P = (lx, ly) => [X + lx * s, Y - ly * s], lw = Math.max(4, s * 0.8), p = spen(NOW(), o.seed || 52, lw);
  const legs = o.legs || [[[0, 38], [-4, 20], [-5, 1]], [[0, 38], [4, 20], [5, 1]]];
  for (const l of legs) { p.line(l.map(q => P(...q)), lw, INK); const e = l[l.length - 1]; p.line([P(e[0], e[1]), P(e[0] + (e[0] < 0 ? -4 : 4), e[1])], lw, INK); }
  const tor = o.dress ? [[-5, 62], [5, 62], [12, 30], [-12, 30]] : [[-6.5, 62], [6.5, 62], [8, 37], [-8, 37]];
  const draw = (pts) => { armTube(pts.map(q => P(...q)), s * 3.4, col, (o.seed || 52) + 3); const e = pts[pts.length - 1], [hx, hyp] = P(...e); hand(hx, hyp, s * 2.5, 0, skin, (o.seed || 52) + 9); };
  const aL = o.armL || [[-6, 60], [-10, 48], [-11, 38]], aR = o.armR || [[6, 60], [10, 48], [11, 38]];
  if (!o.armsFront) { draw(aL); draw(aR); }
  quad(roundPoly(tor.map(q => P(...q)), s * 2.4), col, p, lw);
  if (o.armsFront) { draw(aL); draw(aR); }
  const [hx, hyp] = P(0, hy), rr = r * s;
  if (o.hairKind === 'bun') quad(ellipsePts(hx, hyp - rr * 1.02, rr * 0.45, rr * 0.4, 24), hairC, p, lw);
  if (o.hairKind === 'long') quad(roundPoly([[hx - rr * 1.05, hyp - rr * 0.2], [hx + rr * 1.05, hyp - rr * 0.2], [hx + rr * 1.05, hyp + rr * 1.5], [hx - rr * 1.05, hyp + rr * 1.5]], rr * 0.5), hairC, p, lw);
  quad(ellipsePts(hx, hyp, rr, rr, 44), skin, p, lw);
  if (o.hairKind !== 'none') {
    const pts = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.04 + 0.92 * i / 14); pts.push([hx + Math.cos(a) * (rr + s * 0.8), hyp - Math.sin(a) * (rr + s * 0.8)]); }
    for (let i = 14; i >= 0; i--) { const a = Math.PI * (0.04 + 0.92 * i / 14); const k = 0.72 + 0.12 * Math.sin(i * 2.1); pts.push([hx + Math.cos(a) * rr * k, hyp - Math.sin(a) * rr * (0.9 * k + 0.05)]); }
    quad(pts, hairC, p, lw);
  }
  const lp = lpen(X, Y, s, (o.seed || 52) + 5), pose = { eyes: 'dot', mouth: 'line', look: 0, lid: 0, fx: [], ...(o.pose || {}) };
  face(lp, pose, { cx: 0, ey: hy + 1, gap: r * 0.38, rx: 1.7, ry: 2.3, skin, my: hy - r * 0.42, ms: 0.8, glasses: 0, nose: false, head: { x: 0, y: hy, w: r * 2, h: r * 2 } });
}

// ---------- lobby ----------
export function lobbyBG(o = {}) {
  const fy = o.floorY ?? 1480, p = spen(NOW(), 41, 6);
  ctx.fillStyle = '#d3ddd4'; ctx.fillRect(0, 0, W, fy);
  for (let x = -40; x < W + 80; x += 160) { ctx.fillStyle = 'rgba(120,150,135,0.10)'; ctx.fillRect(x, 0, 80, fy); }
  ctx.fillStyle = '#a9bcb1'; ctx.fillRect(0, fy - 330, W, 330); p.line([[0, fy - 330], [W, fy - 330]], 7, '#6f8579');
  // floor: chequered tiles
  ctx.fillStyle = '#e4dcc8'; ctx.fillRect(0, fy, W, H - fy);
  let y = fy, rh = 70, row = 0; while (y < H) { for (let x = -200 + (row % 2) * 130; x < W + 200; x += 260) { ctx.fillStyle = '#c7bca3'; ctx.fillRect(x, y, 130, rh); } y += rh; rh *= 1.18; row++; }
  p.line([[0, fy], [W, fy]], 8, '#7a6e58');
}
export function mailboxes(x0, y0, cols, rows, bw = 92, bh = 78) {
  const p = spen(NOW(), 44, 5);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = x0 + c * (bw + 8), y = y0 + r * (bh + 8);
    quad(roundPoly([[x, y], [x + bw, y], [x + bw, y + bh], [x, y + bh]], 8), '#aab2bf', p, 5);
    p.line([[x + 16, y + bh * 0.42], [x + bw - 16, y + bh * 0.42]], 7, '#454b58'); text(String(101 + r * cols + c), x + bw / 2, y + bh * 0.76, 22, '#3a4150');
  }
}
// elevator: frame rect (x0,y0,w,h); open 0..1 (doors slide apart); disp = text for the floor display above
export function elevator(x0, y0, w, h, open = 0, disp = '4', o = {}) {
  const p = spen(NOW(), 56, 8), fr = 26;
  quad(roundPoly([[x0 - fr, y0 - fr], [x0 + w + fr, y0 - fr], [x0 + w + fr, y0 + h], [x0 - fr, y0 + h]], 10), '#7d8594', p, 8);
  ctx.fillStyle = o.inside || '#efe2b8'; ctx.fillRect(x0, y0, w, h);
  p.line([[x0, y0 + h * 0.55], [x0 + w, y0 + h * 0.55]], 10, '#aab2bf');   // hand rail
  const pw = (w / 2) * (1 - open);
  for (const [xl, xr] of [[x0, x0 + pw], [x0 + w - pw, x0 + w]]) {
    if (pw < 4) continue;
    quad([[xl, y0], [xr, y0], [xr, y0 + h], [xl, y0 + h]], '#bcc3cf', p, 7);
    for (let i = 1; i < 5; i++) { const lx = xl + (xr - xl) * i / 5; p.line([[lx, y0 + 20], [lx, y0 + h - 20]], 3, 'rgba(120,130,150,0.45)'); }
  }
  const dw = o.dispW || 200, dh = 84, dx = x0 + w / 2, dy = y0 - fr - dh / 2 - 18;
  quad(roundPoly([[dx - dw / 2, dy - dh / 2], [dx + dw / 2, dy - dh / 2], [dx + dw / 2, dy + dh / 2], [dx - dw / 2, dy + dh / 2]], 14), '#1a1620', p, 7);
  text(disp, dx, dy + 4, dh * 0.7, '#ff5a3a');
  return { dx, dy };
}
export function sweat(x, y, r = 22) { ctx.save(); ctx.fillStyle = '#bfe6ff'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y - r * 2); ctx.quadraticCurveTo(x + r * 1.1, y - r * 0.3, x + r, y + r * 0.2); ctx.arc(x, y + r * 0.2, r, 0, Math.PI); ctx.quadraticCurveTo(x - r * 1.1, y - r * 0.3, x, y - r * 2); ctx.fill(); ctx.stroke(); ctx.restore(); }
export function speed(x, y, len, n, col = 'rgba(42,34,48,0.55)', gap = 46, lw = 9) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const yy = y + (i - (n - 1) / 2) * gap, l = len * (0.6 + 0.4 * hash(i + 7)); ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + l, yy); ctx.stroke(); } ctx.restore(); }
export function arcs(cx, cy, r, a0, a1, n = 3, col = 'rgba(42,34,48,0.7)', lw = 9) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.arc(cx, cy, r + i * 34, a0, a1); ctx.stroke(); } ctx.restore(); }
export function tag(txt, x, y, w = 280, h = 84, size = 48, col = '#ff9a8a') { const p = spen(NOW(), 63, 5); quad(roundPoly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], 16), '#1a1620', p, 6); text(txt, x, y + 3, size, col); }
