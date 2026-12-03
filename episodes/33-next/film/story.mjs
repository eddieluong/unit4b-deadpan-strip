// node story.mjs → stills/story_*.png (storyfix keyframes, ?story=1)
import { openDemo, closeServer } from '/home/honglv/lemo-opuscar/core/render/page.mjs';
const { browser, page } = await openDemo(process.argv[2] || '.', { w: 1080, h: 1920, q: 'story=1', warnings: true });
page.on('pageerror', e => console.log('PAGEERR', e.message));
const names = await page.evaluate(() => window.NAMES);
for (let i = 0; i < names.length; i++) { await page.evaluate(i => window.render(i), i); await page.screenshot({ path: `stills/story_${names[i]}.png`, type: 'png' }); console.log(names[i]); }
await browser.close(); closeServer();
