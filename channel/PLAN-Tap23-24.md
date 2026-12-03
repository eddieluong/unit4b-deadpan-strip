# Plan: Tập 23–24, the next 2 Shorts (Opus, 2026-12-03; waiting for owner OK)

**Folders:** `episodes/32-next`, `33-next` (copied from `31-next/film`). **BANK rows:** 32–33.
**Slots:** Tập 22 goes public 04/12 08:00 VN, so **Tập 23 on 05/12 08:00 VN, Tập 24 on 06/12 08:00 VN** (scheduled in Studio, same as 21/22).
**Goal today (03/12):** gates 1–3 done and both Shorts uploaded and scheduled.

## What the data says (stats read 03/12 ~08:20 VN, `channel/tmp/stats-Tap19-20.md`)
| | Tập 19 password (~3 d) | Tập 20 wrong wave (~24 h) | Tập 13–18 range |
|---|---|---|---|
| Stayed | **58.7 %** | **51.8 %** | 20.9–46.4 % |
| % viewed | 79 % | 64 % | 43–97 % |
| Views | 1.6K | 1.2K | 0.4–3.0K |
| Top geo | US 40 % | PH 45 %, US 14 % | mostly VN |

- **Keep:** frame 1 = a conflict plus a self-own caption. Both Shorts that used it are the two best "stayed" numbers on the channel.
  The 07:00–08:00 VN slot also seems to work, since the audience is global (PH/US) rather than VN.
- **Fix:** Tập 20 lost viewers mid-video (64 % viewed vs 79 % for Tập 19).
  Every cover-up beat must add something new, and the middle must not repeat the same stretch gag.
- **Not yet known:** whether chain A or D works as well as chain B (19) and chain C (20). These 2 Shorts test that.

## Topic slate (SYNTHESIS reserves, checked against BANK 01–31: no repeats)
| Tập | Idea (score /40) | Chain | Frame 1 (conflict + self-own caption) | Flat punch |
|---|---|---|---|---|
| 23 | **I walked into the room and forgot why** (33) | D: imagined vs real, ending loops to the start | Steve in a doorway, big empty thought bubble vs his blank face; caption "Third time today." | He goes back to the sofa, remembers, stands up: loop to frame 1 |
| 24 | **Who put the empty ice tray back?** (32) | A: plan → small win → self-inflicted reversal | Steve holding an empty ice tray toward the camera, furious; caption "Someone did this." | Reveal: it was him, last night, half asleep. "…Someone." |

**Seasonal swap option:** replace Tập 24 with **gift wrap: you can't find the end of the tape** (December, new to BANK, no score yet). If chosen, joke-lab scores it first (+~15 min).

## Fixed (both)
- **Format:** 25–30 s; punch at 70–85 %; captions on.
- **Framing:** face ≥ 25 % of the frame; title clears y ≈ 170.
- **Content:** zero lore; house room; Steve keeps the tie.
- **JOKES rules from 30/11:**
  - a self-own in the first half;
  - the same gag escalates ×2, each time with a new element;
  - a laugh at least every 8 s;
  - a literal, flat punch;
  - title ≤ 50 characters, starting "I …" or "POV: …".
- **Shot pace:** each shot ≥ 1.2 s, text shots ≥ 1.5 s.
- **Voice:** one short peak at most.

## Steps and models
| # | Step | Who / model | Output |
|---|---|---|---|
| 1 | Script tables + emotion arcs + retention maps for both, then the `/youtube script` + `/youtube hook` checklist pass | **Opus** → **gate 1: owner** | `episodes/SCRIPTS-Tap23-24.md` |
| 2 | 3 key stills per Short, all 6 on ONE sheet, Opus review | Sonnet; Opus → **gate 2: owner** | `channel/sheets/stills_Tap23-24.png` |
| 3 | Voices (eleven_v3, per-line speed, one CAPS word, 2 seeds) + ASR check | Sonnet ×2 (parallel) | `film/voice/` |
| 4 | Render + QA.md (2 s sheet, -14 LUFS, punch 70–85 %) | Sonnet ×2 (parallel); Opus review on 0.5 s sheets | release mp4s + sheets |
| 5 | Thumbnails A/B/C + metadata (`youtube-seo-thumbnail`, `youtube-titles-thumbnails`, `youtube-seo-optimize`; house rules win) | Sonnet | `release/metadata.md` ×2 |
| 6 | **Gate 3:** both videos + thumbnails + titles on one sheet | **owner** | picks |
| 7 | Upload, declarations (not for kids / no paid promo / AI No), schedule 05/12 and 06/12 08:00 VN | Opus (Chrome) | video IDs |
| 8 | Commit/push/fsck + Notion after each step; BANK rows 32–33 | Opus | — |

**Owner time:** 3 messages (scripts, stills, final picks).
**Blocked until the channel phone number is verified (owner step):** custom thumbnails and pinned comments. Until then, the thumbnail goes on the IG cover only.

**Also today, separate from this plan:** the Tập 21 IG Reel. Tập 21 went public at 08:00 as scheduled.
