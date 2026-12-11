"""Tap 27 mix: Steve voice (seed 2701) + synth sfx + light bed ducked, -14 LUFS. -> out/mix.wav"""
import os, sys, subprocess
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, os.path.expanduser('~/lemo-opuscar'))
from core.audio import sfx as S, pluck as P, sampler as SM
HERE = os.path.dirname(os.path.abspath(__file__)); SR = S.SR; DUR = 22.0
buf = np.zeros((int(DUR * SR) + SR // 2, 2)); np.random.seed(7)
tt = lambda d: np.arange(int(round(d * SR))) / SR
db = lambda x: 10 ** (x / 20)
voice_on = np.zeros(len(buf))
for l, at, g in [('l1', .2, 0), ('l2', 1.95, 0), ('l3', 4.1, -3), ('l4', 5.55, 0), ('l5', 7.45, 2), ('l6', 9.3, -3), ('l8', 13.25, 0)]:
    a, sr = sf.read(os.path.join(HERE, 'voice', f'2701_{l}.wav'))
    if a.ndim > 1: a = a.mean(1)
    v = S.norm(resample_poly(a, SR, sr) if sr != SR else a, 0.9)
    S.add(buf, v, at, 0.95 * db(g), 0.0); voice_on[int(at * SR):int((at + len(v) / SR) * SR)] = 1
mus = np.zeros_like(buf); t, i = 0.0, 0
while t < 16.4:
    S.add(mus, P.pluck('upright_bass_pizz', ['C2', 'G2', 'A2', 'F2'][i % 4], 0.8, vel=0.4), t, 0.24)
    if i % 2: S.add(mus, SM.note('harp', 'B5', 0.6, vel=0.1), t + 0.4, 0.08, 0.3)
    t += 0.8; i += 1
env = np.clip(1 - 0.65 * S.lp(voice_on, 8), 0.35, 1); mus *= S.lp(env, 30)[:, None]
fol = np.zeros_like(buf)
def F(x, t, g, p=0.0): S.add(fol, x, t, g, p)
N = lambda d: np.resize(S.noise(d), len(tt(d)))
def tone(f0, f1, d, e=6):
    n = tt(d); f = np.linspace(f0, f1, len(n)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * e)
def clack(): d = .15; n = tt(d); return S.norm(tone(900, 500, d, 30) + S.bp(N(d), 1500, 5000) * np.exp(-n * 40))
def thud(): d = .5; n = tt(d); return S.norm(np.sin(2 * np.pi * (90 - 40 * n) * n) * np.exp(-n * 9) + S.lp(N(d), 300) * S.env_exp(d, .05) * .5)
def whoosh(d=.4): return S.norm(S.bp(N(d), 400, 3500) * np.sin(np.pi * tt(d) / d) ** 1.5) * .8
def skid(): d = .5; n = tt(d); return S.norm(S.bp(N(d), 1200, 4000) * np.exp(-n * 5)) * .7
def beep(): n = tt(.18); return np.sin(2 * np.pi * 1760 * n) * np.minimum(1, n * 200) * np.minimum(1, (.18 - n) * 200) * .8
def klunk(): d = .35; n = tt(d); return S.norm(np.sin(2 * np.pi * (120 - 60 * n) * n) * np.exp(-n * 14) + S.hp(N(d), 2000) * np.exp(-n * 60) * .5)
def chime(): n = tt(.9); return S.norm((np.sin(2 * np.pi * 1047 * n) + .5 * np.sin(2 * np.pi * 1568 * n)) * np.exp(-n * 5)) * .6
def hum(d): n = tt(d); x = np.sin(2 * np.pi * 100 * n) + .5 * np.sin(2 * np.pi * 200 * n); return S.norm(x * np.minimum(1, n * 12) * np.minimum(1, (d - n) * 12)) * .8
def sting(): d = 1.1; n = tt(d); x = sum(np.sin(2 * np.pi * f * n + .6 * np.sin(2 * np.pi * 5.5 * n)) for f in (220, 262, 330, 392)); return S.norm(x * np.exp(-n * 2.6) * np.minimum(1, n * 30)) * .8
def tink(): n = tt(.6); return S.norm((np.sin(2 * np.pi * 3100 * n) + .6 * np.sin(2 * np.pi * 4650 * n)) * np.exp(-n * 12))
F(thud(), 0.05, .5); F(whoosh(.5), 0.2, .35)           # door bang, sprint
F(skid(), 1.6, .6); F(thud(), 2.3, .3)
F(whoosh(.3), 4.1, .4)                                  # price tag
F(whoosh(.7), 6.2, .45)                                 # rack spin
for tl in (7.6, 8.0, 8.4, 8.8): F(klunk(), tl, .7)      # switches
F(hum(1.4), 7.5, .12)
F(whoosh(.35), 9.05, .5); F(chime(), 9.9, .35)
F(klunk(), 11.95, .5); F(beep(), 12.45, .6)
F(whoosh(.3), 13.5, .3); F(thud(), 13.6, .35); F(thud(), 13.62, .3)
F(tink(), 16.6, .8)                                     # the silent punch: one lid tink
F(sting(), 19.3, .3); F(whoosh(.5), 19.7, .5); F(thud(), 20.5, .5)
buf += fol + mus
buf *= 0.9 / np.abs(buf).max()
for ch in (0, 1): buf[:, ch] = S.limit(S.compress(buf[:, ch], thr=.1, ratio=5), .28)
buf = buf[:int(DUR * SR)]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
raw, out = os.path.join(HERE, 'out', 'mix_raw.wav'), os.path.join(HERE, 'out', 'mix.wav')
sf.write(raw, buf.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-ar', str(SR), out], check=True)
print('mix.wav', round(len(buf) / SR, 2), 's')
