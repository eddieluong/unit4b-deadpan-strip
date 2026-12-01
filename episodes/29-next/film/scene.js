// UNIT 4B · 29 "The Wrong Wave" (Tap 20) — FULL FILM ~26.5 s. Worlds = the approved key stills (stills.js) + animation.
// Key times come from voice/film_timeline.json ('k', built by retime.py). Punch s9 at ~21.8 (82 %).
import { paper, panel, boilFrame } from './flat.js';
import { ease } from './lib/motion.js';
import { W, H, ctx, INK, SK, MUSTARD, spen, lerp, clamp01, seg, text, title, armTube, steve, snug, hand, quad, roundPoly, ellipsePts } from './flat.js';
import { capText, tint, PL_Y } from './props.js';
import { person, lobbyBG, mailboxes, sweat, speed, arcs, elevator } from './extras.js';

let TL = null, DUR = 26.5, LN = {}, K = {};
const eo = ease.out, eio = ease.inOut, eb = ease.outBack;
const kf = (t, ks, ez = eio) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) return lerp(ks[i][1], ks[i + 1][1], ez(seg(t, ks[i][0], ks[i + 1][0]))); return ks[ks.length - 1][1]; };
const lin = k => k;
function cam(zoom, fx, fy, fn, dx = 0, dy = 0) { ctx.save(); ctx.translate(540 + dx, 960 + dy); ctx.scale(zoom, zoom); ctx.translate(-fx, -fy); fn(); ctx.restore(); }
const shake = (t, amp, hz = 31) => [amp * Math.sin(t * hz * 1.3), amp * Math.cos(t * hz)];
const decay = (t, t0, amp, rate = 8) => (t >= t0 ? amp * Math.exp(-(t - t0) * rate) : 0);
const talking = (id, t) => { const l = LN[id]; return !!l && t >= l.start && t <= l.end; };
const chat = (t, hz = 10) => Math.floor(t * hz) % 2 === 0;
const mouthT = (id, t, open, shut, hz = 10) => talking(id, t) ? (chat(t, hz) ? open : shut) : shut;
const NOW_ = () => window.T_NOW ?? 0.1;

// ---------- captions (same kinetic engine as Tap 19) ----------
const CAPS = {
  s1: ['HEY!', ['hey']], s3: ['I do this EVERY week.', ['every']], s4: ['Two options. Die here. Or COMMIT.', ['commit']],
  s5: ["Hair's fine. GREAT hair.", ['great']], s6: ['Big STRETCH day.', ['stretch']], s6b: ['And… the OTHER side.', ['other']], s9: ['…Roof, I guess.', ['roof']],
};
const HOLD = { s9: 0.6 };
function chunks(id) {
  const l = LN[id], [txt, stress] = CAPS[id], toks = txt.split(/\s+/).filter(Boolean), tot = toks.reduce((s, w) => s + w.length + 1, 0), span = l.end - l.start;
  let acc = 0; const W2 = toks.map(w => { const a = l.start + span * acc / tot; acc += w.length + 1; return [w, a]; });
  const out = []; let cur = [];
  for (const w of W2) { const len = cur.map(c => c[0]).join(' ').length; if (cur.length && (len + w[0].length + 1 > 15 || /[.,!?…]$/.test(cur[cur.length - 1][0]))) { out.push(cur); cur = []; } cur.push(w); }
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
function openHand(x, y, r, rot = 0, wx = x, wy = y + r) {
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(rot); ctx.translate(-wx, -wy);
  const p = spen(NOW_(), 75, 6);
  for (const [a, k] of [[-2.05, 0.85], [-1.55, 1.1], [-1.05, 1.15], [-0.55, 1.0]]) {
    const bx = x + Math.cos(a) * r * 0.7, by = y + Math.sin(a) * r * 0.7, ex = x + Math.cos(a) * r * (0.7 + k * 0.75), ey = y + Math.sin(a) * r * (0.7 + k * 0.75);
    p.line([[bx, by], [ex, ey]], r * 0.36, SK); p.line([[bx, by], [ex, ey]], 3, INK);
  }
  p.line([[x - r * 0.6, y + r * 0.1], [x - r * 1.15, y - r * 0.25]], r * 0.34, SK);
  quad(ellipsePts(x, y + r * 0.1, r * 0.82, r * 0.8, 24), SK, p, 6);
  ctx.restore();
}
function shadowAt(x, y, w) { ctx.fillStyle = 'rgba(42,34,48,0.16)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.14, 0, 0, 7); ctx.fill(); }
function doorEx(x0, y0, w, h) { const p = spen(0.1, 41, 7); quad([[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]], '#cfe6ee', p, 8); p.line([[x0 + w / 2, y0], [x0 + w / 2, y0 + h]], 6, '#7f93a3'); p.line([[x0 + w / 2 - 14, y0 + h * 0.5], [x0 + w / 2 - 14, y0 + h * 0.58]], 8, '#555'); p.line([[x0 + w / 2 + 14, y0 + h * 0.5], [x0 + w / 2 + 14, y0 + h * 0.58]], 8, '#555'); text('EXIT', x0 + w / 2, y0 - 24, 30, '#d04a3a'); }
// the veil that fakes a defocused background
function veil(a) { ctx.fillStyle = `rgba(211,221,212,${a})`; ctx.fillRect(-300, -300, 1700, 2600); }
const WOMAN = { color: '#c46a92', dress: true, hairKind: 'long', hair: '#6b3a2a' }, STRANGER = { color: '#4f9a68', hair: '#4a4a52' }, NEIGH = { color: '#d9873c', hair: '#3b2a22', skin: '#d9a47c' };
const runLegs = (t, hz = 20) => { const p = Math.sin(t * hz), q = Math.sin(t * hz + Math.PI); const L = ph => [[0, 38], [13 * ph, 24], [24 * ph, 3 + 13 * Math.max(0, -ph)]]; return [L(p), L(q)]; };
const stance = [[[0, 38], [-4, 20], [-5, 1]], [[0, 38], [4, 20], [5, 1]]];
const leftHang = (X, Y, s) => [[X - 8 * s, Y - 60 * s], [X - 11.2 * s, Y - 48 * s], [X - 11.5 * s, Y - 37.5 * s]];
function sweatAt(x, y, t0, t, r = 22, fall = 260, dur = 1.2) { if (t < t0) return; const k = clamp01((t - t0) / dur); sweat(x, y + k * k * fall, r * (1 - 0.3 * k)); }
// Steve close-up: head centre X,hcY at scale s, body below. o.pose, o.armR = [shoulder-relative pts] absolute pts for right arm; hand drawn by caller
function steveAt(X, hcY, s, pose, legs = null) { const Y = hcY + 80 * s; steve(X, Y, s, { legPts: legs || [], ...pose }, 0, 0, false); return { X, Y, s }; }

// elevator with something inside (drawn between the car interior and the doors)
function elevatorN(x0, y0, w, h, open, disp, o, inside) {
  const r = elevator(x0, y0, w, h, 1, disp, o);
  if (inside) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); inside(); ctx.restore(); }
  const p = spen(NOW_(), 56, 7), pw = (w / 2) * (1 - open);
  for (const [xl, xr] of [[x0, x0 + pw], [x0 + w - pw, x0 + w]]) {
    if (pw < 4) continue;
    quad([[xl, y0], [xr, y0], [xr, y0 + h], [xl, y0 + h]], '#bcc3cf', p, 7);
    for (let i = 1; i < 5; i++) { const lx = xl + (xr - xl) * i / 5; p.line([[lx, y0 + 20], [lx, y0 + h - 20]], 3, 'rgba(120,130,150,0.45)'); }
  }
  return r;
}

// ---------- SHOT A · HOOK 0 – 1.6: frame 1 = approved still 1; the stranger sprints PAST Steve and hugs the woman at 0.9 ----------
function hook(t) {
  lobbyBG({ floorY: 1500 }); mailboxes(330, 380, 3, 2);
  elevator(860, 520, 200, 800, 0, '4', { dispW: 140 });
  const run = seg(t, 0, K.hug), hugged = t >= K.hug, ha = t - K.hug;
  const sx = hugged ? 318 : lerp(1180, 318, eio(run)), bob = hugged ? 0 : 6 * Math.abs(Math.sin(t * 20));
  const sqz = hugged ? Math.sin(Math.min(1, ha / 0.5) * Math.PI) * 0.05 : 0;
  const wa = hugged ? eo(clamp01(ha / 0.15)) : 0;
  person(150, 1470, 8.0, { ...WOMAN, seed: 60, armsFront: true,
    armL: [[-5, 60], [lerp(-20, -3, wa), lerp(62, 64, wa)], [lerp(-34, 8, wa), lerp(76, 62, wa)]], armR: [[5, 60], [lerp(20, 24, wa), lerp(62, 66, wa)], [lerp(34, 30, wa), lerp(76, 56, wa)]],
    pose: { eyes: 'happy', mouth: hugged ? 'grin' : 'smile', brow: 'raised' } });
  shadowAt(sx, 1505, 170);
  person(sx, 1500 - bob + 30 * sqz, 8.8, { ...STRANGER, seed: 70, armsFront: true, legs: hugged ? stance : runLegs(t),
    armL: hugged ? [[-6, 60], [-20, 64], [-30, 60]] : [[-6, 60], [-24, 66], [-38, 80]], armR: hugged ? [[6, 60], [-8, 66], [-26, 54]] : [[6, 60], [24, 62], [38, 70]],
    pose: { eyes: 'happy', mouth: 'grin', brow: 'raised', look: hugged ? -0.6 : 0 } });
  if (!hugged) speed(sx + 90, 1180, 90, 4, 'rgba(42,34,48,0.45)', 70, 8);
  const s = 13, hcY = 800, X = 720, Y = hcY + 80 * s, sw = Math.sin(t * 13), noticed = seg(t, 1.1, 1.5);
  ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, 1700, 1900); ctx.clip();
  steve(X, Y, s, { eyes: 'happy', brow: noticed > 0.5 ? 'worried' : 'raised', mouth: talking('s1', t) ? (chat(t, 9) ? 'wide' : 'grin') : 'grin', look: lerp(-0.5, 0.5, noticed), legPts: [], fx: [], headDy: 0.5 * Math.sin(t * 9) }, 0, 0, false);
  const hx = 520 + 30 * sw, hy = 600 + 8 * Math.abs(sw);
  armTube([[X + 8 * s, Y - 60 * s], [X + 140, 1330], [X + 130, 1500]], 50, MUSTARD, 33);
  armTube([[X - 8 * s, Y - 60 * s], [560 + 10 * sw, 900], [hx - 5, hy + 70]], 56, MUSTARD, 34);
  ctx.restore();
  openHand(hx, hy, 100, 0.28 * sw, hx - 5, hy + 105);
  arcs(hx, hy - 20, 150, -2.5, -0.95, 2, 'rgba(42,34,48,0.7)', 9); arcs(hx, hy - 20, 150, -0.35, 0.75, 2, 'rgba(42,34,48,0.7)', 9);
}

// ---------- SHOT B · row 2 (silent): close-up, the grin stuck, hand still up, the hugging couple defocused behind; sweat drop ----------
function stuck(t, o = {}) {
  const z = o.z || 1, X = o.X ?? 420, hcY = o.hcY ?? 840, s = 22;
  lobbyBG({ floorY: 1330 });
  shadowAt(870, 1330, 130);
  person(790, 1330, 5.6, { ...WOMAN, seed: 60, armsFront: true, armL: [[-5, 60], [4, 64], [12, 56]], armR: [[5, 60], [14, 66], [24, 56]], pose: { eyes: 'happy', mouth: 'smile', brow: 'raised' } });
  person(905, 1330, 6.0, { ...STRANGER, seed: 70, armsFront: true, armL: [[-6, 60], [-18, 64], [-26, 56]], armR: [[6, 60], [-4, 66], [-18, 54]], pose: { eyes: 'happy', mouth: 'grin', brow: 'raised' } });
  veil(0.45);
  const tw = o.twitch ? Math.sin(t * 40) : 0;
  steveAt(X, hcY, s, { eyes: o.eyes || 'dot', lid: o.lid ?? 0, brow: o.brow || 'worried', mouth: o.mouth || 'grin', look: o.look ?? 0, fx: [], headDy: 0.6 * tw + 0.3 * Math.sin(t * 3) });
  const hy = o.handY ?? 620, hx = o.handX ?? 915;
  armTube([[X + 8 * s, hcY + 20 * s], [hx + 10, hy + 460], [hx - 20, hy + 150]], 90, MUSTARD, 34);
  armTube([[X - 8 * s, hcY + 20 * s], [X - 200, hcY + 440], [X - 190, hcY + 640]], 90, MUSTARD, 33);
  openHand(hx - 10, hy, 128, 0.04 * Math.sin(t * 7));
}
function shotB(t) {
  const a = t - K.row2, z = kf(t, [[K.row2, 1.0], [K.s3, 1.12]], lin);
  cam(z, 480, 900, () => {
    stuck(t, { twitch: t > K.row2 + 0.7 && t < K.row2 + 0.95, mouth: t > K.row2 + 0.95 && t < K.row2 + 1.15 ? 'wobble' : 'grin', eyes: 'dot', lid: 0.1, handY: 620 });
    sweatAt(655, 560, K.row2 + 0.5, t, 26, 360, 1.2);
  });
}
// ---------- SHOT C · row 3 "I do this EVERY week.": eyes slide to camera, the hand drops 2 cm and he catches it ----------
function shotC(t) {
  const z = kf(t, [[K.s3, 1.22], [K.cat, 1.38]], lin), look = kf(t, [[K.s3, 0.9], [K.s3 + 0.5, 0.9], [K.s3 + 0.9, 0]], eio);
  const hy = t < K.s3 + 1.2 ? 640 : t < K.s3 + 1.45 ? lerp(640, 700, eio(seg(t, K.s3 + 1.2, K.s3 + 1.45))) : lerp(700, 635, eo(seg(t, K.s3 + 1.45, K.s3 + 1.6)));
  cam(z, 480, 940, () => {
    stuck(t, { eyes: 'dot', lid: 0.3, brow: 'flat', mouth: mouthT('s3', t, 'small', 'line', 9), look, handY: hy });
    sweatAt(655, 560, K.s3 - 1.0, t, 26, 360, 1.5);
  });
}

// ---------- SHOT D/E · Snuggles on the mailboxes like a sniper ----------
function mailWorld(t, o = {}) {
  lobbyBG({ floorY: 1480 });
  mailboxes(60, 770, 4, 3, 232, 130);
  // tiny scene far below: Steve still waving, the couple still hugging
  const sw = Math.sin(t * 13);
  person(790, 1478, 3.6, { ...WOMAN, seed: 60, armsFront: true, armL: [[-5, 60], [4, 64], [12, 56]], armR: [[5, 60], [14, 66], [24, 56]], pose: { eyes: 'happy', mouth: 'smile' } });
  person(848, 1478, 3.8, { ...STRANGER, seed: 70, armsFront: true, armL: [[-6, 60], [-18, 64], [-26, 56]], armR: [[6, 60], [-4, 66], [-18, 54]], pose: { eyes: 'happy', mouth: 'grin' } });
  steve(300, 1478, 3.4, { eyes: 'dot', lid: 0.3, brow: 'flat', mouth: 'line', legPts: [[[-3, 38], [-4, 20], [-4, 4], [-1, 0]], [[3, 38], [4, 20], [4, 4], [1, 0]]], fx: [] }, 0, 0, false);
  armTube([[300 + 27, 1478 - 204], [380 + 8 * sw, 1100], [368 + 24 * sw, 1050 + 10 * Math.abs(sw)]], 26, MUSTARD, 34);
  const tail = 0.6 * Math.sin(t * 3) + (o.flick ? 1.2 * Math.sin(Math.max(0, t - o.flick) * 16) * Math.exp(-(t - o.flick) * 5) * (t > o.flick ? 1 : 0) : 0);
  snug(540, 790, 8.2, { eyes: 'dot', lid: o.lid ?? 0.45, mouth: 'line', tail, tilt: o.tilt ?? 0, fx: [] });
}
function shotD(t) {   // wide on the cat: slow push-in
  cam(kf(t, [[K.cat, 1.0], [K.cat2, 1.25]], lin), 540, 900, () => mailWorld(t, { lid: kf(t, [[K.cat, 0.5], [K.cat2, 0.35]], lin) }));
}
function shotE(t) {   // tight on the narrowed eyes; one ear turns (head tilt), tail flick
  const z = kf(t, [[K.cat2, 2.2], [K.s5 ? K.hair : K.hair, 2.7]], lin), tilt = t > K.cat2 + 0.6 ? 7 * eb(seg(t, K.cat2 + 0.6, K.cat2 + 0.8)) * (1 - 0.6 * seg(t, K.cat2 + 1.3, K.cat2 + 1.6)) : 0;
  cam(z, 540, 720, () => mailWorld(t, { lid: kf(t, [[K.cat2, 0.35], [K.hair, 0.15]], lin), tilt, flick: K.cat2 + 0.6 }));
}

// ---------- SHOT F · row 5 medium: the wave turns into a hair fix, the cowlick springs back ----------
function shotF(t) {
  const s = 14, hcY = 830, X = 520, Y = hcY + 80 * s, a = t - K.hair;
  const toHair = eio(seg(t, LN.s5.start, LN.s5.start + 0.45)), away = eio(seg(t, K.hair + 1.95, K.hair + 2.3));
  const stroke = Math.sin((t - LN.s5.start) * 14) * (1 - away) * toHair, pop = t > K.hair + 2.25 ? eb(seg(t, K.hair + 2.25, K.hair + 2.6)) : 0;
  const z = kf(t, [[K.hair, 1.0], [K.str, 1.14]], lin);
  cam(z, 540, 960, () => {
    lobbyBG({ floorY: 1480 }); mailboxes(40, 520, 3, 2); elevator(820, 560, 230, 800, 0, '4', { dispW: 160 });
    for (const [px, o] of [[880, { ...STRANGER, seed: 70 }], [1004, { ...WOMAN, seed: 60 }]]) person(px, 1480, 6.6, { ...o, armsFront: true, armL: [[-6, 60], [-10, 48], [-11, 40]], armR: [[6, 60], [10, 48], [11, 40]], pose: { eyes: 'dot', mouth: t > K.hair + 1.2 ? 'small' : 'line', brow: 'worried', look: -0.9 } });
    steve(X, Y, s, { eyes: 'dot', lid: 0.25, brow: 'flat', mouth: mouthT('s5', t, 'small', 'smirk', 9), look: 0.5, legPts: [], fx: [], tilt: 2 * toHair }, 0, 0, false);
    // cowlick: sprung tuft on top of the head
    const tx = X - 30, ty = hcY - 15.6 * s, k = pop > 0 ? pop : 0, hp = spen(NOW_(), 91, 6);
    if (t > K.hair + 2.25) { const h = 150 * k; quad([[tx - 26, ty + 10], [tx - 6, ty - h], [tx + 4, ty - h * 0.55], [tx + 30, ty - h * 0.95], [tx + 32, ty + 10]], '#2b2220', hp, 6); }
    const hairY = hcY - 15 * s;
    armTube([[X - 8 * s, Y - 60 * s], ...leftHang(X, Y, s).slice(1)], 56, MUSTARD, 33);
    const wave = 1 - toHair;
    const hnd = [lerp(X + 215 + 30 * Math.sin(t * 13) * wave, X + 40 + 70 * stroke, toHair), lerp(hairY - 130, hairY + 10 - 25 * Math.abs(stroke), toHair)];
    const hnd2 = [lerp(hnd[0], X + 360, away), lerp(hnd[1], hcY - 330, away)];
    armTube([[X + 8 * s, Y - 60 * s], [lerp(X + 250, X + 215, toHair), lerp(hcY + 40, hcY - 90, toHair)], hnd2], 62, MUSTARD, 34);
    if (toHair * (1 - away) > 0.5) hand(hnd2[0], hnd2[1], 56, 0, SK, 72); else openHand(hnd2[0], hnd2[1], 90 - 30 * toHair, 0.3 * Math.sin(t * 13) * wave);
    if (t > LN.s5.start + 1.2) sweatAt(X + 175, hcY - 140, LN.s5.start + 1.2, t, 20, 200, 1.0);
  });
}

// ---------- wide lobby (still-2 layout) ----------
function wideBG(open, disp = '4', neigh = null) {
  lobbyBG({ floorY: 1470 }); doorEx(30, 500, 210, 970); mailboxes(300, 640, 3, 2);
  elevatorN(560, 520, 330, 850, open, disp, { dispW: 170 }, neigh);
}
const LEG_UP = [[3, 38], [11, 30], [3, 17], [8, 11]], LEG_DN = [[3, 38], [4, 20], [4, 4], [1, 0]];
const lerpPts = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
function couple(t, back = 0, face = 'dot', hug = 0) {   // back 0..1 steps away from Steve
  const bk = 38 * back;
  person(800 + bk, 1470, 7.2, { ...STRANGER, seed: 80, legs: stance, armsFront: true, armL: [[-6, 60], [lerp(-8, -15, back), 62], [lerp(-6, -17, back), lerp(60, 78, back)]], armR: [[6, 60], [10, 48], [11, 38]], pose: { eyes: face, mouth: back > 0.3 ? 'O' : 'small', brow: 'worried', look: -0.9 } });
  person(950 + bk, 1470, 6.8, { ...WOMAN, seed: 90, legs: stance, armsFront: true, armL: [[-5, 60], [-14, 62], [lerp(-8, -14, back), lerp(60, 78, back)]], armR: [[5, 60], [9, 48], [10, 38]], pose: { eyes: face, mouth: back > 0.3 ? 'small' : 'line', brow: 'worried', look: -0.9 } });
}
// ---------- SHOT G · row 6 wide: the side stretch (left arm over his head), knees creak ----------
function shotG(t) {
  const s = 10.5, X = 330, a = t - K.str, lean = Math.sin(clamp01(a / 1.6) * Math.PI) * 0.2 + 0.03 * Math.sin(t * 2), crouch = 14 * (Math.exp(-Math.abs(t - (K.str + 0.95)) * 12) + Math.exp(-Math.abs(t - (K.str + 1.35)) * 12));
  const z = kf(t, [[K.str, 1.0], [K.oth, 1.08]], lin), Y = 1432 + crouch * 0.4;
  cam(z, 540, 960, () => {
    wideBG(0, '4'); couple(t, 0, 'dot');
    shadowAt(X, 1472, 120);
    ctx.save(); ctx.translate(X, 1432); ctx.rotate(lean); ctx.translate(-X, -1432);
    steve(X, Y, s, { eyes: 'dot', lid: 0.2, brow: 'flat', mouth: mouthT('s6', t, 'smile', 'smile', 8), look: 0.6, fx: [], legPts: [[[-3, 38], [-8 - crouch * 0.1, 22], [-4, 4], [-1, 0]], [[3, 38], [8 + crouch * 0.1, 22], [4, 4], [1, 0]]], tilt: 6 * Math.sin(clamp01(a / 1.6) * Math.PI) }, 0, 0, false);
    const sh = [X - 8 * s, Y - 60 * s];
    armTube([sh, [X - 16 * s, Y - 92 * s], [X + 2 * s, Y - 122 * s]], 46, MUSTARD, 33); hand(X + 2 * s, Y - 124 * s, 32, 0, SK, 71);
    armTube([[X + 8 * s, Y - 60 * s], [X + 22 * s, Y - 50 * s], [X + 9 * s, Y - 41 * s]], 46, MUSTARD, 34); hand(X + 9 * s, Y - 40 * s, 32, 0, SK, 72);
    ctx.restore();
    if (t > K.str + 0.8 && t < K.str + 1.6) { arcs(X + 100, 1100, 60, -0.6, 0.6, 1, 'rgba(42,34,48,0.55)', 7); }
  });
}
// ---------- SHOT H · row 6b: the right arm shoots up in two jerks, tiptoe, one leg lifts; the couple steps back ----------
function shotH(t) {
  const s = 10.5, X = 250, a = t - K.oth, up = a < 0.25 ? 0 : a < 0.55 ? 0.55 * eo(seg(a, 0.25, 0.55)) : a < 1.1 ? 0.55 : a < 1.4 ? lerp(0.55, 1, eo(seg(a, 1.1, 1.4))) : 1;
  const lift = eio(seg(a, 0.2, 0.9)) * 0.9 + 0.1 * Math.sin(a * 9) * (a > 1.4 ? 1 : 0), toe = 28 * eio(seg(a, 0.15, 0.7)) + 16 * (a > 1.1 ? eo(seg(a, 1.1, 1.4)) : 0);
  const back = eo(seg(a, 0.5, 1.5)), Y = 1432 - toe;
  const z = kf(t, [[K.oth, 1.0], [K.el, 1.12]], lin), fx = kf(t, [[K.oth, 500], [K.el, 400]], lin);
  cam(z, fx, 1000, () => {
    wideBG(t > K.el - 1.0 ? lerp(1, 0.55, eio(seg(t, K.el - 1.0, K.el - 0.1))) : 1, '4', () => person(725, 1360, 7.4, { ...NEIGH, seed: 34, armsFront: true, pose: { eyes: 'dot', mouth: 'line', look: -0.3 } }));
    couple(t, back, 'wide');
    shadowAt(X, 1472, 120 - toe);
    steve(X, Y, s, { eyes: 'wide', brow: 'worried', mouth: talking('s6b', t) ? (chat(t, 8) ? 'strain' : 'O') : 'strain', look: 0.9, fx: ['sweat'], legPts: [[[-3, 38], [-4, 20], [-4, 4], [-1, 0]], lerpPts(LEG_DN, LEG_UP, lift)] }, 0, 0, false);
    armTube([[X - 8 * s, Y - 60 * s], [75, Y - 450 + 20], [165, Y - 372]], 44, MUSTARD, 33); hand(165, Y - 370, 33, 0, SK, 71);
    const ex = lerp(X + 8 * s + 130, 424 + 0, up), ey = lerp(Y - 40 * s, 440 - toe * 0.2 + (Y - 1432 + 0) * 0, up);
    armTube([[X + 8 * s, Y - 60 * s], [lerp(X + 20 * s, 455, up), lerp(Y - 50 * s, 700, up)], [lerp(X + 12 * s, 425, up), lerp(Y - 38 * s, 470 - toe, up)]], 46, MUSTARD, 34);
    hand(lerp(X + 12 * s, 424, up), lerp(Y - 38 * s, 440 - toe, up), 36, 0, SK, 72);
    if (up > 0.5) arcs(424, 450 - toe, 85, -2.6, -1.2, 2, 'rgba(42,34,48,0.65)', 7);
  });
}

// ---------- SHOT I · row 7a: the doors are closing; the neighbour sees the raised arm, slaps the button; DING ----------
function elevCloseup(t, open, o = {}) {
  const x0 = 400, y0 = 560, w = 480, h = 900, fl = 1560;
  lobbyBG({ floorY: fl });
  const ding = o.ding || 0;
  const slap = o.slap ?? 0, beck = o.beck ?? 0;
  const pN = { ...NEIGH, seed: 34, armsFront: true, legs: stance, pose: { eyes: o.eyes || 'dot', mouth: o.mouth || 'line', brow: o.brow || 'flat', look: -0.7 },
    armL: [[-6, 60], [-12, 50], [-14, 42]],
    armR: o.beckon ? [[6, 60], [22, 66 + 6 * Math.sin(t * 14)], [28, 84 + 4 * Math.sin(t * 14)]] : [[6, 60], [lerp(11, 22, slap), lerp(48, 56, slap)], [lerp(12, 34.8, slap), lerp(38, 51.8, slap)]] };
  const r = elevatorN(x0, y0, w, h, open, ding > 0 ? '4' : '4', { dispW: 200 }, () => {
    ctx.fillStyle = '#efe2b8'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = '#b8aa86'; ctx.fillRect(x0, y0 + h - 100, w, 100);
    person(640, 1440, 8.4, pN);
  });
  // button panel
  const p = spen(NOW_(), 62, 6); quad(roundPoly([[925, 900], [1010, 900], [1010, 1120], [925, 1120]], 14), '#7d8594', p, 6);
  ctx.fillStyle = ding > 0 && ding < 0.5 ? '#ffd84a' : '#c8d0dc'; ctx.beginPath(); ctx.arc(967, 1000, 24, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  if (ding > 0 && ding < 0.6) { text('DING!', 880, 800 - 40 * ding, 74, '#ffd84a', 'Fredoka', 0.1); }
  // Steve in the foreground left, arm still up
  const sx = 195, s = 8.2, Y = 1470;
  steve(sx, Y, s, { eyes: 'dot', lid: 0.25, brow: 'worried', mouth: 'line', look: 0.9, fx: [], legPts: stance }, 0, 0, false);
  armTube([[sx - 8 * s, Y - 60 * s], leftHang(sx, Y, s)[1], leftHang(sx, Y, s)[2]], 44, MUSTARD, 33);
  armTube([[sx + 8 * s, Y - 60 * s], [sx + 20 * s, Y - 90 * s], [sx + 18 * s, Y - 120 * s]], 44, MUSTARD, 34); hand(sx + 18 * s, Y - 123 * s, 34, 0, SK, 72);
}
function shotI(t) {
  const a = t - K.el, open = kf(t, [[K.el, 0.5], [K.ding - 0.45, 0.14], [K.ding - 0.2, 0.14], [K.ding, 0.14]], eio);
  const slap = eo(seg(t, K.ding - 0.55, K.ding - 0.25)), z = kf(t, [[K.el, 1.0], [K.ding, 1.1]], lin);
  cam(z, 540, 960, () => elevCloseup(t, open, { slap, eyes: t > K.el + 0.4 ? 'wide' : 'dot', brow: t > K.el + 0.4 ? 'raised' : 'flat', mouth: t > K.ding - 0.55 ? 'grin' : 'line' }),
    ...shake(t, decay(t, K.ding, 7, 7)));
  if (t > K.el + 0.4 && t < K.el + 0.9) text('!', 650, 520, 120, '#ffd84a', 'Fredoka', 0.15);
}
// ---------- SHOT J · row 7b: DING, the doors slide back open; the neighbour waves him in, helpful ----------
function shotJ(t) {
  const a = t - K.ding, open = eo(seg(t, K.ding + 0.05, K.ding + 0.7)) * 0.8 + 0.14 * (1 - eo(seg(t, K.ding + 0.05, K.ding + 0.7)));
  const z = kf(t, [[K.ding, 1.0], [K.dart, 1.06]], lin);
  cam(z, 540, 960, () => elevCloseup(t, open, { ding: a, beckon: a > 0.6, eyes: 'happy', brow: 'raised', mouth: 'grin', slap: 1 }));
}

// ---------- SHOT K · row 8: close-up, arm still up, two eye darts, then a hold ----------
function shotK(t) {
  const a = t - K.dart, look = a < 0.2 ? 0.1 : a < 0.35 ? lerp(0.1, 0.95, seg(a, 0.2, 0.35)) : a < 0.6 ? 0.95 : a < 0.75 ? lerp(0.95, -0.95, seg(a, 0.6, 0.75)) : a < 1.0 ? -0.95 : a < 1.12 ? lerp(-0.95, 0.9, seg(a, 1.0, 1.12)) : 0.9;
  const z = kf(t, [[K.dart, 1.0], [K.punch, 1.12]], lin);
  cam(z, 480, 900, () => {
    stuck(t, { eyes: 'dot', lid: 0.15, brow: 'worried', mouth: 'line', look, handY: 600 });
    sweatAt(655, 540, K.dart - 0.2, t, 24, 330, 1.4);
  });
}

// ---------- SHOT L · row 9 PUNCH (= approved still 3): arm down, tie straightened, steps into the car; 4 -> R; doors close on his flat face ----------
function shotL(t) {
  const a = t - K.punch, x0 = 60, y0 = 520, w = 960, h = 1020;
  const ce = Math.min(LN.s9.end + 0.2, K.btn - 0.6), close = eio(seg(t, ce, ce + 0.5)), open = 0.55 * (1 - close);
  cam(1.22, 540, 900, () => {
  lobbyBG({ floorY: 1560 });
  const { dx, dy } = elevator(x0, y0, w, h, 0, '', { dispW: 300 });
  ctx.fillStyle = '#efe2b8'; ctx.fillRect(x0, y0, w, h); ctx.fillStyle = '#b8aa86'; ctx.fillRect(x0, y0 + h - 110, w, 110);
  spen(0.1, 57, 6).line([[x0, y0 + h - 110], [x0 + w, y0 + h - 110]], 7, '#8a7d5c'); spen(0.1, 58, 9).line([[x0 + 40, y0 + 560], [x0 + w - 40, y0 + 560]], 10, '#aab2bf');
  const step = eio(seg(t, K.punch + 0.85, K.punch + 1.2)), s = lerp(12.0, 12.5, step), hcY = lerp(850, 880, step), X = 540, Y = hcY + 80 * s;
  const down = eio(seg(t, K.punch, K.punch + 0.4)), tieK = seg(t, K.punch + 0.4, K.punch + 1.0);
  person(850, 1500, 7.0, { ...NEIGH, seed: 34, armsFront: true, pose: { eyes: 'dot', mouth: 'smile', look: -0.4 } });
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  steve(X, Y, s, { eyes: 'dot', lid: 0.38, brow: 'flat', mouth: mouthT('s9', t, 'small', 'line', 8), look: 0, legPts: [], fx: [] }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], [405, 1330], [395, 1480]], 50, MUSTARD, 33);
  const tx = 560 + 18 * Math.sin(tieK * Math.PI * 3), ty = 1275 + 6 * Math.sin(tieK * Math.PI * 3);
  const raise = 1 - down;   // the arm comes down from the wave to the tie
  const sx2 = X + 8 * s, sy2 = Y - 60 * s, hx = lerp(tx, 660 + 40, raise), hy2 = lerp(ty, 560, raise), ex = lerp(655, 700, raise), ey = lerp(1290, 900, raise);
  armTube([[sx2, sy2], [ex, ey], [hx, hy2]], 50, MUSTARD, 34); hand(hx, hy2, 34, 0, SK, 72);
  ctx.restore();
  const p = spen(NOW_(), 56, 7), pw = (w / 2) * (1 - open);
  for (const [xl, xr] of [[x0, x0 + pw], [x0 + w - pw, x0 + w]]) {
    if (pw < 4) continue;
    quad([[xl, y0], [xr, y0], [xr, y0 + h], [xl, y0 + h]], '#bcc3cf', p, 7);
    for (let i = 1; i < 4; i++) { const lx = xl + (xr - xl) * i / 4; p.line([[lx, y0 + 20], [lx, y0 + h - 20]], 3, 'rgba(120,130,150,0.45)'); }
  }
  p.line([[x0, y0 + h], [x0 + w, y0 + h]], 12, '#6b7280');
  const flip = t >= K.punch + 0.95, k = flip ? eb(seg(t, K.punch + 0.95, K.punch + 1.2)) : 0;
  const bx = dx - 10, by = dy + 32;
  quad(roundPoly([[bx - 230, by - 75], [bx + 230, by - 75], [bx + 230, by + 75], [bx - 230, by + 75]], 20), '#1a1620', spen(NOW_(), 59, 6), 8);
  text('4', bx - 130, by + 6, 120, flip ? '#7a4a40' : '#ff5a3a');
  ctx.fillStyle = '#7a4a40'; ctx.beginPath(); ctx.moveTo(bx - 50, by - 36); ctx.lineTo(bx - 50, by + 44); ctx.lineTo(bx + 20, by + 4); ctx.closePath(); ctx.fill();
  text('R', bx + 130, by + 6, 120 * (flip ? 0.9 + 0.1 * k : 1), flip ? '#ff5a3a' : '#7a4a40');
  });
}

// ---------- SHOT M · BUTTON: inside the car, the neighbour waves at someone in the lobby, Steve waves too by reflex; cut to frame 1 ----------
function shotM(t) {
  const a = t - K.btn, x0 = 270, y0 = 560, w = 540, h = 840;
  const open = 0.9 * (1 - eio(seg(t, K.btn + 0.5, K.btn + 1.5)));
  ctx.fillStyle = '#efe2b8'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#b8aa86'; ctx.fillRect(0, 1480, W, 440);
  const wp = spen(NOW_(), 58, 8); wp.line([[0, 1000], [W, 1000]], 10, '#aab2bf');
  // the door gap: lobby beyond
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); lobbyBG({ floorY: 1300 }); ctx.restore();
  const waveL = Math.sin(t * 12);
  person(560, 1296, 4.6, { ...STRANGER, seed: 70, armsFront: true, armL: [[-6, 60], [-8, 48], [-9, 38]], armR: [[6, 60], [18, 70 + 3 * waveL], [24, 86 + 4 * waveL]], pose: { eyes: 'happy', mouth: 'grin' } });
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  const p = spen(NOW_(), 56, 7), pw = (w / 2) * (1 - open);
  for (const [xl, xr] of [[x0, x0 + pw], [x0 + w - pw, x0 + w]]) {
    if (pw < 4) continue; quad([[xl, y0], [xr, y0], [xr, y0 + h], [xl, y0 + h]], '#bcc3cf', p, 7);
    for (let i = 1; i < 4; i++) { const lx = xl + (xr - xl) * i / 4; p.line([[lx, y0 + 20], [lx, y0 + h - 20]], 3, 'rgba(120,130,150,0.45)'); }
  }
  ctx.restore();
  quad(roundPoly([[x0 - 22, y0 - 22], [x0 + w + 22, y0 - 22], [x0 + w + 22, y0 + h], [x0 - 22, y0 + h]], 10), 'rgba(0,0,0,0)', p, 12);
  // neighbour (right) waves at the lobby; Steve (left) flat, then the reflex
  const nw = Math.sin(t * 12);
  person(830, 1560, 9.0, { ...NEIGH, seed: 34, armsFront: true, legs: stance, armL: [[-6, 60], [-12, 50], [-14, 42]], armR: [[6, 60], [22, 70 + 4 * nw], [28, 90 + 5 * nw]], pose: { eyes: 'happy', mouth: 'grin', brow: 'raised', look: -0.8 } });
  const reflex = eo(seg(t, K.btn + 1.0, K.btn + 1.3)), realize = t > K.btn + 1.45, s = 11.5, X = 290, Y = 1590;
  steve(X, Y, s, { eyes: realize ? 'wide' : 'dot', lid: realize ? 0 : 0.35, brow: realize ? 'worried' : 'flat', mouth: realize ? 'O' : 'line', look: -0.1, fx: realize ? ['sweat'] : [], legPts: stance }, 0, 0, false);
  armTube([[X - 8 * s, Y - 60 * s], leftHang(X, Y, s)[1], leftHang(X, Y, s)[2]], 50, MUSTARD, 33);
  const hx = lerp(X + 11.5 * s, X + 30 * s + (realize ? 0 : 20 * Math.sin(t * 12)), reflex), hy = lerp(Y - 37.5 * s, Y - 118 * s, reflex);
  armTube([[X + 8 * s, Y - 60 * s], [lerp(X + 11.2 * s, X + 24 * s, reflex), lerp(Y - 48 * s, Y - 84 * s, reflex)], [hx, hy]], 50, MUSTARD, 34);
  if (reflex > 0.4) openHand(hx, hy - 10, 70, 0.3 * Math.sin(t * 12) * (realize ? 0.2 : 1)); else hand(hx, hy, 40, 0, SK, 72);
}

// ---------- the shots ----------
const SHOTS = [];
function defineShots() {
  SHOTS.length = 0;
  SHOTS.push(
    [0, t => { const z = kf(t, [[0, 1.0], [K.row2, 1.1]], lin); cam(z, 540, 960, () => hook(t), ...shake(t, decay(t, K.hug, 12, 8))); }],
    [K.row2, shotB], [K.s3, shotC], [K.cat, shotD], [K.cat2, shotE], [K.hair, shotF], [K.str, shotG], [K.oth, shotH],
    [K.el, shotI], [K.ding, shotJ], [K.dart, shotK], [K.punch, shotL], [K.btn, shotM],
    [DUR - 0.3, t => { SHOTS[0][1](0.0); }],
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
  title(['POV: you waved back.', "It wasn't for you."]);
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(t));
  const cap = captions(t); window.__texts = cap ? [cap] : [];
}
window.SHOTSTARTS = null; window.render = render; window.TEXTS = t => { render(t); return window.__texts; };
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  TL = await (await fetch('voice/film_timeline.json')).json();
  LN = Object.fromEntries(TL.lines.map(l => [l.id, l])); K = TL.k;
  window.DUR = DUR = TL.total;
  for (const id of Object.keys(CAPS)) CHUNKS[id] = chunks(id);
  defineShots(); window.SHOTSTARTS = SHOTS.map(s => s[0]); render(0); window.READY = true;
})();
