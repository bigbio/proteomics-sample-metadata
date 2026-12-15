# SDRF Example Files

Curated examples of SDRF files covering different experiment types and organisms.

| Accession | Description | Organism | Label | Templates | Rows |
|-----------|-------------|----------|-------|-----------|------|
| PXD004684 | Label-free, DIA | Homo sapiens | label free | ms-proteomics, human, dia-acquisition | 15 |
| PXD008934 | Label-free, human proteome | Homo sapiens | label free | ms-proteomics, human | 35 |
| PXD002137 | Label-free, clinical | Homo sapiens | label free | ms-proteomics, human | 193 |
| PXD006482 | Label-free, renal carcinoma | Homo sapiens | label free | ms-proteomics, human | 193 |
| PXD003772 | TMT labeling | Mus musculus | TMT | ms-proteomics, vertebrates | 13 |
| PDC000126 | TMT labeling, large cohort | Homo sapiens | TMT | ms-proteomics, human | 2041 |
| PXD013923 | SILAC labeling, phosphoproteomics | Homo sapiens | SILAC | ms-proteomics, human | 21 |
| PXD012667 | DIA acquisition | Homo sapiens | label free | ms-proteomics, human, dia-acquisition | 49 |
| PXD019515 | Single-cell proteomics | Homo sapiens | label free | ms-proteomics, human, single-cell | 7 |
| PXD003791 | Metaproteomics, gut | human gut metagenome | label free | metaproteomics | 109 |
| PXD005969 | Metaproteomics, human gut extraction methods | human gut metagenome | label free | metaproteomics, human-gut | 30 |
| PXD003572 | Metaproteomics, soil (Mediterranean dryland) | soil metagenome | label free | metaproteomics, soil | 59 |
| PXD009712 | Metaproteomics, ocean (Pacific depth profiles) | marine metagenome | label free | metaproteomics, water | 74 |
| PXD006439 | Label-free, mouse | Mus musculus | label free | ms-proteomics, vertebrates | 68 |
| PXD013868 | Label-free, plant | Arabidopsis thaliana | label free | ms-proteomics, plants | 21 |
| PXD073289 | AB Sciex DIA (.wiff + .wiff.scan multi-file annotation) | Homo sapiens | label free | ms-proteomics, human, dia-acquisition | 3 |

## Templates and status

[`manifest.tsv`](manifest.tsv) lists the templates of every file and its status. CI (`scripts/validate_examples.py`, run with sdrf-pipelines 2.0.0) checks each file according to its status:

- `checked`: the file passes with all listed templates.
- `historical`: annotated before 2.0.0. The file passes `ms-proteomics` but fails the listed templates for the reason given in the manifest. It shows the layout of the experiment type and is not a 2.0.0 starter.
- `failing`: the file needs re-annotation and is not validated.

A new file must be added to the manifest; CI fails on a file that is not listed.

