import subprocess, numpy as np, json, sys
src = sys.argv[1] if len(sys.argv) > 1 else '../release/Tap26-secret-santa.mp4'
W, H = 135, 240
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', src, '-vf', f'fps=10,scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(float)
TL = json.load(open('timeline.json'))
planned = [0, 1.4, 2.6, TL['r5'], TL['l5'], TL['ins1'], TL['ins2'], TL['ins3'], TL['ins3'] + 0.4, TL['r7'], TL['reveal'], TL['l6'], TL['btn'], TL['cut']]
out = []
d = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2)); med = np.median(d)
for i, v in enumerate(d):
    t = (i + 1) / 10
    if v > max(6, 3 * med) and not any(abs(t - p) < 0.16 for p in planned): out.append(f'spike {t:.1f}s diff {v:.1f} (median {med:.1f})')
band = fr[:, 60:200, :]   # character band
run = 0
for i in range(1, len(fr)):
    run = run + 1 if np.abs(band[i] - band[i - 1]).mean() < 0.25 else 0
    if run == 10: out.append(f'frozen > 1.0 s ending {i/10:.1f}s')
for i, f in enumerate(fr):
    if f.mean() < 8 or f.std() < 4: out.append(f'near-uniform frame {i/10:.1f}s mean {f.mean():.0f} std {f.std():.0f}')
print('\n'.join(out) or 'no findings'); print('median diff', round(med, 2), 'frames', len(fr))
