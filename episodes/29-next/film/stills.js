// UNIT 4B · Tập 20 "The Wrong Wave" — 3 KEY STILLS (row 1 hook, row 6b peak, row 9 punch), full-bleed 9:16. render(0|1|2).
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, text, title, glowBlob, armTube, steve, hand, paper, panel, boilFrame, quad, roundPoly, ellipsePts } from './flat.js';
import { capText, tint } from './props.js';
import { person, lobbyBG, mailboxes, elevator, sweat, speed, arcs } from './extras.js';

const TITLE = ['POV: you waved back.', "It wasn't for you."];
function openHand(x, y, r) {
  const p = spen(0.1, 75, 6);
  for (const [a, k] of [[-2.05, 0.85], [-1.55, 1.1], [-1.05, 1.15], [-0.55, 1.0]]) {
    const bx = x + Math.cos(a) * r * 0.7, by = y + Math.sin(a) * r * 0.7, ex = x + Math.cos(a) * r * (0.7 + k * 0.75), ey = y + Math.sin(a) * r * (0.7 + k * 0.75);
    p.line([[bx, by], [ex, ey]], r * 0.36, SK); p.line([[bx, by], [ex, ey]], 3, INK);
  }
  p.line([[x - r * 0.6, y + r * 0.1], [x - r * 1.15, y - r * 0.25]], r * 0.34, SK);   // thumb
  quad(ellipsePts(x, y + r * 0.1, r * 0.82, r * 0.8, 24), SK, p, 6);
}
function door(x0, y0, w, h) { const p = spen(0.1, 41, 7); quad([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], '#cfe6ee', p, 8); p.line([[x0 + w / 2, y0], [x0 + w / 2, y0 + h]], 6, '#7f93a3'); p.line([[x0 + w / 2 - 14, y0 + h * 0.5], [x0 + w / 2 - 14, y0 + h * 0.58]], 8, '#555'); p.line([[x0 + w / 2 + 14, y0 + h * 0.5], [x0 + w / 2 + 14, y0 + h * 0.58]], 8, '#555'); text('EXIT', x0 + w / 2, y0 - 24, 30, '#d04a3a'); }
function shadowAt(x, y, w) { ctx.fillStyle = 'rgba(42,34,48,0.16)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.14, 0, 0, 7); ctx.fill(); }

// ---------- STILL 1 · row 1: stranger runs at Steve, woman behind him opens her arms, giant waving hand ----------
function still1() {
  lobbyBG({ floorY: 1500 });
  mailboxes(40, 400, 3, 2);
  elevator(800, 520, 230, 800, 0, '4', { dispW: 160 });
  // woman behind Steve (left), arms wide open
  person(175, 1470, 8.6, { color: '#c46a92', dress: true, hairKind: 'long', hair: '#6b3a2a', seed: 60,
    armL: [[-5, 60], [-20, 62], [-34, 76]], armR: [[5, 60], [20, 62], [34, 76]], pose: { eyes: 'happy', mouth: 'smile', brow: 'raised' }, armsFront: true });
  // stranger running in from the right, arms open
  shadowAt(930, 1505, 190);
  person(930, 1500, 9.2, { color: '#4f9a68', hair: '#4a4a52', seed: 70,
    legs: [[[0, 38], [16, 34], [26, 18]], [[0, 38], [-8, 22], [-20, 5]]],
    armL: [[-6, 60], [-24, 66], [-38, 80]], armR: [[6, 60], [24, 62], [38, 70]], pose: { eyes: 'happy', mouth: 'grin', brow: 'raised' }, armsFront: true });
  speed(1000, 1150, 70, 4, 'rgba(42,34,48,0.45)', 70, 8);
  // Steve, mid-wave, big grin
  const s = 17, hcY = 725, X = 440, Y = hcY + 80 * s;
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 1700, 1600 + 300); ctx.clip();
  steve(X, Y, s, { eyes: 'happy', brow: 'raised', mouth: 'grin', look: 0.3, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [250, 1270], [235, 1450]], 56, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [590, 800], [690, 610]], 62, MUSTARD, 34);
  ctx.restore();
  openHand(715, 560, 112);
  arcs(715, 540, 165, -2.5, -0.95, 2, 'rgba(42,34,48,0.7)', 9);
  arcs(715, 540, 165, -0.35, 0.75, 2, 'rgba(42,34,48,0.7)', 9);
  title(TITLE);
  capText(['HEY!'], ['HEY']);
}

// ---------- STILL 2 · row 6b: "And… the OTHER side." one arm high, tiptoe, couple steps back, elevator behind ----------
function still2() {
  lobbyBG({ floorY: 1470 });
  door(30, 500, 210, 970);
  mailboxes(300, 640, 3, 2);
  elevator(560, 520, 330, 850, 0, '4', { dispW: 170 });
  const s = 10.5, X = 250, Y = 1432, hcY = Y - 80 * s;
  shadowAt(X, 1472, 120);
  // couple stepping back, shocked, looking at Steve (left)
  person(800, 1470, 7.2, { color: '#5a7fb8', hair: '#2e2a30', seed: 80,
    legs: [[[0, 38], [8, 20], [17, 3]], [[0, 38], [-3, 20], [-4, 1]]],
    armL: [[-6, 60], [-15, 66], [-17, 80]], armR: [[6, 60], [10, 48], [11, 38]], pose: { eyes: 'wide', mouth: 'O', brow: 'worried', look: -0.9 } });
  person(975, 1470, 6.8, { color: '#c46a92', dress: true, hairKind: 'long', hair: '#6b3a2a', seed: 90,
    legs: [[[0, 36], [8, 20], [16, 3]], [[0, 36], [-3, 20], [-4, 1]]],
    armL: [[-5, 60], [-14, 62], [-14, 78]], armR: [[5, 60], [9, 48], [10, 38]], pose: { eyes: 'wide', mouth: 'small', brow: 'worried', look: -0.9 } });
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 1700, 2600); ctx.clip();
  steve(X, Y, s, { eyes: 'wide', brow: 'worried', mouth: 'strain', look: 0.9, fx: ['sweat'],
    legPts: [[[-3, 38], [-4, 20], [-4, 4], [-1, 0]], [[3, 38], [11, 30], [3, 17], [8, 11]]] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [75, 985], [165, 1060]], 44, MUSTARD, 33);               // left hand on hip (the stretch is over)
  armTube([[X + 8 * s, Y - 60 * s], [455, 700], [425, 470]], 46, MUSTARD, 34);               // right arm straight up
  hand(165, 1062, 33, 0, SK, 71); hand(424, 440, 36, 0, SK, 72);
  ctx.restore();
  arcs(424, 450, 85, -2.6, -1.2, 2, 'rgba(42,34,48,0.65)', 7);
  title(TITLE);
  capText(['And… the OTHER side.'], ['OTHER']);
}

// ---------- STILL 3 · row 9 punch: Steve steps in, doors close, 4 -> R ----------
function still3() {
  lobbyBG({ floorY: 1560 });
  const x0 = 60, y0 = 520, w = 960, h = 1020, open = 0.55;
  const { dx, dy } = elevator(x0, y0, w, h, 0, '', { dispW: 300 });
  // car interior + floor, then Steve, then re-draw the doors closing on him
  ctx.fillStyle = '#efe2b8'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = '#b8aa86'; ctx.fillRect(x0, y0 + h - 110, w, 110);
  spen(0.1, 57, 6).line([[x0, y0 + h - 110], [x0 + w, y0 + h - 110]], 7, '#8a7d5c');
  spen(0.1, 58, 9).line([[x0 + 40, y0 + 560], [x0 + w - 40, y0 + 560]], 10, '#aab2bf');
  const s = 12.5, hcY = 880, X = 540, Y = hcY + 80 * s;
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: 0.38, brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [405, 1330], [395, 1480]], 50, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 60 * s], [655, 1290], [565, 1275]], 50, MUSTARD, 34);   // straightening the tie
  hand(560, 1272, 34, 0, SK, 72);
  ctx.restore();
  // doors sliding shut over the car
  const p = spen(0.1, 56, 7), pw = (w / 2) * (1 - open);
  for (const [xl, xr] of [[x0, x0 + pw], [x0 + w - pw, x0 + w]]) {
    quad([[xl, y0], [xr, y0], [xr, y0 + h], [xl, y0 + h]], '#bcc3cf', p, 7);
    for (let i = 1; i < 4; i++) { const lx = xl + (xr - xl) * i / 4; p.line([[lx, y0 + 20], [lx, y0 + h - 20]], 3, 'rgba(120,130,150,0.45)'); }
  }
  p.line([[x0, y0 + h], [x0 + w, y0 + h]], 12, '#6b7280');
  // floor display: 4 -> R
  text('4', dx - 80, dy + 4, 62, '#7a4a40');
  ctx.fillStyle = '#ff5a3a'; ctx.beginPath(); ctx.moveTo(dx - 36, dy - 14); ctx.lineTo(dx - 36, dy + 22); ctx.lineTo(dx + 4, dy + 4); ctx.closePath(); ctx.fill();
  text('R', dx + 60, dy + 4, 62, '#ff5a3a');
  title(TITLE);
  capText(['…Roof, I guess.'], ['Roof']);
}
const STILLS = [still1, still2, still3];
function render(i) {
  window.T_NOW = 0.1;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none';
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
