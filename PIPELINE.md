# UNIT 4B pipeline v2: proposal (Opus, 2026-12-04). STATUS: waiting for the owner's OK

Owner: "xây dựng lại pineline quy trình làm video cho chuẩn" (rebuild the video pipeline properly).

## 1. What is wrong today
| # | Problem | Effect |
|---|---|---|
| 1 | Each `episodes/NN/film/` is a copy of the last one: lib/ (92 KB), fonts, run.sh, snap.mjs, thumb.html, flat.js, props.js… copied 25 times | A fix in one episode never reaches the next one, and old bugs come back |
| 2 | Per-episode scripts have hard-coded names: mksheet.py defaults to `Tap19-new-password.mp4`; the voice_gen.py docstring says Tap 19; mksheet.sh expects `still_2_climax`, but shoot.mjs writes `still_2_mid` | Silent wrong outputs; time spent on manual edits every episode |
| 3 | Two numbers for one video: folder `33-next` = BANK row 33 = **Tập 24** | Mix-ups in briefs, commits and Studio |
| 4 | Folders named both `NN-next` and `19-good-morning` | Hard to find an episode |
| 5 | Process rules spread over 10+ files: CLAUDE.md, PREPRODUCTION/QA/JOKES, NEXT-VIDEOS, YPP-VARIETY, BRIEF-*, SCRIPTS-*, STORYFIX-* | Steps get skipped. repeat_check, story shots and the AI-use check were each added after a miss |
| 6 | The render chain lives in 3 hand-written lines of render.sh per episode; QA, sheet, crf27 copy and thumbs are separate manual commands | Steps run out of order, or a step is forgotten |

## 2. Target: one engine, thin episodes, one checklist
### 2.1 Code layout
```
pipeline/                      shared engine for this channel (one copy)
  lib/  fonts/                 moved from the latest episode (33-next), the most complete
  parts/                       flat.js props.js kitchen.js keys.js extras.js storyfix.js (reusable sets/props)
  page/index.html thumb.html   one page; it loads the episode's scene.js via ?ep=<folder>
  shoot.mjs snap.mjs story.mjs thumb.mjs     read paths from episode.json
  voice_gen.py mix.py mksheet.py thumbsheet.py sheet_snap.sh
tools/ep.sh <ep> <step>        the ONE entry point (see 2.3)
tools/new_episode.py <slug>    scaffolds a new episode folder
tools/qa_video.py  tools/repeat_check.py      (unchanged)
templates/                     script table, story-shot list, metadata, post-mortem
episodes/E25-<slug>/           one folder per episode, named by Tập number
  episode.json                 tap, slug, title, punch_s, length, cast, voices + speeds, format, place
  script.md                    the gated script table + emotion arc
  scene.js  events.json        the only code that belongs to this episode
  release/metadata.md          title, description, tags, pinned comment, AI-use answer
  out/ (git-ignored)           voice/, stills/, silent.mp4, mix.wav, final mp4, sheets, thumbs
```
- The external engine `~/lemo-opuscar/core/render/` (video.mjs, mux.sh, page.mjs) stays as it is. `pipeline/` only wraps it.
- **Old episodes (08–33) are not touched.** They keep their copies and still render as they did. v2 starts at Tập 25.
- Naming: `E25-<slug>`, where the number is the **Tập** number. BANK.md gets a `Tập` column so both numbers stay linked.

### 2.2 episode.json (single source of truth for an episode)
```json
{ "tap": 25, "slug": "nana-sugar", "title": "…", "punch_s": 21.4, "length_s": 27,
  "lead": "Nana", "cast": ["Nana", "Steve"], "format": "sweet face, dark line",
  "punch_type": "another character's line", "title_shape": "statement", "place": "Nana's flat",
  "voices": { "Nana": {"id": "…", "speed": 0.92} }, "fps": 30, "size": "1080x1920" }
```
The ElevenLabs key stays in `$ELEVENLABS_API_KEY` only. The file holds voice IDs, never the key.

### 2.3 One command per step: `tools/ep.sh <ep> <step>`
| Step | Does | Logs to |
|---|---|---|
| `check` | repeat_check.py with the fields from episode.json + metadata.md | stdout (short) |
| `stills` | 3 key stills + story keyframes, then one contact sheet | out/tmp/stills.log |
| `voice` | voice_gen.py (eleven_v3, 2 seeds, per-line speed) + a picks sheet | out/tmp/voice.log |
| `render` | video.mjs → mix.py → mux.sh, named `Tap25-<slug>.mp4` | out/tmp/render.log |
| `qa` | qa_video.py --punch from episode.json + 2 s sheet; fails on hook / punch % / LUFS | out/tmp/qa.log |
| `thumbs` | thumbnail options + one sheet | out/tmp/thumbs.log |
| `ship` | crf27 copy, a final repeat_check, and a printed Studio checklist | stdout |

Each step prints `exit=` and the last 25 lines only, per the log rule. A step refuses to run if the step before it has no output; for example, `render` needs approved voice picks.

## 3. The process: one gated checklist (replaces the scattered docs)
Each step names the model that does it.

| # | Step | Model | Output | Gate |
|---|---|---|---|---|
| 0 | Read NEXT-VIDEOS, the last 3 PERFORMANCE entries and the YPP §5 slot; pick a topic (joke lab, BANK) | Haiku agent summarizes; Opus picks | `episode.json` draft | `ep.sh check` = PASS |
| 1 | Script table + emotion arc + story-shot list (inserts, POV, literal gags, punch plant) | **Opus** | `script.md` | **owner OK** |
| 2 | 3 key stills + story keyframes, one sheet; check hands and props here | Sonnet | sheet | **owner OK** |
| 3 | Voice: 2 seeds, picks sheet | Sonnet | voice/ | Opus picks |
| 4 | Render + QA (hook 1.5 s, punch 70–85 %, -14 LUFS, motion) | Sonnet | mp4 + 2 s sheet | QA PASS, then Opus review |
| 5 | Packaging: title/thumbnail pair, fresh description, pinned comment, AI-use answer; YouTube skills checklist pass | Sonnet drafts; Opus checks | metadata.md + thumbs sheet | `ep.sh check` PASS |
| 6 | Owner picks (video, thumbnail, title) in one message | owner | — | **owner OK** |
| 7 | Upload + schedule (the Studio checklist from `ship`) | Sonnet | video id | owner: thumbnail, pinned comment, IG |
| 8 | BANK row, commit, push, fsck, Notion line | Haiku | commit | — |
| 9 | 48 h / 7 d post-mortem: retention CSV, ONE biggest leak, rule moved into QA/JOKES/NEXT-VIDEOS | Opus | PERFORMANCE entry | — |

- CLAUDE.md gets one line pointing to this table.
- BRIEF-*, SCRIPTS-* and STORYFIX-* move to `episodes/_archive/`. Their reusable parts become `templates/`.

## 4. Build plan (after the OK)
| Step | Model | Work | Check |
|---|---|---|---|
| A | Sonnet | Build `pipeline/` from 33-next; strip hard-coded names into episode.json; write ep.sh and new_episode.py | — |
| B | Sonnet | **Port test:** copy Tập 24 (33-next) into `E24-ice-tray` on v2 and render it | The frame-diff against the published mp4 is ~0, and QA has the same numbers |
| C | Haiku | templates/, _archive/, BANK `Tập` column, CLAUDE.md line, .gitignore for out/ | — |
| D | Opus | Review the diff and the port test, then commit, push, fsck and add a Notion line | — |

Rough cost: A+B is one Sonnet session; C and D are short. Nothing is published, and old episodes keep working.

## 5. Questions for the owner (one message)
1. Is the layout in §2 OK, with **old episodes left as they are** and v2 from Tập 25?
2. Folder name `E25-<slug>`, numbered by Tập. Or do you prefer to keep the BANK number?
3. Is the §3 checklist OK as the single process, including the model for each step?
