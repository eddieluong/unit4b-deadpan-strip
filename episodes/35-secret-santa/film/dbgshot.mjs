import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
const out = process.argv[2], times = process.argv.slice(3).map(Number);
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, q: '', warnings: true });
page.on('pageerror', e => console.log('PAGEERR', e.message));
await page.waitForFunction(() => window.READY, null, { timeout: 30000 });
await page.evaluate(() => { window.DBG = []; window.DBGDRAW = true; });
for (const t of times) { await page.evaluate(t => { window.DBG = []; window.render(t); }, t); await page.screenshot({ path: `${out}/d${t.toFixed(2)}.png`, type: 'png' }); console.log(t, JSON.stringify(await page.evaluate(() => window.DBG.map(d => [d.kind, Math.round(d.cx), Math.round(d.cy), Math.round(d.R)])))); }
await browser.close(); closeServer();
