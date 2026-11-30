# PEAKS - replay/peak moments in animated relatable comedy (2026-11-27)

Local analysis only. Source data (other creators' comments, metadata) is in `raw/` (git-ignored); this file holds paraphrases and numbers.

## Method
- Video set: ~40 yt-dlp searches (relatable/POV/dark-comedy/everyday animation, storytime, skits) plus the popular tabs (videos + shorts) of ~60 animation channels (TheOdd1sOut, Jaiden, Haminations, Domics, Casually Explained, Sam O'Nella, TomSka, Pencilmation, Frame Order, Kotte, Hafu Go, Let Me Explain, SkyeWei, etc.). 378 videos probed (heatmap + top 150 comments); ~28 unavailable or age-gated.
- Signals: (a) heatmap "Most replayed" local maxima (value >= 0.6, first 4% excluded, max 3 per video); (b) timestamps in top comments clustered within +-1.5 s (>= 2 comments or >= 30 likes); (c) quote/structure only where subtitles existed.
- Classification (what_happens, mechanism, universal_problem) was done by reading the comments quoted at the timestamp plus the title. Rows where this did not reveal the moment were tagged `unknown` and dropped (121 rows). Labels are judgement calls, not ground truth.
- **Gap:** YouTube returned 429 / bot checks for subtitles after the first ~90 videos, so subtitle-based quote and structure rows are almost absent (5 quote, 1 structure). Peaks rest on heatmap and comment timestamps.

## Counts (peaks.csv, 499 rows, 249 videos)
- Signal: comments 273, heatmap 220, quote 5, structure 1. Heatmaps exist on Shorts too (12 rows on <=60 s videos).
- Length: <=60 s: 26 rows; 61-181 s: 109; >181 s: 364. Shorts proper are under-represented (most animated Shorts here are silent or non-English with few timestamped comments).
- 217 rows are everyday-relatable situations; 282 are `n/a` (action, parody, pop-culture).

## Mechanisms (frequency, median views, median peak position)
| mechanism | n | median views (M) | median peak % |
|---|---|---|---|
| meme-reference | 70 | 17.8 | 58 |
| physical-gag | 51 | 12.2 | 37 |
| visual-absurd | 49 | 6.4 | 48 |
| relatable-admission | 47 | 6.8 | 46 |
| shock-peak | 35 | 4.3 | 51 |
| reversal | 31 | 17.4 | 54 |
| escalation-to-absurd | 30 | 17.0 | 60 |
| deadpan-understatement | 28 | 17.3 | 37 |
| reveal-twist | 28 | 6.9 | 67 |
| wrong-scale-reaction | 26 | 10.1 | 69 |
| music-or-spectacle | 19 | 25.9 | 38 |
| callback | 18 | 11.3 | 51 |
| literal-take | 16 | 18.0 | 49 |
| anticlimax | 13 | 3.0 | 75 |
| status-flip | 12 | 6.5 | 68 |
| fourth-wall-aside | 9 | 18.1 | 42 |
| cutaway-imagined-vs-real | 6 | 29.5 | 45 |
| silence-beat | 5 | 8.2 | 80 |
| self-inflicted | 5 | 1.4 | 73 |
| rule-of-three | 1 | 12.9 | 5 |

Among the 217 everyday-relatable rows the order is: relatable-admission 46, physical-gag 20, wrong-scale-reaction 19, meme-reference 19, deadpan-understatement 15, escalation-to-absurd 13, reversal 12, reveal-twist 10, literal-take 10, visual-absurd 10.
Median likes on timestamp comments: fourth-wall-aside 1227, literal-take 871, visual-absurd 693, callback 656, reversal 580, deadpan 587, relatable-admission 489, physical-gag 389, shock-peak 173 (loud spikes get remarked on but not loved). Mean heatmap intensity is flat across mechanisms (0.80-0.92), shock-peak highest (0.92).

## Timing
- Overall median peak position 49-53 %. For videos <=181 s (135 rows): median 51 %; only 33 (24 %) fall in 70-90 %, 40 (30 %) fall before 35 %. For >181 s (364 rows): 82 (23 %) fall in 70-90 %.
- Heatmap peaks on <=60 s videos: median 22 s (13-26 s IQR), 53 % of length; 61-181 s: median 67 s (54 %). Long videos: median 4 min (50 %).
- Setup before a peak (contiguous run since the previous pause or heatmap trough): Shorts-length median about 3.5 s (IQR 1.2-9.5); 61-181 s about 7.5 s; >181 s about 21 s. Median over <=181 s rows with data: 5 s.
- Mechanisms that peak late (>=65 %): wrong-scale-reaction, reveal-twist, escalation, anticlimax, status-flip, silence-beat, self-inflicted. Early (<35 %): physical-gag, visual-absurd, relatable-admission, deadpan-understatement, shock-peak.
- Caveat: the heatmap is relative to the video itself and rewards early hooks; rewatch peaks are not the same as the punchline, so a mid-video replay peak does not contradict "punch at 70-85 %".

## Top 30 peaks (strongest signals, relatable only, pop-culture and spectacle excluded; paraphrased)
1. Alan Becker (513s, peak 489s, comments) - Leader silently drops binoculars on realizing he armed idiots with a world-ending staff [silence-beat; handing power to the wrong people]
2. RichardGDean (43s, peak 34s, comments) - Character sees horrifying fanart of himself online and screams [shock-peak; searching yourself online and regretting it]
3. Vancouver Film School (168s, peak 106s, comments) - Character caught acting fake-casual after being noticed with food [reversal; being caught about to take the last slice]
4. Cas van de Pol (121s, peak 41s, comments) - Crowd swarms out like mosquitoes at the end of the day [escalation-to-absurd; rushing out at end of workday]
5. BrodyAnimates (434s, peak 408s, comments) - Narrator screams about a fly stuck in his mouth [physical-gag; bug flying into your mouth]
6. Kotte Animation (96s, peak 8s, comments) - Diner gets slapped after mishearing or replying to the waiter's line [physical-gag; replying wrongly to waiter's enjoy your meal]
7. BrodyAnimates (434s, peak 116s, comments) - Speaker describes holes in walls resembling cheese; friend quietly reacts [deadpan-understatement; holes in the walls of your home]
8. VelozAni (484s, peak 12s, comments) - Chem class board shows a drug formula [reveal-twist; boring school lesson gone wrong]
9. Ofre Sparrow Vaknin (384s, peak 286s, comments) - Speaker fails to land an insult and just hits instead [anticlimax; losing words during an argument]
10. SkyeWei (210s, peak 103s, comments) - Protagonist realizes he has been chasing the wrong thing all along [relatable-admission; feeling everyone else is better than you]
11. LAIKA Studios (162s, peak 132.0s, heatmap) - Dad screams over a glitching computer [wrong-scale-reaction; computer glitching at the worst moment]
12. Ringo Tsuga (382s, peak 303.7s, heatmap) - Parent says an awkward line during a first kiss and everyone deflates [relatable-admission; parents overhearing an awkward moment]
13. SjsoniK (482s, peak 416.9s, heatmap) - Sibling gets shut down in two seconds by an unexpected reply [status-flip; arguing with a sibling or parent]
14. Honobread (632s, peak 275.4s, heatmap) - Speaker says they shared a nice conversation after a disaster date [deadpan-understatement; awkward first dates]
15. Bugs (654s, peak 264.9s, heatmap) - Kid says something innocent that mom takes wildly out of context [literal-take; saying something that parents misread]
16. Movieclips (159s, peak 61s, comments) - Boy rolls his eyes when the teacher asks him to answer [deadpan-understatement; called on in class without knowing the answer]
17. brewstewfilms (388s, peak 328.7s, heatmap) - Smiling middle fingers over Jeopardy music during awkward wait [silence-beat; awkward waiting at work]
18. Let Me Explain Studios (379s, peak 164s, comments) - Dress code rules escalate until a band-instrument sweater gets banned [wrong-scale-reaction; school dress code strictness]
19. Bugs (999s, peak 304.7s, heatmap) - Narrator embarrassingly soils pants in a cute, exaggerated depiction [physical-gag; embarrassing bathroom accident as a kid]
20. storybooth (213s, peak 69.2s, heatmap) - Character's lockdown code word turns out to be a TV show name [reveal-twist; school lockdown drill]
21. Kotte Animation (96s, peak 37.9s, heatmap) - Spider-Man punches a subway window and gasps in pain [physical-gag; hurting yourself acting tough]
22. The Office (140s, peak 80.5s, heatmap) - Roast lands and the whole cast breaks into laughter [status-flip; getting roasted by a coworker]
23. Let Me Explain Studios (420s, peak 266.7s, heatmap) - Girl sings Old McDonald through bleeding teeth after accident [wrong-scale-reaction; childhood injury embarrassment]
24. HardToonz (710s, peak 140s, comments) - Indirect insult about a neighbor aunty's size slips out politely [deadpan-understatement; passive-aggressive neighbors]
25. Kotte Animation (96s, peak 33s, comments) - Spider-Man hurts his hand hitting the train glass [physical-gag; hurting yourself acting tough]
26. Infamous Swoosh (616s, peak 397s, comments) - Storyteller starts a date anecdote and friend reacts in shock [reveal-twist; awkward dating stories]
27. MeatCanyon (141s, peak 51s, comments) - Narrator cheerfully recalls the COVID year, confidence deflating [relatable-admission; awkward small talk about the pandemic]
28. SkyeWei (210s, peak 186s, comments) - Character falls, relieved, as the one who gave him the prize smiles [reveal-twist; feeling inferior to everyone else]
29. Infamous Swoosh (616s, peak 78s, comments) - Narrator enthusiastically says the covid year and social confidence collapses [relatable-admission; awkward social blunder]
30. Infamous Swoosh (688s, peak 595.1s, heatmap) - Character says a flat dismissive line and walks away [anticlimax; teacher yelling over something trivial]

## Chains seen inside one video (ordered by time)
Pairs of consecutive peaks are dominated by repeats of the same type (meme-reference to meme-reference 11, physical-gag to physical-gag 7, visual-absurd to visual-absurd 6), i.e. sustained gag density rather than one climax. Cross-mechanism chains: shock-peak then visual-absurd (5), physical-gag then escalation-to-absurd (5), physical-gag then reversal (4). Qualitative chains seen in the relatable rows:
1. plan or confident claim, small win, self-inflicted reversal, flat line (relatable-admission after physical-gag);
2. calm statement, polite understatement, bystander's quiet reaction (deadpan-understatement, strongest in Brody/Honobread-type narration);
3. rule introduced, rule escalates until absurd, silent reaction (dress-code and school-rule stories, wrong-scale-reaction at 65-75 %);
4. adult/child misreading, literal-take, status flip.
The sample is too small to claim these as statistics.

## Lessons for UNIT 4B (evidence = rows in peaks.csv)
1. Relatable-admission is the top mechanism in the everyday rows (46 of 217, 21 %) and peaks mid-video (median 46 %); the viewer's "that is me" moment is a peak, not just setup. Add one honest self-own early to every episode.
2. Physical and visual gags peak early (median 37-48 %; 100 rows), so the hook can carry a gag; our stiff art should make that gag a camera move or cut, not character acting.
3. Wrong-scale-reaction (26), reveal-twist (28), anticlimax (13), status-flip (12) peak at 67-75 %: this is where the "punch at 70-85 %" rule is supported (late-peak mechanisms). Keep it for those types.
4. Quiet mechanisms get liked comments: deadpan-understatement 587, literal-take 871, fourth-wall-aside 1227 median likes vs shock-peak 173. Deadpan/literal/aside are the reusable and the most quoted.
5. Peaks repeat: 169 of 249 videos have 2+ peaks, mostly the same mechanism twice. One micro-gag per beat, repeating the beat type, matches the owner's "one micro-gag per beat".
6. Setup is short: median 5 s before a peak in <=181 s videos (IQR roughly 1-10 s). Never build more than ~8 s without a laugh.
7. Silence-beat is rare (5 rows) but sits at 80 % median position, in line with the repo rule "0.8-1.6 s silent beat after the punchline".
8. Meme-reference is the most frequent tag (70) but not reusable for us (lore/celebrity rule); self-inflicted (5) and cutaway-imagined-vs-real (6) are rare in the data but the latter has the highest median views (29.5 M, 6 rows, weak evidence).

### Conflicts with repo rules (repo rules win)
- Shorts-length peaks fall at a median 51 %, only 24 % in 70-90 %: replay peaks are not the punchline, and the heatmap is hook-biased. We keep the repo rule (punch at 70-85 %).
- Many top-replayed moments are pop-culture or action spectacle; ignore, they break "zero lore".
- Many peaks are screams/shock (35); the repo allows one short peak max, so keep that.

## Limits
- Mostly silent/non-English animation channels; narrated English Shorts (our model) are thin. Subtitle lines were not obtainable (429). Classification from comments only; unknown rows dropped (selection bias toward moments people describe in text). Views are current totals, not per-day.
