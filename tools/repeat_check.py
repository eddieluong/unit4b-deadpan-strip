#!/usr/bin/env python3
"""repeat_check.py - flag a new episode that looks too much like the last ones (YPP "repetitive content").

    python3 tools/repeat_check.py --title "Who keeps putting the ice tray back empty?" \
        --thumb "IT WAS ME" --punch "silent: the tray cracks" --cast "Nana, Steve" \
        --format "sweet face, dark line" --setting lobby --topic "neighbour borrows sugar" \
        --desc "Nana borrowed one cup of sugar in 1987. Steve is still paying it back."

Reads episodes/BANK.md and episodes/*/release/metadata.md. Rules live in channel/YPP-VARIETY.md.
Title/thumbnail lint idea adapted from github.com/jakeschincariol/youtube-agent-skill (MIT, title.py).
"""
import argparse, glob, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
STOP = set("the a an of for to in on and or is are with your you my i this that it how what why "
           "his he him at by from up out so just".split())
WINDOW = 5


def words(t):
    return {w for w in re.findall(r"[a-z0-9']+", t.lower()) if w not in STOP and len(w) > 2}


def bank_rows():
    rows = []
    for line in (ROOT / "episodes/BANK.md").read_text().splitlines():
        c = [x.strip() for x in line.split("|")]
        if len(c) > 8 and c[1].isdigit():
            rows.append({"n": int(c[1]), "name": c[2], "setup": c[3], "punch": c[4],
                         "devices": c[5], "cast": c[6], "topic": c[7]})
    return sorted(rows, key=lambda r: r["n"])


def published_titles():
    out = []
    for f in sorted(glob.glob(str(ROOT / "episodes/*/release/metadata.md"))):
        m = re.search(r"(POV:[^`|\n]*#shorts|I [^`|\n]*#shorts|[A-Z\"“][^`|\n]{5,60}#shorts)", Path(f).read_text())
        if m:
            out.append(m.group(1).strip())
    return out


def title_shape(t):
    t = t.strip().strip('"“')
    if t.lower().startswith("pov"): return "POV"
    if re.match(r"(i|my|i'm|i've)\b", t, re.I): return "first-person"
    if t.rstrip(" #shorts").endswith("?"): return "question"
    if re.match(r"^\W*[\"“]", t): return "quote"
    return "statement"


def punch_shape(p):
    p = p.lower()
    if p.startswith("silent") or "no line" in p: return "silent visual"
    if "v.o." in p or "narrator" in p: return "narrator reframe"
    if "flat" in p or "…" in p[:80]: return "flat one-liner"
    return "other"


def main():
    a = argparse.ArgumentParser()
    for k in ("title", "thumb", "punch", "cast", "format", "setting", "topic", "desc"):
        a.add_argument("--" + k, default="")
    a = a.parse_args()
    rows, titles = bank_rows(), published_titles()
    last = rows[-WINDOW:]
    fails, warns, oks = [], [], []

    if a.title:
        shapes = [title_shape(t) for t in titles[-(WINDOW - 1):]] + [title_shape(a.title)]
        n = shapes.count(title_shape(a.title))
        (fails if n > 2 else oks).append(f"title shape '{title_shape(a.title)}': {n} of the last {len(shapes)} (max 2)")
        if len(a.title) > 50: warns.append(f"title {len(a.title)} chars (house rule <= 50)")
        if a.thumb:
            shared = words(a.title) & words(a.thumb)
            (warns if shared else oks).append(
                f"thumbnail repeats the title on {', '.join(sorted(shared))}" if shared else "thumbnail says what the title does not")
            if len(a.thumb.split()) > 3: warns.append("thumbnail has more than 3 words")

    if a.punch:
        ps = [punch_shape(r["punch"]) for r in last[-2:]] + [punch_shape(a.punch)]
        if len(set(ps)) == 1: fails.append(f"punch '{ps[-1]}' 3 in a row")
        flat = sum(punch_shape(r["punch"]) == "flat one-liner" for r in last[-(WINDOW - 1):]) + (ps[-1] == "flat one-liner")
        # judged on the new episode only, so an old streak does not block a different punch
        (fails if flat > 2 and ps[-1] == "flat one-liner" else oks).append(
            f"flat one-liner punches: {flat} of the last {WINDOW} (max 2)")

    if a.cast:
        lead = a.cast.split(",")[0].strip().lower()
        same = sum(r["cast"].lower().startswith(lead) for r in last)
        snug = sum("snuggles (v.o.)" in r["cast"].lower() for r in last) + ("snuggles" in a.cast.lower())
        (fails if same >= WINDOW else oks).append(f"lead '{lead}' led {same} of the last {WINDOW}")
        (warns if snug > 3 and "snuggles" in a.cast.lower() else oks).append(f"Snuggles V.O.: {snug} of the last {WINDOW + 1}")

    if a.format:
        hits = sum(a.format.lower() in r["devices"].lower() for r in last)
        (fails if hits >= 2 else oks).append(f"format '{a.format}' used {hits} times in the last {WINDOW}")

    if a.topic:
        tw = words(a.topic)
        best = max(rows, key=lambda r: len(tw & words(r["topic"] + " " + r["name"])) / (len(tw) or 1))
        ov = len(tw & words(best["topic"] + " " + best["name"])) / (len(tw) or 1)
        (fails if ov >= 0.5 else oks).append(f"closest BANK topic: #{best['n']} {best['name']} ({ov:.0%} word overlap)")

    if a.desc:
        if re.search(r"who in your house", a.desc, re.I): fails.append("description reuses 'Who in YOUR house…'")
        if a.desc.lower().startswith("pov"): warns.append("description opens with 'POV' again")

    for tag, items in (("FAIL", fails), ("WARN", warns), ("ok  ", oks)):
        for m in items:
            print(f"  {tag}  {m}")
    print("\n  verdict:", "CHANGE IT" if fails else "PASS")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
