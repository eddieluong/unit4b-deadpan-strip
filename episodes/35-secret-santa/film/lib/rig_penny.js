// UNIT 4B — rig_penny: Penny Pincher (age 8) on the rig_v3 system: same joints/tubes/hands/faces, child proportions.
// Head ~ 1/2.7 of her height (big head, short legs), blue blazer, black bob with bangs. Local units: ~75 tall with the head at hs=0.9, feet at y=0.
// Same call shape as drawSteve: drawPenny(ctx, {X, floor, s, dir}, pose, opts). Extra opts: propL(world hand pos) is called after the body (hat on the wrist).
import { tube, blob, drawHand, drawFace, ik, rad, sinC, cosC, COL as SC } from './rig_v3.js';
export const PC = { skin: '#d9a07a', skinSh: '#b87f5c', hair: '#17131c', hairHi: '#3a3350', blazer: '#3f63b8', blazerSh: '#2c4a96', shirt: '#f6f2ea', skirt: '#2d3252', skirtSh: '#20243e', shoe: '#1f1c26', sock: '#f1ece2', gold: '#e6b92f', ink: SC.ink };
const UA = 12, FA = 11, TH = 13, SHN = 13, FOOT = 8, TORSO = 19, HEADR = 14.5, OL = 1.25, HANDS = 0.8;
const DEF = { lean: 0, neck: 0, headX: 0, headY: 0, turn: 0.35, sq: 1, hs: 0.9, aR: 6, eR: 8, aL: -6, eL: 8, hR: 'relaxed', hL: 'relaxed', l1: [0, 0, 0], l2: [0, 0, 0], x: 0, lift: 0, face: 'bossy', blink: 0 };
export function drawPenny(c, cam, pose, o = {}) {
  const P = { ...DEF, ...pose }, t = o.t || 0, dir = cam.dir || 1;
  const turn = P.turn, tx = turn * 4.2;
  const leg = (hipX, lg) => {
    const [h, k, a] = lg, K = [hipX + sinC(h) * TH, cosC(h) * TH], A = [K[0] + sinC(h - k) * SHN, K[1] + cosC(h - k) * SHN];
    const toe = [A[0] + cosC(a) * FOOT, A[1] - sinC(a) * FOOT], heel = [A[0] - cosC(a) * 2.6, A[1] + sinC(a) * 2.6];
    return { K, A, toe, heel, a, low: Math.max(A[1], toe[1], heel[1]) + 3.4 };
  };
  const hx = 3.4 * (1 - 0.85 * turn);
  const L1 = leg(hx, P.l1), L2 = leg(-hx, P.l2);
  const hipY = -Math.max(L1.low, L2.low) - P.lift, H = [P.x, hipY];
  for (const Lg of [L1, L2]) for (const kk of ['K', 'A', 'toe', 'heel']) Lg[kk] = [Lg[kk][0] + P.x, Lg[kk][1] + hipY];
  const lean = P.lean, T = TORSO * P.sq;
  const S = [H[0] + sinC(lean) * T, H[1] - cosC(lean) * T];
  const hd = lean + P.neck, C = [S[0] + sinC(hd) * (HEADR + 4.5) + P.headX, S[1] - cosC(hd) * (HEADR + 4.5) + P.headY];
  const sw = 8.6 * (1 - 0.35 * turn), px = cosC(lean), py = sinC(lean);
  const shR = [S[0] + px * sw - 0.4, S[1] + py * sw + 2], shL = [S[0] - px * sw + 0.4, S[1] - py * sw + 2];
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
  const ikL = o.ikL ? Object.assign(toLocal(o.ikL), { bend: o.ikL.bend }) : null;
  const tL = ikL ? Object.assign([ikL[0], ikL[1]], { bend: o.ikL.bend }) : null;
  const rel = v => v ? [v[0], v[1]] : null;
  const aR = arm(shR, P.aR, P.eR, tR, rel(P.ikR)), aL = arm(shL, P.aL, P.eL, tL, rel(P.ikL));
  const toW = (A) => ({ x: cam.X + A.W[0] * cam.s * dir / Math.sqrt(P.sq), y: cam.floor + A.W[1] * cam.s * P.sq });

  c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s / Math.sqrt(P.sq), cam.s * P.sq);
  const armDraw = A => {
    tube(c, [A.sh, A.E, A.W], 5.4, PC.blazer, PC.blazerSh);
    const cuff = [A.E[0] + (A.W[0] - A.E[0]) * 0.7, A.E[1] + (A.W[1] - A.E[1]) * 0.7];
    tube(c, [cuff, A.W], 3.8, PC.shirt, null);
  };
  const legDraw = (Lg, back) => {
    tube(c, [back ? [-hx + P.x, hipY] : [hx + P.x, hipY], Lg.K, Lg.A], 5.4, PC.sock, back ? '#cfc9bd' : '#d8d2c6');
    const sh = () => { c.beginPath(); c.moveTo(Lg.heel[0], Lg.heel[1] - 1.2); c.lineTo(Lg.toe[0], Lg.toe[1] - 1.8); c.lineTo(Lg.toe[0] + 1.3, Lg.toe[1] + 1); c.lineTo(Lg.heel[0] - 0.6, Lg.heel[1] + 3); c.closePath(); };
    c.save(); c.lineJoin = 'round'; sh(); c.strokeStyle = PC.ink; c.lineWidth = 2 * OL + 3.6; c.stroke(); sh(); c.strokeStyle = PC.shoe; c.lineWidth = 3.6; c.stroke(); sh(); c.fillStyle = PC.shoe; c.fill(); c.restore();
  };
  armDraw(aL);
  if (!P.hideL) drawHand(c, P.hL, aL.W[0], aL.W[1], aL.a2, -1, HANDS);
  legDraw(L2, true); legDraw(L1, false);
  // skirt (pleated, short) from the hip
  blob(c, () => { c.beginPath(); c.moveTo(H[0] - 8, H[1] - 3); c.lineTo(H[0] + 8, H[1] - 3); c.lineTo(H[0] + 12.5, H[1] + 8.5); c.lineTo(H[0] - 12.5, H[1] + 8.5); c.closePath(); }, PC.skirt, 1);
  c.save(); c.strokeStyle = PC.skirtSh; c.lineWidth = 0.9; for (const k of [-6, -2, 2, 6]) { c.beginPath(); c.moveTo(H[0] + k * 0.6, H[1] - 1); c.lineTo(H[0] + k * 1.5, H[1] + 8); c.stroke(); } c.restore();
  // torso: blazer
  c.save(); c.translate(H[0], H[1] - 2); c.rotate(rad(lean));
  const ws = 10.2 * (1 - 0.2 * turn), wh = 8.8, T2 = T + 1;
  blob(c, () => { c.beginPath(); c.moveTo(-wh, 1); c.lineTo(wh, 1); c.lineTo(ws, -T2 + 2); c.quadraticCurveTo(0, -T2 - 2.4, -ws, -T2 + 2); c.closePath(); c.lineJoin = 'round'; }, PC.blazer);
  c.save(); c.globalAlpha = 0.5; c.fillStyle = PC.blazerSh; c.beginPath(); c.moveTo(-wh, 1); c.lineTo(-wh + 3.4, 1); c.lineTo(-ws + 3.6, -T2 + 2.4); c.lineTo(-ws, -T2 + 2); c.closePath(); c.fill(); c.restore();
  const cx0 = tx * 0.5;
  blob(c, () => { c.beginPath(); c.moveTo(cx0 - 4.2, -T2 + 1.2); c.lineTo(cx0 + 4.2, -T2 + 1.2); c.lineTo(cx0 + 1.2, -T2 * 0.35); c.lineTo(cx0 - 1.2, -T2 * 0.35); c.closePath(); }, PC.shirt, 0.9);   // white shirt V
  for (const sx of [-1, 1]) blob(c, () => { c.beginPath(); c.moveTo(cx0 + sx * 3.8, -T2 + 0.6); c.lineTo(cx0 + sx * 8.4, -T2 + 3.2); c.lineTo(cx0 + sx * 3.6, -T2 * 0.45); c.lineTo(cx0 + sx * 1, -T2 * 0.36); c.closePath(); }, PC.blazerSh, 0.9);   // lapels
  for (const by of [0.3, 0.18]) { c.fillStyle = PC.gold; c.beginPath(); c.arc(cx0 + 2.4, -T2 * by, 1.2, 0, 7); c.fill(); c.strokeStyle = PC.ink; c.lineWidth = 0.6; c.stroke(); }
  c.restore();
  // head: back hair, head, fringe, side locks
  c.save(); c.translate(C[0], C[1]); c.rotate(rad(lean + P.neck + (P.roll || 0))); c.scale(P.hs, P.hs);
  blob(c, () => { c.beginPath(); c.roundRect(-3.2, 8, 6.4, 9, 2); }, PC.skinSh, 1);
  const headPath = () => { c.beginPath(); c.ellipse(0, 0, 16.4, 15.8, 0, 0, 7); };
  blob(c, () => { c.beginPath(); c.moveTo(-19.2, -3); c.quadraticCurveTo(-20.5, -20, 0, -20.6); c.quadraticCurveTo(20.5, -20, 19.2, -3); c.lineTo(19.2, 13.4); c.quadraticCurveTo(0, 17.6, -19.2, 13.4); c.closePath(); }, PC.hair, OL);   // back of the bob
  blob(c, headPath, PC.skin, OL);
  if (turn > 0.2) { c.strokeStyle = PC.skinSh; c.lineWidth = 1.1; c.lineCap = 'round'; c.beginPath(); c.moveTo(tx + 7.4 * turn + 1, 0.8); c.quadraticCurveTo(tx + 9.6 * turn + 1.6, 4.6, tx + 6.2 * turn + 1, 5.8); c.stroke(); }
  drawFace(c, P.face, tx, t, P.blink, P.gaze);
  // fringe (straight bangs) + side locks over the cheeks
  c.save(); headPath(); c.clip();
  c.fillStyle = PC.hair; c.beginPath(); c.moveTo(-19, -19); c.lineTo(19, -19); c.lineTo(19, -6); c.quadraticCurveTo(10, -12.6, 0 + tx * 0.5, -12.8); c.quadraticCurveTo(-10, -12.8, -19, -6); c.closePath(); c.fill();
  c.restore();
  c.fillStyle = PC.hair; c.strokeStyle = PC.ink; c.lineWidth = 1.2; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-17.8, -4); c.quadraticCurveTo(-13, -10.6, -0.2 + tx * 0.5, -13.2); c.quadraticCurveTo(13, -10.6, 17.8, -4); c.stroke();
  for (const sx of [-1, 1]) { c.beginPath(); c.moveTo(sx * 16.4, -3); c.quadraticCurveTo(sx * 20.4, 4, sx * 18.2, 13.6); c.quadraticCurveTo(sx * 15, 14.8, sx * 12.4, 12.4); c.quadraticCurveTo(sx * 14.8, 4, sx * 13.8, -3); c.closePath(); c.fill(); c.stroke(); }
  c.save(); c.globalAlpha = 0.5; c.strokeStyle = PC.hairHi; c.lineWidth = 1.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-9, -15.6); c.quadraticCurveTo(-3, -17.6, 4, -16.4); c.stroke(); c.restore();
  c.restore();
  armDraw(aR);
  c.restore();
  const wp = toW(aR), wl = toW(aL);
  if (o.propR) o.propR(wp);
  c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s / Math.sqrt(P.sq), cam.s * P.sq);
  drawHand(c, P.hR, aR.W[0], aR.W[1], aR.a2, 1, HANDS);
  c.restore();
  if (o.propL) o.propL(wl);
  return { head: C, hand: wp, handL: wl, hipY, rh: aR.W, lh: aL.W, S, scale: cam.s };
}
// Penny's key poses (degrees; aR/aL = shoulder angle 0 hanging, + forward/up; e = elbow added). hR/hL = hand shapes.
export const PENNY_POSES = {
  staple: { lean: 4, neck: -2, turn: 0.75, l1: [6, 6, 0], l2: [-5, 6, 0], aR: 118, eR: 8, hR: 'grip', aL: 40, eL: 10, hL: 'grip' },
  staple_wind: { lean: -6, neck: 3, turn: 0.75, l1: [4, 4, 0], l2: [-6, 8, 0], aR: 160, eR: 25, hR: 'grip', aL: 34, eL: 12, hL: 'grip' },
  staple_big: { lean: 9, neck: -4, sq: 1.04, turn: 0.75, l1: [10, 10, 0], l2: [-8, 12, 0], aR: 112, eR: 0, hR: 'grip', aL: 70, eL: 20, hL: 'open' },
  recoil: { lean: -16, neck: 8, turn: 0.7, l1: [-8, 12, 0], l2: [10, 20, 0], aR: 150, eR: 40, hR: 'grip', aL: -30, eL: 14, hL: 'open' },
  gloat: { lean: -4, neck: -6, turn: 0.55, l1: [6, 6, 0], l2: [-4, 6, 0], aR: 58, eR: 70, hR: 'grip', aL: 20, eL: 120, hL: 'grip' },
  offer_hat: { lean: 2, neck: -4, turn: 0.4, l1: [5, 5, 0], l2: [-4, 6, 0], aR: 8, eR: 10, hR: 'relaxed', aL: 150, eL: 10, hL: 'open' },
  squint: { lean: 5, neck: 6, turn: 0.6, l1: [5, 6, 0], l2: [-4, 6, 0], aR: 70, eR: 100, hR: 'grip', aL: 10, eL: 20, hL: 'relaxed' },
  uh_oh: { lean: -10, neck: 4, turn: 0.5, l1: [-6, 10, 0], l2: [6, 14, 0], aR: 120, eR: 20, hR: 'open', aL: 100, eL: 20, hL: 'open' },
  smug: { lean: -3, neck: -5, turn: 0.45, l1: [4, 4, 0], l2: [-3, 5, 0], aR: 24, eR: 30, hR: 'open', aL: 18, eL: 28, hL: 'open' },
  lean_cam: { lean: 22, neck: -10, turn: 0.1, l1: [10, 14, 0], l2: [-4, 10, 0], aR: 8, eR: 12, hR: 'relaxed', aL: 90, eL: 100, hL: 'grip' },
};
