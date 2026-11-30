# Step 3: from 36 channels and 499 peaks to UNIT 4B structures (Opus, 2026-11-30)

Inputs: `CHANNELS.md` + `TITLES-HOOKS.md` (36 channels, 283 top Shorts; hooks inferred, subtitles blocked by 429)
and `PEAKS.md` + `peaks.csv` (499 peaks in 249 videos; heatmap 220, comment timestamps 273).
Rule: we reuse **structures** (mechanism, order, timing), never premises, lines or pictures. Repo rules win.

## 1. What the data says, in one page
| Finding | Evidence | What it means for us |
|---|---|---|
| "That's me" admissions are the #1 peak in everyday videos | relatable-admission 46/217 everyday peaks, median 46 % | put one honest self-own in the first half, not only at the end |
| Gags peak early, twists peak late | physical/visual median 37–48 %; wrong-scale, reveal, anticlimax, status-flip 67–75 % | hook = a gag (camera/cut, not acting); punch = a late mechanism. Confirms punch 70–85 % |
| Quiet lines get loved, loud ones only noticed | median likes: aside 1227, literal-take 871, deadpan 587 vs shock 173 | keep the flat punch; a literal-take or a line to camera is the most quoted |
| A peak every ~5 s | setup before a peak: median 5 s in ≤ 3 min videos | never > ~8 s without a laugh (matches "one micro-gag per beat") |
| Peaks come in pairs of the same kind | 169/249 videos have 2+ peaks, mostly repeats of one mechanism | a gag, then the same gag bigger (escalate the same joke, don't switch) |
| Imagined-vs-real cutaways have the best views | 6 rows, 29.5 M median (weak) | test one cutaway ("what I pictured / what happened") |
| Titles: short, first person or POV | 35 of top 40 titles ≤ 50 chars; first person median 4.8 M; emoji/"…"/3+ hashtags lower | ≤ 50 chars, "I …" / "POV: …", no emoji; `#shorts` alone is fine |

## 2. Four chains (the reusable skeletons)
Each chain is an order of mechanisms seen inside top videos (PEAKS.md "Chains"), timed for our 25–30 s Shorts.

**A. Plan → small win → self-inflicted reversal → flat line** (our proven shape: Tập 15 Lid, 17 Mosquito, 18 Screw)
0–2 s problem gag · 2–8 s admission ("I've done this before") · 8–18 s plan, same gag ×2 bigger · 18–21 s small win (the one peak) · 21–24 s reversal caused by the plan · 24–26 s flat line · loop.

**B. Rule → rule escalates until absurd → silent reaction** (wrong-scale-reaction at 65–75 %)
0–2 s the rule on screen · each new rule stricter (3 steps, ~4 s each) · last rule absurd but logical · 1 s silence · flat literal line.

**C. Social slip → cover-up → cover-up escalates → literal consequence** (relatable-admission + literal-take)
0–2 s the slip (early peak) · cover-up #1 · cover-up #2 bigger · the world takes the cover-up literally · flat line to camera.

**D. Imagined vs real** (cutaway; test once)
0–2 s problem · "what I pictured" cutaway (big, dramatic, Snuggles-noir VO) · hard cut to the small real result · repeat once bigger · last real result undercuts it all · flat line.

## 3. Six new ideas in UNIT 4B voice (checked against BANK 01–27: no repeats)
Score = quick joke-lab scorecard read (universal / visual / zero lore / punch surprise), /40. Titles follow §1.

| # | Working title | Everyday problem | Chain | Beats (short) | Punch (flat) | Score |
|---|---|---|---|---|---|---|
| 1 | **POV: you waved back at someone who wasn't waving at you** | the wrong wave | C | Steve waves back; the stranger hugs the person behind him (early peak). Cover-up 1: the wave becomes a hair fix. Cover-up 2: a big stretch, arm high. A taxi pulls over. He gets in rather than admit it. | "…Airport, I guess." | 35 |
| 2 | **Your new password can't be your old password** | password rules (Steve vs. Everyday Machines) | B | Each rule pops up: 8 chars → a number → a symbol → "not one of your last 12" → "no words a human would remember". He types a furious one; ACCEPTED (peak). Then: "Confirm password." | "…What did I type." | 36 |
| 3 | **I walked into the room and forgot why** | forgetting why you came in | D + loop | Cutaway: his brain is an empty office, one clerk shrugging. Back to the first room: he remembers (peak, "THE CHARGER!"). He walks back into room 2 to get it. Same clerk shrugs. | (silence, shrug, back to frame 1) | 33 |
| 4 | **POV: the sneeze that won't come out** | the stuck sneeze | A | Almost, almost, gone (×2 bigger each time). The trick: he stares at the lamp. Nothing. He gives up and finally lifts the full coffee mug over the laptop. | "…Bless me." (the sneeze lands on the laptop, off screen splash) | 34 |
| 5 | **Who put the empty ice tray back?** | the near-empty ice tray | A (self-own) | He finds a tray with one cube; he narrates like a detective. Cutaway imagined: a villain. Then the freezer: 9 trays, each with one cube. Only he lives here. | "…Past me is a MONSTER." | 32 |
| 6 | **POV: your phone falls on your face in bed** | phone on the face at 1 AM | A | "One more video" (admission). Drop 1: phone on nose (early peak). Fix: arms higher. Fix 2: he tapes it to a lamp arm over the bed, proud (peak). The lamp arm swings down slowly. | "…Worth it." | 33 |

Pick for the next gate: **#2 password** (rule chain B, the Machines series, global, not tried yet on the channel) or
**#1 wrong wave** (chain C, new punch shape, strongest "that's me").

## 4. Rules proposed for the repo (NOT applied; owner OK first)
1. JOKES.md: "One honest self-own ('I always do this') in the first half; it is a peak on its own" (46 rows).
2. JOKES.md: "Escalate the same gag twice before switching; repeats beat variety" (169/249 videos).
3. JOKES.md titles: "≤ 50 chars, first person or POV, no emoji, no '…', only #shorts in the title" (TITLES-HOOKS §4).
4. QA.md: "No stretch > 8 s without a laugh beat" (setup median 5 s).
5. JOKES.md: "Prefer a literal-take or a line to camera as the punch; screams get noticed, not liked" (likes table).

## 5. Gaps
- No real subtitles this round (429): hook rules rest on titles + 10 openings measured on 2026-10-26.
- Peak data leans on long, often wordless videos; narrated English Shorts (our model) are thin.
- Rewatch peaks ≠ punchlines; mechanism labels are judgement calls from comments.
