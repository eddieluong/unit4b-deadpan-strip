// UNIT 4B · Tập 24 — the three key compositions as functions (stills.js draws them static; scene.js animates them).
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, lerp, text, armTube, steve, snug, hand, drop, quad, roundPoly, ellipsePts, drawCharacter, tie, NOARM } from './flat.js';
import { tint, glow } from './props.js';
import { pts4, kitchenBG, counter, fridge, fog, crumb, note, tray, glass, bowl } from './kitchen.js';

// ---------- 1 · HOOK: the empty tray up to the camera ----------
// o: t, dx/dy (tray shake), cr = crumb y (null = none), spark 0..1, look, brow
export function hook(o = {}) {
  const t = o.t ?? 0.1;
  kitchenBG(); fridge(true); counter(1400, -20, 600); fog(0.8, 0.5, -90, t);
  const s = 16, hcY = 700, X = 360, Y = hcY + 80 * s, sh = Y - 60 * s, dx = o.dx ?? 0, dy = o.dy ?? 0;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: 0, brow: o.brow ?? 'angry', mouth: o.mouth ?? 'teeth', look: o.look ?? 0.2, legPts: [], fx: ['blush_heavy', 'sweat', 'vein'] }, 0, 0, false);
  tint(X, hcY, 300, '255,90,80', 0.4);
  armTube([[X - 8 * s, sh], [150, 1130], [135, 1270 + dy * 0.5]], 54, MUSTARD, 33);
  armTube([[X + 8 * s, sh], [650 + dx * 0.5, 960 + dy * 0.5], [860 + dx, 1010 + dy]], 54, MUSTARD, 34);
  ctx.restore();
  glass(130, 1360 + dy * 0.5, 150, 250);
  hand(135, 1268 + dy * 0.5, 46, 0, SK, 71);
  tray(660 + dx, 1250 + dy, 880, 560, -0.07 + dx * 0.002);
  hand(865 + dx, 1020 + dy, 46, 0, SK, 72);
  drop(560, 520, 14); drop(215, 800, 13);
  const cr = o.cr === undefined ? 1610 : o.cr;
  if (cr !== null) crumb(990, cr, 1.0, o.spark ?? 1);
}

// ---------- 2 · MID: the night-vision phone ----------
// screen rect for the phone drawn at centre (540,1000), 960 x 1440. o: X (figure x), lh/rh hand targets [dx,dy] in units from the shoulder, tray: 'hand'|'cavity'|'none',
// trayAt [x,y] override, cube: 0..1 position of the cube (null none), pat 0..1 note bounce, fig (false = empty freezer), t
export function night(o = {}) {
  const px = 540, py = 1000, pw = 960, ph = 1440, t = o.t ?? 0.1, p = spen(0.1, 77, 8);
  if (!o.full) quad(roundPoly(pts4(px, py, pw, ph), 80), '#1b1b22', p, 10);
  const sx = o.full ? 6 : px - pw / 2 + 36, sy = o.full ? 6 : py - ph / 2 + 40, sw = o.full ? W - 12 : pw - 72, sh2 = o.full ? H - 12 : ph - 80;   // o.full: no phone border (story frames)
  ctx.save(); ctx.beginPath(); ctx.roundRect(sx, sy, sw, sh2, o.full ? 0 : 50); ctx.clip();
  if (o.zoom) { ctx.save(); ctx.translate(540, 960); ctx.scale(o.zoom, o.zoom); ctx.translate(-540, -(o.zoomY ?? 1150)); }
  ctx.fillStyle = '#143a1c'; ctx.fillRect(sx, sy, sw, sh2);
  ctx.fillStyle = '#1c4a26'; ctx.fillRect(sx, sy + 1000, sw, 400);   // floor
  // fridge: wide, freezer open on the right half
  const q = spen(0.1, 51, 8);
  quad([[220, 700], [905, 700], [905, 1620], [220, 1620]], '#3a8a48', q, 8);
  quad([[640, 760], [880, 760], [880, 1060], [640, 1060]], '#0c2a12', q, 7);
  for (const y of [860, 960]) q.line([[640, y], [880, y]], 5, '#2c6a38');
  glow(760, 900, 280, '170,255,170', 0.5);
  q.line([[220, 1090], [905, 1090]], 8, '#0e3016');
  // the note on the left door
  const nb = o.pat ? -10 * Math.sin(o.pat * Math.PI) : 0;
  ctx.save(); ctx.translate(290, 1130); ctx.rotate(0.04); ctx.scale(1, 1);
  ctx.fillStyle = '#b7f5a6'; ctx.fillRect(-112, -102 + nb * 0, 224, 204); ctx.strokeStyle = '#0d2a14'; ctx.lineWidth = 4; ctx.strokeRect(-112, -102, 224, 204);
  text('REFILL IT.', 0, -34, 38, '#0d2a14', 'Patrick Hand', 0, '400'); text('I SEE YOU.', 0, 18, 38, '#0d2a14', 'Patrick Hand', 0, '400');
  ctx.restore();
  // the figure
  if (o.fig !== false) {
    const s = 8.2, X = o.X ?? 540, Y = 1610, sh = Y - 60 * s, bob = o.bob ?? 0;
    const lhP = o.lhP ?? [410, 1130], rhP = o.rhP ?? [716, 960], st = bob ? { headDy: bob } : {};
    drawCharacter(ctx, 'steve', X, Y + (bob ? -Math.abs(bob) * 2 : 0), s, { hair: 0, bags: 1, eyes: 'dot', lid: 0.78, brow: 'flat', mouth: 'small', look: 0, arm: 'down', armL: NOARM, armR: NOARM, noShadow: true, fx: [], ...st }, { frame: 0 });
    tie(X, Y, s, false);
    ctx.fillStyle = 'rgba(210,255,210,0.34)'; for (let yy = sh + 30; yy < Y - 38 * s - 6; yy += 34) ctx.fillRect(X - 6.2 * s, yy, 12.4 * s, 11);   // pyjama stripes on the torso
    for (const l of [-1, 1]) { ctx.fillStyle = 'rgba(150,230,170,0.7)'; ctx.beginPath(); ctx.ellipse(X + l * 5 * s, Y + 4, 3.4 * s, 1.6 * s, 0, 0, 7); ctx.fill(); }   // slippers
    // the tray
    armTube([[X - 8 * s, sh], [(X - 8 * s + lhP[0]) / 2, Math.max(sh, lhP[1]) + 50], lhP], 46, '#e8b830', 33);
    armTube([[X + 8 * s, sh], [(X + 8 * s + rhP[0]) / 2, Math.max(sh, rhP[1]) + 50], rhP], 46, '#e8b830', 34);
    hand(lhP[0], lhP[1], 38, 0, SK, 71);
    const ta = o.trayAt;
    if (o.tray !== 'none') {
      const tc = ta || [rhP[0] + 84, rhP[1] - 6];
      tray(tc[0], tc[1], 250, 150, 0);
      hand(rhP[0], rhP[1], 38, 0, SK, 72);
      if (o.cube != null) { const c = o.cube, cx = lerp(tc[0] + 10, X + 30, c), cy = lerp(tc[1] - 4, Y - 84 * s + 10, c * c); ctx.fillStyle = '#e8ffe8'; ctx.fillRect(cx - 20, cy - 20, 40, 40); ctx.strokeStyle = '#0d2a14'; ctx.lineWidth = 4; ctx.strokeRect(cx - 20, cy - 20, 40, 40); }
    }
  }
  // grade, tie pop, scanlines, grain, vignette
  ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#7dff8e'; ctx.fillRect(sx, sy, sw, sh2); ctx.globalCompositeOperation = 'source-over';
  if (o.fig !== false) {   // pale tie after the grade so the TIE reads
    const s = 8.2, X = o.X ?? 540, Y = 1610, P = (lx, ly) => [X + lx * s, Y - ly * s - (o.bob ? Math.abs(o.bob) * 2 : 0)], pp = spen(0.1, 78, 4);
    quad([[-1.7, 58], [1.7, 58], [3.2, 46], [0, 41], [-3.2, 46]].map(a => P(...a)), '#f2ffe8', pp, 4);
    quad([[-2.6, 60.4], [2.6, 60.4], [2, 56.6], [-2, 56.6]].map(a => P(...a)), '#d8f5cc', pp, 4);
  }
  if (o.zoom) ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let yy = sy; yy < sy + sh2; yy += 6) ctx.fillRect(sx, yy, sw, 2);
  for (let i = 0; i < 1400; i++) { const gx = sx + (((i + Math.floor(t * 30)) * 7919) % sw), gy = sy + (((i + Math.floor(t * 30)) * 104729) % sh2); ctx.fillStyle = `rgba(200,255,200,${0.06 + (i % 5) * 0.03})`; ctx.fillRect(gx, gy, 3, 3); }
  const g = ctx.createRadialGradient(px, py, 300, px, py, 900); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,10,0,0.6)'); ctx.fillStyle = g; ctx.fillRect(sx, sy, sw, sh2);
  const hy = o.full ? 420 : sy; text('2:13 AM', sx + 150, hy + 56, 52, '#d6ffd0', 'Patrick Hand', 0, '400');
  if (Math.floor(t * 2) % 2 === 0 || o.noBlink) { ctx.fillStyle = '#ff2b2b'; ctx.beginPath(); ctx.arc(sx + sw - 170, hy + 60, 16, 0, 7); ctx.fill(); }
  text('REC', sx + sw - 100, hy + 60, 44, '#d6ffd0', 'Patrick Hand', 0, '400');
  ctx.restore();
}
export const NIGHT_STILL = { tray: 'cavity', pat: 0.5, lhP: [380, 1130] };

// ---------- 3 · PUNCH: spoon down, phone face-down, flat face ----------
// o: sp 0..1 (spoon: held up -> set down), fl 0..1 (phone: face-up -> face-down), lid, tilt, headDy, drip (0..1 phase or null), tail, cat (false = hide)
export function punch(o = {}) {
  const sp = o.sp ?? 1, fl = o.fl ?? 1;
  kitchenBG(); counter(1230, -20, W + 20);
  const s = 17, hcY = 700, X = 540, Y = hcY + 80 * s, shy = Y - 60 * s;
  const lhand = [lerp(330, 310, sp), lerp(1000, 1200, sp * sp)];
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1240); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: o.lid ?? 0.45, brow: o.brow ?? 'flat', mouth: o.mouth ?? 'line', look: o.look ?? 0, tilt: o.tilt ?? 0, headDy: o.headDy ?? 0, legPts: [], fx: o.fx ?? [] }, 0, 0, false);
  armTube([[X - 8 * s, shy], [lerp(360, 330, sp), lerp(1020, 1130, sp)], lhand], 54, MUSTARD, 33);
  armTube([[X + 8 * s, shy], [800, 1120], [790 + (o.rx ?? 0), 1190 + (o.ry ?? 0)]], 54, MUSTARD, 34);
  ctx.restore();
  bowl(330, 1230, 300, true);
  // spoon
  const sx0 = lerp(lhand[0] - 150, 170, sp), sy0 = lerp(lhand[1] - 80, 1262, sp), p = spen(0.1, 76, 6);
  if (sp < 0.98) { p.line([[lhand[0], lhand[1]], [lhand[0] - 70, lhand[1] - 150]], 10, '#c9d0dc'); ctx.fillStyle = '#c9d0dc'; ctx.beginPath(); ctx.ellipse(lhand[0] - 84, lhand[1] - 170, 30, 20, 0.5, 0, 7); ctx.fill();
    if (o.drip != null) { const k = o.drip % 1; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lhand[0] - 84, lhand[1] - 150 + k * 300, 9, 0, 7); ctx.fill(); ctx.stroke(); } }
  else { p.line([[170, 1262], [300, 1280]], 10, '#c9d0dc'); ctx.fillStyle = '#c9d0dc'; ctx.beginPath(); ctx.ellipse(150, 1258, 28, 18, -0.2, 0, 7); ctx.fill(); }
  hand(lhand[0], lhand[1], 46, 0, SK, 71);
  // phone: face-up (lit, screen toward us) flips to face-down (back panel, camera dot)
  const pc = [750, 1285], k = Math.abs(Math.cos(fl * Math.PI)), up = fl < 0.5;
  ctx.save(); ctx.translate(pc[0], pc[1]); ctx.scale(1, Math.max(0.05, k)); ctx.translate(-pc[0], -pc[1] - (fl > 0 && fl < 1 ? -30 * Math.sin(fl * Math.PI) : 0));
  const pp = spen(0.1, 77, 7);
  if (up) { quad([[640, 1250], [860, 1250], [890, 1320], [610, 1320]], '#1b1b22', pp, 7); ctx.fillStyle = '#6fe08a'; ctx.beginPath(); ctx.moveTo(660, 1258); ctx.lineTo(842, 1258); ctx.lineTo(866, 1310); ctx.lineTo(634, 1310); ctx.closePath(); ctx.fill(); }
  else { quad([[640, 1250], [860, 1250], [890, 1320], [610, 1320]], '#2a2a34', pp, 7); ctx.fillStyle = '#14141a'; ctx.beginPath(); ctx.arc(840, 1272, 12, 0, 7); ctx.fill(); }
  ctx.restore();
  hand(790 + (o.rx ?? 0), 1190 + (o.ry ?? 0), 46, 0, SK, 72);
  if (o.cat !== false) snug(o.catX ?? 905, 1230, 7, { eyes: 'dot', lid: 0.5, mouth: 'line', tail: o.tail ?? 0.1, fx: [] });
}
