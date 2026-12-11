// Per-frame (30 fps) head-bbox check. FAIL if a head circle is < MARGIN px from a frame edge (outside the two intentional close-ups,
// where the FACE disc must be fully inside), or if a foreign hand / hat / head covers a face. Output: out/review/bbox.txt
import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
import fs from 'fs';
const MARGIN = 60, W = 1080, H = 1920, FACE = 0.62, N = Math.round(22.85 * 30);
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, q: '', warnings: true });
await page.waitForFunction(() => window.READY, null, { timeout: 30000 });
const fails = [], lines = []; let nfr = 0;
const FRAMES = process.argv[2] ? process.argv.slice(2).map(Number) : [...Array(N)].map((_, i) => i / 30);
for (const t of FRAMES) {
  const r = await page.evaluate(t => { window.DBG = []; window.render(t); return { d: window.DBG, s: window.SHOTN }; }, t);
  nfr++; const close = r.s === 'shotSteveClose' || r.s === 'shotQuestion', f = [];
  const TOL = r.s === "shotWide" ? 25 : 0; const heads = r.d.filter(d => ['penny', 'steve', 'nana', 'ted'].includes(d.kind));
  for (const h of heads) {
    const R = h.R * 1.12;
    if (close) { const fr = FACE * h.R, m = 24; if (h.cx - fr < m || h.cx + fr > W - m || h.cy - fr < m || h.cy + fr > H - m) f.push(`${h.kind} FACE outside frame in close-up`); }
    else { const mg = Math.min(h.cx - R, W - (h.cx + R), h.cy - R, H - (h.cy + R)); if (mg < MARGIN) f.push(`${h.kind} head ${mg.toFixed(0)}px from edge`); }
  }
  // face vs other stuff
  for (const a of heads) {
    const fr = FACE * a.R, fc = [a.cx, a.cy + 0.1 * a.R];
    for (const b of r.d) {
      if (b === a) continue;
      if (b.kind === 'hat') { if (Math.hypot(b.cx - fc[0], b.cy - fc[1]) < fr + 0.5 * b.R) f.push(`hat covers ${a.kind} face`); continue; }
      if (close && b.kind !== a.kind) continue;
      if (b.kind !== a.kind && b.R && heads.includes(b)) { const dd = Math.hypot(b.cx - a.cx, b.cy - a.cy); if (dd < a.R + b.R - TOL || Math.hypot(b.cx - fc[0], b.cy - fc[1]) < 0.85 * a.R + b.R - TOL) f.push(`${b.kind} head overlaps ${a.kind} face (head dist ${dd.toFixed(0)} < ${(a.R + b.R).toFixed(0)})`); }
      for (const hp of [b.hand, b.handL]) if (hp && b.kind !== a.kind && Math.hypot(hp[0] - fc[0], hp[1] - fc[1]) < fr + 20 * b.sc) f.push(`${b.kind} hand on ${a.kind} face`);
    }
    for (const hp of [a.hand, a.handL]) if (hp && Math.hypot(hp[0] - fc[0], hp[1] - fc[1]) < 0.5 * a.R) f.push(`${a.kind} own hand on own face`);
  }
  if (f.length) fails.push([t, r.s, [...new Set(f)]]);
}
await browser.close(); closeServer();
// compress to ranges
const key = x => x[2].join('; '); let out = [], cur = null;
for (const x of fails) { if (cur && Math.abs(x[0] - cur.e - 1 / 30) < 1e-6 && key(x) === cur.k) cur.e = x[0]; else { if (cur) out.push(cur); cur = { s: x[0], e: x[0], k: key(x), shot: x[1] }; } }
if (cur) out.push(cur);
const txt = `bbox check: ${nfr} frames @30fps, margin ${MARGIN}px, close-ups (shotSteveClose, shotQuestion): face disc inside by 24px\n` + (out.length ? out.map(o => `FAIL ${o.s.toFixed(2)}-${o.e.toFixed(2)} [${o.shot}] ${o.k}`).join('\n') + `\nRESULT FAIL (${fails.length} frames)` : 'RESULT PASS (0 failing frames)') + '\n';
fs.mkdirSync('out/review', { recursive: true }); fs.writeFileSync('out/review/bbox.txt', txt); console.log(txt.slice(0, 6000));
process.exit(out.length ? 1 : 0);
