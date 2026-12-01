// UNIT 4B · Tập 22 "Phone on face" — 3 KEY STILLS (row 1 hook overhead, row 6 peak, row 9 punch). render(0|1|2).
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, text, title, glowBlob, armTube, steve, hand, paper, panel, boilFrame, quad, roundPoly, ellipsePts } from './flat.js';
import { capText, tint, glow } from './props.js';
import { speed, arcs, tag } from './extras.js';

const TITLE = ['POV: your phone falls', 'on your face in bed'];
function bed(pillowY) {
  ctx.fillStyle = '#46557a'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#7a5a44'; ctx.fillRect(0, 350, W, 90); spen(0.1, 6, 8).line([[0, 440], [W, 440]], 9, INK);
  ctx.fillStyle = '#8fa8d8'; ctx.fillRect(0, 440, W, H - 440);
  for (let y = 1120; y < 1500; y += 90) spen(0.1, 8 + y, 5).line([[0, y], [W, y + 18]], 5, 'rgba(60,80,130,0.35)');
  const p = spen(0.1, 7, 8); quad(roundPoly([[130, 470], [950, 470], [980, pillowY], [100, pillowY]], 70), '#f4f0ea', p, 8);
}
function phone(cx, cy, w, h, rot, screen) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); const p = spen(0.1, 77, 6);
  quad(roundPoly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 40), '#1b1b22', p, 8);
  ctx.fillStyle = screen; ctx.beginPath(); ctx.roundRect(-w / 2 + 16, -h / 2 + 22, w - 32, h - 44, 26); ctx.fill();
  if (screen !== '#0b0d12') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-w * 0.12, -h * 0.08); ctx.lineTo(-w * 0.12, h * 0.08); ctx.lineTo(w * 0.14, 0); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function clampLamp(x, y, tx, ty) {
  const p = spen(0.1, 31, 9); ctx.fillStyle = '#555c6e'; ctx.fillRect(x - 30, 396, 60, 80); p.line([[x, 400], [x + (tx - x) * 0.4, y + 40], [tx, ty]], 14, '#3a3f4e');
  quad(ellipsePts(tx, ty, 44, 30, 20), '#ffd84a', p, 7);
}
function bigLamp(cx, cy, hx, hy) {
  const p = spen(0.1, 32, 10); ctx.fillStyle = '#555c6e'; ctx.fillRect(cx - 40, 380, 80, 110); spen(0.1, 33, 6).line([[cx - 40, 490], [cx + 40, 490]], 7, INK);
  const jx = cx - 90, jy = cy + 190; p.line([[cx, 470], [jx, jy], [hx, hy]], 16, '#3a3f4e');
  ctx.fillStyle = '#9aa1b5'; for (const [x, y] of [[cx, 470], [jx, jy]]) { ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); }
  quad([[hx - 40, hy - 20], [hx + 40, hy - 20], [hx + 90, hy + 70], [hx - 90, hy + 70]], '#ffd84a', p, 8);
  ctx.fillStyle = '#fff6b0'; ctx.beginPath(); ctx.ellipse(hx, hy + 72, 70, 16, 0, 0, 7); ctx.fill();
}
function still1() {
  bed(1500);
  const s = 20, hcY = 730, X = 430, Y = hcY + 80 * s;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'wide', brow: 'raised', mouth: 'small', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [190, 1250], [260, 1050]], 54, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [800, 1250], [830, 1000]], 54, MUSTARD, 34);
  ctx.restore();
  const px = X + 10, py = hcY + 215;
  ctx.fillStyle = 'rgba(40,30,60,0.35)'; ctx.beginPath(); ctx.ellipse(px - 10, py + 120, 110, 150, 0.2, 0, 7); ctx.fill();
  for (const dx of [-70, -20, 40, 90]) spen(0.1, 300 + dx, 6).line([[px + dx - 30, py - 300], [px + dx - 20, py - 175]], 7, 'rgba(255,255,255,0.8)');
  phone(px, py - 20, 180, 290, 0.25, '#2b3a63');
  tag('1:04 AM', 850, 505, 260, 70, 40, '#cfe0ff');
  clampLamp(80, 470, 100, 540);
  glow(100, 560, 300, '255,220,120', 0.3);
  title(TITLE);
  capText(['One more VIDEO.'], ['VIDEO']);
}
function still2() {
  bed(1500);
  const s = 14, hcY = 930, X = 400, Y = hcY + 80 * s;
  armTube([[X - 8 * s, Y - 60 * s], [X - 360, hcY + 160], [X - 190, hcY - 30]], 46, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [X + 360, hcY + 160], [X + 190, hcY - 30]], 46, MUSTARD, 34);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: 0.3, brow: 'flat', mouth: 'smile', look: 0.4, legPts: [], fx: [] }, 0, 0, false);
  ctx.restore();
  bigLamp(940, 470, 840, 640);
  phone(840, 860, 230, 400, 0.08, '#2b3a63');
  ctx.fillStyle = 'rgba(235,225,190,0.97)'; for (const yy of [770, 930]) { ctx.save(); ctx.translate(840, yy); ctx.rotate(0.08); ctx.fillRect(-130, -20, 260, 40); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-130, -20, 260, 40); ctx.restore(); }
  glow(840, 860, 480, '210,225,255', 0.28);
  tag('GRAVITY 43 – STEVE 0', 540, 1390, 760, 96, 52, '#ffd84a');
  title(TITLE);
  capText(['ENGINEERING.'], ['ENGINEERING']);
}
function still3() {
  bed(1500);
  const s = 20, hcY = 760, X = 540, Y = hcY + 80 * s;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: 0.4, brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X + 8 * s, Y - 60 * s], [800, 1180], [840, 1060]], 54, MUSTARD, 34);
  armTube([[X - 8 * s, Y - 60 * s], [300, 1260], [210, 1230]], 50, MUSTARD, 33);
  ctx.restore();
  glow(540, 760, 470, '170,210,255', 0.55);
  phone(540, 760, 330, 640, 0.05, '#0b0d12');
  // tiny thumbs-up
  hand(200, 1235, 40, 0, SK, 72); const p = spen(0.1, 73, 6); quad(roundPoly([[185, 1205], [215, 1205], [215, 1130], [185, 1130]], 14), SK, p, 6);
  title(TITLE);
  capText(['…Worth it.'], ['Worth']);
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
