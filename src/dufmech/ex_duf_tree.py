"""Add the ex-DUF browser to the generated site using its existing family catalogue."""

from pathlib import Path
from string import Template

from dufmech.report import ReportError

ASSETS = Path(__file__).with_name("mech_tree")


def add_ex_duf_tree(artifacts: dict[str, str]) -> None:
    category = "category/ex_duf.html"
    if category not in artifacts:
        return
    assets = {
        "license": "LICENSE-CODE", "style": "mech-tree.css", "viewer": "mech-tree.js",
        "portable": "portable-adapter.js", "adapter": "ex-duf-adapter.js",
    }
    template = Template((ASSETS / "ex-duf.html").read_text(encoding="utf-8"))
    artifacts["ex-duf-tree.html"] = template.substitute({
        key: (ASSETS / name).read_text(encoding="utf-8") for key, name in assets.items()
    })
    for page in ("index.html", "categories.html", category):
        before, heading_end, after = artifacts[page].partition("</h1>")
        if not heading_end:
            raise ReportError(f"missing page heading for ex-DUF tree navigation: {page}")
        root = "../" if page == category else ""
        link = f'<p><a href="{root}ex-duf-tree.html">Explore the ex-DUF family tree</a></p>'
        artifacts[page] = before + heading_end + link + after
