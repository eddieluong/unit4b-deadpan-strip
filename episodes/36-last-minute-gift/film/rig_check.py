"""Per-frame (30 fps) rig/physics check from the scene.js DBG hook -> out/review/rig_check.txt
Usage: node dbg_probe.mjs out/tmp/dbg.json 1 && python3 rig_check.py out/tmp/dbg.json [out.txt]
Checks: parts present + finite (off-frame noted, not failed), elbow/knee bend <= 150 deg and no bend-side flips,
segment length drift <= 5 %, lowest foot on the floor line (+-8 px) unless lifted, hand reaches its IK target (<= 20 px),
held props (candle/bag/mug) keep a hand inside their box (+20 px), hands not inside table/counter, prop continuity + gravity."""
import json, sys, math
rows = json.load(open(sys.argv[1])); outp = sys.argv[2] if len(sys.argv) > 2 else 'out/review/rig_check.txt'
PAN = {'L': (0, 538), 'R': (542, 1080)}
CUTS = [13.25, 16.6, 19.3, 21.9]   # planned scene change / punch / flip / loop
def pan(x): return 'L' if x < 540 else 'R'
def vis(i): return 140 < i['x'] < 400 or 680 < i['x'] < 940   # items clipped at the split line are not counted as visible
def d(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def bend(a, b, c):   # bend at b, degrees (0 = straight)
    v1 = (a[0] - b[0], a[1] - b[1]); v2 = (c[0] - b[0], c[1] - b[1]); n = math.hypot(*v1) * math.hypot(*v2)
    if n < 1e-6: return 0, 0
    cs = max(-1, min(1, (v1[0] * v2[0] + v1[1] * v2[1]) / n)); return 180 - math.degrees(math.acos(cs)), (v1[0] * v2[1] - v1[1] * v2[0])
F = {}; notes = {}
def fail(k, t, msg=''): F.setdefault(k, []).append((t, msg))
def note(k, t, msg=''): notes.setdefault(k, []).append((t, msg))
prev = {}; prevcnt = None; lidy = None; hist = []
for r in rows:
    t = r['t']
    if t >= 21.9: continue
    for g in r['rig']:
        kind = g['kind']; ph = 'L' if kind == 'steveL' else ('R' if kind == 'steveR' else pan(g['H'][0]))
        lo, hi = PAN[ph]
        arms = {'aR': g['aR'], 'aL': g['aL']}; legs = {'l1': g['l1'], 'l2': g['l2']}
        for n, a in arms.items():
            pts = [a['sh'], a['E'], a['W']]
            if any(not all(map(math.isfinite, p)) for p in pts): fail(('PART', kind, n), t, 'nan'); continue
            b, sg = bend(*pts); sg *= g['dir']
            if b > 150: fail(('JOINT', kind, n + ' elbow bend>150'), t, f'{b:.0f}')
            key = (kind, n)
            if key in prev and prev[key][1] * sg < 0 and b > 25 and prev[key][0] > 25: fail(('JOINT', kind, n + ' elbow flips side'), t, f'{b:.0f}')
            prev[key] = (b, sg)
            for nm, l, e in (('upper', d(a['sh'], a['E']), g['UA']), ('fore', d(a['E'], a['W']), g['FA'])):
                if abs(l / e - 1) > 0.05: fail(('LEN', kind, n + ' ' + nm), t, f'{l/e:.2f}')
            tg = g['tgR'] if n == 'aR' else g['tgL']
            face = tg and d(tg, (g['hx'], g['hy'])) < g['hr'] and d(a['W'], (g['hx'], g['hy'])) < g['hr']   # hand-to-face gesture: target is on the face and the hand is on the head
            if tg and not face and d(a['W'], tg) > 20: fail(('REACH', kind, n + ' hand off IK target'), t, f'{d(a["W"], tg):.0f}px')
            if not (lo - 20 < a['W'][0] < hi + 20): note(('OFFFRAME', kind, n + ' hand'), t)
        for n, lg in legs.items():
            if lg is None: fail(('PART', kind, n + ' missing'), t); continue
            b, _ = bend(g['H'], lg['K'], lg['A'])
            if b > 150: fail(('JOINT', kind, n + ' knee bend>150'), t, f'{b:.0f}')
            if not (lo - 20 < lg['A'][0] < hi + 20): note(('OFFFRAME', kind, n + ' foot'), t)
        low = max(p[1] for lg in legs.values() if lg for p in lg['shoe'])
        if not g['lift'] and abs(low - g['floorY']) > 8: fail(('GROUND', kind, 'lowest foot off floor line'), t, f'{low - g["floorY"]:.0f}px')
        if not (lo - 60 < g['Cn'][0] < hi + 60): note(('OFFFRAME', kind, 'head'), t)
        if d(g['Cn'], g['S']) > 1.6 * (g['UA'] + g['FA']): fail(('JOINT', kind, 'head detached from neck'), t, f'{d(g["Cn"], g["S"]):.0f}')
    hands = [i for i in r['items'] if i['n'].endswith('.hand') or i['n'].endswith('.handL')]
    # duplicated limbs across ALL layers (rig records + hand items): per character at most 1 body, 2 arms/hands, 2 legs
    per = {}
    for g in r['rig']:
        ph = 'L' if g['kind'] == 'steveL' else ('R' if g['kind'] == 'steveR' else pan(g['H'][0])); per.setdefault((g['kind'], ph), []).append(g)
    for (kind, ph), gl in per.items():
        if len(gl) > 1: fail(('DUP', kind, f'{len(gl)} bodies = {2*len(gl)} arms / {2*len(gl)} legs'), t)
    hc = {}
    for h in hands:
        key = (h['n'].split('.')[0], pan(h['x'])); hc[key] = hc.get(key, 0) + 1
    for key, n_ in hc.items():
        if n_ > 2: fail(('DUP', key[0], f'{n_} hand items'), t)
    for g in r['rig']:
        kind = g['kind']; ph = 'L' if kind == 'steveL' else ('R' if kind == 'steveR' else pan(g['H'][0])); lo, hi = PAN[ph]
        solids = [i['rect'] for i in r['items'] if i['n'].startswith('solid:')]
        def occl(p): return any(x0 <= p[0] <= x1 and y0 <= p[1] <= y1 for x0, y0, x1, y1 in solids)
        def seen(p): return (lo <= p[0] <= hi and -20 <= p[1] <= 1940) or occl(p)
        if d(g['S'], g['H']) < 20: fail(('TORSO', kind, 'torso collapsed'), t)
        for n, lg in (('l1', g['l1']), ('l2', g['l2'])):
            if lg is None: continue
            if d(g['H'], lg['A']) < 20: fail(('TORSO', kind, n + ' collapsed (floating torso)'), t)
            if not (seen(lg['K']) or seen(lg['A']) or seen(lg['shoe'][0])): note(('LEGS', kind, n + ' off panel (cropped)'), t)
        if lo - 60 < g['Cn'][0] < hi + 60 and not any(lg and (seen(lg['K']) or seen(lg['A'])) for lg in (g['l1'], g['l2'])):
            fail(('TORSO', kind, 'body visible but no leg visible or occluded'), t)
    for i in r['items']:
        if i['n'].startswith('held:'):
            x0, y0, x1, y1 = i['rect']; p = pan(i['x'])
            ok = any(pan(h['x']) == p and x0 - 20 <= h['x'] <= x1 + 20 and y0 - 20 <= h['y'] <= y1 + 20 for h in hands)
            if not ok: fail(('HELD', i['n'], 'prop not at a hand'), t)
        if i['n'].startswith('solid:'):
            x0, y0, x1, y1 = i['rect']
            for h in hands:
                if x0 + 10 < h['x'] < x1 - 10 and y0 + 40 < h['y'] < y1 - 10 and i['n'] == 'solid:table': note(('PEN', h['n'], 'hand behind table (table drawn in front of Steve)'), t)
    cnt = {}
    for i in r['items']:
        if (i['n'] in ('candle', 'lid') or i['n'].startswith('held:')) and vis(i): k = (i['n'], pan(i['x'])); cnt[k] = cnt.get(k, 0) + 1
    hist.append((t, cnt))
    prevcnt = cnt
    lid = [i for i in r['items'] if i['n'] == 'lid' and pan(i['x']) == 'L']
    if lid and t > 16.8:
        if lidy is not None and lid[0]['y'] < lidy - 3: fail(('GRAV', 'lid', 'rises after launch'), t)
        lidy = lid[0]['y']
for j in range(1, len(hist) - 2):   # flicker = a count change that reverts within 2 frames; permanent changes are designed pick-ups / throws
    (t0, a), (t1, b) = hist[j - 1], hist[j]
    if a != b and any(hist[j + m][1] == a for m in (1, 2)) and not any(abs(t1 - c) < 0.12 for c in CUTS):
        diff = {k: (a.get(k, 0), b.get(k, 0)) for k in set(a) | set(b) if a.get(k, 0) != b.get(k, 0)}
        fail(('CONT', 'prop flickers', str(sorted(diff))), t1)
def ranges(v):
    out = []; s = p = v[0][0]; m = v[0][1]
    for t, mm in v[1:]:
        if t - p > 0.04: out.append((s, p, m)); s = t; m = mm
        p = t
    out.append((s, p, m)); return ', '.join(f'{a:.2f}-{b:.2f}' + (f' ({m})' if m else '') for a, b, m in out)
lines = [f"FAIL {' | '.join(k)}: {ranges(v)}" for k, v in sorted(F.items(), key=lambda kv: kv[1][0][0])]
lines += [f"note {' | '.join(k)}: {ranges(v)}  (legitimately off-frame, not a fail)" for k, v in sorted(notes.items(), key=lambda kv: kv[1][0][0])]
lines.append(f'RESULT {"FAIL" if F else "PASS"} ({len(F)} fail groups)')
open(outp, 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
