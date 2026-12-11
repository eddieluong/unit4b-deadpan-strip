// UNIT 4B — rig_v3: ONE Steve rig (Step 0 spec). Local units: ~103 tall, feet at y=0, up is negative y. Angles in degrees, 0 = hanging down, + = forward.
// Draw with drawSteve(ctx, {X, floor, s, dir}, pose, opts). Close-ups are the camera scaling this same rig.
export const COL = { skin: '#c98f68', skinSh: '#a87050', hair: '#2b2220', shirt: '#f2b632', shirtSh: '#d49a1e', pants: '#3e4f7c', pantsSh: '#2d3a5f', shoe: '#f6f2ea', shoeSh: '#d6cebd', tie: '#c8312b', ink: '#2a2230' };
const UA = 17, FA = 16, TH = 19, SHN = 19, FOOT = 11, TORSO = 29, HEADR = 16, OL = 1.25;
export const rad = d => d * Math.PI / 180, sinC = a => Math.sin(rad(a)), cosC = a => Math.cos(rad(a));

export function tube(c, pts, w, col, shade) {
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = COL.ink; c.lineWidth = w + 2 * OL; c.stroke();
  c.strokeStyle = col; c.lineWidth = w; c.stroke();
  if (shade) { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0] - w * 0.22, p[1] + w * 0.04) : c.moveTo(p[0] - w * 0.22, p[1] + w * 0.04)); c.strokeStyle = shade; c.lineWidth = w * 0.34; c.globalAlpha = 0.55; c.stroke(); }
  c.restore();
}
export function blob(c, path, fill, lw = OL) { c.save(); c.lineJoin = 'round'; path(); c.strokeStyle = COL.ink; c.lineWidth = lw * 2; c.stroke(); path(); c.fillStyle = fill; c.fill(); c.restore(); }

// ---------------- hands: palm + thumb + 4 fingers, 7 shapes ----------------
// finger: [baseX, baseY, angle1, len1, angle2(bend relative), len2, width]  (local hand frame: +Y along the forearm, +X = thumb side)
const F = (bx, a, l, b = 0, l2 = 0, w = 2.5) => [bx, 7.2, a, l, b, l2, w];
export const HAND_SHAPES = {
  open: { palm: [0, 3.4, 4.2, 4.6], fingers: [F(-2.7, -20, 6), F(-0.9, -7, 7.4), F(0.9, 6, 7), F(2.7, 18, 5.6)], thumb: [3.6, 3, 55, 5.2, 10, 2.6] },
  relaxed: { palm: [0, 3.4, 4.2, 4.6], fingers: [F(-2.7, -6, 4.2, 38, 3), F(-0.9, -2, 4.8, 42, 3.2), F(0.9, 3, 4.6, 42, 3), F(2.7, 8, 3.8, 40, 2.6)], thumb: [3.6, 3.6, 38, 4.2, 25, 2.6] },
  grip: { palm: [0, 3.6, 4.9, 4.9], fingers: [F(-3, -2, 3.6, 95, 3.4, 2.8), F(-1, 0, 3.8, 95, 3.6, 2.8), F(1, 2, 3.8, 95, 3.6, 2.8), F(3, 4, 3.4, 95, 3.2, 2.7)], thumb: [3.2, 2.5, 82, 4.6, 40, 2.8] },
  point: { palm: [0, 3.5, 4.5, 4.6], fingers: [F(-2.7, -2, 3.4, 95, 3.2, 2.7), F(-0.7, 0, 3.6, 95, 3.4, 2.7), F(1.5, 3, 3.4, 95, 3.2, 2.7), F(-2.7, -1, 6.6, 0, 3.2, 2.5)], thumb: [3.4, 2.5, 74, 4.2, 40, 2.7] },
  snap_ready: { palm: [0, 3.4, 4.4, 4.6], fingers: [F(-2.7, -2, 3.4, 95, 3.2, 2.6), F(-1, 0, 3.6, 95, 3.2, 2.6), F(2.8, 6, 3.4, 95, 3, 2.6), F(0.8, 8, 6.0, 52, 4.2, 2.5)], thumb: [3.6, 3, 28, 5.6, 40, 2.8] },
  snap: { palm: [0, 3.4, 4.4, 4.6], fingers: [F(-2.7, -2, 3.4, 95, 3.2, 2.6), F(-1, 0, 3.6, 95, 3.2, 2.6), F(2.8, 6, 3.4, 95, 3, 2.6), F(0.8, 10, 4.2, 150, 4.2, 2.5)], thumb: [3.8, 2.2, 72, 7.2, 8, 2.8] },
  thumb_back: { palm: [0, 3.5, 4.8, 4.8], fingers: [F(-3, -2, 3.4, 95, 3.2, 2.7), F(-1, 0, 3.6, 95, 3.4, 2.7), F(1, 2, 3.6, 95, 3.4, 2.7), F(3, 4, 3.2, 95, 3, 2.6)], thumb: [4.2, 2.2, 125, 8.4, 0, 2.9] },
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
  const fist = shape === 'grip' || shape === 'thumb_back' || shape === 'point' || shape === 'snap_ready' || shape === 'snap';
  if (!fist) tube(c, [[tx, ty], [tx + Math.sin(rad(ta)) * tl, ty + Math.cos(rad(ta)) * tl], [tx + Math.sin(rad(ta)) * tl + Math.sin(rad(ta + tb)) * 2.6, ty + Math.cos(rad(ta)) * tl + Math.cos(rad(ta + tb)) * 2.6]], tw, COL.skin, null);
  blob(c, () => { c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, 7); }, COL.skin, 1);
  for (const f of H.fingers) finger(c, f);
  if (fist) {      // thumb across the fist, in front
    tube(c, [[tx, ty], [tx + Math.sin(rad(ta)) * tl, ty + Math.cos(rad(ta)) * tl], [tx + Math.sin(rad(ta)) * tl + Math.sin(rad(ta + tb)) * 2.6, ty + Math.cos(rad(ta)) * tl + Math.cos(rad(ta + tb)) * 2.6]], tw, COL.skin, null);
    c.strokeStyle = COL.skinSh; c.lineWidth = 0.7; c.lineCap = 'round';
    for (const kx of [-1.8, 0.2, 2.2]) { c.beginPath(); c.moveTo(kx, 6.4); c.lineTo(kx, 8.2); c.stroke(); }
  }
  c.restore();
}

// ---------------- faces: 6 + a closed-eyes variant ----------------
// eye: {o lid openness 0..1, s size, px/py pupil offset, r pupil radius, tilt lid tilt deg, cat catchlight, spiral, cross}; brow: {dy, rot (inner end raised, deg), arch}
export const FACES = {
  hopeful: { eL: { o: 1, s: 1.22, px: 0.8, py: -0.4, r: 2.9, cat: 1 }, eR: { o: 1, s: 1.22, px: 0.8, py: -0.4, r: 2.9, cat: 1 }, bL: { dy: -3.4, rot: 6, arch: 2 }, bR: { dy: -3.4, rot: 6, arch: 2 }, m: { k: 'smile', w: 5.4, open: 1.6 } },
  blank: { eL: { o: 0.5, s: 1, px: 0, py: 0.4, r: 1.75 }, eR: { o: 0.5, s: 1, px: 0, py: 0.4, r: 1.75 }, bL: { dy: 0.6, rot: 0 }, bR: { dy: 0.6, rot: 0 }, m: { k: 'line', w: 5 } },
  confused: { eL: { o: 1, s: 1.32, px: 0.6, py: 0, r: 2.3, cat: 0 }, eR: { o: 0.78, s: 0.88, px: 0.4, py: 0.5, r: 1.9 }, bL: { dy: -4.4, rot: 5 }, bR: { dy: 1.6, rot: -9 }, m: { k: 'pursed', w: 4.4, off: 3.2 } },
  suspicious: { eL: { o: 0.4, s: 1, px: 0, py: 0.2, r: 1.9, tilt: 12 }, eR: { o: 0.4, s: 1, px: 0, py: 0.2, r: 1.9, tilt: 12 }, bL: { dy: 2, rot: -16 }, bR: { dy: 2, rot: -16 }, m: { k: 'frown', w: 7 } },
  smug: { eL: { o: 0.5, s: 1, px: 1.9, py: 0.2, r: 1.9 }, eR: { o: 0.5, s: 1, px: 1.9, py: 0.2, r: 1.9 }, bL: { dy: -4.2, rot: 8 }, bR: { dy: -0.2, rot: 0 }, m: { k: 'grin', w: 6.4 } },
  dazed: { eL: { o: 0.95, s: 1.25, spiral: 1, r: 2.4 }, eR: { o: 0.65, s: 1.05, cross: 1, r: 2.2 }, bL: { dy: -2.2, rot: 12 }, bR: { dy: -1.4, rot: -10 }, m: { k: 'o', w: 3.4, open: 4.4, wob: 1 } },

  // --- Tập 26 additions (Steve + Penny share the face system) ---
  crushed: { eL: { o: 0.8, s: 1.1, px: 0, py: 1.2, r: 2.2 }, eR: { o: 0.8, s: 1.1, px: 0, py: 1.2, r: 2.2 }, bL: { dy: -1.4, rot: 15 }, bR: { dy: -1.4, rot: 15 }, m: { k: 'frown', w: 6 } },
  nervous: { eL: { o: 1, s: 1.15, px: 0, py: 0, r: 1.9 }, eR: { o: 1, s: 1.15, px: 0, py: 0, r: 1.9 }, bL: { dy: -3.2, rot: 12 }, bR: { dy: -3.2, rot: 12 }, m: { k: 'grimace', w: 6.4 } },
  side_eye: { eL: { o: 0.55, s: 1, px: 2.9, py: 0.2, r: 1.9 }, eR: { o: 0.55, s: 1, px: 2.9, py: 0.2, r: 1.9 }, bL: { dy: -0.5, rot: -4 }, bR: { dy: -3.6, rot: 4 }, m: { k: 'line', w: 4.6 } },
  realise: { eL: { o: 1, s: 1.34, px: 0.4, py: 0, r: 1.3 }, eR: { o: 1, s: 1.34, px: 0.4, py: 0, r: 1.3 }, bL: { dy: -5.2, rot: 9 }, bR: { dy: -5.2, rot: 9 }, m: { k: 'o', w: 3.4, open: 3.6 } },
  determined: { eL: { o: 0.75, s: 1.05, px: 1, py: 0.2, r: 2.1 }, eR: { o: 0.75, s: 1.05, px: 1, py: 0.2, r: 2.1 }, bL: { dy: 1.2, rot: -14 }, bR: { dy: 1.2, rot: -14 }, m: { k: 'line', w: 7.2 } },
  deadpan: { eL: { o: 0.5, s: 1, px: 0, py: 0.4, r: 1.75 }, eR: { o: 0.5, s: 1, px: 0, py: 0.4, r: 1.75 }, bL: { dy: 0.8, rot: 0 }, bR: { dy: 0.8, rot: 0 }, m: { k: 'line', w: 4.6 } },
  bossy: { eL: { o: 0.72, s: 1, px: 0.6, py: 0, r: 2.1 }, eR: { o: 0.72, s: 1, px: 0.6, py: 0, r: 2.1 }, bL: { dy: 0.8, rot: -11 }, bR: { dy: 0.8, rot: -11 }, m: { k: 'smirk', w: 6 } },
  officious: { eL: { o: 0.62, s: 1, px: 0, py: 0.2, r: 2 }, eR: { o: 0.62, s: 1, px: 0, py: 0.2, r: 2 }, bL: { dy: -1.6, rot: -3 }, bR: { dy: -1.6, rot: -3 }, m: { k: 'line', w: 4 } },
  delighted: { eL: { o: 1, s: 1.2, px: 0.4, py: -0.4, r: 2.9, cat: 1 }, eR: { o: 1, s: 1.2, px: 0.4, py: -0.4, r: 2.9, cat: 1 }, bL: { dy: -3.8, rot: 8, arch: 2 }, bR: { dy: -3.8, rot: 8, arch: 2 }, m: { k: 'smile', w: 7, open: 2.3 } },
  gleeful: { eL: { o: 0.8, s: 1.1, px: 1.2, py: 0.2, r: 2.5, cat: 1 }, eR: { o: 0.8, s: 1.1, px: 1.2, py: 0.2, r: 2.5, cat: 1 }, bL: { dy: -2.6, rot: -6 }, bR: { dy: -2.6, rot: -6 }, m: { k: 'smile', w: 8, open: 2.8 } },
  sweet: { eL: { o: 1, s: 1.15, px: 0, py: -0.2, r: 2.9, cat: 1 }, eR: { o: 1, s: 1.15, px: 0, py: -0.2, r: 2.9, cat: 1 }, bL: { dy: -3.6, rot: 9, arch: 2 }, bR: { dy: -3.6, rot: 9, arch: 2 }, m: { k: 'smile', w: 4.6, open: 1.1 } },
  curious: { eL: { o: 1, s: 1.28, px: 0, py: -0.3, r: 2.9, cat: 1 }, eR: { o: 1, s: 1.28, px: 0, py: -0.3, r: 2.9, cat: 1 }, bL: { dy: -5, rot: 4 }, bR: { dy: -2.2, rot: 2 }, m: { k: 'smile', w: 4, open: 0.8 } },
  squint: { eL: { o: 0.3, s: 1, px: 0.8, py: 0.2, r: 1.9, tilt: 10 }, eR: { o: 0.3, s: 1, px: 0.8, py: 0.2, r: 1.9, tilt: 10 }, bL: { dy: 2.4, rot: -16 }, bR: { dy: 2.4, rot: -16 }, m: { k: 'line', w: 4.4 } },
  uh_oh: { eL: { o: 1, s: 1.32, px: -1, py: 0.4, r: 1.5 }, eR: { o: 1, s: 1.32, px: -1, py: 0.4, r: 1.5 }, bL: { dy: -5, rot: 10 }, bR: { dy: -5, rot: 10 }, m: { k: 'o', w: 3, open: 3.2 } },
  smugP: { eL: { o: 0.5, s: 1, px: 0.5, py: 0.3, r: 1.9 }, eR: { o: 0.5, s: 1, px: 0.5, py: 0.3, r: 1.9 }, bL: { dy: -3.2, rot: 5 }, bR: { dy: -0.4, rot: -2 }, m: { k: 'smirk', w: 6.4 } },
  smug_closed: { eL: { o: 0.05, s: 1, closed: 1 }, eR: { o: 0.05, s: 1, closed: 1 }, bL: { dy: -3.6, rot: 7 }, bR: { dy: -1.2, rot: 2 }, m: { k: 'grin', w: 7.2 } },
};
function eyeDraw(c, ex, ey, e, t, dart, flip) {
  const rx = 4.6 * e.s, ry = 5 * e.s;
  c.save(); c.translate(ex, ey);
  if (e.closed) { c.strokeStyle = COL.ink; c.lineWidth = 1.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-rx, 0.4); c.quadraticCurveTo(0, 3.2, rx, 0.4); c.stroke(); c.restore(); return; }
  c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.save(); c.clip();
  c.fillStyle = '#fbf7ee'; c.fillRect(-rx - 1, -ry - 1, 2 * rx + 2, 2 * ry + 2);
  let px = (e.px || 0), py = (e.py || 0); if (dart) { px += 1.9 * Math.sin(t * 38) * (Math.sin(t * 7) > 0 ? 1 : -1) * 0.6 + 1.2 * Math.sign(Math.sin(t * 9)); }
  if (e.spiral) { c.strokeStyle = COL.ink; c.lineWidth = 0.9; c.beginPath(); for (let a = 0; a < 18; a += 0.3) { const r = 0.5 + a * 0.2; c.lineTo(Math.cos(a + t * 6) * r, Math.sin(a + t * 6) * r); } c.stroke(); }
  else if (e.cross) { c.strokeStyle = COL.ink; c.lineWidth = 1.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-2, -2); c.lineTo(2, 2); c.moveTo(2, -2); c.lineTo(-2, 2); c.stroke(); }
  else { c.fillStyle = COL.ink; c.beginPath(); c.arc(px, py, e.r, 0, 7); c.fill(); if (e.cat) { c.fillStyle = '#fff'; c.beginPath(); c.arc(px + 1, py - 1.2, 0.95, 0, 7); c.fill(); } }
  const lidY = -ry + 2 * ry * (1 - e.o);      // lid edge: full open => above the eye
  if (e.o < 0.99) { c.save(); c.rotate(rad((e.tilt || 0) * flip)); c.fillStyle = COL.skin; c.fillRect(-rx - 2, -ry - 6, 2 * rx + 4, lidY + ry + 6); c.strokeStyle = COL.ink; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-rx - 1, lidY); c.lineTo(rx + 1, lidY); c.stroke(); c.restore(); }
  c.restore();
  c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.strokeStyle = COL.ink; c.lineWidth = 1.25; c.stroke();
  c.restore();
}
function browDraw(c, bx, by, b, flip) {   // flip = -1 for the left brow so "inner end" is toward the nose
  const half = 4.4, dr = Math.sin(rad(b.rot)) * half;
  c.save(); c.translate(bx, by + b.dy); c.strokeStyle = COL.hair; c.lineWidth = 2.5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-half * flip, dr); c.quadraticCurveTo(0, -(b.arch || 0) * 1.1 - 0.2, half * flip, -dr); c.stroke(); c.restore();
}
function mouthDraw(c, mx, my, m, t) {
  c.save(); c.translate(mx, my); c.strokeStyle = COL.ink; c.lineWidth = 1.5; c.lineCap = 'round'; c.lineJoin = 'round';
  const w = m.w;
  if (m.k === 'line') { c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(w / 2, 0.2); c.stroke(); }
  else if (m.k === 'smile') { c.beginPath(); c.moveTo(-w / 2, 0); c.quadraticCurveTo(0, m.open * 2.4, w / 2, 0); c.closePath(); c.fillStyle = '#7a2a2a'; c.fill(); c.stroke(); }
  else if (m.k === 'frown') { c.lineWidth = 1.7; c.beginPath(); c.moveTo(-w / 2, 1.2); c.quadraticCurveTo(0, -1.3, w / 2, 1.2); c.stroke(); }
  else if (m.k === 'pursed') { c.translate(m.off || 0, 0); c.beginPath(); c.moveTo(-w / 2, 0.6); c.quadraticCurveTo(-w / 4, -1.2, 0, 0.4); c.quadraticCurveTo(w / 4, 1.6, w / 2, -0.4); c.stroke(); }
  else if (m.k === 'grin') { c.beginPath(); c.moveTo(-w * 0.35, 0.8); c.quadraticCurveTo(w * 0.1, 1.4, w * 0.5, -1.6); c.stroke(); c.beginPath(); c.moveTo(w * 0.5, -1.6); c.lineTo(w * 0.62, -2.5); c.stroke(); }
  else if (m.k === 'grimace') { c.lineWidth = 1.4; c.beginPath(); c.moveTo(-w / 2, 0.4); c.quadraticCurveTo(-w / 4, 1.6, 0, 0.2); c.quadraticCurveTo(w / 4, -1.2, w / 2, 0.8); c.stroke(); }
  else if (m.k === 'smirk') { c.beginPath(); c.moveTo(-w * 0.4, 1); c.quadraticCurveTo(0, 1.6, w * 0.5, -1.2); c.stroke(); }
  else if (m.k === 'o') { const wob = m.wob ? 0.5 * Math.sin(t * 17) : 0; c.beginPath(); c.ellipse(0.6 * wob, 1.2, w / 2 + wob, m.open / 2 - wob * 0.6, 0.15 * wob, 0, 7); c.fillStyle = '#6a2424'; c.fill(); c.stroke(); }
  c.restore();
}
export function drawFace(c, face, tx, t, blink, gaze) {
  const f = FACES[face] || FACES.blank, ex = 5.9, ey = -1;
  const mk = e => { let r = e; if (gaze) r = { ...r, px: (r.px || 0) + gaze[0], py: (r.py || 0) + gaze[1] }; return (blink > 0 && !e.closed) ? { ...r, o: r.o * (1 - blink) } : r; };
  // far eye (smaller when the head is turned) first
  const shrink = 1 - Math.min(0.2, Math.abs(tx) * 0.045);
  eyeDraw(c, tx - ex * shrink, ey, mk(f.eL), t, f.dart, -1);
  eyeDraw(c, tx + ex, ey, mk(f.eR), t, f.dart, 1);
  browDraw(c, tx - ex * shrink, -9.4, f.bL, -1); browDraw(c, tx + ex, -9.4, f.bR, 1);
  mouthDraw(c, tx + (f.m.k === 'grin' ? 0.8 : 0), 8.8, f.m, t);
}

// ---------------- kinematics ----------------
export function ik(sh, T, l1, l2, bend) {
  const dx = T[0] - sh[0], dy = T[1] - sh[1]; let d = Math.hypot(dx, dy); const mx = (l1 + l2) * 0.998; if (d > mx) d = mx; if (d < 1) d = 1;
  const at = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const a1 = at + bend * al, E = [sh[0] + Math.sin(a1) * l1, sh[1] + Math.cos(a1) * l1];
  return { a1: a1 * 180 / Math.PI, a2: Math.atan2(T[0] - E[0], T[1] - E[1]) * 180 / Math.PI };
}
const DEF = { lean: 0, neck: 0, headX: 0, headY: 0, turn: 0.35, sq: 1, tail: 0, hs: 1, aR: 6, eR: 8, aL: -6, eL: 8, hR: 'relaxed', hL: 'relaxed', l1: [0, 0, 0], l2: [0, 0, 0], x: 0, lift: 0, face: 'blank', blink: 0 };

// c: ctx; cam: {X, floor, s, dir}; pose: see DEF; o: {t, ikR:{x,y,bend} (world px), propR:fn(world handPos) before the hand is drawn, rim}
export function drawSteve(c, cam, pose, o = {}) {
  const P = { ...DEF, ...pose }, t = o.t || 0, dir = cam.dir || 1;
  const turn = P.turn, tx = turn * 4.2;
  // ground-lock: put the lowest foot sole on y=0
  const leg = (hipX, lg) => {
    const [h, k, a] = lg, K = [hipX + sinC(h) * TH, cosC(h) * TH], A = [K[0] + sinC(h - k) * SHN, K[1] + cosC(h - k) * SHN];
    const toe = [A[0] + cosC(a) * FOOT, A[1] - sinC(a) * FOOT], heel = [A[0] - cosC(a) * 3.2, A[1] + sinC(a) * 3.2];
    return { K, A, toe, heel, a, low: Math.max(A[1], toe[1], heel[1]) + 4 };
  };
  const hx = 4.2 * (1 - 0.85 * turn);
  const L1 = leg(hx, P.l1), L2 = leg(-hx, P.l2);
  const hipY = -Math.max(L1.low, L2.low) - P.lift, H = [P.x, hipY];
  for (const Lg of [L1, L2]) for (const kk of ['K', 'A', 'toe', 'heel']) Lg[kk] = [Lg[kk][0] + P.x, Lg[kk][1] + hipY];
  const move = (pt, dy) => [pt[0], pt[1] + dy];
  const lean = P.lean, T = TORSO * P.sq;
  const S = [H[0] + sinC(lean) * T, H[1] - cosC(lean) * T];
  const hd = lean + P.neck, C = [S[0] + sinC(hd) * (HEADR + 4.5) + P.headX, S[1] - cosC(hd) * (HEADR + 4.5) + P.headY];
  const sw = 11 * (1 - 0.35 * turn), px = cosC(lean), py = sinC(lean);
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
  const rel = (v) => v ? [v[0], v[1]] : null;
  const aR = arm(shR, P.aR, P.eR, tR, rel(P.ikR)), aL = arm(shL, P.aL, P.eL, null, rel(P.ikL));

  c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s / Math.sqrt(P.sq), cam.s * P.sq);
  const armDraw = (A, shapeName, side, col) => {
    tube(c, [A.sh, A.E, A.W], 6.4, COL.shirt, COL.shirtSh);
    // sleeve end cuff
    const cuff = [A.E[0] + (A.W[0] - A.E[0]) * 0.55, A.E[1] + (A.W[1] - A.E[1]) * 0.55];
    tube(c, [cuff, A.W], 5, COL.skin, COL.skinSh);
    return { x: A.W[0], y: A.W[1] };
  };
  const legDraw = (Lg, back) => {
    tube(c, [back ? [-hx + P.x, hipY] : [hx + P.x, hipY], Lg.K, Lg.A], 7.2, back ? COL.pantsSh : COL.pants, back ? null : COL.pantsSh);
    // shoe: capsule heel -> toe
    const sh = () => { c.beginPath(); c.moveTo(Lg.heel[0], Lg.heel[1] - 1.5); c.lineTo(Lg.toe[0], Lg.toe[1] - 2.2); c.lineTo(Lg.toe[0] + 1.6, Lg.toe[1] + 1.2); c.lineTo(Lg.heel[0] - 0.8, Lg.heel[1] + 3.6); c.closePath(); };
    c.save(); c.lineJoin = 'round'; sh(); c.strokeStyle = COL.ink; c.lineWidth = 2 * OL + 4.2; c.stroke(); sh(); c.strokeStyle = back ? COL.shoeSh : COL.shoe; c.lineWidth = 4.2; c.stroke(); sh(); c.fillStyle = back ? COL.shoeSh : COL.shoe; c.fill(); c.restore();
  };
  // back arm
  const farA = aL;
  armDraw(farA, P.hL, -1);
  const lh = { x: farA.W[0], y: farA.W[1] };
  if (!P.hideL) drawHand(c, P.hL, lh.x, lh.y, farA.a2, -1);
  // legs
  legDraw(L2, true); legDraw(L1, false);
  // pelvis
  blob(c, () => { c.beginPath(); c.roundRect(H[0] - 10.5, H[1] - 4, 21, 11, 4); }, COL.pants);
  // torso (rotated frame)
  c.save(); c.translate(H[0], H[1]); c.rotate(rad(lean));
  const ws = 13.2 * (1 - 0.2 * turn), wh = 10.8;
  const tail = P.tail;
  // shirt tails
  for (const sx of [-1, 1]) blob(c, () => { c.beginPath(); c.moveTo(sx * wh, -3); c.lineTo(sx * (wh + 2.2 + Math.abs(tail) * 0.08), 4 + tail * 0.1 * sx); c.lineTo(sx * (wh - 6), 3); c.closePath(); }, COL.shirtSh, 1);
  blob(c, () => { c.beginPath(); c.moveTo(-wh, 0); c.lineTo(wh, 0); c.lineTo(ws, -T + 2); c.quadraticCurveTo(0, -T - 2.6, -ws, -T + 2); c.closePath(); c.lineJoin = 'round'; }, COL.shirt);
  c.save(); c.globalAlpha = 0.5; c.fillStyle = COL.shirtSh; c.beginPath(); c.moveTo(-wh, 0); c.lineTo(-wh + 4, 0); c.lineTo(-ws + 4.4, -T + 2.4); c.lineTo(-ws, -T + 2); c.closePath(); c.fill(); c.restore();
  // collar + tie
  const tie = tx * 0.55;
  for (const sx of [-1, 1]) { c.fillStyle = '#fbf6e8'; c.strokeStyle = COL.ink; c.lineWidth = 1; c.lineJoin = 'round'; c.beginPath(); c.moveTo(tie, -T + 1); c.lineTo(tie + sx * 5.6, -T + 0.4); c.lineTo(tie + sx * 2.2, -T + 6.2); c.closePath(); c.fill(); c.stroke(); }
  blob(c, () => { c.beginPath(); c.moveTo(tie - 1.9, -T + 3.4); c.lineTo(tie + 1.9, -T + 3.4); c.lineTo(tie + 3.3, -T * 0.34); c.lineTo(tie, -T * 0.28); c.lineTo(tie - 3.3, -T * 0.34); c.closePath(); }, COL.tie, 1);
  blob(c, () => { c.beginPath(); c.moveTo(tie - 2.4, -T + 4); c.lineTo(tie + 2.4, -T + 4); c.lineTo(tie + 1.7, -T + 0.9); c.lineTo(tie - 1.7, -T + 0.9); c.closePath(); }, '#a62620', 0.9);
  c.restore();
  // head
  c.save(); c.translate(C[0], C[1]); c.rotate(rad(hd + (P.roll || 0))); c.scale(P.hs, P.hs);
  // neck
  blob(c, () => { c.beginPath(); c.roundRect(-3.6, 8, 7.2, 10, 2); }, COL.skinSh, 1);
  const headPath = () => { c.beginPath(); c.ellipse(0, 0, 16.4, 15.8, 0, 0, 7); };
  // ear (far side shows when turned)
  const eside = turn > 0.15 ? -1 : 1;
  blob(c, () => { c.beginPath(); c.ellipse(-15.6, 2, 3.2, 4.4, 0, 0, 7); }, COL.skinSh, 1);
  if (turn < 0.15) blob(c, () => { c.beginPath(); c.ellipse(15.6, 2, 3.2, 4.4, 0, 0, 7); }, COL.skinSh, 1);
  blob(c, headPath, COL.skin, OL);
  // hair: cap + fringe + tuft
  c.save(); headPath(); c.clip();
  c.fillStyle = COL.hair; c.beginPath(); c.moveTo(-18, -2); c.quadraticCurveTo(-17, -12, -6 + tx * 0.5, -13.4); c.quadraticCurveTo(4 + tx * 0.5, -10.6, 18, -12.6); c.lineTo(18, -20); c.lineTo(-18, -20); c.closePath(); c.fill();
  c.restore();
  c.strokeStyle = COL.ink; c.lineWidth = OL * 2; headPath(); c.stroke();
  c.fillStyle = COL.hair; c.strokeStyle = COL.ink; c.lineWidth = 1.1; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-6, -14.6); c.quadraticCurveTo(-4, -22.6, 1.2, -19.6 + tail * 0.04); c.quadraticCurveTo(0.6, -16, 5, -15.4); c.closePath(); c.fill(); c.stroke();
  // nose (3/4 cue)
  if (turn > 0.2) { c.strokeStyle = COL.skinSh; c.lineWidth = 1.1; c.lineCap = 'round'; c.beginPath(); c.moveTo(tx + 7.4 * turn + 1, 0.4); c.quadraticCurveTo(tx + 9.6 * turn + 1.6, 4.4, tx + 6.2 * turn + 1, 5.6); c.stroke(); }
  drawFace(c, P.face, tx, t, P.blink, P.gaze);
  c.restore();
  // front arm (+ optional prop in hand)
  armDraw(aR, P.hR, 1);
  const rh = { x: aR.W[0], y: aR.W[1] };
  c.restore();
  // hand: drawn in the same local frame; after the prop callback so a handle passes through the fist
  c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s / Math.sqrt(P.sq), cam.s * P.sq);
  const wp = { x: cam.X + rh.x * cam.s * dir / Math.sqrt(P.sq), y: cam.floor + rh.y * cam.s * P.sq };
  c.restore();
  if (o.propR) o.propR(wp);
  c.save(); c.translate(cam.X, cam.floor); c.scale(dir * cam.s / Math.sqrt(P.sq), cam.s * P.sq);
  drawHand(c, P.hR, rh.x, rh.y, aR.a2, 1);
  c.restore();
  return { head: C, hand: wp, hipY, rh, lh, shR, S };
}

// ---------------- the 11 key poses of SPEC section 2 (numbers = degrees; l1/l2 = [hip, knee, ankle]; ikL = hand target relative to the hip in the torso frame) ----------------
export const POSES = {
  reach_antic: { lean: -8, neck: -2, turn: 0.55, l1: [10, 8, 2], l2: [-12, 12, -6], aL: -38, eL: -14, hL: 'open', aR: 50, eR: 30, hR: 'grip' },
  door_yank: { lean: 17, neck: 6, turn: 0.6, l1: [24, 12, 6], l2: [-16, 22, -34], aL: 30, eL: 110, hL: 'open', aR: 80, eR: 5, hR: 'grip' },
  peer: { lean: 34, neck: 12, headX: 2, turn: 0.1, l1: [26, 22, 0], l2: [8, 18, 0], aL: 62, eL: 24, hL: 'relaxed', aR: 54, eR: 28, hR: 'relaxed' },
  straighten: { lean: -2, neck: -7, headY: 1.8, turn: 0.3, l1: [2, 3, 0], l2: [-2, 3, 0], aL: -7, eL: 9, hL: 'relaxed', aR: 7, eR: 9, hR: 'relaxed' },
  snap_ready: { lean: 6, neck: -4, turn: 0.75, l1: [16, 40, -4], l2: [-8, 30, 0], aR: 135, eR: 32, hR: 'snap_ready', ikL: [-12.8, -4], hL: 'grip' },
  snap_hit: { lean: -3, neck: -11, sq: 1.05, turn: 0.7, l1: [4, 4, 0], l2: [-3, 3, 0], aR: 112, eR: 28, hR: 'snap', ikL: [-12.8, -4], hL: 'grip' },
  thumb_back: { lean: -9, neck: -3, turn: 0.7, l1: [11, 5, -2], l2: [-7, 10, 0], aR: 130, eR: -100, hR: 'thumb_back', ikL: [-8, 3], hideL: true, hL: 'grip' },
  moonwalk_A: { lean: -9, neck: -4, turn: 0.75, aR: 34, eR: 24, hR: 'relaxed', aL: -26, eL: 18, hL: 'relaxed' },
  moonwalk_B: { lean: -11, neck: -5, turn: 0.75, aR: -22, eR: 20, hR: 'relaxed', aL: 32, eL: 24, hL: 'relaxed' },
  walk_back_real: { lean: -3, neck: 14, turn: 0.6, aR: 58, eR: 6, hR: 'open', aL: -60, eL: 6, hL: 'open' },
  bonk: { lean: 15, neck: 24, sq: 0.9, turn: 0.5, l1: [14, 44, 0], l2: [-6, 40, 0], aR: 150, eR: 12, hR: 'open', aL: -150, eL: -12, hL: 'open' },
  dazed: { lean: 4, neck: 10, roll: 10, turn: 0.4, l1: [3, 6, 0], l2: [-3, 6, 0], aL: -8, eL: 9, hL: 'relaxed', ikR: [-12, -52], hR: 'relaxed' },
};
