// UNIT 4B · Tập 24 "The Empty Ice Tray" — FULL FILM ~27.6 s. Kitchen world; key compositions in keys.js. Timings from voice/film_timeline.json.
import { paper, panel, boilFrame } from './flat.js';
import { ease } from './lib/motion.js';
import { W, H, ctx, INK, SK, MUSTARD, RED, spen, lerp, clamp01, seg, hash, text, strokedText, title, glowBlob, quad, roundPoly, ellipsePts, armTube, steve, snug, hand, drop } from './flat.js';
import { capText, tint, glow, burst, PL_Y } from './props.js';
import { pts4, kitchenBG, counter, fridge, fog, crumb, note, tray, glass, bowl } from './kitchen.js';
import { hook, night, punch } from './keys.js';
import { STORY, ST } from './storyfix.js';

let TL = null, DUR = 27.6, LN = {};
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

// ---------- key times ----------
const T_B = 2.0, T_C = 4.3, T_C2 = 6.7, T_D = 9.0, T_D2 = 10.5, T_E = 11.7, T_E2 = 13.2, T_F = 14.7, T_F2 = 16.2, T_G = 17.0, T_H = 18.0, T_H2 = 19.3, T_I = 20.1, T_J = 21.5, T_K = 23.1, T_L = 24.8, T_LOOP = 27.3;

// ---------- captions ----------
const CAPS = { s1: ['EMPTY. Again.', ['empty']], s2: ['And I LIVE alone.', ['live']], s3: ['One man. One cat. The cat has no THUMBS.', ['thumbs']], s4: ["Someone's getting SLOPPY.", ['sloppy']],
  s5: ['New rule. You REFILL it.', ['refill']], s6: ['And now... we WATCH.', ['watch']], s8: ['ZOOM. IN.', ['zoom']], s11: ['...Could be ANYONE.', ['anyone']] };
const HOLD = { s11: 0.2, s8: 0.2 };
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
const CAT = '#3d4153';
const SW = 9, FLOORY = 1760;   // full-body Steve scale, feet y
function worldFridge(open, t) {
  const p = spen(0.1, 50, 8);
  quad([[600, 380], [1110, 380], [1110, 1560], [600, 1560]], '#dfe5ee', p, 8);
  if (open) {
    quad([[640, 760], [1070, 760], [1070, 1180], [640, 1180]], '#bfe6f5', p, 7);
    for (const y of [900, 1040]) p.line([[640, y], [1070, y]], 6, '#7fb7cf');
    glow(860, 960, 480, '170,225,255', 0.5);
  }
  p.line([[600, 1210], [1110, 1210]], 8, INK);
  p.line([[650, 1260], [650, 1500]], 14, '#8d97a8');
}
function windowSky(day) {
  const p = spen(0.1, 52, 7), c = (a, b) => Math.round(lerp(a, b, day));
  quad([[80, 440], [400, 440], [400, 860], [80, 860]], `rgb(${c(18, 150)},${c(24, 205)},${c(60, 245)})`, p, 8);
  if (day < 0.5) { ctx.fillStyle = '#f5f0c8'; ctx.beginPath(); ctx.arc(300, 560, 38, 0, 7); ctx.fill(); ctx.fillStyle = `rgba(18,24,60,${1})`; ctx.beginPath(); ctx.arc(318, 548, 34, 0, 7); ctx.fill(); }
  else { ctx.fillStyle = '#ffe36a'; ctx.beginPath(); ctx.arc(300, 580, 50, 0, 7); ctx.fill(); }
  p.line([[240, 440], [240, 860]], 7, INK); p.line([[80, 650], [400, 650]], 7, INK);
}
function sinkTap(water, t) {
  const p = spen(0.1, 53, 6);
  quad([[360, 1420], [560, 1420], [545, 1460], [375, 1460]], '#9db3c4', p, 6);
  p.line([[565, 1420], [565, 1300], [480, 1300], [480, 1330]], 14, '#aab4c0');
  if (water) { ctx.fillStyle = 'rgba(160,215,255,0.85)'; ctx.fillRect(474, 1334, 12, water - 1334); }
}
function kWorld(t, o = {}) {
  kitchenBG(1560);
  windowSky(o.day ?? 0);
  counter(1420, -20, 600);
  sinkTap(o.water, t);
  worldFridge(o.open !== false, t);
  if (o.noteT != null) { const k = clamp01((t - o.noteT) / 0.2), bn = decay(t, o.noteT + 0.2, 8, 12) * Math.sin(t * 50), sc = 1 + 0.5 * (1 - eo(k)); ctx.save(); ctx.translate(740, 1130); ctx.scale(sc * 0.8, sc * 0.8); ctx.translate(-740, -1130 + bn); ctx.globalAlpha = k > 0 ? 1 : 0; note(740, 1130, 0.04, ['REFILL IT.', 'I SEE YOU.'], 38); ctx.restore(); }
  if (o.cat !== false) snug(130, 1420, 6.5, { eyes: 'dot', lid: o.catLid ?? 0.5, mouth: 'line', tail: 0.1 * Math.sin(t * 1.5), fx: [] });
  if (o.glass !== false) glass(o.glassX ?? 250, o.glassY ?? 1420, 70, 120);
  if (o.phone) { const [px, py, rec] = o.phone, pp = spen(0.1, 54, 5); ctx.save(); ctx.translate(px, py); ctx.scale(1.25, 1.25); ctx.translate(-px, -py); quad([[px - 54, py - 170], [px + 54, py - 170], [px + 60, py], [px - 60, py]], '#1b1b22', pp, 6); ctx.fillStyle = '#2d2d3a'; ctx.fillRect(px - 40, py - 150, 80, 120); ctx.fillStyle = '#3a4a3a'; ctx.beginPath(); ctx.arc(px, py - 165, 6, 0, 7); ctx.fill(); if (rec) { ctx.fillStyle = '#ff2b2b'; ctx.beginPath(); ctx.arc(px - 28, py - 128, 11, 0, 7); ctx.fill(); text('REC', px + 18, py - 128, 24, '#ff7b7b'); } if (rec) { glow(px, py - 90, 130, '255,80,80', 0.25); } ctx.restore(); }
}
function stvFull(t, X, o = {}) {
  const S = SW, Y = FLOORY - (o.bob ? Math.abs(o.bob) : 0), sh = Y - 60 * S;
  steve(X, Y, S, { eyes: 'dot', lid: o.lid ?? 0.2, brow: o.brow ?? 'flat', mouth: o.mouth ?? 'line', look: o.look ?? 0, tilt: o.tilt ?? 0, fx: o.fx ?? [], ...(o.pose || {}) }, 0, 0, false);
  const arm = (sd, tgt, el = 70) => { if (!tgt) return; const sx = X + sd * 8 * S; armTube([[sx, sh], [(sx + tgt[0]) / 2 + sd * 20, Math.max(sh, tgt[1]) + el], tgt], 3.4 * S, MUSTARD, sd > 0 ? 34 : 33); };
  arm(-1, o.aL); arm(1, o.aR);
  if (o.aL) hand(o.aL[0], o.aL[1], 28, 0, SK, 71);
  if (o.aR) hand(o.aR[0], o.aR[1], 28, 0, SK, 72);
  return { X, Y, sh };
}
const trayMini = (x, y, rot = 0, fill = 0) => { tray(x, y, 250, 150, rot); if (fill) { ctx.fillStyle = 'rgba(170,225,255,0.8)'; for (let c = 0; c < 5; c++) for (let r = 0; r < 2; r++) { ctx.fillRect(x - 125 + 30 + c * 38, y - 75 + 34 + r * 44, 30, 24); } } };

// ---------- shots ----------
const SHOTS = [];
const decayT = (t, t0, a, r) => decay(t, t0, a, r);
function defineShots() {
  SHOTS.length = 0;
  SHOTS.push(
    // A · hook: the empty tray up to the camera, crumb tinks off the tray
    [0, t => {
      const crY = t < 0.7 ? 1360 + (t / 0.7) ** 2 * 250 : 1610, sp = t < 0.78 ? 0 : Math.max(0, 1 - (t - 0.78) * 2.2), sx = t > 0.7 ? decay(t, 0.7, 14, 9) * Math.sin(t * 60) : 0;
      cam(lerp(1.0, 1.16, eio(seg(t, 0, 1.4))) + 0.04 * seg(t, 1.4, T_B), 540 - 150 * seg(t, 0, 1.4), 960 - 60 * seg(t, 0, 1.4), () => hook({ t, dx: sx + 16 * Math.sin(t * 18) * (t < 1.2 ? 1 : 0.3), dy: 12 * Math.cos(t * 14) * (t < 1.2 ? 1 : 0.3), cr: crY, spark: sp, mouth: mouthT('s1', t, 'teeth') === 'line' ? 'small' : 'teeth' }));
    }],
    // B · close-up red face, eyes slide screen-left to the cat, sweat drop
    [T_B, t => {
      const lk = -eio(seg(t, T_B + 0.5, T_B + 1.2)), z = kf(t, [[T_B, 1.12], [T_C, 1.3]], lin);
      cam(z, 360 - 40 * seg(t, T_B, T_C), 700, () => { hook({ t, dx: 4 * Math.sin(t * 8), dy: 3, cr: null, spark: 0, look: Math.min(0.2, lk), brow: 'angry', mouth: mouthT('s2', t, 'small') }); });
    }],
    // C · cat cutaway: slow lick, paw stops raised toward camera, push in, lick resumes
    [T_C, t => {
      const lickA = t < T_C2 + 0.2 ? 1 : 0, ph = t < 7.2 ? Math.sin((t - T_C) * 9) : (t < 8.6 ? 0.0 : Math.sin((t - 8.6) * 9)), stop = t >= 7.2 && t < 8.6, X = 540, Y = 1500, s = 15;
      const k = stop ? 1 : 0.5 + 0.5 * ph, hy = Y - 34 * s;
      cam(kf(t, [[T_C, 1.0], [8.6, 1.28], [T_D, 1.28]], lin), 540, kf(t, [[T_C, 1000], [T_D, 900]], lin), () => {
        kitchenBG(1560); windowSky(0); counter(1500, -20, W + 20);
        snug(X, Y, s, { eyes: 'dot', lid: stop ? 0.15 : 0.7, mouth: stop ? 'line' : 'small', tail: 0.2 * Math.sin(t * 2), fx: [] });
        const px = lerp(X + 90, X + 45, k), py = lerp(Y - 18 * s, hy + 60, k); quad(ellipsePts(px, py, 42, 66, 22), CAT, spen(0.1, 60, 5), 5);
        if (stop) { ctx.fillStyle = '#2a2d3a'; for (const dx of [-16, 0, 16]) { ctx.beginPath(); ctx.arc(px + dx, py - 52, 7, 0, 7); ctx.fill(); } }
      });
    }],
    // D · two-shot: Steve squints at the cat, cat yawns in his face
    [T_D, t => {
      const yawn = t >= 10.4, sq = 0.45 + 0.1 * Math.sin(t * 4);
      cam(kf(t, [[T_D, 1.0], [T_E, 1.1]], lin), 540, 960, () => {
        kitchenBG(1560); counter(1500, -20, W + 20);
        const s = 12, X = 320, Y = 900 + 80 * s, shy = Y - 60 * s;
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1510); ctx.clip();
        steve(X, Y, s, { eyes: 'dot', lid: sq, brow: 'angry', mouth: mouthT('s4', t, 'small'), look: 0.9, legPts: [], fx: [], tilt: 0.06 * Math.sin(t * 2) }, 0, 0, false);
        armTube([[X - 8 * s, shy], [150, 1250], [160, 1470]], 3.4 * s, MUSTARD, 33); armTube([[X + 8 * s, shy], [560, 1250], [520, 1470]], 3.4 * s, MUSTARD, 34);
        ctx.restore();
        snug(790, 1500, 11, { eyes: 'dot', lid: yawn ? 0.9 : 0.35, mouth: yawn ? 'wide' : 'line', tail: 0.2 * Math.sin(t * 3), fx: [] });
      });
    }],
    // E · fill the tray at the sink (11.7-13.2), carry it to the freezer (13.2-14.7), slap the note
    [T_E, t => {
      const a = seg(t, T_E, T_E2), c = seg(t, T_E2, T_F), X = lerp(340, 480, eio(seg(t, T_E2 - 0.2, T_E2 + 0.9))), wl = t >= T_E + 0.2 && t < T_E2 - 0.2 ? 1425 : 0;
      const bob = t >= T_E2 && t < T_E2 + 0.9 ? 8 * Math.abs(Math.sin((t - T_E2) * 14)) : 0, inFr = t >= 13.85;
      const trayP = t < T_E2 - 0.1 ? [470, 1345] : inFr ? [lerp(560, 760, eo(seg(t, 13.85, 14.1))), 1010] : [X + 120, 1250 - 40 * eio(seg(t, T_E2 + 0.9, 13.8))];
      cam(1.3, 430, 1250, () => {
        kWorld(t, { water: wl || undefined, noteT: t >= 14.3 ? 14.3 : null });
        const aR = t < T_E2 - 0.1 ? [trayP[0] - 20, trayP[1] + 10] : [trayP[0] - 70, trayP[1] + 10];
        stvFull(t, X, { bob, mouth: mouthT('s5', t, 'small'), brow: 'angry', lid: 0.1, aR, aL: [X - 120, 1340] });
        trayMini(trayP[0], trayP[1], 0, wl || (t > T_E2 - 0.2) ? 1 : 0);
        if (wl) { drop(480 + 6 * Math.sin(t * 30), 1400 + ((t * 5) % 1) * 20, 5); }
      });
    }],
    // F · prop the phone, REC blinks, soda clink
    [T_F, t => {
      const set = seg(t, T_F, T_F + 0.7), rec = t >= 15.4 && Math.floor((t - 15.4) * 3) % 2 === 0, lift = eio(seg(t, 15.9, 16.4)), X = 440;
      const ph = [lerp(X + 110, 730, set), lerp(1200, 1440, eo(set))];
      cam(kf(t, [[T_F, 1.3], [T_G, 1.22]], lin), 430, 1250, () => {
        kWorld(t, { noteT: 14.3, phone: t >= T_F + 0.7 ? [730, 1440, rec] : null, glassX: lift > 0 ? -999 : 250 });
        const aL = [lerp(X - 100, 250, eio(seg(t, 15.6, 15.9))), lerp(1340, 1330 - 220 * lift, 1)];
        const aR = t < T_F + 0.7 ? ph : [X + 150, 1360 - 60 * Math.sin(seg(t, 15.4, 15.7) * Math.PI)];
        stvFull(t, X, { mouth: t >= 15.9 ? 'smile' : mouthT('s6', t, 'small'), brow: 'flat', lid: 0.35, look: 0.7, aL: t >= 15.6 ? aL : [X - 120, 1340], aR });
        if (t < T_F + 0.7) { const pp = spen(0.1, 54, 5); quad([[ph[0] - 45, ph[1] - 125], [ph[0] + 45, ph[1] - 125], [ph[0] + 50, ph[1]], [ph[0] - 50, ph[1]]], '#1b1b22', pp, 5); }
        if (t >= 15.4 && t < 15.75) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let q = 0; q < 5; q++) { const an = -Math.PI * (0.1 + 0.8 * q / 4); ctx.beginPath(); ctx.moveTo(730 + Math.cos(an) * 130, 1400 + Math.sin(an) * 130); ctx.lineTo(730 + Math.cos(an) * 175, 1400 + Math.sin(an) * 175); ctx.stroke(); } ctx.restore(); }
        if (lift > 0) glass(aL[0], aL[1] + 50, 70, 120);
        if (t >= 16.45) { ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let q = 0; q < 5; q++) { const an = -Math.PI * (0.1 + 0.8 * q / 4); ctx.beginPath(); ctx.moveTo(aL[0] + Math.cos(an) * 90, aL[1] - 110 + Math.sin(an) * 90); ctx.lineTo(aL[0] + Math.cos(an) * 130, aL[1] - 110 + Math.sin(an) * 130); ctx.stroke(); } ctx.restore(); }
      });
    }],
    // G · window dark -> light, NEXT MORNING
    [T_G, t => {
      const d = eio(seg(t, 17.15, 17.8));
      cam(kf(t, [[T_G, 1.2], [T_H, 1.7]], lin), 240, 650, () => {
        kitchenBG(1560); windowSky(d);
        if (d > 0.6) { ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const [bx, by] of [[150, 540], [330, 500]]) { const f = 8 * Math.sin(t * 14 + bx); ctx.beginPath(); ctx.moveTo(bx - 22, by - f); ctx.quadraticCurveTo(bx - 8, by - 20, bx, by); ctx.quadraticCurveTo(bx + 8, by - 20, bx + 22, by - f); ctx.stroke(); } }
        counter(1420, -20, 600);
      });
      const k = eo(seg(t, T_G + 0.1, T_G + 0.35)); ctx.save(); ctx.translate(540, 1180); ctx.scale(k, k); ctx.rotate(-0.04); strokedText('NEXT MORNING', 0, 0, 98, '#fff', 14); ctx.restore();
    }],
    // H · morning counter, spoon drips, he leans toward the phone (face-up, lit)
    [T_H, t => {
      const lean = eio(seg(t, T_H2, T_I));
      cam(kf(t, [[T_H, 1.0], [T_I, 1.2]], lin), kf(t, [[T_H, 540], [T_I, 680]], lin), 900, () => {
        punch({ sp: 0, fl: 0, lid: 0.55, brow: 'flat', mouth: mouthT('s8', t, 'small'), tilt: 0.08 * lean, look: 0.9 * lean, drip: (t - T_H) * 0.6, catX: 905 });
        glow(750, 1285, 220, '150,255,170', 0.35 + 0.15 * Math.sin(t * 8));
      });
    }],
    // I · the phone fills the frame: night-vision figure takes the last cube, puts the tray back empty, pats the note
    [T_I, t => {
      const k = seg(t, T_I, T_I + 0.2), cube = t < 20.6 ? eio(seg(t, 20.15, 20.6)) : null, pat = t >= 20.95 ? seg(t, 20.95, 21.4) : 0;
      const trayAt = t < 20.6 ? [800, 936] : [800, 936 + 14 * Math.sin(seg(t, 20.6, 20.9) * Math.PI)];
      const lhP = [lerp(380, 400, 0), 1130 + (pat ? -24 * Math.sin(pat * Math.PI * 2) : 0)];
      { const no = { t, tray: 'cavity', trayAt, cube: cube != null && t > 20.15 ? cube : null, lhP, pat, bob: t > 20.15 && t < 20.6 ? 6 * Math.sin((t - 20.15) * 20) : 0 };
        if (t >= 20.7) { const zk = eio(seg(t, 20.7, 21.4)); night({ ...no, full: true, zoom: lerp(1.0, 1.75, zk), zoomY: lerp(1000, 1180, zk) }); }
        else cam(lerp(0.98, 1.04, seg(t, T_I, T_J)), 540, 1000, () => night(no), 0, 70); }
      if (k < 1) { ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; ctx.fillRect(0, 0, W, H); }
    }],
    // J · back at the counter, spoon frozen mid-air: Steve looks DOWN at his own tie (gaze lines, tie glow, "...")
    [T_J, t => {
      const dn = eio(seg(t, 21.75, 22.05)) * (1 - eio(seg(t, 22.75, 23.0))), pulse = 0.5 + 0.5 * Math.sin(t * 16);
      cam(kf(t, [[T_J, 1.0], [T_K, 1.22]], lin), 540, 880, () => {
        punch({ sp: 0, fl: 0, lid: lerp(0.2, 0.7, dn), brow: dn > 0.5 ? 'worried' : 'raised', mouth: 'line', headDy: -8 * dn, tilt: 0.05 * dn, drip: null, fx: [], catX: 905 });
        if (dn > 0.05) {
          glow(540, 1150, 170 + 30 * pulse, '255,235,130', dn * (0.45 + 0.25 * pulse));
          ctx.save(); ctx.globalAlpha = dn; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(640, 960, 190, 88, 40); ctx.fill(); ctx.stroke();
          ctx.fillStyle = INK; for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.arc(690 + q * 50, 1004, 9, 0, 7); ctx.fill(); } ctx.restore();
        }
      });
    }],
    // K · punch: spoon down, phone flipped face-down
    [T_K, t => {
      const sp = eio(seg(t, 23.1, 23.45)), fl = eio(seg(t, 24.0, 24.4));
      cam(kf(t, [[T_K, 1.0], [T_L, 1.06]], lin), 540, 960, () => punch({ sp, fl, lid: lerp(0.15, 0.45, sp), brow: 'flat', mouth: 'line', rx: -4 * Math.sin(fl * Math.PI) }));
    }],
    // L · button: Steve writes "(me)" under I SEE YOU, Snuggles flicks her tail
    [T_L, t => {
      const w = eio(seg(t, 25.5, 26.7));
      cam(kf(t, [[T_L, 1.0], [T_LOOP, 1.12]], lin), 540, 960, () => {
        ctx.fillStyle = '#dfe5ee'; ctx.fillRect(0, 0, W, 1560); ctx.fillStyle = '#a98a68'; ctx.fillRect(0, 1560, W, 400); spen(0.1, 40, 6).line([[0, 1560], [W, 1560]], 8, INK);
        ctx.save(); ctx.translate(540, 860); ctx.scale(2.0, 2.0); ctx.translate(-540, -860); note(540, 860, 0.03, ['REFILL IT.', 'I SEE YOU.'], 38);
        ctx.save(); ctx.beginPath(); ctx.rect(300, 880, 480 * w, 80); ctx.clip(); ctx.translate(540, 925); ctx.rotate(0.03); text('(me)', 0, 0, 38, '#c8312b', 'Patrick Hand', 0, '400'); ctx.restore(); ctx.restore();
        const px = 330 + 480 * 0.0 + 60 * w * 2.0, py = 1010 + 6 * Math.sin(t * 40);
        if (w > 0 && w < 1) { hand(520 + 320 * w - 160, 1000 + 4 * Math.sin(t * 45), 40, 0, SK, 72); }
        snug(900, 1560, 8, { eyes: 'dot', lid: 0.5, mouth: 'line', tail: 0.9 * Math.sin(Math.max(0, t - 25.0) * 9) * (t < 26.6 ? 1 : 0.2), fx: [] });
      });
    }],
    // loop · last 0.3 s is the frame-1 composition
    [T_LOOP, t => { SHOTS[0][1](0.0); }],
  );
}


// ---------- story inserts (STORYFIX-Tap23-24, owner-approved keyframes): they replace the base shot inside their window; audio/timing untouched ----------
const INS = [
  [4.5, 5.8, t => cam(lerp(1.0, 1.12, seg(t, 4.5, 5.8)), 540, 1000, () => STORY.one())],                                                       // "One man." wide, alone at a table for one
  [6.8, 8.6, t => cam(lerp(1.0, 1.1, seg(t, 6.8, 8.6)), 560, 1100, () => STORY.thumbs(kf(t, [[6.8, 0], [7.2, 0], [7.3, 1], [7.75, 1], [7.95, 0], [8.25, 0], [8.35, 1], [8.6, 1]], lin)))],   // paw grips, slides off, twice
  [12.9, 14.3, t => cam(lerp(1.0, 1.08, seg(t, 12.9, 14.3)), 540, 900, () => STORY.marker(t >= 14.15 ? 1 : 0.999 * seg(t, 12.9, 14.15)))],       // marker writes, underlines SEE
  [14.5, 16.4, t => cam(lerp(1.0, 1.08, seg(t, 14.5, 16.4)), 520, 1100, () => STORY.watch())],                                                  // phone on the fruit bowl, REC, tink at 15.4
  [18.0, 19.5, t => cam(lerp(1.0, 1.06, seg(t, 18.0, 19.5)), 540, 1000, () => STORY.zoom(kf(t, [[18.0, 1], [18.5, 1], [18.95, 2]], eio)))],     // OTS: two pinch-zoom steps
  [23.95, 24.6, t => cam(lerp(1.0, 1.05, seg(t, 23.95, 24.6)), 540, 1000, () => STORY.flip(t >= 24.28))],                                         // "ANYONE": hand flips the phone face-down
];

function render(t) {
  window.T_NOW = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  let k = 0; while (k + 1 < SHOTS.length && SHOTS[k + 1][0] <= t) k++;
  const ins = INS.find(([a, b]) => t >= a && t < b);
  if (ins) { ST.live = true; ST.t = t - ins[0]; ins[2](t); } else SHOTS[k][1](t);
  ctx.restore();
  title(['POV: someone put the', 'ice tray back EMPTY']);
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
