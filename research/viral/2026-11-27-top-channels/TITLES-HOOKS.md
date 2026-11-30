# Titles and hooks across 36 niche channels (2026-11-27)

Data: 283 Shorts (top 8 by views of each channel's latest ~30; see `candidates.json`). Dates known for 159 of them (2022-10 to 2026-11, 137 from 2025 or later).
**View counts are higher for big channels, so every "rel" number below is views divided by that channel's own median (1.0 = a normal Short for that channel).**
Both numbers are from top-8 samples, so medians are inflated versus a channel's average Short; compare patterns with each other, not with absolute reach.

## 0. Honest data gap: hooks (first 1.5-3 s)
**0 of the planned ~120 auto-subtitle transcripts were captured.** YouTube answers every timedtext/subtitle request from this machine with HTTP 429
(also via the watch-page caption URL, which no longer lists caption tracks without a PO token), and `yt-dlp` stalls on the watch page. Installing
`youtube-transcript-api` was blocked by the permission system, and no cookies or login were allowed. So section 3 is **title-implied hooks plus
the 10 opening lines already measured on 2026-10-26** (`research/viral/2026-10-26-storytelling/TRANSCRIPTS.md`), not a fresh sample. Treat it as low-to-medium confidence.
Re-run later with `tools/viral_research.py subs --from research/viral/2026-11-27-top-channels/candidates.json --top 120` once the 429 lifts (or from another network).
Also: the description's first line is not on-screen text, so "text-on-screen" could not be judged.

## 1. Title patterns (N = 283)
Classified by regex then spot-checked. "Rel" = median views / channel median. Length in characters without hashtags.

| Pattern | n | Median views | Median rel | Median chars | Emoji | Has hashtag | Examples (short) |
|---|---|---|---|---|---|---|---|
| First-person statement | 13 | 4.8M | 5.1x | 33 | 31% | 46% | "I'm so in shape"; "I Cracked My TOOTH!"; "I found my old Minecraft world..." |
| POV: ... | 11 | 3.4M | 10.7x* | 38 | 18% | 55% | "POV: Mother of the year"; "POV: You're a Minecraft Villager" |
| Question | 12 | 3.1M | 2.8x | 36 | 25% | 42% | "Can I pet that dog?"; "Horseshoe theory?" |
| Format/series tag (meme, "An Actual Short") | 32 | 2.9M | 2.3x | 35 | 41% | 62% | "Handshake - An Actual Short"; "(Animation Meme)" |
| How to / How I / How X | 8 | 2.35M | 6.1x | 35 | 25% | 38% | "How to RUIN a Vacation"; "How Different IQ Soldiers Sleep..." |
| X vs Y / IQ levels | 16 | 1.95M | 2.4x | 55 | 12% | 12% | "Storyboard vs Animation: ..."; "Low IQ Vs High IQ Soldiers..." |
| Me / we all / X be like | 9 | 1.0M | 2.7x | 25 | 67% | 56% | "We All Did This As Kids, Right?"; "Moms Be Like" |
| Bare label (1-3 words) | 49 | 842K | 3.2x | 13 | 27% | 27% | "Cheetah"; "The Bad Spoon"; "Tiny Vacuum" |
| Headline / 3rd-person event or quip | 46 | 808K | 3.5x | 30 | 28% | 43% | "He Went For The THROAT..."; "Instantly regretted that" |
| When / If you ... | 13 | 357K | 3.7x | 48 | 23% | 85% | "When you have no light switch at the bedside!" |
| Number / list | 4 | 488K | 2.1x | 13 | 0% | 25% | - |
| Series / "Part N" | 9 | 111K | 1.6x | 36 | 0% | 56% | "Two Doors Part Nine" |
| Other plain statement | 61 | 305K | 2.3x | 31 | 36% | 67% | - |

\* POV is driven by two channels: McBigness (5 titles, Minecraft) and Thakur Animation (4 titles; its 19M "POV: Mother of the year" = 288x its median). Without McBigness: 6 titles, median rel 32.8x, but n is tiny. The two small-channel POV users (Rocky Rakoon, Oddly Relatable) got only 2-3x. So "POV:" is a strong signal on 2 channels and a normal one elsewhere.
"When you..." is the one pattern used by many mid/small channels (G Plus Animation 6, Rico 2, MHS 2) and it sits below channel median-top: it works at 3.7x within a top-8 sample but the absolute numbers are small (357K).

### Other title mechanics
| Feature | n | Rel (with) | Rel (without) | Note |
|---|---|---|---|---|
| Emoji in title | 83 (29%) | 2.42x | 2.69x | no lift; only 1 of the 40 most-viewed titles has one |
| Hashtags 0 / 1 / 2 / 3+ | 145 / 34 / 29 / 75 | 3.18 / 2.69 / 3.13 / 2.09 | | 3+ hashtags is the weakest group (spammy channels) |
| Ellipsis "..." | 26 | 1.84x | 2.90x | worse |
| ALL-CAPS word | 66 | 2.42x | 2.88x | slightly worse; the big channels use one stressed CAPS word ("I Cracked My TOOTH!") |
| Contains I / my / me | 49 | 3.17x | 2.47x | small lift |
| Contains you / your | 33 | 2.74x | 2.64x | neutral |
| Question mark | 13 | 2.97x | 2.64x | neutral-positive |
| 1-3 words / 4-6 / 7-9 / 10+ | 55 / 110 / 80 / 38 | 3.18 / 2.90 / 2.88 / 2.12 | | 10+ words lose; 4-6 words has the highest median views (1.4M) |
| Length of the 40 most-viewed titles | 40 | median 26.5 chars, 35 of 40 <= 50 chars | | all channels: median 30 chars, 235 of 283 <= 50 |
| Video length vs rel | 21 / 43 / 34 / 21 / 40 (<=15 / 16-30 / 31-45 / 46-60 / 61+ s) | 2.9 / 2.4 / 2.7 / 3.2 / 4.2 | | median length 36 s; longer Shorts (46 s +) did not lose within a channel |

What the top 40 share (Haminations 8, Alan Becker 8, TheOdd1sOut 7 supply 23 of them, so they are mostly big-channel effects): median 26.5 chars, almost no emoji (1/40), few hashtags (10/40),
patterns are a mix of series tag (10), plain statement (6), bare label (6), headline (6), first-person (5), question (3). **There is no single winning template; short and concrete beats clever.**

## 2. What the small/mid channels (median < 300K, n = 144 videos) do
Mostly plain statements (39), headlines (28), bare labels (28), "When ..." (11), series/part (8), POV (6). Within those channels the best Shorts were:
first-person ("i swear it's just a comfy position", 63x its channel median), a POV with a specific person ("POV: Mother of the year", 288x), "How to ..." (Frame Order 22x), and a plain situation noun phrase with a feeling ("We've all been here" only 1.9x).
Worst: "Part N" continuations (1.6x) and long headline sentences that restate the plot ("Manager Demands We Serve Customers After Closing", Anva, 4K median).

## 3. Hooks (first 1.5-3 s): clusters, with the data gap in section 0
**A. Measured earlier (10 Shorts of Haminations x6, TheOdd1sOut x2, Casually Explained x2; transcripts, 2026-10-26).** Opening line within 3 s:
| Cluster | n of 10 | Examples (short) |
|---|---|---|
| Premise stated as a first-person sentence ("One time...", "I recently...", "My toxic trait is...") | 6 | "My toxic trait is that when watching..."; "One time me and my friends..." |
| Mid-action line of dialogue (cold open in a scene) | 2 | "Can I pet that dog?" (Haminations, ~14 s) |
| Opinionated explainer claim | 2 | "What a lot of people get wrong is..." |
| Silent / no line / title card | 0 | (UNIT 4B Tập 1 and 2 are the only ones, 1.7 s of silence) |
All 10 talk 2.2-3.7 words/s from the first second.

**B. Hook implied by this run's titles (inference, not heard):**
| Implied hook | Share of 283 titles | Evidence |
|---|---|---|
| Opens on the situation/person ("POV:", "When you", "Mom...", "If X was your roommate") | ~35 (12%) | POV (11) + When (13) + similar |
| Opens on a first-person confession/judgement ("I...", "My...") | ~50 (18%) | titles containing I/my/me: 49 (rough, regex-based) |
| Opens on a question | 13 (5%) | Question group; includes Haminations "Can I pet that dog?" (55M) |
| Opens on a bare noun/label (wordless gag; the picture is the hook) | 49 (17%) | Pencilmation, Alan Becker, Chris Hallbeck, Ketnipz |
| Opens on a format promise ("(Animation Meme)", "IQ levels", "An Actual Short") | 48 (17%) | tag + vs/levels groups |

Wordless/limited-voice channels (Alan Becker, Pencilmation, Ketnipz, Chris Hallbeck, Explosm, nobody sausage, Frame Order) rely on the image and a 1-3 word title; voiced storytime channels
(Haminations, TheOdd1sOut, CypherDen, Casually Explained, Akinom) lead with a first-person sentence. Both fit UNIT 4B's "voice-led" decision from 2026-10-26.

## 4. Lessons for UNIT 4B (title + first 2 s)
Each rule lists its evidence; "rel" = views / channel median. Confidence is low where the hook evidence is inferred.

1. **Keep the title short and concrete: 3-6 words, <= 50 characters.** 4-6-word titles had the best median views (1.4M); 10+ words had the lowest rel (2.1x vs 2.9-3.2x). 35 of the 40 most-viewed titles are <= 50 chars (median 26.5). Our JOKES.md limit of 50 chars is confirmed.
2. **Name the situation in the first person or as a POV, not the joke.** First-person statements had the highest median views (4.8M, n=13, rel 5.1x) and "I/my/me" titles beat the rest (3.17x vs 2.47x, n=49). "POV: <specific person/situation>" peaked at 288x on one small channel (Thakur) but is one channel's strength (9 of 11 from two channels), so use it as one of several forms. Example forms: "POV: ..." , "I ...", "My ...".
3. **Use a question title only when the question is a real one the viewer would ask.** "Can I pet that dog?" (55M) and "Horseshoe theory?" (7.1x) beat their channels; question titles are 13/283, median rel 2.8x (neutral-to-positive). Do not force it.
4. **Skip emoji, "..." and 3+ hashtags in the title.** Emoji 2.42x vs 2.69x without (n=83), "..." 1.84x vs 2.90x (n=26), 3+ hashtags 2.09x vs 3.18x for none (n=75); only 1 of the top 40 titles has an emoji. Put hashtags in the description, not the title.
5. **Avoid "Part N" and plot-summary headlines.** "Series/Part" titles had rel 1.6x (n=9, worst); 3rd-person plot sentences from Anva ("Manager Demands We Serve Customers After Closing") sit at a 4K median. Each Short must stand alone with a title a first-time viewer gets with zero lore.
6. **Hook: start with a sentence that states the premise within 3 s.** In the 10 measured reference Shorts, 6 opened on a first-person premise, 2 on a dialogue line mid-scene, 2 on a claim; none opened on silence. This matches JOKES.md section 0 (no silent first second).
7. **For a wordless gag, let one clear image plus a 1-3 word label carry the hook.** Bare labels had rel 3.2x (n=49) and are the dominant form of the wordless channels (Pencilmation, Chris Hallbeck "The Bad Spoon", Alan Becker "Handshake"). Use it for gag-only episodes, not story episodes.
8. **Write everyday-pain "When ..." titles for office/home life but expect lower reach.** G Plus Animation (office, 725K subs, 6/week) uses "When management..." in 6 of its top 8 and gets 98K median; Rico Animations 601K median. It is a safe, repeatable form; it is not where the outliers come from (median 357K, n=13).
9. **One stressed word in caps is fine, a whole shout is not.** The big channels use one ("I Cracked My TOOTH!", "NEVER SAY THIS while gaming"); caps overall 2.42x vs 2.88x (n=66), so use at most one and only if the speaker would stress it. Consistent with "one CAPS stress word" for voices.
10. **Length did not hurt: 46 s+ Shorts had rel 3.2-4.2x within channels (n=61).** Keep the story length the joke needs; do not trim for the sake of 20 s (repo already says length is free).

## 5. Conflicts with repo rules (repo wins)
- **Title style**: JOKES.md says "name the situation, not the joke" and "POV: ..." / "When ..." / "My ... is ..."; this run supports short first-person/POV titles but shows "When ..." is weaker for reach. No change to the repo rule; use "POV:" and first-person forms first.
- **Hook = first sentence is spoken**: matches JOKES.md section 0 and 3. QA.md demands a frame-1 on-screen title line ("POV: ...") and a "glance test" with no text to read; this data (voiced storytime and bare-label channels) does not show on-screen title cards at all, so it neither supports nor contradicts them. Keep QA.md.
- **"Cold open with the outcome is allowed"** (QA.md #hook): in the measured reference openings (n=10) none opened on the outcome; all opened on the premise. This is a difference, not a contradiction; the hook-asks/punch-answers rule in QA.md still wins.
- **Hashtags/emoji**: nothing in the repo rules, but this research suggests no emoji/hashtags in titles; the repo's metadata step (youtube-seo-optimize skill) may suggest them, which should be ignored in titles.
- **Posting formats copied by large channels** ("(Animation Meme)", "IQ levels", re-animating someone else's audio, "Part N"): these depend on other creators' audio/IP or on fandom, which conflicts with originality rules and "zero cast lore". Do not adopt.
- **No transcripts** means rules 6 and 7 rest on 10 earlier videos and title inference; re-verify with real subtitles before changing the hook template.
