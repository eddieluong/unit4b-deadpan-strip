# Plan: Tập 25–27, a rebuilt Short to fix the swipe (Opus, 2026-12-08). STATUS: **approved by the owner 2026-12-08** (1 ok, 2 ok, 3 no human voice, 4 phone verification later)

**Owner (2026-12-08):** "Plan the next 3 videos and fix the parts so they're better, because the swipe rate is quite high."

This plan puts the three diagnoses into practice:
- `PLAN-retention-2026-12.md`: hook, 0:04–0:09, length, loop, engagement.
- `DIAGNOSIS-craft-2026-12.md`: animation and storytelling.
- `DIAGNOSIS-voice-2026-12.md`: voices.

Latest numbers: `data/analytics/studio-2026-12-08.md` (see §0).

## 0. Where we are
- **Stayed to watch, Tập 18–23:** 46 → 60 → 52 → 39 → 19 → 18 %. Every Short gets one test of ~1.1–1.5K views and then stops. Lifetime: 9 comments, 1 share. Source: `data/analytics/studio-2026-12-05.md`.
- **Tập 24 (6 Dec) not read yet.** On 8 Dec Chrome "sweet kurt" opened Studio on another channel, so the read got a 403. The owner needs to switch to the UNIT 4B account before the next read. Tập 24 is the baseline of the old shell; its number goes here.

**Decision in this plan:** stayed has fallen to ~18 %, so testing one variable at a time on the old shell is too slow. **Tập 25 ships every fix together as the new baseline.** Tập 26 and 27 then each test one variable on top of it.

## 1. What changes for all three (the new baseline)
| Part | Old | New | Source |
|---|---|---|---|
| Frame 0–1 s | POV pill + small character + caption; sometimes no conflict | **No POV pill.** A big face with a strong emotion + the problem in the same frame, moving at frame 0, first word by 0.3 s | retention A |
| 0:04–0:09 | Steve explains to camera, or the cat V.O. | **A new event on screen** (the problem gets worse). No talking head, no V.O. before 0:10 | retention B, voice F5 |
| Length / ending | 25–30 s; a 3 s button; the "loop" doesn't loop | **18–24 s.** The punch is the last image + ≤ 1.5 s. The last frame runs into frame 1 | retention C |
| Storytelling | the picture repeats the words; two narrators | **One voice (the lead, first person).** The picture does counterpoint: it shows what the words don't say. Each shot has a job (wide / reaction close-up / insert) | craft §2 |
| Animation | sliding puppet, even timing, one face | **Pose library** (15–20 key poses, one model, real hands) + **anticipation → snap → hold** + **a new face on every line** + a background with depth and a mood colour + smaller captions | craft §4 A |
| Voice | one quiet note, ~118 wpm, one call per line, "…" | **One take per character**, ~2.4 words/s (~145 wpm) from livelier delivery, **not** from speed/atempo (PREPRODUCTION #15: the owner found ×1.12 too fast), the emotion changes every line, only the punch is flat, no "…" | voice §2 |
| Engagement | nothing | The last line is a question people can answer; the same question in the pinned comment and in description line 1 (written fresh). Reply to comments within 24 h | retention D |

Rules this replaces (updated after the OK):
- PREPRODUCTION #15 / l.55: "≈ 2 words/s" becomes **≈ 2.4 words/s, by delivery, never by atempo; gaps 0.25–0.3 s stay** (one notch). Changed only after Step 0 passes.
- JOKES §1: "25–30 s base" becomes **18–24 s**.
- The POV-title rule in JOKES §1 becomes "no POV header box".

## 2. Step 0, before Tập 25: prove the new baseline on 6 s (one session)
Re-make Tập 23 at 0:09–0:15 with the pose library, timing and expressions, plus the re-voiced lines (one take, ~2.4 words/s). Put it side by side with the published version: one sheet + one mp4.
- **The owner judges only this.**
- If it is clearly better, the library goes into `lib/` and Tập 25 starts.
- If it isn't, we stop and choose craft option C (a different animation tool) before making more Shorts.
- **2026-12-08: rendered, waiting for the owner's verdict** (asked again in §6, 2026-12-10). Sheet + mp4: `channel/sheets/step0-tap23-old-vs-new.{png,mp4}`; spec `episodes/32-next/film/step0/SPEC.md`; rig `episodes/32-next/film/lib/rig_v3.js`; voice one take seed 5101, ~2.8 words/s by delivery (word time), no speed/atempo, -13.7 LUFS.

## 3. The three Shorts (December, all start from a real everyday problem)
Rotation per YPP-VARIETY §5 (lead / format / punch / title / place). Topics are new, with no repeats in BANK. They are seasonal, but still make sense after Christmas.

### Tập 25: "Nana saves the wrapping paper" (lead **Nana**)
- **Problem:** grandma won't let anyone rip the gift wrap. She keeps every bag, bow and sheet of paper.
- **Frame 1:** Steve's hands are about to rip a present. Nana's huge magnified eyes are **in the same frame**, staring. Caption: "Don't you DARE."
- **0:04–0:09 event:** she produces a drawer stuffed with 40 years of folded paper; the drawer won't close.
- **Turn:** Steve peels the tape slowly, sweating; it takes forever (hold → snap).
- **Punch (another character's line, per §5):** the label on the paper says "To Nana, 1979". Steve, flat: "…This is the same paper."
- **Ending:** Nana re-folds it, and that loops to frame 1.
- **Question:** "Who in your family saves the paper?" ← rewritten fresh; must not echo the banned "who in YOUR house" line.
- **Title shape:** statement + number, e.g. "47 years. Same wrapping paper."
- **Place:** Nana's flat. **Test variable:** none (this is the new baseline).

### Tập 26: "The last-minute gift" (lead Steve)
- **Format:** split screen, expectation vs reality.
- **Problem:** buying a gift on 23 Dec.
- **Frame 1:** split. Left: Steve calmly wrapping a thoughtful gift. Right: Steve sprinting into a petrol-station shop at 23:58.
- **0:04–0:09 event:** the right side gets worse every 2 s: empty shelves, one scented candle, the clerk switching off the lights.
- **Punch: silent visual.** Both halves end on the same candle.
- **Place:** a shop.
- **Title:** an "I/My …" shape.
- **Test variable:** **voice C (a human Steve via Speech-to-Speech)**, if the owner records it. → owner: no human voice. **Test variable: length 20 s vs Tập 25's length.**

### Tập 27: "Secret Santa rules" (lead **Penny**)
- **Format:** normalized absurdity, the rule list on the notice board.
- **Problem:** the office/building Secret Santa with a price limit.
- **Frame 1:** Penny (age 8) slaps the notice onto the lobby board: "LIMIT: $3".
- **0:04–0:09 event:** the rules multiply as tenants read them ("Receipts required", "Re-gifting is mandatory", "Penny keeps the change").
- **Punch: reveal.** Every name in the hat is "Penny".
- **Place:** the lobby.
- **Title:** quote shape.
- **Test variable:** **the engagement ending** (a choice question + a pinned comment), measured as comments per 1K views.

Publish slots (07:00–08:00 VN): around 13, 16 and 19 Dec, if Step 0 passes by 10 Dec. The topics are Christmas topics, so dates later than ~22 Dec lose their pull.

## 4. Each Short goes through the gates (PREPRODUCTION §5) with the new checks
| # | Step | Model | Gate / check |
|---|---|---|---|
| 1 | Joke lab: 3 premises + `repeat_check.py` PASS | Opus (Haiku reads BANK/PERFORMANCE) | PASS |
| 2 | Script table + emotion arc, with new columns: **"what changes on screen at 4–9 s"**, **"counterpoint (what the picture shows that the words don't)"**, **pose + face per line**. Skill pass: `/youtube hook`, `/youtube shorts` | **Opus** | **owner OK** |
| 3 | 3 key stills + a 0.0/0.5/1.0 s hook strip next to Tập 19 | Sonnet | **owner OK** |
| 4 | Voice: one take per character, 2 seeds, words/s printed (target 2.3–2.6, no atempo) | Sonnet | Opus picks |
| 5 | Render + QA (2 s sheet, hook, punch %, -14 LUFS, **last 1 s + first 1 s loop check**) | Sonnet | QA PASS, then Opus review |
| 6 | Title/thumbnail pair, description, pinned comment. Skills: `youtube-seo-thumbnail`, `youtube-titles-thumbnails`, `youtube-seo-optimize` | Sonnet drafts, Opus checks | `repeat_check` PASS |
| 7 | Owner picks (video, thumbnail, title) in one message; upload + schedule | Owner / Sonnet | owner OK |
| 8 | Stayed at **1 h and 24 h**, scorecard into PERFORMANCE | Sonnet (Chrome "sweet kurt") | — |

**Success:**
- stayed ≥ 50 % at 24 h on Tập 25 (it was 18 %);
- ≥ 65 % on at least one of 25–27;
- one Short past 3K views.

**If Tập 25 is still < 35 %:** stop, and do not make 26–27 on this baseline. Re-plan from the 1 h read.

## 5. Owner (one message)
1. OK on the new baseline (§1) and on shipping it all at once in Tập 25?
2. OK on the 3 topics (wrapping paper / last-minute gift / Secret Santa)? Swap any one.
Answered 2026-12-08: 1 ok, 2 ok, 3 no (TTS only; voice option C is dropped), 4 later. Until the phone is verified, the Tập 27 question goes in description line 1 + the last spoken line, with no pinned comment.

## 6. Addendum 2026-12-10: three Shorts on three days (11, 12, 13 Dec). STATUS: waiting for the owner's OK
**Owner (2026-12-10):** "Plan the next 3 videos, posted on the next 3 days."

### 6.1 What changes against §3 and why
- **Order.** Only Steve has the new rig (`episodes/32-next/film/lib/rig_v3.js`, Step 0). Nana and Penny need their own rigs (one day each).
  So the Steve-led Short goes first:

  | Day (07:00–08:00 VN) | Short | Lead | Rig needed | Test variable |
  |---|---|---|---|---|
  | **Fri 11 Dec** | "The last-minute gift" (was Tập 26) → **Tập 25** | Steve | ready | none: **the new baseline** (~22 s) |
  | **Sat 12 Dec** | "Nana saves the wrapping paper" (was Tập 25) → **Tập 26** | Nana | build on 10–11 Dec | **length 18–19 s** vs Tập 25's ~22 s |
  | **Sun 13 Dec** | "Secret Santa rules" → **Tập 27** | Penny | build on 11–12 Dec | **engagement ending** (question in description line 1 + last spoken line; no pinned comment until the phone is verified) |

- **Stop rule, moved earlier.** A day apart, Tập 25's 24 h read lands only as Tập 26 goes out. So we read **Tập 25 at 1 h and ~20 h** (Chrome, UNIT 4B account, not "sweet kurt"):
  if stayed is **< 35 % at ~20 h**, Tập 26 and 27 stay private and we re-plan. They are made in advance either way.
- **Topics, premises, frame 1, punch, loop, title shapes:** unchanged from §3 (approved 2026-12-08). The one exception is the episode numbers above.

### 6.2 Day by day
| When | Step | Model / session | Gate |
|---|---|---|---|
| **Thu 10 Dec, now** | Owner: Step 0 verdict + this order (one message) | owner | **gate 0** |
| 10 Dec | Joke lab pass + `repeat_check.py` PASS for all three. **Three script tables in ONE file** (`channel/scripts-Tap25-27.md`), with the new columns (4–9 s event, counterpoint, pose + face per line). Skill pass: `/youtube hook`, `/youtube shorts` | **Opus** (this kind of session) | **owner OK on all 3 at once** |
| 10 Dec | Steve pose library to ~18 poses + 12 faces (from rig_v3); Nana rig started | Sonnet agent | — |
| 10 Dec evening | Tập 25: 3 key stills + 0/0.5/1 s hook strip, one sheet | Sonnet | **owner OK** |
| 10 Dec night | Tập 25: voice (one take, 2 seeds, 2.3–2.6 w/s, no atempo), render, QA (2 s sheet, hook, punch 70–85 %, −14 LUFS, loop check); title/thumbnail/description (`youtube-seo-*` skills) | Sonnet; Opus review | QA PASS → owner picks video + thumbnail + title in one message, schedules 11 Dec 07:00 |
| Fri 11 Dec | Tập 26 (Nana): rig finished, stills → voice → render → metadata. Tập 25 1 h read (08:00) | Sonnet; Opus review | owner OK on stills; owner picks |
| Sat 12 Dec | Tập 25 ~20 h read → **stop rule**. Tập 27 (Penny): rig, stills → voice → render → metadata. Tập 26 1 h read | Sonnet; Opus review | stop rule; owner picks |
| Sun 13 Dec | Tập 27 goes out. 48 h post-mortem of 25 into PERFORMANCE.md | Sonnet reads, Opus writes | — |
| 14–20 Dec | 48 h / 7 d post-mortems; move the new rules into PREPRODUCTION #15 / JOKES §1 (the §1 table) | Opus | — |

### 6.3 Risks
- **Three days is tight for the gates.** If a gate slips, the Short moves to the next free morning. We don't skip QA.
  The topics are seasonal, so the latest date for all three is ~20 Dec.
- **New rigs (Nana, Penny) are new code.** If the Nana rig isn't ready by 11 Dec noon, swap 12 ↔ 13 only if Penny is ready; otherwise post Tập 26 on 13 Dec and Tập 27 on 14 Dec.
- **YPP variety:** three Christmas topics in a row are fine because lead, format, punch, title shape and place all rotate (§3). `repeat_check.py` must PASS on each.

### 6.4 Owner 2026-12-10: "tự review và làm đi" (review it yourself and go)
- **Step 0 verdict (Opus self-review): PASS.** New beat clearly better: a face per line, snap timing, one model, depth, clean frame. Weak spots carried into the library: hands in grips read like thumbs-up, dark grades. The PREPRODUCTION #15 / JOKES §1 changes in §1 now apply.
- **Order changed again:** `repeat_check.py` fails any Steve lead (5 of the last 5). Final: **Tập 25 Nana (11 Dec) → Tập 26 Penny (12 Dec) → Tập 27 Steve (13 Dec)**, the YPP §5 order. Length is not tested separately (18.5 / 21 / 22 s); Tập 26 tests the engagement ending.
- Scripts: `episodes/SCRIPTS-Tap25-27.md` (self-reviewed). Production brief for the agents: `episodes/PRODUCTION-BRIEF-Tap25-27.md`. The stop rule (Tập 25 < 35 % at ~20 h → hold 26–27) stays.

### 6.5 2026-12-11: all three rendered, QA PASS after one Opus-review fix round each
- The agents hit a rate limit on 10 Dec evening, so the 11 Dec slot was missed. **New dates: Tập 25 Sat 12 Dec, Tập 26 Sun 13 Dec, Tập 27 Mon 14 Dec, all 07:00 VN.**
- Stop rule: read Tập 25 on 13 Dec ~06:30 (~23 h). If stayed < 35 %, keep Tập 26 private (unschedule) and re-plan.
- Known weak spots: Nana's pace is 2.0 w/s (4 seeds, livelier tags didn't help: v3 slows down on her voice); the peel arms are stylised; Plan-Steve still moves less than Real-Steve; Penny's hand still near her face at ~4 s and ~12 s.
- Files: `episodes/34-wrapping-paper`, `35-secret-santa`, `36-last-minute-gift` → `release/` (mp4, crf27, sheet-0.5s, stills, thumbsheet, metadata.md).

### 6.6 2026-12-11: character look restored (owner)
- Owner: "why change the channel's iconic characters?" → option A: keep the new motion system, restore the look; then "match the characters in the channel's current videos".
- Shared skin `styles/deadpan-strip/rig/chibi_skin.js` draws Steve/Nana/Penny/Ted as on the published videos (Steve hair = cast_stick hairdo stage 0; Nana/Penny white faces as on Tập 11/14/06). Check sheet: `channel/sheets/cast-restore-check.png`.
- Tập 25–27 re-rendered, QA PASS. **New dates: 13 / 14 / 15 Dec, 07:00 VN** (waiting for the owner's look OK).
