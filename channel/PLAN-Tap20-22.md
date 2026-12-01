# Plan: Tập 20–22, the next 3 Shorts (Opus, 2026-12-01; owner OK)

**Owner OK (2026-12-01):** "OK duyệt cả 4, mở phiên mới làm bước 1": slate as is (wave / sneeze / forgot why), batched gates, voice folded into gate 3, start step 0–1 in a new Opus session.

**Folders:** `episodes/29-next`, `30-next`, `31-next`. **BANK rows:** 29–31.
**Cadence:** one Short per day, as now. Tập 19 went public on 30/11, so the earliest dates are 02/12, 03/12 and 04/12.
Realistic: **Tập 20 on 03/12, Tập 21 on 04/12, Tập 22 on 05/12**, because each Short needs 3 owner gates.

## Why we read the data first
The last post-mortem is from 20/11 (Tập 11–12). Since then 7 Shorts went out (Tập 13–19) with no read.
- The glance-hook test (Tập 13–18) has no verdict yet.
- Tập 19 changed two things at once: research rule chain B and a self-own in the first half.
Without numbers, the 3 new Shorts would repeat or change things blindly. So step 0–1 comes before the scripts.
It costs about 1 session; it does not delay the 03/12 slot.

## Topic slate (from `research/viral/2026-11-27-top-channels/SYNTHESIS.md`; checked against BANK 01–28: no repeats)
Each one tests a **different chain**, so the 3 results also tell us which structure works best (Tập 19 = chain B).

| Tập | Idea (score /40) | Chain | Everyday problem | Frame 1 (glance hook) | Flat punch | Why this slot |
|---|---|---|---|---|---|---|
| 20 | **POV: you waved back at someone who wasn't waving at you** (35) | C: slip → cover-up ×2 → literal consequence | the wrong wave | Steve mid-wave, giant hand + face, a stranger behind him | "…Airport, I guess." (he gets in the taxi) | strongest "that's me"; new punch shape (literal consequence) |
| 21 | **POV: the sneeze that won't come out** (34) | A: plan → small win → self-inflicted reversal | the stuck sneeze | Steve's face, eyes half shut, nose huge, "AH—" | "…Bless me." (lands on the laptop, off screen) | most universal; body gag, no props to explain |
| 22 | **I walked into the room and forgot why** (33) | D: imagined vs real (cutaway, test once) | forgetting why you came in | Steve in a doorway, an empty speech bubble | (silence, shrug, back to frame 1) | tests the cutaway the data liked best (29.5 M median, weak sample) |

**Reserve:** #6 phone falls on your face (33), #5 empty ice tray (32).
**December seasonal option:** swap Tập 21 for a gift-wrap problem (can't find the end of the tape). It's new to BANK, but has no research score yet; joke-lab would score it first.

## Fixed (all 3)
- 25–30 s, punch 70–85 %, captions on, face ≥ 25 %, auto-dub OFF, zero lore, house room, Steve keeps the tie.
- Glance hook: one big non-phone symbol + Steve's face, readable in 0.2 s.
- The 5 rules from 30/11 (JOKES.md §1 + QA.md):
  - a self-own in the first half;
  - escalate the same gag ×2;
  - title ≤ 50 chars, "I …"/"POV: …";
  - no stretch > 8 s without a laugh;
  - a literal/flat punch.
- Shot pace from Tập 19 (owner note): shots ≥ 1.2 s, text shots ≥ 1.5 s.
- Posting: YT + IG Reel the same day, note the exact publish time. The owner clicks publish and does the declarations and the cover.

## Steps and models
| # | Step | Who / model | Output |
|---|---|---|---|
| 0 | Studio + IG stats for Tập 13–19 (views, stayed/swiped, % viewed, subs, geo, publish time, IG views; IG reel URLs 16–17) | Sonnet agent (browser, sweetkurt, get_page_text) | facts table |
| 1 | Post-mortem: glance-hook verdict (13–18), first read of Tập 19 (chain B), keep/drop rules | **Opus** | `channel/PERFORMANCE.md` + rule updates in QA/JOKES |
| 2 | Re-rank the slate with step 1 (swap in a reserve if a chain clearly lost) | Opus | final 3 |
| 3 | **Gate 1 for all 3 at once:** script tables + emotion arcs in one file, `/youtube script` + `/youtube hook` checklist pass | Opus → **owner** | `episodes/SCRIPTS-Tap20-22.md` |
| 4 | 3 key stills per Short, all 9 on ONE sheet, Opus review | Sonnet; Opus → **gate 2: owner** | `channel/sheets/stills_Tap20-22.png` |
| 5 | Voices (ElevenLabs eleven_v3, per-line speed, one CAPS word), ASR check | Sonnet | `film/voice/` ×3 |
| 6 | Render + QA.md (2 s sheet, -14 LUFS, punch 70–85 %) + Opus review on 0.5 s sheets | Sonnet ×3 (parallel); Opus | release mp4s + sheets |
| 7 | Thumbnails A/B/C + metadata (`youtube-seo-thumbnail`, `youtube-titles-thumbnails`, `youtube-seo-optimize`); house rules win | Sonnet | `release/metadata.md` ×3 |
| 8 | **Gate 3 for all 3:** videos + thumbnails + titles on one sheet | **owner** | picks |
| 9 | YT private drafts + IG Reels scheduled 03, 04, 05/12. The owner picks files in the dialog | Sonnet (browser) | URLs |
| 10 | Publish, declarations, cover | **owner** | — |
| 11 | Commit/push/fsck + Notion after each step; BANK rows 29–31; 48 h reads | Opus | — |

**Owner time:** 3 gate messages in total (scripts, stills, final picks) + file picks in the dialog + publish clicks.
Voice and render are no longer separate gates (a change from Tập 19). This only holds if gate 1 and gate 2 are clean; say if you want the voice gate kept.

## Questions for the owner (one message)
1. Topic slate OK as is (wave / sneeze / forgot why), or swap one (reserve or the gift-wrap seasonal)?
2. Batch the 3 Shorts through the gates together (above), or one Short at a time like Tập 19?
3. Keep a separate voice gate, or fold it into the final gate 3?
4. Start in a NEW Opus session from step 0 (recommended: this session's context is full)?

## Step 1–2 result (Opus, 2026-12-01) — waiting for owner OK
Post-mortem in `channel/PERFORMANCE.md` (Tập 13–19). New QA rule: frame 1 shows the problem as a **conflict** (thing vs Steve, or two extremes), not the object alone. Slate checked against it:
| Tập | Idea | Frame 1 now | Conflict? | Proposal |
|---|---|---|---|---|
| 20 | wrong wave (C) | Steve mid-wave, stranger behind | yes (Steve vs stranger) | **keep** |
| 21 | stuck sneeze (A) | Steve's face, "AH—" | no (face alone, like the jar 34 %) | **keep the idea, change frame 1:** the sneeze aimed at a stake (open laptop on a video call / a birthday cake) |
| 22 | forgot why (D) | doorway + empty bubble | no (like the lone screw 21 %) | **swap for reserve #6 "phone falls on your face" (33)**: phone over Steve's face in bed = conflict in 0.2 s; chain A. "Forgot why" goes back to reserve |
Frame-1 captions: try a self-own line on all 3 (Tập 19 pattern).

## Gate 3 (owner OK 2026-12-01): "OK cả 3, dùng thumbnail như đề xuất"
- Final videos: episodes/29-next/release/Tap20-wrong-wave.mp4, 30-next/release/Tap21-sneeze-call.mp4, 31-next/release/Tap22-phone-face.mp4 (crf27 copies for IG).
- Thumbnails: Tập 20 A "WRONG WAVE", Tập 21 A "AH… AH—", Tập 22 B "GRAVITY WINS".
- Titles and descriptions: each release/metadata.md (recommended title).
- Next (step 9, new Sonnet session): YT drafts + IG scheduled; Tập 20 03/12, Tập 21 04/12, Tập 22 05/12; public before 22:00 VN; auto-dub OFF; pin the comment from metadata.md. Then 48 h / 7 d post-mortem.
