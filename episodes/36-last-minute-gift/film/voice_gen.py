"""Tap 27 Steve: ONE eleven_v3 take (7 lines), 2 seeds, split by whisper word counts (silence fallback). No speed param, no atempo.
  HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python voice_gen.py   (key from env only)
Writes voice/take_<seed>.wav, voice/<seed>_l<n>.wav, voice/report.json (words/s by delivery, ASR words)."""
import json, os, re, sys, urllib.request
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'voice'); os.makedirs(OUT, exist_ok=True)
SR = 24000; SEEDS = [int(s) for s in sys.argv[1:]] or [2701, 3802]
VID = json.load(open(os.path.join(HERE, '..', '..', '..', 'styles', 'deadpan-strip', 'elevenlabs.json')))['characters']['steve']['voice_id']
LINES = [('l1', "[panicked, out of breath, sprinting] Okay. Two MINUTES."),
         ('l2', "[defensive, wounded, quick] I had a PLAN this year."),
         ('l3', "[surprised, staring at the shelf] Chocolate? GONE."),
         ('l4', "[annoyed, tight] Gift cards? SOLD out."),
         ('l5', "[panicking, shouting, desperate] No no no, I'm still SHOPPING!"),
         ('l6', "[relieved, quietly convincing himself] Candle. Candles are THOUGHTFUL."),
         ('l8', "[smug, relaxed, easy] Nailed it. Next year, I'm EARLY.")]
TEXT = ' '.join(t for _, t in LINES)
CLEAN = [re.sub(r'\[[^\]]*\]', '', t).strip() for _, t in LINES]
NW = [len(s.split()) for s in CLEAN]
def gen(sd):
    p = os.path.join(OUT, f'take_{sd}.wav')
    if not os.path.exists(p):
        body = {'text': TEXT, 'model_id': 'eleven_v3', 'seed': sd, 'voice_settings': {'stability': 0.4, 'similarity_boost': 0.85, 'style': 0.5, 'use_speaker_boost': True, 'speed': 1.0}}
        req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VID}?output_format=pcm_24000', data=json.dumps(body).encode(), headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
        sf.write(p, np.frombuffer(urllib.request.urlopen(req).read(), dtype='<i2').astype(np.float32) / 32768, SR)
    return sf.read(p)[0]
from faster_whisper import WhisperModel
M = WhisperModel('base.en', device='cpu', compute_type='int8')
def asr(y, sr=SR):
    segs, _ = M.transcribe(resample_poly(y, 2, 3).astype(np.float32) if sr == 24000 else y, language='en', word_timestamps=True)
    return [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for s in segs for w in s.words]
rep = {}
for sd in SEEDS:
    x = gen(sd); W = asr(x); r = {'take_s': round(len(x) / SR, 2), 'asr_words': len(W), 'script_words': sum(NW), 'lines': []}
    if len(W) != sum(NW): print(sd, 'WORD COUNT MISMATCH', len(W), sum(NW), W); r['mismatch'] = True
    k = 0; bounds = []
    for i, n in enumerate(NW):
        ws = W[k:k + n]; k += n
        if not ws: continue
        bounds.append((ws[0][1], ws[-1][2], ws))
    for i, (lid, _) in enumerate(LINES):
        if i >= len(bounds): break
        a, b, ws = bounds[i]
        lo = (bounds[i - 1][1] + a) / 2 if i else max(0, a - 0.12); hi = (b + bounds[i + 1][0]) / 2 if i + 1 < len(bounds) else min(len(x) / SR, b + 0.25)
        lo = max(lo, a - 0.15); hi = min(hi, b + 0.25)
        y = x[int(lo * SR):int(hi * SR)].copy(); fi, fo = int(.012 * SR), int(.08 * SR); y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo) ** 1.5
        sf.write(os.path.join(OUT, f'{sd}_{lid}.wav'), y, SR)
        r['lines'].append({'id': lid, 'clip_s': round(len(y) / SR, 2), 'speech_s': round(b - a, 2), 'words': NW[i], 'lead': round(a - lo, 2), 'asr': ' '.join(w[0] for w in ws)})
    multi = [l for l in r['lines'] if l['words'] > 1]
    r['words_per_s'] = round(sum(l['words'] for l in multi) / sum(l['speech_s'] for l in multi), 2)
    rep[sd] = r; print(sd, json.dumps(r))
json.dump({'text': TEXT, 'seeds': rep}, open(os.path.join(OUT, 'report.json'), 'w'), indent=1)
