import subprocess, sys, os, glob
from PIL import Image, ImageDraw, ImageFont
mp4 = sys.argv[1]; tag = sys.argv[2] if len(sys.argv)>2 else 'r1'
t0=float(sys.argv[3]) if len(sys.argv)>3 else 0; t1=float(sys.argv[4]) if len(sys.argv)>4 else 99
d='out/review/'+tag; os.makedirs(d,exist_ok=True)
for f in glob.glob(d+'/*'): os.remove(f)
subprocess.run(['ffmpeg','-v','error','-y','-i',mp4,'-vf','fps=10,scale=216:384',d+'/f_%04d.png'],check=True)
fs=sorted(glob.glob(d+'/f_*.png')); f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
sel=[(i,p) for i,p in enumerate(fs) if t0<=i/10<t1]
for s in range(0,len(sel),40):
    sh=Image.new('RGB',(10*220+4,4*388+4),'#222'); dr=ImageDraw.Draw(sh)
    for k,(i,p) in enumerate(sel[s:s+40]):
        x,y=4+(k%10)*220,4+(k//10)*388; sh.paste(Image.open(p).convert('RGB'),(x,y)); dr.rectangle([x,y,x+62,y+26],fill='black'); dr.text((x+3,y+1),f'{i/10:.1f}',fill='yellow',font=f)
    sh.save(f'{d}/sheet_{sel[s][0]/10:05.1f}.png')
