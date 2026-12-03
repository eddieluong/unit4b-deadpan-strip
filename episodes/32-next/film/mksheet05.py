"""2 s contact sheet of out/Tap19-new-password.mp4 -> out/sheet.png. Run: python mksheet.py [mp4] [out.png]"""
import subprocess, sys, os, glob
from PIL import Image, ImageDraw, ImageFont
mp4 = sys.argv[1] if len(sys.argv) > 1 else 'out/Tap19-new-password.mp4'; out = sys.argv[2] if len(sys.argv) > 2 else 'out/sheet.png'
os.makedirs('out/tmp/sheet05', exist_ok=True)
for f in glob.glob('out/tmp/sheet05/*.png'): os.remove(f)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp4, '-vsync','vfr','-vf', "select=not(mod(n\,15)),scale=180:320", 'out/tmp/sheet05/f_%02d.png'], check=True)
fs = sorted(glob.glob('out/tmp/sheet05/f_*.png')); cols = 10; rows = -(-len(fs) // cols); w, h, pad = 180, 320, 4
sh = Image.new('RGB', (cols * (w + pad) + pad, rows * (h + 30 + pad) + pad), '#222'); d = ImageDraw.Draw(sh); f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
for i, p in enumerate(fs):
    x, y = pad + (i % cols) * (w + pad), pad + (i // cols) * (h + 30 + pad); d.text((x, y + 3), f'{i * 0.5:.1f}', fill='white', font=f); sh.paste(Image.open(p).convert('RGB'), (x, y + 30))
sh.save(out)
