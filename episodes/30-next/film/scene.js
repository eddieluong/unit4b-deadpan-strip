// UNIT 4B · Tập 21 "The Sneeze on the Call" — FULL FILM. Worlds = approved key stills (stills.js) + animation.
// Timings: voice/film_timeline.json (retime.py). Punch s11 at 23.65 (82 %). Shot list in defineShots().
import { paper, panel, boilFrame } from './flat.js';
import { ease } from './lib/motion.js';
import { W, H, ctx, INK, SK, MUSTARD, spen, ellipsePts, lerp, clamp01, seg, hash, text, strokedText, title, glowBlob, quad, roundPoly, drop, armTube, steve, snug, hand } from './flat.js';
import { glow, tint, burst, laptop, PL_Y } from './props.js';
import { speed, arcs, sweat } from './extras.js';
const NOW_ = () => window.T_NOW ?? 0.1;
function room() {
  ctx.fillStyle = '#e6d9c2'; ctx.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 120) { ctx.fillStyle = 'rgba(190,170,140,0.25)'; ctx.fillRect(x, 0, 60, 1180); }
  ctx.fillStyle = '#b98a5e'; ctx.fillRect(0, 1180, W, 740); spen(NOW_(), 5, 8).line([[0, 1180], [W, 1180]], 9, INK);
}
function nose(cx, cy, r) { const p = spen(NOW_(), 44, 7); quad(ellipsePts(cx, cy, r, r * 0.85, 28), '#e58f7e', p, 8); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(cx - r * 0.3, cy - r * 0.3, r * 0.25, r * 0.15, -0.5, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(80,30,30,0.85)'; for (const dx of [-0.38, 0.38]) { ctx.beginPath(); ctx.ellipse(cx + dx * r, cy + r * 0.38, r * 0.24, r * 0.17, dx * 0.6, 0, 7); ctx.fill(); } }
function mug(x, y, r, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const p = spen(NOW_(), 66, 6); quad(roundPoly([[-r, -r], [r, -r], [r * 0.85, r], [-r * 0.85, r]], 14), '#f4f0ea', p, 7);
  ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(r * 1.05, 0, r * 0.55, -1.5, 1.5); ctx.stroke(); ctx.fillStyle = '#6b4328'; ctx.fillRect(-r + 6, -r, 2 * r - 12, 16); ctx.restore(); }
function presneezeFace(X, Y, s, hcY, tiltDeg, k = 1) {
  // subtle pre-sneeze only (no pink nose): two small ink nostril marks + flare ticks + scrunch lines + tension rays
  if (k <= 0.7) return;
  const a = tiltDeg * Math.PI / 180, px = X, py = Y - 64 * s, rot = (dx, dy) => [px + dx * Math.cos(a) - dy * Math.sin(a), py + dx * Math.sin(a) + dy * Math.cos(a)];
  const [nx, ny] = rot(45, hcY + 78 - py);
  ctx.save(); ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { const [fx, fy] = rot(45 + sx * 17, hcY + 96 - py); ctx.beginPath(); ctx.ellipse(fx, fy, 7, 11, a, 0, 7); ctx.fill();
    const [gx, gy] = rot(45 + sx * 34, hcY + 90 - py); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + sx * 16, gy - 12); ctx.stroke(); }
  ctx.restore();
  const sp = spen(NOW_(), 77, 6);
  for (const [dx, dy, l] of [[-40, -70, 40], [0, -88, 44], [40, -70, 40]]) { const [x0, y0] = rot(45 + dx, hcY + 78 + dy - py), [x1, y1] = rot(45 + dx * 1.5, hcY + 78 + dy - l - py); sp.line([[x0, y0], [x1, y1]], 7, INK); }
  for (let i = 0; i < 4; i++) { const ang = -2.3 + i * 0.35 + a, r0 = 120, r1 = 175; spen(NOW_(), 120 + i, 6).line([[nx + Math.cos(ang) * r0, ny + Math.sin(ang) * r0], [nx + Math.cos(ang) * r1, ny + Math.sin(ang) * r1]], 8, 'rgba(229,38,43,0.8)'); }
}

let TL = null, DUR = 28.7, LN = {};
const eo = ease.out, eio = ease.inOut, eb = ease.outBack;
const kf = (t, ks, ez = eio) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) return lerp(ks[i][1], ks[i + 1][1], ez(seg(t, ks[i][0], ks[i + 1][0]))); return ks[ks.length - 1][1]; };
const lin = k => k;
function cam(zoom, fx, fy, fn, dx = 0, dy = 0) { ctx.save(); ctx.translate(540 + dx, 960 + dy); ctx.scale(zoom, zoom); ctx.translate(-fx, -fy); fn(); ctx.restore(); }
const shake = (t, amp, hz = 31) => [amp * Math.sin(t * hz * 1.3), amp * Math.cos(t * hz)];
const decay = (t, t0, amp, rate = 8) => (t >= t0 ? amp * Math.exp(-(t - t0) * rate) : 0);
const talking = (id, t) => { const l = LN[id]; return !!l && t >= l.start && t <= l.end; };
const chat = (t, hz = 10) => Math.floor(t * hz) % 2 === 0;
const mouthT = (id, t, open = 'small', shut = 'line', hz = 9) => talking(id, t) ? (chat(t, hz) ? open : shut) : shut;
const blinkAt = (t, ...ts) => ts.some(b => t > b && t < b + 0.08);

// ---------- captions (kinetic words, y 1500, CAPS word in yellow) ----------
const CAPS = {
  s1: ['Ah… AH—', ['ah']], s2: ["…It's GONE.", ['gone']], s3: ["I've had this one since BREAKFAST.", ['breakfast']],
  s4: ["The sneeze KNOWS when you're watching.", ['knows']], s5: ['Ah… AHH… come ON.', ['on', 'ahh']], s6: ['Trick. Look at the LIGHT.', ['light']],
  s8: ['Fine. KEEP it.', ['keep']], s9: ['AH-CHOO!', ['ahchoo']], s11: ['…Bless ME.', ['me']], s12: ['Ah…', ['ah']],
};
const HOLD = { s11: 0.5, s9: 0.5 };
function chunks(id) {
  const l = LN[id], [txt, stress] = CAPS[id], toks = txt.split(/\s+/).filter(Boolean), tot = toks.reduce((s, w) => s + w.length + 1, 0), span = l.end - l.start;
  let acc = 0; const W2 = toks.map(w => { const a = l.start + span * acc / tot; acc += w.length + 1; return [w, a]; });
  const out = []; let cur = [];
  for (const w of W2) { const len = cur.map(c => c[0]).join(' ').length; if (cur.length && (len + w[0].length + 1 > 15 || /[.,!?…—]$/.test(cur[cur.length - 1][0]))) { out.push(cur); cur = []; } cur.push(w); }
  if (cur.length) out.push(cur);
  return out.map((c, i) => ({ words: c.map(([w]) => ({ w, stress: stress.includes(w.replace(/[^A-Za-z']/g, '').toLowerCase()) })), t0: c[0][1], t1: i + 1 < out.length ? out[i + 1][0][1] : l.end + (HOLD[id] ?? 0.25) }));
}
let CHUNKS = {};
function captions(t) {
  for (const id of Object.keys(CAPS)) {
    const l = LN[id]; if (!l || t < l.start - 0.05 || t > l.end + (HOLD[id] ?? 0.25)) continue;
    const ch = CHUNKS[id].find(c => t >= c.t0 - 0.05 && t < c.t1); if (!ch) continue;
    const age = t - ch.t0, k = age < 0.12 ? 1.14 - 0.14 * clamp01(age / 0.12) : 1;
    ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    let size = 104; ctx.font = `600 ${size}px Fredoka`; const gap = 24, wd = ch.words.map(o => ctx.measureText(o.w).width), tw = wd.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
    if (tw > 960) { size = Math.floor(size * 960 / tw); ctx.font = `600 ${size}px Fredoka`; }
    const wd2 = ch.words.map(o => ctx.measureText(o.w).width), tw2 = wd2.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
    ctx.translate(540, PL_Y + 40); ctx.scale(k, k); let x = -tw2 / 2;
    ch.words.forEach((o, i) => { ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.strokeText(o.w, x, 0); ctx.fillStyle = o.stress ? '#ffd84a' : '#fff'; ctx.fillText(o.w, x, 0); x += wd2[i] + gap; });
    ctx.restore();
    return { id, text: ch.words.map(o => o.w).join(' '), x0: 40, y0: PL_Y - 60, x1: 1040, y1: PL_Y + 130 };
  }
  return null;
}

// ---------- props ----------
// 6-face call grid. o: look (-1..1 pupils), lean 0..1 (faces creep toward the lens), shield 0..1 (hand over eyes), off (screen dead)
function faces6(x0, y0, w, h, o = {}) {
  const cw = w / 3, ch = h / 2, cols = ['#d7e3f4', '#f3e3d3', '#dbead9', '#efe0e8', '#e6e6d2', '#d9dff0'], lean = o.lean || 0, sh = o.shield || 0;
  for (let i = 0; i < 6; i++) {
    const cx = x0 + (i % 3) * cw, cy = y0 + Math.floor(i / 3) * ch; ctx.fillStyle = cols[i]; ctx.fillRect(cx + 3, cy + 3, cw - 6, ch - 6);
    const fx = cx + cw / 2, r = Math.min(cw, ch) * (0.3 + 0.13 * lean), fy = cy + ch * (0.55 + 0.1 * lean) + 3 * Math.sin(NOW_() * 3 + i);
    ctx.save(); ctx.beginPath(); ctx.rect(cx + 3, cy + 3, cw - 6, ch - 6); ctx.clip();
    ctx.fillStyle = '#e8bf98'; ctx.beginPath(); ctx.arc(fx, fy, r, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(fx, fy - r * 0.55, r * 1.0, Math.PI, 0); ctx.fill();
    for (const dx of [-0.38, 0.38]) {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(fx + dx * r, fy - r * 0.1, r * 0.22, r * 0.22 * (1 - 0.7 * sh), 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(fx + dx * r + (o.look || 0) * r * 0.12, fy - r * 0.1, r * 0.1 * (1 - 0.5 * sh), 0, 7); ctx.fill();
    }
    spen(NOW_(), 90 + i, 4).line([[fx - r * 0.3, fy + r * (0.5 + 0.1 * lean)], [fx + r * 0.3, fy + r * (0.5 + 0.1 * lean)]], 4, INK);
    if (sh > 0) { ctx.fillStyle = '#e8bf98'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(fx, fy - r * 0.15 - (1 - sh) * r, r * 0.95, r * 0.3, 0, 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
}
// laptop screen contents. mode 'grid' | 'lost' | 'dead'
function screen(mode, o = {}) {
  return (x, y, w, h) => {
    if (mode === 'grid') { faces6(x, y, w, h, o); if (o.flick) { ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x, y, w, h); } }
    else { ctx.fillStyle = '#0b0d12'; ctx.fillRect(x, y, w, h);
      if (mode === 'lost') { ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(x + 30, y); ctx.lineTo(x + 140, y); ctx.lineTo(x + 70, y + h); ctx.lineTo(x - 40, y + h); ctx.fill();
        const k = o.card ?? 1, fs = Math.min(76, h * 0.3); ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.fillStyle = '#1c2030'; ctx.strokeStyle = '#e5262b'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.roundRect(-w * 0.43, -h * 0.3, w * 0.86, h * 0.6, 20); ctx.fill(); ctx.stroke(); text('Connection lost', 0, 0, fs, '#ffffff'); ctx.restore(); } }
  };
}
// gooseneck lamp: base (bx,by) -> joint straight up -> head (hx,hy). glare adds the harsh cone onto the face side
function lamp(bx, by, hx, hy, o = {}) {
  const p = spen(NOW_(), 31, 8), jx = bx - 10, jy = by - 330;
  quad(ellipsePts(bx, by, 70, 18, 20), '#3a3f4e', p, 7);
  p.line([[bx, by - 10], [jx, jy]], 12, '#3a3f4e'); p.line([[jx, jy], [hx, hy]], 12, '#3a3f4e');
  ctx.fillStyle = '#7a8095'; ctx.beginPath(); ctx.arc(jx, jy, 16, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.atan2(hy - jy, hx - jx) + 1.57 + (o.aim || 0)); quad([[-26, 0], [26, 0], [60, 80], [-60, 80]], '#ffd84a', p, 7);
  if (o.spring) { ctx.strokeStyle = INK; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-18, -18 - i * 10); ctx.lineTo(18, -26 - i * 10); ctx.stroke(); } }
  ctx.restore();
}
// the desk world. o: X,hcY,s, pose, tilt, k (pre-sneeze 0..1), armL/armR {e:[x,y], h:[x,y]}, lap:[x,y,w,h], scr, lampPos:[hx,hy], lampAim, lampSpring, mug:{x,y,rot}, rock, glowK, whiten, drips, tap
function desk(t, o = {}) {
  const s = o.s ?? 22, hcY = o.hcY ?? 760, X = o.X ?? 340, Y = hcY + 80 * s, tilt = o.tilt ?? 0, lap = o.lap ?? [480, 1000, 430, 280], k = o.k ?? 0;
  const base = o.sideLamp ? [1000, 1220] : [1010, 1220], lp = o.lampPos ?? [960, 900];
  ctx.fillStyle = '#000'; ctx.save(); ctx.globalAlpha = 0; ctx.fillRect(0, 0, 1, 1); ctx.restore();
  room();
  if (!o.lampFront) lamp(base[0], base[1], lp[0], lp[1], { aim: o.lampAim, spring: o.lampSpring });
  if (o.catBg) o.catBg();
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1470); ctx.clip();
  ctx.save(); if (o.rock) { ctx.translate(X, 1470); ctx.rotate(o.rock); ctx.translate(-X, -1470); }
  if (o.chairBack) quad(roundPoly([[X - 150, hcY + 150], [X + 150, hcY + 150], [X + 170, 1500], [X - 170, 1500]], 40), '#3a3f4e', spen(NOW_(), 12, 7), 7);
  steve(X, Y, s, { eyes: 'dot', brow: 'flat', mouth: 'line', look: 0, legPts: [], fx: [], ...o.pose, tilt }, 0, 0, false);
  const sh = [X - 8 * s, Y - 60 * s], sh2 = [X + 8 * s, Y - 60 * s];
  const aL = o.armL ?? { e: [X - 250, 1300], h: [X - 215, 1440] }, aR = o.armR ?? { e: [X + 250, 1300], h: [X + 215, 1440] };
  const arm = (a, from, seed, hp) => { armTube([from, a.e, a.h], o.armW ?? 56, MUSTARD, seed); hand(a.h[0], a.h[1] - 6, o.handR ?? 44, 0, SK, hp); };
  if (!o.noArms) { arm(aL, sh, 33, 71); arm(aR, sh2, 34, 72); }
  ctx.restore();
  ctx.save(); if (o.rock) { ctx.translate(X, 1470); ctx.rotate(o.rock); ctx.translate(-X, -1470); }
  if (!o.noNose) presneezeFace(X, Y, s, hcY, tilt, k);   // nose always; flare + scrunch + rays when k>0.5
  ctx.restore();
  if (o.whiten) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(X, hcY + 30, 10, X, hcY + 30, 17 * s); g.addColorStop(0, `rgba(255,250,220,${o.whiten})`); g.addColorStop(0.7, `rgba(255,250,220,${o.whiten * 0.5})`); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.fillRect(X - 20 * s, hcY - 20 * s, 40 * s, 50 * s); ctx.restore(); }
  if (o.drips) for (const [dx, dy, r] of [[-60, 10, 14], [30, 24, 18], [90, 4, 11], [-10, 70, 14], [60, 100, 13]]) drop(X + dx * s / 17, hcY + 15 * s + dy * s / 17, r, '#6b4328');
  ctx.restore();
  if (o.lampFront) lamp(base[0], base[1], lp[0], lp[1], { aim: o.lampAim, spring: o.lampSpring });
  if (o.glowK) glow(lap[0] + lap[2] / 2, lap[1], 560, '120,170,255', o.glowK);
  if (lap) laptop(lap[0], lap[1], lap[2], lap[3], '#10141c', o.scr ?? screen('grid'), { baseH: o.baseH ?? 60 });
  if (o.extra) o.extra();
  if (o.mug) mug(o.mug.x, o.mug.y, o.mug.r ?? 56, o.mug.rot ?? 0);
}

// ---------- the film ----------
const T_CHOO = 21.0, T_LOST = 22.0, T_PUNCH_ = 23.65;
let SHOTS = [];
const FRAME1_LAP = [480, 1000, 430, 280];
const preK = t => t < 1.0 ? 1 : t < 1.25 ? 1 - 0.85 * eo(seg(t, 1.0, 1.25)) : t < 1.8 ? 0.15 : 0.15 + 0.85 * eio(seg(t, 1.8, 2.3));
const kPose = (k, mouth) => ({ eyes: k > 0.5 ? 'squint' : 'dot', lid: k > 0.5 ? 0 : 0.35, brow: k > 0.5 ? 'raised' : 'flat', mouth: mouth ?? (k > 0.5 ? 'small' : 'line') });
function defineShots() {
  SHOTS = [];
  const S = (t0, fn) => SHOTS.push([t0, fn]);
  const toastAndMug = () => { mug(140, 1385, 46, 0.05); const p = spen(NOW_(), 8, 6); quad(roundPoly([[890, 1360], [1010, 1360], [1010, 1440], [890, 1440]], 14), '#e3b66b', p, 6); ctx.fillStyle = '#b98a5e'; ctx.beginPath(); ctx.arc(1010, 1370, 22, 0, 7); ctx.fill(); };
  // A · s1 (frame 1 = conflict: nose aimed at the 6-face grid) — pre-sneeze, two fizzles
  S(0, t => {
    const k = preK(t), tr = Math.sin(t * 40) * 3 * k, z = lerp(1.0, 1.07, seg(t, 0, 2.66));
    cam(z, 540, 930, () => desk(t, { k, tilt: 18 * k + 3 * (1 - k) + (t > 2.3 ? 4 * seg(t, 2.3, 2.66) : 0), pose: kPose(k, k > 0.5 ? (chat(t, 12) && t > 2.0 ? 'O' : 'small') : 'line'),
      armL: { e: [105, 1330 + tr], h: [215, 1175 + tr] }, scr: screen('grid', { look: 1 }) }));
  });
  // B · s2 "It's gone": close-up face; the sneeze drains out, sniff, blink
  S(2.66, t => {
    const k = 0.15 * (1 - seg(t, 2.66, 3.3)), sniff = (t > 3.5 && t < 3.62) ? 1 : 0, z = kf(t, [[2.66, 1.18], [4.95, 1.3]], lin);
    cam(z, 340, 830, () => desk(t, { k, tilt: 3 - 4 * seg(t, 3.0, 3.8), armL: { e: [105, 1330], h: [215, 1250] },
      pose: { eyes: 'dot', lid: blinkAt(t, 4.1) ? 0.95 : 0.4, brow: 'worried', mouth: talking('s2', t) ? (chat(t, 8) ? 'small' : 'flat_down') : 'flat_down', look: 0.2 + 0.3 * sniff, headDy: sniff * -0.6, fx: [] } }));
  });
  // C1 · s3: mid shot, eyes to camera, cold coffee + bitten toast
  S(4.95, t => {
    cam(kf(t, [[4.95, 1.0], [6.4, 1.05]], lin), 540, 960, () => desk(t, { k: 0, tilt: 2, extra: toastAndMug, scr: screen('grid', { look: 1 }),
      pose: { eyes: 'dot', lid: blinkAt(t, 5.9) ? 0.95 : 0.4, brow: 'worried', mouth: mouthT('s3', t, 'small', 'flat_down', 8), look: 0 } }));
  });
  // C2 · finger taps the nose like a broken remote
  S(6.4, t => {
    const tap = 14 * Math.abs(Math.sin(t * 13)) * (t > 6.5 ? 1 : 0.3), X = 340, hcY = 760;
    cam(kf(t, [[6.4, 1.1], [7.65, 1.2]], lin), 340, 900, () => desk(t, { k: 0.3, tilt: 6, extra: toastAndMug, noArms: false, armR: { e: [X + 330, 1180], h: [X + 70, hcY + 118 + tap] }, armL: { e: [105, 1330], h: [215, 1250] },
      pose: { eyes: 'dot', lid: 0.35, brow: 'flat', mouth: 'line', look: 0.3 } }));
  });
  // D1 · Snuggles on the shelf: narrowed eyes, the grid light on her
  S(7.65, t => {
    const z = kf(t, [[7.65, 1.0], [9.2, 1.18]], lin);
    cam(z, 560, 820, () => {
      room(); const p = spen(NOW_(), 60, 6); quad([[60, 1100], [1020, 1100], [1020, 1140], [60, 1140]], '#5a4430', p, 6);
      snug(580, 1100, 14, { eyes: 'dot', lid: 0.55, mouth: 'line', tail: 0.6 * Math.sin(t * 3), tilt: -4, fx: [] });
      glow(80, 1300, 800, '120,170,255', 0.5 + 0.1 * Math.sin(t * 9)); tint(580, 800, 700, '170,190,255', 0.15);
    });
  });
  // D2 · Steve lit by the grid, eyes dart; colleagues' eyes track him
  S(9.2, t => {
    const z = kf(t, [[9.2, 1.0], [10.7, 1.15]], lin), lk = Math.sin(t * 11);
    cam(z, 440, 920, () => desk(t, { k: 0.35 + 0.15 * Math.sin(t * 6), tilt: 8, glowK: 0.45, scr: screen('grid', { look: -1, lean: seg(t, 9.2, 10.7) * 0.4 }),
      pose: { eyes: 'dot', lid: 0.1, brow: 'worried', mouth: 'wobble', look: lk * 0.8, fx: ['sweat'] } }));
  });
  // E1 · s5 wide: the chair tips back on two legs, nose building
  const wide = (t, o) => desk(t, { s: 15, X: 540, hcY: 860, lap: [330, 1150, 420, 230], baseH: 50, chairBack: true, ...o });
  S(10.7, t => {
    const k = kf(t, [[10.7, 0.4], [11.4, 1.0], [12.0, 0.5], [12.7, 1.0]], eio), rock = -0.13 * eio(seg(t, 10.9, 12.6)) + 0.012 * Math.sin(t * 22) * seg(t, 11.5, 12.6);
    cam(kf(t, [[10.7, 1.0], [12.7, 1.1]], lin), 540, 960, () => wide(t, { k, rock, tilt: 8 + 14 * k, scr: screen('grid', { look: 0, lean: 0.3 + 0.4 * seg(t, 11, 12.7) }), glowK: 0.3,
      pose: { ...kPose(k, k > 0.7 ? (chat(t, 10) ? 'O' : 'small') : 'frown'), look: 0 } }));
  });
  // E2 · laptop grid close; colleagues lean in; chair drops with a clack and a shake
  S(12.7, t => {
    const drop_ = t > 13.7, [sx, sy] = shake(t, decay(t, 13.7, 16, 7)), rock = drop_ ? -0.13 * Math.exp(-(t - 13.7) * 12) : -0.13 - 0.01 * Math.sin(t * 20);
    cam(1.35, 540, 1030, () => wide(t, { k: drop_ ? 0.2 : 1, rock, tilt: drop_ ? 4 : 24, scr: screen('grid', { look: 0, lean: 0.4 + 0.6 * eo(seg(t, 12.7, 13.6)) }), glowK: 0.35,
      pose: drop_ ? { eyes: 'wide', brow: 'worried', mouth: 'O', look: 0, fx: ['sweat'] } : { eyes: 'squint', brow: 'raised', mouth: chat(t, 10) ? 'O' : 'small', look: 0 } }), sx, sy);
  });
  // F · s6: he swings the lamp to his face; face whitens
  const LAMP0 = [960, 900];
  const lampX = (t, a, b, c) => kf(t, [[a, LAMP0[0]], [b, c]], eio);
  S(14.0, t => {
    const u = eio(seg(t, 14.15, 15.0)), lp = [lerp(LAMP0[0], 720, u), lerp(LAMP0[1], 790, u)];
    cam(kf(t, [[14.0, 1.0], [15.6, 1.1]], lin), 480, 900, () => desk(t, { s: 17, X: 450, hcY: 800, lap: [90, 1250, 400, 190], baseH: 40, lampFront: true, lampPos: lp, lampAim: -0.35 * u, lampSpring: t > 14.1 && t < 15.1, k: 0.5, tilt: 4, whiten: 0.45 * u,
      armR: { e: [880, 1150], h: [lp[0] + 20, lp[1] + 60] }, scr: screen('grid', { look: 1 }),
      pose: { eyes: u > 0.5 ? 'squint' : 'dot', lid: 0.25, brow: u > 0.5 ? 'worried' : 'angry', mouth: talking('s6', t) ? (chat(t, 10) ? 'strain' : 'small') : 'strain', look: 0.4 } }));
  });
  // G1 · lamp jumps closer in two steps, face whites out
  S(15.6, t => {
    const lp = t < 16.3 ? [660, 790] : [600, 800], hit = t >= 16.3 ? 1 : 0, [sx, sy] = shake(t, decay(t, 15.6, 8, 8) + decay(t, 16.3, 8, 8), 36);
    cam(kf(t, [[15.6, 1.15], [17.0, 1.28]], lin), 450, 830, () => desk(t, { s: 17, X: 450, hcY: 800, lap: [90, 1250, 400, 190], baseH: 40, lampFront: true, lampPos: lp, lampAim: -0.45, lampSpring: false, k: 0.6, tilt: 10, whiten: 0.4 + 0.1 * hit,
      armR: { e: [880, 1150], h: [lp[0] + 40, lp[1] + 60] },
      pose: { eyes: 'squint', lid: 0.1, brow: 'worried', mouth: talking('s6', t) ? (chat(t, 10) ? 'small' : 'strain') : 'strain', look: 0.5, fx: ['sweat'] } }), sx, sy);
  });
  // G2 · the colleagues shield their eyes (lamp glare through the camera)
  S(17.0, t => {
    const sh = eo(seg(t, 17.1, 17.6));
    cam(1.25, 460, 1010, () => desk(t, { s: 17, X: 450, hcY: 800, lap: [190, 1000, 560, 300], baseH: 40, lampFront: true, lampPos: [600, 800], lampAim: -0.45, k: 0.6, tilt: 10, whiten: 0.2, lampSpring: t > 17.2 && t < 17.7,
      scr: screen('grid', { look: 0, shield: sh, lean: 0.5, flick: Math.floor(t * 12) % 3 === 0 }),
      pose: { eyes: 'squint', brow: 'worried', mouth: 'strain', look: 0.5 } }));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(560, 700, 10, 560, 700, 900); g.addColorStop(0, `rgba(255,250,200,${0.12 * sh})`); g.addColorStop(1, 'rgba(255,250,200,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  });
  // H · s8 "Fine. Keep it.": shoves the lamp away, sips coffee, the lamp swings back (creak)
  S(18.34, t => {
    const out = eb(seg(t, 18.34, 18.75)), back = eio(seg(t, 19.55, 19.95)), wob = t > 19.95 ? decay(t, 19.95, 0.25, 5) * Math.sin((t - 19.95) * 22) : 0;
    const lp = [lerp(lerp(600, 990, out), 560, back), lerp(lerp(800, 880, out), 790, back)], sip = eio(seg(t, 18.8, 19.1)) * (1 - eio(seg(t, 19.5, 19.7)));
    const hand_ = [lerp(900, 480, sip), lerp(1200, 975, sip)], whiten = 0.7 * (1 - eio(seg(t, 18.34, 18.7))) + 0.5 * back;
    cam(kf(t, [[18.34, 1.15], [20.1, 1.0]], lin), 480, 900, () => desk(t, { s: 17, X: 450, hcY: 800, lap: [90, 1250, 400, 190], baseH: 40, lampFront: true, lampPos: lp, lampAim: -0.45 * (1 - out) * (1 - back) + wob + 0.2 * out, lampSpring: (t > 18.4 && t < 18.8) || (t > 19.5 && t < 20.1),
      k: 0.15 + 0.85 * back, tilt: 6 + 14 * back, whiten, armR: { e: [lerp(880, 700, sip), 1150], h: hand_ }, mug: { x: hand_[0] + 40, y: hand_[1] - 10, r: 46, rot: -0.2 * sip },
      pose: { eyes: sip > 0.6 ? 'closed' : back > 0.4 ? 'squint' : 'dot', lid: 0.35, brow: back > 0.4 ? 'raised' : 'flat', mouth: talking('s8', t) ? (chat(t, 9) ? 'small' : 'flat_down') : (back > 0.4 ? 'small' : 'flat_down'), look: 0.2 } }));
  });
  // I · s9 AH-CHOO: head back, then forward with the burst; mug flies out of frame (splash off screen); laptop flickers
  S(20.1, t => {
    const back = eio(seg(t, 20.1, 20.95)), fwd = t >= T_CHOO, age = t - T_CHOO, tl = fwd ? -14 * eo(seg(t, T_CHOO, T_CHOO + 0.12)) + 14 * eio(seg(t, T_CHOO + 0.3, T_CHOO + 0.8)) : 6 + 22 * back;
    const [sx, sy] = shake(t, decay(t, T_CHOO, 28, 6));
    const mf = clamp01((t - T_CHOO) / 0.4), mp = fwd ? { x: lerp(480, -150, mf), y: lerp(975, 1100, mf) - 260 * Math.sin(mf * Math.PI), rot: -6 * mf, r: 46 } : { x: 520, y: 965, r: 46, rot: -0.2 };
    cam(kf(t, [[20.1, 1.0], [T_CHOO, 1.12], [T_CHOO + 0.4, 1.0]], eio), 450, 880, () => {
      desk(t, { s: 17, X: 450, hcY: 800, lap: [90, 1250, 400, 190], baseH: 40, lampFront: true, lampPos: [560, 790], lampAim: -0.45 + (fwd ? 0.35 * Math.sin(age * 20) * Math.exp(-age * 5) : 0), k: fwd ? 0 : 0.5 + 0.5 * back, tilt: tl, noNose: t > 20.3, whiten: fwd ? 0.1 : 0.55,
        armR: fwd ? { e: [880, 1180], h: [900, 1000] } : { e: [700, 1150], h: [480, 975] }, armL: fwd ? { e: [200, 1170], h: [120, 1060] } : undefined, mug: mp,
        scr: screen('grid', { look: 0, shield: fwd ? 0 : 0.6, flick: fwd && age > 0.5 && Math.floor(t * 14) % 2 === 0 }),
        pose: fwd ? { eyes: 'closed', brow: 'worried', mouth: 'scream', look: 0, fx: [] } : { eyes: 'squint', brow: 'raised', mouth: chat(t, 10) ? 'O' : 'small', look: 0 } });
      if (fwd && age < 0.35) burst(450, 860, 260 * eo(age / 0.35 + 0.2), 340 * eo(age / 0.35 + 0.2), 12, 'rgba(255,216,74,0.85)');
      if (fwd && mf < 1) for (const [dx, dy] of [[-30, 70], [-60, 30], [30, 80], [-10, 110]]) drop(mp.x + dx, mp.y + dy, 12, '#6b4328');
    }, sx, sy);
  });
  // J · coffee-faced close-up: screen dies, CONNECTION LOST card (>= 1.5 s), drip, silence, punch at 23.65
  S(21.8, t => {
    const card = eb(seg(t, 21.95, 22.2)), z = kf(t, [[21.8, 1.0], [23.5, 1.07]], lin), [sx, sy] = shake(t, decay(t, 21.8, 10, 7));
    cam(z, 540, 960, () => {
      room(); lamp(1010, 1220, 760, 640, { aim: 0.3 * Math.sin(t * 6) * Math.exp(-(t - 21.8) * 2) });
      laptop(90, 620, 900, 640, '#10141c', (x, y, w, h) => {
        faces6(x, y, w, h, { look: 0 });
        if (t < 21.95) { if (Math.floor(t * 20) % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(x, y, w, h); } return; }
        ctx.fillStyle = 'rgba(70,76,92,0.72)'; ctx.fillRect(x, y, w, h);
        ctx.save(); ctx.translate(x + w / 2, y + h * 0.5); ctx.scale(card, card); ctx.fillStyle = '#1c2030'; ctx.strokeStyle = '#e5262b'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.roundRect(-w * 0.44, -110, w * 0.88, 220, 30); ctx.fill(); ctx.stroke(); text('Connection lost', 0, 0, 92, '#ffffff'); ctx.restore();
        const ang = t * 6; ctx.strokeStyle = '#cfd6e6'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x + w / 2, y + h * 0.84, 34, ang, ang + 4.2); ctx.stroke();
        for (const [dx, sp, r] of [[0.18, 1, 16], [0.47, 0.7, 20], [0.8, 1.2, 14]]) drop(x + w * dx, y + 20 + ((t - 21.8) * 140 * sp) % (h - 40), r, '#6b4328');
      }, { baseH: 80 });
    }, sx, sy);
  });
  S(23.5, t => {
    const z = kf(t, [[23.5, 1.0], [25.2, 1.14]], lin), card = 1, dead = 'lost', lk = t < 24.0 ? 0 : 0.2;
    const blink = blinkAt(t, 24.4);
    const dy = 0;
    cam(z, 540, 1010, () => {
      desk(t, { s: 17, X: 540, hcY: 780, lap: [190, 1190, 700, 200], baseH: 0, noNose: false, drips: true, scr: screen(dead, { card, flick: t < T_LOST && Math.floor(t * 14) % 2 === 0 }), glowK: t > T_LOST ? 0.2 : 0.35,
        armL: { e: [300, 1300], h: [330, 1440] }, armR: { e: [780, 1300], h: [750, 1440] },
        pose: { eyes: 'dot', lid: blink ? 0.95 : 0.45, brow: 'flat', mouth: talking('s11', t) ? (chat(t, 8) ? 'small' : 'line') : 'line', look: lk, fx: [] } });
      
    });
  });
  // L1 · the button: head tilts back, "ah…" — it is back
  S(25.2, t => {
    const k = eio(seg(t, 25.5, 26.4));
    cam(kf(t, [[25.2, 1.14], [27.0, 1.0]], lin), 540, 1010, () => desk(t, { s: 17, X: 540, hcY: 780, lap: [190, 1190, 700, 200], baseH: 0, drips: true, scr: screen('lost', { card: 1 }), glowK: 0.2,
      armL: { e: [300, 1300], h: [330, 1440] }, armR: { e: [780, 1300], h: [750, 1440] }, k, tilt: 20 * k,
      pose: { eyes: k > 0.3 ? 'squint' : 'dot', lid: k > 0.3 ? 0 : 0.45, brow: k > 0.3 ? 'raised' : 'flat', mouth: k > 0.5 ? 'small' : 'line', look: 0, fx: [] } }));
  });
  // L2 · his hand reaches for the lamp (it starts again)
  S(27.0, t => {
    const u = eio(seg(t, 27.1, 27.9)), lp = LAMP0;
    cam(kf(t, [[27.0, 1.0], [28.4, 1.06]], lin), 540, 930, () => desk(t, { k: 1, tilt: 20, lampSpring: t > 27.9, lampPos: [lerp(960, 900, eo(seg(t, 27.9, 28.3))), lp[1]], armL: { e: [105, 1330], h: [215, 1175] }, armR: { e: [lerp(800, 900, u), lerp(1300, 1120, u)], h: [lerp(750, 945, u), lerp(1440, 930, u)] },
      pose: { eyes: 'squint', brow: 'raised', mouth: 'small', look: 0, fx: [] }, scr: screen('grid', { look: 1 }) }));
  });
  // Q · the last 0.3 s is frame 1 again: the loop
  S(DUR - 0.3, t => { SHOTS[0][1](0.0); });
}

function render(t) {
  window.T_NOW = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  let k = 0; while (k + 1 < SHOTS.length && SHOTS[k + 1][0] <= t) k++;
  SHOTS[k][1](t);
  ctx.restore();
  title(['POV: you have to sneeze', 'on a work call']);
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(t));
  const cap = captions(t); window.__texts = cap ? [cap] : [];
}
window.SHOTSTARTS = null; window.render = render; window.TEXTS = t => { render(t); return window.__texts; };
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  TL = await (await fetch('voice/film_timeline.json')).json();
  LN = Object.fromEntries(TL.lines.map(l => [l.id, l]));
  LN.s12 = { id: 's12', start: 25.55, end: 26.6 };
  window.DUR = DUR = TL.total;
  for (const id of Object.keys(CAPS)) CHUNKS[id] = chunks(id);
  defineShots(); window.SHOTSTARTS = SHOTS.map(s => s[0]); render(0); window.READY = true;
})();
