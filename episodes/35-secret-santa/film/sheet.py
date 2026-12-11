import sys, glob
from PIL import Image, ImageDraw
d, out, cols, w = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
fs = sorted(glob.glob(d + '/t*.png'), key=lambda f: float(f.split('/t')[-1][:-4]))
ims = [Image.open(f).convert('RGB') for f in fs]; h = int(w * 1920 / 1080)
rows = (len(ims) + cols - 1) // cols; S = Image.new('RGB', (cols * w, rows * h), (20, 20, 20)); dr = ImageDraw.Draw(S)
for i, (f, im) in enumerate(zip(fs, ims)):
    x, y = (i % cols) * w, (i // cols) * h; S.paste(im.resize((w, h)), (x, y)); dr.text((x + 6, y + 6), f.split('/t')[-1][:-4], fill=(255, 255, 0))
S.save(out)
