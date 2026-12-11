import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
import fs from 'fs'; fs.mkdirSync('thumbs', { recursive: true });
const { browser, page } = await openDemo('.', { w: 1080, h: 1920, warnings: true });
await page.evaluate(() => { window.NOCAP = true; });
const T = { A: 0.55, B: 5.62, C: 17.45 };
for (const [k, t] of Object.entries(T)) { await page.evaluate(t => window.render(t), t); await page.screenshot({ path: `thumbs/base_${k}.png`, type: 'png' }); }
await browser.close(); closeServer();
