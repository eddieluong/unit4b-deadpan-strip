// shared kitchen props for Tập 24 (stills.js + scene.js)
import { W, H, ctx, INK, SK, MUSTARD, spen, text, glowBlob, quad, roundPoly, ellipsePts, hash } from './flat.js';
import { glow } from './props.js';
export const pts4 = (x, y, w, h) => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];

// ---------- kitchen ----------
export function kitchenBG(floorY = 1560) {
  ctx.fillStyle = '#f2e3c4'; ctx.fillRect(0, 0, W, floorY);
  ctx.fillStyle = '#d7c6a4'; for (let x = 0; x < W; x += 180) ctx.fillRect(x, 0, 90, floorY);   // wall stripes
  ctx.fillStyle = '#a98a68'; ctx.fillRect(0, floorY, W, H - floorY);
  spen(0.1, 40, 6).line([[0, floorY], [W, floorY]], 8, INK);
}
export function counter(y, x0 = -20, x1 = W + 20) {   // counter top at y, cabinet front below
  const p = spen(0.1, 44, 7);
  quad([[x0, y], [x1, y], [x1, y + 36], [x0, y + 36]], '#e8e2d6', p, 7);
  quad([[x0 + 10, y + 36], [x1 - 10, y + 36], [x1 - 10, 1560], [x0 + 10, 1560]], '#6f93a8', p, 7);
  for (let x = x0 + 190; x < x1; x += 330) spen(0.1, 45 + x, 5).line([[x, y + 70], [x, 1530]], 5, 'rgba(42,34,48,0.5)');
}
export function fridge(open = true) {   // right side; freezer cavity open at the top
  const p = spen(0.1, 50, 8);
  quad([[600, 300], [1110, 300], [1110, 1560], [600, 1560]], '#dfe5ee', p, 8);
  if (open) {
    quad([[640, 340], [1070, 340], [1070, 800], [640, 800]], '#bfe6f5', p, 7);
    for (const y of [520, 660]) p.line([[640, y], [1070, y]], 6, '#7fb7cf');
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (const [x, y] of [[700, 420], [900, 470], [1000, 590], [760, 730]]) { ctx.beginPath(); ctx.arc(x, y, 18, 0, 7); ctx.fill(); }
    glow(860, 560, 520, '170,225,255', 0.55);
  }
  p.line([[600, 830], [1110, 830]], 8, INK);
  p.line([[650, 880], [650, 1100]], 14, '#8d97a8');
}
export function fog(k = 1, a = 0.55, dy = 0, t = 0.1) {   // cold mist: wispy, low-alpha, soft ellipses drifting down and sideways
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const spots = [[780, 800, 330, 70], [640, 900, 300, 60], [900, 940, 260, 65], [520, 1040, 280, 55], [800, 1050, 340, 60], [960, 1120, 200, 50], [420, 1180, 240, 45]];
  spots.forEach(([x, y, rx, ry], i) => {
    const dx = 14 * Math.sin(t * 1.3 + i), yy = y + dy + ((t * 24 + i * 40) % 80) * 0.5, g = ctx.createRadialGradient(x + dx, yy, 8, x + dx, yy, rx * k);
    g.addColorStop(0, `rgba(225,245,255,${0.34 * a / 0.55})`); g.addColorStop(1, 'rgba(225,245,255,0)');
    ctx.save(); ctx.translate(x + dx, yy); ctx.scale(1, ry / rx); ctx.translate(-(x + dx), -yy); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + dx, yy, rx * k, 0, 7); ctx.fill(); ctx.restore();
  });
  ctx.restore();
}
export function crumb(x, y, k = 1, spark = 1) {   // ice crumb + tink spark
  const cp = spen(0.1, 90, 4);
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.3); quad([[-24, -16], [18, -26], [30, 8], [-6, 22]], '#e8f8ff', cp, 5); ctx.restore();
  if (spark > 0) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.globalAlpha = Math.min(1, spark);
    for (let q = 0; q < 6; q++) { const a = -Math.PI * (0.05 + 0.9 * q / 5) - 0.2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 54 * k, y + 20 + Math.sin(a) * 54 * k); ctx.lineTo(x + Math.cos(a) * (84 + 16 * (q % 2)) * k, y + 20 + Math.sin(a) * (84 + 16 * (q % 2)) * k); ctx.stroke(); }
    ctx.restore(); }
}
export function note(x, y, rot, lines, sz = 40) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const p = spen(0.1, 66, 5);
  quad([[-130, -110], [130, -110], [130, 110], [-130, 110]], '#ffe66a', p, 5);
  lines.forEach((l, i) => text(l, 0, -50 + i * (sz + 8), sz, INK, 'Patrick Hand', 0, '400'));
  ctx.restore();
}
export function tray(cx, cy, w, h, rot) {   // empty ice-cube tray, 2 x 5 wells, seen from slightly above
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); const p = spen(0.1, 72, 8);
  quad(roundPoly(pts4(0, 0, w, h), 46), '#8fd3ee', p, 9);
  const cw = (w - 100) / 5, ch = (h - 110) / 2;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) {
    const x = -w / 2 + 50 + cw * (c + 0.5), y = -h / 2 + 55 + ch * (r + 0.5);
    quad(roundPoly(pts4(x, y, cw - 26, ch - 26), 26), '#4d9cc0', p, 6);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(x - cw / 2 + 24, y - ch / 2 + 22, 22, 8);
  }
  ctx.restore();
}
export function glass(x, y, w, h, fill = '#a8541f') {   // soda glass, x = centre, y = bottom
  const p = spen(0.1, 74, 6);
  quad([[x - w / 2, y - h], [x + w / 2, y - h], [x + w * 0.4, y], [x - w * 0.4, y]], 'rgba(235,245,250,0.9)', p, 6);
  quad([[x - w * 0.46, y - h * 0.8], [x + w * 0.46, y - h * 0.8], [x + w * 0.38, y - 8], [x - w * 0.38, y - 8]], fill, p, 4);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x - w * 0.34, y - h * 0.7, 12, h * 0.45);
}
export function bowl(x, y, w, spoonUp) {
  const p = spen(0.1, 75, 6);
  quad(roundPoly([[x - w / 2, y - w * 0.28], [x + w / 2, y - w * 0.28], [x + w * 0.3, y + 4], [x - w * 0.3, y + 4]], 40), '#f7f3ea', p, 6);
  ctx.fillStyle = '#e8d49a'; ctx.beginPath(); ctx.ellipse(x, y - w * 0.28, w * 0.46, w * 0.08, 0, 0, 7); ctx.fill(); p.outline(ellipsePts(x, y - w * 0.28, w * 0.46, w * 0.08, 24), true, 5);
  if (!spoonUp) { p.line([[x + 10, y - w * 0.3], [x + w * 0.42, y - w * 0.42]], 10, '#c9d0dc'); }
}

