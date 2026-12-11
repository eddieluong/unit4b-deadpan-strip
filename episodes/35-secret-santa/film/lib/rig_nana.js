// UNIT 4B — rig_nana: ONE Nana rig on the rig_v3 system (same joint/tube/hand/face code, other proportions). SELF-CONTAINED: no imports.
// Small, round, a bit hunched; lilac cardigan, white bun, thick round glasses that magnify her eyes x1.6 (MAG) — the magnified eyes are the frame-1 hook.
// Local units: ~92 tall, feet at y=0, up is negative y. Angles in degrees, 0 = hanging down, + = forward (same as rig_v3).
// API (mirrors rig_v3): drawNana(ctx, {X, floor, s, dir [, hipY]}, pose, opts) == draw(ctx, pose, {X, floor, s, dir, ...opts});  POSES, FACES, COL, HAND_SHAPES, drawHand, measure(pose).
//   cam.hipY (world y of the hip): if given, `floor` is derived from it (use this to sit / perch / jump). opts: {t, ikR:{x,y,bend}, propR(wp), hideHands}.
export const COL = { skin: '#efc6a8', skinSh: '#d3a587', hair: '#f6f3f8', hairSh: '#cfc7da', cardi: '#a07ed6', cardiSh: '#7f5fb8', blouse: '#f7efe2', skirt: '#6d5873', skirtSh: '#54425a',
  stock: '#e0c3ad', shoe: '#6b3b3f', shoeSh: '#4c2a2d', frame: '#5a3d31', brow: '#a49cb0', blush: '#f08a86', ink: '#2a2230', gold: '#e3b53c' };
const UA = 12.8, FA = 11.6, TH = 12.5, SHN = 12.5, FOOT = 8.6, TORSO = 23, HEADR = 17.4, OL = 1.25, MAG = 1.6, LR = 9.0;
const rad = d => d * Math.PI / 180, sinC = a => Math.sin(rad(a)), cosC = a => Math.cos(rad(a));

function tube(c, pts, w, col, shade) {
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = COL.ink; c.lineWidth = w + 2 * OL; c.stroke();
  c.strokeStyle = col; c.lineWidth = w; c.stroke();
  if (shade) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0] - w * 0.22, p[1] + w * 0.04) : c.moveTo(p[0] - w * 0.22, p[1] + w * 0.04)); c.strokeStyle = shade; c.lineWidth = w * 0.34; c.globalAlpha = 0.55; c.stroke(); }
  c.restore();
}
function blob(c, path, fill, lw = OL) { c.save(); c.lineJoin = 'round'; path(); c.strokeStyle = COL.ink; c.lineWidth = lw * 2; c.stroke(); path(); c.fillStyle = fill; c.fill(); c.restore(); }

// ---------------- hands (same 7 shapes as rig_v3 + `hold` for a small notebook / paper edge) ----------------
const F = (bx, a, l, b = 0, l2 = 0, w = 2.5) => [bx, 7.2, a, l, b, l2, w];
export const HAND_SHAPES = {
  open: { palm: [0, 3.4, 4.2, 4.6], fingers: [F(-2.7, -20, 6), F(-0.9, -7, 7.4), F(0.9, 6, 7), F(2.7, 18, 5.6)], thumb: [3.6, 3, 55, 5.2, 10, 2.6] },
  relaxed: { palm: [0, 3.4, 4.2, 4.6], fingers: [F(-2.7, -6, 4.2, 38, 3), F(-0.9, -2, 4.8, 42, 3.2), F(0.9, 3, 4.6, 42, 3), F(2.7, 8, 3.8, 40, 2.6)], thumb: [3.6, 3.6, 38, 4.2, 25, 2.6] },
  grip: { palm: [0, 3.6, 4.9, 4.9], fingers: [F(-3, -2, 3.6, 95, 3.4, 2.8), F(-1, 0, 3.8, 95, 3.6, 2.8), F(1, 2, 3.8, 95, 3.6, 2.8), F(3, 4, 3.4, 95, 3.2, 2.7)], thumb: [3.2, 2.5, 82, 4.6, 40, 2.8] },
  point: { palm: [0, 3.5, 4.5, 4.6], fingers: [F(-2.7, -2, 3.4, 95, 3.2, 2.7), F(-0.7, 0, 3.6, 95, 3.4, 2.7), F(1.5, 3, 3.4, 95, 3.2, 2.7), F(-2.7, -1, 6.6, 0, 3.2, 2.5)], thumb: [3.4, 2.5, 74, 4.2, 40, 2.7] },
  pinch: { palm: [0, 3.4, 4.2, 4.6], fingers: [F(-2.7, -2, 4.4, 60, 3.2, 2.4), F(-0.9, 0, 4.8, 60, 3.4, 2.4), F(0.9, 4, 4.6, 70, 3, 2.4), F(2.7, 8, 3.8, 70, 2.6, 2.3)], thumb: [3.6, 3, 30, 5.2, 14, 2.5] },
};
function finger(c, f) {
  const [bx, by, a1, l1, b, l2, w] = f; const p0 = [bx, by];
  const d1 = [Math.sin(rad(a1)) * l1, Math.cos(rad(a1)) * l1], p1 = [p0[0] + d1[0], p0[1] + d1[1]], pts = [p0, p1];
  if (l2) { const a2 = a1 + b; pts.push([p1[0] + Math.sin(rad(a2)) * l2, p1[1] + Math.cos(rad(a2)) * l2]); }
  tube(c, pts, w, COL.skin, null);
}
export function drawHand(c, shape, x, y, ang, side = 1, scale = 1) {
  const H = HAND_SHAPES[shape] || HAND_SHAPES.relaxed;
  c.save(); c.translate(x, y); c.rotate(-rad(ang)); c.scale(side * scale, scale);
  const [px, py, rx, ry] = H.palm, [tx, ty, ta, tl, tb, tw] = H.thumb;
  const fist = shape === 'grip' || shape === 'point';
  const thumb = () => tube(c, [[tx, ty], [tx + Math.sin(rad(ta)) * tl, ty + Math.cos(rad(ta)) * tl], [tx + Math.sin(rad(ta)) * tl + Math.sin(rad(ta + tb)) * 2.6, ty + Math.cos(rad(ta)) * tl + Math.cos(rad(ta + tb)) * 2.6]], tw, COL.skin, null);
  if (!fist) thumb();
  blob(c, () => { c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, 7); }, COL.skin, 1);
  for (const f of H.fingers) finger(c, f);
  if (fist) { thumb(); c.strokeStyle = COL.skinSh; c.lineWidth = 0.7; c.lineCap = 'round'; for (const kx of [-1.8, 0.2, 2.2]) { c.beginPath(); c.moveTo(kx, 6.4); c.lineTo(kx, 8.2); c.stroke(); } }
  c.restore();
}

// ---------------- faces ----------------
// eye: {o lid openness 0..1, s size, px/py pupil offset, r pupil radius, tilt lid tilt deg, cat catchlight, closed:1 (flat arc) | happy:1 (^ arc)}; brow: {dy, rot (inner end raised, deg), arch}
// mouth: {k: line|smile|tight|grimace|o|wsmile|grin, w, open}
export const FACES = {
  glare: { eL: { o: 0.62, s: 1, px: 0, py: 0.6, r: 1.45, tilt: 10 }, eR: { o: 0.62, s: 1, px: 0, py: 0.6, r: 1.45, tilt: 10 }, bL: { dy: 2.4, rot: -20 }, bR: { dy: 2.4, rot: -20 }, m: { k: 'tight', w: 6.5 } },
  wide: { eL: { o: 1.1, s: 1.16, px: 0, py: 0, r: 1.25 }, eR: { o: 1.1, s: 1.16, px: 0, py: 0, r: 1.25 }, bL: { dy: -3.2, rot: 3, arch: 2 }, bR: { dy: -3.2, rot: 3, arch: 2 }, m: { k: 'tight', w: 5.2 } },
  sweet_smile: { eL: { o: 0.85, s: 1, px: 0.3, py: 0, r: 2.3, cat: 1 }, eR: { o: 0.85, s: 1, px: 0.3, py: 0, r: 2.3, cat: 1 }, bL: { dy: -2.2, rot: 5, arch: 1.6 }, bR: { dy: -2.2, rot: 5, arch: 1.6 }, m: { k: 'smile', w: 8, open: 1.3 } },
  proud: { eL: { o: 0.9, s: 1.04, px: 0.8, py: -0.3, r: 2.4, cat: 1 }, eR: { o: 0.9, s: 1.04, px: 0.8, py: -0.3, r: 2.4, cat: 1 }, bL: { dy: -3.6, rot: 7, arch: 2 }, bR: { dy: -3.6, rot: 7, arch: 2 }, m: { k: 'smile', w: 9.4, open: 2.6 } },
  strain: { eL: { closed: 1, o: 0.08, s: 1 }, eR: { closed: 1, o: 0.08, s: 1 }, bL: { dy: 1.6, rot: -12 }, bR: { dy: 1.6, rot: -12 }, m: { k: 'grimace', w: 9.4 } },
  satisfied: { eL: { closed: 1, happy: 1, o: 0.08, s: 1 }, eR: { closed: 1, happy: 1, o: 0.08, s: 1 }, bL: { dy: -3, rot: 5, arch: 1.4 }, bR: { dy: -3, rot: 5, arch: 1.4 }, m: { k: 'smile', w: 8.4, open: 1.8 } },
  smug_sweet: { eL: { o: 0.55, s: 1, px: 2.2, py: 0.2, r: 2.1 }, eR: { o: 0.55, s: 1, px: 2.2, py: 0.2, r: 2.1 }, bL: { dy: -3.4, rot: 7 }, bR: { dy: -0.6, rot: 0 }, m: { k: 'grin', w: 7.4 } },
  hawk: { eL: { o: 0.78, s: 1, px: 0, py: 0.7, r: 1.5, tilt: 8 }, eR: { o: 0.78, s: 1, px: 0, py: 0.7, r: 1.5, tilt: 8 }, bL: { dy: 1.6, rot: -14 }, bR: { dy: 0.4, rot: -9 }, m: { k: 'line', w: 5.4 } },
  horrified: { eL: { o: 1.15, s: 1.2, px: 0, py: 0, r: 1.1 }, eR: { o: 1.15, s: 1.2, px: 0, py: 0, r: 1.1 }, bL: { dy: -5.4, rot: 14, arch: 2.4 }, bR: { dy: -5.4, rot: 14, arch: 2.4 }, m: { k: 'o', w: 7, open: 8.2 } },
  beam: { eL: { closed: 1, happy: 1, o: 0.08, s: 1.1 }, eR: { closed: 1, happy: 1, o: 0.08, s: 1.1 }, bL: { dy: -4, rot: 6, arch: 1.6 }, bR: { dy: -4, rot: 6, arch: 1.6 }, m: { k: 'wsmile', w: 11, open: 3.4 } },
  content: { eL: { closed: 1, happy: 1, o: 0.08, s: 1 }, eR: { closed: 1, happy: 1, o: 0.08, s: 1 }, bL: { dy: -2.6, rot: 4 }, bR: { dy: -2.6, rot: 4 }, m: { k: 'smile', w: 7, open: 0.8 } },
};
FACES.idle = FACES.sweet_smile;

function lensEye(c, ex, ey, e, t, blink, flip, gaze) {
  // lens: clip circle, skin inside, the eye scaled x MAG, glint, frame ring
  c.save(); c.translate(ex, ey);
  c.save(); c.beginPath(); c.arc(0, 0, LR, 0, 7); c.clip();
  c.fillStyle = '#f2cdb2'; c.fillRect(-LR, -LR, 2 * LR, 2 * LR);
  c.scale(MAG, MAG);
  const rx = 4.0 * e.s, ry = 4.4 * e.s;
  const o = blink > 0 && !e.closed ? e.o * (1 - blink) : e.o;
  if (e.closed) { c.strokeStyle = COL.ink; c.lineWidth = 1.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(-rx, 1.2); c.quadraticCurveTo(0, e.happy ? -3.6 : 3.2, rx, 1.2); c.stroke(); }
  else {
    c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.save(); c.clip();
    c.fillStyle = '#fbf7ee'; c.fillRect(-rx - 1, -ry - 1, 2 * rx + 2, 2 * ry + 2);
    let px = (e.px || 0), py = (e.py || 0); if (gaze) { px += gaze[0]; py += gaze[1]; }
    c.fillStyle = COL.ink; c.beginPath(); c.arc(px, py, e.r, 0, 7); c.fill();
    if (e.cat) { c.fillStyle = '#fff'; c.beginPath(); c.arc(px + 0.9, py - 1.1, 0.8, 0, 7); c.fill(); }
    const lidY = -ry + 2 * ry * (1 - Math.min(1, o));
    if (o < 0.99) { c.save(); c.rotate(rad((e.tilt || 0) * flip)); c.fillStyle = '#f2cdb2'; c.fillRect(-rx - 2, -ry - 6, 2 * rx + 4, lidY + ry + 6); c.strokeStyle = COL.ink; c.lineWidth = 1.1; c.beginPath(); c.moveTo(-rx - 1, lidY); c.lineTo(rx + 1, lidY); c.stroke(); c.restore(); }
    c.restore();
    c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.strokeStyle = COL.ink; c.lineWidth = 1.0; c.stroke();
  }
  c.restore();
  // lens sheen
  c.save(); c.beginPath(); c.arc(0, 0, LR, 0, 7); c.clip(); c.globalAlpha = 0.16; c.fillStyle = '#cfe9ff'; c.fillRect(-LR, -LR, 2 * LR, 2 * LR); c.globalAlpha = 0.85; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, LR - 2.6, rad(200), rad(250)); c.stroke(); c.beginPath(); c.arc(0, 0, LR - 2.6, rad(262), rad(272)); c.stroke(); c.restore();
  c.beginPath(); c.arc(0, 0, LR + 0.8, 0, 7); c.strokeStyle = COL.ink; c.lineWidth = 4.8; c.stroke(); c.strokeStyle = COL.frame; c.lineWidth = 3.2; c.stroke();
  c.restore();
}
function browDraw(c, bx, by, b, flip) {
  const half = 5.4, dr = Math.sin(rad(b.rot)) * half;
  c.save(); c.translate(bx, by + b.dy); c.strokeStyle = COL.brow; c.lineWidth = 2.5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-half * flip, dr); c.quadraticCurveTo(0, -(b.arch || 0) * 1.1 - 0.2, half * flip, -dr); c.stroke(); c.restore();
}
function mouthDraw(c, mx, my, m, t, talk) {
  c.save(); c.translate(mx, my); c.strokeStyle = '#8c4a52'; c.lineWidth = 1.5; c.lineCap = 'round'; c.lineJoin = 'round';
  const w = m.w, op = m.open + (talk ? 1.2 + 1.2 * Math.sin(t * 22) : 0);
  if (m.k === 'line') { c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(w / 2, 0.2); c.stroke(); }
  else if (m.k === 'tight') { c.lineWidth = 1.8; c.beginPath(); c.moveTo(-w / 2, 0.6); c.quadraticCurveTo(0, -1.0, w / 2, 0.6); c.stroke(); }
  else if (m.k === 'smile' || m.k === 'wsmile') { c.beginPath(); c.moveTo(-w / 2, 0); c.quadraticCurveTo(0, op * 2.2, w / 2, 0); c.closePath(); c.fillStyle = '#8a3a3e'; c.fill(); c.stroke(); }
  else if (m.k === 'grimace') { c.lineWidth = 1.7; c.beginPath(); c.moveTo(-w / 2, 0); for (let i = 1; i <= 6; i++) c.lineTo(-w / 2 + w * i / 6, (i % 2 ? 1.2 : -0.4)); c.stroke(); }
  else if (m.k === 'grin') { c.beginPath(); c.moveTo(-w * 0.35, 0.8); c.quadraticCurveTo(w * 0.1, 1.8, w * 0.5, -1.4); c.stroke(); c.beginPath(); c.moveTo(w * 0.5, -1.4); c.lineTo(w * 0.62, -2.2); c.stroke(); }
  else if (m.k === 'o') { const wob = 0.5 * Math.sin(t * 17); c.beginPath(); c.ellipse(0, 1.2, w / 2 + wob * 0.5, op / 2 - wob * 0.3, 0, 0, 7); c.fillStyle = '#6a2428'; c.fill(); c.stroke(); }
  c.restore();
}
function drawFace(c, face, tx, t, blink, gaze, talk) {
  const f = FACES[face] || FACES.idle, ex = 8.7, ey = -1.2, shrink = 1 - Math.min(0.2, Math.abs(tx) * 0.045);
  // cheeks
  c.save(); c.globalAlpha = face === 'beam' ? 0.7 : 0.45; c.fillStyle = COL.blush; for (const sx of [-1, 1]) { c.beginPath(); c.ellipse(tx + sx * 12.4, 9.6, 3.6, 2.4, 0, 0, 7); c.fill(); } c.restore();
  // nose
  c.fillStyle = '#e3ad90'; c.strokeStyle = COL.skinSh; c.lineWidth = 0.9; c.beginPath(); c.ellipse(tx + 1.2, 5.6, 2.6, 2.0, 0, 0, 7); c.fill(); c.stroke();
  mouthDraw(c, tx + (f.m.k === 'grin' ? 0.8 : 0), 11.4, f.m, t, talk);
  // glasses bridge + temples
  c.strokeStyle = COL.ink; c.lineWidth = 4.2; c.lineCap = 'round'; c.beginPath(); c.moveTo(tx - ex * shrink + LR, ey - 1); c.quadraticCurveTo(tx, ey - 3.2, tx + ex - LR, ey - 1); c.stroke();
  c.strokeStyle = COL.frame; c.lineWidth = 2.6; c.beginPath(); c.moveTo(tx - ex * shrink + LR, ey - 1); c.quadraticCurveTo(tx, ey - 3.2, tx + ex - LR, ey - 1); c.stroke();
  const mk = e => ({ ...e });
  lensEye(c, tx - ex * shrink, ey, mk(f.eL), t, blink, -1, gaze);
  lensEye(c, tx + ex, ey, mk(f.eR), t, blink, 1, gaze);
  browDraw(c, tx - ex * shrink, -13.8, f.bL, -1); browDraw(c, tx + ex, -13.8, f.bR, 1);
}

// ---------------- kinematics ----------------
function ik(sh, T, l1, l2, bend) {
  const dx = T[0] - sh[0], dy = T[1] - sh[1]; let d = Math.hypot(dx, dy); const mx = (l1 + l2) * 0.998; if (d > mx) d = mx; if (d < 1) d = 1;
  const at = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const a1 = at + bend * al, E = [sh[0] + Math.sin(a1) * l1, sh[1] + Math.cos(a1) * l1];
  return { a1: a1 * 180 / Math.PI, a2: Math.atan2(T[0] - E[0], T[1] - E[1]) * 180 / Math.PI };
}
const DEF = { lean: 9, neck: -4, headX: 0, headY: 0, turn: 0.35, sq: 1, hs: 1, aR: 6, eR: 10, aL: -6, eL: 10, hR: 'relaxed', hL: 'relaxed', l1: [0, 0, 0], l2: [0, 0, 0], x: 0, lift: 0, face: 'idle', blink: 0, roll: 0, talk: 0 };
function legGeo(P) {
  const hx = 4.6 * (1 - 0.85 * P.turn);
  const leg = (hipX, lg) => { const [h, k, a] = lg, K = [hipX + sinC(h) * TH, cosC(h) * TH], A = [K[0] + sinC(h - k) * SHN, K[1] + cosC(h - k) * SHN]; const toe = [A[0] + cosC(a) * FOOT, A[1] - sinC(a) * FOOT], heel = [A[0] - cosC(a) * 3.0, A[1] + sinC(a) * 3.0]; return { K, A, toe, heel, a, low: Math.max(A[1], toe[1], heel[1]) + 3.6 }; };
  const L1 = leg(hx, P.l1), L2 = leg(-hx, P.l2); return { hx, L1, L2, hipY: -Math.max(L1.low, L2.low) - P.lift };
}
// local hip height (negative y) of a pose; world hip y = floor + measure(pose) * s * sq
export function measure(pose) { return legGeo({ ...DEF, ...pose }).hipY; }

export function drawNana(c, cam, pose, o = {}) {
  const P = { ...DEF, ...pose }, t = o.t || 0, dir = cam.dir || 1, turn = P.turn, tx = turn * 4.6;
  const { hx, L1, L2, hipY } = legGeo(P);
  if (cam.hipY !== undefined) cam = { ...cam, floor: cam.hipY - hipY * cam.s * P.sq };
  const H = [P.x, hipY];
  for (const Lg of [L1, L2]) for (const kk of ['K', 'A', 'toe', 'heel']) Lg[kk] = [Lg[kk][0] + P.x, Lg[kk][1] + hipY];
  const lean = P.lean, T = TORSO * P.sq;
  const S = [H[0] + sinC(lean) * T, H[1] - cosC(lean) * T];
  const hd = lean + P.neck, C = [S[0] + sinC(hd) * (HEADR + 3.2) + P.headX, S[1] - cosC(hd) * (HEADR + 3.2) + P.headY];
  const sw = 10.5 * (1 - 0.35 * turn), px = cosC(lean), py = sinC(lean);
  const shR = [S[0] + px * sw - 0.5, S[1] + py * sw + 2.5], shL = [S[0] - px * sw + 0.5, S[1] - py * sw + 2.5];
  const toLocal = w => [(w.x - cam.X) / (cam.s * dir), (w.y - cam.floor) / cam.s];
  const arm = (sh, a, e, ikT, ikRel) => {
    let a1 = a, a2 = a + e;
    const T2 = ikT ? ikT : ikRel ? [H[0] + ikRel[0] * cosC(lean) - ikRel[1] * sinC(lean), H[1] + ikRel[0] * sinC(lean) + ikRel[1] * cosC(lean)] : null;
    if (T2) { const r = ik(sh, T2, UA, FA, ikT && ikT.bend !== undefined ? ikT.bend : -1); a1 = r.a1; a2 = r.a2; }
    const E = [sh[0] + sinC(a1) * UA, sh[1] + cosC(a1) * UA], Wr = [E[0] + sinC(a2) * FA, E[1] + cosC(a2) * FA];
    return { sh, E, W: Wr, a2 };
  };
  const ikR = o.ikR ? Object.assign(toLocal(o.ikR), { bend: o.ikR.bend }) : null;
  const tR = ikR ? Object.assign([ikR[0], ikR[1]], { bend: o.ikR.bend }) : null;
  const tL = o.ikL ? Object.assign(toLocal(o.ikL), { bend: o.ikL.bend }) : null;
  const tL2 = tL ? Object.assign([tL[0], tL[1]], { bend: o.ikL.bend }) : null;
  const aR = arm(shR, P.aR, P.eR, tR, P.ikR), aL = arm(shL, P.aL, P.eL, tL2, P.ikL);

  c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s / Math.sqrt(P.sq), cam.s * P.sq);
  const armDraw = A => {
    tube(c, [A.sh, A.E, A.W], 6.6, COL.cardi, COL.cardiSh);
    const cuff = [A.E[0] + (A.W[0] - A.E[0]) * 0.62, A.E[1] + (A.W[1] - A.E[1]) * 0.62];
    tube(c, [cuff, A.W], 5.2, COL.skin, COL.skinSh);
    tube(c, [cuff, [cuff[0] + (A.W[0] - cuff[0]) * 0.12, cuff[1] + (A.W[1] - cuff[1]) * 0.12]], 7.2, COL.blouse, null);   // blouse cuff
  };
  const legDraw = (Lg, back) => {
    tube(c, [back ? [-hx + P.x, hipY] : [hx + P.x, hipY], Lg.K, Lg.A], 5.8, back ? '#c7a994' : COL.stock, null);
    const sh = () => { c.beginPath(); c.moveTo(Lg.heel[0], Lg.heel[1] - 1.4); c.lineTo(Lg.toe[0], Lg.toe[1] - 2.0); c.lineTo(Lg.toe[0] + 1.4, Lg.toe[1] + 1.2); c.lineTo(Lg.heel[0] - 0.8, Lg.heel[1] + 3.4); c.closePath(); };
    c.save(); c.lineJoin = 'round'; sh(); c.strokeStyle = COL.ink; c.lineWidth = 2 * OL + 4.0; c.stroke(); sh(); c.strokeStyle = back ? COL.shoeSh : COL.shoe; c.lineWidth = 4.0; c.stroke(); sh(); c.fillStyle = back ? COL.shoeSh : COL.shoe; c.fill(); c.restore();
  };
  armDraw(aL); const lh = { x: aL.W[0], y: aL.W[1] };
  if (!o.hideHands && !P.hideL) drawHand(c, P.hL, lh.x, lh.y, aL.a2, -1);
  legDraw(L2, true); legDraw(L1, false);
  // skirt (covers the thighs; hem follows the leg swing a little)
  const sk = () => { c.beginPath(); c.moveTo(H[0] - 12.2, H[1] - 3); c.lineTo(H[0] + 12.2, H[1] - 3); c.quadraticCurveTo(H[0] + 17.5, H[1] + 6, H[0] + 17, H[1] + 13.5); c.lineTo(H[0] - 17, H[1] + 13.5); c.quadraticCurveTo(H[0] - 17.5, H[1] + 6, H[0] - 12.2, H[1] - 3); c.closePath(); };
  blob(c, sk, COL.skirt, OL);
  c.save(); sk(); c.clip(); c.strokeStyle = COL.skirtSh; c.lineWidth = 1.2; for (let k = -3; k <= 3; k++) { c.beginPath(); c.moveTo(H[0] + k * 4.6, H[1] - 2); c.lineTo(H[0] + k * 5.6, H[1] + 14); c.stroke(); } c.restore();
  // torso
  c.save(); c.translate(H[0], H[1]); c.rotate(rad(lean));
  const ws = 11.6 * (1 - 0.2 * turn), wh = 13.2;
  blob(c, () => { c.beginPath(); c.arc(-ws + 1.5, -T + 3.5, 7.4, 0, 7); }, COL.cardi, OL);   // back hump (hunch)
  const body = () => { c.beginPath(); c.moveTo(-wh, 1); c.quadraticCurveTo(-wh - 2.4, -T * 0.45, -ws, -T + 3); c.quadraticCurveTo(0, -T - 3, ws, -T + 3); c.quadraticCurveTo(wh + 2.4, -T * 0.45, wh, 1); c.closePath(); };
  blob(c, body, COL.cardi, OL);
  c.save(); c.globalAlpha = 0.5; c.fillStyle = COL.cardiSh; c.beginPath(); c.moveTo(-wh, 1); c.lineTo(-wh + 4.4, 1); c.lineTo(-ws + 4.8, -T + 3); c.lineTo(-ws, -T + 3); c.closePath(); c.fill(); c.restore();
  const f0 = tx * 0.5;   // cardigan front opening: blouse strip + buttons
  c.fillStyle = COL.blouse; c.strokeStyle = COL.ink; c.lineWidth = 1; c.lineJoin = 'round'; c.beginPath(); c.moveTo(f0 - 2.6, -T + 2); c.lineTo(f0 + 2.6, -T + 2); c.lineTo(f0 + 3.4, 0); c.lineTo(f0 - 3.4, 0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = COL.ink; for (const by of [0.28, 0.5, 0.72]) { c.beginPath(); c.arc(f0 + 5.4, -T * by, 0.9, 0, 7); c.fill(); }
  c.strokeStyle = COL.cardiSh; c.lineWidth = 1; c.beginPath(); c.moveTo(f0 + 3.4, 0); c.lineTo(f0 + 3.2, -T + 2); c.stroke();
  // pocket
  blob(c, () => { c.beginPath(); c.roundRect(f0 - 11, -T * 0.3, 7.6, 7, 1.6); }, COL.cardiSh, 0.9);
  // round collar + brooch
  for (const sx of [-1, 1]) { c.fillStyle = COL.blouse; c.strokeStyle = COL.ink; c.lineWidth = 1; c.beginPath(); c.ellipse(f0 + sx * 3.8, -T + 2, 4.4, 3.2, sx * 0.4, 0, 7); c.fill(); c.stroke(); }
  c.fillStyle = COL.gold; c.strokeStyle = COL.ink; c.lineWidth = 0.8; c.beginPath(); c.arc(f0 + 5.2, -T + 5.6, 1.7, 0, 7); c.fill(); c.stroke();
  c.restore();
  // head
  c.save(); c.translate(C[0], C[1]); c.rotate(rad(hd + (P.roll || 0))); c.scale(P.hs, P.hs);
  blob(c, () => { c.beginPath(); c.roundRect(-3.8, 12, 7.6, 8, 2); }, COL.skinSh, 1);
  const bunX = -6 - 4 * turn;
  blob(c, () => { c.beginPath(); c.arc(bunX, -20.6, 7.6, 0, 7); }, COL.hair, OL);
  c.strokeStyle = COL.hairSh; c.lineWidth = 1.2; c.beginPath(); c.arc(bunX, -20.6, 4.6, 0.4, 4.4); c.stroke(); c.beginPath(); c.arc(bunX, -20.6, 2.2, 3, 6.6); c.stroke();
  const headPath = () => { c.beginPath(); c.ellipse(0, 0, 19.8, HEADR, 0, 0, 7); };
  blob(c, headPath, COL.skin, OL);
  // hair: cap with a wavy fringe + side curls
  c.save(); headPath(); c.clip();
  c.fillStyle = COL.hair; c.beginPath(); c.moveTo(-24, 8); c.lineTo(-24, -30); c.lineTo(24, -30); c.lineTo(24, 8); c.lineTo(20, 2); c.quadraticCurveTo(19, -8, 15, -10.6); c.quadraticCurveTo(9, -13.8, 4, -11.4 + tx * 0.2); c.quadraticCurveTo(-3, -14.6, -9, -11.8); c.quadraticCurveTo(-15, -12.4, -17, -7); c.quadraticCurveTo(-19, -2, -20, 2); c.closePath(); c.fill();
  c.strokeStyle = COL.hairSh; c.lineWidth = 1; c.beginPath(); c.moveTo(-12, -15); c.quadraticCurveTo(-4, -17, 4, -15.5); c.stroke();
  c.restore();
  c.strokeStyle = COL.ink; c.lineWidth = OL * 2; headPath(); c.stroke();
  for (const sx of [-1, 1]) blob(c, () => { c.beginPath(); c.arc(sx * 18.8, 0.5, 4.6, 0, 7); }, COL.hair, OL);
  drawFace(c, P.face, tx, t, P.blink, P.gaze, P.talk);
  c.restore();
  armDraw(aR);
  const rh = { x: aR.W[0], y: aR.W[1] };
  c.restore();
  const wp = { x: cam.X + rh.x * cam.s * dir / Math.sqrt(P.sq), y: cam.floor + rh.y * cam.s * P.sq };
  const wpL = { x: cam.X + lh.x * cam.s * dir / Math.sqrt(P.sq), y: cam.floor + lh.y * cam.s * P.sq };
  if (o.propR) o.propR(wp, wpL);
  if (!o.hideHands) { c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s / Math.sqrt(P.sq), cam.s * P.sq); drawHand(c, P.hR, rh.x, rh.y, aR.a2, 1); c.restore(); }
  return { head: C, hand: wp, handL: wpL, hipY, floor: cam.floor, rh, lh, shR, S };
}
export function draw(c, pose, opts = {}) { return drawNana(c, { X: opts.X, floor: opts.floor, s: opts.s, dir: opts.dir, hipY: opts.hipY }, pose, opts); }

// ---------------- key poses (numbers = degrees; l1/l2 = [hip, knee, ankle]) ----------------
export const POSES = {
  stand: { lean: 9, neck: -4, turn: 0.35, aR: 8, eR: 14, aL: -8, eL: 14, hR: 'relaxed', hL: 'relaxed' },
  cradle: { lean: 12, neck: -6, turn: 0.4, aR: 38, eR: 78, hR: 'relaxed', aL: 30, eL: 86, hL: 'relaxed' },        // holding a bundle in front of the chest
  stroke: { lean: 13, neck: -6, turn: 0.4, aR: 44, eR: 70, hR: 'open', aL: 30, eL: 86, hL: 'relaxed' },
  yank: { lean: 17, neck: -4, turn: 0.55, l1: [10, 8, 0], l2: [-10, 14, -12], aR: 72, eR: 8, hR: 'grip', aL: 20, eL: 40, hL: 'relaxed' },
  present: { lean: 4, neck: -2, turn: 0.2, aR: 66, eR: -4, hR: 'open', aL: -66, eL: 4, hL: 'open' },              // arms open ("ta-da")
  perch: { lean: 7, neck: -3, turn: 0.35, l1: [86, 86, 0], l2: [86, 80, 0], aR: 30, eR: 80, hR: 'relaxed', aL: 24, eL: 86, hL: 'relaxed' },
  lean_in: { lean: 24, neck: -10, turn: 0.2, aR: 20, eR: 20, hR: 'relaxed', aL: -10, eL: 14, hL: 'relaxed' },
  horrified: { lean: -6, neck: 4, turn: 0.15, aR: 150, eR: -110, hR: 'open', aL: -150, eL: 110, hL: 'open' },
  beam: { lean: 4, neck: -2, turn: 0.3, aR: 34, eR: 100, hR: 'relaxed', aL: 28, eL: 108, hL: 'relaxed' },
  fold: { lean: 12, neck: -6, turn: 0.4, aR: 40, eR: 70, hR: 'pinch', aL: 40, eL: 70, hL: 'pinch' },
  content: { lean: 7, neck: -3, turn: 0.3, aR: 12, eR: 16, hR: 'relaxed', aL: -10, eL: 16, hL: 'relaxed' },
};
