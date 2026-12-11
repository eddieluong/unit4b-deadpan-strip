"""Place the voice clips: speech start of each line = rule below (gaps in s), using the real ASR word spans. -> voice/film_timeline.json"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(HERE, 'voice')
NANA, STEVE = 2601, 2511
words = json.load(open(os.path.join(V, 'words.json')))
order = [('l1', 'nana', NANA, 0.2), ('l2', 'nana', NANA, 0.2), ('l3', 'nana', NANA, 0.2), ('l5', 'nana', NANA, 1.15), ('l6', 'nana', NANA, 0.3), ('l7', 'nana', NANA, 0.9), ('l9', 'steve', STEVE, 1.2)]
import soundfile as sf
t = 0.0; lines = []; end = 0.0
for i, (lid, who, sd, gap) in enumerate(order):
    fn = f'{who}_{sd}_{lid}.wav'; W = words[fn]; dur = len(sf.read(os.path.join(V, fn))[0]) / 24000
    s0r, s1r = W[0][1], W[-1][2]; s0 = 0.2 if i == 0 else end + gap; at = s0 - s0r; end = s0 + (s1r - s0r)
    lines.append({'id': lid, 'who': who, 'file': fn, 'at': round(at, 3), 's0': round(s0, 3), 's1': round(end, 3), 'dur': round(dur, 3), 'words': W})
total = round(end + 1.75, 2)
json.dump({'total': total, 'lines': lines}, open(os.path.join(V, 'film_timeline.json'), 'w'), indent=1)
for l in lines: print(l['id'], l['s0'], l['s1'])
print('total', total, 'punch %', round(100 * lines[-1]['s0'] / total, 1))
