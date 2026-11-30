# Plan: Tập 19, the next Short (Opus, 2026-11-25; owner OK)

**Folder:** `episodes/28-next`. **BANK row:** 28 (rows 24–27 for Tập 15–18 still need adding).

**Owner OK (2026-11-25):** "1 đăng 15–18 trước, 2 mỗi ngày, 3 OK phiên mới".
- **Order:** post Tập 15–18 first, one per day: 15 on 26/11, 16 on 27/11, 17 on 28/11, 18 on 29/11. Tập 19 follows on ~30/11.
- **Cadence:** one Short per day continues.
- **Where:** run this plan in a NEW Opus session.

## First steps in the new session (before step 0)
1. **Gate 3 for Tập 15–18** (sheet `channel/sheets/thumbs_Tap15-18.png`): DONE. **Owner (2026-11-25):** "OK, lấy mặc định A + tiêu đề đề xuất" (thumbnail A + the recommended title in each `release/metadata.md`).
2. **Uploads:** DONE 25/11 (YT drafts 15 L3TQvlXZ6i4, 16 bQW9hGL-Rr4, 17 LeHZC-TlUFE, 18 0_26ejDitfQ; IG 15 shared, 16–18 scheduled 27–29/11 19:00; BANK rows 24–27). Tập 15 YT published early, 25/11 ~15:20 (owner). Owner publishes 16–18 on 27–29/11, one per day. Was: a YT private draft + IG Reel for each, with the full-quality file. Copy it to `~/Videos/UNIT4B/` and have the owner pick it in the dialog. Fix the posting slot in each metadata.md, and add BANK rows 24–27.
3. **Tập 14 YT draft:** ask whether to swap in the full file.

## Where things stand (from git, 25/11)
- **Studio check (25/11, Opus, Shorts tab):** Tập 13 "shower" **Public 19/11**, 3,010 views; Tập 14 "elevator" **Public 20/11**, 2,332 views (published from the crf27 file, so swapping the file is no longer possible; first step 3 is dropped). Tập 15–18 not on Studio (not uploaded). Channel UCfFgYzIDT28afga2jynBbKQ; Studio needs Chrome profile sweetkurt.
- **Tập 15–18:** rendered, QA passed and committed (04ec865), gate 3 OK (thumbnail A + recommended title). Not uploaded. Their slots (21–24/11) have passed.
- **Overdue reads:** Tập 13 (7 d), Tập 14 (48 h) and the glance-hook test for Tập 13–16. Its result decides what Tập 19 tests.

**Status 30/11:** Tập 15–18 all public on YouTube (Shorts tab check). Tập 19 script at `episodes/28-next/script.md`, waiting for gate 1.

## Research input (2026-11-30)
**Owner pick:** "1 mật khẩu, 2 duyệt cả 5 luật". Tập 19 = idea #2 **"Your new password can't be your old password"** (chain B: rule → rule escalates → ACCEPTED peak → "Confirm password." → flat "…What did I type.") from `research/viral/2026-11-27-top-channels/SYNTHESIS.md`. Steps 3–4 (demand research, joke-lab ideas) are covered by that research; start at step 1–2, then step 5 (gate 1 script). The 5 new rules are in JOKES.md §1 + titles and QA.md Script.

## Steps and models
| # | Step | Who / model | Output |
|---|---|---|---|
| 0 | Studio status of Tập 13–18 (public? date, views, APV, swipe-away) | Sonnet agent (browser, get_page_text) | facts list |
| 1 | Post-mortems: Tập 13 at 7 d, Tập 14 at 48 h+, plus the glance-hook verdict | Haiku reads PERFORMANCE/DIAGNOSIS; Opus writes conclusions | `channel/PERFORMANCE.md` + new rules → QA/JOKES |
| 2 | Pre-read: PREPRODUCTION, QA, JOKES, BANK, last 3 PERFORMANCE entries | Haiku/Explore | 1-page summary |
| 3 | Demand research for early December (global English; seasonal vs evergreen) | Sonnet agent (web) | top 5 everyday problems with evidence |
| 4 | Joke-lab round (`unit4b-joke-lab`): 3 ideas, scored | Opus | idea shortlist |
| 5 | **Gate 1:** script table + emotion arc, checked with `/youtube script` and `/youtube hook` (checklist pass) | Opus → **owner** | `episodes/28-next/script.md` |
| 6 | 3 key stills on ONE sheet, Opus review | Sonnet; Opus | **Gate 2: owner** |
| 7 | Voice (ElevenLabs eleven_v3, per-line speed, one CAPS word) | Sonnet | `film/voice/` |
| 8 | Render + QA.md (2 s sheet, -14 LUFS, punch 70–85 %) + Opus self-review on the 0.5 s sheet | Sonnet; Opus | release mp4 + sheets |
| 9 | Thumbnails A/B/C (`youtube-seo-thumbnail` + `youtube-titles-thumbnails`) and metadata (`youtube-seo-optimize`); house rules win | Sonnet | `release/metadata.md` |
| 10 | **Gate 3:** video + thumbnails + titles on one sheet | **owner** | picks |
| 11 | YT private draft + IG Reel. The owner picks the full-quality file in the dialog (`~/Videos/UNIT4B/`) | Sonnet | URLs |
| 12 | Publish, declarations, cover | **owner** | — |
| 13 | Commit/push/fsck + Notion after each step; BANK row | Opus | — |

## Open for the owner
All answered on 2026-11-25 (see the owner OK at the top and first step 1). Next: first step 2 (uploads) in the new session.
