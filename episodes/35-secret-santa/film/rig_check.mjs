// Per-frame (30 fps) rig sanity check -> out/review/rig_check.txt. Uses window.DBG (scene.js debug hook, screen px after camera).
// Classes: MISSING parts, JOINT (limb length / elbow flip / hand teleport), GROUND (feet +-8 px), HELD props (~20 px of the hand),
// GRAVITY (falling slips), INTERPEN (bodies merged), CONTINUITY (props appearing/vanishing/teleporting inside one shot).
import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
import fs from 'fs';
const N = Math.round(22.85 * 30), FPS = 30;
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, q: '', warnings: true });
await page.waitForFunction(() => window.READY, null, { timeout: 30000 });
const CH = ['penny', 'steve', 'nana', 'ted'];
const fails = [], info = [], med = {}; let prev = null, prevShot = null, nfr = 0;
const fin = v => Array.isArray(v) ? v.every(fin) : Number.isFinite(v);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const frames = [];
for (let i = 0; i < N; i++) { const t = i / FPS; frames.push({ t, ...(await page.evaluate(t => { window.DBG = []; window.render(t); return { d: window.DBG, s: window.SHOTN }; }, t)) }); }
await browser.close(); closeServer();
// reference limb lengths per character (median over the film, rig units)
const L = {}; for (const f of frames) for (const h of f.d.filter(d => CH.includes(d.kind) && d.dbg)) for (const a of ['aR', 'aL']) { const A = h.dbg[a]; if (!A || !fin([A.sh, A.E, A.W])) continue; (L[h.kind + a + 'u'] ??= []).push(dist(A.sh, A.E)); (L[h.kind + a + 'f'] ??= []).push(dist(A.E, A.W)); }
const median = a => { const s = [...a].sort((x, y) => x - y); return s[s.length >> 1]; }; for (const k in L) med[k] = median(L[k]);
const add = (t, shot, cls, msg) => fails.push({ t, shot, cls, msg });
const SX = (h, hp) => hp; // screen-space hand
for (let i = 0; i < frames.length; i++) {
  const f = frames[i], p = i ? frames[i - 1] : null, same = p && p.s === f.s; nfr++;
  const chars = f.d.filter(d => CH.includes(d.kind));
  for (const h of chars) {
    const D = h.dbg; if (!D) { add(f.t, f.s, 'MISSING', `${h.kind} no rig data`); continue; }
    if (!fin([h.cx, h.cy, h.R])) add(f.t, f.s, 'MISSING', `${h.kind} head`);
    for (const [a, hid, hp, nm] of [['aR', D.hideR, h.hand, 'R'], ['aL', D.hideL, h.handL, 'L']]) {
      const A = D[a]; if (hid) continue;
      if (!A || !fin([A.sh, A.E, A.W])) { add(f.t, f.s, 'MISSING', `${h.kind} arm ${nm}`); continue; }
      if (!D.hideHands && !(hp && fin(hp))) add(f.t, f.s, 'MISSING', `${h.kind} hand ${nm}`);
      const u = dist(A.sh, A.E), fo = dist(A.E, A.W), ru = med[h.kind + a + 'u'], rf = med[h.kind + a + 'f'];
      if (u < 0.75 * ru || u > 1.3 * ru || fo < 0.75 * rf || fo > 1.3 * rf) add(f.t, f.s, 'JOINT', `${h.kind} arm ${nm} limb length ${u.toFixed(1)}/${fo.toFixed(1)} vs ${ru.toFixed(1)}/${rf.toFixed(1)}`);
      if (same) { // elbow flip + hand teleport vs previous frame
        const q = p.d.find(d => d.kind === h.kind && d.dbg), QA = q && q.dbg[a];
        if (QA && fin([QA.sh, QA.E, QA.W])) {
          const cr = (S, E, W) => (E[0] - S[0]) * (W[1] - E[1]) - (E[1] - S[1]) * (W[0] - E[0]);
          const c0 = cr(QA.sh, QA.E, QA.W), c1 = cr(A.sh, A.E, A.W), ang = Math.abs(c1) / (u * fo + 1e-9);
          if (c0 * c1 < 0 && Math.abs(c0) / (dist(QA.sh, QA.E) * dist(QA.E, QA.W) + 1e-9) > 0.35 && ang > 0.35) add(f.t, f.s, 'JOINT', `${h.kind} arm ${nm} elbow flips bend side`);
          const hq = a === 'aR' ? q.hand : q.handL; if (hq && hp && dist(hp, hq) > 330 * h.sc) add(f.t, f.s, 'JOINT', `${h.kind} hand ${nm} jumps ${dist(hp, hq).toFixed(0)}px in 1 frame`);
        }
      }
    }
    if (h.kind !== 'ted') {
      if (!D.L1 || !D.L2) add(f.t, f.s, 'MISSING', `${h.kind} leg`);
      else {
        if (!fin([D.L1.K, D.L1.A, D.L1.shoe, D.L2.K, D.L2.A, D.L2.shoe])) add(f.t, f.s, 'MISSING', `${h.kind} foot`);
        const off = D.lift * D.ppu * h.sc; if (Math.abs(off) > 8 * Math.max(1, h.sc) + 0.001) add(f.t, f.s, 'GROUND', `${h.kind} feet ${off.toFixed(0)}px off the floor`);
      }
    }
  }
  // held props
  const hats = f.d.filter(d => d.kind === 'hat'), guns = f.d.filter(d => d.kind === 'gun'), gifts = f.d.filter(d => d.kind === 'gift'), clips = f.d.filter(d => d.kind === 'clip');
  const near = (pr, tol, nm) => { let best = 1e9, who = ''; const ah = f.d.filter(d => d.kind === 'armhand').map(d => ({ kind: 'arm', hand: [d.cx, d.cy], handL: null })); for (const h of [...chars, ...ah]) for (const [hp, s] of [[h.hand, 'R'], [h.handL, 'L']]) if (hp) { const d = dist(hp, [pr.cx, pr.cy]); if (d < best) { best = d; who = h.kind + s; } } if (best > tol) add(f.t, f.s, 'HELD', `${nm} ${best.toFixed(0)}px from nearest hand (${who}), tol ${tol.toFixed(0)}`); };
  for (const g of guns) near(g, 36 * g.sc + 10, 'gun');
  for (const h of hats) near(h, (h.R * 1.45 + 20), 'hat');
  for (const g of gifts) near(g, g.R * 1.6 + 20, 'gift');
  for (const c of clips) near(c, c.R * 1.6 + 20, 'clipboard');
  // interpenetration of whole bodies (floor-level spacing)
  for (let a = 0; a < chars.length; a++) for (let b = a + 1; b < chars.length; b++) {
    const A = chars[a], B = chars[b]; if (A.floor === undefined) continue; const sp = Math.abs(A.X - B.X) * Math.min(A.sc, B.sc);
    if (sp < 90) add(f.t, f.s, 'INTERPEN', `${A.kind}/${B.kind} bodies ${sp.toFixed(0)}px apart at floor level`);
  }

  // --- duplicated limbs: one record per character per frame (a second draw = 4 arms/legs), insert arm never beside a full Penny
  for (const k of CH) { const n = chars.filter(h => h.kind === k).length; if (n > 1) add(f.t, f.s, 'DUPLICATE', `${k} drawn ${n}x (duplicate arms/legs)`); }
  { const nah = f.d.filter(d => d.kind === 'armhand').length; if (nah > 1) add(f.t, f.s, 'DUPLICATE', `${nah} insert arms`); if (nah && chars.some(h => h.kind === 'penny')) add(f.t, f.s, 'DUPLICATE', 'insert arm together with full Penny (4 arms)'); }
  for (const h of chars) { if (!h.dbg) continue; const hands = [h.hand, h.handL].filter(Boolean).length; if (hands > 2) add(f.t, f.s, 'DUPLICATE', `${h.kind} ${hands} hands`); }
  // --- torso without legs (Ted is a legless hovering ghost by design and exempt)
  for (const h of chars) if (h.kind !== 'ted' && h.dbg && (!h.dbg.L1 || !h.dbg.L2)) add(f.t, f.s, 'NOLEGS', `${h.kind} torso without legs`);
  // --- face overlap by OTHER characters' arms (segments sampled in screen px) and by props
  const armPts = h => { const D = h.dbg, out = []; if (!D) return out; for (const [a, hp] of [['aR', h.hand], ['aL', h.handL]]) { const A = D[a]; if (!A || !hp || (a === 'aR' ? D.hideR : D.hideL) || !fin([A.sh, A.E, A.W])) continue;
      const m = q => [hp[0] + h.dir * (q[0] - A.W[0]) * D.ppu * h.sc, hp[1] - (q[1] - A.W[1]) * D.ppu * h.sc]; const S = m(A.sh), E = m(A.E), Wp = hp;
      for (const [P, Q] of [[S, E], [E, Wp]]) for (let u = 0; u <= 1.001; u += 0.2) out.push([P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u, a]); } return out; };
  const close = f.s === 'shotSteveClose' || f.s === 'shotQuestion';
  for (const a of chars) { const fr = 0.62 * a.R, fc = [a.cx, a.cy + 0.1 * a.R];
    for (const b of chars) if (b !== a) for (const q of armPts(b)) if (Math.hypot(q[0] - fc[0], q[1] - fc[1]) < fr) { add(f.t, f.s, 'FACEOVER', `${b.kind} arm covers ${a.kind} face`); break; }
    for (const pr of f.d.filter(d => ['gun', 'gift', 'clip', 'slip'].includes(d.kind))) if (Math.hypot(pr.cx - fc[0], pr.cy - fc[1]) < fr + 0.5 * pr.R) add(f.t, f.s, 'FACEOVER', `${pr.kind} covers ${a.kind} face`);
  }
  // gravity: grab-shot slips (id) must fall (never rise) and rest on the floor
  if (same) for (const s of f.d.filter(d => d.kind === 'slip' && d.id !== undefined && d.id !== null)) {
    const q = p.d.find(d => d.kind === 'slip' && d.id === s.id); if (!q) continue;
    if (s.cy < q.cy - 1.5) add(f.t, f.s, 'GRAVITY', `slip ${s.id} rises ${(q.cy - s.cy).toFixed(0)}px`);
  }
  // continuity: props vanishing/appearing inside one shot, teleporting props
  if (same) {
    for (const [k, nm] of [['gun', 'gun'], ['hat', 'hat'], ['gift', 'gift'], ['clip', 'clipboard']]) {
      const a = p.d.filter(d => d.kind === k).length, b = f.d.filter(d => d.kind === k).length;
      if (a !== b) add(f.t, f.s, 'CONTINUITY', `${nm} ${a > b ? 'vanishes' : 'appears'} mid-shot`);
    }
    for (const k of ['gun', 'hat', 'gift', 'clip']) { const a = p.d.filter(d => d.kind === k), b = f.d.filter(d => d.kind === k); if (a.length === 1 && b.length === 1 && dist([a[0].cx, a[0].cy], [b[0].cx, b[0].cy]) > 260 * b[0].sc) add(f.t, f.s, 'CONTINUITY', `${k} teleports ${dist([a[0].cx, a[0].cy], [b[0].cx, b[0].cy]).toFixed(0)}px`); }
    for (const k of CH) { const a = p.d.find(d => d.kind === k), b = f.d.find(d => d.kind === k); if ((a && !b) || (!a && b)) add(f.t, f.s, 'CONTINUITY', `${k} ${a ? 'vanishes' : 'appears'} mid-shot`); else if (a && b && dist([a.cx, a.cy], [b.cx, b.cy]) > 160 * b.sc) add(f.t, f.s, 'CONTINUITY', `${k} head jumps ${dist([a.cx, a.cy], [b.cx, b.cy]).toFixed(0)}px`); }
  }
}
// compress to ranges
const key = x => x.cls + ' ' + x.msg.replace(/[0-9.]+/g, '#'); const by = {}; for (const x of fails) (by[key(x)] ??= []).push(x);
const out = []; for (const k in by) { const a = by[k]; let s = a[0], e = a[0]; const push = () => out.push({ s: s.t, e: e.t, shot: s.shot, cls: s.cls, msg: s.msg, k }); for (const x of a.slice(1)) { if (Math.abs(x.t - e.t - 1 / FPS) < 1e-6) e = x; else { push(); s = e = x; } } push(); }
out.sort((a, b) => a.s - b.s);
const cnt = {}; for (const o of out) cnt[o.cls] = (cnt[o.cls] || 0) + 1;
const txt = `rig_check: ${nfr} frames @30fps (Ted is legless/hovering by design: ground check skipped for him)\n` + (out.length ? out.map(o => `FAIL ${o.s.toFixed(2)}-${o.e.toFixed(2)} [${o.shot}] ${o.cls}: ${o.msg}`).join('\n') + `\nRESULT FAIL (${out.length} ranges: ${Object.entries(cnt).map(e => e.join(' ')).join(', ')})` : 'RESULT PASS (0 FAILs)') + '\n';
fs.mkdirSync('out/review', { recursive: true }); fs.writeFileSync('out/review/rig_check.txt', txt); console.log(txt.slice(0, 7000));
process.exit(out.length ? 1 : 0);
