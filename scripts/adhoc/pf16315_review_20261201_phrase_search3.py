# Purpose: third Europe PMC indexed-phrase probe set (limit-product and digestion wording).
# Inputs: hard-coded queries sent anonymously to the Europe PMC REST search endpoint.
# Outputs: printed match, context or hitCount lines only; nothing is written to the repository.
# Issue/PR: #465, #483 (PF16315 review 20261201T053530Z-pf16315-independent-publication-review).
# Date: 2026-12-01. Written by a Claude Opus 5.5 review subagent; retained unchanged below this header.
"""Third Europe PMC indexed-phrase probe set."""

import json
import urllib.parse
import urllib.request

BASE = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"

QUERIES = [
    ("full-pk", 'PMCID:PMC6240882 AND "showed degradation of BtCDHL and BtCDHH in PK-treated but not control cells"'),
    ("limit-product", 'PMCID:PMC6240882 AND "limit product"'),
    ("longer-digestion", 'PMCID:PMC6240882 AND "longer digestion"'),
    ("prolonged", 'PMCID:PMC6240882 AND "prolonged incubation"'),
    ("end-products", 'PMCID:PMC6240882 AND "as end products"'),
]


def run(query):
    url = BASE + "?" + urllib.parse.urlencode(
        {"query": query, "format": "json", "resultType": "lite", "pageSize": "1"}
    )
    with urllib.request.urlopen(url, timeout=90) as fh:
        return json.load(fh).get("hitCount")


def main():
    for label, q in QUERIES:
        try:
            print("%s\thitCount=%s" % (label, run(q)))
        except Exception as exc:  # noqa: BLE001
            print("%s\tERROR %s" % (label, exc))


if __name__ == "__main__":
    main()
