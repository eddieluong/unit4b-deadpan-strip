from PIL import Image, ImageDraw, ImageFont
import glob
p=glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf',recursive=True)[0]
fb=ImageFont.truetype(p,150); f=ImageFont.truetype(p,38); f2=ImageFont.truetype(p,22)
OUT='../release/'; TXT={'A':["DON'T","RIP IT"],'B':["47 YEARS","SAME PAPER"],'C':["SAME","PAPER."]}; SC={'A':'9.0','B':'7.5','C':'7.0'}
def stroke(d,xy,s,font,fill):
    d.text(xy,s,font=font,fill=fill,anchor='mm',stroke_width=14,stroke_fill=(42,34,48))
for k in 'ABC':
    im=Image.open(f'thumbs/base_{k}.png').convert('RGB'); d=ImageDraw.Draw(im)
    y0=230 if k!='C' else 230
    for i,s in enumerate(TXT[k]): stroke(d,(540,y0+i*165),s,fb if len(s)<8 else ImageFont.truetype(p,118),(255,216,74) if i else (255,255,255))
    im.save(f'thumbs/thumb_{k}.png'); im.save(f'{OUT}thumb_{k}.png')
big_w=480; big_h=int(big_w*1920/1080); sm_w=150; sm_h=int(sm_w*1920/1080)
pad=30; lab=60; W=pad+3*(big_w+pad); H=lab+big_h+pad+sm_h+pad
sh=Image.new('RGB',(W,H),(245,245,245)); d=ImageDraw.Draw(sh)
for i,k in enumerate('ABC'):
    im=Image.open(f'thumbs/thumb_{k}.png'); x=pad+i*(big_w+pad)
    d.text((x,10),f'{k}  score {SC[k]}/10',fill=(0,0,0),font=f); sh.paste(im.resize((big_w,big_h),Image.LANCZOS),(x,lab))
    y=lab+big_h+pad; sh.paste(im.resize((sm_w,sm_h),Image.LANCZOS),(x,y)); d.text((x+sm_w+15,y+sm_h//2-12),'phone size',fill=(90,90,90),font=f2)
sh.save(OUT+'thumbsheet.png')
