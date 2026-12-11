// (Tap 27 episode-local copy: adds the 'clerk' kind — the petrol-station clerk in the channel chibi style. Shared chibi_skin.js untouched.)
// UNIT 4B — chibi_skin: the channel's iconic chibi look (cast_v2 sticker/hand-pen look: huge round head, small body, short limbs,
// bold outline, one cel shade, glossy eyes, blush) on top of the Tập 25-27 motion system (skeleton + 2-bone IK arms + hip/knee/ankle legs
// with ground-lock, real hands, one face per line, lean/neck/turn/squash, camera {X, floor, s, dir}).
// Same call shape as rig_v3 / rig_nana / rig_penny / rig_ted:   drawSteve(ctx, {X, floor, s, dir [, hipY]}, pose, opts)
//   opts: { t, ikR:{x,y,bend}, ikL, propR(wp, wpL), propL(wp), hideHands, style:'hand'|'clean', frame, lw }
// Returns { head:[x,y], hand:{x,y}, handL:{x,y}, rh:[x,y], lh, hipY, floor, S, shR, scale } in the SAME convention as the old rigs
// (rh/lh/head = local, y down, multiply by cam.s*dir to get world offsets; hand/handL = world px).
// All geometry below is in cast_v2 units (y up, adults ~100 tall); cam.s is multiplied by CFG.K so on-screen height stays near the old rigs.
import { VPen, face, roundPoly, mix, INK } from './vendor/cast_v2.js';
import { ellipsePts, rrectPts } from './vendor/cast.js';
import * as D from './data.js';

export const FACES = D.FACES_STEVE, NANA_FACES = D.FACES_NANA, PENNY_FACES = D.FACES_PENNY;
export const POSES = D.POSES_STEVE, NANA_POSES = D.POSES_NANA, PENNY_POSES = D.POSES_PENNY;
export const HAND_SHAPES = D.HAND_SHAPES;
const GOLD = '#f2c14e', WHITE = '#ffffff';
const rad = d => d * Math.PI / 180, sinC = a => Math.sin(rad(a)), cosC = a => Math.cos(rad(a));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- per-character configuration
const CFG = {
  steve: { K: 1.2, TH: 6.8, SHN: 6.8, FOOT: 7.4, HEEL: 2.8, ANK: 2.2, T: 15, HD: 21, sw: 8.6, shDown: 3.6, UA: 9.2, FA: 8.8, armW: 4.4, legW: 4.4, legGap: 4.2, hand: 0.5, oldTH: 49.5,
    skin: '#e2ac84', hs_: 0, headSkin: '#e2ac84', hair: '#2b2220', top: '#f2b632', pants: '#3e4f7c', shoe: '#f6f2ea', tie: '#c8312b', sleeve: '#f2b632', ms: 1.3, eyeK: 1.3, w: 46, h: 42, lidMin: 0, brow: INK,
    DEF: { lean: 0, neck: 0, turn: 0.35, aR: 6, eR: 8, aL: -6, eL: 8, face: 'blank', hs: 1 }, old: { TH: 19, SHN: 19 } },
  clerk: { K: 1.2, TH: 6.8, SHN: 6.8, FOOT: 7.4, HEEL: 2.8, ANK: 2.2, T: 15, HD: 21, sw: 9.4, shDown: 3.6, UA: 9.2, FA: 8.8, armW: 4.6, legW: 4.6, legGap: 4.4, hand: 0.52, oldTH: 49.5,
    skin: '#cf9a76', headSkin: '#cf9a76', hair: '#5b5148', top: '#2f8f7c', pants: '#3b3d4a', shoe: '#26232b', tie: '#2f8f7c', ms: 1.3, eyeK: 1.3, w: 46, h: 42, lidMin: 0.25, brow: '#3a3028',
    DEF: { lean: 0, neck: 0, turn: 0.35, aR: 6, eR: 8, aL: -6, eL: 8, face: 'bored', hs: 1 } },
  nana: { K: 1.08, TH: 4.4, SHN: 4.4, FOOT: 6.4, HEEL: 2.4, ANK: 2.0, T: 14, HD: 18, sw: 7.6, shDown: 3.2, UA: 8.2, FA: 7.6, armW: 3.8, legW: 3.6, legGap: 3.4, hand: 0.44, oldTH: 43.6,
    skin: '#f2caa9', headSkin: '#fffdf8', hair: '#f3f0f7', top: '#a07ed6', pants: '#e9d4c6', shoe: '#4a3a52', ms: 1.2, eyeK: 1.55, w: 40, h: 36, glasses: 8, lidMin: 0.18, brow: '#9c93ab',
    DEF: { lean: 9, neck: -4, turn: 0.35, aR: 6, eR: 10, aL: -6, eL: 10, face: 'idle', hs: 1 } },
  penny: { K: 1.14, TH: 4.2, SHN: 4.2, FOOT: 6.2, HEEL: 2.4, ANK: 2.0, T: 13, HD: 21, sw: 8.2, shDown: 3.0, UA: 8.0, FA: 7.4, armW: 3.8, legW: 3.6, legGap: 3.2, hand: 0.42, oldTH: 38,
    skin: '#eebd92', headSkin: '#fffdf8', hair: '#1d1a22', top: '#3f63b8', pants: '#eebd92', shoe: '#2a2230', ms: 1.3, eyeK: 1.35, w: 44, h: 42, lidMin: 0.32, brow: '#5a4f60',
    DEF: { lean: 0, neck: 0, turn: 0.35, aR: 6, eR: 8, aL: -6, eL: 8, face: 'bossy', hs: 0.9 } },
  ted: { K: 1.05, TH: 0, SHN: 0, FOOT: 0, HEEL: 0, ANK: 0, T: 14, HD: 21, sw: 8.4, shDown: 3.6, UA: 8.4, FA: 7.6, armW: 4.0, legW: 4, legGap: 5, hand: 0.46, oldTH: 40,
    skin: '#dbe7f2', headSkin: '#dbe7f2', hair: '#b9c6d6', top: '#8fb47f', pants: '#dbe7f2', shoe: '#f4a9bb', ms: 1.25, eyeK: 1.3, w: 42, h: 42, glasses: 7.4, lidMin: 0.42, brow: '#7a8799',
    DEF: { lean: 0, neck: 0, turn: 0.4, aR: 25, eR: 40, aL: -18, eL: 30, face: 'sweet', hs: 1 } },
};
const DEFAULT = { sq: 1, headX: 0, headY: 0, hR: 'relaxed', hL: 'relaxed', l1: [0, 0, 0], l2: [0, 0, 0], x: 0, lift: 0, blink: 0, roll: 0, talk: 0, tail: 0 };

// ---------------------------------------------------------------- pen: cast_v2 VPen + facing direction, squash, and sub-frames (rotated parts)
class DPen extends VPen {
  constructor(ctx, o) { super(ctx, o.x, o.y, o.s, { lw: o.lw, hand: o.hand, frame: o.frame, seed: o.seed }); Object.assign(this, { dir: o.dir, sx: o.sx, sy: o.sy, frameN: o.frame, seedBase: o.seed }); }
  T([px, py]) { return [this.x + px * this.s * this.dir * this.sx, this.y - py * this.s * this.sy]; }
}
// run fn(subPen) with the origin at local point `o` and the canvas rotated by `ang` degrees (forward = positive, like the rig angles)
function frame(pen, o, ang, fn) {
  const c = pen.ctx, [ox, oy] = pen.T(o);
  c.save(); c.translate(ox, oy); c.rotate(pen.dir * rad(ang));
  const q = new DPen(c, { x: 0, y: 0, s: pen.s, lw: pen.lw, hand: pen.hand, frame: pen.frameN, seed: pen.seedBase, dir: pen.dir, sx: pen.sx, sy: pen.sy });
  q.seed = pen.seed; q.parentFrame = pen;
  fn(q); pen.seed = q.seed; c.restore();
}

// ---------------------------------------------------------------- skeleton (y up)
function ik(sh, Tg, l1, l2, bend) {   // same maths as the old rigs, run in their y-down convention
  const dx = Tg[0] - sh[0], dy = -(Tg[1] - sh[1]); let d = Math.hypot(dx, dy); const mx = (l1 + l2) * 0.998; if (d > mx) d = mx; if (d < 1) d = 1;
  const at = Math.atan2(dx, dy), al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const a1 = at + bend * al, E = [sh[0] + Math.sin(a1) * l1, sh[1] - Math.cos(a1) * l1];
  return { a1: a1 * 180 / Math.PI, a2: Math.atan2(Tg[0] - E[0], -(Tg[1] - E[1])) * 180 / Math.PI };
}
function legs(C, P) {
  const hx = C.legGap * (1 - 0.85 * P.turn), out = [];
  const mk = (hipX, [h, k, a]) => {
    const K = [hipX + sinC(h) * C.TH, -cosC(h) * C.TH], A = [K[0] + sinC(h - k) * C.SHN, K[1] - cosC(h - k) * C.SHN];
    const f = [cosC(a), sinC(a)], u = [-sinC(a), cosC(a)], at = (fx, uy) => [A[0] + f[0] * fx + u[0] * uy, A[1] + f[1] * fx + u[1] * uy];
    const shoe = [at(-C.HEEL, -C.ANK), at(C.FOOT, -C.ANK), at(C.FOOT - 0.4, -C.ANK + 3.4), at(-C.HEEL + 0.4, -C.ANK + 4.1)];
    return { K, A, shoe, low: Math.min(...shoe.map(p => p[1])) };
  };
  const L1 = mk(hx, P.l1), L2 = mk(-hx, P.l2);
  return { hx, L1, L2, hipY: -Math.min(L1.low, L2.low) + P.lift };
}
function skeleton(kind, P, cam, o) {
  const C = CFG[kind], K = C.K, dir = cam.dir || 1;
  const hasLegs = kind !== 'ted';
  const g = hasLegs ? legs(C, P) : { hx: 0, L1: null, L2: null, hipY: P.lift + 11 };
  const hipY = g.hipY, H = [P.x, hipY];
  if (hasLegs) for (const Lg of [g.L1, g.L2]) { for (const k of ['K', 'A']) Lg[k] = [Lg[k][0] + P.x, Lg[k][1] + hipY]; Lg.shoe = Lg.shoe.map(p => [p[0] + P.x, p[1] + hipY]); }
  const lean = P.lean, T = C.T * P.sq, up = [sinC(lean), cosC(lean)], rt = [cosC(lean), -sinC(lean)];
  const S = [H[0] + up[0] * T, H[1] + up[1] * T];
  const hd = lean + P.neck, Cn = [S[0] + sinC(hd) * C.HD + P.headX, S[1] + cosC(hd) * C.HD + P.headY];
  const sw = C.sw * (1 - 0.3 * P.turn), shR = [S[0] + rt[0] * sw - 0.4 - up[0] * C.shDown, S[1] + rt[1] * sw - up[1] * C.shDown], shL = [S[0] - rt[0] * sw + 0.4 - up[0] * C.shDown, S[1] - rt[1] * sw - up[1] * C.shDown];
  const ppu = cam.s * K;
  const toLocal = w => [(w.x - cam.X) / (ppu * dir), -(w.y - cam.floor) / ppu];
  const relK = (C.T + C.HD) / C.oldTH;
  const arm = (sh, a, e, ikW, ikRel) => {
    let a1 = a, a2 = a + e, Tg = null, bend = -1;
    if (ikW) { Tg = toLocal(ikW); if (ikW.bend !== undefined) bend = ikW.bend; }
    else if (ikRel) { const rx = ikRel[0] * relK, ry = -ikRel[1] * relK; Tg = [H[0] + rx * up[1] * 1 + ry * up[0] * 1 * 0 + (rx * cosC(lean) + ry * sinC(lean)) - rx * up[1], H[1] + (-rx * sinC(lean) + ry * cosC(lean))]; }
    if (Tg) { const r = ik(sh, Tg, C.UA, C.FA, bend); a1 = r.a1; a2 = r.a2; }
    const E = [sh[0] + sinC(a1) * C.UA, sh[1] - cosC(a1) * C.UA], W = [E[0] + sinC(a2) * C.FA, E[1] - cosC(a2) * C.FA];
    return { sh, E, W, a2 };
  };
  const aR = arm(shR, P.aR, P.eR, o.ikR, P.ikR), aL = arm(shL, P.aL, P.eL, o.ikL, P.ikL);
  return { C, K, dir, g, hipY, H, lean, T, up, S, hd, Cn, shR, shL, aR, aL, ppu };
}
// local hip height (y down, in the old rigs' units): world hip y = floor + measure(pose) * s * sq
export function measure(pose, kind = 'nana') { const C = CFG[kind], P = prep(kind, pose); return -(kind === 'ted' ? P.lift + 11 : legs(C, P).hipY) * C.K; }


// Short limbs: sell the pose with the whole body (lean, head tilt, stretch, bigger leg swing).
function prep(kind, pose) {
  const C = CFG[kind], P = { ...DEFAULT, ...C.DEF, ...pose };
  const big = clamp((Math.abs(P.lean - C.DEF.lean) + Math.abs(P.neck - C.DEF.neck) * 0.6) / 14, 0, 1);
  P.lean = P.lean * 1.45; P.neck = P.neck * 1.35;
  P.roll = (P.roll || 0) + clamp((P.lean - C.DEF.lean * 1.45) * 0.55 + (P.neck - C.DEF.neck * 1.35) * 0.35, -24, 24);
  if (P.sq !== 1) P.sq = 1 + (P.sq - 1) * 2;
  for (const k of ['l1', 'l2']) { const [h, kn, a] = P[k]; P[k] = [h * 1.4, kn * 1.45, a]; }
  if (kind !== 'ted' && big > 0.55) P.lift = (P.lift || 0) + 1.2 * big;
  return P;
}

// ---------------------------------------------------------------- hands (the Tập 25-27 shapes, chibi sized, outlined like cast_v2)
export function drawHandPen(pen, shape, W, ang, side, sc, skin) {
  const H = HAND_SHAPES[shape] || HAND_SHAPES.relaxed, a = rad(ang), ca = Math.cos(a), sa = Math.sin(a);
  const hp = (u, v) => [W[0] + sc * (side * u * ca + v * sa), W[1] + sc * (side * u * sa - v * ca)];
  const lw = pen.lw, inkW = lw * 0.95;
  const tube = (pts, w) => { const path = pen.P(pts, false, null); pen.stroke(path, w * sc * pen.s + inkW * 1.6, INK); pen.stroke(path, w * sc * pen.s, skin); };
  const [px, py, rx, ry] = H.palm, [tx, ty, ta, tl, tb, tw] = H.thumb;
  const fist = ['grip', 'thumb_back', 'point', 'snap_ready', 'snap'].includes(shape);
  const thumb = () => {
    const p0 = [tx, ty], p1 = [tx + Math.sin(rad(ta)) * tl, ty + Math.cos(rad(ta)) * tl], p2 = [p1[0] + Math.sin(rad(ta + tb)) * 2.6, p1[1] + Math.cos(rad(ta + tb)) * 2.6];
    tube([hp(...p0), hp(...p1), hp(...p2)], tw);
  };
  if (!fist) thumb();
  pen.part(ellipsePts(...hp(px, py).map((v, i) => v), rx * sc * 1.0, ry * sc * 1.0, 18), skin, { shade: 0.25, lw: lw * 0.85 });
  for (const [bx, by, a1, l1, b, l2, w] of H.fingers) {
    const p0 = [bx, by], p1 = [bx + Math.sin(rad(a1)) * l1, by + Math.cos(rad(a1)) * l1], pts = [hp(...p0), hp(...p1)];
    if (l2) { const a2 = a1 + b; pts.push(hp(p1[0] + Math.sin(rad(a2)) * l2, p1[1] + Math.cos(rad(a2)) * l2)); }
    tube(pts, w);
  }
  if (fist) thumb();
}
// kept for API parity with the old rigs (canvas-space hand): draws with a throw-away pen
export function drawHand(c, shape, x, y, ang, side = 1, scale = 1, skin = '#c98f68') {
  const pen = new DPen(c, { x: 0, y: 0, s: 1, lw: 1, hand: false, frame: 0, seed: 7, dir: 1, sx: 1, sy: 1 });
  c.save(); c.translate(x, y); drawHandPen(pen, shape, [0, 0], ang, side, scale * 0.5, skin); c.restore();
}

// ---------------------------------------------------------------- faces: Tập 25-27 face specs -> cast_v2 face vocabulary

// Hand-authored faces in the brand vocabulary (cast_sheet bottom row): every name must read differently at phone size.
const CF = {
  blank: { eyes: 'dot', lid: 0.15, mouth: 'line', brow: 'flat' },
  deadpan: { eyes: 'dot', lid: 0.6, mouth: 'line', brow: 'flat', mw: 1.1 },
  bored: { eyes: 'dot', lid: 0.72, look: 0.8, mouth: 'flat_down', brow: 'flat' },
  read: { eyes: 'dot', lid: 0.45, ly: -2.5, mouth: 'line', brow: 'flat' },
  side_eye: { eyes: 'dot', lid: 0.5, look: 0.95, mouth: 'flat_down', brow: 'skeptic' },
  annoyed: { eyes: 'angry', mouth: 'frown', brow: 'angry', mw: 1.1 },
  bossy: { eyes: 'angry', mouth: 'flat_down', brow: 'angry', mw: 1.2 },
  glare: { eyes: 'angry', mouth: 'teeth', brow: 'angry', mw: 0.8, fx: ['vein'] },
  hawk: { eyes: 'angry', lid: 0, mouth: 'line', brow: 'angry', sL: 0.9, sR: 0.9 },
  determined: { eyes: 'angry', mouth: 'strain', brow: 'angry', mw: 0.9 },
  officious: { eyes: 'dot', lid: 0.35, mouth: 'smirk', brow: 'raised', mw: 1.1 },
  content: { eyes: 'closed', mouth: 'smile', brow: 'raised', fx: ['blush'] },
  relief: { eyes: 'closed', mouth: 'O', brow: 'worried', fx: ['sweat'], mw: 0.8 },
  smug: { eyes: 'dot', lid: 0.55, look: 0.3, mouth: 'smirk', brow: 'skeptic', mw: 1.2 },
  smug_closed: { eyes: 'closed', mouth: 'smirk', brow: 'skeptic', mw: 1.2 },
  smug_sweet: { eyes: 'happy', mouth: 'smirk', brow: 'raised', fx: ['blush'] },
  satisfied: { eyes: 'happy', mouth: 'smile', brow: 'raised', fx: ['blush'] },
  gloat: { eyes: 'squint', mouth: 'grin', brow: 'raised' },
  gleeful: { eyes: 'dot', lid: 0, sL: 1.2, sR: 1.2, mouth: 'grin', brow: 'raised', fx: ['blush'] },
  delighted: { eyes: 'happy', mouth: 'grin', brow: 'raised', fx: ['blush_heavy'] },
  beam: { eyes: 'happy', mouth: 'grin', brow: 'raised', fx: ['blush_heavy'] },
  sweet: { eyes: 'happy', mouth: 'smile', fx: ['blush'] },
  sweet_smile: { eyes: 'happy', mouth: 'smile', brow: 'raised', fx: ['blush'] },
  proud: { eyes: 'closed', mouth: 'smile', brow: 'raised', fx: ['sparkle'] },
  idle: { eyes: 'dot', lid: 0.3, mouth: 'smile', brow: 'raised', mw: 0.8 },
  hopeful: { eyes: 'dot', lid: 0, sL: 1.3, sR: 1.3, look: 0.2, ly: 2, mouth: 'smile', brow: 'worried', fx: ['sparkle'] },
  panic: { eyes: 'wide', mouth: 'scream', brow: 'worried', fx: ['sweat'] },
  horrified: { eyes: 'pinpoint', mouth: 'scream', brow: 'worried', fx: ['gloom', 'sweat'] },
  shock: { eyes: 'wide', mouth: 'O', brow: 'raised' },
  surprise: { eyes: 'wide', mouth: 'O', brow: 'raised' },
  wide: { eyes: 'wide', mouth: 'small', brow: 'raised' },
  realise: { eyes: 'wide', mouth: 'small', brow: 'raised', look: 0.4 },
  flinch: { eyes: 'squint', mouth: 'teeth', brow: 'worried', fx: ['sweat'], mw: 0.8 },
  strain: { eyes: 'squint', mouth: 'strain', brow: 'worried', fx: ['sweat'] },
  sweat: { eyes: 'dot', lid: 0, mouth: 'teeth', brow: 'worried', fx: ['sweat'], mw: 0.8 },
  nervous: { eyes: 'dot', lid: 0, look: -0.6, mouth: 'teeth', brow: 'worried', fx: ['sweat'], mw: 0.8 },
  guilty: { eyes: 'dot', lid: 0.2, look: -0.9, mouth: 'wobble', brow: 'worried', fx: ['sweat'] },
  sheepish: { eyes: 'dot', lid: 0.15, look: -0.8, mouth: 'wobble', brow: 'worried', fx: ['sweat', 'blush'] },
  uh_oh: { eyes: 'pinpoint', mouth: 'teeth', brow: 'worried', fx: ['sweat'], mw: 0.8 },
  crushed: { eyes: 'sad', mouth: 'frown', brow: 'worried', fx: ['gloom'] },
  dazed: { eyes: 'spiral', mouth: 'wobble' },
  confused: { eyes: 'dot', lid: 0, look: 0.4, mouth: 'wobble', brow: 'skeptic', fx: ['question'] },
  curious: { eyes: 'dot', lid: 0, sL: 1.15, sR: 1.15, look: 0.5, mouth: 'small', brow: 'raised' },
  suspicious: { eyes: 'dot', lid: 0.45, look: 0.8, mouth: 'flat_down', brow: 'skeptic' },
  squint: { eyes: 'squint', mouth: 'flat_down', brow: 'angry' },
  peer: { eyes: 'squint', mouth: 'line', brow: 'skeptic' },
};
const WS = new WeakMap();
function eyeOf(e, kind, blink, gaze) {
  const C = CFG[kind], o = (e.o ?? 1) * (1 - blink), s = e.s ?? 1;
  const look = clamp(((e.px || 0) + (gaze ? gaze[0] : 0)) * 0.29, -0.9, 0.9), ly = (e.py || 0) + (gaze ? gaze[1] : 0);
  if (e.spiral) return { k: 'spiral', look, ly };
  if (e.cross) return { k: 'x', look, ly };
  if (e.closed || blink >= 0.6) return { k: e.happy ? 'happy' : 'closed', look, ly };
  if (o >= 0.93 && s >= 1.14 && (e.r ?? 2) <= 1.6) return { k: (e.r ?? 2) <= 1.25 ? 'pinpoint' : 'wide', look, ly, s: 1 };
  let lid = clamp(1 - o, 0, 0.9);
  if (s <= 1.1) lid = Math.max(lid, C.lidMin * (1 - blink * 0.3)); else lid = clamp(lid * 0.9, 0, 0.9);
  if (o < 0.12) return { k: e.happy ? 'happy' : 'closed', look, ly };
  return { k: 'dot', lid, s: clamp(s, 0.8, 1.3), look, ly, tilt: e.tilt || 0 };
}

function castNamed(F, kind, P, t) {
  const gaze = P.gaze, blink = clamp(P.blink || 0, 0, 1);
  const p = { eyes: 'dot', mouth: 'line', fx: [], ...F, fx: [...(F.fx || []), 'blush'] };
  if (typeof p.brow === 'string' && p.brow === 'flat') p.brow = 'flat';
  const g = gaze || [0, 0];
  if (p.look !== undefined || gaze) p.look = (p.look || 0) + g[0] * 0.29;
  if (p.ly !== undefined || gaze) p.ly = (p.ly || 0) + g[1];
  p.lyL = p.lyR = p.ly || 0; p.lookL = p.lookR = p.look || 0;
  if (blink >= 0.6 && !['closed', 'happy', 'x', 'spiral', 'squint'].includes(p.eyes)) { p.eyes = 'closed'; p.eyeR = undefined; }
  else if (blink > 0.1 && p.eyes === 'dot') p.lid = Math.max(p.lid || 0, blink);
  const lm = CFG[kind].lidMin; if (p.eyes === 'dot' && kind === 'penny') p.lid = Math.max(p.lid || 0, lm * 0.6);
  if (kind === 'nana' && p.fx.includes('sweat')) { /* keep: Nana can sweat too */ }
  if (P.talk && ['line', 'smile', 'smirk', 'frown', 'flat_down'].includes(p.mouth) && Math.sin(t * 22) > 0) { p.mouth = 'O'; p.mw = 0.8; }
  p.eyeR = p.eyeR || undefined;
  return p;
}
function castFace(spec, kind, P, t) {
  if (CF[P.faceName]) return castNamed(CF[P.faceName], kind, P, t);
  const f = spec, blink = clamp(P.blink || 0, 0, 1), gaze = P.gaze;
  const L = eyeOf(f.eL, kind, blink, gaze), R = eyeOf(f.eR, kind, blink, gaze);
  const brow = b => ({ dy: clamp(b.dy ?? 0, -6, 3), tilt: -(b.rot || 0), arch: b.arch || 0 });
  const p = { eyes: L.k, eyeR: R.k, lidL: L.lid, lidR: R.lid, sL: L.s, sR: R.s, lookL: L.look, lookR: R.look, lyL: L.ly, lyR: R.ly, tiltL: L.tilt, tiltR: R.tilt, browL: brow(f.bL), browR: brow(f.bR), fx: [] };
  const m = f.m || { k: 'line', w: 5 }, w = m.w || 5;
  p.mw = clamp(w / 5 * 0.85, 0.6, 1.5);
  let k = 'line';
  switch (m.k) {
    case 'line': k = 'line'; break;
    case 'tight': k = 'line'; p.mw *= 0.85; break;
    case 'smile': case 'wsmile': k = (m.open ?? 1) >= 2.4 || m.k === 'wsmile' ? 'grin' : 'smile'; if (k === 'smile') p.mw = clamp(w / 5.2 * 0.95, 0.8, 1.6); break;
    case 'frown': k = 'frown'; break;
    case 'pursed': k = 'wobble'; p.mx = (m.off || 0) * 0.5; p.mw = 0.7; break;
    case 'grin': k = 'smirk'; p.mw = clamp(w / 5.5, 0.9, 1.4); break;
    case 'smirk': k = 'smirk'; p.mw = clamp(w / 5.5, 0.9, 1.4); break;
    case 'grimace': k = 'teeth'; p.mw = clamp(w / 9, 0.7, 1.0); break;
    case 'o': { const op = m.open || 4; k = op >= 5.8 ? 'scream' : op >= 4.8 ? 'wide' : 'O'; p.mw = 1; break; }
    default: k = 'line';
  }
  if (P.talk && ['line', 'smile', 'smirk', 'frown', 'grin'].includes(k) && Math.sin(t * 22) > 0) { k = 'O'; p.mw = 0.8; }
  p.fx.push('blush'); p.mouth = k;
  const calm = /smug|delight|content|relief|gleeful|deadpan|bored|beam|proud|satisfied|sweet|idle|determined|bossy|officious|read|squint/.test(P.faceName || '');
  if (kind === 'steve' && !calm) p.fx.push('sweat');
  if (kind === 'nana' && /beam|proud|satisfied|sweet|idle|content/.test(P.faceName || '')) p.fx.push('blush');
  return p;
}
function specOf(kind, n) {
  const TED = { eL: { o: 0.85, s: 1 }, eR: { o: 0.85, s: 1 }, bL: { dy: 0, rot: 0 }, bR: { dy: 0, rot: 0 }, m: { k: 'smile', w: 5, open: 1 } };
  if (kind === 'nana') return NANA_FACES[n] || NANA_FACES.idle;
  if (kind === 'steve') return FACES[n] || FACES.blank;
  if (kind === 'penny') return PENNY_FACES[n] || FACES[n] || PENNY_FACES.bossy;
  return FACES[n] || TED;
}
function faceCast_unused(face_, kind, P, t) {
  const key = (face_ || '') + '|' + kind;
  const spec = kind === 'nana' ? (NANA_FACES[face_] || (FACES[face_] && null) || NANA_FACES.idle) : kind === 'steve' ? (FACES[face_] || FACES.blank) : (PENNY_FACES[face_] || FACES[face_] || PENNY_FACES.bossy);
  void key; return castFace(spec, kind, { ...P, faceName: face_ }, t);
}

// ---------------------------------------------------------------- parts shared by the characters
function earsP(q, o) { for (const sx of [-1, 1]) q.part(ellipsePts(sx * (o.w / 2 - 0.4), -1, 3.2, 4.4, 20), o.skin, { shade: 0.3 }); }
function headP(q, o) { return q.part(ellipsePts(0, 0, o.w / 2, o.h / 2, 64), o.skin, { shade: 0.1 }); }
function faceP(q, p, o, C, P) {
  const st = STICK[o.kind], hk = (o.w / 2) / st.r, cx = P.turn * 0.12 * o.w;
  face(q, p, { cx, ey: 1 * hk, gap: st.r * 0.38 * hk, rx: 1.7 * st.ek * hk, ry: 2.3 * st.ek * hk, skin: o.skin, my: -st.r * 0.42 * hk, ms: 0.8 * hk, glasses: st.gl * hk, bk: hk * 1.1, bt: 1.4, brow: C.brow, nose: false, head: { x: 0, y: 0, w: o.w, h: o.h } });
}

// ---------------------------------------------------------------- the four characters
const HEADS = {
  steve(q, p, o, C, P) {
    const { w, h } = o; const r = w / 2; headP(q, o);
    // published Tap23/24 hair = cast_stick hairdo(stage 0), scaled from r=15 to this head
    const k = r / 15, n = 9, pts = [];
    for (let i = 0; i <= n; i++) { const a = Math.PI * (0.06 + 0.88 * i / n), rr = i % 2 ? r + 3.2 * k : r + 0.6 * k; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.94 - 0.88 * i / 10); pts.push([Math.cos(a) * (r - 4 * k), 2 * k + Math.sin(a) * (r - 4.5 * k)]); }
    q.part(pts, C.hair, { shade: false });
    faceP(q, p, o, C, P);
  },
  clerk(q, p, o, C, P) {
    const { w } = o; const r = w / 2, lw = q.lw;
    earsP(q, o); headP(q, o);
    faceP(q, p, o, C, P);
    const cx = P.turn * 0.12 * w;
    // stubble + tired moustache
    q.part(roundPoly([[cx - 6.2, -2.6], [cx + 6.2, -2.6], [cx + 4.4, -5.4], [cx - 4.4, -5.4]], 1.6), '#4a4038', { shade: false, lw: lw * 0.55 });
    // station cap: dome + forward brim + badge
    const dome = []; for (let i = 0; i <= 30; i++) { const a = Math.PI * (0.02 + 0.96 * i / 30), px = Math.cos(a) * (r + 1.2), py = Math.sin(a) * (r + 1.4); if (py >= r * 0.42) dome.push([px, py]); }
    q.part([[dome[0][0], r * 0.42], ...dome, [dome[dome.length - 1][0], r * 0.42]], '#d8442f', { shade: 0.2 });
    q.part(roundPoly([[-r * 0.2, r * 0.46], [r + 9, r * 0.42], [r + 9.6, r * 0.2], [-r * 0.2, r * 0.26]], 1.6), '#b3321f', { shade: 0.3 });
    q.part(ellipsePts(cx + 3, r * 0.78, 3.6, 2.6, 16), '#ffffff', { shade: false, lw: lw * 0.6 });
  },
  nana(q, p, o, C, P) {
    const lw = q.lw, bx = -3 * P.turn, r = o.w / 2;
    q.line([[5 + bx, 17 + r * 1.2], [12 + bx, 17 + r * 1.2 + 9]], lw * 0.9, '#c98f4f'); q.part(ellipsePts(12.4 + bx, 17 + r * 1.2 + 9.6, 1.7, 1.7, 14), GOLD, { shade: 0.3, lw: lw * 0.7 });
    q.part(ellipsePts(bx, r * 1.8, r * 0.68 * 1.2, r * 1.15 * 1.1, 48), C.hair, { shade: 0.16, shadeColor: '#d6cfe4' });
    q.line(q.curve([-3.6 + bx, r + 1], [3 + bx, r * 1.8], [-1 + bx, r * 2.6]), lw * 0.5, '#b9aecd');
    headP(q, o); faceP(q, p, o, C, P);
  },
  penny(q, p, o, C, P) {
    const lw = q.lw, r = o.w / 2; const hp = headP(q, o);
    q.clipTo(hp, () => q.fill([[-r - 2, r * 0.63], [r + 2, r * 0.63], [r + 2, r + 4], [-r - 2, r + 4]], C.hair));
    q.part(ellipsePts(0, 0, r, r, 56), null, { shade: false });
    q.part(ellipsePts(r - 3.7, r * 0.7, 2.8, 2.8, 22), GOLD, { shade: 0.22, lw: lw * 0.75 });
    faceP(q, p, o, C, P);
  },
  ted(q, p, o, C, P) {
    headP(q, o);
    q.part(ellipsePts(-8, 15, 4, 2, 16), WHITE, { shade: false, stroke: null });
    for (const sx of [-1, 1]) for (const [dx, dy, r] of [[18.5, 5, 3], [20.5, 1, 3.2], [18.5, -3, 2.6]]) q.part(ellipsePts(sx * dx, dy, r, r, 16), C.hair, { shade: 0.25 });
    faceP(q, p, o, C, P);
  },
};
// hair that sits BEHIND the body (Penny's box bob)
const HEAD_BACK = {
  penny(q, o, C) { const r = o.w / 2; q.part(roundPoly([[-r * 1.27, -r * 0.73], [r * 1.27, -r * 0.73], [r * 1.27, r * 0.67 + 1], [-r * 1.27, r * 0.67 + 1]], 7, 6), C.hair, { shade: false }); },
};

const TORSOS = {
  steve(q, C, T, tie) {
    const lw = q.lw;
    q.part(roundPoly([[-9.4, -3], [9.4, -3], [9.4, 2.5], [-9.4, 2.5]], 2.5), C.pants, { shade: 0.2 });
    q.part(roundPoly([[-10, -1.5], [10, -1.5], [9, T + 1.2], [-9, T + 1.2]], 3.5), C.top, { shade: 0.16 });
    q.part(roundPoly([[-9.8, T - 3.2], [9.8, T - 3.2], [8.6, T + 3.6], [-8.6, T + 3.6]], 2.6), mix(C.top, '#ffffff', 0.12), { shade: 0.3 });
    for (const sx of [-1, 1]) q.part([[tie, T + 1.2], [tie + sx * 5.2, T + 1.4], [tie + sx * 2.4, T - 4.4]], '#fbf6e8', { shade: false, lw: lw * 0.7 });
    q.part(roundPoly([[tie - 1.5, T - 1.6], [tie + 1.5, T - 1.6], [tie + 2.5, T - 9.4], [tie, T - 12.2], [tie - 2.5, T - 9.4]], 0.6, 2), C.tie, { shade: false, lw: lw * 0.7 });
    q.part(roundPoly([[tie - 1.9, T - 0.6], [tie + 1.9, T - 0.6], [tie + 1.4, T - 3.2], [tie - 1.4, T - 3.2]], 0.5, 2), '#a62620', { shade: false, lw: lw * 0.6 });
  },
  clerk(q, C, T, tie) {
    const lw = q.lw, OR = '#f08a2c';
    q.part(roundPoly([[-9.8, -3], [9.8, -3], [9.8, 2.5], [-9.8, 2.5]], 2.5), C.pants, { shade: 0.2 });
    q.part(roundPoly([[-10.6, -1.5], [10.6, -1.5], [9.4, T + 1.2], [-9.4, T + 1.2]], 3.5), C.top, { shade: 0.16 });
    for (const sx of [-1, 1]) q.part(roundPoly([[sx * 1.3, -1.5], [sx * 10.6, -1.5], [sx * 9.4, T + 1.2], [sx * 4.4, T + 1.2]], 1.6), OR, { shade: 0.22, lw: lw * 0.8 });
    for (const yy of [4.5, 9.2]) q.part([[-10.4, yy], [10.4, yy], [10.2, yy + 1.5], [-10.2, yy + 1.5]], '#f4f1e0', { shade: false, lw: lw * 0.5 });
    q.part(roundPoly([[tie - 5.6, T - 4.8], [tie - 1.2, T - 4.8], [tie - 1.2, T - 8.2], [tie - 5.6, T - 8.2]], 0.5, 2), '#fffdf6', { shade: false, lw: lw * 0.5 });
    for (const sx of [-1, 1]) q.part([[tie, T + 1.2], [tie + sx * 4.4, T + 1.4], [tie + sx * 2, T - 3.4]], C.top, { shade: false, lw: lw * 0.7 });
  },
  nana(q, C, T, tie) {
    const lw = q.lw;
    q.part(roundPoly([[-12.6, -5.5], [12.6, -5.5], [8.2, T + 1], [-8.2, T + 1]], 3), C.top, { shade: 0.16 });
    for (const sx of [-1, 1]) q.part(roundPoly([[tie, T + 0.6], [tie + sx * 7.5, T + 2.4], [tie + sx * 5, T - 2.6]], 1.2), WHITE, { shade: 0.2, lw: lw * 0.8 });
    for (let i = -2; i <= 2; i++) q.dot(tie + i * 1.9, T - 1.6 - Math.abs(i) * 0.35 * Math.abs(i), 0.95, 0.95, '#fdf9f2');
  },
  penny(q, C, T, tie) {
    const lw = q.lw;
    q.part(roundPoly([[-9, -2], [9, -2], [10, T - 3], [12.5, T], [-12.5, T], [-10, T - 3]], 2.2), C.top, { shade: 0.16 });
    q.part([[tie - 3, T], [tie + 3, T], [tie, T - 5.4]], WHITE, { shade: false, lw: lw * 0.7 });
    q.part(roundPoly([[tie - 1, T - 0.8], [tie + 1, T - 0.8], [tie + 1.5, T - 6.5], [tie, T - 8.2], [tie - 1.5, T - 6.5]], 0.4, 2), INK, { shade: false, lw: lw * 0.5 });
    for (const yb of [T - 9, T - 11.4]) q.dot(tie + 3.6, yb, 0.75, 0.75, GOLD);
  },
  ted(q, C, T, tie) {
    const lw = q.lw;
    q.part(roundPoly([[-10.5, -2], [10.5, -2], [9.4, T + 1], [-9.4, T + 1]], 3), C.top, { shade: 0.16 });
    q.part([[tie - 3.4, T + 1], [tie + 3.4, T + 1], [tie, T - 7]], '#f1f5f9', { shade: false, lw: lw * 0.7 });
    q.line([[tie, T - 7], [tie, T - 14]], lw * 0.6);
    [T - 10, T - 12.6].forEach(y => q.dot(tie - 1.6, y, 0.75, 0.75, '#f4efe4'));
  },
};
const HEAD_DIM = { clerk: [41, 37], steve: [38, 38], nana: [34, 34], penny: [38, 38], ted: [38, 38] };
const STICK = { clerk: { r: 15, ek: 1, gl: 0 }, steve: { r: 15, ek: 1, gl: 0 }, nana: { r: 14, ek: 1.25, gl: 4.6 }, penny: { r: 15, ek: 1, gl: 0 }, ted: { r: 15, ek: 1.05, gl: 4.8 } };

function drawShoe(pen, Lg, C, back) {
  const col = back ? mix(C.shoe, '#3a2758', 0.16) : C.shoe;
  pen.part(roundPoly(Lg.shoe, 1.5), col, { shade: 0.3 });
}
function drawLeg(pen, hipTop, Lg, C, back) {
  pen.tube([hipTop, Lg.K, Lg.A], C.legW, back ? mix(C.pants, '#3a2758', 0.16) : C.pants);
  drawShoe(pen, Lg, C, back);
}

// ---------------------------------------------------------------- the one draw function
function drawChar(kind, c, cam, pose = {}, o = {}) {
  const C0 = CFG[kind], P = prep(kind, pose);
  const t = o.t || 0, dir = cam.dir || 1;
  if (cam.hipY !== undefined) { const hy = -(kind === 'ted' ? P.lift + 11 : legs(C0, P).hipY) * C0.K; cam = { ...cam, floor: cam.hipY - hy * cam.s * P.sq }; }
  const G = skeleton(kind, P, cam, o), { C, K, g, H, lean, T, S, Cn, aR, aL, ppu } = G;
  const hand = (o.style ?? 'hand') === 'hand', fr = o.frame ?? Math.floor(t * 24);
  const pen = new DPen(c, { x: cam.X, y: cam.floor, s: ppu, lw: o.lw ?? Math.max(2.2, ppu * (hand ? 0.72 : 0.8)), hand, frame: fr, seed: o.seed ?? kind.length * 13 + 5, dir, sx: 1 / Math.sqrt(P.sq), sy: P.sq });
  const dim = HEAD_DIM[kind], hsE = (P.hs ?? C.DEF.hs) / C.DEF.hs, ho = { w: dim[0] * hsE, h: dim[1] * hsE, skin: C.headSkin, kind };
  const tie = P.turn * 0.12 * ho.w * 0.55;
  const pf = castFace(specOf(kind, P.face), kind, { ...P, faceName: P.face }, t);
  const hd = G.hd + (P.roll || 0);
  const armDraw = A => pen.tube([A.sh, A.E, A.W], C.armW, C.top);
  const handPos = A => [A.W[0], A.W[1]];
  const worldOf = A => ({ x: cam.X + dir * A.W[0] * ppu / Math.sqrt(P.sq), y: cam.floor - A.W[1] * ppu * P.sq });
  const hp = (A, shape, side) => { if (!o.hideHands) drawHandPen(pen, shape, handPos(A), A.a2, side, C.hand, C.skin); };

  // far arm + hand
  armDraw(aL); if (!P.hideL) hp(aL, P.hL, -1);
  // legs / ghost tail
  if (kind !== 'ted') {
    const top = sx => [sx * g.hx + P.x, G.hipY + 1.5];
    drawLeg(pen, top(-1), g.L2, C, true); drawLeg(pen, top(1), g.L1, C, false);
  } else {
    const bob = 1.1 * Math.sin(t * 2.6) * 0, base = P.lift;
    for (const sx of [-1, 1]) {
      pen.part(ellipsePts(sx * 5.2 + P.x, base + 2.4, 4.8, 2.4, 20), C.shoe, { shade: 0.25 });
      for (const d of [-2.4, 0, 2.4]) pen.dot(sx * 5.2 + d + P.x, base + 4.2, 1.3, 1, '#fde3ea');
    }
    const w = 1.6 * Math.sin(t * 3), y0 = H[1];
    pen.part([[P.x - 9.5, y0 + 2], ...pen.curve([P.x - 6, y0 - 6 + w], [P.x, y0 - 5], [P.x + 6, y0 - 3 - w]), ...pen.curve([P.x + 6, y0 - 3 - w], [P.x + 2, y0], [P.x + 9.5, y0 + 2]).slice(1)], C.skin, { shade: 0.2 });
    void bob;
  }
  // back hair (Penny)
  if (HEAD_BACK[kind]) frame(pen, Cn, hd, q => HEAD_BACK[kind](q, ho, C));
  // torso
  frame(pen, H, lean, q => TORSOS[kind](q, C, T, tie));
  // head
  frame(pen, Cn, hd, q => HEADS[kind](q, pf, ho, C, P));
  // near arm, prop, hand
  armDraw(aR);
  const wp = worldOf(aR), wpL = worldOf(aL);
  if (o.propR) o.propR(wp, wpL);
  if (kind === 'ted' && o.mug !== false && (P.mug ?? (P.aR <= 60))) {
    const [mx, my] = aR.W; pen.part(roundPoly([[mx - 3, my - 5], [mx + 3, my - 5], [mx + 3, my + 2], [mx - 3, my + 2]], 1.2), WHITE, { shade: 0.2 });
    pen.line(pen.curve([mx + 3, my + 0.6], [mx + 6.4, my - 1.5], [mx + 3, my - 3.6]), pen.lw * 0.8); pen.fill([[mx - 3, my - 0.8], [mx + 3, my - 0.8], [mx + 3, my + 0.2], [mx - 3, my + 0.2]], C.top);
  }
  hp(aR, P.hR, 1);
  if (o.propL) o.propL(wpL);
  const ret = (A) => Object.assign([A.W[0] * K * 1, -A.W[1] * K], { x: A.W[0] * K, y: -A.W[1] * K });
  return { sk: { G, cam, o: { ikR: o.ikR, ikL: o.ikL }, P }, head: [Cn[0] * K, -Cn[1] * K], hand: wp, handL: wpL, hipY: -G.hipY * K, floor: cam.floor, rh: ret(aR), lh: ret(aL), shR: [G.shR[0] * K, -G.shR[1] * K], S: [S[0] * K, -S[1] * K], scale: cam.s };
}

export const drawClerk = (c, cam, pose, o) => drawChar('clerk', c, cam, pose, o);
export const drawSteve = (c, cam, pose, o) => drawChar('steve', c, cam, pose, o);
export const drawNana = (c, cam, pose, o) => drawChar('nana', c, cam, pose, o);
export const drawPenny = (c, cam, pose, o) => drawChar('penny', c, cam, pose, o);
export const drawTed = (c, cam, pose, o) => drawChar('ted', c, cam, pose, o);
export const draw = (kind, c, pose, opts = {}) => drawChar(kind, c, { X: opts.X, floor: opts.floor, s: opts.s, dir: opts.dir, hipY: opts.hipY }, pose, opts);
export { CFG };
