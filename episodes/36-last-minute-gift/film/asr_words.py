"""Per-clip ASR words for the chosen seed -> voice/words.json (ids l1..l8) + film timeline durations."""
import sys, os, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
sd = sys.argv[1]; M = WhisperModel('base.en', device='cpu', compute_type='int8'); out = {}
for l in ['l1','l2','l3','l4','l5','l6','l8']:
    y = sf.read(f'voice/{sd}_{l}.wav')[0]
    segs, _ = M.transcribe(resample_poly(y, 2, 3).astype(np.float32), language='en', word_timestamps=True)
    out[l] = [[w.word.strip(), round(w.start, 2), round(w.end, 2)] for s in segs for w in s.words]; print(l, round(len(y)/24000, 2), out[l])
json.dump(out, open('voice/words.json', 'w'))
