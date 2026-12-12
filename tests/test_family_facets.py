"""The offline family catalogue exposes the content readers can open on its detail page."""

from pathlib import Path

import pytest

from dufmech.claw_facets.facets import verify
from dufmech.family_facets import family_content


def test_vendored_record_facets_match_pinned_release():
    assets = Path(__file__).resolve().parents[1] / "src" / "dufmech" / "claw_facets"
    verify(assets)


@pytest.mark.parametrize(("description", "expected"), [
    ("An InterPro citation [[cite:PUB123]].", "+"),
    ("Local reference PMID:123.", "+"),
    ("No reference [cite:PUBabc].", "-"),
    ("Unrelated URL https://example.org/PMID:123", "-"),
])
def test_description_citation_matches_linked_markup(description, expected):
    row = {"description": description, "interpro_id": "IPR000001",
           "cross_mech": {"scanned": False, "records_by_mech": {}, "protein_traits_record": True}}
    assert family_content(row, scan_supplied=True) == expected + "+?"


def test_example_scan_distinguishes_unknown_empty_and_documented_match():
    summary = {"records_by_mech": {}, "scanned": True, "protein_traits_record": True}
    row = {"description": "", "interpro_id": "", "cross_mech": summary}
    assert family_content(row, scan_supplied=False) == "--?"
    assert family_content(row, scan_supplied=True) == "---"
    summary["records_by_mech"] = {"FixtureMech": 1}
    assert family_content(row, scan_supplied=True) == "--+"
