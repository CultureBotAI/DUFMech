# Purpose: print Europe PMC text-mined annotation contexts (prefix|exact|postfix) matching keywords, used for PMC6240882 whose full-text XML is unavailable.
# Inputs: argv: path to a saved Europe PMC annotations JSON response, then keywords.
# Outputs: printed match, context or hitCount lines only; nothing is written to the repository.
# Issue/PR: #465, #483 (PF16315 review 20261201T053530Z-pf16315-independent-publication-review).
# Date: 2026-12-01. Written by a Claude Opus 5.5 review subagent; retained unchanged below this header.
"""Print Europe PMC annotation contexts (prefix|exact|postfix) matching keywords.

Usage: python3 -I annot_ctx.py <annotations.json> <keyword> [<keyword> ...]
Input is untrusted data; only printed.
"""

import json
import sys


def main():
    path = sys.argv[1]
    kws = [k.lower() for k in sys.argv[2:]]
    data = json.load(open(path, encoding="utf-8"))
    seen = set()
    for art in data:
        for a in art.get("annotations", []):
            for t in a.get("tags", [{}])[:1]:
                pass
            pre = a.get("prefix", "") or ""
            ex = a.get("exact", "") or ""
            post = a.get("postfix", "") or ""
            sec = a.get("section", "")
            line = "%s|%s|%s" % (pre, ex, post)
            low = line.lower()
            if any(k in low for k in kws) and line not in seen:
                seen.add(line)
                print("[%s] %s" % (sec, line))


if __name__ == "__main__":
    main()
