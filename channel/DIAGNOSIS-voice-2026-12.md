# Diagnosis: voices (Opus, 2026-12-05). STATUS: approved 2026-12-08 as part of PLAN-Tap25-27 (no human voice: option C dropped)

**Owner (2026-12-05):** "The voices don't sound right either. Use the youtube skill to find and fix it."

Sources:
- `episodes/32-next/film/voice_gen.py` (Tập 23): line table, speeds, gains, start times.
- Timelines of Tập 19–22 (`episodes/28..31-next/film/voice/film_timeline.json`).
- `styles/deadpan-strip/VOICE_PROSODY.md` and `elevenlabs.json`.
- youtube skill: `~/.claude/skills/youtube/references/retention-scripting-guide.md` (lines 125, 192).

## 1. What is wrong
| # | Problem | Evidence | Why it hurts |
|---|---|---|---|
| 1 | **Every Steve line is the same note.** Tags are "muttered / low / quiet / tired / flat" on 9 of 9 lines; gain −2.5 to −4 dB on all. | Tập 23 `LINES` + `GAIN` | Deadpan only works against something. With no lift anywhere, it sounds bored, not dry. It also breaks our own VOICE_PROSODY rule "change ≥ 2 cues between consecutive lines". |
| 2 | **Too slow.** 39 words in ~19.8 s of speech = ~118 wpm while talking, ~81 wpm over the 28.9 s Short. | Tập 23 timeline | Storytime / comedy Shorts run ~160–190 wpm. "Fridge? …No?" takes 2.3 s for 2 words; "Old trick. Go BACK." 2.8 s for 4 words. Dead air = swipe. |
| 3 | **Every line is a separate TTS call.** | `voice_gen.py`: one eleven_v3 call per line × 2 seeds | The timbre, mic distance and energy drift from line to line, and the gaps are spliced, not conversational. It sounds like a list of clips. It breaks VOICE_PROSODY's "one character = one take". |
| 4 | **"…" pauses inside lines.** | "Fridge? …No?", "…Nothing.", "…THAT's why." | v3 turns "…" into a long breathy hesitation. VOICE_PROSODY already bans it. |
| 5 | **Two narrators, and the second one lands on the leak.** The Snuggles noir V.O. starts at 4.4–5.8 s in Tập 19–22 and ends at 7.3–9.0 s. | 19: s3 4.39–7.51 · 20: s4 5.77–8.99 · 21: s3 5.04–7.26 · 22: s3 4.50–7.91 | This is exactly the 0:04–0:09 drop (PLAN-retention finding 5). A new, slow, gravelly voice that *comments* instead of something *happening* = the viewer leaves. |
| 6 | **The noir voice is a costume, not a character.** "[dry, noir narrator, slow]" on every episode, same rhythm ("Two options. Die here. Or COMMIT."). | Tập 19–22 lines | The same shape each time is also the YPP "template" signal. |
| 7 | **It sounds like AI narration.** | youtube skill, retention guide l.125: AI narration ≈ 70 % lower retention than human-fronted; l.192: prefer human-fronted unless the channel is AI-themed. | Our gaps 1–4 are exactly the tells people hear as "AI voice": flat energy, even pacing, spliced lines. |

**In one line:** the voices are slow, all on one quiet note, cut from separate takes, and the second narrator speaks right where viewers leave.

## 2. The fix (one notch: same cast, same ElevenLabs voices, different performance)
| # | Change | Rule |
|---|---|---|
| F1 | **One take per character.** Generate all of a character's lines in one v3 call (the lines in order, with short stage cues), then split on silence. Keep 2 seeds of the *whole* take, not per line. | VOICE_PROSODY "one take" (already written, now enforced in voice_gen.py) |
| F2 | **Pace ~2.4 words/s (~145 wpm)** from livelier delivery, not from speed/atempo (PREPRODUCTION #15: ×1.12 felt too fast). Gaps 0.25–0.3 s, except the hold before the punch. One notch up from ≈ 2.0. | words/s printed by the voice step |
| F3 | **Energy map, not one mood.** Steve talks at normal volume, *to someone* (the cat, himself, the object), with real reactions: annoyed, sure, surprised, panicked. Only the punch line is flat. "muttered" at most once per episode. | Script table: the emotion column must change on every line; intensity uses at least 3 values |
| F4 | **No "…" in lines.** Use a full stop or a dash. | already in VOICE_PROSODY |
| F5 | **One narrator.** Snuggles V.O. is off by default. When used: one line, after 0:10, and only over an on-screen event. The aside rotation (YPP §5) still applies. | PLAN-retention B (already proposed) |
| F6 | **Gain by state, not a blanket −3 dB.** Normal lines at 0 dB, a quiet line −3, the peak +2. Loudness still lands at −14 LUFS in the mix. | mix.py |

## 3. Bigger notch to test in parallel: a human-performed Steve
The youtube skill's strongest point is "human-fronted". We don't need a face, only a human performance:
- The owner (or a hired English voice actor, ~$20–40 per Short on Fiverr) records Steve's lines on a phone, acting them out.
- **ElevenLabs Speech-to-Speech** turns that recording into Steve's voice. The timing, breaths and acting stay human; only the timbre changes. The accent doesn't matter, since the voice is replaced.
- Only if the owner wants it. The TTS fix (§2) is the default.

## 4. The test (before any new episode)
Re-voice **Tập 23** (whole audio, 9 lines) in 2 versions and play them over the published picture, no re-animation:
- **A** = published (today).
- **B** = §2 fixes (one take, 160 wpm, energy map, no V.O.).
- **C** (optional) = owner's phone recording → Speech-to-Speech.

The owner listens to A / B (/ C) once and picks. B or C becomes the voice rule from Tập 25. This sits next to the 6 s animation test beat (DIAGNOSIS-craft §4): same Tập, so they can be combined into one test clip.

## 5. Who does what
| Step | Model / who |
|---|---|
| Rewrite the Tập 23 line table with the energy map (F3–F5) | **Opus** |
| Update voice_gen.py to one take per character + split on silence + wpm print (F1, F2, F6); generate B; mux A/B over the published picture | Sonnet agent |
| Record Steve's lines on a phone (for C) | **Owner** (optional) |
| Speech-to-Speech for C, mux | Sonnet agent |
| Listen and pick | **Owner** |
| Move the winning rules into VOICE_PROSODY.md, QA.md, PREPRODUCTION.md | Haiku (edits), Opus (review) |
