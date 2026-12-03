from PIL import Image, ImageDraw, ImageFont
import glob
p=glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf',recursive=True)[0]
f=ImageFont.truetype(p,38); f2=ImageFont.truetype(p,22); ft=ImageFont.truetype(p,170); ft2=ImageFont.truetype(p,130)
OUT='../release/'; SC={'A':'8.5','B':'8.0','C':'7.5'}
SRC={'A':'0.50','B':'3.90','C':'19.00'}
TXT={'A':(['WHY…?'],'#ffd84a',1400),'B':(['THIRD TIME'],'#fff6dc',1330),'C':(['CRIME SCENE'],'#fff6dc',1330)}
for k in 'ABC':
    im=Image.open(f'thumbs/raw_{SRC[k]}.png').convert('RGB'); d=ImageDraw.Draw(im); L,c,y=TXT[k]
    for i,l in enumerate(L):
        fn=ft if len(l)<8 else ft2; w=d.textlength(l,font=fn)
        d.text((540-w/2,y),l,font=fn,fill=c,stroke_width=18,stroke_fill='#2a2230'); d.text((540-w/2,y),l,font=fn,fill=c)
    im.save(f'thumbs/thumb_{k}.png')
big_w=480; big_h=int(big_w*1920/1080); sm_w=150; sm_h=int(sm_w*1920/1080)
pad=30; lab=60; W=pad+3*(big_w+pad); H=lab+big_h+pad+sm_h+pad
sh=Image.new('RGB',(W,H),(245,245,245)); d=ImageDraw.Draw(sh)
for i,k in enumerate('ABC'):
    im=Image.open(f'thumbs/thumb_{k}.png'); im.save(f'{OUT}thumb_{k}.png'); x=pad+i*(big_w+pad)
    d.text((x,10),f'{k}  score {SC[k]}/10',fill=(0,0,0),font=f); sh.paste(im.resize((big_w,big_h),Image.LANCZOS),(x,lab))
    y=lab+big_h+pad; sh.paste(im.resize((sm_w,sm_h),Image.LANCZOS),(x,y)); d.text((x+sm_w+15,y+sm_h//2-12),'phone size',fill=(90,90,90),font=f2)
sh.save(OUT+'thumbsheet.png')
