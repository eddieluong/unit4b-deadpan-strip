// UNIT 4B — motion layer: keeps characters alive between poses (fix for "stiff" Tập 1–2, see QA.md row 9).
//   track(keys, t)  → pose tweened from the previous key: numbers ease with overshoot, arms blend, faces switch
//   idle(t, seed)   → breathing + small head/body drift, always on
//   speech(words, t0, t) → head nods on word onsets (bigger on CAPS words) while a line plays
//   pop(age)        → squash/stretch scale for the first ~0.35 s after a key (anticipation → overshoot → settle)
//   drawLive(ctx, draw, x, y, sq) → draw a character with squash/stretch around its feet
// Numbers are in the cast's local units / degrees, so they work at any scale.

export const ease = {
  outBack: k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  inOut: k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2),
  out: k => 1 - Math.pow(1 - k, 3),
};
const clamp01 = k => Math.max(0, Math.min(1, k));
const NUM = ['x', 'y', 'lean', 'tilt', 'headDy', 'look', 'lid', 'tail', 'scale'];

// keys: [{ t, dur?, ...pose }] sorted by t. Discrete fields (expr, eyes, mouth, fx) switch at the key;
// numeric fields and arms tween from the previous key over `dur` (default 0.28 s) with a little overshoot.
export const onTwos = t => Math.floor(t * 12) / 12;      // characters move at 12 fps (classic 2D), camera stays at 24
export const boilFrame = t => Math.floor(t * 8);        // line boil at 8 fps, steady, never every frame

export function track(keys, t, defDur = 0.25) {
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1].t <= t) i++;
  const cur = keys[i], prev = keys[Math.max(0, i - 1)];
  const age = Math.max(0, t - cur.t), dur = cur.dur ?? defDur, k = i === 0 ? 1 : ease.inOut(clamp01(age / dur));
  const out = { ...cur, age };
  delete out.t; delete out.dur;
  for (const f of NUM) {
    const a = prev[f], b = cur[f];
    if (typeof a === 'number' && typeof b === 'number') out[f] = a + (b - a) * k;
  }
  for (const f of ['arm', 'armL', 'armR']) {
    const a = armOf(prev, f), b = armOf(cur, f);
    if (a && b && a !== b && k < 1) out[f] = { a, b, k };
  }
  return out;
}
const armOf = (p, f) => p[f] ?? (f !== 'arm' ? p.arm : undefined) ?? 'down';

export function idle(t, seed = 0) {
  const s = seed * 1.7;
  return {
    headDy: 0.35 * Math.sin(2 * Math.PI * t / 3.6 + s),          // breathing only — no automatic head wobble
    tail: 0.6 * Math.sin(2 * Math.PI * t / 2.8 + s),
  };
}

// words: [[word, start, end], ...] relative to the line start (from asr_check words.json). Returns extra headDy/tilt.
export function speech(words, t0, t, text = '') {
  if (!words) return { headDy: 0, tilt: 0 };
  const stressed = new Set(text.split(/\s+/).filter(x => /[A-Z]{2,}/.test(x)).map(x => x.replace(/[^A-Za-z']/g, '').toLowerCase()));
  let dy = 0, tl = 0;
  words.forEach(([w, a], j) => {
    const age = t - (t0 + Math.max(0, a));
    if (age < 0 || age > 0.3) return;
    if (!stressed.has(w.replace(/[^A-Za-z']/g, '').toLowerCase())) return;   // a nod only on the stressed word
    dy -= 1.6 * Math.sin(Math.PI * age / 0.3);
  });
  return { headDy: dy, tilt: tl };
}

export function pop(age, amt = 1) {
  if (age < 0.07) return 1 - 0.07 * amt;                       // anticipation
  if (age < 0.18) return 1 + 0.08 * amt;                       // stretch
  if (age < 0.6) return 1 + 0.035 * amt * Math.exp(-(age - 0.18) * 9) * Math.cos((age - 0.18) * 30);
  return 1;
}

export function drawLive(ctx, draw, x, y, sq = 1) {
  if (Math.abs(sq - 1) < 1e-3) return draw();
  ctx.save(); ctx.translate(x, y); ctx.scale(1 / Math.sqrt(sq), sq); ctx.translate(-x, -y); draw(); ctx.restore();
}

export function sum(...ps) {   // add numeric motion fields together (pose + idle + speech)
  const out = { ...ps[0] };
  for (const p of ps.slice(1)) for (const [k, v] of Object.entries(p)) if (typeof v === 'number') out[k] = (typeof out[k] === 'number' ? out[k] : 0) + v;
  return out;
}

// Kinetic captions (the reference shorts show 1–3 words at a time, big, centred, on the picture).
// lines: [{ id, char, t, text }], words: { id: [[w, a, b], ...] }. Returns the chunk to show at t or null.
export function wordChunk(lines, words, t, maxChars = 16) {
  for (const L of lines) {
    let W = words[L.id]; if (!W) continue;
    const toks = L.text.split(/\s+/).filter(Boolean);
    if (toks.length === W.length) W = W.map((w, i) => [toks[i], w[1], w[2]]);   // show the script's spelling (six, not 6)
    else {   // ASR split words differently ("5am", "541", a stray word): spread the script words over the spoken span
      const a0 = Math.max(0, W[0][1]), b0 = W[W.length - 1][2], tot = toks.reduce((s, w) => s + w.length + 1, 0);
      let acc = 0; W = toks.map(w => { const st = a0 + (b0 - a0) * acc / tot; acc += w.length + 1; return [w, st, a0 + (b0 - a0) * acc / tot]; });
    }
    const end = L.t + W[W.length - 1][2] + 0.25;
    if (t < L.t || t > end) continue;
    const stress = new Set(L.text.split(/\s+/).filter(w => /[A-Z]{2,}/.test(w)).map(w => w.replace(/[^A-Za-z']/g, '').toLowerCase()));
    const chunks = []; let cur = [];
    for (const w of W) {
      const txt = cur.map(c => c[0]).join(' ');
      if (cur.length && (txt.length + w[0].length + 1 > maxChars || /[.,!?]$/.test(cur[cur.length - 1][0]))) { chunks.push(cur); cur = []; }
      cur.push(w);
    }
    if (cur.length) chunks.push(cur);
    let pick = null;
    for (const c of chunks) if (t >= L.t + Math.max(0, c[0][1]) - 0.05) pick = c;
    if (!pick) pick = chunks[0];
    return { char: L.char, id: L.id, words: pick.map(([w]) => ({ w: w.replace(/[.,]$/, ''), stress: stress.has(w.replace(/[^A-Za-z']/g, '').toLowerCase()) })), start: L.t + Math.max(0, pick[0][1]) };
  }
  return null;
}

// ---------- Step 0 additions (appended; nothing above changed) ----------
const sstep = k => { k = clamp01(k); return k * k * (3 - 2 * k); };
// snapKey: 0..1 progress with a wind-up below 0 (anticipation), a fast snap past 1 (overshoot), an under-shoot and a settle to 1.
export function snapKey(t, t0, { antic = 0.12, snap = 0.08, over = 0.08, settle = 0.15, aAmt = -0.16, oAmt = 1.1, uAmt = 0.97 } = {}) {
  const u = t - t0; if (u <= 0) return 0;
  let a0 = 0, v0 = 0;
  if (antic > 0) { if (u < antic) { const k = u / antic; return aAmt * (1 - (1 - k) * (1 - k)); } a0 = antic; v0 = aAmt; }
  if (u < a0 + snap) return v0 + (oAmt - v0) * sstep((u - a0) / snap);
  a0 += snap;
  if (u < a0 + over) return oAmt + (uAmt - oAmt) * sstep((u - a0) / over);
  a0 += over;
  if (u < a0 + settle) return uAmt + (1 - uAmt) * sstep((u - a0) / settle);
  return 1;
}
const blendV = (a, b, k) => {
  if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * k;
  if (Array.isArray(a) && Array.isArray(b) && a.length === b.length) return a.map((v, i) => blendV(v, b[i], k));
  if (a && b && typeof a === 'object' && typeof b === 'object') { const o = { ...b }; for (const key of Object.keys(b)) if (key in a) o[key] = blendV(a[key], b[key], k); return o; }
  return k >= 0.5 ? b : a;     // discrete (face, hand shape): switches on the snap frame
};
// keys: [{ t, ease:'snap'|'ease'|'hold', dur?, antic?, snap?, over?, settle?, ...pose }]; a key says how the pose ARRIVES at its time t.
export function poseTrack(keys, t, defDur = 0.25) {
  let i = 0; while (i + 1 < keys.length && keys[i + 1].t <= t) i++;
  const cur = keys[i], prev = keys[Math.max(0, i - 1)], mode = cur.ease || 'ease';
  let k = i === 0 ? 1 : mode === 'snap' ? snapKey(t, cur.t, cur) : mode === 'hold' ? 1 : ease.inOut(clamp01((t - cur.t) / (cur.dur ?? defDur)));
  const out = {};
  for (const key of Object.keys(cur)) { if (['t', 'ease', 'dur', 'antic', 'snap', 'over', 'settle'].includes(key)) continue; out[key] = key in prev ? blendV(prev[key], cur[key], k) : cur[key]; }
  out.age = Math.max(0, t - cur.t);
  return out;
}
// walkCycle: one full cycle = two steps, contact(0) -> down(.12) -> passing(.37) -> up(.45) per leg. Angles in degrees (hip 0 = down, + = forward).
export function walkCycle(t, { period = 0.5, stride = 1, dir = 1, style = 'normal' } = {}) {
  const ph = ((t / period) % 1 + 1) % 1, TAU = 2 * Math.PI;
  const S = { normal: { A: 26, K: 52, fl: 10, arm: 28, bob: 0 }, glide: { A: 15, K: 6, fl: 3, arm: 9, bob: 0 }, clumsy: { A: 22, K: 62, fl: 18, arm: 50, bob: 0 }, run: { A: 40, K: 84, fl: 16, arm: 58, bob: 0 } }[style] || { A: 26, K: 52, fl: 10, arm: 28 };
  const leg = p => {
    p = ((p % 1) + 1) % 1; const dd = dir >= 0 ? 1 : -1;
    const hip = dd * S.A * stride * Math.cos(TAU * p);                   // forward at contact, back at lift-off
    const swing = p > 0.5, ks = swing ? Math.sin(TAU * (p - 0.5)) : 0;    // knee folds while the leg swings through
    const knee = S.fl * Math.max(0, Math.sin(TAU * (p - 0.02))) * (swing ? 0 : 1) + S.K * stride * Math.pow(ks, 1.3);
    let ank; const back = Math.cos(TAU * p) < 0;
    if (style === 'glide') ank = (dd > 0 ? !back : back) ? 0 : -48;          // sliding foot flat, the other on its toes
    else ank = back ? -34 * Math.min(1, (0.5 - Math.cos(TAU * p) * 0.5)) * (swing ? 0.6 : 1) : 12 * Math.max(0, Math.cos(TAU * p));
    return [hip, knee, ank];
  };
  const l1 = leg(ph), l2 = leg(ph + 0.5);
  const sw = S.arm * stride * (dir >= 0 ? 1 : -1);
  return { l1, l2, aR: sw * Math.cos(TAU * ph), aL: -sw * Math.cos(TAU * ph), eR: 8 + 10 * Math.max(0, Math.sin(TAU * ph)), eL: 8 + 10 * Math.max(0, -Math.sin(TAU * ph)), bob: -Math.cos(4 * Math.PI * (ph - 0.12)) * 1.2, phase: ph };
}
export function shake(t, t0, amp = 12, dur = 0.14) {
  const u = t - t0; if (u < 0 || u > dur) return [0, 0];
  const d = 1 - u / dur, f = Math.floor(u * 30);
  return [amp * d * (f % 2 ? 1 : -1) * (0.6 + 0.4 * Math.sin(f * 2.3)), amp * 0.7 * d * (f % 3 ? -1 : 1) * Math.cos(f * 1.7)];
}
