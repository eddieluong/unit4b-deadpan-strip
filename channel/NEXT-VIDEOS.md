# Notes for the next videos (from Tập 25 on). Updated 2026-12-04

The full rules live in `styles/deadpan-strip/QA.md`, `JOKES.md` and `PREPRODUCTION.md`; the YPP reasons live in `channel/YPP-VARIETY.md`. **This page is the short list to read before every script.**

## 1. YPP: the channel must not look templated
- Run `python3 tools/repeat_check.py --title … --thumb … --punch … --cast … --format … --topic … --desc …` **before** the script gate. It must print PASS.
- **Rotate the five axes.** The limits are in YPP-VARIETY §4.

  | Axis | Limit |
  |---|---|
  | Title shape | at most 2 of any 5 |
  | Lead character | Steve leads at most 3 of 5 |
  | Snuggles V.O. | at most 3 of 5 |
  | Format | never 2 of the last 5 |
  | Punch | at most 2 flat one-liners in 5 |
  | Place | never 3 in a row in the same room |

- **Plan for Tập 25–30** (YPP-VARIETY §5): Nana → Steve (split screen) → Penny → Snuggles on screen → Steve + Nana → Steve (literal idiom).
  - The About text now promises "a different neighbour stepping in", so keep that promise.
- **Length:** 20–40 s, chosen by the joke. The punch is still at 70–85 %.
- **Frame 1:** not always Steve's face plus one object. Use another face, an empty room, a text message or a split screen.
  - It must still show **a conflict** (lesson from 13–19).
- **Description:** written fresh for each episode.
  - Line 1 is a detail from this episode, and does not start with "POV: …".
  - The closing question is about this problem. "Who in YOUR house does this?" is not used again.
  - At most 3 topic hashtags, plus #shorts.
- **Pinned comment:** a different question each time, in a character's voice.

## 2. Hook and retention (data, PERFORMANCE)
- **Frame 1 = a conflict plus a self-own caption.** Tập 19 and 20 used it and got the best "stayed" numbers on the channel (58.7 % and 51.8 %).
  - A big symbol alone is necessary but not enough.
- **The losses are in the first second, not the middle.** Tập 14 and 15 kept 90–97 % of the viewers who stayed. Fix the hook; don't rewrite the body.
- **Every middle beat adds something new.** Tập 20 sagged mid-video (64 % viewed) by repeating the same stretch gag.
- **Ending:** the button is ≤ 3 s and cuts on motion, not on a hold. People leave in the last ~2 s.
- **Public time:** 07:00–08:00 VN; never after 22:00 VN. Note the exact time for every Short.
- **New in post-mortems (from yt-retention):** export the retention CSV and name the ONE biggest leak: hook leak, a cliff, or a slide.

## 3. Shots that tell the story (STORYFIX Tập 23–24, owner: "frames don't tell the story well enough")
- **No talking-head stretches.** Every story beat gets one of:
  - an **insert** of the object that matters;
  - a **POV or over-the-shoulder** shot;
  - a **literal on-screen gag** of the line.
- **Plant the punch object on screen** before the punch: the mug, the phone, the tie.
- Check hands and props on the keyframe sheet **before rendering**. Recurring faults: doll arms, floating hands, props that read as paper.

## 4. Packaging (yt-package)
- Title and thumbnail are one pair. **The thumbnail must not repeat the title's words**, and holds at most 3 words.
- Title ≤ 50 characters, ending in #shorts only, with no emoji.

## 5. Each upload in Studio
- Switch Studio to the **UNIT 4B** account first. Chrome often opens on another channel and Studio then shows "Oops".
- Fill in: playlist, "not made for kids", no paid promotion, English, Comedy, tags.
- **AI use:**
  - Answer **"No"** while none of Studio's 4 listed cases applies: a real person, real footage, a realistic scene, AI music as the focus.
  - Answer **Yes** the day an episode uses one of them.
  - ElevenLabs cartoon voices are not one of the 4.
- Schedule: set the time from the list, not by typing. Time zone: "(GMT+0700) Local Time".
- **Owner steps:**
  - Thumbnail upload: an upload via the extension never sticks.
  - Pinned comment.
  - IG Reel on the day it goes public.
  - Phone verification for the channel is still open.

## 6. After every deliverable
Commit, push, run `git fsck`, then add a Notion line. After posting, write the 48 h and 7 d post-mortems in `channel/PERFORMANCE.md`, and move each new rule into QA.md or JOKES.md **and into this page**.
