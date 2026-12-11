"""Tập 26: Penny's 6 lines in ONE eleven_v3 take, 2 seeds, split by whisper word times. No speed, no atempo.
  HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python voice_gen.py [seed ...]   (ELEVENLABS_API_KEY from env only)
Writes voice/take_<seed>.wav, voice/<seed>_l<n>.wav, voice/words.json (per clip), voice/report_<seed>.json"""
import json, os, re, sys, urllib.request
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'voice'); os.makedirs(OUT, exist_ok=True)
SR = 24000; SEEDS = [int(a) for a in sys.argv[1:]] or [2601, 2602]
VID = json.load(open(os.path.join(HERE, '..', '..', '..', 'styles', 'deadpan-strip', 'elevenlabs.json')))['characters']['penny']['voice_id']
LINES = [('l1', "[bossy, brightly cheerful, announcing] Secret Santa. Limit: three DOLLARS."),
         ('l2', "[officious, crisp, flat] Rule two. Receipts REQUIRED."),
         ('l3', "[delighted, bubbly, excited] Rule three. Re-gifting is MANDATORY!"),
         ('l4', "[gleeful, smug, little giggle] Rule four. Penny keeps the CHANGE."),
         ('l5', "[suspicious, low, squinting] No peeking. No SWAPPING."),
         ('l6', "[sweet, innocently curious, to the camera] What's the limit at YOUR work?")]
STARTS = ['secret', 'rule', 'rule', 'rule', 'no', 'what']
ENDS = ['3', 'required', 'mandatory', 'change', 'swapping', 'work']
MAXP = 0.30; KEEPP = 0.20   # inner pauses longer than MAXP are cut down to KEEPP (editing silence, not speeding up speech)
TEXT = ' '.join(t for _, t in LINES)
WORDS = [len(re.sub(r'\[[^\]]*\]', '', t).split()) for _, t in LINES]
def gen(sd):
    p = os.path.join(OUT, f'take_{sd}.wav')
    if not os.path.exists(p):
        body = {'text': TEXT, 'model_id': 'eleven_v3', 'seed': sd, 'voice_settings': {'stability': 0.4, 'similarity_boost': 0.8, 'style': 0.5, 'use_speaker_boost': True, 'speed': 1.0}}
        req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VID}?output_format=pcm_24000', data=json.dumps(body).encode(), headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
        sf.write(p, np.frombuffer(urllib.request.urlopen(req).read(), dtype='<i2').astype(np.float32) / 32768, SR)
    return sf.read(p)[0]
from faster_whisper import WhisperModel
M = WhisperModel('base.en', device='cpu', compute_type='int8')
def asr(y, sr=SR):
    segs, _ = M.transcribe(resample_poly(y, 2, 3).astype(np.float32) if sr == 24000 else y, language='en', word_timestamps=True)
    return [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for s in segs for w in s.words]
allw = {}
for sd in SEEDS:
    x = gen(sd); W = asr(x); norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower())
    idx, j = [], 0
    for st in STARTS:
        while j < len(W) and not norm(W[j][0]).startswith(st): j += 1
        if j >= len(W): idx.append(None); continue
        idx.append(j); j += 1
    if None in idx: print(sd, 'SPLIT FAIL', [w[0] for w in W]); continue
    idx.append(len(W)); lines = []
    def tighten(y):
        hop = 240; n = len(y) // hop; r = np.sqrt((y[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12); db = 20 * np.log10(r / r.max()); on = np.where(db > -38)[0]
        a0, b0 = on[0], on[-1]; sil = db <= -38; out = []; i = 0; cut = 0
        k = a0
        pieces = [y[:a0 * hop]]; 
        while k <= b0:
            if sil[k]:
                j = k
                while j <= b0 and sil[j]: j += 1
                ln = (j - k) * hop / SR
                if ln > MAXP:
                    keep = int(KEEPP * SR / 2); seg = y[k * hop:j * hop]; fl = int(0.02 * SR)
                    left, right = seg[:keep].copy(), seg[-keep:].copy(); left[-fl:] *= np.linspace(1, 0, fl); right[:fl] *= np.linspace(0, 1, fl); pieces.append(np.concatenate([left, right])); cut += ln - KEEPP
                else: pieces.append(y[k * hop:j * hop])
                k = j
            else:
                j = k
                while j <= b0 and not sil[j]: j += 1
                pieces.append(y[k * hop:j * hop]); k = j
        pieces.append(y[(b0 + 1) * hop:]); return np.concatenate(pieces), cut
    for n in range(len(LINES)):
        ws = W[idx[n]:idx[n + 1]]
        e = [i for i, w in enumerate(ws) if norm(w[0]).startswith(ENDS[n])]
        if e: ws = ws[:e[0] + 1]
        a = ws[0][1]; b = ws[-1][2]
        lo = a - 0.04 if n == 0 else (W[idx[n] - 1][2] + a) / 2; hi = b + 0.55
        lo = max(lo, a - 0.25); hi = min(hi, W[idx[n + 1]][1] - 0.05 if idx[n + 1] < len(W) else 1e9)
        y = x[max(0, int(lo * SR)):int(hi * SR)].copy(); y, cut = tighten(y)
        env = np.sqrt(np.convolve(y ** 2, np.ones(240) / 240, 'same')); on0 = np.where(20 * np.log10(env / env.max() + 1e-9) > -38)[0]; y = y[max(0, on0[0] - int(0.05 * SR)):on0[-1] + int(0.16 * SR)]
        fi, fo = int(.012 * SR), int(.08 * SR); y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo) ** 1.5
        sf.write(os.path.join(OUT, f'{sd}_l{n+1}.wav'), y, SR)
        wl = asr(y); allw[f'{sd}_l{n+1}.wav'] = wl
        on = np.where(20 * np.log10(np.sqrt(np.convolve(y ** 2, np.ones(240) / 240, 'same')) + 1e-9) > -35)[0]
        sp = (on[-1] - on[0]) / SR if len(on) else len(y) / SR
        lines.append({'id': f'l{n+1}', 'words': len(wl), 'script_words': WORDS[n], 'dur': round(len(y) / SR, 2), 'speech': round(sp, 2), 'lead': round(on[0] / SR, 2) if len(on) else 0, 'asr': ' '.join(w[0] for w in wl), 'wsum': round(sum(w[2] - w[1] for w in wl), 2), 'cut_s': round(cut, 2)})
    wps = round(sum(WORDS) / sum(l['wsum'] for l in lines), 2); span = round(sum(WORDS) / sum(l['speech'] for l in lines), 2)
    rep = {'seed': sd, 'words_per_s_by_delivery': wps, 'words_per_s_by_line_span': span, 'lines': lines}; json.dump(rep, open(os.path.join(OUT, f'report_{sd}.json'), 'w'), indent=1); print(json.dumps(rep))
json.dump(allw, open(os.path.join(OUT, 'words.json'), 'w'))
