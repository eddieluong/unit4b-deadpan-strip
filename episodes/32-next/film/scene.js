// UNIT 4B · Tập 23 "Forgot Why" — FULL FILM ~29 s. Shots in SHOTS; timings from voice/film_timeline.json.
import { paper, panel, boilFrame } from './flat.js';
import { ease } from './lib/motion.js';
import { W, H, ctx, INK, SK, MUSTARD, spen, lerp, clamp01, seg, hash, text, strokedText, title, quad, roundPoly, ellipsePts, armTube, steve, snug, hand } from './flat.js';
import { capText, glow, burst, PL_Y } from './props.js';
import { sweat } from './extras.js';
import { kitchenWall, livingWall, doorway, fridge, coffeeMachine, mug, bubble, bang, sofa, chalk, marker, dreamFx, vhsTag } from './props23.js';

let TL = null, DUR = 28.9, LN = {};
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
const T_DEFL = 0.85, T_B = 2.0, T_C = 3.2, T_D = 5.4, T_E = 8.8, T_F1 = 11.3, T_F2 = 12.9, T_G = 14.3, T_BONK = 14.95, T_H = 15.55, T_I1 = 16.95, T_I2 = 18.45,
  T_J = 19.8, T_SQ = 20.7, T_K = 21.0, T_L = 23.15, T_M = 24.2, T_POUR = 24.45, T_N = 26.2, T_BANG2 = 27.25, T_DEFL2 = 27.85, T_LOOP = 28.6;

// ---------- captions ----------
const CAPS = { s1: ['Okay. I came in here FOR…', ['for']], s3: ['Third time. TODAY.', ['today']], s4: ['He came in with a reason. The reason stayed on the SOFA.', ['sofa']], s5: ['Fridge? …No?', ['fridge']],
  s6: ['Old trick. Go BACK.', ['back']], s7: ['…Nothing.', ['nothing']], s8: ['Full. RECONSTRUCTION.', ['reconstruction']], s10: ["Fine. I'll just make a COFFEE.", ['coffee']], s12: ["…THAT's why.", ["that's"]] };
const HOLD = { s12: 0.7, s7: 0.4 };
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

// ---------- figure helpers ----------
const FLOOR = 1420;
function legsWalk(ph, stride = 7, lift = 3.2) {
  return [-1, 1].flatMap(sx => {
    const a = ph + (sx > 0 ? 0 : Math.PI), fx = sx * 6 + stride * Math.sin(a), ly = Math.max(0, Math.cos(a)) * lift;
    return [[[0, 38], [fx * 0.5, 19 + ly * 0.5], [fx, ly + 0.6]], [[fx, ly + 0.6], [fx + 4.5, ly + 0.4]]];
  });
}
// arms: hand = [dx,dy] in units from the shoulder (y up positive) ; bend = outward elbow push
function armU(X, Y, s, side, hx, hy, bend = 1.5) {
  const sh = [X + side * 8 * s, Y - 60 * s], h = [sh[0] + hx * s, sh[1] - hy * s], mid = [(sh[0] + h[0]) / 2 + side * bend * s, (sh[1] + h[1]) / 2 + 1.2 * s];
  armTube([sh, mid, h], 2.65 * s, MUSTARD, side < 0 ? 33 : 34); return h;
}
// a standing Steve: feet at (X,Y). o: pose, L/R: [dx,dy] hand offsets (units), mug: draw mug in R hand, walk: phase, tailK
function person(X, Y, s, o = {}) {
  const pose = { eyes: 'dot', brow: 'flat', mouth: 'line', look: 0, fx: [], legPts: o.walk != null ? legsWalk(o.walk, o.stride ?? 7) : undefined, ...(o.pose || {}) };
  if (pose.legPts === undefined) delete pose.legPts;
  steve(X, Y, s, pose, 0, 0, false);
  const sd = pose.sit ? 15 * s : 0;
  const L = o.L === null ? null : armU(X, Y + sd, s, -1, ...(o.L || [-4.5, 36]), o.bendL ?? 1.5), R = o.R === null ? null : armU(X, Y + sd, s, 1, ...(o.R || [4.5, 36]), o.bendR ?? 1.5);
  if (o.mug && R) { mug(R[0] + 8, R[1] + 1.8 * s + (o.mugDy || 0), 5.2 * s, '#f4f0ea', o.mugFill || 0); }
  if (L) hand(L[0], L[1], 1.9 * s, 0, SK, 71);
  if (R) hand(R[0], R[1], 1.9 * s, 0, SK, 72);
  return { L, R };
}
function finger(h, s, up = 1) { const p = spen(0.1, 73, 6); quad(roundPoly([[h[0] - 0.55 * s, h[1] - s], [h[0] + 0.55 * s, h[1] - s], [h[0] + 0.55 * s, h[1] - s - 5 * s * up], [h[0] - 0.55 * s, h[1] - s - 5 * s * up]], s * 0.5), SK, p, 6); }
const headY = (Y, s) => Y - 80 * s;   // head centre
// the thought bubble: k = "!" inflation 1..0 ; k<0 → absent glyph
function thought(cx, cy, rx, ry, tail, k, t, opts = {}) {
  const wob = opts.wob ? opts.wob(t) : [0, 0], sq = k > 0 && k < 1 ? 1 - 0.05 * Math.sin(k * Math.PI) : 1;
  ctx.save(); ctx.translate(cx + wob[0], cy + wob[1]); ctx.scale(sq, 1 / sq ** 0.5); ctx.translate(-cx, -cy);
  bubble(cx, cy, rx, ry, tail);
  if (k > 0) { ctx.save(); ctx.translate(cx, cy + ry * 0.55); ctx.scale(1 + (1 - k) * 0.25, Math.max(0.12, k)); ctx.rotate((1 - k) * 0.35); ctx.translate(-cx, -(cy + ry * 0.55)); bang(cx, cy + 10, ry * 1.5); ctx.restore(); }
  ctx.restore();
}
function pfff(x, y, a) {   // puff lines + word while it deflates; a in 0..1 progress
  if (a <= 0 || a >= 1) return; ctx.save(); ctx.globalAlpha = 1 - a * a; ctx.translate(x, y - a * 40);
  for (let i = 0; i < 3; i++) { ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(i * 54 - 54, -a * 30 * i * 0.4, 22 + 18 * a, 0, 7); ctx.fill(); ctx.stroke(); }
  strokedText('pfff', 0, -70, 70, '#ffe9a8', 12, -0.08); ctx.restore();
}

// ---------- shots ----------
const SHOTS = [];
function hook(t, o = {}) {   // frame-1 composition (doorway + huge bubble + mug); shared by the hook and the button
  const step = o.step ?? 0, X = 500 + step, s = 16, hcY = 1210, Y = hcY + 80 * s;
  livingWall();
  doorway(120, 960, 330, 1420, () => { kitchenWall(); fridge(640, 1420, 230, 800, true, { tail: 0.2 * Math.sin(t * 1.8) }); coffeeMachine(190, 1420, 200, 330); });
  const k = o.k ?? 1, bz = o.bz ?? 0;
  thought(540, 640 + bz, 510, 350, [X, hcY - 15 * s], k, t, { wob: tt => [3 * Math.sin(tt * 9) * (1 - Math.abs(2 * k - 1)), 0] });
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1920); ctx.clip();
  const bob = 5 * Math.sin(t * 13) * (step ? 1 : 0.3);
  ctx.translate(0, bob);
  const empty = k < 0.5;
  person(X, Y, s, { pose: { eyes: 'dot', lid: empty ? 0.5 : 0, brow: empty ? 'flat' : 'raised', mouth: o.mouth ?? 'line', look: 0 }, L: [-8, 25 + 1.5 * Math.sin(t * 8)], bendL: 3, R: [10, 4 + 1.5 * Math.sin(t * 3)], mug: true, mugFill: o.fill || 0, mugDy: 0 });
  ctx.restore();
  return X;
}
function defineShots() {
  SHOTS.length = 0;
  SHOTS.push(
    // A · HOOK frame 1: steps into the doorway, huge "!" deflates at 0.85
    [0, t => {
      const step = kf(t, [[0, 140], [0.65, 0]], eo), k = 1 - eio(seg(t, T_DEFL, T_DEFL + 0.5)), z = kf(t, [[0, 1.0], [T_B, 1.07]], lin);
      cam(z, 540, 1100, () => hook(t, { step, k, mouth: mouthT('s1', t) }));
      cam(z, 540, 1100, () => pfff(760, 900, seg(t, T_DEFL + 0.05, T_DEFL + 0.75)));
    }],
    // B · close-up, face goes slack under the empty bubble, finger lowers, one blink
    [T_B, t => {
      const z = kf(t, [[T_B, 1.0], [T_C, 1.12]], lin), a = t - T_B, blink = t > 2.7 && t < 2.78;
      cam(z, 540, 1000, () => {
        livingWall(); thought(560, 330, 470, 230, [540, 650], 0, t, { wob: tt => [2 * Math.sin(tt * 7), 3 * Math.sin(tt * 5)] });
        const s = 24, hcY = 1030, Y = hcY + 80 * s, fy = kf(t, [[T_B, 1200], [T_B + 1.0, 1880]], eio);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 2100); ctx.clip();
        person(540, Y, s, { pose: { eyes: 'dot', lid: blink ? 0.98 : 0.55, brow: 'flat', mouth: 'line', look: 0 }, L: [-12, 22 - 22 * eio(seg(t, T_B, T_B + 1.0))], bendL: 3.5, R: [12, 2] });
        ctx.restore();
      });
    }],
    // C · "Third time. TODAY." eyes slide to camera, sweat drop
    [T_C, t => {
      const z = kf(t, [[T_C, 1.12], [T_D, 1.3]], lin), look = eio(seg(t, 3.25, 3.6)), sw = seg(t, 3.9, 4.6);
      cam(z, 540, 1050, () => {
        livingWall(); thought(540, 340, 470, 230, [540, 700], 0, t, { wob: tt => [0, 2 * Math.sin(tt * 5)] });
        const s = 24, hcY = 1050, Y = hcY + 80 * s;
        person(540, Y, s, { pose: { eyes: 'dot', lid: 0.3, brow: t > 3.9 ? 'worried' : 'flat', mouth: mouthT('s3', t, 'small', 9), look: lerp(-1, 0, look), tilt: -2 + 3 * look }, L: [-14, -4], R: [12, 2] });
        if (sw > 0) { ctx.save(); ctx.translate(770, 780 + sw * 120); ctx.scale(0.9 + sw * 0.5, 0.9 + sw * 0.5); sweat(0, 0, 28); ctx.restore(); }
      });
    }],
    // D1 · Snuggles on the fridge, slow push-in
    [T_D, t => catShot(t, kf(t, [[T_D, 1.0], [7.2, 1.12]], lin), 950)],
    // D2 · closer cat at 7.2 s: ear twitch + tail flick on "SOFA"
    [7.2, t => catShot(t, kf(t, [[7.2, 1.28], [T_E, 1.4]], lin), 880)],
    // E · fridge gag: open, stare, close, quick re-open
    [T_E, t => {
      const open1 = kf(t, [[8.95, 0], [9.3, 1], [10.15, 1], [10.4, 0], [10.8, 0], [10.95, 1]], lin), light = open1;
      const z = kf(t, [[T_E, 1.0], [T_F1, 1.1]], lin);
      cam(z, 540, 960, () => {
        kitchenWall();
        const fx0 = 600, fw = 400, top = 470, bot = 1420;
        const p = spen(0.1, 44, 8); quad([[fx0, top], [fx0 + fw, top], [fx0 + fw, bot], [fx0, bot]], '#eef2f4', p, 8);
        if (open1 > 0.02) {   // interior + door sliver
          ctx.fillStyle = '#fff3c0'; ctx.fillRect(fx0 + 20, top + 20, fw - 40, bot - top - 40);
          for (const yy of [top + 330, top + 560, top + 780]) p.line([[fx0 + 20, yy], [fx0 + fw - 20, yy]], 8, '#9aa4ad');
          ctx.fillStyle = '#e8d890'; ctx.beginPath(); ctx.roundRect(fx0 + 140, top + 230, 120, 100, 14); ctx.fill();   // a lone jar
          const dw = 150 * open1; quad([[fx0, top], [fx0 - dw, top + 40], [fx0 - dw, bot - 40], [fx0, bot]], '#dfe6ea', p, 8);
        } else p.line([[fx0, top + 330], [fx0 + fw, top + 330]], 7, INK);
        const s = 14, hcY = 960, Y = hcY + 80 * s, X = 330;
        const lean = open1 * 2.5;
        person(X + 30 * open1, Y, s, { pose: { eyes: open1 > 0.5 ? 'wide' : 'dot', brow: open1 > 0.5 ? 'raised' : 'flat', mouth: mouthT('s5', t, 'small', 9), look: 0.5 * open1, tilt: lean }, L: [-4, -20], R: [5.5, -4], mug: true });
        if (light > 0.02) glow(X + 190 * open1, hcY + 40, 520, '255,248,190', 0.55 * light);
        ctx.fillStyle = '#9aa4ad'; ctx.fillRect(fx0 + fw - 36, top + 90, 14, 160);
      });
    }],
    // F1 · IMAGINED: smooth VHS moonwalk, wide
    [T_F1, t => {
      const a = t - T_F1, X = kf(t, [[T_F1, 800], [T_F2, 380]], lin), s = 8, Y = 1380;
      cam(1.3, Math.max(450, Math.min(640, X)), 1050, () => {
        kitchenWall(); fridge(720, 1420, 230, 800, false); coffeeMachine(100, 1420, 200, 330);
        doorway(780, 1010, 330, 1420, () => { livingWall(); sofa(900, 1090, 500); });
        speedLines(X);
        person(X, Y, s, { pose: { eyes: 'happy', brow: 'raised', mouth: 'smile', look: -0.4, lean: -6, tilt: -2 }, walk: a * 16, stride: 5, L: [-5, 22], R: [7, 28 + 3 * Math.sin(a * 16)], mug: true });
      });
      dreamFx({ off: Math.floor(t * 30) }); vhsTag(880, 400);
    }],
    // F2 · IMAGINED: closer, glide continues, smug
    [T_F2, t => {
      const a = t - T_F2, X = kf(t, [[T_F2, 760], [T_G, 380]], lin), s = 11, Y = 1420;
      cam(1.3, Math.max(450, Math.min(640, X)), 1090, () => {
        livingWall(); glow(540, 900, 800, '255,160,230', 0.25);
        speedLines(X + 20);
        person(X, Y, s, { pose: { eyes: 'happy', brow: 'raised', mouth: 'grin', look: -0.5, lean: -8, tilt: -3 }, walk: a * 16, stride: 5, L: [-6, 28], R: [8, 34 + 3 * Math.sin(a * 16)], mug: true });
      });
      dreamFx({ off: Math.floor(t * 30) }); vhsTag(880, 400);
    }],
    // G · REAL: back into the door frame, bonk, head wobble, mug clinks
    [T_G, t => {
      const a = t - T_G, hit = t >= T_BONK, X = hit ? 640 : kf(t, [[T_G, 380], [T_BONK, 640]], lin), s = 11, Y = 1420;
      const [sx, sy] = shake(t, decay(t, T_BONK, 20, 7));
      cam(1.0, 540, 960, () => {
        kitchenWall(); fridge(60, 1420, 230, 800, false);
        const p = spen(0.1, 43, 9); ctx.fillStyle = '#f4efe4'; ctx.fillRect(690, 330, 80, 1090); p.line([[690, 330], [690, 1420]], 8, INK); p.line([[770, 330], [770, 1420]], 8, INK);
        ctx.fillStyle = '#e6d3c0'; ctx.fillRect(770, 330, 310, 1090);
        const wob = hit ? 6 * Math.sin((t - T_BONK) * 22) * Math.exp(-(t - T_BONK) * 4) : 0;
        person(X, Y, s, { pose: { eyes: hit ? 'closed' : 'dot', brow: hit ? 'worried' : 'flat', mouth: hit ? 'O' : 'line', look: 0, tilt: wob, headDy: hit ? -0.5 : 0 }, walk: hit ? 0.3 : a * 11, stride: hit ? 0 : 3.5, L: [-4.5, -18], R: [6, -6], mug: true });
        if (hit && t < T_BONK + 0.45) { burst(X + 10 * s, headY(Y, s), 110, 190, 9, '#ffd84a'); }
        if (hit && t < T_BONK + 0.6) { ctx.save(); ctx.translate(X + 120, 1110); ctx.rotate(-0.15); strokedText('clink', 0, 0, 56, '#fff', 12); ctx.restore(); text('BONK', X + 40, headY(Y, s) - 230, 90, '#ff5a3a'); }
      }, sx, sy);
    }],
    // H · "…Nothing." he sits back into the sofa dent, the bubble stays empty
    [T_H, t => {
      const d = eio(seg(t, T_H, T_H + 0.4)), s = 11, Y = 1380 - 0 * d, drop = (1 - d) * -0;
      const z = kf(t, [[T_H, 1.0], [T_I1, 1.08]], lin);
      cam(z, 540, 960, () => {
        livingWall(); sofa(540, 1140, 900);
        const hc = lerp(Y - 80 * s, Y - 80 * s + 15 * s, d);
        thought(780, 470, 250, 140, [650, 640], 0, t, { wob: tt => [3 * Math.sin(tt * 10), 2 * Math.sin(tt * 7)] });
        const puff = seg(t, T_H + 0.35, T_H + 0.8);
        person(540, Y - (1 - d) * 0, s, { pose: { eyes: 'dot', lid: 0.55, brow: 'flat', mouth: mouthT('s7', t, 'small', 8), look: 0.3, sit: d > 0.5, tilt: -2 * d }, L: d > 0.5 ? [-7, 2] : [-4.5, -16], R: d > 0.5 ? [7, 2] : [4.5, -6], mug: true, mugDy: 0 });
        if (puff > 0 && puff < 1) { ctx.globalAlpha = 1 - puff; for (const sx of [-1, 1]) { ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(540 + sx * (330 + 80 * puff), 1330 - 40 * puff, 40 + 30 * puff, 0, 7); ctx.fill(); ctx.stroke(); } ctx.globalAlpha = 1; }
      });
    }],
    // I1 · IMAGINED: wiggle into the exact dent (1.3x on Steve and the outline)
    [T_I1, t => reconstruct(t, false)],
    // I2 · markers pop 1-2-3
    [T_I2, t => reconstruct(t, true)],
    // J · the strain: eyes shut, veins, the bubble trembles, tiny squeak
    [T_J, t => {
      const a = seg(t, T_J, T_SQ), amp = 2 + 9 * a, z = kf(t, [[T_J, 1.0], [T_K, 1.25]], eio), [sx, sy] = shake(t, 3 * a * (t < T_SQ ? 1 : 0.2), 40);
      cam(z, 540, 1000, () => {
        livingWall();
        thought(540, 330, 470, 230, [540, 700], 0, t, { wob: tt => [amp * Math.sin(tt * 44), amp * 0.5 * Math.cos(tt * 37)] });
        const s = 24, hcY = 1050, Y = hcY + 80 * s;
        person(540, Y, s, { pose: { eyes: 'closed', brow: 'angry', mouth: 'line', look: 0, tilt: 1.5 * Math.sin(t * 38) * a }, L: [-14, -4], R: [12, 2] });
        ctx.save(); ctx.strokeStyle = 'rgba(200,50,60,0.85)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        for (const [x, y, l] of [[420, 800, 70], [480, 770, 80], [600, 770, 80], [660, 800, 70]]) { ctx.globalAlpha = 0.25 + 0.75 * a; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18, y - l); ctx.stroke(); } ctx.restore();
        if (t >= T_SQ && t < T_SQ + 0.5) { strokedText('squeak', 800, 520 - 40 * seg(t, T_SQ, T_SQ + 0.5), 78, '#ffe9a8', 12, 0.12); }
      }, sx, sy);
    }],
    // K · defeated trudge back into the kitchen
    [T_K, t => {
      const a = t - T_K, X = kf(t, [[T_K, 250], [T_L, 560]], eio), s = 10, Y = 1400;
      cam(kf(t, [[T_K, 1.0], [T_L, 1.3]], lin), kf(t, [[T_K, 540], [T_L, X + 60]], lin), kf(t, [[T_K, 960], [T_L, 880]], lin), () => {
        kitchenWall(); fridge(-70, 1420, 230, 800, false); coffeeMachine(700, 1420, 240, 420);
        person(X, Y + 4 * Math.abs(Math.sin(a * 5)), s, { pose: { eyes: 'dot', lid: 0.4, brow: 'worried', mouth: mouthT('s10', t, 'small', 8), look: 0.6, lean: 5, tilt: -4 }, walk: a * 10, stride: 3.2, L: [-4, -20], R: [5, -6], mug: true });
      });
    }],
    // L · mug to the machine, stops; eye darts mug → machine → mug
    [T_L, t => punchShot(t, false)],
    // M · the pour; flat stare to camera; one slow nod
    [T_M, t => punchShot(t, true)],
    // N · button: full mug, steps into the doorway, "!" pops and deflates, hard cut on the pfff
    [T_N, t => {
      const step = kf(t, [[T_N, 150], [T_N + 0.9, 0]], eio), pop = eo(seg(t, T_BANG2, T_BANG2 + 0.2)), k = t < T_DEFL2 ? pop : 1 - eio(seg(t, T_DEFL2, T_DEFL2 + 0.4));
      cam(1.0, 540, 1100, () => hook(t, { step, k, fill: 0.85 }));
      cam(1.0, 540, 1100, () => pfff(760, 900, seg(t, T_DEFL2 + 0.05, T_DEFL2 + 0.6)));
    }],
    [T_LOOP, t => { SHOTS[0][1](0.0); }],
  );
}
function catShot(t, z, fy) {
  const fl = Math.sin(clamp01((t - 8.15) / 0.5) * Math.PI), sw = Math.sin(clamp01((t - 6.2) / 0.9) * Math.PI);
  cam(z, 540, fy, () => {
    kitchenWall();
    const p = spen(0.1, 44, 9); quad([[160, 1300], [920, 1300], [920, 2200], [160, 2200]], '#eef2f4', p, 9); p.line([[160, 1800], [920, 1800]], 8, INK);
    ctx.fillStyle = '#9aa4ad'; ctx.fillRect(850, 1400, 20, 260); ctx.fillRect(850, 1860, 20, 220);
    snug(540, 1300, 16, { eyes: 'dot', lid: 0.55 - 0.3 * fl, mouth: 'line', tail: 0.25 + 0.9 * Math.max(sw, fl), fx: [], headDy: -0.4 * Math.sin(t * 1.6), tilt: 4 * fl });
  });
}
function speedLines(X) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { const y = 1100 + i * 60; ctx.beginPath(); ctx.moveTo(X + 130 + hash(i) * 40, y); ctx.lineTo(X + 280 + hash(i + 3) * 120, y); ctx.stroke(); } ctx.restore(); }
function reconstruct(t, second) {
  const z = second ? kf(t, [[T_I2, 1.2], [T_J, 1.25]], lin) : kf(t, [[T_I1, 1.12], [T_I2, 1.2]], lin), fy = second ? 1130 : 1130;
  const wig = eio(seg(t, T_I1, T_I1 + 0.7)), s = 9, rot = -Math.PI / 2 + (1 - wig) * 0.9 + 0.06 * Math.sin(t * 20) * (1 - wig);
  cam(z, 450, 1180, () => {
    livingWall(); sofa(540, 1090, 900);
    const X = 540, Y = 1558;
    ctx.save(); ctx.translate(540, 1130 - (1 - wig) * 120); ctx.rotate(rot); ctx.translate(-540, -1130);
    person(X, Y, s, { pose: { eyes: 'dot', brow: 'flat', mouth: mouthT('s8', t, 'small', 8), look: 0 }, L: [-3, 14], R: [3, 14], bendL: 0.6, bendR: 0.6 });
    ctx.restore();
    // chalk outline, drawn on (clip reveal left to right)
    const co = seg(t, T_I1 + 0.7, T_I1 + 1.4);
    if (co > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 800, 1080 * co, 700); ctx.clip();
      chalk(ellipsePts(248, 1130, 185, 185, 28)); chalk([[420, 1010], [760, 1020], [790, 1050], [990, 1040], [1010, 1130], [990, 1220], [790, 1210], [760, 1240], [420, 1250], [380, 1130]]); ctx.restore(); }
    // remote on chest, sock half-off at the foot, mug on the floor
    const pr = eo(seg(t, T_I1 + 0.5, T_I1 + 0.8));
    ctx.save(); ctx.translate(560, 1130); ctx.rotate(0.1); ctx.scale(pr, pr); ctx.fillStyle = '#222'; ctx.beginPath(); ctx.roundRect(-70, -22, 140, 44, 8); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = '#ff5a4a'; ctx.beginPath(); ctx.arc(-40, 0, 9, 0, 7); ctx.fill(); ctx.restore();
    sock(950, 1150, 1.0, pr);
    mug(360, 1405, 110);
    for (const [n, x, tm] of [[1, 560, 18.7], [2, 800, 19.1], [3, 200, 19.5]]) { const k = eo(seg(t, tm, tm + 0.18)); if (k > 0) { const ov = k < 1 ? 1 + 0.25 * Math.sin(k * Math.PI) : 1; ctx.save(); ctx.translate(x, 1400); ctx.scale(ov * k, ov * k); ctx.translate(-x, -1400); marker(n, x, 1400); ctx.restore(); } }
  });
  dreamFx({ off: Math.floor(t * 30) }); vhsTag(880, 400);
}
function sock(x, y, k, pr = 1) {   // a sock shape: cuff + leg + heel, half off the foot
  ctx.save(); ctx.translate(x, y); ctx.scale(pr, pr); const p = spen(0.1, 66, 5);
  quad(roundPoly([[-60, -30], [40, -30], [40, 26], [-60, 26]], 18), '#ffffff', p, 6);
  quad(roundPoly([[-60, -30], [-30, -30], [-30, 26], [-60, 26]], 8), '#dfe6ee', p, 5);
  quad(roundPoly([[40, -10], [90, 6], [78, 36], [40, 26]], 14), '#ffffff', p, 6);
  ctx.restore();
}
function punchShot(t, pour) {
  const z = 1.3, fx = 500, fy = 841, zz = pour ? kf(t, [[T_M, 1.3], [T_N, 1.36]], lin) : kf(t, [[T_L, 1.22], [T_M, 1.3]], lin);
  const a = t - T_L, dart = t < 23.3 ? 0 : t < 23.6 ? 1 : t < 23.7 ? 0 : t < 24.0 ? -1 : 0, look = pour ? 0 : dart * 1.0, blink = !pour && t >= 23.6 && t < 23.72, wow = !pour && t >= 23.7 && t < 24.05;
  const lift = eio(seg(t, T_L, T_L + 0.45)), nod = pour ? Math.max(0, Math.sin(clamp01((t - 25.1) / 0.8) * Math.PI)) : 0;
  const stream = pour ? seg(t, T_POUR, T_POUR + 0.15) : 0, fill = pour ? clamp01((t - T_POUR - 0.1) / 0.9) * 0.62 : 0;
  cam(zz, fx, fy, () => {
    kitchenWall(); fridge(160, 1420, 230, 560, true, { lid: 0.3, tail: 0.2 * Math.sin(t * 1.7) });
    coffeeMachine(660, 1280, 250, 560);
    const s = 13, hcY = 1000, X = 400, Y = hcY + 80 * s;
    ctx.save(); ctx.translate(0, 8 * nod);
    const rh = [765, 1128];
    person(X, Y, s, { pose: { eyes: 'dot', lid: blink ? 0.98 : 0.4, brow: wow ? 'raised' : 'flat', mouth: pour ? (talking('s12', t) ? (chat(t, 8) ? 'small' : 'line') : 'line') : 'line', look: pour ? 0 : look, tilt: 2.5 * nod }, L: [-4.5, -20], R: null });
    const sh = [X + 8 * s, Y - 60 * s], hand0 = [lerp(X + 6 * s, rh[0], lift), lerp(sh[1] + 20 * s, rh[1], lift)];
    armTube([sh, [(sh[0] + hand0[0]) / 2, (sh[1] + hand0[1]) / 2 + 40], hand0], 2.65 * s, MUSTARD, 34);
    mug(hand0[0] + 8, hand0[1] + 1.8 * s, 5.2 * s, '#f4f0ea', fill); hand(hand0[0], hand0[1], 1.9 * s, 0, SK, 74);
    ctx.restore();
    if (wow) strokedText('…', X + 230, hcY - 215, 110, '#fff', 14);
    if (stream > 0) { const sp = spen(0.1, 62, 6); ctx.fillStyle = '#6a3518'; ctx.fillRect(755, 1012, 24, 78 * stream); }
    // counter (front) covers the lower body
    ctx.fillStyle = '#9a7a56'; ctx.fillRect(-300, 1290, 2000, 40); ctx.fillStyle = '#b08d62'; ctx.fillRect(-300, 1330, 2000, 800);
    const cp = spen(0.1, 63, 7); cp.line([[-300, 1290], [1500, 1290]], 8, INK); cp.line([[-300, 1330], [1500, 1330]], 6, INK);
    for (const xx of [60, 520, 960]) cp.line([[xx, 1330], [xx, 1900]], 6, 'rgba(60,40,20,0.6)');
    ctx.fillStyle = '#6a4a2a'; for (const xx of [300, 740, 1180]) ctx.fillRect(xx - 12, 1380, 24, 110);
  });
  if (pour) { cam(zz, fx, fy, () => { if (stream > 0) { glow(770, 1100, 160, '255,200,120', 0.12 * stream); } }); }
}
function render(t) {
  window.T_NOW = t;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  let k = 0; while (k + 1 < SHOTS.length && SHOTS[k + 1][0] <= t) k++;
  SHOTS[k][1](t);
  ctx.restore();
  title(['POV: you walked in', 'and forgot why']);
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(t));
  const cap = window.NOCAP ? null : captions(t); window.__texts = cap ? [cap] : [];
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
export { person, armU, thought, pfff, kf, cam, eio, eo, lin, legsWalk, captions, sock, speedLines };
