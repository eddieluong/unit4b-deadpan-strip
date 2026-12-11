import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
import fs from 'fs';
const [,, out, step='1', t0='0', t1='22'] = process.argv;
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, q: '', warnings: true });
page.on('pageerror', e => console.log('PAGEERR', e.message));
await page.waitForFunction(() => window.READY, null, { timeout: 30000 });
const rows = [];
for (let f = Math.round(+t0 * 30); f < Math.round(+t1 * 30); f += +step) {
  const t = f / 30; rows.push({ t, ...(await page.evaluate(t => { window.render(t); return JSON.parse(JSON.stringify(window.DBG)); }, t)) });
}
fs.writeFileSync(out, JSON.stringify(rows)); await browser.close(); closeServer();
