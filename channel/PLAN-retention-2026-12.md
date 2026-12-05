# Why every Short stops at ~1K and what we change (Opus, 2026-12-05). STATUS: waiting for the owner's OK

> **2026-12-05, owner:** too crude. The cause is craft (storytelling + animation): see `channel/DIAGNOSIS-craft-2026-12.md`. The numbers below stand.

Owner (2026-12-05): "the swipe rate is very high; YouTube only tests the videos and doesn't recommend them".
Data: `data/analytics/studio-2026-12-05.md` (all 23 public Shorts, read 5 Dec). Hook sheet: `channel/sheets/hook_Tap19-23.png` (0.1 / 1.5 / 4 / 7 s of Tập 19–23).

## 1. What the numbers say
| # | Finding | Evidence |
|---|---|---|
| 1 | **Every Short gets one test batch of ~1.1–1.5K feed views, then stops.** Only 3 of 23 passed 2K (Tập 11 3.2K, 13 3.0K, 14 2.4K). | views column; 99.8 % new viewers, 0 % returning |
| 2 | **The swipe is the gate, and we never pass it.** Stayed to watch ranges 17–60 %. Shorts that get pushed usually keep **≥ 70 %**. Our best (Tập 19, 59.6 %) still stopped at 1.7K. | stayed column |
| 3 | **The last two collapsed:** Tập 22 18.9 %, Tập 23 18.2 %, after 46 → 60 → 52 → 39. | stayed 18–23 |
| 4 | **Why 22 and 23 collapsed is visible in frame 1.** 22: the phone **covers Steve's face** on a dark navy frame. 23: a big white thought bubble fills the top half, Steve is small and calm, and there is **no conflict**. 19 and 20 (the best two): a big face with a clear emotion + the problem in the same frame (padlock / waving at a stranger). | hook sheet |
| 5 | **Second leak at 0:04–0:09.** Tập 20, 21 and 22 hold ~115–120 % to 0:04, then lose 30–50 points by 0:09–0:10. At that moment the picture turns into Steve explaining to camera ("I do this EVERY week", "…It's GONE.", "Steve,") or the cat's V.O. No new event. Tập 19 has no such step and is the only one with a smooth curve. | retention notes |
| 6 | **The end leaks, and loops don't loop.** Tập 22 falls from ~45 % to ~15 % in the last 2 s. % viewed never passes 100 % (best 97 %), so no Short is being rewatched. Loop endings don't work as built. | APV column, Tập 22 curve |
| 7 | **Zero engagement signal.** Lifetime: 227 likes (~0.8 % of views), **9 comments, 1 share**. YouTube reads likes, shares and comments as "people want more". We give it nothing. | channel block |
| 8 | **Audience still partly mismatched:** Vietnam 36 %, US 17 %, Philippines 11 %. Better than November (VN 43 %, US 3 %), so no new action; keep the 07–08 VN slot. | 28-day geo |

**Conclusion:** the story and the art are not the problem. People who stay watch 65–97 %. The problem is three short moments: **the first second, second 4–9 and the last 2 s**, plus no engagement. Fix those, one notch each, without touching the art, the cast or the tone.

## 2. The changes (one notch each)
### A. First second (biggest lever). Target: stayed ≥ 65 %, then 70 %
Add to the QA glance test (QA.md), checked on a 0.0 / 0.5 / 1.0 s strip next to Tập 19 before rendering:
1. **Steve's face (or the lead's face) is big, never covered, and shows a strong emotion at 0.0 s.** Tập 22 broke this.
2. **The problem is in the same frame as the face, as a conflict:** the thing vs the person. Tập 23 broke this.
3. **Something moves at frame 0** (a hand, the object, a camera push). No still opening.
4. **First spoken word by 0.3 s** and the caption under 4 words.
5. **Test the grey "POV:" header box.** It is text the viewer has to read in the first second, and it is the same on every Short (also the YPP template risk). Tập 25: drop it, and say the situation in the first line + the burned-in caption. This is the one A/B variable for Tập 25–26 (see §3).

### B. Second 4–9: an event, not an explanation
- The second beat must be a **new thing happening on screen**: the problem gets worse, a new obstacle, a cutaway gag. It is not Steve telling the camera how he feels.
- Lines like "I do this EVERY week" stay only as V.O. over an event, never as a talking head.
- The cat's V.O. aside is not used before 0:10.
- Script table gets one column: "what changes on screen at 4–9 s".

### C. Shorter, and an ending that actually loops
- **Default length 18–24 s** (was 25–30). Go up to 30 s only if the joke needs it. Goal: % viewed ≥ 90 %, then > 100 %.
- **The punch is the last image.** After the punch, at most 1.5 s, cut on motion. No 3 s button.
- **A real loop:** the last frame flows straight into frame 1 (same framing, the sentence continues). Check it by playing the last 1 s + first 1 s back to back.

### D. Give YouTube an engagement signal
- **Owner step, now:** verify the channel phone, so we can pin comments. It has been open since Tập 8.
- Every Short ends on a beat people can answer: a "which one are you?" choice, a number to beat, or "send this to the one who…". It goes in the pinned comment and in the first line of the description, written fresh each time (the YPP rule stands).
- Reply to every comment within 24 h, in a character's voice, under 30 words.

### E. What we don't do
- No re-uploads of old Shorts (YPP repeated-content risk, and the test batch doesn't come back).
- No second Short on the same day (Tập 8 got 167 views that way).
- No change to the art, the voices or the cast. The rotation in YPP-VARIETY §5 stays.

## 3. How we test (fast, one variable per Short)
- **Read stayed % at 1 h and at 24 h** in Studio ("How viewers engaged"). At 1 h, Tập 23 already showed 18.2 %, the same as its final value. So the 1 h read is a valid early signal, and we can learn from each Short the same day.
- Scorecard for every Short (added to the PERFORMANCE entry): stayed at 1 h / 24 h, % viewed, the drop at 4–9 s (yes/no), the end cliff (yes/no), likes per 100 views, comments, shares.
- **Tập 24 (6 Dec):** already scheduled. Its frame 1 passes rules A1–A2 (an angry face + the empty tray), so we leave it. It serves as the baseline under the old shell.

| Short | Variable tested | Everything else |
|---|---|---|
| Tập 25 (Nana leads, per YPP §5) | **No POV header box** + rules A1–A4 + B + C | as Tập 24 |
| Tập 26 | Keep whichever box choice won; test **length 18–20 s with a real loop** | as Tập 25 |
| Tập 27 | Test **the engagement ending** (a choice question in the last line + pinned) | as Tập 26 |

**Success:** stayed ≥ 65 % at 24 h on at least 2 of the 3, and one Short past 3K views. If stayed is still < 50 % after all three, the next step is a bigger notch: test a different opening type (a cold open mid-action, with no setup line).

## 4. Who does what
| Step | Model / who |
|---|---|
| Owner OK on this plan, then add rules A–D to QA.md, JOKES.md, NEXT-VIDEOS.md and the script-table template | Opus (the rules), Haiku (the file edits) |
| Phone verification of the channel | **Owner** |
| Tập 25 script with the new columns, then the gate | Opus, new session |
| 0.0 / 0.5 / 1.0 s hook strip vs Tập 19, before the render | Sonnet (render), Opus (judge) |
| Stayed reads at 1 h / 24 h, scorecard into PERFORMANCE | Sonnet agent (Chrome profile "sweet kurt") |
