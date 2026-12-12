"""Content on the family detail page, ordered identically on static and enhanced listings."""

from __future__ import annotations

from dufmech.claw_facets.facets import Facets
from dufmech.site_data import IPR_RE, has_description_citation

PROFILE = {
    "version": 1,
    "features": [
        {"key": "citation", "short": "Ref", "label": "Citation in description"},
        {"key": "interpro", "short": "IPR", "label": "Integrated InterPro entry"},
        {"key": "example", "short": "Ex", "label": "Cross-Mech example"},
    ],
}
FACETS = Facets(PROFILE)


def family_content(row: dict, *, scan_supplied: bool) -> str:
    """A source citation marker or PMID, an integrated entry, and a non-identity record match."""
    citation = has_description_citation(row["description"])
    interpro = IPR_RE.fullmatch(row["interpro_id"])
    summary = row["cross_mech"]
    example = "?"
    if any(summary["records_by_mech"].values()):
        example = "+"
    elif scan_supplied and summary.get("scanned") is True:
        example = "-"
    return ("+" if citation else "-") + ("+" if interpro else "-") + example
