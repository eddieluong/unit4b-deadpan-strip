// Per-frame head-margin / face-overlap check at 30 fps (uses window.__dbg recorded by scene.js)
import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
import fs from 'fs';
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, warnings: true });
const dur = Number(process.argv[2] || 20.6), M = 60, W = 1080, H = 1920;
const CLOSE = [[0, 1.95], [14.91, 15.04]], ENTRY = [1.95, 2.4];   // ENTRY: Nana walks in from the right edge (designed)   // intended close-ups: eyes+mouth must stay fully inside
const fails = [], rows = [];
let minM = 1e9;
for (let f = 0; f < dur * 30; f++) {
  const t = f / 30;
  const d = await page.evaluate(t => { window.render(t); return window.__dbg; }, t);
  if (t >= ENTRY[0] && t < ENTRY[1]) continue;
  const close = CLOSE.some(([a, b]) => t >= a && t < b);
  for (const h of d.heads) {
    const m = close ? 0 : M, e = close ? 0.75 * h.r : h.r;   // close-up: eye/mouth box (0.75 r) inside the frame
    const l = h.x - e, r = W - (h.x + e), tp = h.y - e, bt = H - (h.y + e);
    const mm = Math.min(l, r, tp, bt); if (!close) minM = Math.min(minM, mm);
    if (mm < m) fails.push(`${t.toFixed(2)} ${h.who} margin ${mm.toFixed(0)}px (l${l.toFixed(0)} r${r.toFixed(0)} t${tp.toFixed(0)} b${bt.toFixed(0)})${close ? ' [close-up eyes/mouth cut]' : ''}`);
  }
  const hs = d.heads;
  for (let i = 0; i < hs.length; i++) for (let j = i + 1; j < hs.length; j++) {
    const a = hs[i], b = hs[j]; if (a.who === b.who) continue;
    const dist = Math.hypot(a.x - b.x, a.y - b.y), ov = (a.r + b.r) * 0.92 - dist;   // faces (circles, 8% tolerance for outlines) overlap
    if (ov > 0) fails.push(`${t.toFixed(2)} face overlap ${a.who}/${b.who} ${ov.toFixed(0)}px`);
  }
  for (const h of hs) for (const a of d.arms) { const dist = Math.hypot(h.x - a.x, h.y - a.y); if (dist < h.r * 0.9 + a.r * 0.6) fails.push(`${t.toFixed(2)} arm over ${h.who} face`); }
}
// collapse consecutive frames into ranges per message type
const key = s => s.slice(s.indexOf(' ') + 1).replace(/[0-9]+px.*/, '').replace(/margin.*/, 'margin');
const out = []; let cur = null;
for (const s of fails) { const t = parseFloat(s), k = key(s); if (cur && cur.k === k && t - cur.b < 0.05) { cur.b = t; cur.n++; cur.last = s; } else { if (cur) out.push(cur); cur = { k, a: t, b: t, n: 1, first: s, last: s }; } }
if (cur) out.push(cur);
const txt = out.map(o => `${o.a.toFixed(2)}-${o.b.toFixed(2)} (${o.n}f) ${o.first.slice(o.first.indexOf(' ') + 1)}`).join('\n');
fs.writeFileSync('out/review/frames_check.txt', `min head margin outside close-ups: ${minM.toFixed(0)}px\nfail frames: ${fails.length}\n${txt}\n`);
console.log(`min margin ${minM.toFixed(0)}px, fail frames ${fails.length}`); console.log(txt.split('\n').slice(0, 40).join('\n'));
await browser.close(); closeServer();
