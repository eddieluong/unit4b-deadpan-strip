# Production brief for Tập 25–27 (for the Sonnet production agents; Opus, 2026-12-10)

Repo root (worktree): /home/honglv/Documents/Code/unit4b-deadpan-strip/.claude/worktrees/magical-jennings-1decf2 (ROOT). Do not commit, push or touch Notion; the main session does that.

## Read first
- `episodes/SCRIPTS-Tap25-27.md`: your episode's table is the contract (lines, times, pictures, pose + face per line, motion, arc).
- `channel/PLAN-Tap25-27.md` §1 (new baseline) and `episodes/32-next/film/step0/SPEC.md` (rules 1–7: one model, real hands, walk cycle, antic → snap → overshoot → hold, face per line, depth + mood grade, clean frame).
- Engine from Step 0: `episodes/32-next/film/lib/rig_v3.js` (Steve rig, hands, poses, faces), `lib/motion.js` (snapKey, poseTrack, walkCycle, shake, wordChunk), `step0/beat.js` (shot structure, grades, captions), `step0/mix_step0.py`, `step0/voice_step0.py` (one take + split), `step0/asr_step0.py`, `step0/sheet.py`.
- `styles/deadpan-strip/QA.md` (run what applies), `styles/deadpan-strip/VOICE_PROSODY.md`, `styles/deadpan-strip/CAST.md` (Nana: sweet old lady, lilac cardigan #a07ed6, white hair, thick glasses; Penny: the landlord, age 8, blue blazer #3f63b8, black hair; Ted: friendly ghost, pale green; colours in `episodes/32-next/film/lib/cast_v2.js` CAST).
- `channel/NEXT-VIDEOS.md` §1, §4 (description, title ≤ 50 chars ending " #shorts", thumbnail ≤ 3 words that don't repeat the title).

## Set-up
- New folder `episodes/<NN-name>/film/`: copy from `episodes/32-next/film/` only what you need (index.html, fonts/, lib/, the render/mux pattern). Your scene is `film/scene.js` (default entry of index.html). Do not modify anything in other episode folders.
- New characters get their own rig file in your `film/lib/` built on the rig_v3 system (same joint/tube/hand/face code, different proportions, hair, clothes, glasses). One model per character in every shot; close-ups = camera zoom.

## Voice (ElevenLabs eleven_v3, key only from $ELEVENLABS_API_KEY; never print or write it)
- Voice ids: `styles/deadpan-strip/elevenlabs.json` → characters.<name>.voice_id.
- **One take per character**: all that character's lines in order in ONE call, a short tag per line with the row's emotion; 2 seeds; split on silence (step0/voice_step0.py pattern); whisper ASR check on each split.
- **No speed parameter above 1.0, no atempo.** Print words/s by delivery (words / summed word durations from ASR): target 2.3–2.6 (one-word lines excluded); report both seeds; pick by ASR, then by emotion contrast between lines, then by pace in range. If neither seed is in range, re-write the tags livelier (not the speed) and try 2 new seeds once.
- Place lines at the table's times (adjust ±0.3 s to fit the real clip lengths; keep the gaps); gains per the script header; master −14 LUFS, TP −1.5.

## Gates you run yourself (the owner delegated review to the main session)
1. **Key stills** (hook frame 0.0 and 0.5, the 4–9 s event, the punch, the last frame) on ONE sheet; look once, fix obvious faults (limbs, hands, faces not distinct, text unreadable, frame 1 not readable at phone size with the top ~170 px masked). Save the sheet as `episodes/<NN-name>/release/stills.png`.
2. Render 1080×1920, 30 fps (`node ~/lemo-opuscar/core/render/video.mjs <film> --fps 30 --workers 2 --size 1080x1920 --out <film>/out/silent.mp4`), mix, mux.
3. **QA:** a 0.5 s contact sheet of the whole video (`release/sheet-0.5s.png`) + `tools/qa_video.py` if it fits (punch time); check hook 1.5 s, punch 70–85 %, −14 LUFS ±1, faces readable, no character still > ~1 s outside designed holds, last frame → first frame loop. One fix round max.
4. **Packaging:** 3 thumbnail options on one sheet (`release/thumbsheet.png`, 1080×1920 each; big face + the conflict; ≤ 3 words = the script's thumbnail text); run the `youtube-seo-thumbnail` scoring ideas mentally (contrast, face, ≤ 3 words) and name your pick. `release/metadata.md`: title (from the script), description (line 1 from the script, 2–3 short lines, the question, ≤ 3 hashtags + #shorts), tags, pinned-comment text in the lead's voice (Tập 26: none), Studio fields (playlist, not made for kids, English, Comedy, AI use = No).
5. Final files: `release/Tap<NN>-<slug>.mp4` and a `-crf27` copy under 10 MB.

## Rules
- Logs to files, read only the tail (`cmd > log 2>&1; echo exit=$?; tail -n 25 log`). Never stream ffmpeg/render/pip output.
- Images: one sheet per look, read scaled.
- Report back in ≤ 12 lines: paths, voice seed + words/s, length, punch %, LUFS, the thumbnail pick, what you simplified, and your honest weak spots.
