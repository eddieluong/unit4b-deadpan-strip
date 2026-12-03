// Tập 23 STORYFIX keyframes (?story=1): window.renderStory(name). Reuses scene.js helpers (exported) + props23.
import './scene.js';
import { mouthT, person, armU, thought, pfff, kf, cam, eio, eo, lin, legsWalk, captions, speedLines } from './scene.js';
import { paper, panel, boilFrame, W, H, ctx, INK, SK, MUSTARD, spen, lerp, clamp01, seg, text, strokedText, title, quad, roundPoly, ellipsePts, armTube, hand } from './flat.js';
import { glow } from './props.js';
import { kitchenWall, livingWall, doorway, fridge, coffeeMachine, mug, bubble, sofa, dreamFx, vhsTag } from './props23.js';

const FL = 1420;
const tallyMark = (p, x, y, h = 150, k = 1) => p.line([[x, y], [x + 6, y + h * k]], 14, '#2a2a6a');
function tally(t) {   // 01: sticky note on the door frame, his hand adds mark 3
  kitchenWall(); livingWall();
  const p = spen(0.1, 41, 9);
  ctx.fillStyle = '#f4efe4'; ctx.fillRect(0, 0, 150, H); p.line([[150, 0], [150, H]], 10, INK);   // door frame
  ctx.fillStyle = '#e6d3c0'; ctx.fillRect(-10, 0, 140, H);
  const pg = clamp01((t - 4.1) / 0.55), ap = eo(clamp01((t - 3.85) / 0.25));
  ctx.save(); ctx.translate(560, 820); ctx.rotate(-0.05);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-300, -330, 620, 700);
  ctx.fillStyle = '#ffe66a'; ctx.fillRect(-310, -340, 620, 700); const q = spen(0.1, 42, 7); q.line([[-310, -340], [310, -340], [310, 360], [-310, 360], [-310, -340]], 8, INK);
  text('FORGOT WHY:', 0, -230, 84, '#2a2230', 'Patrick Hand', 0, '400');
  const pt = spen(0.1, 43, 9); for (let i = 0; i < 2; i++) pt.line([[-190 + i * 80, -90], [-182 + i * 80, 150]], 18, '#2a2a6a');
  const third = [[-30, -90], [-22, 150]];
  if (pg > 0) pt.line([[-30, -90], [-30 + 8 * pg, -90 + 240 * pg]], 18, '#c02a2a');
  ctx.restore();
  // his hand + marker from the right
  const hx = lerp(900, 530 + 8 * pg + 95, ap), hy = lerp(1000, 730 + 240 * pg + 150, ap);
  armTube([[1200, 1250], [900, 1160], [hx + 40, hy + 40]], 90, MUSTARD, 34); hand(hx + 20, hy + 20, 62, 0, SK, 72);
  quad(roundPoly([[hx - 100, hy - 6], [hx + 10, hy - 6], [hx + 10, hy + 22], [hx - 100, hy + 22]], 8), '#c02a2a', spen(0.1, 44, 6), 6);
}
function sofaQ(t, hop0) {   // 02: the lonely "?" bubble on the cushion
  const hop = hop0 ?? Math.sin(clamp01((t - 8.25) / 0.35) * Math.PI) + 0.08 * Math.sin(t * 5);
  livingWall(); cam(kf(t, [[7.2, 1.12], [8.8, 1.3]], lin), 540, 1050, () => {
    sofa(540, 1140, 900);
    const b = hop, y = 1062 - 45 * b, sq = 1 + 0.12 * (1 - b) , rx = 120 * sq, ry = 88 / sq;
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(540, 1138, 110 - 18 * b, 14, 0, 0, 7); ctx.fill();
    bubble(540, y, rx, ry, [540, y + ry + 30]);
    text('?', 540, y + 8, 120, '#2a2230');
    for (const sx of [-1, 1]) { ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(540 + sx * 38, y + 40, 6, 0, 7); ctx.fill(); }
  });
}
function bigMug(x, yb, w, fill = 0) {   // shared by 06 and 07: white mug, handle on the RIGHT, empty rim ellipse
  const h = w * 0.95, p = spen(0.1, 46, 8), rx = w / 2, ry = w * 0.13;
  ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = w * 0.09; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x + rx * 0.95, yb - h * 0.52, w * 0.24, -1.5, 1.5); ctx.stroke();
  ctx.strokeStyle = '#f4f0ea'; ctx.lineWidth = w * 0.045; ctx.beginPath(); ctx.arc(x + rx * 0.95, yb - h * 0.52, w * 0.24, -1.5, 1.5); ctx.stroke(); ctx.restore();
  quad(roundPoly([[x - rx, yb - h], [x + rx, yb - h], [x + rx * 0.86, yb - 10], [x - rx * 0.86, yb - 10]], 40), '#f4f0ea', p, 8);
  ctx.fillStyle = '#f4f0ea'; ctx.beginPath(); ctx.ellipse(x, yb - 8, rx * 0.86, ry * 0.45, 0, 0, 7); ctx.fill();
  const e = ellipsePts(x, yb - h, rx, ry, 40);
  ctx.fillStyle = '#d9d2c6'; ctx.beginPath(); e.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.fill(); p.outline(e, true, 8);
  ctx.fillStyle = fill ? '#4a2c1c' : '#b9b0a2'; ctx.beginPath(); ctx.ellipse(x, yb - h + ry * 0.12, rx * 0.88, ry * 0.8, 0, 0, 7); ctx.fill();
}
function fridgePOV(t, light = 1) {   // 03
  cam(kf(t, [[8.8, 1.0], [11.3, 1.08]], lin), 540, 1000, () => fridgeInner(t));
  ctx.fillStyle = `rgba(4,6,10,${0.94 * (1 - light)})`; ctx.fillRect(0, 0, W, H);
}
function fridgeInner(t) {
  kitchenWall(); ctx.fillStyle = 'rgba(40,50,60,0.25)'; ctx.fillRect(0, 0, W, H);
  glow(540, 1000, 900, '255,248,190', 0.55);
  const s = 17, hcY = 1010, Y = hcY + 80 * s;
  person(540, Y, s, { pose: { eyes: 'dot', lid: 0.45, brow: 'flat', mouth: 'line', look: 0 }, L: [-5, -20], R: [22, 6], bendR: 2 });
  const p = spen(0.1, 45, 12);
  ctx.fillStyle = '#e9eef0'; ctx.fillRect(0, 0, 90, H); ctx.fillRect(W - 90, 0, 90, H); ctx.fillRect(0, 170, W, 90);
  p.line([[90, 260], [W - 90, 260]], 10, INK); p.line([[90, 170], [90, H]], 10, INK); p.line([[W - 90, 170], [W - 90, H]], 10, INK);
  ctx.fillStyle = 'rgba(255,248,190,0.85)'; ctx.fillRect(300, 190, 480, 48);
  ctx.fillStyle = '#dfe6ea'; ctx.fillRect(90, 1430, W - 180, 70); p.line([[90, 1430], [W - 90, 1430]], 10, INK);
  const item = (x, w, h, col, cap) => { quad(roundPoly([[x, 1430 - h], [x + w, 1430 - h], [x + w, 1430], [x, 1430]], 14), col, p, 7); if (cap) { ctx.fillStyle = cap; ctx.fillRect(x + w * 0.2, 1430 - h - 22, w * 0.6, 26); } };
  item(780, 120, 140, '#e8d890'); item(250, 90, 230, '#f4f6f8', '#2a6ad0'); item(930, 40, 170, '#7ab05a', '#f0f0f0'); item(100, 130, 70, '#f2e24a');
  item(370, 55, 110, '#d96a4a', '#2a2230');
  // his hand gripping the fridge door edge (right side)
  hand(975, 1265, 50, 0, SK, 74);
}
function rewind(t, X, z = 1.0, fx = 540, fy = 960) {   // 04
  cam(z, fx, fy, () => {
    kitchenWall(); fridge(-120, 1420, 230, 800, false); coffeeMachine(140, 1420, 200, 330);
    doorway(560, 1100, 330, 1420, () => { livingWall(); sofa(860, 1150, 520); });
        ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.setLineDash([1, 44]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(250, 1445); ctx.quadraticCurveTo(560, 1475, 830, 1440); ctx.stroke(); ctx.setLineDash([]); ctx.lineDashOffset = 0;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(910, 1440); ctx.lineTo(840, 1395); ctx.lineTo(840, 1485); ctx.closePath(); ctx.fill();
    for (const [fx, fy, r] of [[350, 1415, 0.05], [520, 1430, 0.02], [700, 1415, -0.03]]) {   // reversed footprints: toes toward the fridge
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(fx, fy, 30, 55, r + 1.57, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(fx - 52, fy - 4, 14, 24, r + 1.57, 0, 7); ctx.fill(); }
    ctx.restore();
    person(X, 1420, 11, { pose: { eyes: 'dot', brow: 'worried', mouth: 'small', look: -0.8, lean: -9 }, walk: t * 14, stride: 6, L: [-3, -20], R: [12, 8], mug: true });
    speedLines(X - 380);
  });
  dreamFx({ off: Math.floor(t * 30) });
  ctx.fillStyle = '#140a28'; ctx.beginPath(); ctx.roundRect(745, 370, 300, 120, 24); ctx.fill(); text('◀◀ PLAY', 895, 432, 56, '#ff9ae0');
}
function sitPop(t, b) {   // 05
  livingWall(); cam(1.2, 540, 1000, () => {
    sofa(540, 1140, 900);
    person(540, 1380, 11, { pose: { eyes: 'dot', lid: 0.5, brow: 'flat', mouth: 'line', look: 0.3, sit: true }, L: [-8, -18], R: [8, 12], mug: true });
    const p = spen(0.1, 49, 8);
    ctx.fillStyle = '#8f6cb0'; ctx.fillRect(330, 1175, 420, 175); // cushion front hides the straight legs
    p.line([[330, 1175], [750, 1175]], 8, INK);
    for (const sx of [-1, 1]) {   // bent legs: thigh toward viewer, knee, shin down to the shoe
      const hx = 540 + sx * 38, kx = 540 + sx * 70;
      p.line([[hx, 1170], [kx, 1236], [kx, 1350]], 18, INK);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(kx + sx * 12, 1360, 36, 15, 0, 0, 7); ctx.fill();
    }
    if (!b) { ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(740, 1160, 120, 40, 0, 0, 7); ctx.fill(); ctx.stroke(); text('?', 740, 1166, 64, '#2a2230'); }
    else {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(740, 1166, 100, 14, 0, 0, 7); ctx.fill(); ctx.stroke();
      for (const [cx, cy, r] of [[420, 1140, 40], [380, 1070, 52], [430, 990, 34], [650, 1140, 42], [690, 1060, 54], [640, 985, 36]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.stroke(); }
      strokedText('pfft', 850, 960, 90, '#ffe9a8', 12, -0.08);
    }
  });
}
function sitT(t) {   // 05 animated: he sits on the "?" bubble at 15.6-16.0, pops at 15.88
  const d = eio(seg(t, 15.6, 16.0)), popT = 15.88, pk = seg(t, popT, popT + 0.7), sat = d > 0.5, popped = t >= popT;
  livingWall(); cam(kf(t, [[15.55, 1.1], [16.95, 1.22]], lin), 540, 1000, () => {
    sofa(540, 1140, 900);
    person(540, 1380, 11, { pose: { eyes: 'dot', lid: 0.5, brow: 'flat', mouth: mouthT('s7', t, 'small', 8), look: 0.3, sit: sat }, L: sat ? [-8, -18] : [-4.5, -16], R: sat ? [8, 12] : [4.5, -6], mug: true });
    const p = spen(0.1, 49, 8);
    if (sat) {
      ctx.fillStyle = '#8f6cb0'; ctx.fillRect(330, 1175, 420, 175); p.line([[330, 1175], [750, 1175]], 8, INK);
      for (const sx of [-1, 1]) { const hx = 540 + sx * 38, kx = 540 + sx * 70; p.line([[hx, 1170], [kx, 1236], [kx, 1350]], 18, INK); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(kx + sx * 12, 1360, 36, 15, 0, 0, 7); ctx.fill(); }
    }
    ctx.fillStyle = '#fff'; ctx.strokeStyle = INK;
    if (!popped) {
      const bx = lerp(540, 740, d), by = lerp(1062, 1160, d), rx = lerp(120, 120, d), ry = lerp(88, 40, d);
      ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, 7); ctx.fill(); ctx.stroke(); text('?', bx, by + 6 * (1 - d) + 6, lerp(120, 64, d), '#2a2230');
    } else {
      ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(740, 1166, 100, 14, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.globalAlpha = 1 - 0.6 * pk;
      for (const [cx, cy, r] of [[420, 1140, 40], [380, 1070, 52], [430, 990, 34], [650, 1140, 42], [690, 1060, 54], [640, 985, 36]]) { ctx.beginPath(); ctx.arc(cx, cy - 70 * pk, r * (0.6 + 0.4 * eo(pk * 2)), 0, 7); ctx.fill(); ctx.stroke(); }
      ctx.restore();
      if (t < popT + 0.9) strokedText('pfft', 850, 960 - 20 * pk, 90, '#ffe9a8', 12, -0.08);
    }
  });
}
function otsMug(t) {   // 06 animated 21.0-23.15
  const a = t - 21.0, X = kf(t, [[21.0, 330], [23.15, 610]], eio), s = 11, bob = 6 * Math.sin(a * 5.5);
  cam(kf(t, [[21.0, 1.0], [23.15, 1.1]], lin), 540, 960, () => {
    kitchenWall(); fridge(-60, 1420, 230, 800, false); coffeeMachine(720, 1420, 260, 480);
    person(X, 1400 + 4 * Math.abs(Math.sin(a * 5)), s, { pose: { eyes: 'dot', lid: 0.4, brow: 'worried', mouth: mouthT('s10', t, 'small', 8), look: 0.6, lean: 5 }, walk: a * 10, stride: 3.2, L: [-4, -20], R: [5, -20] });
    bigMug(330, 1760 + bob, 600);
    armTube([[-60, 1900 + bob], [60, 1800 + bob], [150, 1640 + bob]], 130, MUSTARD, 34); hand(175, 1520 + bob, 100, 0, SK, 74);
  });
}
function spoutInsert(t) {   // 07
  cam(kf(t, [[23.5, 1.0], [24.2, 1.06]], lin), 540, 960, () => spoutInner(t));
}
function spoutInner(t) {
  ctx.fillStyle = '#c9d8c4'; ctx.fillRect(0, 0, W, H); kitchenWall();
  const p = spen(0.1, 46, 12);
  ctx.fillStyle = '#34363f'; ctx.fillRect(100, 220, 880, 440); p.line([[100, 220], [980, 220], [980, 660], [100, 660], [100, 220]], 12, INK);   // machine head
  const led = Math.floor(t * 5) % 2 === 0 ? 1 : 0.25; ctx.fillStyle = led > 0.5 ? '#ff3b30' : '#7a2420'; ctx.beginPath(); ctx.arc(860, 320, 36, 0, 7); ctx.fill(); glow(860, 320, 200, '255,70,60', 0.55 * led);
  ctx.fillStyle = '#2a2c34'; ctx.fillRect(200, 660, 680, 120); p.line([[200, 660], [880, 660], [880, 780], [200, 780], [200, 660]], 10, INK);   // brew group
  ctx.fillStyle = '#9aa0ab'; ctx.fillRect(470, 780, 140, 90); p.line([[470, 780], [610, 780], [610, 870], [470, 870], [470, 780]], 10, INK);   // spout
  { const dr = seg(t, 23.9, 24.2); if (dr > 0) { ctx.fillStyle = '#6a3518'; ctx.beginPath(); ctx.ellipse(540, 878 + 40 * dr * dr, 6 + 10 * dr * (1 - dr), 8 + 14 * dr * (1 - dr) + 10 * dr, 0, 0, 7); ctx.fill(); } }
  ctx.fillStyle = '#3a3d47'; ctx.fillRect(100, 1500, 880, 80); p.line([[100, 1500], [980, 1500], [980, 1580], [100, 1580], [100, 1500]], 10, INK);   // drip tray
  ctx.fillStyle = '#23242b'; for (let i = 0; i < 9; i++) ctx.fillRect(140 + i * 90, 1520, 60, 14);
  ctx.fillStyle = '#c8cdd6'; ctx.fillRect(0, 1580, W, 340); p.line([[0, 1580], [W, 1580]], 10, INK);
  bigMug(540, 1500, 600);
  armTube([[1250, 1850], [1080, 1700], [930, 1470]], 130, MUSTARD, 34); hand(910, 1450, 90, 0, SK, 74);
}
const SHOTS = {
  story_01_a: [4.5, t => tally(t)], story_01_b: [5.05, t => tally(t)],
  story_02_a: [8.0, t => sofaQ(t, 0)], story_02_b: [8.5, t => sofaQ(t, 1)],
  story_03: [10.0, t => fridgePOV(t)],
  story_04_a: [12.2, t => rewind(t, 330)], story_04_b: [13.6, t => rewind(t, 640)],
  story_05_a: [16.1, t => sitPop(t, false)], story_05_b: [16.5, t => sitPop(t, true)],
  story_06: [22.0, t => otsMug(t)], story_07: [23.5, t => spoutInsert(t)],
};
window.STORY_NAMES = Object.keys(SHOTS);
window.renderStory = name => {
  const [t, fn] = SHOTS[name]; window.T_NOW = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); fn(t); ctx.restore();
  title(['POV: you walked in', 'and forgot why']); panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(t)); captions(t);
};

export { tally, sofaQ, fridgePOV, rewind, sitT, otsMug, spoutInsert };
