# Tập 26 — 0.1 s review, round 3 (final render, 686 frames @30 fps, 10x4 timestamped sheets read in full)

## Checks (all PASS)
- film/check_margins.mjs -> film/out/review/bbox.txt: "686 frames @30fps, margin 60px, close-ups (shotSteveClose, shotQuestion): face disc inside by 24px. RESULT PASS (0 failing frames)". Also checks hats/heads/foreign hands/own hands against faces.
- film/rig_check.mjs -> film/out/review/rig_check.txt: "686 frames @30fps. RESULT PASS (0 FAILs)". Covers missing parts, broken joints, floating feet, props not in hand, gravity, interpenetration, continuity, duplicated limbs (<= 2 arms/hands/legs per character across all layers incl. inserts), torso without legs, other characters' hands/arms/held props over a face.
- film/review_auto.py: 0 black frames, 0 frozen runs; spikes only on planned cuts and the 19.2-20.5 s push-in.
- tools/qa_video.py: PASS (hook 7.4/7.6, -14.0 LUFS, TP -4.5 dB, no static >= 3 s, 22.9 s).

## Changes this round
- Static stretch 3.0-11.0 cut into shots: 3.0-4.5 two-shot (Steve hides the gift), 4.5-6.2 board close, 6.2-8.5 board with Nana nodding (named shotBoard2, a real camera cut), 8.5-9.7 Steve side-eye close, 9.7-11.1 Penny medium with recoil. Voice timing unchanged.
- Grab 17.0-17.9 reworked: Penny drawn first, Steve reaches from the right and takes the hat at r7+0.36, slips fall left of Steve and freeze; faces clear.
- shotWide re-spaced (Ted 285, Nana 500, Steve 690, Penny 1020); slips fly below face height. Hidden gift moved to hand height. Hat offsets (hatDx/hatDy) on Penny's offer.

## Exceptions / notes
- Ted is legless and hovering by design: ground check skipped for him only.
- film/lib/chibi/chibi_skin.js (episode copy) got the debug `_dbg` return field and a hop cap (0.7) so feet stay on the floor. Shared styles/deadpan-strip/rig/chibi_skin.js is NOT changed.
- Minor, left: Penny's mouth closed while the question plays (caption carries it); caption covers gift/chin 1.4-2.9.

## Round 4 (final)
- 17.0-17.9 grab: Steve's head covered Penny's face. Restaged: Steve beside her (SX 868, camera fx 680); faces fully separate in every frame. shotWide re-spaced the same way (Ted 270, Nana 500, Steve 725, Penny 1045).
- 4.5-8.4 board inserts: staple gun was floating above an oversized flat hand. Now a smaller fist wraps the gun body (fingers curled, thumb on top), gun scaled 1.7, sleeve thinner; gun attached every frame.
- Checks extended: check_margins now FAILs when any character's head disc overlaps another character's face disc (face-vs-face and head-vs-face); rig_check held-prop tolerance for the gun tightened (36*sc+10). Results: bbox PASS (0/686 failing), rig_check PASS (0 FAILs). The tightened check initially caught Nana/Steve/Penny head overlaps in shotWide and a head leaving the right edge in the grab; both fixed.
- qa_video.py PASS (hook 7.4/7.6, -14.0 LUFS, TP -4.5 dB). 0.1 s sheets re-read for 4.4-11.6 s and 16.9-18.9 s.
