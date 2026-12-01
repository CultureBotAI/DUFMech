# Purpose: check that each retained PF16315 evidence snippet occurs verbatim in a downloaded Europe PMC full-text XML (used for PMC6994673) and print its surrounding context.
# Inputs: argv: path to the full-text XML, path to a snippet list file, optional context width.
# Outputs: printed match, context or hitCount lines only; nothing is written to the repository.
# Issue/PR: #465, #483 (PF16315 review 20261201T053530Z-pf16315-independent-publication-review).
# Date: 2026-12-01. Written by a Claude Opus 5.5 review subagent; retained unchanged below this header.
"""Check that evidence snippets occur verbatim in a JATS full-text XML (untrusted data).

Usage: python3 -I verify_snippets.py <xml> <snippets.txt> [context_chars]
snippets.txt: one snippet per line. Prints FOUND/MISSING with surrounding context
and section title. Whitespace is normalised to single spaces for matching only.
"""

import re
import sys
import xml.etree.ElementTree as ET


def norm(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def section_texts(root):
    out = []
    for sec in root.iter("sec"):
        title = sec.find("title")
        t = norm("".join(title.itertext())) if title is not None else ""
        paras = [norm("".join(p.itertext())) for p in sec.findall("p")]
        if paras:
            out.append((t, " ".join(paras)))
    ab = root.find(".//abstract")
    if ab is not None:
        out.insert(0, ("Abstract", norm("".join(ab.itertext()))))
    return out


def main():
    xml_path, snip_path = sys.argv[1], sys.argv[2]
    ctx = int(sys.argv[3]) if len(sys.argv) > 3 else 300
    root = ET.parse(xml_path).getroot()
    secs = section_texts(root)
    full = norm("".join(root.itertext()))
    with open(snip_path, encoding="utf-8") as fh:
        snippets = [norm(line) for line in fh if line.strip()]
    for s in snippets:
        hit = None
        for title, text in secs:
            i = text.find(s)
            if i >= 0:
                hit = (title, text[max(0, i - ctx): i + len(s) + ctx])
                break
        if hit:
            print("FOUND in section [%s]: %s" % (hit[0], s[:80]))
            print("  CONTEXT: ...%s..." % hit[1])
        elif s in full:
            print("FOUND (not in a titled sec): %s" % s[:80])
        else:
            print("MISSING: %s" % s)
        print()


if __name__ == "__main__":
    main()
