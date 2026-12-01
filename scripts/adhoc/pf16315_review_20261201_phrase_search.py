# Purpose: calibrated Europe PMC indexed-phrase presence checks for retained 2018 BtCDH quotations, with true/false/mutated controls.
# Inputs: hard-coded queries sent anonymously to the Europe PMC REST search endpoint (no credentials, no contact parameter).
# Outputs: printed match, context or hitCount lines only; nothing is written to the repository.
# Issue/PR: #465, #483 (PF16315 review 20261201T053530Z-pf16315-independent-publication-review).
# Date: 2026-12-01. Written by a Claude Opus 5.5 review subagent; retained unchanged below this header.
"""Europe PMC indexed-phrase presence check.

Usage: python3 -I phrase_search.py
Prints hitCount for each (label, query). Anonymous; no contact parameter.
"""

import json
import urllib.parse
import urllib.request

BASE = "https://www.ebi.ac.uk/europepmc/webservices/rest/search"

QUERIES = [
    # Calibration on an article whose XML we hold (body-only sentences).
    ("CAL-2020-true", 'PMCID:PMC6994673 AND "indicating the enzyme has at least eight subsites"'),
    ("CAL-2020-false", 'PMCID:PMC6994673 AND "indicating the enzyme has at least nine subsites"'),
    # The four unverified 2018 body quotations.
    ("2018-pk", 'PMCID:PMC6240882 AND "degradation of BtCDH L and BtCDH H in PK-treated but not control cells"'),
    ("2018-smear", 'PMCID:PMC6240882 AND "extensive degradation of both CSA and CSC by the WT strain"'),
    ("2018-knockout", 'PMCID:PMC6240882 AND "significantly reduced in the knockout strain especially for the CSA substrate"'),
    ("2018-discussion", 'PMCID:PMC6240882 AND "suggesting the presence of other unknown surface CS-degrading enzymes"'),
    # Extra 2018 lines retained in the cache.
    ("2018-growth", 'PMCID:PMC6240882 AND "grew at a very similar rates on various substrates"'),
    ("2018-cloning", 'PMCID:PMC6240882 AND "lacking the N-terminal lipoprotein signal sequence"'),
    ("2018-duf4955", 'PMCID:PMC6240882 AND "DUF4955 domain whose function is unknown"'),
    ("2018-immuno", 'PMCID:PMC6240882 AND "confirmed through immunofluorescence assays using anti-BtCDH antibodies"'),
    # Absence probes for my own claims.
    ("2018-complement", "PMCID:PMC6240882 AND complement*"),
    ("2018-periplasm", "PMCID:PMC6240882 AND periplasm*"),
    ("2018-any", "PMCID:PMC6240882"),
    ("2018-negctl", 'PMCID:PMC6240882 AND "degradation of BtCDH L and BtCDH H in PK-treated but not treated cells"'),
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
            print("%s\thitCount=%s" % (label, run(q)))
        except Exception as exc:  # noqa: BLE001
            print("%s\tERROR %s" % (label, exc))


if __name__ == "__main__":
    main()
