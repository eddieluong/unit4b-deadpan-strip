import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
import fs from 'fs';
const outDir = process.argv[2]; fs.mkdirSync(outDir, { recursive: true });
const times = process.argv.slice(3).map(Number);
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, q: '', warnings: true });
page.on('pageerror', e => console.log('PAGEERR', e.message));
page.on('console', m => { if (m.type() === 'error') console.log('CONERR', m.text()); });
await page.waitForFunction(() => window.READY, null, { timeout: 30000 });
for (const t of times) { await page.evaluate(t => window.render(t), t); await page.screenshot({ path: `${outDir}/t${t.toFixed(2)}.png`, type: 'png' }); }
await browser.close(); closeServer();
