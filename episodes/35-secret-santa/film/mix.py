"""Tap26 mix. HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python mix.py -> out/mix.wav"""
import os, sys, json, subprocess
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, os.path.expanduser('~/lemo-opuscar'))
from core.audio import sfx as S, pluck as P, sampler as SM
HERE = os.path.dirname(os.path.abspath(__file__)); SR = S.SR
TL = json.load(open(os.path.join(HERE, 'timeline.json'))); DUR = TL['DUR']
buf = np.zeros((int(DUR * SR) + SR // 2, 2)); np.random.seed(26)
tt = lambda d: np.arange(int(round(d * SR))) / SR
db = lambda x: 10 ** (x / 20)
voice_on = np.zeros(len(buf))
G = {'l1': 0, 'l2': 0, 'l3': -3, 'l4': 2, 'l5': 0, 'l6': -4}
for k, g in G.items():
    a, sr = sf.read(os.path.join(HERE, 'voice', f"{TL['voice_seed']}_{k}.wav"))
    if a.ndim > 1: a = a.mean(1)
    v = S.norm(resample_poly(a, SR, sr) if sr != SR else a, 0.9)
    at = TL[k]; S.add(buf, v, at, 0.95 * db(g), 0.0)
    voice_on[int(at * SR):int(min(len(voice_on), (at + len(v) / SR) * SR))] = 1
mus = np.zeros_like(buf); t, i = 0.0, 0
while t < DUR:
    S.add(mus, P.pluck('upright_bass_pizz', ['C2', 'G2', 'A2', 'F2'][i % 4], 0.8, vel=0.4), t, 0.22)
    if i % 2: S.add(mus, SM.note('harp', 'B5', 0.6, vel=0.1), t + 0.4, 0.08, 0.3)
    t += 0.8; i += 1
env = np.clip(1 - 0.65 * S.lp(voice_on, 8), 0.35, 1); mus *= S.lp(env, 30)[:, None]
fol = np.zeros_like(buf)
def F(x, t, g, p=0.0): S.add(fol, x, t, g, p)
N = lambda d: np.resize(S.noise(d), len(tt(d)))
def tone(f0, f1, d, e=6):
    n = tt(d); f = np.linspace(f0, f1, len(n)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * e)
def chunk(): d = 0.18; n = tt(d); return S.norm(tone(1200, 400, d, 28) + S.bp(N(d), 1500, 5000) * np.exp(-n * 40) + np.sin(2*np.pi*80*n)*np.exp(-n*20))
def whoosh(): d = 0.45; return S.norm(S.bp(N(d), 400, 3500) * np.sin(np.pi * tt(d) / d) ** 1.5) * 0.8
def sting(): d = 1.2; n = tt(d); x = sum(np.sin(2 * np.pi * f * n + 0.6 * np.sin(2 * np.pi * 5.5 * n)) for f in (220, 261.6 * 1.003, 329.6, 392 * 0.997)); return S.norm(x * np.exp(-n * 2.6) * np.minimum(1, n * 30)) * 0.8
def pop(): d = 0.12; n = tt(d); return S.norm(tone(700, 1400, d, 25))
l2, l3, l4 = TL['l2'], TL['l3'], TL['l4']
C = [0.3, l2 + 1.62, l3 + 2.14, l4 + 2.0]
for i, c in enumerate(C): F(chunk(), c, 0.55)
for i in range(12): F(chunk(), C[3] + 0.1 + i * 0.075, 0.28)
F(chunk(), TL['chunk_btn'], 0.6)
for k in ('ins1', 'ins2', 'ins3'): F(whoosh(), TL[k] - 0.05, 0.4); F(pop(), TL[k] + 0.08, 0.35)
F(whoosh(), TL['reveal'] - 0.2, 0.5); F(sting(), TL['reveal'], 0.32)
buf += fol + mus
buf *= 0.9 / np.abs(buf).max()
for ch in (0, 1): buf[:, ch] = S.limit(S.compress(buf[:, ch], thr=.1, ratio=5), .28)
buf = buf[:int(DUR * SR)]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
raw, out = os.path.join(HERE, 'out', 'mix_raw.wav'), os.path.join(HERE, 'out', 'mix.wav')
sf.write(raw, buf.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-ar', str(SR), out], check=True)
print('mix.wav', round(len(buf) / SR, 2), 's')
