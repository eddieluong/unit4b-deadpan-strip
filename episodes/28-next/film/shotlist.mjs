import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, warnings: true });
const r = await page.evaluate(() => ({ s: window.SHOTSTARTS, d: window.DUR }));
const L = r.s.map((a, i) => `${i + 1}\tstart ${a.toFixed(2)}\tdur ${((r.s[i + 1] ?? r.d) - a).toFixed(2)}`);
console.log(`${process.argv[2]}\n` + L.join('\n') + `\nshots ${r.s.length}  shortest ${Math.min(...r.s.map((a, i) => (r.s[i + 1] ?? r.d) - a)).toFixed(2)}  total ${r.d}`);
await browser.close(); closeServer();
