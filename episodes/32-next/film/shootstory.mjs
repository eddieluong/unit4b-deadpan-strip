import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
const { browser, page } = await openDemo(process.argv[2] || '.', { w: 1080, h: 1920, q: 'story=1', warnings: true });
page.on('pageerror', e => console.log('PAGEERR', e.message));
await page.waitForFunction(() => window.READY && window.renderStory, null, { timeout: 30000 });
const names = await page.evaluate(() => window.STORY_NAMES);
for (const n of names) { await page.evaluate(n => window.renderStory(n), n); await page.screenshot({ path: `stills/${n}.png`, type: 'png' }); console.log(n); }
await browser.close(); closeServer();
