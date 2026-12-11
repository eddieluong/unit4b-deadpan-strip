// usage (from repo root): node styles/deadpan-strip/rig/sheet/shot.mjs <page.html> <out.png> [w h]
import { chromium } from '/home/honglv/lemo-opuscar/node_modules/playwright-core/index.mjs';
import { serve } from '/home/honglv/lemo-opuscar/core/render/serve.mjs';
import { EXE, ARGS } from '/home/honglv/lemo-opuscar/core/render/browser.mjs';
import path from 'path';
const ROOT = process.cwd();
const [pg, out, w = 1500, h = 700] = process.argv.slice(2);
const { port } = await serve(ROOT);
const b = await chromium.launch({ executablePath: EXE, args: ARGS });
const p = await b.newPage({ viewport: { width: +w, height: +h } });
p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('CONSOLE', m.text().slice(0, 300)); });
await p.goto(`http://127.0.0.1:${port}/${path.relative(ROOT, path.resolve(pg))}`);
await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
await p.screenshot({ path: out });
await b.close(); process.exit(0);
