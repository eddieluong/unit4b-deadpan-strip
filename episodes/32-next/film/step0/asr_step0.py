import sys, os, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
M = WhisperModel('base.en', device='cpu', compute_type='int8'); D = 'voice/step0'; out = {}
for f in sorted(os.listdir(D)):
    if not f.endswith('.wav'): continue
    y = sf.read(os.path.join(D, f))[0]
    segs, _ = M.transcribe(resample_poly(y, 2, 3).astype(np.float32), language='en', word_timestamps=True)
    W = [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for s in segs for w in s.words]; out[f] = W
    print(f, round(len(y)/24000, 2), W)
json.dump(out, open(os.path.join(D, 'words.json'), 'w'))
