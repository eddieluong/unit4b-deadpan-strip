// UNIT 4B · 28 "New Password" (Tập 19) — FULL FILM, 25.3 s. Worlds = the approved key stills (stills.js / props.js) + animation.
// Timings: voice/film_timeline.json (retime.py). Punch s11 at 20.78 (82 %). Shot list in SHOTS at the bottom.
import { paper, panel, boilFrame } from './flat.js';
import { ease } from './lib/motion.js';
import { W, H, ctx, INK, SK, MUSTARD, spen, ellipsePts, lerp, clamp01, seg, hash, text, strokedText, title, glowBlob, quad, drop, armTube, steve, snug, hand } from './flat.js';
import { glow, tint, wall, padlock, mark, burst, laptop, imprint, chair, PL_Y } from './props.js';

let TL = null, DUR = 25.3, LN = {};
const eo = ease.out, eio = ease.inOut, eb = ease.outBack;
const kf = (t, ks, ez = eio) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) return lerp(ks[i][1], ks[i + 1][1], ez(seg(t, ks[i][0], ks[i + 1][0]))); return ks[ks.length - 1][1]; };
const lin = k => k;
function cam(zoom, fx, fy, fn, dx = 0, dy = 0) { ctx.save(); ctx.translate(540 + dx, 960 + dy); ctx.scale(zoom, zoom); ctx.translate(-fx, -fy); fn(); ctx.restore(); }
const hyH = z => 395 + 575 / z, hyC = z => 455 + 575 / z, hyW = z => 390 + 575 / z;   // cam focus y that keeps the hair top at y~385 (below the title box)
const shake = (t, amp, hz = 31) => [amp * Math.sin(t * hz * 1.3), amp * Math.cos(t * hz)];
const decay = (t, t0, amp, rate = 8) => (t >= t0 ? amp * Math.exp(-(t - t0) * rate) : 0);
const talking = (id, t) => { const l = LN[id]; return !!l && t >= l.start && t <= l.end; };
const chat = (t, hz = 10) => Math.floor(t * hz) % 2 === 0;
const mouthT = (id, t, hz = 10, open = 'small') => talking(id, t) ? (chat(t, hz) ? open : 'line') : 'line';

// ---------- key times ----------
const T_ENTER = 1.5, T_NOTE = 4.4, T_ROUTER = 6.3, T_S4 = 8.0, T_X2 = 9.55, T_S5 = 10.99, T_X3 = 11.72, T_SHOVE = 12.15, T_S6 = 13.12, T_CAT = 14.3,
  T_CRAWL = 15.3, T_FACE7 = 16.0, T_SLAMSHOT = 16.7, T_SLAM = 17.3, T_PEAK = 17.66, T_CONF = 19.6, T_PUNCH = 20.78, T_BTN = 22.5, T_THUNK = 24.2;

// ---------- captions: kinetic words, stroked, y ~1500, CAPS stress word in yellow ----------
const CAPS = {
  s1: ['Same as ALWAYS.', ['always']], s2: ["It's my ONLY password.", ['only']], s3: ['Twelve years. One password. LOYAL.', ['loyal']],
  s4: ['Fine. Password TWO.', ['two']], s5: ['With a SYMBOL, then.', ['symbol']], s6: ['Similar to WHAT?', ['what']], s7: ['…FAIR.', ['fair']],
  s9: ['YES! ACCEPTED!', ['accepted']], s11: ['…What did I TYPE.', ['type']],
};
const HOLD = { s11: 0.5 };
function chunks(id) {
  const l = LN[id], [txt, stress] = CAPS[id], toks = txt.split(/\s+/).filter(Boolean), tot = toks.reduce((s, w) => s + w.length + 1, 0), span = l.end - l.start;
  let acc = 0; const W2 = toks.map(w => { const a = l.start + span * acc / tot; acc += w.length + 1; return [w, a]; });
  const out = []; let cur = [];
  for (const w of W2) { const len = cur.map(c => c[0]).join(' ').length; if (cur.length && (len + w[0].length + 1 > 15 || /[.,!?]$/.test(cur[cur.length - 1][0]))) { out.push(cur); cur = []; } cur.push(w); }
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
    let size = 104; ctx.font = `600 ${size}px Fredoka`; const gap = 24, wd = ch.words.map(o => ctx.measureText(o.w.replace(/[.,]$/, '')).width), tw = wd.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
    if (tw > 960) { size = Math.floor(size * 960 / tw); ctx.font = `600 ${size}px Fredoka`; }
    const wd2 = ch.words.map(o => ctx.measureText(o.w).width), tw2 = wd2.reduce((a, b) => a + b, 0) + gap * (ch.words.length - 1);
    ctx.translate(540, PL_Y + 40); ctx.scale(k, k); let x = -tw2 / 2;
    ch.words.forEach((o, i) => { ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.strokeText(o.w, x, 0); ctx.fillStyle = o.stress ? '#ffd84a' : '#fff'; ctx.fillText(o.w, x, 0); x += wd2[i] + gap; });
    ctx.restore();
    return { id, text: ch.words.map(o => o.w).join(' '), x0: 40, y0: PL_Y - 60, x1: 1040, y1: PL_Y + 130 };
  }
  return null;
}

// ---------- shared drawing ----------
function slam(age, big = 2.4) { if (age < 0) return 0; if (age < 0.12) return lerp(big, 1, eo(age / 0.12)); return 1 + 0.05 * Math.exp(-(age - 0.12) * 9) * Math.cos((age - 0.12) * 38); }
function ruleBox(cx, cy, bw, bh, lines, fs, rot = 0, col = '#b01a20') {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#e5262b'; ctx.lineWidth = Math.max(8, bh * 0.04);
  ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, Math.min(34, bh * 0.12)); ctx.fill(); ctx.stroke();
  lines.forEach((l, i) => text(l, 0, (i - (lines.length - 1) / 2) * fs * 1.28, fs, col)); ctx.restore();
}
// hook-layout screen (800 x 525): padlock + typing field; after the slam: red, big X, rule box
function hookScreen(st) {
  return (x0, y0, w, h) => {
    glowBlob(x0 + 260, y0 + 270, 520, st.red ? 'rgba(255,60,60,0.45)' : 'rgba(70,140,255,0.5)');
    const wob = st.red ? 0 : 6 * Math.sin(st.t * 9);
    padlock(x0 + 250, y0 + 262 + wob * 0.5, 515, false, '#f0c14b');
    if (st.xage >= 0) {
      const k = slam(st.xage); mark('x', x0 + 285, y0 + 315, 300 * k, -0.12, '#e5262b'); if (st.xage < 0.6) burst(x0 + 285, y0 + 315, 190 * k, 235 * k, 12, '#ffd84a');
      ruleBox(x0 + 651, y0 + 295, 262 * Math.min(k, 1.3), 190 * Math.min(k, 1.3), ["CAN'T BE", 'YOUR OLD', 'PASSWORD'], 44 * Math.min(k, 1.3));
    } else {   // password field with dots + a button
      ctx.fillStyle = '#eaf1ff'; ctx.beginPath(); ctx.roundRect(x0 + 500, y0 + 215, 285, 84, 16); ctx.fill(); ctx.strokeStyle = '#7fa6ff'; ctx.lineWidth = 6; ctx.stroke();
      for (let i = 0; i < st.dots; i++) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x0 + 540 + i * 36, y0 + 257, 11, 0, 7); ctx.fill(); }
      if (chat(st.t, 3) && st.dots < 9) { ctx.fillStyle = INK; ctx.fillRect(x0 + 536 + st.dots * 36, y0 + 237, 5, 40); }
      ctx.fillStyle = '#3b7bff'; ctx.beginPath(); ctx.roundRect(x0 + 560, y0 + 335, 165, 64, 16); ctx.fill(); ctx.fillStyle = '#fff'; text('NEXT', x0 + 642, y0 + 368, 36, '#fff');
    }
  };
}
// full-screen rule (box fills the screen), age = seconds since the slam
function bigRule(lines, age, fs, xsize = 380) {
  return (x0, y0, w, h) => {
    glowBlob(x0 + w / 2, y0 + h / 2, 600, 'rgba(255,60,60,0.5)');
    padlock(x0 + 200, y0 + 250, 480, false, '#f0c14b');
    const k = slam(age, 1.9);
    ruleBox(x0 + w / 2 + 40, y0 + h / 2 + 10, (w - 90) * Math.min(k, 1.15), (h - 110) * Math.min(k, 1.15), lines, fs * Math.min(k, 1.15));
    mark('x', x0 + 70, y0 + 70, xsize * 0.62 * k, -0.14, '#e5262b'); if (age < 0.5) burst(x0 + 70, y0 + 70, xsize * 0.4 * k, xsize * 0.5 * k, 12, '#ffd84a');
  };
}
function confirmScreen(t, label = 'CONFIRM PASSWORD') {
  return (x0, y0, w, h) => {
    text(label, x0 + w / 2, y0 + 70, 54, '#dfe8ff');
    ctx.fillStyle = '#f4f7ff'; ctx.beginPath(); ctx.roundRect(x0 + 60, y0 + 130, w - 120, 90, 14); ctx.fill();
    if (chat(t, 2.5)) { ctx.fillStyle = INK; ctx.fillRect(x0 + 90, y0 + 150, 6, 50); }
  };
}
function mismatchScreen(age) {
  return (x0, y0, w, h) => {
    glowBlob(x0 + w / 2, y0 + h / 2, 520, 'rgba(255,60,60,0.55)');
    const k = slam(age, 2.0); mark('x', x0 + 150, y0 + 150, 190 * k, -0.1, '#e5262b');
    ruleBox(x0 + w / 2 + 90, y0 + h / 2 + 20, (w - 260) * Math.min(k, 1.2), 200 * Math.min(k, 1.2), ["DOESN'T", 'MATCH'], 56 * Math.min(k, 1.2));
  };
}
const WIDE_LAP = [690, 940, 360, 250];
function wideScreen(kind, t, age = 1) {
  return (x0, y0, w, h) => {
    if (kind === 'green') { glowBlob(x0 + 130, y0 + 130, 280, 'rgba(60,255,120,0.4)'); padlock(x0 + 120, y0 + 130, 230, age > 0.12, '#f0c14b'); mark('tick', x0 + 262, y0 + 140, 150 * Math.max(0.01, slam(age, 1.8)), 0, '#2fd45f'); }
    else if (kind === 'blue') { glowBlob(x0 + 130, y0 + 130, 280, 'rgba(70,140,255,0.4)'); padlock(x0 + 120, y0 + 130, 230, false, '#f0c14b'); }
    else { glowBlob(x0 + 130, y0 + 130, 280, 'rgba(255,60,60,0.45)'); padlock(x0 + 120, y0 + 130, 230, false, '#f0c14b'); mark('x', x0 + 135, y0 + 150, 150, -0.12, '#e5262b'); ruleBox(x0 + 268, y0 + 130, 118, 90, ['TOO', 'SIMILAR'], 20); }
  };
}
function shelfCat(t, o = {}) {   // router shelf + Snuggles (planted); o.dx,o.dy offset, o.mode 'sleep'|'eye'|'jump'|'shock', o.jump px
  const dx = o.dx || 0, dy = o.dy || 0, p = spen(NOW_(), 60, 6);
  ctx.save(); ctx.translate(dx, dy);
  quad([[690, 800], [1050, 800], [1050, 830], [690, 830]], '#5a4430', p, 6);
  quad([[720, 730], [1010, 730], [1010, 800], [720, 800]].map(q => q), '#e7e9ee', p, 6);
  for (const ax of [760, 970]) p.line([[ax, 730], [ax + (ax < 860 ? -22 : 22), 640]], 9, '#2c303c');
  const ph = Math.floor(t * 4);
  for (let i = 0; i < 4; i++) { const on = (ph + i * 2) % 5 !== 0; ctx.fillStyle = on ? (i % 2 ? '#3be26a' : '#ff9a3a') : '#4a4f5c'; ctx.beginPath(); ctx.arc(795 + i * 46, 765, 8, 0, 7); ctx.fill(); }
  const jump = o.jump || 0, breathe = 1 + 0.018 * Math.sin(t * 2.2);
  ctx.save(); ctx.translate(890, 700 - jump); ctx.scale(1, breathe); ctx.translate(-890, -700);
  if (o.mode === 'jump' || o.mode === 'shock') { ctx.translate(890, 600); ctx.rotate(0.3); ctx.translate(-890, -600); snug(890, 690, 7.5, { eyes: 'wide', mouth: 'O', lid: 0, tail: 1, tilt: 8 }); }
  else if (o.mode === 'eye') snug(890, 690, 7.5, { eyes: 'dot', lid: o.lid ?? 0.3, mouth: 'line', tail: 0.5 * Math.sin(t * 5), fx: [] });
  else snug(890, 690, 7.5, { eyes: 'closed', mouth: 'line', tail: 0.6 * Math.sin(t * 2.2), fx: ['zzz'] });
  ctx.restore();
  if (o.mode === 'jump' || o.mode === 'shock') { text('!', 745, 520 - jump * 0.6, 120, '#ffd84a', 'Fredoka', -0.2); text('!', 1040, 510 - jump * 0.6, 120, '#ffd84a', 'Fredoka', 0.2); }
  ctx.restore();
}
const NOW_ = () => window.T_NOW ?? 0.1;

// ---------- FRONT world (still 1 / still 3 compositions) ----------
function front(t, o) {
  const lay = o.layout || 'hook', sx = o.sx || 0, sy = o.sy || 0;
  const s = lay === 'hook' ? 16 : 19, hcY = (lay === 'hook' ? 665 : 770) + sy, X = 540 + sx, Y = hcY + 80 * s, clipY = lay === 'hook' ? 1395 : 1440;
  wall(lay === 'hook' ? 1395 : 1440);
  if (o.bg) o.bg();
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 1700, clipY + 300); ctx.clip();
  steve(X, Y, s, { legPts: [], ...o.pose }, 0, 0, false);
  if (o.imprint) imprint(X, hcY, s, 0.82);
  ctx.restore();
  const lx = o.lapDx || 0, ly = o.lapDy || 0, sh = o.lapShake || [0, 0];
  ctx.save(); ctx.translate(lx + sh[0], ly + sh[1]);
  let EX = 860, EY = 1388 + (o.fingerDy || 0);
  if (lay === 'hook') {
    if (o.fore) { for (const [side, f] of [['L', o.fore.L], ['R', o.fore.R]]) armTube([[X + (side === 'L' ? -8 : 8) * s, Y - 60 * s], ...f], 56, MUSTARD, side === 'L' ? 33 : 34); }
    if (!o.fore) { armTube([[X - 8 * s, Y - 60 * s], [75, 1050], [60, 1260]], 56, MUSTARD, 33); armTube([[X + 8 * s, Y - 60 * s], [1005, 1000], [995, 1150]], 56, MUSTARD, 34); }
    laptop(140, 815, 800, 525, o.fill, o.screen, { baseH: 75 });
    ctx.fillStyle = '#c8312b'; ctx.fillRect(EX - 50, 1376 + (o.keyDy || 0), 100, 26);
    if (o.keys) for (const [kx, ky, a] of o.keys) { ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fillRect(kx - 30, ky - 12, 60, 24); }
    if (o.fore) {
      for (const [side, f] of [['L', o.fore.L], ['R', o.fore.R]]) { const e = f[f.length - 1]; hand(e[0], e[1], 44, 0, SK, side === 'L' ? 71 : 72); }
    } else { armTube([[995, 1150], [1005, 1290], [EX + 10, EY - 30]], 56, MUSTARD, 35); hand(EX, EY - 22, 42, 0, SK, 72); }
  } else {
    armTube([[X - 8 * s, Y - 60 * s], [130, 1240], [190, 1370]], 60, MUSTARD, 33); armTube([[X + 8 * s, Y - 60 * s], [950, 1240], [890, 1370]], 60, MUSTARD, 34);
    laptop(170, 1170, 740, 300, o.fill, o.screen, o.base ? { baseH: 110 } : { noBase: true });
  }
  ctx.restore();
  if (o.drops) for (const [dx, dy, r] of o.drops) drop(dx, dy, r);
  if (o.tintFace) tint(540 + sx, 700 + sy, 380, o.tintFace[0], o.tintFace[1]);
  if (o.spill) tint(540, 1050, 640, o.spill[0], o.spill[1]);
  if (o.flash) { ctx.save(); ctx.fillStyle = `rgba(255,50,50,${o.flash})`; ctx.fillRect(-300, -300, 1700, 2600); ctx.restore(); }
  return { X, Y, s, hcY };
}
const FACE_BLUE = ['150,190,255', 0.7], FACE_RED = ['255,120,110', 0.75], SPILL_RED = ['255,150,140', 0.45], SPILL_BLUE = ['170,200,255', 0.5], FACE_COLD = ['200,220,255', 0.6];

// ---------- WIDE world (still 2 composition) ----------
function wide(t, o) {
  wall(1270, 640);
  shelfCat(t, o.cat || {});
  const s = 12, X = o.x ?? 415, Y = 1555 + (o.dy || 0), hcY = Y - 80 * s, seatY = Y - 38 * s + 26, sc = o.sx ?? 1;
  ctx.save(); ctx.translate(X, 0); ctx.scale(sc, 1); ctx.translate(-X, 0);
  chair(X, seatY, 1555, o.chairRot ?? 0, Y - 62 * s);
  ctx.save(); ctx.translate(X, 1100); ctx.rotate(o.rot ?? 0); ctx.translate(-X, -1100);
  steve(X, Y, s, { legPts: [[[-3, 38], [-13, 30], [-13, 10], [-14, 0]], [[3, 38], [13, 30], [14, 10], [15, 0]]], ...o.pose }, 0, 0, false);
  if (o.imprint) imprint(X, hcY, s);
  if (o.rim) { ctx.save(); ctx.translate(X, hcY); ctx.rotate((o.pose.tilt || 0) * Math.PI / 180); ctx.strokeStyle = 'rgba(90,255,140,0.8)'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 15 * s - 9, -0.9, 0.9); ctx.stroke(); ctx.restore(); }
  const shY = Y - 60 * s;
  if (o.up) { const u = o.up;   // arms up (0..1 blend from the typing pose)
    const aL = [[X - 8 * s, shY], [X - 230 * u - 60 * (1 - u), shY - 150 * u + 100 * (1 - u)], [X - 320 * u - 30 * (1 - u), shY - 350 * u + 340 * (1 - u)]], aR = [[X + 8 * s, shY], [X + 230 * u + 60 * (1 - u), shY - 150 * u + 100 * (1 - u)], [X + 320 * u + 30 * (1 - u), shY - 350 * u + 340 * (1 - u)]];
    armTube(aL, 58, MUSTARD, 33); armTube(aR, 58, MUSTARD, 34); hand(...aL[2], 48, 0, SK, 71); hand(...aR[2], 48, 0, SK, 72);
  }
  ctx.restore(); ctx.restore();
  const [lx, ly, lw, lh] = WIDE_LAP, sh = o.lapShake || [0, 0];
  ctx.save(); ctx.translate(sh[0], sh[1]); laptop(lx, ly, lw, lh, o.fill, o.screen, { baseH: 60 }); ctx.restore();
  if (o.grip) {   // normal-length arms: hands grip the desk edge, pulling himself in
    for (const side of ['L', 'R']) { const sp = [X + (side === 'L' ? -96 : 96), shY], gk = o.gripK ?? 1, tg = [lerp(X + (side === 'L' ? -165 : 165), side === 'L' ? 630 : 668, gk * gk), lerp(1240, 1284, gk)], dx = tg[0] - sp[0], dy = tg[1] - sp[1], d = Math.hypot(dx, dy), f = Math.min(1, 400 / d), hd = [sp[0] + dx * f, sp[1] + dy * f];
      armTube([sp, [(sp[0] + hd[0]) / 2, (sp[1] + hd[1]) / 2 + 60], hd], 56, MUSTARD, side === 'L' ? 33 : 34); hand(hd[0], hd[1] + 2, 40, 0, SK, side === 'L' ? 71 : 72); }
  }
  if (o.streak > 0.02) { ctx.save(); ctx.strokeStyle = `rgba(42,34,48,${0.45 * Math.min(1, o.streak)})`; ctx.lineWidth = 8; ctx.lineCap = 'round'; [[900, 150], [1010, 200], [1130, 130], [1380, 170], [1500, 120]].forEach(([yy, ln], i) => { const x1 = X - 130 - i * 14; ctx.beginPath(); ctx.moveTo(x1 - ln * o.streak, yy); ctx.lineTo(x1, yy); ctx.stroke(); }); ctx.restore(); }
  if (o.type) {   // both hands on the keyboard (reaching from the shoulders)
    const ty = 1215 + (o.type.dy || 0), tx = o.type.dx || 0, xs = X * sc + (1 - sc) * 0;
    for (const [side, hx] of [['L', 760], ['R', 930]]) { const px = X + (side === 'L' ? -96 : 96); armTube([[px, shY], [(px + hx + tx) / 2 + (side === 'L' ? -40 : 40), (shY + ty) / 2 + 60], [hx + tx, ty]], 56, MUSTARD, side === 'L' ? 33 : 34); hand(hx + tx, ty + 4, 40, 0, SK, side === 'L' ? 71 : 72); }
  }
  if (o.tintScreen) tint(870, 1060, 620, o.tintScreen[0], o.tintScreen[1]);
  if (o.tintFace) tint(X, hcY, 340, o.tintFace[0], o.tintFace[1]);
  if (o.flash) { ctx.save(); ctx.fillStyle = `rgba(255,50,50,${o.flash})`; ctx.fillRect(-300, -300, 1700, 2600); ctx.restore(); }
  return { X, Y, s, hcY };
}

// ---------- sticky note world ----------
function noteWorld(t) {
  wall(null); const p = spen(NOW_(), 70, 7);
  glow(250, 820, 900, '70,140,255', 0.28);
  quad(roundPoly0([[-260, 300], [310, 300], [310, 1750], [-260, 1750]], 30), '#2c303c', p, 8);   // monitor edge (bezel)
  ctx.fillStyle = '#10203a'; ctx.fillRect(-260, 340, 520, 1360);
  glowBlob(40, 900, 520, 'rgba(70,140,255,0.55)');
  padlock(0, 900, 440, false, '#f0c14b');
  ctx.save(); ctx.translate(640, 930); ctx.rotate(-0.05 + 0.012 * Math.sin(t * 2));   // the yellowed sticky note
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-250, -230, 520, 520);
  const g = ctx.createLinearGradient(-270, -270, 270, 270); g.addColorStop(0, '#efd77a'); g.addColorStop(1, '#d9b85a'); ctx.fillStyle = g; ctx.fillRect(-270, -270, 540, 540);
  ctx.fillStyle = 'rgba(150,100,40,0.25)'; ctx.beginPath(); ctx.arc(120, 150, 80, 0, 7); ctx.fill();   // coffee ring
  ctx.fillStyle = '#c9a548'; ctx.beginPath(); ctx.moveTo(270, 270); ctx.lineTo(170, 270); ctx.lineTo(270, 170); ctx.closePath(); ctx.fill();   // curled corner
  p.outline([[-270, -270], [270, -270], [270, 270], [-270, 270]], true, 6);
  text('the usual', 0, -10, 112, '#5a3d1e', 'Patrick Hand', -0.03, '400');
  ctx.fillStyle = 'rgba(230,220,200,0.8)'; ctx.fillRect(-90, -300, 180, 50);   // tape
  ctx.restore();
  // tiny router + cat planted, top right
  ctx.save(); ctx.translate(560, -250); ctx.scale(0.7, 0.7); shelfCat(t, { mode: 'sleep' }); ctx.restore();
}
function roundPoly0(pts, r) { return pts; }

// ---------- Steve face states ----------
const SMUG = { eyes: 'dot', lid: 0.25, brow: 'flat', mouth: 'smirk', look: 0.5 };
const SHOCK = { eyes: 'wide', brow: 'worried', mouth: 'wavy_open', look: 0.5, fx: ['sweat'] };


// ---------- SIDE VIEW (forehead slam + button): profile Steve at the desk, laptop and keyboard edge-on ----------
function sideView(t, o) {
  const q = o.q, hip = [260, 1270], aT = 42 * q * Math.PI / 180, L = 320, sh = [hip[0] + L * Math.sin(aT), hip[1] - L * Math.cos(aT) + 3 * Math.sin(t * 2.6)];
  const aN = (o.neckA ?? 60 * q) * Math.PI / 180, nl = 170, C = [sh[0] + nl * Math.sin(aN), sh[1] - nl * Math.cos(aN)], th = (o.tiltDeg ?? 45 * q) * Math.PI / 180, r = 135;
  const p = spen(NOW_(), 80, 7), KY = 972;
  wall(null);
  const bg = o.bg; if (bg) bg();
  // desk + laptop (edge-on)
  quad([[470, 1020], [1100, 1020], [1100, 1065], [470, 1065]], '#d6a874', p, 7); quad([[1020, 1065], [1100, 1065], [1100, 1560], [1020, 1560]], '#a9784d', p, 7);
  quad([[520, 990], [930, 990], [938, 1020], [512, 1020]], '#aeb5c2', p, 7);
  quad([[900, 985], [925, 690], [1012, 705], [990, 990]], '#2c303c', p, 7);
  ctx.fillStyle = o.red ? '#c8312b' : '#2b5fd0'; ctx.beginPath(); ctx.moveTo(918, 960); ctx.lineTo(937, 722); ctx.lineTo(998, 732); ctx.lineTo(980, 962); ctx.closePath(); ctx.fill();
  if (o.red) glowBlob(960, 840, 260, 'rgba(255,60,60,0.35)'); else glowBlob(960, 840, 260, 'rgba(70,140,255,0.35)');
  for (let i = 0; i < 9; i++) { ctx.fillStyle = '#e9edf4'; ctx.fillRect(540 + i * 42, KY + 2, 34, 18); }
  // chair
  quad([[150, 1270], [415, 1270], [415, 1308], [150, 1308]], '#3d4252', p, 8); quad([[128, 930], [190, 930], [190, 1300], [128, 1300]], '#3d4252', p, 8);
  p.line([[285, 1308], [285, 1510]], 14, '#2c303c'); p.line([[170, 1530], [400, 1530]], 14, '#2c303c');
  for (const wx of [170, 400]) { ctx.fillStyle = '#2c303c'; ctx.beginPath(); ctx.arc(wx, 1545, 18, 0, 7); ctx.fill(); }
  // legs
  armTube([[hip[0] + 10, hip[1] + 10], [520, 1285], [525, 1530]], 92, '#3b3f55', 21); quad([[480, 1530], [640, 1530], [640, 1565], [480, 1565]], '#2a2230', p, 8);
  // torso, arm
  armTube([hip, sh], 170, MUSTARD, 33);
  const hand0 = [650 + (o.hx || 0), 962];
  armTube([sh, [(sh[0] + hand0[0]) / 2 - 10, (sh[1] + hand0[1]) / 2 + 100], hand0], 58, MUSTARD, 34); hand(hand0[0], hand0[1], 40, 0, SK, 72);
  ctx.save(); ctx.translate(sh[0], sh[1]); ctx.rotate(aT); ctx.translate(62, 70); ctx.fillStyle = '#c8312b'; ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(14, -8); ctx.lineTo(22, 70); ctx.lineTo(0, 108); ctx.lineTo(-22, 70); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  armTube([sh, C], 84, SK, 35);
  // head (profile, facing right)
  ctx.save(); ctx.translate(C[0], C[1]); ctx.rotate(th);
  const hp = spen(NOW_(), 90, 6), e = ellipsePts(0, 0, r, r * 1.05, 30);
  ctx.fillStyle = SK; ctx.beginPath(); e.forEach((q2, i) => i ? ctx.lineTo(q2[0], q2[1]) : ctx.moveTo(q2[0], q2[1])); ctx.fill(); hp.outline(e, true, 6);
  const nose = ellipsePts(r * 1.0, r * 0.12, r * 0.17, r * 0.2, 14); ctx.fillStyle = SK; ctx.beginPath(); nose.forEach((q2, i) => i ? ctx.lineTo(q2[0], q2[1]) : ctx.moveTo(q2[0], q2[1])); ctx.fill(); hp.outline(nose, true, 5);
  const ear = ellipsePts(-r * 0.18, r * 0.12, r * 0.17, r * 0.24, 12); ctx.fillStyle = '#d39a72'; ctx.beginPath(); ear.forEach((q2, i) => i ? ctx.lineTo(q2[0], q2[1]) : ctx.moveTo(q2[0], q2[1])); ctx.fill(); hp.outline(ear, true, 5);
  const hr = []; for (let a = 108; a <= 335; a += 9) { const ar = a * Math.PI / 180, rr = r * (1.07 + 0.09 * (Math.floor(a / 9) % 2)); hr.push([Math.cos(ar) * rr, Math.sin(ar) * rr * 1.03]); }
  for (let a = 335; a >= 108; a -= 9) { const ar = a * Math.PI / 180, rr = r * (a > 300 ? 0.78 : a < 150 ? 0.9 : 0.74); hr.push([Math.cos(ar) * rr, Math.sin(ar) * rr]); }
  ctx.fillStyle = '#2b2220'; ctx.beginPath(); hr.forEach((q2, i) => i ? ctx.lineTo(q2[0], q2[1]) : ctx.moveTo(q2[0], q2[1])); ctx.closePath(); ctx.fill(); hp.outline(hr, true, 5);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK;
  const shut = o.shut ?? 0;
  if (shut > 0.5) { ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(r * 0.26, -r * 0.24); ctx.lineTo(r * 0.55, -r * 0.08); ctx.lineTo(r * 0.26, r * 0.08); ctx.stroke(); ctx.lineWidth = 6; for (const dy of [-0.3, 0.2]) { ctx.beginPath(); ctx.moveTo(r * 0.22, r * dy); ctx.lineTo(r * 0.08, r * (dy + (dy < 0 ? -0.08 : 0.08))); ctx.stroke(); } }
  else { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(r * 0.5, -r * 0.06, r * 0.07, r * 0.07 * (1 - (o.lid ?? 0.3)), 0, 0, 7); ctx.fill(); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(r * 0.3, -r * 0.2); ctx.lineTo(r * 0.64, -r * 0.2); ctx.stroke(); }
  if (shut > 0.5) { ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(r * 0.2, -r * 0.4); ctx.lineTo(r * 0.64, -r * 0.27); ctx.stroke(); }
  ctx.fillStyle = 'rgba(230,80,70,0.35)'; ctx.beginPath(); ctx.arc(r * 0.42, r * 0.32, r * 0.17, 0, 7); ctx.fill();
  if (o.strain) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(r * 0.38, r * 0.5, r * 0.5, r * 0.17, 6); ctx.fill(); ctx.lineWidth = 6; ctx.stroke(); ctx.lineWidth = 4; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(r * (0.38 + i * 0.125), r * 0.5); ctx.lineTo(r * (0.38 + i * 0.125), r * 0.67); ctx.stroke(); } }
  else { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(r * 0.42, r * 0.58); ctx.lineTo(r * 0.84, r * 0.58); ctx.stroke(); }
  if (o.imp) { const g = 0.1 * r; for (let rr = 0; rr < 3; rr++) for (let c = 0; c < 4; c++) { ctx.fillStyle = 'rgba(200,40,45,0.8)'; ctx.beginPath(); ctx.roundRect(r * 0.45 + c * g * 1.35, -r * 0.82 + rr * g * 1.35, g * 0.95, g * 0.95, 3); ctx.fill(); } }
  ctx.restore();
  // keycaps flying + sweat
  if (o.pop != null && o.pop >= 0) {
    const n = o.caps ?? 4;
    for (let i = 0; i < n; i++) { const vx = [-120, 60, 170, 260][i] , vy = [-620, -760, -690, -560][i], tau = o.pop, x = 690 + i * 55 + vx * tau, y = KY - 4 + vy * tau + 900 * tau * tau; const rot = (i + 1) * 5 * tau * (i % 2 ? 1 : -1); const yy = Math.min(y, KY + 4);
      ctx.save(); ctx.translate(x, yy); ctx.rotate(y >= KY ? 0.2 * (i % 2 ? 1 : -1) : rot); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-24, -15, 48, 30, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
  }
  if (o.badge != null && o.badge >= 0) { const k = Math.min(slam(o.badge, 2.0), 1.25); mark('x', 600, 560, 190 * k, -0.1, '#e5262b'); ruleBox(840, 565, 300 * k, 190 * k, ["DOESN'T", 'MATCH'], 52 * k); }
}

// ---------- the shots ----------
function build() { /* timeline is data-driven below */ }
const SHOTS = [];
function defineShots() {
  SHOTS.length = 0;
  SHOTS.push(
    // A · HOOK (0–2.0): padlock, blue-lit smug face, one-finger typing, theatrical Enter at 1.5, red X slam
    [0, t => {
      const red = t >= T_ENTER, age = t - T_ENTER, dots = Math.min(9, Math.max(0, Math.floor((t - 0.2) / 0.2)));
      const tapAge = (t - 0.2) % 0.2, tap = t < 1.2 ? -22 * Math.sin(Math.min(1, tapAge / 0.2) * Math.PI) : 0;
      const raise = t < 1.2 ? 0 : t < 1.46 ? -150 * eo(seg(t, 1.2, 1.38)) : t < 1.5 ? -150 * (1 - seg(t, 1.46, 1.5)) : 0;
      const z = t < T_ENTER ? kf(t, [[0, 1.0], [1.46, 1.1]], lin) : lerp(1.1, 1.06, eo(seg(t, T_ENTER, 2.0)));
      const [sx, sy] = shake(t, decay(t, T_ENTER, 16, 6));
      cam(z, 540, hyH(z), () => front(t, {
        fill: red ? '#2a0d1c' : '#0f2347', screen: hookScreen({ t, red, xage: red ? age : -1, dots }),
        pose: red ? { ...SHOCK, eyes: 'wide' } : { ...SMUG, headDy: 0.4 * Math.sin(t * 6) },
        fingerDy: tap + raise, keyDy: t >= 1.5 && t < 1.65 ? 8 : 0,
        tintFace: red ? FACE_RED : FACE_BLUE, spill: red ? SPILL_RED : SPILL_BLUE, drops: red ? [[800, 690 + 14 * Math.min(1, age * 2), 34]] : null,
        flash: red && age < 0.15 ? 0.22 * (1 - age / 0.15) : 0,
      }), sx, sy);
    }],
    // B · s2 (2.0): close, hurt, hugs the laptop, the sweat drop falls
    [2.0, t => {
      const a = t - 2.0, z = kf(t, [[2.0, 1.2], [T_NOTE, 1.32]], lin), hug = eo(seg(t, 2.0, 2.5)), sq = 8 * Math.sin((t - 2.5) * 5) * hug;
      const fall = t < 2.7 ? 0 : (t - 2.7), dy = 690 + 14 + fall * fall * 700;
      cam(z, 620, hyH(z), () => front(t, {
        fill: '#2a0d1c', screen: hookScreen({ t, red: true, xage: 5, dots: 0 }), lapDy: -34 * hug,
        pose: { eyes: 'sad', brow: 'worried', mouth: talking('s2', t) ? (chat(t, 9) ? 'wobble' : 'frown') : 'frown', look: 0.2, fx: [], headDy: 0.6 * Math.sin(t * 5), tilt: 2 * Math.sin(t * 2) },
        fore: { L: [[60, 1100], [135 + sq, 1385]], R: [[1020, 1100], [945 - sq, 1385]] },
        tintFace: ['255,140,130', lerp(0.7, 0.35, seg(t, 2, 4))], spill: SPILL_RED, drops: dy < 1250 ? [[800, dy, 34 - fall * 6]] : null,
      }));
    }],
    // C · s3 (Snuggles VO): slow push-in on the yellowed sticky note "the usual"
    [T_NOTE, t => { cam(kf(t, [[T_NOTE, 1.0], [T_ROUTER, 1.3]], lin), 640, 930, () => noteWorld(t)); }],
    // D · router: Snuggles asleep, lights blink
    [T_ROUTER, t => { cam(kf(t, [[T_ROUTER, 1.55], [T_S4, 2.0]], lin), 890, 700, () => { wall(830); shelfCat(t, { mode: 'sleep' }); }); }],
    // E · s4: proud, types one key, Enter; red X comes back BIGGER (box fills the screen)
    [T_S4, t => {
      const kt = 8.7, key = t > kt && t < kt + 0.15, raise = t < 9.1 ? 0 : t < 9.5 ? -140 * eo(seg(t, 9.1, 9.35)) : t < 9.56 ? -140 * (1 - seg(t, 9.5, 9.56)) : 0;
      const dots = t > kt ? 1 : 0; const z = kf(t, [[T_S4, 1.08], [T_X2, 1.22]], lin);
      cam(z, 540, hyH(z), () => front(t, {
        fill: '#0f2347', screen: hookScreen({ t, red: false, xage: -1, dots }), fingerDy: key ? -20 : raise,
        pose: { eyes: 'happy', brow: 'raised', mouth: talking('s4', t) ? (chat(t, 10) ? 'small' : 'smile') : 'smile', look: 0.3, tilt: 3 * Math.sin(t * 3) },
        tintFace: FACE_BLUE, spill: SPILL_BLUE,
      }));
    }],
    [T_X2, t => {
      const age = t - T_X2, zX2 = lerp(1.3, 1.2, eo(seg(t, T_X2, T_S5))), [sx, sy] = shake(t, decay(t, T_X2, 20, 6));
      cam(zX2, 540, hyH(zX2), () => front(t, {
        fill: '#2a0d1c', screen: bigRule(['ADD A', 'SYMBOL'], age, 86), fingerDy: 6,
        pose: { eyes: 'wide', brow: 'worried', mouth: talking('s4', t) ? (chat(t, 10) ? 'O' : 'wavy_open') : 'wavy_open', look: 0.4, fx: ['sweat'] },
        tintFace: FACE_RED, spill: SPILL_RED, flash: age < 0.15 ? 0.2 * (1 - age / 0.15) : 0,
      }), sx, sy);
    }],
    // F · s5: Shift+1 like a piano chord; the X returns bigger: TOO SIMILAR
    [T_S5, t => {
      const chord = t < 11.2 ? 0 : t < 11.45 ? eo(seg(t, 11.2, 11.45)) : t < 11.55 ? 1 - seg(t, 11.45, 11.55) : 0, hit = t >= 11.5;
      const up = t < 11.2 ? eo(seg(t, T_S5, 11.2)) : 1 - eio(seg(t, 11.45, 11.55));   // hands rise like a pianist, then hammer down
      const zF = lerp(1.22, 1.3, seg(t, T_S5, T_SHOVE)), handsY = lerp(1260, 780, Math.max(0, Math.min(1, up))), age = t - T_X3, big = t >= T_X3;
      const [sx, sy] = shake(t, decay(t, T_X3, 24, 6));
      cam(zF, 540, hyH(zF), () => front(t, {
        fill: big ? '#2a0d1c' : '#0f2347', screen: big ? bigRule(['TOO', 'SIMILAR'], age, 110, 460) : hookScreen({ t, red: false, xage: -1, dots: 1 }),
        fore: big ? { L: [[60, 1100], [135, 1385]], R: [[1020, 1100], [945, 1385]] } : { L: [[90, 1000 - 30 * up], [300, handsY]], R: [[990, 1000 - 30 * up], [760, handsY]] },
        keys: hit ? [[300, 1290, 0.9], [760, 1290, 0.9]] : null,
        pose: big ? { eyes: 'wide', brow: 'worried', mouth: 'O', look: 0.4, fx: ['sweat'] } : { eyes: 'dot', lid: 0.3, brow: 'angry', mouth: talking('s5', t) ? (chat(t, 10) ? 'small' : 'frown') : 'frown', look: 0.4 },
        tintFace: big ? FACE_RED : FACE_BLUE, spill: big ? SPILL_RED : SPILL_BLUE, flash: big && age < 0.15 ? 0.22 * (1 - age / 0.15) : 0,
      }), sx, sy);
    }],
    // G · wide: the box bursts out of the screen and shoves his chair back
    [T_SHOVE, t => {
      const k = seg(t, T_SHOVE + 0.05, T_SHOVE + 0.55), age = t - T_SHOVE, push = eb(seg(t, T_SHOVE + 0.2, T_SHOVE + 0.65));
      const [sx, sy] = shake(t, decay(t, T_SHOVE + 0.05, 16, 7));
      cam(1.0, 540, 960, () => {
        wide(t, { fill: '#2a0d1c', screen: wideScreen('red', t), x: 415 - 215 * push, chairRot: -0.16 * push, rot: -0.1 * push, up: 0.5 + 0.5 * push, imprint: false,
          pose: { eyes: 'wide', brow: 'worried', mouth: 'O', tilt: -6 * push, fx: ['sweat'], look: 0.4 }, cat: { mode: t > T_SHOVE + 0.25 ? 'shock' : 'sleep', jump: 0 }, tintFace: null });
        const bx = lerp(870, 640, eo(k)), by = lerp(1065, 1010, eo(k)), z = lerp(0.5, 3.0, eo(k));
        if (k > 0) { ruleBox(bx, by, 300 * z, 200 * z, ['TOO', 'SIMILAR'], 52 * z, -0.1 * k); }
      }, sx, sy);
    }],
    // H · s6: he rolls back in, squinting; the wheels squeak
    [T_S6, t => {
      const k = eio(seg(t, T_S6 + 0.1, T_CAT - 0.1)), sq = 4 * Math.sin(t * 22) * (k > 0 && k < 1 ? 1 : 0);
      const zH = kf(t, [[T_S6, 1.12], [T_CAT, 1.25]], lin); cam(zH, lerp(330, 470, k), hyW(zH), () => {
        wide(t, { fill: '#2a0d1c', screen: wideScreen('red', t), x: 200 + 215 * k, dy: sq * 0.3, chairRot: 0.02 * Math.sin(t * 20) * (k < 1), up: 0.0, grip: true, gripK: k, streak: Math.sin(Math.min(1, k) * Math.PI),
          pose: { eyes: 'squint', brow: 'worried', mouth: talking('s6', t) ? (chat(t, 9) ? 'small' : 'strain') : 'line', look: 0.5, tilt: 4 }, cat: { mode: 'sleep' } });
      });
    }],
    // I · the cat opens one eye
    [T_CAT, t => {
      const open = t > 14.7; const jolt = decay(t, 14.7, 6, 10);
      cam(kf(t, [[T_CAT, 1.7], [T_CRAWL, 1.9]], lin), 890, 700, () => { wall(830); shelfCat(t, { mode: open ? 'eye' : 'sleep', lid: 0.25 }); }, ...shake(t, jolt));
    }],
    // J · s7: the last rule crawls up the whole screen like film credits
    [T_CRAWL, t => {
      const ep = eo(seg(t, T_CRAWL, 15.95));
      const items = [['at least 12 characters', 40], ['one capital letter', 40], ['one number', 40], ['one symbol', 40], ['nothing similar', 40], ['NO WORDS', 92], ['A HUMAN', 92], ['COULD', 92], ['REMEMBER', 92]];
      let acc = 0; const pos = items.map(([l, fs]) => { const y = acc; acc += fs > 60 ? 104 : 66; return y; });
      const scr = (x0, y0, w, h) => {
        ctx.fillStyle = '#0c1428'; ctx.fillRect(x0, y0, w, h);
        const S1 = h / 2 + 196 + pos[5], S = ep * S1;
        items.forEach(([l, fs], i) => { const y = y0 + h + 40 + pos[i] - S; if (y < y0 - 60 || y > y0 + h + 60) return; if (fs > 60) text(l, x0 + w / 2, y, fs, i === 8 ? '#ffd84a' : '#ffffff'); else text(l, x0 + w / 2, y, fs, '#8fa3c8', 'Patrick Hand', 0, '400'); });
      };
      const zJ = kf(t, [[T_CRAWL, 1.2], [T_FACE7, 1.28]], lin); cam(zJ, 540, hyH(zJ), () => front(t, { fill: '#0c1428', screen: scr, pose: { eyes: 'dot', lid: 0.3, brow: 'flat', mouth: 'line' }, tintFace: FACE_BLUE, spill: SPILL_BLUE }));
    }],
    // K · reaction beat: his flat face, held 0.6 s
    [T_FACE7, t => {
      const blink = t > 16.32 && t < 16.4;
      cam(kf(t, [[T_FACE7, 1.15], [T_SLAMSHOT, 1.28]], lin), 540, 760, () => front(t, {
        fill: '#0c1428', screen: (x0, y0, w, h) => { ctx.fillStyle = '#0c1428'; ctx.fillRect(x0, y0, w, h); text('NO WORDS A HUMAN', x0 + w / 2, y0 + h / 2 - 50, 62, '#fff'); text('COULD REMEMBER', x0 + w / 2, y0 + h / 2 + 40, 62, '#fff'); },
        pose: { eyes: 'dot', lid: blink ? 0.95 : 0.4, brow: 'flat', mouth: talking('s7', t) ? 'small' : 'flat_down', look: t > 16.45 ? -0.3 : 0.2, headDy: 0.5 * Math.sin(t * 3) }, tintFace: FACE_BLUE, spill: SPILL_BLUE,
      }));
    }],
    // L · SIDE VIEW: forehead slam on the keyboard; thunk, keycaps pop, the cat jumps
    [T_SLAMSHOT, t => {
      const back = eo(seg(t, T_SLAMSHOT + 0.15, 17.15)), down = t < T_SLAM - 0.1 ? 0 : eo(seg(t, T_SLAM - 0.1, T_SLAM)), q = t < 17.15 ? -0.2 * back : lerp(-0.2, 1, down);
      const tau = t - T_SLAM, jump = tau > 0 ? 120 * Math.max(0, Math.sin(Math.min(1, tau / 0.5) * Math.PI)) : 0;
      const [sx, sy] = shake(t, decay(t, T_SLAM, 20, 8));
      cam(1.0, 540, 1090, () => sideView(t, { q, shut: t > 17.0 ? 1 : 0, lid: 0.4, strain: t > 17.0, imp: t >= T_SLAM + 0.05, pop: tau >= 0 ? tau : null, caps: 4, hx: 0,
        bg: () => { ctx.save(); ctx.translate(230, 130); ctx.scale(0.75, 0.75); shelfCat(t, { mode: tau > 0 ? 'jump' : 'sleep', jump: jump / 0.75 }); ctx.restore(); } }), sx, sy);
    }],
    // M · s9 PEAK: green check, the padlock opens, arms up, the chair spins once, key-grid imprint; then push in on his face
    [T_PEAK, t => {
      const age = t - T_PEAK, upk = eo(seg(t, T_PEAK, T_PEAK + 0.2)), spin = seg(t, 17.85, 18.5), sxk = spin > 0 && spin < 1 ? Math.cos(spin * Math.PI * 2) : 1;
      const hop = 24 * Math.max(0, Math.sin(seg(t, T_PEAK, T_PEAK + 0.45) * Math.PI)), tilt = 6 * Math.sin(t * 8);
      const z = kf(t, [[T_PEAK, 1.0], [18.35, 1.0], [T_CONF, 1.4]], eio), fy = kf(t, [[18.35, 960], [T_CONF, 800]], eio), fx = kf(t, [[18.35, 540], [T_CONF, 470]], eio);
      const [sx, sy] = shake(t, decay(t, T_PEAK, 12, 8));
      cam(z, fx, fy, () => wide(t, {
        fill: '#0b2a18', screen: wideScreen('green', t, age), x: 415, dy: -hop, up: upk, imprint: true, rim: true, sx: sxk, chairRot: -0.14 * Math.sin(spin * Math.PI),
        pose: { eyes: 'happy', brow: 'raised', mouth: talking('s9', t) ? (chat(t, 9) ? 'grin' : 'wide') : 'grin', tilt },
        tintScreen: ['170,255,180', 0.6], cat: { mode: 'shock' },
      }), sx, sy);
    }],
    // N · s10 (silence): CONFIRM PASSWORD; push in on his face while the smile drains
    [T_CONF, t => {
      const a = t - T_CONF, z = kf(t, [[T_CONF, 1.0], [T_PUNCH, 1.3]], lin);
      const m = a < 0.25 ? 'grin' : a < 0.5 ? 'smile' : a < 0.8 ? 'smirk' : a < 1.0 ? 'flat_down' : 'line';
      const e = a < 0.4 ? 'happy' : a < 0.8 ? 'dot' : 'dot', lid = a < 0.4 ? 0 : a < 0.8 ? 0.1 : 0.35;
      const up = 1 - eio(seg(t, T_CONF, T_CONF + 0.4));
      cam(z, 540, hyC(z), () => front(t, {
        layout: 'close', imprint: true, fill: '#101a2c', screen: confirmScreen(t),
        pose: { eyes: e, lid, brow: a < 0.5 ? 'raised' : 'flat', mouth: m, look: 0, tilt: 5 * up },
        tintFace: ['170,255,180', 0.5 * (1 - seg(t, T_CONF, T_CONF + 0.5)) + 0.0], spill: SPILL_BLUE,
      }));
      // cold light grows as the green fades
      tint(540, 1000, 560, '200,220,255', 0.6 * seg(t, T_CONF, T_CONF + 0.6));
    }],
    // O · s11 PUNCH: flat close-up to camera, imprint on the forehead, blink, hold
    [T_PUNCH, t => {
      const blink = (t > 21.55 && t < 21.63) || (t > 22.15 && t < 22.22);
      const zO = kf(t, [[T_PUNCH, 1.0], [T_BTN, 1.08]], lin); cam(zO, 540, hyC(zO), () => front(t, {
        layout: 'close', imprint: true, fill: '#101a2c', screen: confirmScreen(t),
        pose: { eyes: 'dot', lid: blink ? 0.95 : 0.35, brow: 'flat', mouth: talking('s11', t) ? (chat(t, 8) ? 'small' : 'line') : 'line', look: 0, headDy: 0.4 * Math.sin(t * 2.5) },
        tintFace: null, spill: null,
      }));
      tint(540, 1000, 560, '200,220,255', 0.6);
    }],
    // P · BUTTON (same side view): he looks down, lines up, slowly lowers his forehead on the keys; the red X pops; then a hard cut to frame 1
    [T_BTN, t => {
      const look = eio(seg(t, T_BTN + 0.3, T_BTN + 0.8)), q = t < 23.0 ? 0.12 * look : lerp(0.12, 1, eio(seg(t, 23.0, T_THUNK))), tau = t - T_THUNK;
      const [sx, sy] = shake(t, decay(t, T_THUNK, 18, 8));
      cam(kf(t, [[T_BTN, 1.0], [T_THUNK, 1.04]], lin), 540, 1090, () => sideView(t, { q, tiltDeg: 45 * q + 10 * look * (1 - q), shut: q > 0.75 ? 1 : 0, lid: 0.5, strain: q > 0.75, imp: true, red: tau >= 0.1, pop: tau >= 0 ? tau : null, caps: 2, badge: tau >= 0.1 ? tau - 0.1 : null,
        bg: () => { ctx.save(); ctx.translate(230, 130); ctx.scale(0.75, 0.75); shelfCat(t, { mode: 'sleep' }); ctx.restore(); } }), sx, sy);
    }],
    // Q · the last 0.3 s is the frame-1 composition (padlock + face) so the loop cuts back on motion
    [25.0, t => { SHOTS[0][1](0.0); }],
  );
}

function render(t) {
  window.T_NOW = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  let k = 0; while (k + 1 < SHOTS.length && SHOTS[k + 1][0] <= t) k++;
  SHOTS[k][1](t);
  ctx.restore();
  title(['POV: your new password', "can't be your old one"]);
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(t));
  const cap = captions(t); window.__texts = cap ? [cap] : [];
}
window.render = render; window.TEXTS = t => { render(t); return window.__texts; };
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  TL = await (await fetch('voice/film_timeline.json')).json();
  LN = Object.fromEntries(TL.lines.map(l => [l.id, l]));
  window.DUR = DUR = TL.total;
  for (const id of Object.keys(CAPS)) CHUNKS[id] = chunks(id);
  defineShots(); render(0); window.READY = true;
})();
