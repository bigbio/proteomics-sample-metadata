#!/usr/bin/env python3
"""Generate the AsciiDoc template definitions, catalogue and authors from the YAML templates.

Reads all YAML templates from sdrf-templates/ and writes the "Template Definitions"
section into TEMPLATES.adoc (supplement S1) between its AUTO-GENERATED markers, and
the template catalogue and authors into README.adoc.

Usage:
    python scripts/generate_templates_appendix.py [--templates-dir PATH] [--readme PATH] [--definitions PATH]
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

# Add scripts dir to path so we can import resolve_templates
sys.path.insert(0, str(Path(__file__).parent))

import yaml
from resolve_templates import load_manifest, load_template_yaml, resolve_template

# Marker used to identify the injected section
MARKER_START = "// AUTO-GENERATED: Template Definitions (do not edit below this line)"
MARKER_END = "// AUTO-GENERATED: End of Template Definitions"

# Template catalogue (Templates section) and authors (from sdrf-proteomics/authors.yaml).
# These blocks must already exist in README.adoc; their content is replaced on each run.
CATALOGUE_START = "// AUTO-GENERATED: Template Catalogue (do not edit below this line)"
CATALOGUE_END = "// AUTO-GENERATED: End of Template Catalogue"
AUTHORS_START = "// AUTO-GENERATED: Authors from authors.yaml (do not edit below this line)"
AUTHORS_END = "// AUTO-GENERATED: End of Authors"

TEMPLATES_REPO = "https://github.com/bigbio/sdrf-templates"
# Full author lists, as GitHub renders the specification
FULL_AUTHORS_URL = "https://github.com/bigbio/proteomics-sample-metadata/blob/master/sdrf-proteomics/README.adoc#authors"

# Layers in catalogue order; templates without a layer are the core building blocks.
LAYER_TITLES: list[tuple[str | None, str]] = [
    ("technology", "Technology templates"),
    ("sample", "Sample templates"),
    ("experiment", "Experiment templates"),
    (None, "Core templates (inherited, not used directly)"),
]

# Ordered template groups for the appendix
TEMPLATE_ORDER: list[list[str]] = [
    # Infrastructure
    ["base", "sample-metadata"],
    # Technology
    ["ms-proteomics", "affinity-proteomics"],
    # Sample (organism)
    ["human", "vertebrates", "invertebrates", "plants"],
    # Sample (study type)
    ["clinical-metadata", "oncology-metadata"],
    # Experiment (MS)
    [
        "dia-acquisition",
        "single-cell",
        "immunopeptidomics",
        "crosslinking",
        "top-down",
        "targeted-proteomics",
        "cell-lines",
    ],
    # Experiment (affinity)
    ["olink", "somascan"],
    # Metaproteomics branch
    ["metaproteomics", "human-gut", "soil", "water"],
    # Metabolomics
    ["ms-metabolomics", "lc-ms-metabolomics", "gc-ms-metabolomics"],
]


def _escape_adoc(text: str) -> str:
    """Escape special AsciiDoc characters in table cells."""
    return text.replace("|", "\\|")


def _summarize_validators(validators: list[dict[str, Any]]) -> str:
    """Produce a short human-readable summary of column validators."""
    if not validators:
        return ""

    parts: list[str] = []
    for v in validators:
        vname = v.get("validator_name", "")
        params = v.get("params") or {}

        if vname == "ontology":
            ontologies = params.get("ontologies", [])
            parts.append(f"ontology: {', '.join(ontologies)}")
        elif vname == "pattern":
            desc = params.get("description", "")
            if desc:
                parts.append(f"pattern: {desc}")
            else:
                pat = params.get("pattern", "")
                parts.append(f"pattern: `{pat}`")
        elif vname == "values":
            values = params.get("values", [])
            if len(values) <= 5:
                parts.append(f"values: {', '.join(str(v) for v in values)}")
            else:
                shown = ", ".join(str(v) for v in values[:4])
                parts.append(f"values: {shown}, ...")
        elif vname == "number_with_unit":
            units = params.get("units", [])
            parts.append(f"number with unit ({', '.join(units)})")
        elif vname == "single_cardinality_validator":
            parts.append("single value only")
        elif vname == "accession":
            fmt = params.get("format", "")
            parts.append(f"accession: {fmt}")
        elif vname == "mz_value":
            parts.append("m/z value")
        elif vname == "mz_range_interval":
            parts.append("m/z range interval")
        elif vname == "identifier":
            parts.append("identifier")
        else:
            parts.append(vname)

    return "; ".join(parts)


RESERVED_WORD_FLAGS = (
    ("allow_not_available", "not available"),
    ("allow_not_applicable", "not applicable"),
    ("allow_anonymized", "anonymized"),
    ("allow_pooled", "pooled"),
)


def _reserved_words(col: dict[str, Any]) -> str:
    """List the reserved words a column accepts besides its validated values."""
    words = [word for flag, word in RESERVED_WORD_FLAGS if col.get(flag)]
    return f"reserved words: {', '.join(words)}" if words else ""


def _collect_examples(validators: list[dict[str, Any]]) -> str:
    """Collect example values from validators."""
    examples: list[str] = []
    for v in validators:
        params = v.get("params") or {}
        for ex in params.get("examples", []):
            ex_str = str(ex)
            if ex_str not in examples:
                examples.append(ex_str)

    if not examples:
        return ""
    shown = examples[:4]
    result = ", ".join(shown)
    if len(examples) > 4:
        result += ", ..."
    return result


def _format_extends(extends: str | None) -> str:
    """Format the extends field, stripping version constraint."""
    if not extends:
        return "none"
    return extends.split("@")[0]


def _status(version: str) -> str:
    """Released versions are frozen; a pre-release suffix (e.g. 1.0.0-dev) marks a draft."""
    return "Draft" if "-" in version else "Released"


def _yaml_url(name: str, version: str) -> str:
    return f"{TEMPLATES_REPO}/blob/main/{name}/{version}/{name}.yaml"


def _first_sentence(text: str) -> str:
    text = " ".join(text.split())
    # A sentence ends at a period after two letters or a closing bracket, so "C. elegans" or "e.g." do not end it.
    match = re.match(r"(.+?(?:[a-z0-9]{2}|\))\.)(\s+[A-Z(]|$)", text)
    return match.group(1) if match else text


def _ordered_names(manifest: dict[str, Any]) -> list[str]:
    names = [name for group in TEMPLATE_ORDER for name in group if name in manifest]
    return names + [name for name in manifest if name not in names]


def _templates_commit(templates_dir: Path) -> str | None:
    """Commit of the templates checkout, so the document records which definitions it shows."""
    try:
        result = subprocess.run(
            ["git", "-C", str(templates_dir), "rev-parse", "HEAD"],
            capture_output=True,
            text=True,
            check=True,
        )
    except (OSError, subprocess.CalledProcessError):
        return None
    return result.stdout.strip() or None


def generate_catalogue(templates_dir: Path) -> str:
    """Generate the template catalogue: one table per layer with version, status and links."""
    manifest = load_manifest(templates_dir)
    commit = _templates_commit(templates_dir)
    source = (
        f"{TEMPLATES_REPO}/tree/{commit}[sdrf-templates commit {commit[:7]}]"
        if commit
        else f"{TEMPLATES_REPO}[sdrf-templates]"
    )

    lines = [CATALOGUE_START, "", "[[available-templates]]", "=== Available Templates", ""]
    lines.append(
        f"The tables below are generated from {source}. Each template links to its column "
        "definitions in link:{doc-s1}#template-definitions[S1, Template Definitions] and to its YAML file. A released template version "
        "is never changed; a version with a pre-release suffix (for example `1.0.0-dev`) is a *Draft* "
        "and may still change."
    )
    lines.append("")

    names = _ordered_names(manifest)
    for layer, title in LAYER_TITLES:
        members = [n for n in names if manifest[n].get("layer") == layer]
        if not members:
            continue
        lines += [f"==== {title}", "", '[cols="3,2,2,3,3,6", options="header"]', "|==="]
        lines.append("| Template | Version | Status | Extends | Cannot be combined with | Description")
        lines.append("")
        for name in members:
            entry = manifest[name]
            version = entry["latest"]
            tpl = load_template_yaml(templates_dir, name, version)
            exclusive = ", ".join(tpl.get("mutually_exclusive_with") or []) or "-"
            cells = (
                f"link:{{doc-s1}}#template-{name}[{name}]",
                f"{_yaml_url(name, version)}[{version}]",
                _status(version),
                _format_extends(entry.get("extends")),
                exclusive,
                _escape_adoc(_first_sentence(entry.get("description", ""))),
            )
            lines.extend(f"| {cell}" for cell in cells)
            lines.append("")
        lines += ["|===", ""]

    lines.append(CATALOGUE_END)
    return "\n".join(lines)


def _template_contributors(templates_dir: Path) -> list[dict[str, str]]:
    """Contributors recorded in the template YAML files ("Name (e-mail) - Affiliation")."""
    manifest = load_manifest(templates_dir)
    people: list[dict[str, str]] = []
    for name in _ordered_names(manifest):
        tpl = load_template_yaml(templates_dir, name, manifest[name]["latest"])
        for raw in tpl.get("contributors") or []:
            entry = re.sub(r"\s*\([^)]*@[^)]*\)", "", str(raw)).strip()
            person, _, affiliation = entry.partition(" - ")
            people.append({"name": person.strip(), "affiliation": affiliation.strip()})
    return people


TO_BE_FILLED = "[TO BE FILLED]"  # placeholder in authors.yaml for a name or affiliation to confirm


def _author_line(author: dict[str, str]) -> str:
    name = author["name"].strip()
    if "@" in " ".join(str(v) for v in author.values()):
        raise ValueError(f"authors.yaml: remove the e-mail address from {name}")
    line = f"* {name}"
    if author.get("affiliation"):
        line += f", {author['affiliation'].strip()}"
    links = []
    if author.get("github"):
        links.append(f"https://github.com/{author['github']}[GitHub {author['github']}]")
    if author.get("orcid"):
        links.append(f"https://orcid.org/{author['orcid']}[ORCID {author['orcid']}]")
    if links:
        line += f" ({', '.join(links)})"
    return line


def _unique(authors: list[dict[str, str]]) -> list[dict[str, str]]:
    """Keep the first entry of each person, matched by name (regardless of case) or GitHub user."""
    seen: set[str] = set()
    result = []
    for author in authors:
        keys = set()
        if not author["name"].startswith(TO_BE_FILLED):
            keys.add("name:" + author["name"].strip().casefold())
        if author.get("github"):
            keys.add("github:" + str(author["github"]).strip().casefold())
        if not keys & seen:
            result.append(author)
        seen |= keys
    return result


def generate_front_page_authors(authors_file: Path) -> str:
    """Render the author list of the PDF first page (HUPO-PSI document template): the core authors,
    one per line with their affiliation, in the order of authors.yaml."""
    data = yaml.safe_load(authors_file.read_text()) or {}
    lines = [
        "// AUTO-GENERATED from authors.yaml by scripts/generate_templates_appendix.py. Do not edit.",
        "// Included by psi-front-page.adoc: the authors on the first page of the PDF documents.",
        "",
        "[.text-left]",
    ]
    authors = _unique(data.get("core") or [])
    for i, author in enumerate(authors):
        name = author["name"].strip()
        line = f"{name}, {author['affiliation'].strip()}" if author.get("affiliation") else name
        lines.append(line + (" +" if i < len(authors) - 1 else ""))
    return "\n".join(lines) + "\n"


def generate_authors(authors_file: Path, templates_dir: Path) -> str:
    """Render the Authors and contributors section from authors.yaml."""
    data = yaml.safe_load(authors_file.read_text()) or {}

    lines = [AUTHORS_START, "", "[[authors]]", "== Authors and contributors", ""]
    # The PDF lists the core authors only and links to the full list
    lines += ["ifndef::backend-pdf[]", "[[core-authors]]", "=== Core specification", "endif::[]", ""]
    lines += [_author_line(a) for a in _unique(data.get("core") or [])]
    lines.append("")
    lines += [
        "ifdef::backend-pdf[]",
        f"The past contributors and the authors of the components of SDRF-Proteomics ({_component_names(data)}) "
        f"are listed in the {FULL_AUTHORS_URL}[full list of authors and contributors].",
        "endif::[]",
        "",
        "ifndef::backend-pdf[]",
    ]

    for component in data.get("components") or []:
        authors = list(component.get("authors") or [])
        if component.get("template_contributors"):
            authors += _template_contributors(templates_dir)
        authors = _unique(authors)
        if not authors:
            continue
        name = component["name"]
        lines += [f"[[authors-{name}]]", f"=== {name}", ""]
        intro = f"{component['url']}[{name}]" if component.get("url") else name
        if component.get("description"):
            intro += f": {component['description']}."
        lines += [intro, ""]
        lines += [_author_line(a) for a in authors]
        lines.append("")

    past = _unique(data.get("past") or [])
    if past:
        lines += ["[[past-contributors]]", "=== Past contributors", ""]
        lines += ["Authors of earlier versions of the specification who did not take part in this one.", ""]
        lines += [_author_line(a) for a in past]
        lines.append("")

    lines += ["endif::[]", "", AUTHORS_END]
    return "\n".join(lines)


def _component_names(data: dict[str, Any]) -> str:
    names = [c["name"] for c in data.get("components") or []]
    return ", ".join(names[:-1]) + " and " + names[-1] if len(names) > 1 else "".join(names)


def generate_template_section(
    name: str,
    tpl: dict[str, Any],
    manifest_entry: dict[str, Any],
    effective: dict[str, dict[str, Any]] | None = None,
    parent_columns: set[str] | None = None,
) -> str:
    """Generate AsciiDoc for a single template.

    ``effective`` maps each own column to its definition after inheritance, and ``parent_columns``
    names the columns the parent templates define. With them, a column that overrides a parent
    column shows the requirement and description it ends up with, and the fields it changes.
    """
    effective = effective or {}
    parent_columns = parent_columns or set()
    lines: list[str] = []

    # Heading
    lines.append(f"[[template-{name}]]")
    lines.append(f"=== {name}")
    lines.append("")

    # Metadata line
    version = tpl.get("version", manifest_entry.get("latest", ""))
    layer = tpl.get("layer") or manifest_entry.get("layer") or "internal"
    extends = _format_extends(
        tpl.get("extends") or manifest_entry.get("extends")
    )
    usable_alone = tpl.get("usable_alone", manifest_entry.get("usable_alone", False))

    versions = ", ".join(manifest_entry.get("versions", [version]))
    lines.append(
        f"**Version:** {version} ({_status(version)}) | "
        f"**Layer:** {layer} | "
        f"**Extends:** {extends} | "
        f"**Usable alone:** {'Yes' if usable_alone else 'No'}"
    )
    lines.append("")
    lines.append(f"**Definition:** {_yaml_url(name, version)}[{name}/{version}/{name}.yaml] | **All versions:** {versions}")
    lines.append("")

    # Description
    desc = tpl.get("description", "")
    if desc:
        lines.append(_escape_adoc(desc.strip()))
        lines.append("")

    # Columns table
    columns = tpl.get("columns", [])
    if not columns:
        lines.append("_No own columns defined (inherits all from parent)._")
        lines.append("")
        return "\n".join(lines)

    lines.append('[cols="4,3,6,4,4", options="header"]')
    lines.append("|===")
    lines.append("| Column Name | Req. | Description | Validators | Examples")
    lines.append("")

    for col in columns:
        col_name = col.get("name", "")
        merged = effective.get(col_name, col)
        requirement = merged.get("requirement", "")
        col_desc = merged.get("description", "")
        validators = merged.get("validators", [])

        validator_summary = "; ".join(
            part for part in (_summarize_validators(validators), _reserved_words(merged)) if part
        )
        examples = _collect_examples(validators)

        # A column that a parent template already defines: say which fields this template changes
        if col_name in parent_columns:
            changed = [key for key in col if key not in ("name", "source_template")]
            if changed:
                note = f"_(Overrides the parent column: {', '.join(changed)}.)_"
                col_desc = f"{col_desc.strip()} {note}" if col_desc else note
        elif not col_desc and requirement:
            col_desc = f"_(override: requirement set to {requirement})_"

        cells = (
            f"`{_escape_adoc(col_name)}`",
            requirement,
            _escape_adoc(col_desc),
            _escape_adoc(validator_summary),
            _escape_adoc(examples),
        )
        lines.extend(f"| {cell}".rstrip() for cell in cells)
        lines.append("")

    lines.append("|===")
    lines.append("")

    return "\n".join(lines)


def generate_appendix(templates_dir: Path) -> str:
    """Generate the full AsciiDoc appendix content."""
    manifest = load_manifest(templates_dir)

    lines: list[str] = []
    lines.append(MARKER_START)
    lines.append("")
    lines.append("[[template-definitions]]")
    lines.append("== Template Definitions")
    lines.append("")
    lines.append(
        "This section provides the column definitions for each SDRF-Proteomics template, generated from the "
        "normative YAML templates; where they differ, the YAML templates prevail. "
        "Each template shows only its *own* columns (not inherited ones). "
        'See the "Extends" field to identify which parent template\'s columns are also included.'
    )
    lines.append("")

    for name in _ordered_names(manifest):
        entry = manifest[name]
        version = entry["latest"]
        tpl = load_template_yaml(templates_dir, name, version)
        resolved = resolve_template(name, templates_dir, manifest)
        effective = {col["name"]: col for col in resolved["own_columns"]}
        parent_columns = {
            col["name"]
            for parent in resolved["inheritance_chain"][:-1]
            for col in load_template_yaml(templates_dir, parent, manifest[parent]["latest"]).get("columns", [])
        }
        section = generate_template_section(name, tpl, entry, effective, parent_columns)
        lines.append(section)

    lines.append(MARKER_END)
    return "\n".join(lines)


def replace_block(readme_path: Path, start: str, end: str, content: str) -> None:
    """Replace an existing START...END block in README.adoc with new content."""
    readme_text = readme_path.read_text()
    if start not in readme_text or end not in readme_text:
        raise ValueError(f"Markers '{start}' / '{end}' not found in {readme_path}.")
    pattern = re.escape(start) + r".*?" + re.escape(end)
    readme_path.write_text(re.sub(pattern, lambda _: content, readme_text, flags=re.DOTALL))


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate the template definitions (in S1) and the template catalogue and authors (in README.adoc)."
    )
    parser.add_argument(
        "--templates-dir",
        type=Path,
        default=Path(__file__).parent.parent.parent / "sdrf-templates",
        help="Path to sdrf-templates directory (default: ../../sdrf-templates)",
    )
    parser.add_argument(
        "--authors",
        type=Path,
        default=None,
        help="Path to authors.yaml (default: authors.yaml next to README.adoc)",
    )
    parser.add_argument(
        "--definitions",
        type=Path,
        default=None,
        help="Path to the document that holds the template definitions (default: TEMPLATES.adoc next to README.adoc)",
    )
    parser.add_argument(
        "--readme",
        type=Path,
        default=Path(__file__).parent.parent / "sdrf-proteomics" / "README.adoc",
        help="Path to README.adoc to inject into",
    )
    args = parser.parse_args()

    appendix_content = generate_appendix(args.templates_dir)
    definitions_file = args.definitions or args.readme.parent / "TEMPLATES.adoc"
    replace_block(definitions_file, MARKER_START, MARKER_END, appendix_content)
    replace_block(args.readme, CATALOGUE_START, CATALOGUE_END, generate_catalogue(args.templates_dir))
    authors_file = args.authors or args.readme.parent / "authors.yaml"
    replace_block(args.readme, AUTHORS_START, AUTHORS_END, generate_authors(authors_file, args.templates_dir))
    (args.readme.parent / "psi-authors.adoc").write_text(generate_front_page_authors(authors_file))
    print(f"Wrote template definitions to {definitions_file} and the catalogue and authors to {args.readme}")


if __name__ == "__main__":
    main()
