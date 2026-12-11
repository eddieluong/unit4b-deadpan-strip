# Frame review brief, 0.1 s per frame (Opus, 2026-12-11). For one Sonnet agent per episode.
Owner: "tự review lại các lỗi hình ảnh, animation, 0.1s/frame". No commit/push/Notion (main session does it).

## 1. Review every 0.1 s
- Extract frames at 10 fps from `release/Tap<NN>-*.mp4` into `film/out/review/` and tile them 10 × 4 (= 4 s per sheet) at 216×384 per cell, **with the timestamp burned into each cell** (drawtext). Read every sheet (scaled, one per Read). For suspicious cells, zoom: cut that single frame at 540×960.
- Automatic checks (write `film/review_auto.py`, output to `film/out/review/auto.txt`):
  - frame-to-frame difference spikes that are NOT at a planned cut (from scene.js shot list) → pops, flicker, a limb or prop jumping;
  - runs > 1.0 s where the character region doesn't change (frozen characters), except designed holds ≤ 0.5 s… report anything > 1.0 s;
  - any fully black / near-uniform frame.
- Defects to look for: limbs detached / bent the wrong way / passing through the body or face; hands not touching the prop they hold; props floating or jumping; a face covered by an arm, prop or another character; heads, hair or faces cut by the frame edge (< 60 px margin) outside intended close-ups; characters overlapping; z-order errors; wrong character design (must match the published channel look: Steve flicked fringe, mustard + red tie; Nana white face, white beehive, round glasses, lilac; Penny black bob); mouth moving when the character isn't speaking or still when speaking; face not changing on a new line; captions covering faces, captions out of sync with the voice, misspelt captions; text on props unreadable at phone size; pops between consecutive frames; a 1-frame glitch; shots too dark to read.
- Write `release/REVIEW-0.1s.md`: a table `time | defect | severity (blocker / visible / minor) | fix`.

## 2. Fix
Fix every blocker and visible defect in `film/scene.js` (or the episode's lib copy; the shared `styles/deadpan-strip/rig/chibi_skin.js` only if the defect is in the skin, and then tell the main session which other episodes need a re-render). Keep timing, voice and mix unless a defect needs it. Re-render → mux with the existing mix → release mp4 + crf27, sheet-0.5s.png, stills.png, thumbs (same picks). Re-run the 0.1 s pass on the changed time ranges only, and `tools/qa_video.py` (PASS, punch %, −14 LUFS, hook diff). Update REVIEW-0.1s.md with a "fixed" column. Two fix rounds max.

## 3. Rules
Logs to files, tail only. Images: sheets read scaled. Report ≤ 10 lines: defects found (count by severity), fixed, left, QA numbers, and whether chibi_skin.js changed.

## 4. Added by the owner (2026-12-11): serious anatomy and physics errors, checked per frame by code, not by eye
Extend the bbox debug hook into `film/rig_check.py` (or .mjs) that runs over EVERY frame at 30 fps and writes `film/out/review/rig_check.txt`. FAIL on:
- **Missing body parts:** each visible character draws 2 arms + 2 hands + 2 legs + 2 feet + head + face every frame, unless the part is legitimately off-frame, behind a named occluder (desk, box, another character) or the pose says hidden (hand in pocket). Log which part, which frame, why.
- **Broken joints:** elbows/knees bending the wrong way or beyond ~150°; limb segment lengths changing between frames (> 5 %); hands detached from wrists; head detached from neck.
- **Ground contact:** feet of a standing/walking character must touch the floor line (±8 px) unless the pose is a jump/hop/sit/fall; no sinking into the floor; sitting characters touch their seat.
- **Held props:** a prop marked as held must stay within ~20 px of its hand every frame (no floating gift, hat, staple gun, candle, paper).
- **Gravity:** falling things (paper, slips, bows, sheets) fall down and land on a surface; nothing stops in mid-air or rises unless thrown/designed.
- **Interpenetration:** characters not passing through furniture, walls, the board or each other's bodies; props not passing through hands/bodies.
- **Continuity:** a prop or costume item doesn't appear/disappear between consecutive frames without a cut or a designed action; left/right hand holding the same prop across a cut.
Also eyeball these on the 0.1 s sheets. Fix every FAIL; put the final check output (0 FAILs, or each remaining exception with its reason) in REVIEW-0.1s.md.
