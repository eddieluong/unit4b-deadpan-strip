#!/usr/bin/env python3
"""Per-frame (30 fps) anatomy / physics check. Run `node rig_check.mjs` first (dumps out/review/rig_frames.json), then this.
Writes out/review/rig_check.txt. FAIL lines are defects; INFO lines are legitimate exceptions with the reason."""
import json, math, sys
F = json.load(open('out/review/rig_frames.json'))
CUTS = [0, 1.95, 10.9, 11.75, 12.19, 14.91, 15.04, 15.83, 16.25, 17.03, 18.67]
ENTRY = (1.95, 2.45)                 # Nana walks in from the right edge (designed)
fails, infos = [], []
def near_cut(t, w=0.05): return any(abs(t - c) <= w for c in CUTS)
def d(a, b): return math.hypot(a[0] - b[0], a[1] - b[1])
def loc(r, k):                       # joint in character-local units
    p = r['J'][k]['w']; return ((p[0] - r['X']) * r['dir'] * math.sqrt(r['sq']) / r['ppu'], -(p[1] - r['floor']) / (r['ppu'] * r['sq']))
def L(r, a, b): A, B = loc(r, a), loc(r, b); return d(A, B)
def seg_dist(p, q, a, b):
    def sub(u, v): return (u[0] - v[0], u[1] - v[1])
    def dot(u, v): return u[0] * v[0] + u[1] * v[1]
    best = 1e9
    for (pt, s0, s1) in ((p, a, b), (q, a, b), (a, p, q), (b, p, q)):
        v = sub(s1, s0); l2 = dot(v, v) or 1e-9; k = max(0, min(1, dot(sub(pt, s0), v) / l2)); c = (s0[0] + v[0] * k, s0[1] + v[1] * k); best = min(best, d(pt, c))
    return best
prev = None; hid_seen = set(); sheet_hist = {}; prop_prev = None
for fr in F:
    t, f = fr['t'], fr['f']
    rigs = [r for r in fr['rigs'] if not (r['X'] == 0 and r['floor'] == 0)]
    for i, r in enumerate(rigs):
        who = f"{r['kind']}#{i}"
        # --- missing parts
        if r['hideHands']: infos.append((t, f'{who} both hands hidden by opts.hideHands'))
        if r['hideL']: infos.append((t, f'{who} left hand hidden by pose.hideL'))
        for k in ('shR', 'eR', 'wR', 'shL', 'eL', 'wL', 'head', 'hip', 'k1', 'a1', 'k2', 'a2'):
            p = r['J'][k]['s']
            if not all(map(math.isfinite, p)): fails.append((t, f'{who} missing/NaN joint {k}'))
        for sh, el, wr, nm in (('shR', 'eR', 'wR', 'R arm'), ('shL', 'eL', 'wL', 'L arm')):
            if L(r, sh, el) < 1e-3 or L(r, el, wr) < 1e-3: fails.append((t, f'{who} {nm} zero-length segment'))
        # --- broken joints
        for sh, el, wr, nm in (('shR', 'eR', 'wR', 'R elbow'), ('shL', 'eL', 'wL', 'L elbow')):
            A, B, C = loc(r, sh), loc(r, el), loc(r, wr); u = (B[0] - A[0], B[1] - A[1]); v = (C[0] - B[0], C[1] - B[1])
            ang = math.degrees(math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]))   # signed flexion, + = normal (forward)
            if abs(ang) > 150: fails.append((t, f'{who} {nm} bends {abs(ang):.0f} deg (> 150)'))
            if ang < -25: infos.append((t, f'{who} {nm} flexion sign {ang:.0f} deg: arm raised/out to the side in a 2D view (elbow up, forearm hanging); checked on the 0.1 s sheets'))
        for hp, kn, an, nm in (('h1', 'k1', 'a1', 'knee1'), ('h2', 'k2', 'a2', 'knee2')):
            A, B, C = loc(r, hp), loc(r, kn), loc(r, an); u = (B[0] - A[0], B[1] - A[1]); v = (C[0] - B[0], C[1] - B[1])
            ang = math.degrees(math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]))   # normal knee: negative
            if abs(ang) > 150: fails.append((t, f'{who} {nm} bends {abs(ang):.0f} deg (> 150)'))
            if ang > 25: fails.append((t, f'{who} {nm} bends the wrong way ({ang:.0f} deg)'))
        if d(loc(r, 'head'), loc(r, 'S')) > r['HD'] * 1.6: fails.append((t, f'{who} head detached from neck ({d(loc(r,"head"),loc(r,"S")):.1f} > {r["HD"]*1.6:.1f})'))
        # --- ground contact
        low = max(p['w'][1] for sh in r['shoes'].values() for p in sh) if r['shoes'] else None
        if low is not None:
            if r['seated']: infos.append((t, f'{who} seated/perched on the dresser (hipY given): ground contact not required'))
            else:
                lift_px = r['lift'] * r['ppu'] * r['sq']
                if lift_px > 30: infos.append((t, f'{who} hop/jump (feet {lift_px:.0f}px up by design)'))
                elif abs(low - (r['floor'] - max(0, lift_px))) > 8: fails.append((t, f'{who} feet {"float" if low < r["floor"] - lift_px else "sink"} {low - r["floor"]:+.0f}px vs floor'))

    # --- (i) arms/legs per character incl. foreground inserts: each character owns exactly one pair (2 arms, 2 legs)
    kinds_now = {}
    for r in rigs: kinds_now[r['kind']] = kinds_now.get(r['kind'], 0) + 1
    for k, n in kinds_now.items():
        if n > 1: fails.append((t, f'{k} drawn {n} times: {2*n} arms / {2*n} legs (max 2 each)'))
    fg_arms = len(fr.get('arms', [])) // 9       # each foreground sleeve() = one extra arm (9 samples)
    if fg_arms and (2 * len(rigs) + fg_arms) > 2 * max(1, len(kinds_now)) and len(rigs) > 0:
        fails.append((t, f'{2*len(rigs)+fg_arms} arms drawn for {len(kinds_now)} character(s): {fg_arms} foreground sleeve(s) on top of the rig arms (max 2 per character)'))
    # --- (ii) other characters' hands/arms over a face
    heads = {h['who']: h for h in fr.get('heads', [])}
    for r in rigs:
        for o in rigs:
            if o is r or o['kind'] == r['kind']: continue
            h = heads.get(o['kind'])
            if not h: continue
            for sh, el, wr, nm in (('shR', 'eR', 'wR', 'R'), ('shL', 'eL', 'wL', 'L')):
                if r['hideHands'] and nm: pass
                E, Wr = r['J'][el]['s'], r['J'][wr]['s']; c0 = (h['x'], h['y'])
                if d(Wr, c0) < 0.9 * h['r']: fails.append((t, f'{r["kind"]} {nm} hand over {o["kind"]} face'))
                elif seg_dist(E, Wr, c0, c0) < 0.55 * h['r']: fails.append((t, f'{r["kind"]} {nm} forearm crosses {o["kind"]} face'))
    # --- (iii) legs must be visible, or hidden by a registered occluder (and not cut off by a clip while the torso is shown)
    for r in rigs:
        hipy = r['J']['hip']['s']; feet = [r['J'][k]['s'] for k in ('a1', 'a2')]
        for ft in feet:
            if not (0 <= ft[1] <= 1920 and 0 <= ft[0] <= 1080): continue            # cropped by the frame edge = continuous with the frame, fine
            if any(o['x0'] <= ft[0] <= o['x1'] and o['y0'] <= ft[1] <= o['y1'] for o in fr.get('occ', [])): continue   # hidden behind a registered occluder (counter/table)
            for cl in r.get('clips', []):
                if cl[2] - cl[0] >= 1080 and cl[3] - cl[1] >= 1920: continue
                if hipy[0] >= cl[0] and hipy[0] <= cl[2] and hipy[1] >= cl[1] and hipy[1] <= cl[3] and not (cl[0] <= ft[0] <= cl[2] and cl[1] <= ft[1] <= cl[3]):
                    fails.append((t, f'{r["kind"]} legs cut off by a clip rect while the torso is visible (feet outside {[round(x) for x in cl]})'))
    # --- length continuity within a shot
    if prev and not near_cut(t, 0.04) and len(prev) == len(rigs):
        for i, (a, b) in enumerate(zip(prev, rigs)):
            if a['kind'] != b['kind'] or abs(a['floor'] - b['floor']) > 1 and not (a['seated'] or b['seated']): continue
            for x, y, nm in (('shR', 'eR', 'R upper arm'), ('eR', 'wR', 'R forearm'), ('shL', 'eL', 'L upper arm'), ('eL', 'wL', 'L forearm'), ('h1', 'k1', 'thigh1'), ('k1', 'a1', 'shin1')):
                la, lb = L(a, x, y), L(b, x, y)
                if la > 0 and abs(lb - la) / la > 0.05: fails.append((t, f'{b["kind"]}#{i} {nm} length changed {100*(lb-la)/la:+.0f}%'))
    prev = rigs
    # --- continuity: characters appearing/disappearing
    kinds = sorted(r['kind'] for r in rigs)
    if 'pk' in globals() and kinds != pk and not near_cut(t, 0.06) and not (ENTRY[0] <= t <= ENTRY[1]): fails.append((t, f'character set changed {pk} -> {kinds} without a cut'))
    pk = kinds
    # --- held props: hand inside the prop box (+20 px)
    names = sorted((p['name'], p['side']) for p in fr['props'])
    for p in fr['props']:
        dx, dy = abs(p['hx'] - p['x']) - p['hw'], abs(p['hy'] - p['y']) - p['hh']
        if max(dx, dy) > 20: fails.append((t, f'held {p["name"]} ({p["side"]}) {max(dx,dy):.0f}px away from its hand'))
    if prop_prev is not None and names != prop_prev and not near_cut(t, 0.06): infos.append((t, f'held props changed {prop_prev} -> {names} (designed action, check)'))
    if prop_prev is not None and names and prop_prev and [s for _, s in names] != [s for _, s in prop_prev] and near_cut(t, 0.06): fails.append((t, f'prop hand side changed across the cut {prop_prev} -> {names}'))
    prop_prev = names
    pres = [(o['x'], o['y']) for o in fr.get('objs', []) if o['n'] == 'present']
    if 'ppres' in globals() and ppres is not None and not near_cut(t, 0.06):
        if len(pres) < len(ppres): fails.append((t, 'present vanishes between two frames without a cut'))
        elif len(pres) > len(ppres): fails.append((t, 'present pops in between two frames without a cut'))
        elif pres and math.hypot(pres[0][0] - ppres[0][0], pres[0][1] - ppres[0][1]) > 140: fails.append((t, f'present teleports {math.hypot(pres[0][0]-ppres[0][0], pres[0][1]-ppres[0][1]):.0f}px in one frame'))
    ppres = pres
    # --- gravity (paper burst sheets)
    for s in fr['sheets']:
        h = sheet_hist.setdefault(s['id'], [])
        if h and h[-1][0] != f - 1: h.clear()
        h.append((f, s['x'], s['y'], s['fly']))
        if len(h) >= 2:
            dy = h[-1][2] - h[-2][2]; was_fall = len(h) >= 3 and h[-2][2] - h[-3][2] > 1
            if s['fly'] and was_fall and dy < -3: fails.append((t, f'sheet {s["id"]} rises after it started falling ({dy:.0f}px)'))
        if len(h) >= 4 and all(abs(h[-j][2] - h[-j - 1][2]) < 0.4 for j in (1, 2, 3)) and h[-1][2] < 1300: fails.append((t, f'sheet {s["id"]} stalls mid-air at y={h[-1][2]:.0f}'))
    # --- interpenetration (body capsules of different characters, screen px)
    if len(rigs) >= 2:
        for i in range(len(rigs)):
            for j in range(i + 1, len(rigs)):
                a, b = rigs[i], rigs[j]
                if a['kind'] == b['kind']: continue
                def caps(r):
                    k = r['ppu'] * r['scale']; C = [('torso', r['J']['hip']['s'], r['J']['S']['s'], 10 * k)]
                    for sh, el, wr in (('shR', 'eR', 'wR'), ('shL', 'eL', 'wL')): C += [('upper arm', r['J'][sh]['s'], r['J'][el]['s'], 3.2 * k), ('forearm', r['J'][el]['s'], r['J'][wr]['s'], 3.0 * k)]
                    for hp, kn, an in (('h1', 'k1', 'a1'), ('h2', 'k2', 'a2')): C += [('thigh', r['J'][hp]['s'], r['J'][kn]['s'], 3.5 * k), ('shin', r['J'][kn]['s'], r['J'][an]['s'], 3.2 * k)]
                    return C
                worst = None
                for na, p, q, ra in caps(a):
                    for nb, u, v, rb in caps(b):
                        pen = ra + rb - seg_dist(p, q, u, v)
                        if pen > 0.5 * min(ra, rb) and (worst is None or pen > worst[0]): worst = (pen, na, nb)
                if worst and not (a['hideHands'] or b['hideHands']): fails.append((t, f'{a["kind"]} {worst[1]} / {b["kind"]} {worst[2]} interpenetrate {worst[0]:.0f}px'))
def ranges(items):
    items = sorted(items); out = []; openr = {}
    for t, m in items:
        key = ''.join(ch for ch in m if not ch.isdigit() and ch not in '+-.')
        r = openr.get(key)
        if r and t - r['b'] < 0.07: r['b'] = t; r['n'] += 1
        else: r = {'key': key, 'a': t, 'b': t, 'n': 1, 'm': m}; out.append(r); openr[key] = r
    return sorted(out, key=lambda r: r['a'])
lines = [f'RIG CHECK  frames {len(F)} @30 fps   FAIL frames: {len(set(round(t*30) for t,_ in fails))}   FAIL events: {len(ranges(fails))}']
for r in ranges(fails): lines.append(f'FAIL {r["a"]:.2f}-{r["b"]:.2f} ({r["n"]}f) {r["m"]}')
lines.append('--- INFO (legitimate exceptions)')
for r in ranges(infos)[:60]: lines.append(f'INFO {r["a"]:.2f}-{r["b"]:.2f} ({r["n"]}f) {r["m"]}')
open('out/review/rig_check.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines[:70]))
