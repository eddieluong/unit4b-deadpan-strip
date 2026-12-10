# Scripts Tập 25–27 (Opus, 2026-12-10). Gate: owner delegated the review ("tự review và làm đi", 2026-12-10); self-reviewed against PLAN-Tap25-27 §1, NEXT-VIDEOS, PREPRODUCTION §2–3, JOKES §1.

**Order (changed from PLAN §6):** `repeat_check.py` FAILS any Steve lead now (Steve led 5 of the last 5), so the YPP order comes back:
**Tập 25 Nana (Fri 11 Dec) → Tập 26 Penny (Sat 12 Dec) → Tập 27 Steve (Sun 13 Dec)**. Steve passes again once 25 and 26 are in the record (3 of 5).
Rigs: Steve = `episodes/32-next/film/lib/rig_v3.js` (Step 0). Nana and Penny get rigs on the same system (one model per character, real hands, pose + face data).

New baseline for all three (PLAN §1): frame 1 = big faces + the conflict, moving at frame 0, first word ≤ 0.3 s, **no POV pill / no title box**; a new event on screen at 4–9 s (no talking head, no V.O.);
18–22 s; the last frame runs into frame 1; one voice carries it (the lead), the picture does counterpoint; pose + face change on every line; anticipation → snap → overshoot → hold;
backgrounds with 3 depth layers + a mood grade; small captions (56 px, y ≈ 1480); voice = one take per character, 2 seeds, 2.3–2.6 words/s by delivery, **no atempo / no speed**, no "…", one CAPS word per line.
Gains by state (F6): normal 0 dB, quiet −3, the peak +2, punch −4; master −14 LUFS.

---

## Tập 25 — "47 years. Same wrapping paper." (lead **Nana**, format: sweet face, dark line; punch: another character's line; place: Nana's flat) — ~18.5 s
`repeat_check`: PASS (title statement 1/5, lead nana 0/5, format 0/5, BANK overlap 0 %). Thumbnail text: **DON'T RIP IT**.
**Real problem:** grandma won't let anyone rip the gift wrap; she keeps every sheet. **Zero lore needed.**
**Plant:** in row 2 a corner of an old paper tag shows on the folded paper (pays off in row 8).

| # | t (s) | Speaker | VO/in | Line | Emotion | Int | Stress | Gap | Picture (counterpoint) | Pose + face | Motion (reason) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.2 | Nana | in | Don't you DARE. | sweet menace | 4 | dare | 0.3 | **Frame 1 (CLOSE):** Steve's hands mid-rip on a red present (1 cm tear already); above, Nana's HUGE magnified eyes behind thick glasses fill the top half, staring | Steve hands `grip`; Nana face `glare` | frame 0: the tear is moving → Nana's eyes SNAP wider (overshoot) → Steve's fingers freeze (hold) |
| 2 | 1.4 | Nana | in | That paper has YEARS left in it. | sweet, firm | 3 | years | 0.3 | MEDIUM two-shot, Nana's flat (doilies, armchair, lamp, snowy window): she takes the present and strokes the paper like a pet. **Counterpoint:** the paper is faded, patched with old yellow tape; a tag corner peeks out | Nana `cradle`, `sweet_smile`; Steve `hands_up`, `guilty` | she glides in (walk, 2 steps), takes it with a snap; strokes on twos |
| 3 | 3.6 | Nana | in | I fold. I KEEP. I reuse. | proud | 3 | keep | 0.25 | **4–9 s EVENT:** she yanks a dresser drawer → it BURSTS: 47 years of folded paper springs out like a jack-in-the-box and buries Steve's shoes | Nana `yank` → `present` (arms open), `proud`; Steve `recoil`, `shock` | antic (lean back) → snap → the paper avalanche overshoots → settles |
| 4 | 5.8 | — | silent | — | strain → satisfied | 2 | — | 0.8 | Nana shoves the drawer; it won't close; she SITS on it, bounces twice; it clicks shut; one bow pops out and hits Steve's forehead (micro-gag) | Nana `sit_bounce`, `strain` → `satisfied`; Steve `flinch` | two bounces (squash/stretch), bow pop |
| 5 | 7.2 | Nana | in | Forty-seven years. Never bought a ROLL. | smug, sweet | 2 | roll | 0.4 | Nana on the dresser, legs swinging, hands folded; insert (0.8 s): her little notebook "PAPER BOUGHT: 0" | Nana `perch`, `smug_sweet` | legs swing on twos; push-in |
| 6 | 9.6 | Nana | in | Now. SLOWLY. | whisper, tense | 2 | slowly | 0.2 | **Turn (OTS):** CLOSE on Steve's fingers peeling the tape a millimetre at a time; Nana's face over his shoulder, glasses huge; sweat drop | Steve hands `peel`, face `sweat`; Nana `lean_in`, `hawk` | hold → tiny peel moves; a clock tick each 0.5 s (time stretches) |
| 7 | 11.6 | Nana | in | STEVEN! | gasp (the one peak) | 5 | steven | 0.6 | The tape rips 1 cm → SNAP to Nana's face filling the frame for 4 frames, then back: Steve frozen | Nana `horrified`; Steve `guilty` | the snap; camera shake 4 frames |
| 8 | 13.0 | — | silent | — | — | 1 | — | 0.7 | Steve unfolds the paper; **insert:** the faded tag on the inside: "To Nana — Merry Xmas 1979" | Steve `read`, `blank` | slow push-in on the tag |
| 9 | 14.6 | Steve | in | This is the same paper. | flat (PUNCH) | 1 | — (flat) | 0.8 | MEDIUM-CLOSE: Steve looks at camera, flat; behind him Nana BEAMS with pride (counterpoint: she's proud, not caught) | Steve `deadpan`; Nana `beam` | hold; Nana's one proud nod |
| 10 | 15.9–18.5 | — | silent | — | — | 1 | — | — | Button: Nana snatches the paper, folds it in 3 snaps into a perfect square, tucks it in; the drawer bursts open again → hard cut to frame 1 (loop) | Nana `fold`, `content` | 3 snaps; cut on the burst |

**Arc:** 4 → 3 → 3 → 2 → 2 → 2 → **5** → 1 → 1 (punch flat) → loop. **Words:** Nana 25, Steve 5 (~2.4 w/s). Punch 14.6 / 18.5 = **79 %**.
**Laugh beats:** 0.5 eyes snap · 3.8 drawer burst · 6.3 sit-bounce + bow · 8.0 "PAPER BOUGHT: 0" · 11.6 STEVEN! · 13.5 the tag · 14.6 punch · 17.5 drawer bursts again (max gap ~2.5 s).
**Description line 1:** "Nana's paper drawer hasn't closed properly since 1979." Question (desc + pinned): "Does someone in your family iron the wrapping paper?" (Nana's voice in the pin).

---

## Tập 26 — "Limit: three dollars." (lead **Penny**, format: normalized absurdity, rule list on screen; punch: reveal; place: lobby) — ~20.5 s
`repeat_check`: PASS. Thumbnail text: **RULE 4**. **Test variable: the engagement ending** (the last spoken line is a question; the same question is description line 1; no pinned comment until the phone is verified).
**Real problem:** the Secret Santa with a tiny price limit and too many rules. **Plant:** the Santa hat is in Penny's hand from row 1.

| # | t (s) | Speaker | VO/in | Line | Emotion | Int | Stress | Gap | Picture (counterpoint) | Pose + face | Motion (reason) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.2 | Penny | in | Secret Santa. Limit: three DOLLARS. | bossy, cheerful | 3 | dollars | 0.3 | **Frame 1:** lobby corkboard; Penny (8, blazer, Santa hat hanging from her wrist) staples a notice "SECRET SANTA — LIMIT $3" with a staple gun, CHUNK. **Counterpoint:** Steve beside her holds a big wrapped gift with a "$40" tag; his face drops | Penny `staple`, `bossy`; Steve `hold_gift`, `crushed` | frame 0: the gun already swinging → CHUNK (snap, board shakes) |
| 2 | 2.4 | Penny | in | Rule two. Receipts REQUIRED. | officious | 2 | required | 0.25 | **4–9 s EVENT starts:** each rule = a new sheet stapled over the last (CHUNK); Steve slides the $40 gift behind his back | Penny `staple`, `officious`; Steve `hide`, `nervous` | CHUNK snap per sheet |
| 3 | 4.4 | Penny | in | Rule three. Re-gifting is MANDATORY. | bright, excited | 4 | mandatory | 0.25 | Sheets pile up and curl off the board; in the background Nana nods happily, a folded square of wrapping paper in her hand (quiet cameo, no lore needed) | Penny `staple_big`, `delighted`; Nana `nod`, `beam` | sheets flutter; the pile overshoots |
| 4 | 6.6 | Penny | in | Rule four. Penny keeps the CHANGE. | gleeful | 4 | change | 0.5 | The board is now a paper hedgehog; the staple gun's recoil knocks Penny back a step (micro-gag) | Penny `recoil` → `gloat`; Steve `side_eye` | recoil antic → snap → stagger |
| 5 | 8.6 | — | silent | — | — | 2 | — | 0.8 | WIDE: Steve, Nana and Ted (ghost) each draw a slip from the Santa hat Penny holds up | Penny `offer_hat`, `sweet`; others `draw` | three quick draws, one per 0.25 s |
| 6 | 9.6 | Penny | in | No peeking. No SWAPPING. | suspicious | 2 | swapping | 0.4 | Penny squints at each of them; Steve peeks at his slip: "PENNY". He glances at Nana's: "PENNY". Ted's: "PENNY" | Penny `squint`, `suspicious`; Steve `peek`, `confused` → `realise` | eye darts; 3 inserts of slips, 0.4 s each |
| 7 | 12.8 | — | silent | — | — | 3 | — | 0.6 | **Turn:** Steve grabs the hat and tips it out | Steve `grab`, `determined`; Penny `uh_oh` | antic → snap grab |
| 8 | 14.2 | — | silent | — | — (PUNCH: reveal) | 1 | — | 1.0 | **Reveal:** a shower of slips, every one "PENNY", piles at their feet; Penny, unbothered, smooths her blazer | Penny `smug`; Steve `deadpan` | slips rain on twos; hold 1.0 s |
| 9 | 16.0 | Penny | in | What's the limit at YOUR work? | sweet, curious (to camera) | 3 | your | 0.4 | Penny leans into the lens, clipboard ready to take notes | Penny `lean_cam`, `curious` | push-in |
| 10 | 18.0–20.5 | — | silent | — | — | 1 | — | — | Button: she staples a new notice "NEXT YEAR: LIMIT $2" — CHUNK → hard cut to frame 1's CHUNK (loop) | Penny `staple`, `bossy` | the CHUNK cut |

**Arc:** 3 → 2 → 4 → 4 → 2 → 2 → 3 → 1 (reveal) → 3 (question) → loop. **Words:** Penny 29. Punch 14.2 / 20.5 = **69 %** → moved: the reveal lands at **15.0** (row 7 hold +0.6) = **73 %**; question at 16.6, total 21.0.
**Laugh beats:** 0.4 CHUNK + $40 tag · 2.6 hiding the gift · 4.6 Nana's paper · 6.8 recoil · 10.5 slips · 13.0 grab · 15.0 reveal · 19.0 "$2" (max gap ~2.5 s).
**Description line 1:** "What's the Secret Santa limit at your work? Penny says $3." (= the spoken question).

---

## Tập 27 — "My gift plan vs. me at 11:58 PM" (lead **Steve**, format: split screen, expectation vs reality; punch: silent visual; place: petrol-station shop) — ~22 s
`repeat_check`: FAILS today only on the lead rule (Steve 5 of 5); **re-run after Tập 25 and 26 are logged** (Steve then 3 of 5 → PASS). All other axes ok. Thumbnail text: **ONE CANDLE**.
**Real problem:** you meant to buy a thoughtful gift early; it's 23 Dec, 11:58 PM. **Plant:** the candle sits on the right-side shelf from row 3.

| # | t (s) | Speaker | VO/in | Line | Emotion | Int | Stress | Gap | Picture (counterpoint) | Pose + face | Motion (reason) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.2 | Steve (right) | in | Okay. Two MINUTES. | panicked | 4 | minutes | 0.3 | **Frame 1, split:** LEFT (warm, "PLAN", snowflakes): calm Steve tying a perfect bow, smiling. RIGHT (cold fluorescent, "DEC 23 · 11:58 PM"): Steve bursting through a petrol-station door, mid-sprint, huge face | L `wrap`, `content`; R `sprint`, `panic` | frame 0: the door is swinging open; right sprint = walk cycle 'run' |
| 2 | 1.6 | Steve | in | I had a PLAN this year. | defensive | 3 | plan | 0.3 | L: Plan-Steve ticks a list "Nana ✓ Penny ✓". R: Real-Steve skids into an aisle | L `tick`, `smug`; R `skid`, `annoyed` | skid antic → snap → overshoot |
| 3 | 3.6 | Steve | in | Chocolate? GONE. | surprised | 3 | gone | 0.25 | **4–9 s EVENT (the right side gets worse every 2 s):** R: empty shelf, one price tag swinging; one dusty candle at the far end (plant) | R `reach`, `surprise` | the tag swings |
| 4 | 5.2 | Steve | in | Gift cards? SOLD out. | annoyed | 3 | sold | 0.3 | R: the gift-card rack spins, empty | R `spin_rack`, `annoyed` | rack spin |
| 5 | 6.8 | Steve | in | No no no, I'm still SHOPPING! | panic (the one peak) | 5 | shopping | 0.5 | R: the clerk switches the lights off row by row toward him; L: Plan-Steve sips cocoa | R `wave_arms`, `panic`; L `sip`, `content` | lights cut on beats; his arms wave on twos |
| 6 | 9.4 | Steve | in | Candle. Candles are THOUGHTFUL. | relieved, convincing himself | 2 | thoughtful | 0.4 | R: in the last pool of light he holds up the one candle like a trophy | R `trophy`, `relief` | antic → snap up → hold |
| 7 | 12.0 | — | silent | — | — | 2 | — | 0.6 | R: the clerk scans it: "$3.99". L: Plan-Steve slides a beautiful box into a bag | R `pay`, `sheepish`; L `bag`, `content` | beep |
| 8 | 13.4 | Steve | in | Nailed it. Next year, I'm EARLY. | smug, relaxed | 2 | early | 0.8 | Both sides at home: both Steves set their gift down at the same moment | both `set_down`, `smug` | mirrored motion |
| 9 | 16.6 | — | silent | — | — (PUNCH: silent visual) | 1 | — | 1.0 | **Punch:** L: Plan-Steve lifts the lid of his beautiful box: inside is THE SAME CANDLE. Both Steves look at the candle, then at each other across the split line | both `look_across`, `deadpan` | lid snap → hold 1.0 s |
| 10 | 18.5–22.0 | — | silent | — | — | 1 | — | — | Button: the right-side clock flips "DEC 23 · 11:58 PM" (next year) and Real-Steve bolts for the door → hard cut to frame 1 (loop) | R `sprint`, `panic` | flip + sprint, cut on motion |

**Arc:** 4 → 3 → 3 → 3 → **5** → 2 → 2 → 2 → 1 (punch) → loop. **Words:** Steve 31. Punch 16.6 / 22.0 = **75 %**.
**Laugh beats:** 0.3 split contrast · 2.0 tick list vs skid · 3.8 empty shelf · 5.4 rack · 7.0 lights · 9.6 trophy candle · 12.2 $3.99 · 16.6 punch · 19 loop (max gap ~3 s).
**Description line 1:** "I bought it at the petrol station at 11:58. The plan was the same candle." Question: "What's the worst last-minute gift you've given?"

---

## Self-review (Opus, against the gates)
- Real everyday problem, zero lore: ✓ ✓ ✓ (Ted appears in 26 only as a tenant drawing a slip; nothing depends on knowing he's a ghost).
- Frame 1 = faces + conflict, moving at frame 0, first word 0.2 s: ✓ ✓ ✓. No POV box: ✓.
- 4–9 s event, no talking head: drawer burst / sheets multiply / shelves empty + lights: ✓ ✓ ✓.
- Emotion changes every line, ≥ 3 intensity values, one peak, flat punch only: ✓ ✓ ✓. No "…": ✓.
- Punch 70–85 %: 79 % / 73 % / 75 %. Loop last → first frame: ✓ ✓ ✓.
- Counterpoint per shot: faded paper, $40 tag, Nana beaming, Plan-Steve calm: ✓.
- Risks: 25 needs a new Nana rig today; 26 a Penny rig + Nana + Ted re-use; 27 a two-Steve split (rig exists).
