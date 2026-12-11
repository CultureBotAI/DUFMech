"""Check issue 391's Pages refresh against the old site's manifest (2026-12-10).

Inputs are the original and refreshed pages/ directories. Print a count of changed
artifacts and raise on alterations outside the four diagrams, their styles, and
the renderer's build fingerprints. Both sites must have complete file manifests.
"""

import argparse
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

DIAGRAMS = {"families/PF01207.html": 2, "families/PF01940.html": 2}


def check_refresh(before: Path, after: Path) -> None:
    expected, actual = [json.loads((p / "site-files.json").read_bytes()) for p in (before, after)]
    if expected.keys() != actual.keys():
        raise ValueError("Site inventories differ")
    changed = {name for name in actual if expected[name] != actual[name]}
    if not (changed >= {*DIAGRAMS, "index.json", "style.css"}):
        raise ValueError("Expected diagram, stylesheet or index updates missing")
    for name, digest in actual.items():
        if hashlib.sha256((after / name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"Refreshed artifact differs from manifest: {name}")
    old_index, new_index = [json.loads((p / "index.json").read_bytes()) for p in (before, after)]
    old_build, new_build = [index["provenance"].pop("build_id").encode() for index in (old_index, new_index)]
    old_renderer, new_renderer = [index["provenance"].pop("renderer_sha256") for index in (old_index, new_index)]
    if old_index != new_index or old_build == new_build or old_renderer == new_renderer:
        raise ValueError("Catalogue provenance or data changed unexpectedly")
    counts = Counter()
    for name in sorted(changed):
        old, new = [(p / name).read_bytes() for p in (before, after)]
        if hashlib.sha256(old).hexdigest() != expected[name]:
            raise ValueError(f"Original artifact differs from manifest: {name}")
        if name == "style.css":
            if new != Path("src/dufmech/site.css").read_bytes():
                raise ValueError("Generated stylesheet differs from its source")
        elif name.endswith(".html"):
            if name in DIAGRAMS:
                new, removed = re.subn(rb'<figure class="causal-diagram">.*?</figure>', b"", new, flags=re.DOTALL)
                if removed != DIAGRAMS[name]:
                    raise ValueError(f"Unexpected figure count in {name}")
            if old != new.replace(new_build, old_build):
                raise ValueError(f"Unexpected page content change in {name}")
        elif name != "index.json":
            raise ValueError(f"Unexpected changed file: {name}")
        counts[Path(name).suffix] += 1
    print(f"{len(actual):,} manifest entries. Changed artifacts {dict(counts)}. "
          f"Verified {sum(DIAGRAMS.values())} diagrams across {len(DIAGRAMS)} families.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before", type=Path)
    parser.add_argument("after", type=Path)
    args = parser.parse_args()
    check_refresh(args.before, args.after)
