#!/usr/bin/env python3
"""Validate the SDRF examples against the templates listed in examples/manifest.tsv."""

# Status ``checked``: the file must pass with all listed templates.
# Status ``historical``: the file predates 2.0.0; it must pass with ms-proteomics
# and its failure with the listed templates is reported as a warning.
# Status ``failing``: the file is reported as a warning and not validated.
# Every SDRF file under examples/ must be listed in the manifest.

import csv
import subprocess  # nosec B404 - runs parse_sdrf with a fixed argument list
import sys
from pathlib import Path

EXAMPLES = Path(__file__).resolve().parent.parent / "examples"


def validate(path, templates, extra):
    """Run parse_sdrf on one file and return its exit code."""
    cmd = ["parse_sdrf", "validate-sdrf", "-s", str(path), *extra]
    for template in templates:
        cmd += ["-t", template]
    return subprocess.run(cmd, check=False).returncode  # nosec B603 - no shell, fixed command


def main():
    """Validate every manifest entry; return 1 if a checked file fails."""
    extra = sys.argv[1:]
    with open(EXAMPLES / "manifest.tsv", newline="", encoding="utf-8") as handle:
        rows = list(csv.DictReader(handle, delimiter="\t"))
    listed = {row["file"] for row in rows}
    on_disk = {str(p.relative_to(EXAMPLES)) for p in EXAMPLES.glob("*/*.sdrf.tsv")}
    failed = False
    for name in sorted(on_disk - listed):
        print(f"::error file=examples/{name}::not listed in examples/manifest.tsv")
        failed = True
    for name in sorted(listed - on_disk):
        print(f"::error::examples/manifest.tsv lists a missing file: {name}")
        failed = True
    for row in rows:
        path = EXAMPLES / row["file"]
        if not path.exists():
            continue
        templates = row["templates"].split()
        status = row["status"]
        label = f"examples/{row['file']}"
        if status == "failing":
            print(f"::warning file={label}::not validated: {row['note']}")
            continue
        if status == "historical":
            if validate(path, ["ms-proteomics"], extra) != 0:
                print(f"::error file={label}::fails ms-proteomics validation")
                failed = True
            if validate(path, templates, extra) != 0:
                print(
                    f"::warning file={label}::historical example fails {', '.join(templates)}: {row['note']}"
                )
            continue
        if status != "checked":
            print(f"::error file={label}::unknown status {status!r}")
            failed = True
            continue
        print(f"Validating {label} with {', '.join(templates)}")
        if validate(path, templates, extra) != 0:
            print(f"::error file={label}::fails {', '.join(templates)}")
            failed = True
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
