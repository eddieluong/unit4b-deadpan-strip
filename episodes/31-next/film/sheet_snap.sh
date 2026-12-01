#!/bin/sh
node snap.mjs . "$@" > out/tmp/snap.log 2>&1; head -n 6 out/tmp/snap.log | cut -c1-200
python3 - <<'PY'
from PIL import Image, ImageDraw
import glob
fs=sorted(glob.glob('out/tmp/f_*.png'),key=lambda p:float(p.split('f_')[1][:-4]))
w,h=270,480; cols=7; rows=-(-len(fs)//cols)
sh=Image.new('RGB',(cols*w,rows*h)); d=ImageDraw.Draw(sh)
for i,p in enumerate(fs):
    sh.paste(Image.open(p).convert('RGB').resize((w,h)),((i%cols)*w,(i//cols)*h)); d.text(((i%cols)*w+4,(i//cols)*h+4),p.split('f_')[1][:-4],fill='yellow')
sh.save('out/tmp/snapsheet.png'); print(len(fs))
PY
