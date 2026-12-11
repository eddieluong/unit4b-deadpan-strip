// UNIT 4B — rig_ted: Ted the ghost, minimal, on the rig_v3 system (same tube/face code): a floating sheet, no legs. Local units ~ 62 tall (head 32 on a 30 sheet).
import { tube, blob, drawFace, rad, sinC, cosC, COL as SC } from './rig_v3.js';
export const TC = { sheet: '#c9ebd0', sheetSh: '#9cc9a8', ink: SC.ink };
export function drawTed(c, cam, pose = {}, o = {}) {
  const t = o.t || 0, dir = cam.dir || 1, bob = 2.4 * Math.sin(t * 2.6), face = pose.face || 'sweet', lift = (pose.lift ?? 12) + bob, aR = pose.aR ?? 35, aL = pose.aL ?? -25, tx = (pose.turn ?? 0.4) * 4.2, wave = t * 4;
  c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s, cam.s); c.translate(pose.x || 0, -lift);
  c.globalAlpha = 0.94;
  // soft shadow on the floor
  c.save(); c.translate(0, lift); c.globalAlpha = 0.18 * (1 - lift / 60); c.fillStyle = '#000'; c.beginPath(); c.ellipse(0, 0, 13, 3, 0, 0, 7); c.fill(); c.restore();
  const arm = (sx, a) => { const sh = [sx * 9, -38], E = [sh[0] + sx * sinC(Math.abs(a)) * 8 + (a > 0 ? 0 : 0), sh[1] + cosC(a) * 8], W = [E[0] + sinC(a * sx) * 8, E[1] + cosC(a) * 8 * (a > 90 ? -1 : 1)]; return { sh, E, W }; };
  const draw = (A) => { tube(c, [A.sh, A.E, A.W], 5.2, TC.sheet, TC.sheetSh); blob(c, () => { c.beginPath(); c.arc(A.W[0], A.W[1], 3.3, 0, 7); }, TC.sheet, 1); };
  const aLm = { sh: [-9, -38], E: [-13, -31], W: [-14 - Math.max(0, -aL) * 0.1, -25] }; draw(aLm);
  // sheet body: dome head + flowing skirt with a wavy hem
  const body = () => { c.beginPath(); c.moveTo(-17, -40); c.quadraticCurveTo(-18, -62, 0, -62); c.quadraticCurveTo(18, -62, 17, -40); c.lineTo(20, -2);
    for (let i = 0; i <= 5; i++) { const x = 20 - i * 8, y = -2 + (i % 2 ? 4 : -2) + 1.6 * Math.sin(wave + i); c.quadraticCurveTo(x - 2, y + 3, x - 4, y); } c.lineTo(-20, -2); c.closePath(); };
  c.save(); body(); c.lineJoin = 'round'; c.strokeStyle = TC.ink; c.lineWidth = 2.6; c.stroke(); c.fillStyle = TC.sheet; c.fill(); c.clip();
  c.fillStyle = TC.sheetSh; c.globalAlpha = 0.5; c.fillRect(-20, -62, 8, 64); c.restore();
  // arm in front (reaching)
  const A = { sh: [9, -38], E: [14, -38 + 5 - (aR > 60 ? 8 : 0)], W: [20 + (aR > 60 ? 4 : 0), -38 + 3 - (aR > 60 ? 16 : -2) * 1] }; draw(A);
  c.save(); c.translate(0, -47); c.scale(0.98, 0.98); drawFace(c, face, tx, t, 0, null); c.restore();
  c.restore();
  return { hand: { x: cam.X + (pose.x || 0) * cam.s * dir + A.W[0] * cam.s * dir, y: cam.floor + (-lift + A.W[1]) * cam.s } };
}
