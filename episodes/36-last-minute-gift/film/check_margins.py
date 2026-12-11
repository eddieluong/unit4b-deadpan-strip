"""Per-frame (30 fps) head margin + face-overlap check from scene.js DBG hook.
Usage: node dbg_probe.mjs out/tmp/dbg.json 1 && python3 check_margins.py out/tmp/dbg.json [out.txt]"""
import json, sys, math
rows = json.load(open(sys.argv[1])); GEST = set();
for r_ in rows:
    for g in r_['rig']:
        for n_, tg in (('hand', g['tgR']), ('handL', g['tgL'])):
            if tg and math.hypot(tg[0] - g['hx'], tg[1] - g['hy']) < g['hr']: GEST.add((round(r_['t'], 3), g['kind'] + '.' + n_))
outp = sys.argv[2] if len(sys.argv) > 2 else 'out/review/margins.txt'
M = 40; PAN = {'L': (0, 538), 'R': (542, 1080)}   # panel bounds = frame edge on one side, split line on the other
HAIR = 1.22                                        # head incl. hair/fringe = circle * 1.22 (checked against frames)
def half(x): return 'L' if x < 540 else 'R'
def disc_rect(cx, cy, cr, rc):   # circle vs rect overlap
    nx = max(rc[0], min(cx, rc[2])); ny = max(rc[1], min(cy, rc[3])); return math.hypot(cx - nx, cy - ny) < cr
fails = {}
for r in rows:
    t = r['t']
    if t >= 21.9: continue
    for h in r['heads']:
        if h['kind'] == 'clerk': continue
        ph = 'L' if h['kind'] == 'steveL' else 'R'; lo, hi = PAN[ph]; R = h['r']
        dl = h['x'] - HAIR * R - lo; dr = hi - (h['x'] + HAIR * R); top = h['y'] - HAIR * R
        for nm, d in (('frame/split-left', dl), ('frame/split-right', dr)):
            if d < M: fails.setdefault(('EDGE', h['kind'], nm), []).append((t, f'margin {d:.0f}px'))
        if top < M: fails.setdefault(('EDGE', h['kind'], 'top'), []).append((t, f'margin {top:.0f}px'))
        # face disc: brow to chin, ear to ear
        fx, fy, fr = h['x'], h['y'] + 0.10 * R, 0.72 * R
        for o in r['items']:
            if half(o['x']) != ph: continue
            n = o['n']
            if n.startswith(h['kind'] + '.'):          # own hands: designed gestures are exempt (IK target inside the head circle)
                if (round(t, 3), n) in GEST: continue
                if math.hypot(o['x'] - h['x'], o['y'] - h['y']) < 0.55 * R + 0.55 * o['r'] * 0.9: fails.setdefault(('FACE', h['kind'], n), []).append((t, 'hand over face'))
                continue
            if n == 'candle.bg': continue
            if n.startswith('steve') or n.startswith('clerk'):
                if math.hypot(o['x'] - h['x'], o['y'] - h['y']) < 1e-6: continue
            fy2, fr2 = fy, fr
            if n == 'held:mug':     # the sip is designed: only the eye band must stay clear
                fy2, fr2 = h['y'] - 0.22 * R, 0.22 * R   # eyes + brows; the bbox of the tilted mug is larger than the mug
            hit = disc_rect(fx, fy2, fr2, o['rect']) if 'rect' in o else math.hypot(o['x'] - fx, o['y'] - fy2) < fr2 + o['r'] * 0.7
            if hit and not n.startswith('solid:'): fails.setdefault(('FACE', h['kind'], n), []).append((t, 'prop over face disc'))
            elif hit: fails.setdefault(('FACE', h['kind'], n), []).append((t, 'solid over face'))
        for g in r['heads']:
            if g is h or half(g['x']) != ph: continue
            if math.hypot(g['x'] - h['x'], g['y'] - h['y']) < 0.55 * R + 0.62 * g['r']: fails.setdefault(('FACE', h['kind'], 'head:' + g['kind']), []).append((t, 'heads overlap'))
    # punch: candle size / position (16.6-18.9): one per side, >= 60 px from the split line, held candle >= 180 px tall
    if 17.1 <= t <= 18.3:
        for ph, (lo, hi) in PAN.items():
            cs = [o for o in r['items'] if o['n'] == 'held:candle' and half(o['x']) == ph]
            if not cs: fails.setdefault(('PUNCH', ph, 'no held candle'), []).append((t, '')); continue
            for o in cs:
                x0, y0, x1, y1 = o['rect']
                if y1 - y0 < 180: fails.setdefault(('PUNCH', ph, 'candle < 180 px'), []).append((t, f'{y1-y0:.0f}px'))
                if (x0 - lo if ph == 'R' else hi - x1) < 60: fails.setdefault(('PUNCH', ph, 'candle < 60 px from split'), []).append((t, ''))
lines = []
for k, v in sorted(fails.items(), key=lambda kv: kv[1][0][0]):
    # collapse consecutive frames into ranges
    rng = []; s = p = v[0][0]
    for t, _ in v[1:]:
        if t - p > 0.04: rng.append((s, p)); s = t
        p = t
    rng.append((s, p)); lines.append(f"{' '.join(k)}: " + ', '.join(f'{a:.2f}-{b:.2f}' for a, b in rng))
res = 'FAIL' if lines else 'PASS'
open(outp, 'w').write('\n'.join(lines + [res]) + '\n'); print('\n'.join(lines + [res]))
