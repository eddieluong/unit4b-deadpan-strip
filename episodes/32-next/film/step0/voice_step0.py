"""Step 0 (PLAN-Tap25-27 §2): Steve's lines for the 0:09-0:15 beat in ONE eleven_v3 take, 2 seeds, split on silence.
No speed-up, no atempo (PREPRODUCTION #15). The pace comes from the delivery; words/s is printed per seed.
  HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python step0/voice_step0.py   (ELEVENLABS_API_KEY from env only)
Writes voice/step0/take_<seed>.wav, voice/step0/<seed>_l<n>.wav, voice/step0/report.json."""
import json, os, re, urllib.request
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(HERE, 'voice', 'step0'); os.makedirs(OUT, exist_ok=True)
SR = 24000; SEEDS = [5101, 6202]
VID = json.load(open(os.path.join(HERE, '..', '..', '..', 'styles', 'deadpan-strip', 'elevenlabs.json')))['characters']['steve']['voice_id']
# one take; the feeling changes on every line (F3), no "..." (F4), one CAPS stress per line
LINES = [('l1', "[opens the fridge, hopeful, to the fridge] FRIDGE?"),
         ('l2', "[deflated, confused] No?"),
         ('l3', "[snaps his fingers, sure of himself, bright] Old trick. Go BACK.")]
TEXT = ' '.join(t for _, t in LINES)
WORDS = [len(re.sub(r'\[[^\]]*\]', '', t).split()) for _, t in LINES]
def rms(x, hop=240): n = len(x)//hop; return np.sqrt((x[:n*hop].reshape(n, hop)**2).mean(1) + 1e-12)
def gen(sd):
    p = os.path.join(OUT, f'take_{sd}.wav')
    if not os.path.exists(p):
        body = {'text': TEXT, 'model_id': 'eleven_v3', 'seed': sd,
                'voice_settings': {'stability': 0.5, 'similarity_boost': 0.85, 'style': 0.45, 'use_speaker_boost': True, 'speed': 1.0}}
        req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VID}?output_format=pcm_24000', data=json.dumps(body).encode(),
                                     headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
        sf.write(p, np.frombuffer(urllib.request.urlopen(req).read(), dtype='<i2').astype(np.float32)/32768, SR)
    return sf.read(p)[0]
def spans(x, n):   # voiced spans (10 ms hops, -35 dB), merge gaps < 0.18 s, keep the n-1 longest gaps as line breaks
    r = rms(x); on = 20*np.log10(r/r.max()) > -35; idx = np.where(on)[0]
    runs = []; a = idx[0]; b = a
    for k in idx[1:]:
        if k - b > 18: runs.append((a, b)); a = k
        b = k
    runs.append((a, b))
    gaps = sorted(range(len(runs)-1), key=lambda j: runs[j+1][0]-runs[j][1], reverse=True)[:n-1]
    out, s = [], runs[0][0]
    for j in sorted(gaps): out.append((s, runs[j][1])); s = runs[j+1][0]
    out.append((s, runs[-1][1])); return [(a*0.01, (b+1)*0.01) for a, b in out]
rep = {}
for sd in SEEDS:
    x = gen(sd); sp = spans(x, len(LINES)); r = {'lines': []}
    for (lid, _), (a, b), w in zip(LINES, sp, WORDS):
        y = x[max(0, int((a-0.04)*SR)):int((b+0.12)*SR)].copy(); fi, fo = int(.015*SR), int(.1*SR)
        y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)**1.5
        sf.write(os.path.join(OUT, f'{sd}_{lid}.wav'), y, SR)
        r['lines'].append({'id': lid, 'start': round(a, 2), 'end': round(b, 2), 'dur': round(b-a, 2), 'words': w})
    speech = sum(l['dur'] for l in r['lines']); r['words_per_s'] = round(sum(WORDS)/speech, 2); r['take_s'] = round(len(x)/SR, 2)
    r['gaps'] = [round(sp[i+1][0]-sp[i][1], 2) for i in range(len(sp)-1)]
    rep[sd] = r; print(sd, json.dumps(r))
json.dump({'text': TEXT, 'seeds': rep}, open(os.path.join(OUT, 'report.json'), 'w'), indent=1)
