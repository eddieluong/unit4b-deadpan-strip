# Tập 27 — 0.1 s review (final render)
Checks at 30 fps (every frame): `film/dbg_probe.mjs` -> `film/check_margins.py` = PASS; `film/rig_check.py` -> `film/out/review/rig_check.txt` = RESULT PASS (0 fail groups; only noted off-frame/behind-table hands). QA: `qa_video.py --punch 16.6` PASS, punch 75.5 %, -14.0 LUFS, true peak -2.6 dB, hook diff 9.0. 0.1 s sheets: `film/out/review/sheet_0..5.png`.

| time | defect | severity | fix | fixed |
|---|---|---|---|---|
| 7.6-9.0 | panic: left hand crosses the face | visible | left arm lowered (aL 98 +/-16) | yes |
| 9.55-9.9 | grab: hand + candle over nose/cheek (checker exempted it as a "gesture") | visible | shelf ledge lowered to y 1210, grab target below the chin | yes |
| 9.55-13 | shelf candle still drawn after Steve took it (two candles) | visible | endCap draws the candle only for t < 9.55 | yes |
| 13.0 | clerk/Steve heads within face distance; Steve popped ~160 px in 1 frame | visible | meeting point 2040, Steve IK ramped 12.6-13.0, clerk lean eased, Steve lean -8 | yes |
| 13.35-13.6 | right Steve sets the bag down: hand + bag rose to chest/face, bag floated | visible | lean 6, IK target on table top (bagX, 1130) | yes |
| 12.2-13.0 and 0-22 | left panel: gift box on the table covers Steve's lower face (mouth) most of the film | minor | left (designed staging, chibi head vs table); not changed | no |
| 13.25-13.4 | bag hangs at floor level, hand hidden behind table edge | minor | left | no |
| 16.7-17.1 | big punch candles pass beside cheeks (no overlap by the checker) | minor | left | no |

Limitation: check_margins.py exempts hand-to-face when the IK target lies inside the head circle, so held props near faces need the eye pass (done above). `styles/deadpan-strip/rig/chibi_skin.js` untouched.

## Fix round (Sonnet, 15:30): 4 defects
1. Left head margin: hair box >= 40 px from frame edge and split at 1.0 / 13.5 / 17.4 (check_margins PASS, per-frame).
2. Box/clipboard vs face: check now fails on any prop over a face disc; box/bag kept below chin (PASS).
3. Mug: in hand at the mouth for the whole ~8.0 s sip, table mug hidden while held (PASS, frame viewed).
4. Punch 16.6-17.6: one ~190 px candle per panel beside the face, 60+ px from split, both heads snap at 17.2 and hold 1.0 s. Thumb A rebuilt, "ONE CANDLE".
qa_video.py --punch 16.6: PASS at -14 LUFS.
