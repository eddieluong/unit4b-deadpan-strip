# Tập 24 — The Empty Ice Tray · release metadata (draft 2026-12-03)

Files: `Tap24-ice-tray.mp4` (27.6 s, 11 MB), `Tap24-ice-tray-crf27.mp4` (4.5 MB, for the 10 MB upload tool), `Tap24-sheet.png` (2 s), `Tap24-sheet-0.5s.png`, thumbnails `thumb_A/B/C.png` + `thumbsheet.png` (source `film/thumbsheet.py`, `film/thumb.mjs`, `film/thumb.js`; set the cover by hand in Studio).

**Slot: Tập 24 public 06/12 08:00 VN (GMT+7).**

## Thumbnails (text from y 180, nothing important below y 1536, no punch-line spoiler)
- **A (RECOMMENDED)** (9.0/10): EMPTY. AGAIN.: red face, gritted teeth, empty tray up to the camera, warm soda, falling crumb; emotion + object + situation in 2 words.
- **B** (8.0/10): 2:13 AM: green night-vision phone with a figure in pyjamas and a tie (hair now matches Steve); curiosity, but small at phone size.
- **C** (7.5/10): NO CLUES: flat-faced Steve, spoon, phone, cat; mystery tone, weaker emotion.

## YouTube Short
- Titles (≤ 60 with tag, situation-first):
  - **LIVE (renamed 2026-12-04, YPP title rotation):** `Who keeps putting the ice tray back empty? #shorts`
  - A (uploaded 2026-12-03, replaced): `POV: someone put the ice tray back EMPTY #shorts` (47; burned-in line)
  - B: `Whoever keeps doing this to me... #shorts` (40; accusation, mystery)
  - C: `I set up a camera for the ice tray thief #shorts` (48; payoff promise)
- Description (first 125 chars = hook):
```
POV: someone put the ice tray back EMPTY. Again. So Steve sets up a camera at 2:13 AM.
Evidence is evidence. Who in YOUR house does this? Tell us below.

#relatable #comedy #animation #kitchen #shorts
```
- Tags: `empty ice tray, someone put the ice tray back empty, roommate problems, family annoying habits, fridge night camera, relatable comedy, dark comedy short, animated comedy short, cartoon, UNIT 4B, Sweaty Steve, everyday problems, shorts`
- Hashtags: #relatable #comedy #animation #kitchen #shorts
- Audience: not made for kids (owner) · Category: Comedy · Language: English · Altered/synthetic: as Tập 7–19 (owner's declaration)
- Playlist: Steve vs. Everyday Machines

## Instagram Reel caption
```
POV: someone put the ice tray back EMPTY. 🧊 Steve sets up a camera. Who in YOUR house does this? ▶️ More on YouTube: youtube.com/@unit4bcomedy (link in bio) #relatable #comedy #animation #kitchen
```

## Pinned comment
`Who in your house does this?`

## Upload settings
- YouTube + IG Reel the same day, **06/12 08:00 VN**. Auto-dubbing OFF (channel level). Order: YouTube first, then Instagram. Kids/altered declarations, the cover and the publish click are the owner's.

## Video QA (tools/qa_video.py --punch 23.1)
```
    duration       27.6 s   (info; length is free)
    punchline      83.7 %   (target 70–85)
    static >= 3 s none
    hook diff     0-0.5 22.2, 0.5-1.0 22.7, 0-1.0 30.4   (each must be >= 4)
    first 1.8 s   -17.1 dBFS (aim above about -30)
    loudness      -14.0 LUFS, true peak -2.7 dB (target -14 ±0.5, <= -1.2)
    RESULT PASS
```

## Skill check (criteria applied by hand: `youtube-seo-thumbnail`, `youtube-titles-thumbnails`, `youtube-seo-optimize`)
Recommended: thumbnail A (the only one with a strong emotion plus the object). Suggestions NOT applied (repo rules win): 70-char titles and 5 variants, long entity descriptions, chapters, links, translated metadata, end screens, Test & Compare, exactly 3 hashtags (house pattern 5), open-mouth shock face and arrows. Conflicts: none with QA.md.

Picture fix v3 (2026-12-03, audio and timing unchanged): row 10 look-down-at-tie beat (about 21.75-22.9 s), phone propped on counter with REC dot/label and clink at 15.4 s, cat fully in frame, night figure hair matches Steve.
