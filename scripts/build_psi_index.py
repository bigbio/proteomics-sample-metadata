#!/usr/bin/env python3
"""Write index pages for the published PDFs of the specification.

Usage: python3 scripts/build_psi_index.py <site>/psi-document

Writes psi-document/index.html, listing the versions, and an index.html in
each version folder. A version folder's table comes from its README.md when
there is one; otherwise every PDF or DOCX in the folder is listed.
"""

import html
import re
import sys
from pathlib import Path

LINK = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")


def inline(text: str) -> str:
    """Escape text and turn Markdown links into HTML links."""
    out, last = [], 0
    for m in LINK.finditer(text):
        out.append(html.escape(text[last : m.start()]))
        out.append(f'<a href="{html.escape(m.group(2))}">{html.escape(m.group(1))}</a>')
        last = m.end()
    out.append(html.escape(text[last:]))
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", "".join(out))


def page(title: str, css: str, body: str) -> str:
    """Return a complete HTML page with the site stylesheet."""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{html.escape(title)} - SDRF-Proteomics</title>
    <link rel="stylesheet" href="{css}">
    <style>
        .psi-index {{ max-width: 960px; margin: 0 auto; padding: 2rem 1.5rem; }}
        .psi-index table {{ width: 100%; border-collapse: collapse; margin: 1.5rem 0; }}
        .psi-index th, .psi-index td {{ text-align: left; padding: 0.5rem 0.75rem; border-bottom: 1px solid #e4e4e7; }}
    </style>
</head>
<body>
<main class="psi-index">
{body}
</main>
</body>
</html>
"""


def readme_table(readme: Path) -> tuple[list[list[str]], list[str]]:
    """Return the table rows and the other paragraphs of a version's README.md."""
    rows, notes = [], []
    for line in readme.read_text(encoding="utf-8").splitlines():
        if line.startswith("|"):
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if not set(cells[0]) <= set("-: "):
                rows.append(cells)
        elif line.strip() and not line.startswith("#"):
            notes.append(line.strip())
    return rows, notes


def file_table(folder: Path) -> list[list[str]]:
    """Return a one-column table of the PDF and DOCX files in a folder."""
    files = sorted(
        p for p in folder.rglob("*") if p.suffix.lower() in {".pdf", ".docx"}
    )
    return [["File"]] + [
        [f"[{p.name}]({p.relative_to(folder).as_posix()})"] for p in files
    ]


def version_page(folder: Path) -> str:
    """Return the index page of one version folder."""
    readme = folder / "README.md"
    rows, notes = readme_table(readme) if readme.exists() else (file_table(folder), [])
    head = "".join(f"<th>{inline(c)}</th>" for c in rows[0])
    body_rows = "\n".join(
        "<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows[1:]
    )
    paragraphs = "".join(f"<p>{inline(n)}</p>" for n in notes)
    title = f"SDRF-Proteomics {folder.name}"
    body = f"""<p><a href="../index.html">All versions</a> · <a href="../../index.html">SDRF-Proteomics home</a></p>
<h1>{html.escape(title)}</h1>
<table><thead><tr>{head}</tr></thead><tbody>
{body_rows}
</tbody></table>
{paragraphs}"""
    return page(title, "../../css/style.css", body)


def version_key(name: str) -> tuple:
    """Return the sort key of a folder name such as v2.0.0."""
    return tuple(
        int(x) if x.isdigit() else 0 for x in re.split(r"[.\-]", name.lstrip("v"))
    )


def main() -> None:
    """Write the index pages under the folder given on the command line."""
    root = Path(sys.argv[1])
    versions = sorted(
        (d for d in root.iterdir() if d.is_dir() and d.name.startswith("v")),
        key=lambda d: version_key(d.name),
        reverse=True,
    )
    for folder in versions:
        (folder / "index.html").write_text(version_page(folder), encoding="utf-8")
    items = "\n".join(
        f'<li><a href="{d.name}/index.html">SDRF-Proteomics {html.escape(d.name)}</a></li>'
        for d in versions
    )
    body = f"""<p><a href="../index.html">SDRF-Proteomics home</a></p>
<h1>SDRF-Proteomics specification documents</h1>
<p>The PDF documents of each released version of the specification.</p>
<ul>
{items}
</ul>"""
    (root / "index.html").write_text(
        page("Specification documents", "../css/style.css", body), encoding="utf-8"
    )
    print(f"Wrote index pages for {len(versions)} versions in {root}")


if __name__ == "__main__":
    main()
