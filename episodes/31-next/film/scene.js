// UNIT 4B · Tập 22 "Phone on the Face" — FULL FILM 26 s. Overhead bed world (head upright); shots in SHOTS. Timings from voice/film_timeline.json.
import { paper, panel, boilFrame } from './flat.js';
import { ease } from './lib/motion.js';
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, lerp, clamp01, seg, hash, text, strokedText, title, glowBlob, quad, roundPoly, ellipsePts, armTube, steve, snug, hand } from './flat.js';
import { capText, tint, glow, burst, PL_Y } from './props.js';
import { tag } from './extras.js';

let TL = null, DUR = 26, LN = {};
const eo = ease.out, eio = ease.inOut, ei = k => k * k * k;
const kf = (t, ks, ez = eio) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) return lerp(ks[i][1], ks[i + 1][1], ez(seg(t, ks[i][0], ks[i + 1][0]))); return ks[ks.length - 1][1]; };
const lin = k => k;
function cam(zoom, fx, fy, fn, dx = 0, dy = 0) { ctx.save(); ctx.translate(540 + dx, 960 + dy); ctx.scale(zoom, zoom); ctx.translate(-fx, -fy); fn(); ctx.restore(); }
const shake = (t, amp, hz = 31) => [amp * Math.sin(t * hz * 1.3), amp * Math.cos(t * hz)];
const decay = (t, t0, amp, rate = 8) => (t >= t0 ? amp * Math.exp(-(t - t0) * rate) : 0);
const talking = (id, t) => { const l = LN[id]; return !!l && t >= l.start && t <= l.end; };
const chat = (t, hz = 10) => Math.floor(t * hz) % 2 === 0;
const mouthT = (id, t, open = 'small', hz = 10) => talking(id, t) ? (chat(t, hz) ? open : 'line') : 'line';

// ---------- key times ----------
const T_SMACK = 1.02, T_B = 1.5, T_PEEL = 2.9, T_C = 3.3, T_D = 4.5, T_D2 = 6.0, T_TICK42 = 7.95, T_E1 = 8.3, T_E2 = 10.3, T_F = 11.6, T_DROP = 11.78, T_HIT = 12.14, T_LAND = 12.62,
  T_G = 13.3, T_BULB = 14.7, T_H = 15.2, T_TAPE = 15.95, T_I = 16.9, T_J = 18.5, T_K = 19.9, T_SETTLE = 20.55, T_PUNCH = 20.7, T_L = 21.5, T_M = 23.2, T_TICK44 = 24.4, T_LOOP = 25.7;

// ---------- captions ----------
const CAPS = { s1: ['One more VIDEO.', ['video']], s2: ['…OW. Every night.', ['ow']], s3: ['Gravity, forty-one. Steve, ZERO.', ['zero']], s4: ['Arms HIGHER.', ['higher']],
  s5b: ['…Okay. Plan B.', ['b']], s6: ['ENGINEERING.', ['engineering']], s9: ['…Worth it.', ['worth']] };
const HOLD = { s9: 0.6, s6: 0.4 };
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

// ---------- world ----------
const X = 470, HC = 800, S = 20, Y0 = HC + 80 * S, SHY = HC + 400;   // face centre (X,HC), shoulders at y SHY
const REST = [X, HC + 270, 1.2, 0.05], PRE = [260, 610, 0.9, -0.12];
const LAMP_B = [120, 430], LAMP_REST = [100, 545];
function phone(cx, cy, sc, rot, screen) {
  const w = 230 * sc, h = 400 * sc; ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); const p = spen(0.1, 77, 6);
  quad(roundPoly([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], 40 * sc), '#1b1b22', p, 8);
  ctx.fillStyle = screen; ctx.beginPath(); ctx.roundRect(-w / 2 + 16 * sc, -h / 2 + 22 * sc, w - 32 * sc, h - 44 * sc, 26 * sc); ctx.fill();
  if (screen !== '#0b0d12') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-w * 0.12, -h * 0.08); ctx.lineTo(-w * 0.12, h * 0.08); ctx.lineTo(w * 0.14, 0); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function tape(cx, cy, sc, rot, ys) {
  ctx.fillStyle = 'rgba(235,225,190,0.97)'; for (const yy of ys) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.translate(0, yy * sc); ctx.fillRect(-130 * sc, -20, 260 * sc, 40); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(-130 * sc, -20, 260 * sc, 40); ctx.restore(); }
}
function lamp(hx, hy) {
  const p = spen(0.1, 31, 10); ctx.fillStyle = '#555c6e'; ctx.fillRect(LAMP_B[0] - 40, 396, 80, 90); spen(0.1, 33, 6).line([[LAMP_B[0] - 40, 486], [LAMP_B[0] + 40, 486]], 7, INK);
  const jx = lerp(LAMP_B[0], hx, 0.4), jy = Math.min(LAMP_B[1], hy) - 190;
  p.line([LAMP_B, [jx, jy], [hx, hy - 30]], 16, '#3a3f4e');
  ctx.fillStyle = '#9aa1b5'; for (const [x, y] of [LAMP_B, [jx, jy]]) { ctx.beginPath(); ctx.arc(x, y, 20, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke(); }
  quad([[hx - 40, hy - 30], [hx + 40, hy - 30], [hx + 80, hy + 40], [hx - 80, hy + 40]], '#ffd84a', p, 8);
}
function bedBG() {
  ctx.fillStyle = '#46557a'; ctx.fillRect(-2500, -2500, 6000, 2850);
  ctx.fillStyle = '#7a5a44'; ctx.fillRect(-2500, 350, 6000, 90); spen(0.1, 6, 8).line([[-2500, 440], [3500, 440]], 9, INK);
  ctx.fillStyle = '#8fa8d8'; ctx.fillRect(-2500, 440, 6000, 3000);
  for (let y = 1120; y < 2000; y += 90) spen(0.1, 8 + y, 5).line([[-300, y], [1400, y + 18]], 5, 'rgba(60,80,130,0.35)');
  const p = spen(0.1, 7, 8); quad(roundPoly([[130, 470], [950, 470], [980, 1500], [100, 1500]], 70), '#f4f0ea', p, 8);
}
function blanket(t, o = {}) {
  ctx.fillStyle = '#5f7fb8'; ctx.fillRect(-2500, 1420, 6000, 500); spen(0.1, 12, 8).line([[-2500, 1420], [3500, 1420]], 10, INK);
  for (const dx of [-420, 420]) spen(0.1, 15 + dx, 5).line([[X + dx, 1500], [X + dx + 20, 1900]], 5, 'rgba(30,45,90,0.35)');
  ctx.fillStyle = '#2c2a3a'; ctx.fillRect(-2500, 1900, 6000, 2500); spen(0.1, 13, 8).line([[-2500, 1900], [3500, 1900]], 9, INK);
}
function arm(side, hand_, o = {}) {   // side -1 left / +1 right of the screen; hand_ = [x,y]; out = elbow push outward
  const sh = [X + side * 160, SHY], mid = [(sh[0] + hand_[0]) / 2 + side * (o.out ?? 130), (sh[1] + hand_[1]) / 2 + (o.dy ?? 70)];
  armTube([sh, mid, hand_], 54, MUSTARD, side < 0 ? 33 : 34); hand(hand_[0], hand_[1], o.r ?? 44, 0, SK, side < 0 ? 71 : 72);
  if (o.thumb) { const r = o.r ?? 44; quad(roundPoly([[hand_[0] - r * 0.38, hand_[1] - r * 0.4], [hand_[0] + r * 0.38, hand_[1] - r * 0.4], [hand_[0] + r * 0.38, hand_[1] - r * 2.2], [hand_[0] - r * 0.38, hand_[1] - r * 2.2]], r * 0.3), SK, spen(0.1, 73, 6), 6); }
}
function stv(pose) { steve(X, Y0, S, { legPts: [], fx: [], ...pose }, 0, 0, false); }
function bulb(x, y, k) {
  if (k <= 0) return; const s = k < 1 ? 1 + 0.4 * Math.sin(k * Math.PI) : 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  burst(0, 0, 70, 110, 10, '#ffd84a'); ctx.fillStyle = '#ffe66e'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -4, 54, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9aa1b5'; ctx.fillRect(-26, 46, 52, 34); ctx.strokeRect(-26, 46, 52, 34); ctx.restore();
}
function cat(t, o = {}) {   // Snuggles at the foot of the bed, acts like a cat
  const fl = o.flick ? Math.sin(clamp01((t - o.flick) / 0.5) * Math.PI) : 0;
  snug(X + 60, 1885, 12, { eyes: 'dot', lid: 0.45, mouth: 'line', tail: o.flick ? 1.0 * fl : 0.12 * Math.sin(t * 1.5), fx: [] });
}
const phoneGlow = (x, y, r = 420, a = 0.3) => glow(x, y, r, '150,190,255', a);
// scene params: o.phone [x,y,sc,rot,screen] | null ; o.lampH [x,y] ; o.tape ; o.armL, o.armR : {h:[x,y], ...} | null ; o.behind (arms behind head) ; o.pose
function bedScene(t, o = {}) {
  bedBG(); lamp(...(o.lampH || LAMP_REST));
  if (o.behindArms) { for (const sd of [-1, 1]) arm(sd, [X + sd * (250 + (o.bh ?? 0)), HC - 40], { out: 190, dy: -60 }); }
  ctx.save(); ctx.translate(0, o.sigh || 0); stv(o.pose || {}); ctx.restore();
  if (o.armL) arm(-1, o.armL.h, o.armL); if (o.armR) arm(1, o.armR.h, o.armR);
  blanket(t);
  if (o.cat) cat(t, o.cat);
  if (o.face) o.face();
  if (o.phone) { const [px, py, sc, rot, scr] = o.phone; if (o.tapeOn) tape(px, py, sc, rot, [-150, 150]); phone(px, py, sc, rot, scr || '#2b3a63'); if (o.tapeOn) tape(px, py, sc, rot, [-150, 150]); }
  if (o.glowP && o.phone) phoneGlow(o.phone[0], o.phone[1], o.glowP[0], o.glowP[1]);
}
const IMPRINT = () => { ctx.save(); ctx.translate(X, HC + 160); ctx.rotate(0.05); ctx.fillStyle = 'rgba(240,120,130,0.22)'; ctx.strokeStyle = 'rgba(200,80,90,0.4)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-105, -140, 210, 290, 34); ctx.fill(); ctx.stroke(); ctx.restore(); };
const BLUE = '#2b3a63', DARK = '#0b0d12';
const smackFx = (t, t0, x, y, big = 1) => {
  const a = t - t0; if (a < 0 || a > 0.55) return; const k = a < 0.1 ? lerp(1.9, 1, eo(a / 0.1)) : 1 + 0.04 * Math.sin(a * 40);
  burst(x, y, 150 * k * big, 220 * k * big, 12, '#ffd84a'); ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(k * big, k * big);
  strokedText('SMACK', 0, 0, 120, '#ff5a3a', 18); ctx.restore();
};
// score card (screen space)
function score(t, n, tickAt = null, big = false) {
  const age = tickAt != null ? t - tickAt : 9; const k = age >= 0 && age < 0.3 ? 1 + 0.12 * Math.sin(age / 0.3 * Math.PI) : 1, col = age >= 0 && age < 0.5 ? '#ff6a4a' : '#ffd84a';
  ctx.save(); ctx.translate(540, 440); ctx.scale(k, k); if (big) tag(`GRAVITY ${n} – STEVE 0`, 0, 0, 700, 120, 52, col); else tag(`GRAVITY ${n} – STEVE 0`, 0, 0, 560, 84, 38, col); ctx.restore();
}
function scoreAt(t) { return t >= T_TICK44 ? 44 : t >= T_LAND + 0.1 ? 43 : t >= T_TICK42 ? 42 : 41; }

// ---------- shots ----------
const SHOTS = [];
function defineShots() {
  SHOTS.length = 0;
  SHOTS.push(
    // A · HOOK (0-1.5): overhead, phone huge over his nose, 1:04 AM; the phone slips and SMACKs at 1.02
    [0, t => {
      const fall = seg(t, 0.78, T_SMACK), rest = t >= T_SMACK;
      const py = kf(t, [[0, HC + 70], [0.78, HC + 80], [T_SMACK, HC + 150], [T_SMACK + 0.12, HC + 195], [T_SMACK + 0.3, HC + 180], [T_SMACK + 0.5, HC + 200]], lin);
      const sc = kf(t, [[0, 1.3], [0.78, 1.3], [T_SMACK, 1.1], [1.5, 1.15]], lin), rot = rest ? 0.05 : 0.25 - 0.2 * fall + 0.03 * Math.sin(t * 14);
      const [sx, sy] = shake(t, decay(t, T_SMACK, 22, 7));
      cam(1.0, 580, 1030, () => bedScene(t, {
        pose: { eyes: rest ? 'closed' : 'wide', brow: rest ? 'flat' : 'raised', mouth: rest ? 'O' : 'small', look: 0, tilt: 1.5 * Math.sin(t * 6) },
        armL: { h: rest ? [X - 330, HC + 560] : [X - 210 + 10 * Math.sin(t * 9), HC + 200 + 12 * Math.sin(t * 7)], out: 100 },
        armR: { h: rest ? [X + 330, HC + 560] : [X + 240 + 10 * Math.sin(t * 8), HC + 200 + 10 * Math.sin(t * 6)], out: 100 },
        phone: [X + 10, py, sc, rot, BLUE], face: () => { glow(X, HC, 380, '110,160,255', 0.35); },
      }), sx, sy);
      tag('1:04 AM', 850, 505, 260, 70, 40, '#cfe0ff'); smackFx(t, T_SMACK, 540, 760);
    }],
    // B · row 2: the phone lies on his face; only his eyes show; he blinks, grumbles, starts to peel it
    [T_B, t => {
      const z = kf(t, [[T_B, 1.0], [T_C, 1.25]], lin), peel = eio(seg(t, T_PEEL, T_C + 0.1)), blink = (t > 2.25 && t < 2.33);
      const [sx, sy] = shake(t, decay(t, T_B, 6, 6));
      const ph = [lerp(REST[0], X + 470, peel), lerp(REST[1], HC + 80, peel), lerp(REST[2], 1.0, peel), lerp(REST[3], 0.6, peel), DARK];
      cam(z, X, 950, () => bedScene(t, {
        pose: { eyes: 'dot', lid: blink ? 0.95 : 0.3 + 0.1 * Math.sin(t * 3), brow: 'flat', mouth: 'line', look: 0, headDy: 0.5 * Math.sin(t * 4) },
        armL: { h: [X - 330, HC + 560] }, armR: { h: peel > 0 ? [ph[0] + 60, ph[1] + 70] : [X + 330, HC + 560], out: 60 }, phone: ph, glowP: [300, 0.25],
      }), sx, sy);
      tag('1:04 AM', 850, 505, 260, 70, 40, '#cfe0ff');
    }],
    // C · red rectangle on his face (micro-gag), eyes dead
    [T_C, t => {
      const age = t - T_C, z = kf(t, [[T_C, 1.25], [T_D, 1.4]], lin), pop = age < 0.18 ? lerp(1.25, 1, eo(age / 0.18)) : 1;
      cam(z, X, 930, () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.6, brow: 'flat', mouth: 'flat_down', look: 0.4, headDy: 0.5 * Math.sin(t * 4), tilt: 2 * Math.sin(t * 3) },
        armL: { h: [X - 330, HC + 560] }, armR: { h: [X + 360, HC + 330 + 20 * Math.sin(t * 5)], out: 60 }, phone: [X + 470, HC + 300 + 25 * Math.sin(t * 4), 0.9, 0.5, DARK],
        face: () => IMPRINT(),
      }));
    }],
    // D1 · row 3: wide overhead, Snuggles at the foot of the bed, BIG scoreboard 41-0, tail flick
    [T_D, t => {
      const age = t - T_D, z = kf(t, [[T_D, 0.66], [T_D2, 0.6]], lin), pop = age < 0.2 ? eo(age / 0.2) : 1;
      cam(z, 540, 1250, () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.55, brow: 'flat', mouth: 'line', look: 0.3, tilt: 2 * Math.sin(t * 3) },
        armL: { h: [X - 330, HC + 560] }, armR: { h: [X + 330, HC + 560] }, cat: { flick: 5.0 }, face: () => IMPRINT(),
      }));
      ctx.save(); ctx.translate(540, 440); ctx.scale(pop, pop); ctx.translate(-540, -440); score(t, 41, null, true); ctx.restore();
    }],
    // D2 · "Steve, ZERO.": push in on Steve's face, he rubs his nose; the card ticks 41 -> 42
    [T_D2, t => {
      const z = kf(t, [[T_D2, 1.15], [T_E1, 1.4]], lin), rub = 22 * Math.sin(t * 11);
      cam(z, X, 960, () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.6, brow: 'flat', mouth: talking('s3', t) ? 'line' : 'flat_down', look: 0.3, tilt: 2 * Math.sin(t * 3), headDy: 0.4 * Math.sin(t * 4) },
        armL: { h: [X - 330, HC + 560] }, armR: { h: [X + 30 + rub, HC + 120 + rub * 0.4], out: 120, dy: 20, r: 40 }, face: () => IMPRINT(),
      }));
      score(t, scoreAt(t), T_TICK42, true);
    }],
    // E1 · row 4: arms locked straight up, the phone far away, 1:19 AM, trembling
    [T_E1, t => {
      const a = seg(t, T_E1, T_E2), amp = 3 + 14 * a, jx = amp * Math.sin(t * 38), jy = amp * Math.cos(t * 31);
      const z = kf(t, [[T_E1, 0.92], [T_E2, 1.0]], lin);
      cam(z, X, 720, () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.1, brow: 'flat', mouth: talking('s4', t) ? (chat(t, 9) ? 'small' : 'line') : 'line', look: -0.2, tilt: 1.5 * Math.sin(t * 5) },
        armL: { h: [X - 120 + jx, 520 + jy], out: 70, dy: -40, r: 56 }, armR: { h: [X + 120 - jx, 520 - jy], out: 70, dy: -40, r: 56 }, phone: [X + jx * 0.5, 500 + jy * 0.5, 0.45, 0.03 * Math.sin(t * 30), BLUE],
      }));
      score(t, scoreAt(t)); tag('1:19 AM', 905, 520, 190, 60, 34, '#cfe0ff');
    }],
    // E2 · push in on the shaking arms and the tiny phone: stronger and stronger
    [T_E2, t => {
      const a = seg(t, T_E2, T_F), amp = 14 + 18 * a, jx = amp * Math.sin(t * 40), jy = amp * Math.cos(t * 33), z = kf(t, [[T_E2, 1.0], [T_F, 1.45]], eio);
      cam(z, X, kf(t, [[T_E2, 720], [T_F, 600]], eio), () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.05, brow: 'raised', mouth: 'small', look: -0.4, tilt: 3 * Math.sin(t * 9) },
        armL: { h: [X - 120 + jx, 520 + jy], out: 70, dy: -40, r: 56 }, armR: { h: [X + 120 - jx, 520 - jy], out: 70, dy: -40, r: 56 }, phone: [X + jx * 0.5, 490 + jy * 0.5, 0.45, 0.04 * Math.sin(t * 32), BLUE],
      }));
      score(t, scoreAt(t)); tag('1:19 AM', 905, 520, 190, 60, 34, '#cfe0ff'); sweatDrop(t);
    }],
    // F · row 5: the phone drops from higher, hits his EYE, bounces once, lands on his mouth; score 43
    [T_F, t => {
      const fallK = seg(t, T_DROP, T_HIT), b1 = seg(t, T_HIT, T_HIT + 0.22), b2 = seg(t, T_HIT + 0.22, T_LAND);
      let py, sc, rot, px;
      if (t < T_DROP) { px = X; py = 480; sc = 0.45; rot = 0; }
      else if (t < T_HIT) { px = lerp(X, X - 70, fallK); py = lerp(480, HC - 20, ei(fallK)); sc = lerp(0.45, 1.05, ei(fallK)); rot = 0.4 * fallK; }
      else if (t < T_HIT + 0.22) { px = lerp(X - 70, X - 20, b1); py = HC - 20 - 190 * Math.sin(b1 * Math.PI); sc = lerp(1.05, 1.3, Math.sin(b1 * Math.PI)); rot = lerp(0.4, 0.2, b1); }
      else { px = lerp(X - 20, REST[0], eio(b2)); py = lerp(HC - 20, REST[1], ei(b2)); sc = lerp(1.05, REST[2], b2); rot = lerp(0.2, 0.05, b2); }
      const hit = t >= T_HIT, [sx, sy] = shake(t, decay(t, T_HIT, 26, 7) + decay(t, T_LAND, 14, 8));
      const drop = eio(seg(t, T_DROP - 0.05, T_DROP + 0.4));
      cam(1.0, X, 900, () => bedScene(t, {
        pose: { eyes: hit && t < T_LAND + 0.4 ? 'closed' : t < T_DROP ? 'dot' : 'wide', lid: 0.1, brow: hit ? 'raised' : 'flat', mouth: hit ? 'O' : 'small', look: 0, tilt: hit ? 4 : 0 },
        armL: { h: [lerp(X - 120, X - 330, drop), lerp(520, HC + 560, drop)], out: 70, dy: -40, r: 56 }, armR: { h: [lerp(X + 120, X + 330, drop), lerp(520, HC + 560, drop)], out: 70, dy: -40, r: 56 },
        phone: [px, py, sc, rot, DARK],
      }), sx, sy);
      score(t, scoreAt(t), T_LAND + 0.1); smackFx(t, T_HIT, 400, 760, 1.25);
      if (t >= T_LAND && t < T_LAND + 0.35) smackFx(t, T_LAND, 540, 1000, 0.6);
    }],
    // G · row 5b: phone on his mouth, eyes slide to the clamp lamp on the headboard, a slow ding of an idea
    [T_G, t => {
      const look = eio(seg(t, 13.75, 14.3)), z = kf(t, [[T_G, 1.15], [T_H, 1.3]], lin), k = seg(t, T_BULB, T_BULB + 0.5);
      cam(z, kf(t, [[T_G, X], [T_H, X - 100]], lin), 940, () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.25, brow: k > 0 ? 'raised' : 'flat', mouth: 'line', look: -1.0 * look, tilt: -5 * look, headDy: 0.3 * Math.sin(t * 4) },
        armL: { h: [X - 330, HC + 560] }, armR: { h: [X + 330, HC + 560] }, phone: [REST[0], REST[1], REST[2], REST[3], DARK], glowP: [300, 0.2],
        face: () => { if (k > 0) { glow(LAMP_REST[0], LAMP_REST[1], 330, '255,220,110', 0.35 * k); } },
      }));
      if (k > 0) { const kk = eo(k); ctx.save(); ctx.translate(130, 700); ctx.scale(0.8, 0.8); bulb(0, 0, kk); ctx.restore(); }
      score(t, scoreAt(t));
    }],
    // H · row 6 build: 1:40 AM; he lifts the phone to the lamp arm and TAPES it (rip x2); hands behind the head
    [T_H, t => {
      const carry = eio(seg(t, T_H + 0.05, T_TAPE - 0.15)), lampK = eio(seg(t, T_H, T_TAPE - 0.15)), done = t >= T_TAPE - 0.1, back = eio(seg(t, 16.2, 16.8));
      const lh = [lerp(LAMP_REST[0], PRE[0], lampK), lerp(LAMP_REST[1], PRE[1], lampK)];
      const pp = done ? [lh[0], lh[1] + 90, PRE[2], PRE[3], BLUE] : [lerp(REST[0], lh[0], carry), lerp(REST[1], lh[1] + 90, carry), lerp(REST[2], PRE[2], carry), lerp(REST[3], PRE[3], carry), DARK];
      const ahand = done ? [lerp(pp[0] + 60, X - 250, back), lerp(pp[1] + 60, HC - 40, back)] : [pp[0] + 70, pp[1] + 70];
      const [sx, sy] = shake(t, decay(t, T_TAPE, 7, 9) + decay(t, T_TAPE + 0.12, 7, 9));
      cam(0.9, 330, 900, () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.15, brow: 'raised', mouth: t > T_TAPE ? 'smile' : 'small', look: -0.8, tilt: -3 },
        behindArms: back > 0.95, armL: back > 0.95 ? null : { h: ahand, out: 60, dy: 0 }, armR: back > 0.95 ? null : { h: [lerp(X + 330, X + 250, back), lerp(HC + 560, HC - 40, back)] },
        lampH: lh, phone: pp, tapeOn: t >= T_TAPE + 0.1,
      }), sx, sy);
      tag('1:40 AM', 905, 520, 190, 60, 34, '#cfe0ff');
      score(t, scoreAt(t));
      if (t > T_TAPE - 0.1 && t < T_TAPE + 0.4) { ctx.save(); ctx.translate(560, 780); ctx.rotate(-0.1); strokedText('RRRIP', 0, 0, 90, '#ffe9a8', 14); ctx.restore(); }
    }],
    // I · row 6 PEAK: ENGINEERING, hands behind his head, big smile, the lamp arm holds
    [T_I, t => {
      const z = kf(t, [[T_I, 1.0], [T_J, 1.12]], lin), bob = 3 * Math.sin(t * 5);
      cam(z, X - 120, 880, () => bedScene(t, {
        pose: { eyes: 'happy', brow: 'raised', mouth: talking('s6', t) ? (chat(t, 9) ? 'grin' : 'wide') : 'grin', look: -0.5, tilt: 4 * Math.sin(t * 6), headDy: 0.6 * Math.sin(t * 7) },
        behindArms: true, bh: 8 * Math.sin(t * 4), lampH: PRE.slice(0, 2).map((v, i) => v + (i ? bob : 0)), phone: [PRE[0], PRE[1] + 90 + bob, PRE[2], PRE[3], BLUE], tapeOn: true, glowP: [320, 0.18],
      }));
      tag('1:40 AM', 905, 520, 190, 60, 34, '#cfe0ff');
    }],
    // J · row 7: the smile dies, his eyes look up, a creak: the lamp arm sags, the phone starts to lower
    [T_J, t => {
      const a = seg(t, T_J, T_K), sag = 0.4 * ei(seg(t, T_J + 0.1, T_K)) + 0.012 * Math.sin(t * 22) * a, d = a;
      const sm = d < 0.25 ? 'smile' : d < 0.55 ? 'smirk' : 'flat_down';
      const px = lerp(PRE[0], X, sag * 1.1), py = lerp(PRE[1] + 90, HC + 40, sag), sc = lerp(PRE[2], 1.5, sag);
      cam(kf(t, [[T_J, 1.12], [T_K, 1.35]], lin), kf(t, [[T_J, X - 120], [T_K, X - 40]], lin), 860, () => bedScene(t, {
        pose: { eyes: 'dot', lid: 0.05, brow: d < 0.4 ? 'raised' : 'flat', mouth: sm, look: -0.9, tilt: 0 },
        behindArms: true, lampH: [px, py - 90 * sc / 1.5], phone: [px, py, sc, lerp(PRE[3], 0.05, sag), BLUE], tapeOn: true, glowP: [340, 0.2],
      }));
    }],
    // K · row 8: the phone settles gently onto his face like a blanket (20.55); row 9: "...Worth it." (20.7), a tiny thumbs-up rises
    [T_K, t => {
      const a0 = 0.4, s = t < T_SETTLE ? a0 + (1 - a0) * eo(seg(t, T_K, T_SETTLE)) : 1, thumb = eio(seg(t, 21.0, 21.3));
      const px = lerp(PRE[0], X, Math.min(1, s * 1.1)), py = lerp(PRE[1] + 90, HC + 10, s), sc = lerp(PRE[2], 1.5, s), scr = s > 0.97 ? DARK : BLUE;
      cam(kf(t, [[T_K, 1.35], [T_L, 1.1]], eio), kf(t, [[T_K, X - 40], [T_L, X]], eio), 880, () => bedScene(t, {
        sigh: t > T_SETTLE ? 14 * Math.sin((t - T_SETTLE) * 2.4) : 0, pose: { eyes: 'dot', lid: 0.2, brow: 'flat', mouth: 'line', look: 0 },
        behindArms: thumb < 0.01, armR: thumb > 0.01 ? { h: [X + 290, lerp(HC + 760, HC + 330, thumb)], out: 80, r: 66, thumb: true } : null, armL: thumb > 0.01 ? { h: [X - 250, HC - 40], out: 190, dy: -60 } : null,
        lampH: [px, py - 90 * sc / 1.5], phone: [px, py, sc, lerp(0.0, 0.05, s), scr], tapeOn: true, glowP: s > 0.97 ? [470, 0.55] : [340, 0.2],
      }), ...shake(t, decay(t, T_SETTLE, 4, 9)));
    }],
    // L · row 9 hold: the same overhead, glow around the phone edges, one thumb gives a tiny thumbs-up
    [T_L, t => {
      const z = kf(t, [[T_L, 1.1], [T_M, 1.35]], lin), w = 0.04 * Math.sin(t * 3);
      cam(z, X, 880, () => bedScene(t, {
        sigh: 14 * Math.sin((t - T_SETTLE) * 2.4), pose: { eyes: 'dot', lid: 0.4, brow: 'flat', mouth: 'line', look: 0 },
        armR: { h: [X + 290, HC + 330 + 4 * Math.sin(t * 5)], out: 80, r: 66, thumb: true }, armL: { h: [X - 250, HC - 40], out: 190, dy: -60 },
        lampH: [X, HC - 80], phone: [X, HC + 10, 1.5, 0.05 + w * 0.2, DARK], tapeOn: true, glowP: [470, 0.5 + 0.05 * Math.sin(t * 9)],
        face: () => { },
      }));
      // tiny thumbs-up (screen space, near the right hand)
    }],
    // M · button (<= 3 s): the phone on his face autoplays the next video; score ticks to 44
    [T_M, t => {
      const a = t - T_M, ring = clamp01(a / (T_TICK44 - T_M - 0.15)), nxt = t >= T_TICK44 - 0.15;
      cam(kf(t, [[T_M, 1.35], [T_LOOP, 1.48]], lin), X, 880, () => bedScene(t, {
        sigh: 14 * Math.sin((t - T_SETTLE) * 2.4), pose: { eyes: 'dot', lid: 0.4, brow: 'flat', mouth: 'line', look: 0 },
        armR: { h: [X + 290, HC + 330 + 4 * Math.sin(t * 5)], out: 80, r: 66, thumb: true }, armL: { h: [X - 250, HC - 40], out: 190, dy: -60 },
        lampH: [X, HC - 80], phone: [X, HC + 10, 1.5, 0.05, nxt ? '#6a3a7a' : '#30406a'], tapeOn: true, glowP: [500, 0.55],
        face: () => { },
      }, 0));
      // autoplay ring on the screen
      cam(kf(t, [[T_M, 1.35], [T_LOOP, 1.48]], lin), X, 880, () => {
        ctx.save(); ctx.translate(X, HC + 10); ctx.rotate(0.05); ctx.lineWidth = 22; ctx.lineCap = 'round';
        if (!nxt) { ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 90, -Math.PI / 2, -Math.PI / 2 + ring * Math.PI * 2); ctx.stroke(); }
        else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-34, -56); ctx.lineTo(-34, 56); ctx.lineTo(62, 0); ctx.closePath(); ctx.fill(); }
        ctx.restore();
      });
      const k = seg(t, T_M, T_M + 0.2); ctx.save(); ctx.translate(540, 440); ctx.scale(eo(k), eo(k)); ctx.translate(-540, -440); score(t, t >= T_TICK44 ? 44 : 43, T_TICK44); ctx.restore();
    }],
    // loop · the last 0.3 s is the frame-1 composition, so the loop cuts back on motion
    [T_LOOP, t => { SHOTS[0][1](0.0); }],
  );
}
function sweatDrop(t) { const a = (t - T_E2); const y = 560 + 260 * ((a * 0.8) % 1); ctx.save(); ctx.fillStyle = '#bfe6ff'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(880, 700 + y * 0.3, 18, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }

function render(t) {
  window.T_NOW = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  let k = 0; while (k + 1 < SHOTS.length && SHOTS[k + 1][0] <= t) k++;
  SHOTS[k][1](t);
  ctx.restore();
  title(['POV: your phone falls', 'on your face in bed']);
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
  window.DUR = DUR = TL.total;
  for (const id of Object.keys(CAPS)) CHUNKS[id] = chunks(id);
  defineShots(); window.SHOTSTARTS = SHOTS.map(s => s[0]); render(0); window.READY = true;
})();
