# YPP: stop the channel looking templated (Opus, 2026-12-04)

**Owner (2026-12-04):** read github.com/jakeschincariol/youtube-agent-skill and improve the next videos. Avoid repeated or duplicated content so the channel passes YPP review.

## 1. The policy and how it applies to UNIT 4B
YouTube's **inauthentic content** rule (renamed from "repetitious content" in July 2025, regrouped July 2026) covers mass-produced or repetitive content. Examples it gives:
- videos that look **made from a template with little variation**;
- content that is **easily replicable at scale**;
- AI- or CGI-heavy channels producing **near-identical** videos.

Reviewers judge the **channel as a whole**, the way a viewer experiences it after watching several videos in a row. They look at the main theme, the most-viewed videos, the newest videos and the metadata.

UNIT 4B is original animation with recurring characters, so **reused content is not the risk. Sameness is.** A series is fine. Near-identical episodes are not.

## 2. What the last 10 Shorts look like as a set (BANK 24–33)
| Axis | What we did | Verdict |
|---|---|---|
| Title | 15 of the last 16 are "POV: … #shorts" | **templated** |
| Cast | 10 of 10 are Steve + Snuggles (V.O.); Nana, Penny and Ted have not led an episode since Tập 16 | **templated** |
| Story | 10 of 10: small problem → escalation ×2 → self-inflicted reversal → flat "…Word." → loop button | **templated** |
| Punch | 8 of 10 end on a flat one-liner ("…Worth it.", "…Bless me.", "…Someone.") | **templated** |
| Length / punch % | all 25–30 s, punch at 78–84 % | same shape, low risk on its own |
| Description | opens "POV: …", ends "Who in YOUR house does this?" plus the same hashtag line | **templated** |
| Frame 1 | Steve's face plus one big object and the burned-in POV line, every time | same template |
| Topic | every topic is new (BANK check) | **fine** |
| Art / voices | own code-drawn style; ElevenLabs voices on every line | fine, but see §6 |

The jokes are different, but the shell around them is identical. A reviewer scrolling the Shorts tab sees the same title, face, length and ending 10 times.

## 3. What we take from youtube-agent-skill (and what we don't)
| Skill | Take | Why |
|---|---|---|
| `yt-package` | **Yes.** Title and thumbnail are one pairing; the thumbnail must not repeat the title's words; ≤ 3 words on the thumbnail. | Thumbnail A for Tập 24 ("SOMEONE DID THIS") repeats "someone" from the title. |
| `yt-audit` | **Yes.** Read the last 10 titles as one list; end on ONE fix. | That reading produced §2. The one fix is §4. |
| `yt-retention` | **Yes.** Export the retention CSV and name the single biggest leak (hook leak / cliff / slide). | Use in the 48 h post-mortems instead of eyeballing "stayed %". |
| `yt-comment` | **Yes.** Pin the question most people share; reply < 30 words; vary replies. | Identical replies read as automated, which is the same signal as a templated channel. |
| `yt-seo` | **Partly.** The first 2 description lines matter; ≤ 15 tags, used only for disambiguation. | Our 13 tags are fine. Rewrite the description per episode. |
| `yt-script` / `hookscore.py` | **No.** | Built for spoken talking-head hooks. Our hook is frame 1 plus a burned-in line, and QA.md already covers it. |
| `yt-plan` (3 uploads/week), `yt-shorts`, `yt-edit`, `yt-chapters` | **No.** | Long-video tools. We post Shorts only and the owner chose 1 per day. |

## 4. The one fix: rotate the shell, keep the brand (one notch)
Keep the style, Steve, Snuggles, the deadpan tone and real everyday problems. **Rotate five axes, and never let one value repeat beyond the limits below.** `tools/repeat_check.py` checks the limits against BANK.md and the metadata files.

| Axis | Pool | Limit |
|---|---|---|
| **Title shape** | POV: … · I/My … · question ("Who keeps …?") · quote ("\"2 minutes away\"") · plain statement with a number or time ("1:04 AM. One more video.") | max **2 of any 5** in a row with the same shape |
| **Lead character** | Steve · **Nana** (sweet face, dark line) · **Penny** (kid boss, normalized absurdity) · Snuggles on screen (fourth-wall aside) · two-hander (Steve + one) | Steve leads max **3 of 5**; Snuggles V.O. max **3 of 5** |
| **Format** (JOKES.md §2) | escalation chain · sweet face, dark line · normalized absurdity · extra panel · literal idiom · anti-climax · loop · split screen (expectation vs reality) · rule list on screen | the same format max **1 of the last 5**, max **2 in a row** |
| **Punch** | flat one-liner · **silent visual** · another character's line · narrator reframe · reveal/twist · no-loop hard end | max **2 flat one-liners in 5**; never the same punch type 3 in a row |
| **Place** | flat 4B · kitchen · lobby/elevator · street · shop · car · office call · Nana's flat · Penny's "office" | never 3 in a row in the same room |

Also vary:
- **Length.** Allow **20–40 s** (was 25–30). QA still needs the punch at 70–85 % and the hook at 1.5 s. Pick the length from the joke.
- **Frame 1.** Not always Steve's face plus an object. Use another face, an empty room, a text message, a split screen.
- **Description.** Written fresh. Line 1 is a specific detail from *this* episode, not "POV: …". End with a question about *this* problem (e.g. "What's the longest you've kept a borrowed thing?"). Do not reuse "Who in YOUR house does this?". 3 hashtags at most, chosen per topic, plus #shorts.
- **Pinned comment.** A different question each time, in Steve's or Nana's voice, not the same template.

## 5. Next 6 slots: a rotation plan, not scripts
Topics still come from the joke lab and BANK checks, and each script still goes through the gate.

| Slot | Lead | Format | Punch | Title shape | Place |
|---|---|---|---|---|---|
| Tập 25 | **Nana** | sweet face, dark line | another character's line | statement + number | Nana's flat |
| Tập 26 | Steve | split screen (expectation vs reality) | **silent visual** | I/My … | shop |
| Tập 27 | **Penny** | normalized absurdity (rule list on screen) | reveal | quote | lobby |
| Tập 28 | Snuggles on screen | fourth-wall aside / anti-climax | narrator reframe | question | flat 4B |
| Tập 29 | Steve + Nana | escalation chain | flat one-liner | POV: … | street |
| Tập 30 | Steve | literal idiom / extra panel | no-loop hard end | statement | office call |

## 6. Owner decisions (one message)
1. **AI-use question in Studio.** Since Tập 21 we have answered **"No, AI wasn't used"**, but every voice is ElevenLabs.
   - YouTube's disclosure is aimed at *realistic* altered or synthetic content, and cartoons are normally outside it.
   - The 2026 Studio question asks more broadly whether AI was used "to generate or edit your content in any of the following ways".
   - Please read the listed options once. If synthetic voices are one of them, answer **Yes** from Tập 25 on.
   - A wrong "No" is a worse YPP risk than an honest "Yes".
2. **The rotation in §4–5.** OK as is, or move any axis?
3. **Tập 24 title (scheduled 06/12).** It is the 5th "POV:" title in a row. Option: rename it to "Who keeps putting the ice tray back empty? #shorts" (the burned-in line stays). Or leave it.
4. **Channel About text.** Add one line: "An original animated series, written and directed by [owner]: one small everyday problem per episode." It shows reviewers the human hand.

## Sources
- [YouTube Help: channel monetization policies](https://support.google.com/youtube/answer/1311392)
- [TechCrunch, 2025-07-09: crackdown on mass-produced and repetitive videos](https://techcrunch.com/2025/07/09/youtube-prepares-crackdown-on-mass-produced-and-repetitive-videos-as-concern-over-ai-slop-grows)
- [TechCrunch, 2026-07-20: YouTube clarifies policies around AI slop](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- [youtube-agent-skill (MIT)](https://github.com/jakeschincariol/youtube-agent-skill)

## 7. Owner answers (2026-12-04) and what was done
Owner: "1. khai yes · 2. tự chỉnh đi · 3. đổi tiêu đề · 4. có".

1. **AI use: stays "No", on the evidence.**
   - Owner's rule is to declare Yes when a listed case applies.
   - Studio lists exactly 4 cases: making a real person appear to say or do something; altering footage of a real event or place; generating a realistic-looking scene; AI music that is the main focus of the video.
   - ElevenLabs voices for cartoon characters fit none of the 4, and the background music is not the focus. So "No" is the truthful answer, and a "Yes" would add a wrong "altered or synthetic" label.
   - **Rule:** answer Yes the day an episode hits one of the 4 cases (e.g. a realistic photo background, a real person's voice, or an AI song as the joke). Check this on every upload.
2. **Rotation.** The §4 limits and the §5 plan are adopted as written. One adjustment: Tập 24 now has a question title, so Tập 28's question title is the 2nd in 5 (allowed).
3. **Tập 24 renamed** in Studio to "Who keeps putting the ice tray back empty? #shorts". Checked after a reload.
4. **About text published:** "An original animated series, written and directed by one creator. Every episode starts from a real everyday problem and tells its own story, with a different neighbour from the building stepping in." Also "New shorts every week" → "New shorts most days".
   - Promise to keep: neighbours (Nana, Penny) must actually lead episodes, per §5.
