"""Add the ex-DUF browser to the generated site using its existing family catalogue."""

from pathlib import Path
from string import Template

from dufmech.report import ReportError

ASSETS = Path(__file__).with_name("mech_tree")


def add_family_trees(artifacts: dict[str, str]) -> None:
    category = "category/ex_duf.html"
    assets = {
        "license": "LICENSE-CODE", "style": "mech-tree.css", "viewer": "mech-tree.js",
        "portable": "portable-adapter.js", "adapter": "ex-duf-adapter.js",
    }
    template = Template((ASSETS / "ex-duf.html").read_text(encoding="utf-8"))
    shared = {
        key: (ASSETS / name).read_text(encoding="utf-8") for key, name in assets.items()
    }
    artifacts["family-tree.html"] = template.substitute(
        shared, title="Family tree", seed="", list_url="index.html", list_label="All families",
        intro="Browse all DUFMech families by seed classification and curation status. Open a family for its native record and any integrated InterPro entry.",
    )
    if category in artifacts:
        artifacts["ex-duf-tree.html"] = template.substitute(
            shared, title="Ex-DUF family tree", seed="EX_DUF", list_url=category, list_label="Ex-DUF family list",
            intro="Browse families that Pfam renamed from a DUF or UPF name, grouped by curation status. Open a family for its DUFMech record and any integrated InterPro entry.",
        )
    entry_pages = ["index.html", "categories.html"]
    if category in artifacts:
        entry_pages.append(category)
    for page in entry_pages:
        before, heading_end, after = artifacts[page].partition("</h1>")
        if not heading_end:
            raise ReportError(f"missing page heading for ex-DUF tree navigation: {page}")
        root = "../" if page.startswith("category/") else ""
        link = f'<p><a href="{root}family-tree.html">Explore the full family tree</a></p>'
        if category in artifacts and page in ("index.html", "categories.html", category):
            link += f'<p><a href="{root}ex-duf-tree.html">Explore the ex-DUF family tree</a></p>'
        artifacts[page] = before + heading_end + link + after
