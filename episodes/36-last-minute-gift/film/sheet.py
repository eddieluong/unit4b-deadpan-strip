import sys,glob
from PIL import Image
d=sys.argv[1]; out=sys.argv[2]; sc=float(sys.argv[3]) if len(sys.argv)>3 else 0.25
fs=sorted(glob.glob(d+'/t*.png'),key=lambda p:float(p.split('/t')[-1][:-4]))
w,h=int(1080*sc),int(1920*sc); n=len(fs); cols=min(n,6); rows=(n+cols-1)//cols
sh=Image.new('RGB',(w*cols,h*rows))
for i,f in enumerate(fs): sh.paste(Image.open(f).convert('RGB').resize((w,h)),((i%cols)*w,(i//cols)*h))
sh.save(out)
