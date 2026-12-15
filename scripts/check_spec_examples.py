#!/usr/bin/env python3
"""
Check that each annotated example linked in sdrf-proteomics/README.adoc shows its advertised design.

Usage: python scripts/check_spec_examples.py   (needs network access)
"""

import csv
import io
import sys
import urllib.request

BASE = "https://raw.githubusercontent.com/bigbio/sdrf-annotated-datasets/main/datasets"
# (accession, file, column, predicate on the set of values in that column)
EXAMPLES = [
    (
        "PXD017710",
        "PXD017710-tmt.sdrf.tsv",
        "comment[label]",
        lambda v: all(x.startswith("TMT") for x in v),
    ),
    (
        "PXD001014",
        "PXD001014.sdrf.tsv",
        "comment[label]",
        lambda v: {"SILAC light", "SILAC heavy"} <= v,
    ),
    (
        "PXD008939",
        "PXD008939.sdrf.tsv",
        "characteristics[cell line]",
        lambda v: "U-251 MG" in v,
    ),
]


def main():
    failed = 0
    for pxd, name, column, ok in EXAMPLES:
        url = f"{BASE}/{pxd}/{name}"
        if not url.startswith("https://"):
            raise ValueError(f"unexpected URL scheme: {url}")
        with urllib.request.urlopen(url) as response:  # nosec B310 - fixed https URL
            text = response.read().decode("utf-8-sig")
        rows = list(csv.reader(io.StringIO(text), delimiter="\t"))
        indexes = [
            i for i, header in enumerate(rows[0]) if header.strip().lower() == column
        ]
        values = {row[i] for row in rows[1:] for i in indexes if i < len(row)}
        passed = bool(indexes) and ok(values)
        failed += not passed
        print(f"{'ok  ' if passed else 'FAIL'} {name} {column}: {sorted(values)}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
