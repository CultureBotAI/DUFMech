# Purpose: second Europe PMC indexed-phrase probe set (alternative tokenisation of the PK-treated quotation).
# Inputs: hard-coded queries sent anonymously to the Europe PMC REST search endpoint.
# Outputs: printed match, context or hitCount lines only; nothing is written to the repository.
# Issue/PR: #465, #483 (PF16315 review 20261201T053530Z-pf16315-independent-publication-review).
# Date: 2026-12-01. Written by a Claude Opus 5.5 review subagent; retained unchanged below this header.
"""Second Europe PMC indexed-phrase probe set for the PK-treated quotation."""

import json
import urllib.parse
import urllib.request

BASE = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"

QUERIES = [
    ("a", 'PMCID:PMC6240882 AND "The results showed degradation of BtCDH"'),
    ("b", 'PMCID:PMC6240882 AND "in PK-treated but not control cells"'),
    ("c", 'PMCID:PMC6240882 AND "PK-treated but not control cells"'),
    ("d", 'PMCID:PMC6240882 AND "BtCDH L and BtCDH H"'),
    ("e", 'PMCID:PMC6240882 AND "BtCDHL and BtCDHH"'),
    ("f", 'PMCID:PMC6240882 AND "degradation of BtCDH L"'),
    ("g", 'PMCID:PMC6240882 AND "PK-treated"'),
    ("h", 'PMCID:PMC6240882 AND "but not control cells"'),
    ("i", 'PMCID:PMC6240882 AND "The results showed degradation"'),
    ("j", 'PMCID:PMC6240882 AND "periplasmic"'),
    ("k", 'PMCID:PMC6240882 AND "BtCDH H in PK-treated"'),
    ("l", 'PMCID:PMC6240882 AND "showed degradation of BtCDH L and BtCDH H"'),
    ("m", 'PMCID:PMC6240882 AND "limit products"'),
    ("n", 'PMCID:PMC6240882 AND "longer incubation"'),
]


def run(query):
    url = BASE + "?" + urllib.parse.urlencode(
        {"query": query, "format": "json", "resultType": "lite", "pageSize": "1"}
    )
    with urllib.request.urlopen(url, timeout=60) as fh:
        return json.load(fh).get("hitCount")


def main():
    for label, q in QUERIES:
        try:
            print("%s\t%s\thitCount=%s" % (label, q[26:], run(q)))
        except Exception as exc:  # noqa: BLE001
            print("%s\tERROR %s" % (label, exc))


if __name__ == "__main__":
    main()
