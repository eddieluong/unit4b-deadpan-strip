# Step 0 spec: Tập 23 at 0:09–0:15 re-made on the new baseline (Opus, 2026-12-08)

Source: `channel/PLAN-Tap25-27.md` §1–2, `channel/DIAGNOSIS-craft-2026-12.md` §1 + §4 A, `channel/DIAGNOSIS-voice-2026-12.md` §2.
Old version: `release/Tap23-forgot-why.mp4` 9.0–15.0 s (fridge POV "Fridge? …No?" → VHS moonwalk "Old trick. Go BACK." → real kitchen).
What was wrong there (see the 0.5 s sheet): the same half-lidded face in every frame, a big-head close-up and a stick-figure wide (two models),
noodle arms with blob hands, the moonwalk is one pose sliding sideways, even easing, flat striped wall, POV pill + big captions ≈ 35 % of the frame.

## 1. Rules for this beat
1. **One model.** One Steve rig (`lib/rig_v3.js`), drawn at one set of proportions. Close-ups are the *camera* zooming into the same rig
   (ctx transform), never a different drawing. Proportions: head ≈ 1/3.2 of body height, shirt torso with the red tie, two-segment arms and legs
   with real thickness (tubes, not sticks), shoes, the same hair.
2. **Real hands.** Palm + thumb + 4 finger shapes, outlined, skin colour. Hand shapes: `open`, `relaxed`, `grip` (on the handle), `point`,
   `snap_ready` (thumb + middle finger pressed), `snap` (middle finger flicked down, thumb up), `thumb_back` (fist, thumb over the shoulder).
3. **Walk cycle.** 4 keys per step (contact → down → passing → up), body bob down on "down", arms swing opposite the legs, the back foot
   heel-up. Used backwards here (the imagined moonwalk = a smooth glide variant; the real one = a clumsy short-stride variant).
4. **Timing = anticipation → snap → overshoot → hold.** Every big move: ~0.10–0.15 s wind-up the opposite way, a 2–3 frame snap,
   ~8 % overshoot that settles in ~0.15 s, then a **hold of 0.3–0.5 s** with only breathing/blink. No even ease-in-out on character moves.
   Characters on twos (12 fps), camera on ones.
5. **A new face on every line** (6 faces below), each different in at least brows + lids + mouth. Face switches land on the snap frame, not mid-tween.
6. **Background with depth and a mood colour.** Three layers: far (back wall + night window with a few city lights), mid (counter,
   fridge), near (a dark out-of-focus foreground edge: counter corner / door frame). Light: a warm pendant pool + the fridge's cold cone.
   Each shot gets a grade (see table). Soft vignette.
7. **Clean frame.** No POV pill, no title. Captions 1–3 words, ~56 px Fredoka (old ≈ 80+), white with a thin dark stroke, y ≈ 1480,
   stressed word yellow. A tiny "◀◀ PLAY" tag (≤ 140 px wide) only on the imagined shot.

## 2. Key poses (the library this beat needs; name → description)
| Pose | Body | Arms / hands |
|---|---|---|
| `reach_antic` | leans back, weight on the back foot, knees soft | R hand `grip` on the fridge handle, L arm back for balance |
| `door_yank` | leans forward past centre (line of action a C-curve), chest out | R arm straight out with the door, `grip`; L hand `open` up at shoulder |
| `peer` | bent forward from the hips into the fridge, head pushed forward | L hand `relaxed` on the door top, R hand on the door edge |
| `straighten` | stands up, shoulders up, chin down | both hands `relaxed` at sides |
| `snap_ready` | turned 3/4 to camera, slight crouch, squint | R hand `snap_ready` raised beside the face, L on hip |
| `snap_hit` | pops up tall (stretch), chin up | R hand `snap` (follow-through down), L fist on hip |
| `thumb_back` | hip shifted, leaning back a touch, smug | R `thumb_back` over the shoulder, L hand in pocket (hidden) |
| `moonwalk_A/B` | the glide: upper body still, cool lean back | arms loose, one hand `point` up at the end; coat tails flap |
| `walk_back_real` | back-walk with short clumsy strides, looking down | arms out for balance, hands `open` |
| `bonk` | impact: head snaps forward, body squash 0.9, knees buckle | hands `open` fly up |
| `dazed` | swaying on the spot, head wobble | one hand `relaxed` rubbing the back of the head |

## 3. Faces (6, one per line or beat)
| Face | Brows | Lids / eyes | Mouth |
|---|---|---|---|
| `hopeful` | both up, arched | wide open, big catchlights | small open smile |
| `blank` | flat | half-lid, pupils centred, small | flat line |
| `confused` | one up, one down | one eye bigger | pursed, pushed to one side |
| `suspicious` | both down hard | narrowed, pupils darting | tight frown |
| `smug` | one raised | half-lid, side glance | one-sided grin |
| `dazed` | tilted | spiral or crossed pupils, uneven lids | open wobbly "o" |

## 4. Shot list (6.0 s, 1080×1920, 30 fps; voice = `voice/step0/5101_l*.wav`)
Voice placement (film time): **l1 "FRIDGE?" at 0.30**, **l2 "No?" at 1.45**, **l3 "Old trick, go BACK." at 2.80** (inside the clip:
"Old trick" 0.00–0.40, "go back" 0.78–1.28, so "go BACK" lands ≈ 3.58–4.08). Gains (F6): l1 0 dB, l2 −3 dB, l3 +1 dB; mix to −14 LUFS.

| Time | Shot (job) | Grade | Action (pose → pose) | Face | SFX |
|---|---|---|---|---|---|
| 0.00–1.10 | A. MEDIUM 3/4, Steve at the fridge (setup) | warm amber room + cold blue spill when the door opens | frame 0 already moving: `reach_antic` (0.00–0.14) → SNAP `door_yank` (0.14–0.22, door overshoots and bounces) → hold in the cold light | `hopeful` from the snap | clack + fridge hum from 0.18 |
| 1.10–2.45 | B. CLOSE-UP from inside the fridge (reaction + counterpoint) | cold blue, dark edges | **counterpoint:** foreground (near layer, soft and dark) = an almost empty shelf with ONE sad lemon and a light bulb; Steve `peer` behind it. 1.15 face → `blank`; "No?" → `confused`. 1.90 the door swings shut (dark wipe from the side) → 2.02 SNAP re-open (anticipation = he leans back 2 frames) → `suspicious`, eyes dart lemon → camera, hold 0.25 → 2.35 shuts again | blank → confused → suspicious | soft door thud 1.92, clack 2.02, thud 2.36 |
| 2.45–3.55 | C. MEDIUM-CLOSE, Steve turns to camera (the idea) | warm gold rim light, darker background | `straighten` → `snap_ready` (2.50–2.70 wind-up) → SNAP `snap_hit` at 2.74 (spark lines, stretch, overshoot) → `thumb_back` at 3.20, hold | `smug` from the snap | finger snap 2.74 |
| 3.55–5.15 | D. WIDE, IMAGINED (dream) | magenta/purple grade, soft VHS lines, small ◀◀ PLAY tag | `moonwalk_A/B` backwards across the kitchen, smooth glide walk cycle (2 full cycles), coat tails flap, finishes with a hand `point` up and a hold | `smug` with closed eyes (cool) | whoosh 3.6, music sting |
| 5.15–6.00 | E. WIDE, REAL (colour back, border drops) | neutral room; a 1-frame white flash on impact | `walk_back_real` (3 short clumsy steps) → **bonk** into the door frame at 5.45 (anticipation: none, it's a surprise; snap: head forward + squash; overshoot: head wobble; mug clinks) → `dazed` hold to 6.00 | `dazed` | thud + tink 5.45 |

Motion check: no character still > ~1 s (holds 0.3–0.5 s only); a new shot or camera move every ≤ 1.6 s (5 shots in 6 s plus a slow push-in in B and a small drift in D).
Camera: every shot has a slow move (push-in 2–4 %, or drift), and the bonk gets a 4-frame camera shake.

## 5. Out of scope here
The full pose/expression library for every character, Nana/Penny rigs, and folding the rig into `lib/` for all episodes:
only after the owner says this beat is clearly better.
