"""0.1s review: extract 10fps frames, tile 10x4 sheets (216x384 cells, timestamps), auto-checks -> out/review/auto.txt
Usage: python3 review_auto.py [mp4]"""
import subprocess, sys, glob, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
mp4 = sys.argv[1] if len(sys.argv) > 1 else '../release/Tap27-last-minute-gift.mp4'
R = 'out/review'; os.makedirs(R, exist_ok=True)
for f in glob.glob(R + '/f_*.png') + glob.glob(R + '/sheet_*.png'): os.remove(f)
subprocess.run(['ffmpeg','-v','error','-y','-i',mp4,'-vf','fps=10,scale=216:384',R+'/f_%03d.png'],check=True)
fs = sorted(glob.glob(R + '/f_*.png')); fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
CUTS = [13.2, 13.3]  # planned store->home cut on the right half
arr = [np.asarray(Image.open(p).convert('RGB')).astype(np.float32) for p in fs]
out = []
for i in range(1, len(arr)):
    t = i / 10
    dl = np.abs(arr[i][:, :108] - arr[i-1][:, :108]).mean(); dr = np.abs(arr[i][:, 108:] - arr[i-1][:, 108:]).mean()
    out.append((t, dl, dr))
med = np.median([max(a, b) for _, a, b in out]); lines = [f'median diff {med:.2f}']
for t, dl, dr in out:
    d = max(dl, dr)
    if d > max(3 * med, 6) and not any(abs(t - c) < 0.15 for c in CUTS): lines.append(f'SPIKE t={t:.1f} L={dl:.1f} R={dr:.1f}')
for i, a in enumerate(arr):
    if a.std() < 6 or a.mean() < 12: lines.append(f'BLACK/UNIFORM t={i/10:.1f} mean={a.mean():.0f} std={a.std():.0f}')
for name, sl in (('L', slice(0, 108)), ('R', slice(108, 216))):
    run = 0; start = 0
    for i in range(1, len(arr)):
        d = np.abs(arr[i][90:330, sl] - arr[i-1][90:330, sl]).mean()
        if d < 0.35:
            if run == 0: start = i - 1
            run += 1
        else:
            if run >= 10: lines.append(f'FROZEN {name} {start/10:.1f}-{(start+run)/10:.1f}')
            run = 0
    if run >= 10: lines.append(f'FROZEN {name} {start/10:.1f}-{(start+run)/10:.1f}')
open(R + '/auto.txt', 'w').write('\n'.join(lines) + '\n')
per = 40
for s in range(0, len(fs), per):
    sh = Image.new('RGB', (2160, 1536), '#111'); d = ImageDraw.Draw(sh)
    for j, p in enumerate(fs[s:s+per]):
        x, y = (j % 10) * 216, (j // 10) * 384; sh.paste(Image.open(p).convert('RGB'), (x, y))
        d.text((x + 4, y + 4), f'{(s+j)/10:.1f}', fill='yellow', font=fnt, stroke_width=2, stroke_fill='black')
    sh.save(f'{R}/sheet_{s//per}.png')
print('\n'.join(lines))
