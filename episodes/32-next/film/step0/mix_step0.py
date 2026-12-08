"""Step 0 mix: 3 voice clips + synth sfx + light pluck bed (ducked), -14 LUFS. Run: HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python step0/mix_step0.py -> step0/out/mix.wav"""
import os, sys, subprocess
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, os.path.expanduser('~/lemo-opuscar'))
from core.audio import sfx as S, pluck as P, sampler as SM
HERE = os.path.dirname(os.path.abspath(__file__)); FILM = os.path.dirname(HERE); SR = S.SR; DUR = 6.0
buf = np.zeros((int(DUR * SR) + SR // 2, 2)); np.random.seed(5)
tt = lambda d: np.arange(int(round(d * SR))) / SR
db = lambda x: 10 ** (x / 20)
voice_on = np.zeros(len(buf))
for fn, at, g in [('5101_l1.wav', 0.30, 0), ('5101_l2.wav', 1.45, -3), ('5101_l3.wav', 2.80, 1)]:
    a, sr = sf.read(os.path.join(FILM, 'voice', 'step0', fn))
    if a.ndim > 1: a = a.mean(1)
    v = S.norm(resample_poly(a, SR, sr) if sr != SR else a, 0.9)
    S.add(buf, v, at, 0.95 * db(g), 0.0); voice_on[int(at * SR):int((at + len(v) / SR) * SR)] = 1
# music bed: bass pluck + sparse harp, ducked ~ -8 dB under voice, mute-ish during the thuds is not needed
mus = np.zeros_like(buf); t, i = 0.0, 0
while t < DUR:
    S.add(mus, P.pluck('upright_bass_pizz', ['C2', 'G2', 'A2', 'F2'][i % 4], 0.8, vel=0.4), t, 0.26)
    if i % 2: S.add(mus, SM.note('harp', 'B5', 0.6, vel=0.1), t + 0.4, 0.09, 0.3)
    t += 0.8; i += 1
env = np.clip(1 - 0.65 * S.lp(voice_on, 8), 0.35, 1); mus *= S.lp(env, 30)[:, None]
fol = np.zeros_like(buf)
def F(x, t, g, p=0.0): S.add(fol, x, t, g, p)
N = lambda d: np.resize(S.noise(d), len(tt(d)))
def tone(f0, f1, d, e=6):
    n = tt(d); f = np.linspace(f0, f1, len(n)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * e)
def clack(): d = 0.15; n = tt(d); return S.norm(tone(900, 500, d, 30) + S.bp(N(d), 1500, 5000) * np.exp(-n * 40))
def thud(): d = 0.5; n = tt(d); return S.norm(np.sin(2 * np.pi * (90 - 40 * n) * n) * np.exp(-n * 9) + S.lp(N(d), 300) * S.env_exp(d, 0.05) * 0.5)
def soft(): d = 0.5; n = tt(d); return S.norm(np.sin(2 * np.pi * (70 - 25 * n) * n) * np.exp(-n * 7) + S.lp(N(d), 250) * S.env_exp(d, 0.12) * 0.3)
def snap(): d = 0.3; n = tt(d); return S.norm(S.hp(N(d), 1500) * np.exp(-n * 25) + tone(2500, 900, d, 20) * 0.5)
def whoosh(): d = 0.45; return S.norm(S.bp(N(d), 400, 3500) * np.sin(np.pi * tt(d) / d) ** 1.5) * 0.8
def tink(): n = tt(0.5); return S.norm((np.sin(2 * np.pi * 3100 * n) + 0.6 * np.sin(2 * np.pi * 4650 * n) + 0.3 * np.sin(2 * np.pi * 6900 * n)) * np.exp(-n * 16))
def bonk(): d = 0.45; n = tt(d); return S.norm(np.sin(2 * np.pi * (140 - 70 * n) * n) * np.exp(-n * 10) + S.lp(N(d), 600) * np.exp(-n * 30) * 0.8)
def hum(d): n = tt(d); x = np.sin(2 * np.pi * 100 * n) + 0.5 * np.sin(2 * np.pi * 200 * n) + 0.15 * S.bp(N(d), 300, 1200); return S.norm(x * np.minimum(1, n * 12) * np.minimum(1, (d - n) * 12)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.9 * n))
def sting(): d = 1.1; n = tt(d); x = sum(np.sin(2 * np.pi * f * n + 0.6 * np.sin(2 * np.pi * 5.5 * n)) for f in (220, 261.6 * 1.003, 329.6, 392 * 0.997)); return S.norm(x * np.exp(-n * 2.6) * np.minimum(1, n * 30)) * 0.8
F(clack(), 0.18, 0.5); F(hum(2.28), 0.18, 0.07)
F(soft(), 1.92, 0.55); F(clack(), 2.02, 0.5); F(soft(), 2.36, 0.55)
F(snap(), 2.74, 0.6)
F(whoosh(), 3.55, 0.45); F(sting(), 3.57, 0.30)
F(bonk(), 5.45, 0.9); F(tink(), 5.47, 0.6)
buf += fol + mus
buf *= 0.9 / np.abs(buf).max()
for ch in (0, 1): buf[:, ch] = S.limit(S.compress(buf[:, ch], thr=.1, ratio=5), .28)
buf = buf[:int(DUR * SR)]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
raw, out = os.path.join(HERE, 'out', 'mix_raw.wav'), os.path.join(HERE, 'out', 'mix.wav')
sf.write(raw, buf.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-ar', str(SR), out], check=True)
print('mix.wav', round(len(buf) / SR, 2), 's')
