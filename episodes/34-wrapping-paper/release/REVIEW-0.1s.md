# Tập 25 0.1 s review (Sonnet, 2026-12-11). Auto: film/review_auto.py -> film/out/review/auto.txt (no unplanned spikes: 0.6 and 5.5-5.6 are the designed snap/burst; no frozen runs, no black frames)

| time | defect | severity | fix | fixed |
|---|---|---|---|---|
| 0.0-1.9 | Nana's bun tip cut by top edge in hook close-up | visible | round 2: Nana scale 17 (glasses ~44 % of width), head y 1190, present + hands lowered to y 1700 (tilt down), zoom 0.13 -> 0.05; bun tip >= ~65 px from top | yes |
| 12.2-14.8 | OTS: Nana's bun cut by top edge, faces clipped at a hard line | visible | heads lowered/smaller, clip 800 -> 1000, sweat drop moved | yes |
| 12.2-14.8 | Steve's arms stiff uniform yellow tubes from bottom | visible | new tapered, bent, shaded forearm with cuff, wider toward camera | yes |
| 14.9-15.0 | STEVEN! 4-frame close-up: bun tip cut | visible | scale 21 -> 16, head lower | yes |
| 17.0-18.6 | Steve's head touches/cut by left edge in punch shot | minor | X 330 -> 400 | yes |
| 4.0-5.0, 9.0-9.2 | Steve's head at left edge (entry/flinch) | visible (upgraded) | Steve x +140, Nana x +120, paper pile +90, margin now >= ~78 px | yes (round 2) |
| 10.0-10.8 | Steve's head overlaps Nana (caption below faces) | visible (upgraded) | wide-shot camera ends fx 690, zoom 1.15 (was 760, 1.2), Steve end x 500; faces separate | yes (round 2) |

Round 2: stills.png, thumb_A/B/C and thumbsheet.png regenerated from the final render (same picks 0.55 / 5.62 / 17.45; stills at 0.3, 2.2, 7.0, 12.5, 15.4, 17.5). QA PASS, punch 83.4 %, -14.0 LUFS, hook diff 16.1.

## Round 3 (Sonnet, 2026-12-11)

| time | defect | severity | fix | fixed |
|---|---|---|---|---|
| 12.2-14.8 | OTS "Now. SLOWLY.": frozen shot, crude tall arm tubes | blocker | tape peels a step every 0.3 s on twos (9 steps), finger tremble, Steve eye-dart (12.55-13.05, 13.95-14.3), two sweat drops form and fall, Nana push-in 1.0 -> 1.15 about the frame top, glasses glint 13.55-13.8, shorter angled forearms with cuffs from the bottom corners, box lowered and clip raised so the hard edge is gone | yes |
| 15.8-16.2, 18.7-20.3 | Steve's head cut at the left edge | visible | freeze/unfold Steve X 540/480 -> 600/560 (camera fx +60), button Steve 330 -> 440, Nana 640 -> 790, burst 420-720 | yes |
| 2.0-5.4 | two-shot almost static | visible | Nana stroke loop with head tilt/roll and bigger hand sweep; Steve gaze to Nana/paper cycle (1.5 s) and a shrug (give pose) at YEARS 3.0 | yes |
| 2.70-2.80 | present vanishes for 3 frames while passing from Steve to Nana | visible (continuity) | Nana's cradle present starts at K.take | yes |
| 5.00 | present teleports ~300 px from Nana's hands to the dresser | visible (continuity) | 0.35 s toss arc onto the dresser | yes |
| 9.70 | present teleports ~400 px from the dresser to Steve's hand | visible (continuity) | 0.3 s toss arc into Steve's hand | yes |

### film/check_frames.mjs, every frame at 30 fps (out/review/frames_check.txt)
Head circle per character (scene.js debug hook `window.__dbg`, screen px after camera). FAIL if a head is < 60 px from an edge (close-ups 0-1.95 and 14.91-15.04: eyes+mouth box must be inside) or faces overlap or an arm sleeve covers a face. Exempt: Nana's designed walk-in 1.95-2.4. Result: min margin 67 px, 0 FAIL frames.

### film/rig_check.mjs + rig_check.py, every frame at 30 fps (out/review/rig_check.txt)
Checks: missing/NaN parts and hidden hands, elbow/knee flexion > 150 deg and knees bending backwards, limb length change > 5 %, head detached, ground contact (+-8 px, lifted/seated excepted), held props within 20 px of the hand, falling paper sheets (no rise after falling, no mid-air stall), character-vs-character body capsule overlap, characters or props appearing/vanishing without a cut, present teleport > 140 px/frame, prop hand side across cuts.
Result after fixes: 0 FAIL. First run found 3 real continuity defects (present vanish 2.7, teleports at 5.0 and 9.7), fixed above. INFO exceptions: Nana perched on the dresser 8.17-10.87, 11.77-12.17, 15.07-16.23, 17.03-18.67 (seat contact by hipY); Nana's right elbow 14.93-15.80 reads as "wrong way" by the sign test but is the raised-arm panic pose seen from the side (checked on the sheets); present hand-off frame at 5.00 and 10.00 are the toss starts/ends. No furniture-collision test (flat 2D set, characters stand in front of furniture by design); props are checked only when registered (present, paper).
Not changed: styles/deadpan-strip/rig/chibi_skin.js. The episode-local copy film/lib/chibi/chibi_skin.js got a debug-record hook only (no drawing change).

Final: stills.png, thumb_A/B/C, thumbsheet.png, sheet-0.5s.png regenerated; QA PASS, punch 83.4 %, -14.0 LUFS, hook diff 16.1, review_auto: only planned cuts.
