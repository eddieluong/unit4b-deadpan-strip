"""Tap 19 New Password voice: one ElevenLabs call per line x 2 seeds, trimmed, per-line speed, fades, timeline.
  ELEVENLABS_API_KEY from env only.  HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python voice_gen.py
Writes voice/<id>.wav (+ <id>_t<seed>.wav), voice/timeline.json, voice/preview.wav, voice/take_<id>_<seed>.wav (raw)."""
import json, os, re, io, difflib, subprocess, urllib.request
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'voice'); os.makedirs(OUT, exist_ok=True)
SR = 24000; SEEDS = [2301, 3402]
_EL = json.load(open(os.path.join(HERE, '..', '..', '..', 'styles', 'deadpan-strip', 'elevenlabs.json')))['characters']
VID = {k: _EL[k]['voice_id'] for k in ('steve', 'snuggles', 'nana')}
def st(stab, style, sp=1.0): return {'stability': stab, 'similarity_boost': 0.85, 'style': style, 'use_speaker_boost': True, 'speed': sp}
# id: (voice, text with tag, settings)
LINES = {
 's1':  ('steve', "[purposeful, muttered] Okay. I came in here FOR...", st(.5, .25)),
 's3':  ('steve', "[quiet shame, muttered, low] Third time. TODAY.", st(.5, .15)),
 's4':  ('snuggles', "[dry, noir narrator, slow] He came in with a reason. The reason stayed on the SOFA.", st(.5, .35)),
 's5':  ('steve', "[hopeful, then lost, muttered] Fridge? ...No?", st(.45, .25)),
 's6':  ('steve', "[confident, smug, muttered] Old trick. Go BACK.", st(.4, .35)),
 's7':  ('steve', "[flat, muttered, tired] ...Nothing.", st(.5, .1)),
 's8':  ('steve', "[grim, muttered] Full. RECONSTRUCTION.", st(.45, .3)),
 's10': ('steve', "[defeated, muttered, low] Fine. I'll just make a COFFEE.", st(.5, .15)),
 's12': ('steve', "[flat, deadpan, quiet, slow] ...THAT's why.", st(.5, .1)),
}
SPEED = {i: 1.12 for i in LINES}; SPEED['s4'] = 1.05; SPEED['s7'] = 1.0; SPEED['s12'] = 0.97
GAIN = {'s1': -3, 's3': -3.5, 's4': -1.5, 's5': -3, 's6': -2.5, 's7': -4, 's8': -3, 's10': -3.5, 's12': -4}
# explicit film start times (s)
START = {'s1': 0.0, 's3': 3.2, 's4': 5.45, 's5': 8.85, 's6': 11.35, 's7': 15.6, 's8': 17.0, 's10': 21.05, 's12': 24.25}
TEMPO = {'s1': 1.2, 's3': 1.2, 's4': 1.15, 's5': 1.2, 's6': 1.25, 's8': 1.2, 's10': 1.2}
GAPS = {i: 0 for i in LINES}
IDS = list(LINES)
def order(punch=None): return [(i, GAPS[i]) for i in IDS]
TOTAL = 28.9
CHOICE = json.load(open(os.path.join(HERE, 'choice.json'))) if os.path.exists(os.path.join(HERE, 'choice.json')) else {}
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
def rms(x, hop=240): n = len(x)//hop; return np.sqrt((x[:n*hop].reshape(n, hop)**2).mean(1) + 1e-12)
def generate(i, sd):
    p = os.path.join(OUT, f'take_{i}_{sd}.wav')
    if os.path.exists(p): return
    v, t, s = LINES[i]; s = {**s, 'speed': SPEED.get(i, 1.0)}
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{VID[v]}?output_format=pcm_24000',
        data=json.dumps({'text': t, 'model_id': 'eleven_v3', 'seed': sd, 'voice_settings': s}).encode(),
        headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
    sf.write(p, np.frombuffer(urllib.request.urlopen(req).read(), dtype='<i2').astype(np.float32)/32768, SR)
def trim(x):
    r = rms(x); db = 20*np.log10(r/r.max()); loud = np.where(db > -32)[0]
    return x[max(0, loud[0]-4)*240:min(len(r), loud[-1]+30)*240].copy()
def finish(i, y):
    sp = TEMPO.get(i.split('_t')[0], 1.0)
    if sp != 1.0:
        tmp = os.path.join(OUT, '_t.wav'); sf.write(tmp, y, SR)
        o = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-af', f'atempo={sp}', '-ar', str(SR), '-f', 'wav', '-'], capture_output=True, check=True).stdout
        y, _ = sf.read(io.BytesIO(o))
    fi, fo = int(.015*SR), int(.12*SR); y = y.copy(); y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo)**1.5
    y = y*10**(GAIN.get(i.split('_t')[0], 0)/20); sf.write(os.path.join(OUT, f'{i}.wav'), y, SR); return y
def asr(y, M, want):
    segs, _ = M.transcribe(resample_poly(y, 2, 3).astype(np.float32), language='en', beam_size=5, condition_on_previous_text=False)
    return difflib.SequenceMatcher(a=norm(want), b=norm(''.join(s.text for s in segs))).ratio()
def f0(y):
    import numpy as np
    seg = y[:int(len(y))]; fr = 1440; ps = []
    for k in range(0, len(seg)-fr, fr//2):
        w = seg[k:k+fr]
        if np.sqrt((w**2).mean()) < 0.02: continue
        ac = np.correlate(w, w, 'full')[fr-1:]; lo, hi = SR//400, SR//70; ps.append(SR/(lo+np.argmax(ac[lo:hi])))
    return (float(np.median(ps)) if ps else 0.0)
if __name__ == '__main__':
    from faster_whisper import WhisperModel
    M = WhisperModel('base.en', device='cpu', compute_type='int8'); ys, rep = {}, {}
    for i in LINES:
        want = re.sub(r'\[[^\]]*\]', '', LINES[i][1]); c = {}
        for sd in SEEDS:
            generate(i, sd); x, _ = sf.read(os.path.join(OUT, f'take_{i}_{sd}.wav')); y = finish(f'{i}_t{sd}', trim(x))
            c[sd] = (y, asr(y, M, want))
        a, b = SEEDS; pick = a if c[a][1]-c[b][1] > .02 else b if c[b][1]-c[a][1] > .02 else min(c, key=lambda s: len(c[s][0]))
        pick = CHOICE.get(i, pick); ys[i] = finish(i, trim(sf.read(os.path.join(OUT, f'take_{i}_{pick}.wav'))[0]))
        rep[i] = {'seed': pick, 'asr': {str(s): round(c[s][1], 2) for s in c}, 'dur_raw': {str(s): round(len(c[s][0])/SR, 2) for s in c}, 'f0_hz': round(f0(ys[i]))}
    out = {}
    for punch in ('main',):
        tl = []
        for i in IDS:
            d = len(ys[i])/SR; t = START[i]; tl.append({'id': i, 'start': round(t, 3), 'end': round(t+d, 3), 'speed': SPEED.get(i, 1.0)})
        total = TOTAL; ps = tl[-1]['start']
        buf = np.zeros(int((total+.3)*SR))
        for x in tl: y = ys[x['id']]; s0 = int(x['start']*SR); buf[s0:s0+len(y)] += y
        sf.write(os.path.join(OUT, f'voice_mix_{punch}.wav'), buf, SR)
        out[punch] = {'lines': tl, 'voice_end': tl[-1]['end'], 'punch_start': ps, 'punch_pct_of_voice_end': round(100*ps/total, 1), 'vo_sum': round(sum(len(ys[x['id']])/SR for x in tl), 2)}
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(OUT, 'voice_mix_main.wav'), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7', '-ar', str(SR), '-ac', '1', os.path.join(OUT, 'preview.wav')], check=True)
    import shutil; shutil.copy(os.path.join(OUT, 'voice_mix_main.wav'), os.path.join(OUT, 'voice_mix.wav'))
    m = out['main']; json.dump({'lines': m['lines'], 'total': TOTAL, 'punch_start': m['punch_start'], 'punch_pct': m['punch_pct_of_voice_end']}, open(os.path.join(OUT, 'film_timeline.json'), 'w'))
    json.dump({'variants': out, 'picks': rep}, open(os.path.join(OUT, 'timeline.json'), 'w'), indent=1)
    for i in ys: print(i, round(len(ys[i])/SR, 2), rep[i])
    for k, v in out.items(): print(k, 'vo_sum', v['vo_sum'], 'voice_end', round(v['voice_end'], 2), 'punch', round(v['punch_start'], 2), v['punch_pct_of_voice_end'], '%')
