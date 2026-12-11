"""Mix for Tap 25 Wrapping Paper: voice_mix + synthesised sfx (clack, thud, whoosh, squeak, rattle, ding) + light pluck bed (-8 dB under voice), music muted for the silent beats. Run: ~/lemo-opuscar/.venv/bin/python mix.py -> out/mix.wav"""
import json, os, sys, subprocess
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
sys.path.insert(0, os.path.expanduser('~/lemo-opuscar'))
from core.audio import sfx as S, pluck as P, sampler as SM
HERE = os.path.dirname(os.path.abspath(__file__)); SR = S.SR
ev = json.load(open(os.path.join(HERE, 'events.json'))); T = ev['T']; EV = ev['ev']
TL = json.load(open(os.path.join(HERE, 'voice', 'film_timeline.json'))); DUR = TL['total']
buf = np.zeros((int(DUR * SR) + SR // 2, 2)); np.random.seed(9)
tt = lambda d: np.arange(int(d * SR)) / SR
GAIN = {'l1': 0, 'l2': 0, 'l3': 0, 'l5': 0, 'l6': -3, 'l7': 2, 'l9': -4}
for l in TL['lines']:
    a, sr = sf.read(os.path.join(HERE, 'voice', os.path.basename(l['file'])))
    if a.ndim > 1: a = a.mean(1)
    if sr != SR: a = resample_poly(a, SR, sr)
    a = S.norm(a, 0.9) * 10 ** (GAIN.get(l['id'], 0) / 20)
    S.add(buf, a, l['at'], 0.95, 0.0)
voice_on = np.zeros(len(buf))
for l in TL['lines']: voice_on[int(l['at'] * SR):int(min(l['at'] + l['dur'], DUR) * SR)] = 1
mus = np.zeros_like(buf); t, i = 0.0, 0
while t < DUR:
    S.add(mus, P.pluck('upright_bass_pizz', ['C2', 'G2', 'A2', 'F2'][i % 4], 0.8, vel=0.4), t, 0.3)
    if i % 2: S.add(mus, SM.note('harp', 'B5', 0.6, vel=0.1), t + 0.4, 0.1, 0.3)
    t += 0.8; i += 1
env = np.clip(1 - 0.6 * S.lp(voice_on, 8), 0.4, 1)   # ~ -8 dB under dialogue
for a0, a1 in T['mutes']:
    env[int(a0 * SR):int(a1 * SR)] = 0   # silent beats: 4b peace, 8b + punch lead-in
env = S.lp(env, 30); mus *= env[:, None]
fol = np.zeros_like(buf)
def F(x, t, g, p=0.0): S.add(fol, x, t, g, p)
def tone(f0, f1, d, e=6):
    n = tt(d); f = np.linspace(f0, f1, len(n)); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-n * e)
def blip(): return S.norm(tone(1500, 1500, 0.09, 30)) * 0.5
def twang(): d = 0.7; n = tt(d); return S.norm(np.sin(2 * np.pi * np.cumsum(260 + 60 * np.exp(-n * 6) * np.sin(2 * np.pi * 30 * n)) / SR) * np.exp(-n * 5))
def scrape(): d = 0.28; return S.norm(S.bp(S.noise(d), 150, 900) * S.env_exp(d, 0.02) * (1 + 0.5 * np.sin(2 * np.pi * 40 * tt(d)))) * 0.8
def clack(): d = 0.15; n = tt(d); return S.norm(tone(900, 500, d, 30) + S.bp(S.noise(d), 1500, 5000) * np.exp(-n * 40))
def thud(): d = 0.5; n = tt(d); return S.norm(np.sin(2 * np.pi * (90 - 40 * n) * n) * np.exp(-n * 9) + S.lp(S.noise(d), 300) * S.env_exp(d, 0.05) * 0.5)
def spark(): d = 0.25; n = tt(d); return S.norm(S.bp(S.noise(d), 3000, 9000) * np.exp(-n * 18) * (1 + np.sin(2 * np.pi * 90 * n)))
def ding(): n = tt(0.9); return S.norm((np.sin(2 * np.pi * 1320 * n) + 0.3 * np.sin(2 * np.pi * 2640 * n)) * np.exp(-n * 5))
def whoosh(): d = 0.4; return S.norm(S.bp(S.noise(d), 500, 3500) * np.sin(np.pi * tt(d) / d)) * 0.7
def pop(): d = 0.25; return S.norm(S.bp(S.noise(d), 800, 5000) * S.env_exp(d, 0.03) + tone(900, 200, d, 14) * 0.6)
def power(): return S.norm(tone(900, 60, 0.8, 4))
def ping(): n = tt(0.7); return S.norm((np.sin(2 * np.pi * 1760 * n) + 0.4 * np.sin(2 * np.pi * 2349 * n)) * np.exp(-n * 7))
def ping_soft(): return ping() * 0.5
def chirp():
    d = 0.16; n = tt(d); f = 3200 + 900 * np.sin(2 * np.pi * 18 * n); return S.norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * n / d)) * 0.5
def led(): return S.norm(tone(1100, 1100, 0.07, 28)) * 0.6
G = {'blip': (blip, .22), 'twang': (twang, .6), 'scrape': (scrape, .5), 'clack': (clack, .5), 'thud': (thud, .8), 'spark': (spark, .5), 'ding': (ding, .5), 'whoosh': (whoosh, .45), 'pop': (pop, .8), 'power': (power, .55), 'led': (led, .4), 'ping': (ping, .55), 'ping_soft': (ping_soft, .4), 'chirp': (chirp, .3)}
N = lambda d: np.resize(S.noise(d), len(tt(d)))
def flush():   # loud centred toilet flush through the wall: rush + gurgle swell, ~1.7 s
    d = 1.7; n = tt(d); r = S.bp(N(d), 200, 4500) * (1 - np.exp(-n * 25)) * np.exp(-np.maximum(n - 0.5, 0) * 1.8)
    g = S.lp(N(d), 500) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * n)) * np.exp(-n * 1.2)
    return S.norm(r + 0.8 * g)
def tink(): n = tt(0.5); return S.norm((np.sin(2 * np.pi * 3100 * n) + 0.6 * np.sin(2 * np.pi * 4650 * n) + 0.3 * np.sin(2 * np.pi * 6900 * n)) * np.exp(-n * 16))
def hiss(): d = 0.9; return S.norm(S.bp(N(d), 2500, 9000) * S.env_exp(d, 0.1)) * 0.8
def steam_hiss(d): n = tt(d); return S.norm(S.bp(N(d), 2000, 8500) * (0.75 + 0.25 * np.sin(2 * np.pi * 0.7 * n)) * np.minimum(1, n * 8) * np.minimum(1, (d - n) * 6))
def shower(d): n = tt(d); return S.norm(S.bp(N(d), 1200, 7000) * np.minimum(1, n * 4))
def pipe_tick(): d = 0.25; n = tt(d); return S.norm(tone(520, 380, d, 22) + S.bp(N(d), 600, 2500) * np.exp(-n * 40) * 0.5)
def tick(): d = 0.08; n = tt(d); return S.norm(tone(2600, 2000, d, 60)) * 0.6
def squeak(): n = tt(0.16); return S.norm(np.sin(2 * np.pi * np.cumsum(1500 + 900 * n / 0.16) / SR) * np.sin(np.pi * n / 0.16))
def rattle(): d = 2.0; n = tt(d); return S.norm(S.bp(N(d), 150, 900) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 14 * n))) * np.linspace(0.2, 1, len(n)))
def crackle(): 
    d = 1.5; x = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        c = S.click(0.7 + 0.5 * np.random.rand(), 0.8); s0 = int(t * SR); x[s0:s0 + len(c)] += c[:len(x) - s0]; t += 0.03 + 0.12 * np.random.rand()
    return S.norm(S.hp(x, 1500))
def snap(): d = 0.3; n = tt(d); return S.norm(S.hp(N(d), 1500) * np.exp(-n * 25) + tone(2500, 900, d, 20) * 0.5)
def buzz(): d = 0.35; n = tt(d); return S.norm(np.sign(np.sin(2 * np.pi * 120 * n)) * 0.6 * np.exp(-n * 6) + S.bp(N(d), 800, 3000) * 0.2 * np.exp(-n * 8))
def rip(): d = 0.45; n = tt(d); return S.norm(S.bp(N(d), 1500, 7000) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 70 * n))) * np.exp(-n * 5) * np.minimum(1, n * 40)) * 0.9
def creak(): d = 0.9; n = tt(d); f = 180 + 60 * np.sin(2 * np.pi * 3 * n) + 40 * n; return S.norm(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.3 * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * n)) * np.sin(np.pi * n / d) + S.bp(N(d), 300, 1200) * 0.15 * np.sin(np.pi * n / d)) * 0.8
def soft(): d = 0.5; n = tt(d); return S.norm(np.sin(2 * np.pi * (70 - 25 * n) * n) * np.exp(-n * 7) + S.lp(N(d), 250) * S.env_exp(d, 0.12) * 0.3)
G.update({'buzz': (buzz, .5), 'rip': (rip, .5), 'creak': (creak, .35), 'soft': (soft, .6)})
G.update({'flush': (flush, 1.0), 'tink': (tink, .7), 'hiss': (hiss, .5), 'pipe_tick': (pipe_tick, .6), 'tick': (tick, .35), 'squeak': (squeak, .35), 'rattle': (rattle, .45), 'crackle': (crackle, .6), 'snap': (snap, .5)})
for e in EV:
    fn, g = G[e['n']]; F(fn(), e['t'], g)
for a0, a1 in ev.get('shower', []): F(shower(a1 - a0), a0, 0.07)
for a0, a1 in ev.get('hiss', []): F(steam_hiss(a1 - a0), a0, 0.5)
def taps(d):
    x = np.zeros(int(d * SR)); t = 0.0
    while t < d - 0.05:
        c = S.click(0.6 + 0.5 * np.random.rand(), 0.6); s0 = int(t * SR); x[s0:s0 + len(c)] += c[:len(x) - s0]; t += 0.06 + 0.04 * np.random.rand()
    return S.norm(x)
for a0, a1 in ev.get('taps', []): F(taps(a1 - a0), a0, 0.4)
buf += fol + mus
buf *= 0.9 / np.abs(buf).max()
for ch in (0, 1): buf[:, ch] = S.limit(S.compress(buf[:, ch], thr=.1, ratio=5), .28)
buf = buf[:int(DUR * SR)]
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
raw, out = os.path.join(HERE, 'out', 'mix_raw.wav'), os.path.join(HERE, 'out', 'mix.wav')
sf.write(raw, buf.astype(np.float32), SR)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11,alimiter=limit=0.7:level=false', '-ar', str(SR), out], check=True)
print('mix.wav', round(len(buf) / SR, 2), 's')
