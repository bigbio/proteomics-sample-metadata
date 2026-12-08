#!/usr/bin/env python3
"""Generate the term table of site/sdrf-terms.html from TERMS.tsv and the template YAMLs.

Usage:
    python3 scripts/build_terms_page.py <sdrf-templates-dir> <TERMS.tsv> <sdrf-terms.html>

TERMS.tsv gives the terms, their ontology accessions, usage and values. The requirement level
and the repeatable (cardinality: multiple) columns come from the resolved templates: a term is
shown with the highest level any template gives it. The factor value rows and the spec links
already in the page are kept.
"""

from __future__ import annotations

import csv
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from resolve_templates import resolve_all  # noqa: E402

LEVELS = {"optional": 0, "recommended": 1, "required": 2}
DATA_RE = re.compile(r"(        const data = \[\n).*?(\n        \];)", re.S)
USAGE_RE = re.compile(r'(<option value="">All Templates</option>\n).*?(\n *</select>)', re.S)
MULTIPLE_RE = re.compile(r"(const MULTIPLE_CARDINALITY = new Set\(\[\n).*?(\n        \]\);)", re.S)
ROW_RE = re.compile(r"^\s*(\{term: .*\}),?\s*$", re.M)
# One `key: value` pair of a row; values are JSON strings or booleans, so text such as
# ", examples: " inside a string is never read as a key.
FIELD_RE = re.compile(r'([a-z_]+): ("(?:[^"\\]|\\.)*"|true|false)')


def _js_object(row: dict) -> str:
    return "{" + ", ".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in row.items()) + "}"


def _existing_rows(html: str) -> list[dict]:
    """Rows of the current page, parsed from their JavaScript object literals."""
    rows = []
    for literal in ROW_RE.findall(DATA_RE.search(html).group(0)):
        rows.append({key: json.loads(value) for key, value in FIELD_RE.findall(literal)})
    return rows


def build(templates_dir: Path, terms_file: Path, page: Path) -> int:
    resolved = resolve_all(templates_dir)
    level: dict[str, str] = {}
    multiple: set[str] = set()
    for tpl in resolved.values():
        for col in tpl["all_columns"]:
            name, req = col["name"], col.get("requirement", "optional")
            if LEVELS.get(req, 0) >= LEVELS.get(level.get(name, "optional"), 0):
                level[name] = req
            if col.get("cardinality") == "multiple":
                multiple.add(name)

    html = page.read_text()
    old = _existing_rows(html)
    spec_links = {(r["type"], r["term"]): r["spec_link"] for r in old if r.get("spec_link")}

    rows = []
    for t in csv.DictReader(terms_file.open(), delimiter="\t"):
        page_type = "other" if t["type"] == "anchor column" else t["type"]
        header = t["term"] if page_type == "other" else f"{t['type']}[{t['term']}]"
        row = {
            "term": t["term"],
            "type": page_type,
            "requirement": level.get(header, "optional"),
            "ontology_term_accession": t["ontology_term_accession"],
            "usage": t["usage"],
            "values": t["values"],
            "description": t["description"],
            "allow_not_available": t["allow_not_available"] == "true",
            "allow_not_applicable": t["allow_not_applicable"] == "true",
        }
        if (page_type, t["term"]) in spec_links:
            row["spec_link"] = spec_links[(page_type, t["term"])]
        rows.append(row)
    rows += [r for r in old if r["type"] == "factor value"]

    data = ",\n".join(f"            {_js_object(r)}" for r in rows)
    html = DATA_RE.sub(lambda m: m.group(1) + data + m.group(2), html, count=1)

    options = "\n".join(
        f'                        <option value="{n}">{n}</option>'
        for n in sorted(n for n, t in resolved.items() if t.get("layer"))
    )
    html = USAGE_RE.sub(lambda m: m.group(1) + options + m.group(2), html, count=1)

    names = ",\n".join(f"            '{n}'" for n in sorted(multiple))
    html = MULTIPLE_RE.sub(lambda m: m.group(1) + names + m.group(2), html, count=1)

    page.write_text(html)
    return len(rows)


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    n = build(Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3]))
    print(f"Wrote {n} terms to {sys.argv[3]}")
