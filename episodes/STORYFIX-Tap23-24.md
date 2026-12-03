# Story-frame fix: Tập 23–24 (Opus, 2026-12-03)

**Owner (2026-12-03):** "các frame kể chuyện chưa hay lắm" (the frames don't tell the story well enough).

## Diagnosis
Nearly every shot is the same medium shot: Steve faces camera in front of wallpaper while the line is spoken. The picture repeats the dialogue instead of telling the story itself. What is missing:
- **Inserts.** No close-up of the object that matters: the mug, the tally, the note, the phone.
- **POV and over-the-shoulder shots.** We never see what Steve sees.
- **Lines made literal on screen.** "The reason stayed on the sofa" and "the cat has no thumbs" are good images, but we only show the cat's face while they are spoken.
- **Plants and payoffs.** The mug, the phone and the tie are not set up in picture, so the punch has less to land on.

## The notch
Change **shot grammar only**:
- add inserts, POV/OTS shots and literal visual gags on the story beats;
- keep the script, voice, audio and timing;
- keep the punch times (23: 24.25 s, 24: 23.1 s) and the hook frame.

We are not rewriting jokes or redesigning the look.

## Tập 23 "Forgot Why": new or changed shots
| Time (s) | Line | Now | New story frame |
|---|---|---|---|
| 3.0–5.4 | "Third time. TODAY." | close-up face | On "TODAY", an **insert** of a sticky note on the door frame: "FORGOT WHY:" with tally marks. His hand adds the third mark. Return to the face for the last ~0.6 s. |
| 7.2–8.9 | "The reason stayed on the SOFA." | closer cat | **Cut to the sofa** in the living room. A small lonely thought bubble with a "?" sits on the cushion like a pet and gives one tiny bounce on "SOFA". This shows the line literally. |
| 8.9–11.3 | "Fridge? …No?" | Steve beside the fridge | **POV from inside the fridge**: the fridge light falls on his blank face between the shelves, and the door closes on "No?". |
| 11.3–14.3 | "Old trick. Go BACK." | moonwalk on the spot | Keep the dream border and "◀◀". Make it a **rewind path**: Steve walks *backwards* from the kitchen doorway to the sofa, with a dotted arrow trail and VHS lines, so "go back" reads as going back to where he was. |
| 15.5–17.0 | "…Nothing." | sits on sofa | He sits down **right on the little "?" bubble** from 7.2 s. It pops ("pfft"), a flat payoff of the sofa plant. |
| 21.0–23.3 | "Fine. I'll just make a COFFEE." | Steve walking | **OTS / foreground insert**: the mug, big in the foreground (his hand, the mug he has carried since frame 1), with Steve walking toward the machine behind it. The viewer registers the mug. |
| 23.3–24.2 | realisation | eye dart | **Insert**: the mug under the spout fills the frame and the machine light blinks. Then cut back to his face for "…THAT's why." |

## Tập 24 "The Empty Ice Tray": new or changed shots
| Time (s) | Line | Now | New story frame |
|---|---|---|---|
| 4.5–5.8 | "One man." | cat | **Wide shot**: Steve alone at a small table, one chair, one plate, at night. |
| 5.8–6.8 | "One cat." | cat | Cat on the counter (keep). |
| 6.8–8.6 | "The cat has no THUMBS." | cat face | **Insert**: a cat paw tries to grip the ice tray and slides off, twice. Flat. |
| 10.0–14.3 | "New rule. You REFILL it." | waiter carry (keep the first half) | Last ~1.5 s: an **insert** of his marker writing "REFILL IT. I SEE YOU." on the sticky note, underlining "SEE" hard. |
| 14.5–16.4 | "And now… we WATCH." | phone on the counter | **Insert**: the phone propped against the fruit bowl, aimed at the freezer. Red REC dot blinks. "tink". |
| 17.0–19.5 | "ZOOM. IN." | his face at breakfast | **OTS over his shoulder onto the phone screen.** Two pinch-zoom steps on a dark, blurry figure at the freezer, each step a little closer, still unreadable. Spoon in his other hand. The tension builds. |
| 19.5–21.5 | reveal | night-vision | Keep, but make it **full-screen night vision** (no phone border) for the last ~0.8 s, so the tie reads big. |
| 22.9–23.1 | punch lead-in | face | Keep "look down at tie". At "…ANYONE", an **insert** of his hand flipping the phone face-down, then back to the face. |

## Process
1. One Sonnet agent per episode renders **keyframes only** for the new shots, into `film/stills/story_*.png`.
2. Opus builds one sheet, `channel/sheets/storyfix_Tap23-24.png`, and the owner reviews it.
3. Only after the owner's OK: re-render, QA, sheets, the crf27 copy, and thumbnails if their source frames changed.
