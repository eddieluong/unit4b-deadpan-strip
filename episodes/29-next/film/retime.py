"""Tap 20 Wrong Wave: build voice/film_timeline.json + voice/voice_mix.wav from voice/timeline.json (main). No re-voicing."""
import json, os, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(HERE, 'voice')
m = json.load(open(os.path.join(V, 'timeline.json')))['variants']['main']
TOTAL = round(m['voice_end'] + 3.0, 2); PUNCH = m['punch_start']
y, sr = sf.read(os.path.join(V, 'voice_mix_main.wav'))
if y.ndim > 1: y = y.mean(1)
buf = np.zeros(int((TOTAL + 0.3) * sr)); buf[:len(y)] = y[:len(buf)]
sf.write(os.path.join(V, 'voice_mix.wav'), buf, sr)
L = {l['id']: l for l in m['lines']}
k = {'hug': 0.9, 'row2': 1.6, 's3': L['s3']['start'], 'cat': round(L['s3']['end'] + 0.2, 2), 'cat2': round(L['s4']['start'] + 1.65, 2), 'hair': round(L['s5']['start'] - 0.3, 2),
     'str': round(L['s6']['start'] - 0.25, 2), 'oth': round(L['s6b']['start'] - 0.1, 2), 'el': round(L['s6b']['end'] + 0.15, 2)}
k['ding'] = round(k['el'] + 1.26, 2); k['dart'] = round(k['ding'] + 1.45, 2); k['punch'] = L['s9']['start']; k['btn'] = round(L['s9']['end'] + 0.3, 2)
json.dump({'k': k, 'lines': m['lines'], 'total': TOTAL, 'punch_start': PUNCH, 'punch_pct': round(100 * PUNCH / TOTAL, 1)}, open(os.path.join(V, 'film_timeline.json'), 'w'), indent=1)
print('total', TOTAL, 'punch', PUNCH, round(100 * PUNCH / TOTAL, 1), '%')
