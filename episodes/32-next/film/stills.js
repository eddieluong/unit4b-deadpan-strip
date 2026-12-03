// UNIT 4B · Tập 23 "Forgot Why" — 3 KEY STILLS (a: frame 1 doorway + empty bubble, b: chalk reconstruction, c: punch at the machine). render(0|1|2).
import { W, H, ctx, INK, SK, MUSTARD, spen, text, title, armTube, steve, snug, hand, paper, panel, boilFrame, quad, roundPoly, ellipsePts } from './flat.js';
import { capText, glow } from './props.js';
import { kitchenWall, livingWall, doorway, fridge, coffeeMachine, mug, bubble, bang, sofa, chalk, marker, dreamFx, vhsTag } from './props23.js';

const TITLE = ['POV: you walked in', 'and forgot why'];
function still1() {
  livingWall();
  doorway(120, 960, 330, 1420, () => { kitchenWall(); fridge(640, 1420, 230, 800, true); coffeeMachine(190, 1420, 200, 330); });
  const s = 16, hcY = 1090, X = 500, Y = hcY + 80 * s;
  bubble(540, 610, 460, 230, [X, hcY - 15 * s]);
  bang(540, 620, 360);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1480); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [200, 1330], [230, 1190]], 52, MUSTARD, 33);        // finger-raised arm
  armTube([[X + 8 * s, Y - 60 * s], [850, 1300], [870, 1360]], 52, MUSTARD, 34);          // mug arm, hangs at the side
  hand(230, 1170, 38, 0, SK, 72); const pp = spen(0.1, 73, 6); quad(roundPoly([[218, 1160], [242, 1160], [242, 1060], [218, 1060]], 12), SK, pp, 6);
  mug(895, 1470, 130); hand(870, 1370, 40, 0, SK, 74);
  ctx.restore();
  title(TITLE);
  capText(['Okay. I came in here FOR…'], ['FOR']);
}
function still2() {
  livingWall();
  sofa(540, 1090, 900);
  const s = 9, X = 540, Y = 1558;   // rotated -90 about (540,1130): local (x,y) -> screen (540+(y-1130), 1130-(x-540)); head ends up left
  ctx.save(); ctx.translate(540, 1130); ctx.rotate(-Math.PI / 2); ctx.translate(-540, -1130);
  steve(X, Y, s, { eyes: 'dot', brow: 'flat', mouth: 'line', look: 0, fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 58 * s], [X - 60, Y - 48 * s], [X - 8, Y - 44 * s]], 30, MUSTARD, 33);
  armTube([[X + 8 * s, Y - 58 * s], [X + 60, Y - 48 * s], [X + 8, Y - 44 * s]], 30, MUSTARD, 34);
  ctx.restore();
  // chalk outline (screen space): head ring + torso/legs polygon
  chalk(ellipsePts(248, 1130, 185, 185, 28));
  chalk([[420, 1010], [760, 1020], [790, 1050], [990, 1040], [1010, 1130], [990, 1220], [790, 1210], [760, 1240], [420, 1250], [380, 1130]]);
  // remote on the chest, sock half off, mug on the floor
  ctx.save(); ctx.translate(560, 1130); ctx.rotate(0.1); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.roundRect(-70, -22, 140, 44, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#ff5a4a'; ctx.beginPath(); ctx.arc(-40, 0, 9, 0, 7); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(900, 1090, 100, 44, 16); ctx.fill(); ctx.stroke();
  mug(360, 1405, 110);
  marker(1, 560, 1400); marker(2, 930, 1400); marker(3, 200, 1400);
  dreamFx(); vhsTag(880, 400);
  title(TITLE);
  capText(['Full. RECONSTRUCTION.'], ['RECONSTRUCTION']);
}
function still3() {
  kitchenWall();
  fridge(-90, 1420, 230, 780, true, { lid: 0.3 });
  coffeeMachine(640, 1280, 300, 560);
  const sp = spen(0.1, 62, 6); ctx.fillStyle = '#7a3d1e'; ctx.fillRect(776, 1012, 28, 160); sp.line([[776, 1012], [776, 1172]], 5, INK); sp.line([[804, 1012], [804, 1172]], 5, INK);
  const s = 13, hcY = 1000, X = 300, Y = hcY + 80 * s;
  ctx.fillStyle = '#9a7a56'; ctx.fillRect(0, 1280, W, 160); spen(0.1, 63, 7).line([[0, 1280], [W, 1280]], 8, INK);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: 0.4, brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X + 8 * s, Y - 60 * s], [560, 1260], [720, 1210]], 48, MUSTARD, 34);
  armTube([[X - 8 * s, Y - 60 * s], [130, 1320], [170, 1400]], 48, MUSTARD, 33);
  mug(790, 1285, 140, '#f4f0ea', 0.55); hand(715, 1215, 38, 0, SK, 74);
  ctx.restore();
  title(TITLE);
  capText(['…THAT’s why.'], ['THAT']);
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
