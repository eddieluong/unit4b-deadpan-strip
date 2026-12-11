"""Tap 25 voices: Nana = ONE take (rows 1,2,3,5,6,7), Steve = ONE take (row 9), 2 seeds each, split by ASR word timing, ASR check.
  HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python voice_gen.py   (ELEVENLABS_API_KEY from env only)
Writes voice/<who>_take_<seed>.wav, voice/<who>_<seed>_<id>.wav, voice/report.json (words/s by delivery)."""
import json, os, re, sys, urllib.request
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'voice'); SR = 24000
CH = json.load(open(os.path.join(HERE, '..', '..', '..', 'styles', 'deadpan-strip', 'elevenlabs.json')))['characters']
SPEC = {
 'nana': dict(lines0=[('l1', "[quickly, sweet menace] Don't you DARE."), ('l2', "[brisk, sweet but firm] That paper has YEARS left in it."), ('l3', "[fast, proud, bright] I fold. I KEEP. I reuse."), ('l5', "[chatty, smug, sweetly] Forty-seven years. Never bought a ROLL."), ('l6', "[whispers, tense, quick] Now. SLOWLY."), ('l7', "[gasps, shrieking] STEVEN!")], seeds=[2801, 2802], vs={'stability': 0.3, 'similarity_boost': 0.8, 'style': 0.5, 'use_speaker_boost': True, 'speed': 1.0}, lines=[
   ('l1', "[briskly, sweet but sharp] Don't you DARE."),
   ('l2', "[briskly, quick, sweet but sharp] That paper has YEARS left in it."),
   ('l3', "[quick, brisk, proud, bouncy] I fold. I KEEP. I reuse."),
   ('l5', "[briskly, quick, smug, sweet but sharp] Forty-seven years. Never bought a ROLL."),
   ('l6', "[whispers, urgent, quick] Now. SLOWLY."),
   ('l7', "[gasps, shrieking] STEVEN!")]),
 'steve': dict(seeds=[2511, 2512], vs={'stability': 0.7, 'similarity_boost': 0.8, 'style': 0.15, 'use_speaker_boost': True, 'speed': 1.0}, lines=[
   ('l9', "[flat, deadpan, to camera] This is the same paper.")]),
}
M = WhisperModel('base.en', device='cpu', compute_type='int8')
norm = lambda s: re.sub(r'[^a-z]', '', s.lower())
def gen(who, sd, text, vs):
    p = os.path.join(OUT, f'{who}_take_{sd}.wav')
    if not os.path.exists(p):
        body = {'text': text, 'model_id': 'eleven_v3', 'seed': sd, 'voice_settings': vs}
        req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{CH[who]['voice_id']}?output_format=pcm_24000", data=json.dumps(body).encode(),
                                     headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
        sf.write(p, np.frombuffer(urllib.request.urlopen(req).read(), dtype='<i2').astype(np.float32) / 32768, SR)
    return sf.read(p)[0]
def asr(x):
    segs, _ = M.transcribe(resample_poly(x, 2, 3).astype(np.float32), language='en', word_timestamps=True)
    return [[w.word.strip(), w.start, w.end] for s in segs for w in s.words]
def tighten(y, hold=0.28, thr=0.3):
    # dead air inside a line (> thr s of silence) is cut down to `hold`; words are untouched (no speed change, no atempo)
    hop = 240; n = len(y) // hop; r = np.sqrt((y[:n * hop].reshape(n, hop) ** 2).mean(1) + 1e-12); sil = 20 * np.log10(r / r.max()) < -32
    out, i, keep = [], 0, []
    while i < n:
        if sil[i]:
            j = i
            while j < n and sil[j]: j += 1
            L = (j - i) * hop / SR
            if i > 0 and j < n and L > thr: keep.append((i, j))
            i = j
        else: i += 1
    segs, p = [], 0
    for a, b in keep:
        h = int(hold / 2 * SR); a0, b0 = a * hop, b * hop
        segs.append(y[p:a0 + h].copy()); segs.append(y[b0 - h:b0].copy() * 0 + y[b0 - h:b0]); p = b0
    segs.append(y[p:])
    # crossfade the joins (all joins are inside silence, so 8 ms is plenty)
    z = segs[0]; f = int(.008 * SR)
    for sgm in segs[1:]:
        if len(sgm) > f and len(z) > f: z[-f:] = z[-f:] * np.linspace(1, 0, f) + sgm[:f] * np.linspace(0, 1, f); z = np.concatenate([z, sgm[f:]])
        else: z = np.concatenate([z, sgm])
    return z
rep = {}; WJ = {}
for who, S in SPEC.items():
    for sd in S['seeds']:
        text = ' '.join(t for _, t in (S['lines0'] if False else S['lines'])); x = gen(who, sd, text, S['vs']); W = asr(x)
        clean = [re.sub(r'\[[^\]]*\]', '', t).strip() for _, t in S['lines']]
        # assign ASR words to lines by letter count
        import difflib
        groups, k = [], 0
        for li, ln in enumerate(clean):
            last = norm(ln.split()[-1]); g = []
            if li == len(clean) - 1: g = W[k:]; k = len(W)
            else:
                while k < len(W):
                    g.append(W[k]); wn = norm(W[k][0]); k += 1
                    if difflib.SequenceMatcher(None, wn, last).ratio() > 0.7:
                        while k < len(W) and norm(W[k][0]) == wn: g.append(W[k]); k += 1   # ASR repeats of the last word
                        break
            groups.append(g)
        if any(not g for g in groups): print(who, sd, 'ASR GROUPING FAILED', ' '.join(w[0] for w in W)); continue
        r = {'lines': [], 'asr': ' '.join(w[0] for w in W)}
        for i, ((lid, _), g, ln) in enumerate(zip(S['lines'], groups, clean)):
            a, b = g[0][1], g[-1][2]
            lo = a - 0.03 if i == 0 else (groups[i-1][-1][2] + a) / 2; hi = len(x) / SR if i == len(groups) - 1 else (b + groups[i+1][0][1]) / 2
            lo = max(lo, a - 0.12); hi = min(hi, b + 0.25) if i < len(groups) - 1 else hi
            y = tighten(x[max(0, int(lo * SR)):int(hi * SR)].copy()); y = y[:int((len(y) / SR if i < len(groups) - 1 else min(len(y) / SR, b - lo + 0.5)) * SR)]; fi, fo = int(.012 * SR), int(.08 * SR); y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo) ** 1.5
            fn = os.path.join(OUT, f'{who}_{sd}_{lid}.wav'); sf.write(fn, y, SR)
            wd = [[w[0], round(w[1], 2), round(w[2], 2)] for w in asr(y)]; WJ[f'{who}_{sd}_{lid}.wav'] = wd
            r['lines'].append({'id': lid, 'text': ln, 'dur': round(len(y) / SR, 2), 'speech': round(wd[-1][2] - wd[0][1], 2) if wd else 0, 'words': len(ln.split()), 'asr': ' '.join(w[0] for w in g), 'w': wd})
        multi = [l for l in r['lines'] if l['words'] > 1]
        r['words_per_s'] = round(sum(l['words'] for l in multi) / sum(l['speech'] for l in multi), 2)
        rep[f'{who}_{sd}'] = r; print(who, sd, r['words_per_s'], r['asr']); [print('  ', l['id'], l['dur'], l['speech'], l['asr']) for l in r['lines']]
json.dump(WJ, open(os.path.join(OUT, 'words.json'), 'w')); json.dump(rep, open(os.path.join(OUT, 'report.json'), 'w'), indent=1)
