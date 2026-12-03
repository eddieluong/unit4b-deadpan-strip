# Brief: Tập 23–24, from stills to thumbnails and metadata (Opus, 2026-12-03)

Owner (2026-12-03): "OK làm luôn". Opus reviews the scripts and the stills; the owner sees only the final videos.
One Sonnet agent per episode, running in parallel.

| Tập | Title | Folder (create) | Script | Slug |
|---|---|---|---|---|
| 23 | Forgot Why | `episodes/32-next` | `episodes/SCRIPTS-Tap23-24.md` § Tập 23, copied into `32-next/script.md` | `Tap23-forgot-why` |
| 24 | The Empty Ice Tray | `episodes/33-next` | `episodes/SCRIPTS-Tap23-24.md` § Tập 24, copied into `33-next/script.md` | `Tap24-ice-tray` |

## Reference implementation: Tập 22 (`episodes/31-next/film`)
- Copy the pipeline code into `<folder>/film/`. Do not copy `out/`, `voice/`, `stills/` or `thumbs/`.
- Read it before writing code: `scene.js`, `stills.js`, `props.js`, `extras.js`, `events.json`, `voice_gen.py`, `mix.py`, `render.sh`, `mksheet.py`, `thumb.*`, `thumbsheet.py`.
- Copy the structure of `31-next/release/metadata.md`.
- Voice IDs, cast looks and arm drawing (`cast_stick.js arms()`) follow 31-next and `styles/deadpan-strip/CAST.md`.
- Run Python as `HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python`.
- The ElevenLabs key comes only from env `$ELEVENLABS_API_KEY`. Never print it or write it anywhere.

## Read first
- `styles/deadpan-strip/PREPRODUCTION.md`, `QA.md` and `JOKES.md`.
- `episodes/BRIEF-render-Tap15-18.md`, the "Lessons" and "Targets" sections. They all still apply.
- The script table is approved. Do not change lines, punches or the order of beats.

## Look and rules
- Steve keeps the tie.
- Snuggles only acts like a real cat and only speaks in VO.
- Dream or imagined beats get a dream border and a colour shift. Tập 23 also gets a "◀◀" VHS tag.
- Frame 1 is the glance hook: one big symbol (the empty bubble / the empty tray) ≥ 30–40 % of the frame, plus Steve's face ≥ 25 %, readable in 0.2 s.
- The title line is burned in and clears y ≈ 170.
- Shots last ≥ 1.2 s, text shots ≥ 1.5 s.
- A new shot or camera move every 1.5–2.5 s, and no character still for more than ~1 s.
- Captions on every line, never over the punch face.

## Phase 1: stills, then STOP and report
1. Render `film/stills/still_1_hook.png`, `still_2_mid.png` and `still_3_punch.png`. The script's "Key stills" list says which three.
2. Also render `film/stills/sheet.png` with the 3 side by side.
3. Report the paths, then wait. Opus reviews them and sends notes or "go".

## Phase 2 (after "go")
- Voice: eleven_v3, 2 seeds, per-line speed, one CAPS stress word, ASR check.
- Render: use `--workers 2`.
- QA, with the targets:
  - 25–30 s;
  - punch at 70–85 %;
  - -14 LUFS;
  - music stops at the reveal.
- Sheets: a 2 s sheet and a 0.5 s sheet.
- One self-review round.
- Thumbnails A/B/C plus `thumbsheet.png`.
- `release/metadata.md`:
  - the target slot: Tập 23 public 05/12 08:00 VN, Tập 24 public 06/12 08:00 VN;
  - the pinned comment from the script.

Deliverables are as listed in `BRIEF-render-Tap15-18.md`, "Deliverables per episode", including `release/<slug>-crf27.mp4` under 10 MB.

**Logs:** redirect to `film/out/tmp/*.log` and read only the tail.

**Do NOT:** commit, upload, edit BANK.md, or touch another episode's folder.

**Report (short):**
- paths;
- duration, punch time and %, LUFS;
- QA pass/fail;
- what the self-review fixed;
- risks.
