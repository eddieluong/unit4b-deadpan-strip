// UNIT 4B · Tập 24 "The Empty Ice Tray" — 3 KEY STILLS (hook, mid night-vision, punch). Compositions live in keys.js.
import { W, H, ctx, title, paper, panel, boilFrame } from './flat.js';
import { capText } from './props.js';
import { hook, night, NIGHT_STILL, punch } from './keys.js';

const TITLE = ['POV: someone put the', 'ice tray back EMPTY'];
function still1() { hook({ t: 0.1 }); title(TITLE); capText(['EMPTY. Again.'], ['EMPTY']); }
function still2() { night(NIGHT_STILL); title(TITLE); capText(['ZOOM. IN.'], ['ZOOM']); }
function still3() { punch({}); title(TITLE); capText(['…Could be ANYONE.'], ['ANYONE']); }

const STILLS = [still1, still2, still3];
function render(i) {
  window.T_NOW = 0.1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none';
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); STILLS[Math.round(i)](); ctx.restore();
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(0.1));
}
window.render = render; window.TEXTS = () => []; window.DUR = 3;
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  render(0); window.READY = true;
})();
