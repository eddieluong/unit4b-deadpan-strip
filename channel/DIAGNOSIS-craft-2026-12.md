# Diagnosis: storytelling and animation craft (Opus, 2026-12-05). STATUS: waiting for the owner's OK

**Owner (2026-12-05):** "The comment is too crude. I think the scripts are fairly OK, but the storytelling has nothing interesting about it, and the animation isn't pretty."

This replaces the "why" in `PLAN-retention-2026-12.md`. That file's numbers stand, and its hook rules A1–A4 are still checks worth keeping, but they treat symptoms. The cause is craft: the picture doesn't tell the story and doesn't move well. The scripts are not the problem.

**Evidence:**
- Tập 23 at 1 frame/s (30 frames).
- Tập 23 at 6 frames/s over 2 s, the "Old trick. Go BACK." beat.
- The frame-1 sheet of Tập 19–23 (`channel/sheets/hook_Tap19-23.png`).
- The engine: `lib/cast_v2.js` (504 lines; characters drawn from code shapes), `lib/motion.js` (108 lines: ease, track, idle, speech, pop).

## 1. Animation: why it doesn't look good
| # | Problem | What we see (Tập 23) | Reference channels (Haminations, TheOdd1sOut, Alan Becker) |
|---|---|---|---|
| 1 | **It moves like a puppet, not like animation.** Each character is a code-drawn doll: parts slide and turn on tracks. There are no drawn poses. | In the 2 s "walk back", 10 of 12 frames are the **same pose sliding sideways**. The legs are two sticks, with no walk cycle, the arm stays fixed and the mouth stays open. | Pose-to-pose: every beat has a new key pose with the line of action, the weight and the hands. |
| 2 | **Timing is even.** Everything moves at the same eased speed. | No anticipation, no fast snap, no overshoot, no hold. | Comedy timing = hold → snap → hold. The laugh lives in the hold after the snap. |
| 3 | **The acting range is tiny.** Steve has the same half-lidded face in about 80 % of frames, peaks included. | "Third time", "…Nothing", "THAT's why" and the punch all use one face. | Deadpan only reads against **big** reactions. Simple art, but each line gets its own clearly changed expression. |
| 4 | **The character model is inconsistent.** | Close-ups: a giant head on a flat yellow block. Wide shots: a stick figure with noodle arms and blob hands. It is two different designs, so he reads like a toy. | One model and one set of proportions in every shot. Hands drawn as hands. |
| 5 | **The backgrounds are flat and the same every time.** | Striped beige wallpaper, props as flat boxes (fridge, coffee machine), no light, no depth, the same palette every episode. | Simple but **staged**: depth, clear silhouettes, colour that changes with the mood (night, panic, the punch). |
| 6 | **The screen is crowded with text.** | The POV pill at the top + big captions at the bottom take about 35 % of the frame, so the action is squeezed into the middle. | Little or no on-screen text. The picture carries it. |

## 2. Storytelling: why it isn't interesting
| # | Problem | What we see | What works in the references |
|---|---|---|---|
| 1 | **The picture illustrates the words. It doesn't tell anything of its own.** | "SOFA." → a shot of a sofa. "TODAY." → the cat. "Fridge?" → the fridge. The voice tells the story and the shots are slides that repeat it. | **Counterpoint:** the narration says one thing and the picture shows something funnier or contradicts it. The joke is in the gap. |
| 2 | **Two narrators, and nobody acts.** | Steve talks to camera and the cat comments in V.O. Both *tell* us; neither does anything funny on screen. | One voice tells it (first person); the character *does* things, and those actions are the jokes. |
| 3 | **Shot grammar is flat.** | Almost every shot is frontal, centred, eye level and medium. Cuts come every 1–2 s, but between near-identical framings, so it feels like a slideshow, not a scene. | Each shot has a job: a wide for the situation, a close-up for the reaction, an insert for the object, a low or high angle for status. Few cuts, each one motivated. |
| 4 | **The gags are ideas, not performances.** | The tally note, the "?" bubble, the scoreboard: clever concepts, but static graphics. | Physical comedy performed by the character (a fall, a fumble, a slow realisation), which needs point 1.1 above. |
| 5 | **No rhythm between beats.** | Every beat lasts about the same time, at the same energy, with no contrast. | Fast–fast–SLOW (the hold before the punch); quiet before the loud moment. |

## 3. What this means
- The swipe in the first second and the drop at 0:04–0:09 are what **a viewer's eye does when the picture looks cheap and static**. A fresh hook rule cannot fix that.
- We have only tuned scripts and hook rules for 23 episodes. That was the wrong lever. **The next notch is craft: acting, timing, shot staging, and the picture telling the story.**
- Simple art is fine; TheOdd1sOut and Haminations draw simply. What they have and we don't is **acting, timing and counterpoint**.

## 4. Options (one notch each; pick one)
| Option | What changes | Cost | Risk |
|---|---|---|---|
| **A. Upgrade the engine (recommended first)** | (1) A **pose library** per character: 15–20 drawn key poses (stand, walk contact/passing, point, slump, recoil, sit, phone), hands drawn properly, **one model** for every shot. (2) Timing tools in motion.js: anticipation → snap → overshoot → hold, plus a real walk cycle. (3) An **expression set** of ~12 faces, with a rule that every line changes the face. (4) Backgrounds with light, depth and a mood colour. (5) Captions smaller, POV pill removed. | 2–3 sessions (Opus design, Sonnet build) | Medium. Old episodes are untouched. |
| B. Change the storytelling format to fit what code does well | First-person storytime (one narrator, TheOdd1sOut-style). The picture is **counterpoint gags** on top, not illustration. Fewer, stronger shots. | Script-side only, 1 session | Low, but the animation still looks the same. |
| C. Change the animation tool | A bone rig with drawn art (Spine/Rive-like), or keyframes drawn in a 2D tool or by an illustrator, animated in code. | Large: new assets, a new pipeline | High. It also touches the PIPELINE.md v2 plan. |

**Recommendation: A + B together, proved on ONE test beat before any new episode.**
- Re-make the same 6 s of Tập 23 (0:09–0:15: fridge POV → "Old trick. Go BACK.") in the new way: drawn key poses, a walk cycle, timing with holds, a new face per line, counterpoint shots, a cleaner frame.
- Put it side by side with the published version on one sheet, plus a short mp4.
- The owner judges **only that**. If it's clearly better, we build the pose and expression library and apply it from Tập 25. If not, we try option C.

## 5. Who does what
| Step | Model |
|---|---|
| Design the pose and expression sheet + the timing rules (a written spec + a reference sheet) | **Opus** |
| Build the test beat (poses, walk cycle, timing helpers) and render it | Sonnet agent |
| Side-by-side sheet + mp4, owner review | Opus |
| After the OK: add the library to `lib/` (or `pipeline/`, if PIPELINE v2 is approved) and add the craft rules to QA.md and PREPRODUCTION.md | Sonnet build, Opus review |
