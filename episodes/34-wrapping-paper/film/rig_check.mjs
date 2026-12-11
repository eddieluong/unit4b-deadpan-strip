// Collector for rig_check.py: runs every frame at 30 fps, dumps joints/props/sheets/heads to out/review/rig_frames.json
import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
import fs from 'fs';
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, warnings: true });
page.on('pageerror', e => console.log('PAGEERR', e.message));
const dur = Number(process.argv[2] || 20.6), frames = [];
for (let f = 0; f < Math.round(dur * 30); f++) {
  const t = f / 30;
  const d = await page.evaluate(t => { window.render(t); const g = window.__dbg; return { rigs: g.rigs, props: g.props, sheets: g.sheets, heads: g.heads, objs: g.objs, arms: g.arms, occ: g.occ }; }, t);
  frames.push({ f, t, ...d });
}
fs.mkdirSync('out/review', { recursive: true });
fs.writeFileSync('out/review/rig_frames.json', JSON.stringify(frames));
console.log('frames', frames.length);
await browser.close(); closeServer();
