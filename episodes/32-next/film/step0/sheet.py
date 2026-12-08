import subprocess, os, sys
from PIL import Image, ImageDraw, ImageFont
FILM=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ROOT=os.path.abspath(os.path.join(FILM,'../../..'))
OLD=os.path.join(ROOT,'episodes/32-next/release/Tap23-forgot-why.mp4'); NEW=os.path.join(FILM,'step0/out/step0-new.mp4')
tmp=os.path.join(FILM,'step0/out/cells'); os.makedirs(tmp,exist_ok=True)
W,H,LW=300,533,70
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',16)
rows=[('OLD',OLD,9.0,0.0),('NEW',NEW,0.0,0.0),('OLD',OLD,9.0,3.0),('NEW',NEW,0.0,3.0)]
sheet=Image.new('RGB',(LW+6*W,4*H),(20,20,20)); d=ImageDraw.Draw(sheet)
for r,(tag,src,base,t0) in enumerate(rows):
    for c in range(6):
        t=t0+c*0.5; p=f'{tmp}/{r}_{c}.png'
        subprocess.run(['ffmpeg','-v','error','-y','-ss',str(base+t),'-i',src,'-frames:v','1','-vf',f'scale={W}:{H}',p],check=True)
        im=Image.open(p).convert('RGB'); sheet.paste(im,(LW+c*W,r*H))
        lab=f'{tag} {base+t:.1f}s' if tag=='OLD' else f'NEW {t:.1f}s'
        x,y=LW+c*W+6,r*H+6; d.rectangle([x-3,y-2,x+len(lab)*10+3,y+20],fill=(0,0,0)); d.text((x,y),lab,font=f,fill=(255,230,80) if tag=='NEW' else (200,200,200))
    col=(255,230,80) if tag=='NEW' else (200,200,200)
    d.text((8,r*H+H//2-10),tag,font=f,fill=col); d.text((8,r*H+H//2+12),'0-2.5s' if t0==0 else '3-5.5s',font=f,fill=col)
out=os.path.join(ROOT,'channel/sheets/step0-tap23-old-vs-new.png'); sheet.save(out); sheet.resize((sheet.width//2,sheet.height//2)).save(os.path.join(tmp,'sheet_half.png')); print(out)
