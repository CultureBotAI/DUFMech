"""Content on the family detail page, ordered identically on static and enhanced listings."""

from __future__ import annotations

from html import escape

from dufmech.claw_facets.facets import STATES, Facets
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


def static_content(vectors: set[str]) -> tuple[dict[str, str], str]:
    """Reuse accessible descriptions on each bounded static catalogue page."""
    strips, descriptions = {}, []
    for index, vector in enumerate(sorted(vectors)):
        identifier = f"fv{index}"
        cells, labels = [], []
        for feature, code in zip(PROFILE["features"], vector, strict=True):
            state, mark, label = STATES[code]
            # Missing uses the component's default border; the other states add styling.
            attribute = "" if code == "-" else f" data-state={state}"
            cells.append(f'<span{attribute}>{escape(mark + feature["short"])}</span>')
            labels.append(f'{feature["label"]}: {label}')
        strips[vector] = (f'<span class=mech-content-strip role=img aria-labelledby={identifier}>'
                          + "".join(cells) + "</span>")
        descriptions.append(f'<span id={identifier} hidden>{escape(". ".join(labels))}</span>')
    return strips, "".join(descriptions)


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
