import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
const times = process.argv.slice(3).map(Number);
const { browser, page } = await openDemo(process.argv[2] || '.', { w: 1080, h: 1920, q: 'step0=1', warnings: true });
page.on('pageerror', e => console.log('PAGEERR', e.message));
await page.waitForFunction(() => window.READY, null, { timeout: 30000 });
for (const t of times) { await page.evaluate(t => window.render(t), t); await page.screenshot({ path: `step0/stills/t${t.toFixed(2)}.png`, type: 'png' }); console.log(t); }
await browser.close(); closeServer();
