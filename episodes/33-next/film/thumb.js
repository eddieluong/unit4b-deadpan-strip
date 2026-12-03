// UNIT 4B · Tập 24 thumbnail bases (A hook, B night-vision, C punch). Text is added by thumbsheet.py.
import { W, H, ctx, paper, panel, boilFrame } from './flat.js';
import { hook, night, NIGHT_STILL, punch } from './keys.js';
const T = [() => hook({ t: 0.1 }), () => { ctx.save(); ctx.translate(0, 70); night({ ...NIGHT_STILL, t: 0.1, noBlink: true }); ctx.restore(); }, () => punch({})];
function render(i) {
  window.T_NOW = 0.1; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none';
  paper(ctx, W, H, 11);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); T[Math.round(i)](); ctx.restore();
  panel(ctx, 6, 6, W - 12, H - 12, 5, null, boilFrame(0.1));
}
window.render = render; window.TEXTS = () => []; window.DUR = 3;
(async () => {
  for (const [fam, file, weight] of [['Patrick Hand', 'fonts/patrick-hand-latin-400-normal.woff2', '400'], ['Fredoka', 'fonts/fredoka-latin-600-normal.woff2', '600']]) {
    const f = new FontFace(fam, `url(${file})`, { weight }); await f.load(); document.fonts.add(f);
  }
  render(0); window.READY = true;
})();
