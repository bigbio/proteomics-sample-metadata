# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- `comment[collision energy]` accepts a ramp, where the energy changes continuously between two limits, as an interval: `20 eV-59 eV` (#887). Single values and stepped energies (`25 NCE;27 NCE;30 NCE`) stay as they are. The rule is in the new template versions `ms-proteomics` 2.1.0, `ms-metabolomics` 1.1.0 and `crosslinking` 1.1.0 (bigbio/sdrf-templates).

### Documentation

- `comment[modification parameters]`: `TA` holds residues only and a position goes in `PP`; `TA=N-term`/`TA=C-term` (the Unimod site of a terminal modification) is the same as leaving `TA` out; a position written in `TA` (`TA=Protein N-term`) is not valid. The section gives examples for protein N-terminal acetylation, lysine acetylation, TMT, pyro-glu and protein C-terminal amidation.
- The specification lists its documents and their status: the specification and the YAML templates are normative; the supplementary documents S1-S5 are informative.
- The supplementary PDFs are numbered S1-S5, say on their cover that they are supplementary, and are published in `psi-document/v<version>/supplementary-information/`. Links between the PDFs point to the published PDFs.
- Links between the PDFs point to the PDFs on the documentation site (sdrf.quantms.org/psi-document), which opens them at the linked section; GitHub serves them as downloads and drops the section. The links to the template files point to the sdrf-templates repository; the old `sdrf-proteomics/templates` path no longer exists.
- Review errata (#864, #865). The specification resolves rules that contradicted each other: cell values are compared case-insensitively, reserved words are lowercase and ontology labels keep their capitals; the HCD example uses `MS:1000422`; `comment[proteomics data acquisition method]` is required for `ms-proteomics` files only; the columns that may hold several semicolon-separated parts in one cell are named; a file that declares a 1.x version is validated against the 2.0.0 templates with a warning; template declarations name the technology template.
- The template tables print `50:1` and `100:1` instead of `3001` and `6001` (the generator read the YAML with YAML 1.1 rules), show the requirement and description a column inherits when a template overrides it, and list the reserved words each column accepts.
- The supplementary documents use the commands of sdrf-pipelines 2.0.0, have no relative links that break in the PDF, and their examples declare the specification version and templates.
- PDF footers number pages from the cover and print the page number once on even pages.
- In the PDFs, a top-level section starts on the same page as the end of the previous one instead of on a new page (the specification goes from 110 to 99 pages, the supplements from 106 to 74), and cross-references to top-level sections say "Section" instead of "Chapter".
- The specification has two new sections before the document structure: the use cases it supports, both those carried over from 1.0.0 and those added in 2.0.0, and the major changes from 1.0.0. The migration notes list the renamed columns and the new pooled-sample format.
- The generated column definitions of every template move from the specification to the end of S1 (Templates guide); the specification links to each template there. The specification goes from 99 to 38 pages. `generate_templates_appendix.py` writes the definitions to `TEMPLATES.adoc` (option `--definitions`) and the catalogue and authors to `README.adoc`.
- The versioning and deprecation policy (formerly supplementary document S4) is now a short normative section of the specification (§ Versioning): version numbers, how templates relate to the specification, version declarations, immutable template versions, breaking changes and ontology updates. Material that described planned validator behaviour, internal release procedures or examples was removed. The tool support and quick start supplements are renumbered S4 and S5.
- The keys of `comment[modification parameters]` (`NT`, `AC`, `CF`, `MT`, `PP`, `TA`, `MM`, `TS`) are listed again in the specification, as in 1.0.0.
- Template review fixes: S1 states that the strictest requirement wins when templates are combined (as sdrf-pipelines does) and that combinations are not checked; its study-type table, S4 and S5 always include the technology template; the `not applicable` example uses a column that accepts it; the required-columns table no longer calls the recommended technical replicate a MUST; S3 no longer calls `param2sdrf.yml` authoritative.
- Statements aligned with sdrf-pipelines 2.0.0 and the templates: installation uses the `[ontology]` extra, which the ontology checks need; the ontology cache is downloaded with `parse_sdrf download-cache`; the `NT`-then-`AC` key order is a SHOULD (the validator warns, and template examples use another order); `TA` is not required for a terminal modification on any residue; the lists of templates that require disease and of disease ontologies are complete; the assay-name rule matches the uniqueness checks; obsolete-term reporting is described as planned; references to sections use links instead of section numbers.
- Website: the data analysis guide (S3) is published as `data-analysis.html` and listed on the home page and in search; the search index reads the column terms from `TERMS.tsv`; the quick start installs the `[ontology]` extra; a missing favicon link and steps for the removed `metadata-guidelines` folder are dropped.
- The index of the v2.0.0 PDFs lists the current supplements, and a release replaces the PDFs of its version instead of only adding files.
- PSI review comments: a Scope section explains why affinity proteomics (which does not use mass spectrometry) and mass spectrometry metabolomics (targeted and untargeted) have templates, in the context of multi-omics studies; new sections "Relationship to other specifications" (MAGE-TAB, ISA-Tab, mzML, mzIdentML, mzTab, mzTab-M, PSI-MS CV, ProteomeXchange, BioSamples, MetaboLights and MetaboBank) and "Limitations and open issues"; the format rules state the encoding (UTF-8), delimiters, quoting, empty cells and spaces around values; "clinical and oncology studies" becomes "clinical studies, including oncology"; the copyright notice is the current PSI notice (CC BY-NC 4.0); the authors and contributors are listed at the end of the specification.
- Examples (#870): `examples/manifest.tsv` lists the templates and status of every example; CI validates each file with all its templates using sdrf-pipelines 2.0.0 and runs when the home page table changes. Examples annotated before 2.0.0 that fail their templates are marked historical on the home page. PXD004684 is a DIA dataset (acquisition method `PRIDE:0000450`); PXD012667 is no longer listed as the DIA example (it also carries a DDA acquisition column and covers part of the raw files) and its cleavage agent cells drop the `CS` key, which 2.0.0 does not define; the home page links to the examples on master. The quick start explains that a passing result depends on the templates checked.
- v2.0.0 corrections (#875): the immunopeptidomics column names in the 2.0.0 entry are lowercase (`characteristics[mhc protein complex]`, `characteristics[mhc typing]`, `characteristics[mhc typing method]`), as the templates and the validator require; Figure 1 of S3 (`assets/SDRF_extended.svg`) is copied to the website; `assets/param2sdrf.yml` maps `max_mods` to `comment[maximum allowed modifications]`, as in the S3 table and in the sdrf-pipelines MaxQuant converter.

## [2.0.0] - 2026-12-08

Version 2.0.0 replaces the unreleased 1.1.0 draft (https://github.com/bigbio/proteomics-sample-metadata/issues/853). Files declaring `v1.1.0` or `v1.2.0` (never released) are read as pre-releases of 2.0.0. See "Migrating from 1.x to 2.0.0" in the specification.

### Changed (breaking)

- **Layered template system**: templates inherit from `base` → `sample-metadata` → technology, sample and experiment templates, with version-pinned `extends`, `exclude` and combination rules.
- **File-level declaration** of the specification version (`comment[sdrf version]`) and templates (`comment[sdrf template]`).
- **Core templates at 2.0.0**: `base`, `sample-metadata` and `ms-proteomics`. The earlier core versions (`base` 1.1.0, `sample-metadata` 1.0.0, `ms-proteomics` 1.1.0) are kept, with their columns as before, for files that declare them.
- **Other templates keep their version numbers and now build on the 2.0.0 core**: the same name and version (for example `human v1.1.0`) resolves to the 2.0.0 core columns, which differ from those it inherited before. Every `extends` constraint is bounded below the next major version (for example `sample-metadata@>=2.0.0,<3.0.0`).
- **Replicate columns recommended**: `characteristics[biological replicate]` and `comment[technical replicate]` may be left out (validators warn); when present, every row needs a value.
- **No fixed minimum column count**: `min_columns` was removed from the technology templates; the named required columns are checked instead.
- **Metabolomics templates released**: `ms-metabolomics`, `lc-ms-metabolomics` and `gc-ms-metabolomics` move from `1.0.0-dev` to `1.0.0`.

### Added

- **Multi-file vendor format annotation** (`comment[associated data file]`, `comment[associated file uri]`): new sidecar columns to describe auxiliary files that must be downloaded alongside a primary raw file (e.g. AB Sciex `.wiff.scan` companion to a `.wiff`). `comment[data file]` and `comment[file uri]` continue to reference the primary/canonical file; the auxiliary columns are repeated positionally when more than one auxiliary file is needed. New specification section (`Vendor formats that ship multiple files`) and AB Sciex example (`examples/PXD073289`). Resolves https://github.com/bigbio/proteomics-sample-metadata/issues/761.
- **Metabolomics example SDRFs**: added MTBLS1129, MTBLS1903, and MTBLS547 as worked examples for the in-progress LC-MS metabolomics templates and validator wiring discussed in `bigbio/sdrf-templates#29` and `bigbio/sdrf-pipelines#286`.
- **`characteristics[tissue supergroup]`**: added as an optional shared sample metadata field for broader organ/system-level grouping alongside `characteristics[organism part]`.
- **Quick Start section** with minimal example, key concepts, format requirements, and scope clarification.
- **Format Requirements** documenting core SDRF rules (tab-delimited, column structure, row semantics).
- **Scope clarification**: SDRF captures sample-to-data relationships but not downstream analysis parameters (FDR, p-values, etc.).
- **Styled HTML tables** for SDRF examples with color-coded columns (blue=sample, green=data, orange=factor values) and PDF fallback.
- **Ontology table** with direct links to OLS for each ontology, organized by category.
- **Disease annotation guidelines** (link:metadata-guidelines/sample-metadata.adoc#disease-annotation): clarifying `normal` vs `healthy` vs `control` terminology.
- **Pooled reference sample handling**: use `pooled` value for biological replicate, age, sex, and other individual-specific fields.
- **DEVELOPMENT.md**: documentation for building the website locally and contributing.
- **Top-down / middle-down template** (`top-down` 1.0.0, example PXD026142): experiment-layer template extending `ms-proteomics` with `comment[top-down approach]` (PSI-MS MS:1003351–MS:1003354; targeted top-down as free text), `comment[ms1 resolution]` and `comment[ms2 resolution]` (MS:1000800), `comment[separation method]`, `comment[isolation window width]` and `comment[faims compensation voltage]`. `comment[cleavage agent details]` is `not applicable` for intact proteins, `comment[dissociation method]` is required and repeated when a run combines methods, and `comment[modification parameters]` lists the modifications known in the sample. Deconvolution software is not recorded in SDRF. Refs https://github.com/bigbio/proteomics-sample-metadata/issues/735.
- **Targeted proteomics template** (`targeted-proteomics` 1.0.0): experiment-layer template extending `ms-proteomics` for spiked-in standard panels used in absolute quantification: `comment[targeted technique]`, `comment[panel name]` and `comment[lot number]` (shared with affinity proteomics), and `characteristics[spiked compound]` for the panel.
- **PSI specification PDF generated from the sources**: `release-pdf.yml` builds the specification and supplementary PDFs (quick start, sample guidelines, data analysis, templates guide, versioning, tool support) from the AsciiDoc files, with the template catalogue and the version of each template generated from the sdrf-templates submodule. PDFs are attached to each GitHub release.
- **`authors.yaml`**: authors of this version of the specification, past contributors (v1.0.0 authors who did not take part in 2.0.0), and authors of its components (sdrf-templates, sdrf-pipelines, sdrf-annotated-datasets); the "Authors and contributors" section is generated from it.
- **`param2sdrf.yml`** (data analysis parameter mapping) and the extended SDRF figure restored under `sdrf-proteomics/assets/`.
- **Experiment-specific templates** with YAML validation schemas:
  - Affinity proteomics (Olink, SomaScan)
  - Cell lines (Cellosaurus integration)
  - Crosslinking mass spectrometry (XL-MS)
  - DIA acquisition parameters
  - Immunopeptidomics (MHC/HLA)
  - Metaproteomics (environmental samples)
  - Single-cell proteomics
- **Templates in YAML format** for validation: the `ms-proteomics` technology template and the `human`, `vertebrates`, `invertebrates` and `plants` sample templates.
- **Metadata guidelines documentation**:
  - Sample metadata guidelines (SAMPLE-GUIDELINES.adoc)
  - MS data file metadata (in ms-proteomics template)
  - SDRF terms reference (sdrf-terms.tsv)
- **Template Builder page** (site/sdrf-builder.html): dedicated interactive wizard for building customized SDRF templates by selecting technology, organism, and experiment type.
- **Metaproteomics examples**: PXD005969 (human gut, extraction methods), PXD003572 (soil, Mediterranean dryland), PXD009712 (ocean, Pacific depth profiles).
- **Website infrastructure** (site/): homepage, SDRF explorer, terms reference, search functionality, CSS styling.
- **PDF generation workflow** with custom theme for specification documents.
- File-level metadata support using dedicated columns (`comment[sdrf version]`, `comment[sdrf template]`, `comment[sdrf annotation tool]`) for capturing SDRF version, template, and provenance information.
- Row uniqueness requirements documentation (renamed to "Additional SDRF Rules"):
  - Error-level: source name + assay name + comment[label] must be unique.
  - Warning-level: source name + assay name should be unique.
- Validation of 256+ annotated projects.
- Abbreviated SDRF examples use `...` columns to indicate omitted columns.

### Changed

- **Replicate columns are RECOMMENDED, no longer REQUIRED**: `characteristics[biological replicate]` and `comment[technical replicate]`. Leave a column out when the replicate structure is unknown instead of filling `1`; validators report a warning, and tools must not infer technical replicates when the column is absent. Resolves https://github.com/bigbio/proteomics-sample-metadata/issues/775.
- **Proteomics data acquisition method policy** (`comment[proteomics data acquisition method]`): values MUST be descendants of [`PRIDE:0000659`](https://www.ebi.ac.uk/ols4/ontologies/pride/classes/http%253A%252F%252Fpurl.obolibrary.org%252Fobo%252FPRIDE_0000659); recommend `NT=<OLS label>;AC=<accession>` using the OLS label as written; plain free-text OLS labels remain allowed. DIA variants (diaPASEF, SWATH MS) are recorded in this same column as PRIDE:0000659 descendants (`comment[dia method]` is no longer a template column). Recommended SRM accession is `PRIDE:0000630` (not `MS:1000206`). See [#843](https://github.com/bigbio/proteomics-sample-metadata/issues/843) and [sdrf-annotated-datasets#31](https://github.com/bigbio/sdrf-annotated-datasets/issues/31).

- **Organism part / sampling site guidance**: clarified that `characteristics[organism part]` is the main normalized anatomy field for cross-study integration, while `characteristics[sampling site]` captures provenance or finer local context and may be equal to `characteristics[organism part]`.

- **Template architecture refactoring**: Introduced `sample-metadata` intermediate template between `base` and technology/organism templates. Columns `organism`, `organism part`, `cell type`, `biological replicate`, and `pooled sample` moved from `base` to `sample-metadata`. Columns `disease` and `biosample accession number` consolidated from organism templates into `sample-metadata` (RECOMMENDED and OPTIONAL respectively; organism templates override disease to REQUIRED). All technology templates (`ms-proteomics`, `affinity-proteomics`) and organism templates (`human`, `vertebrates`, `invertebrates`, `plants`) now extend `sample-metadata` instead of `base`. No change to effective validation for any template combination.
- **Version bump to v2.0.0** (the 1.1.0 draft was never released).
- **Crosslinking template (1.0.0)**: XLMOD accessions corrected: DSSO is XLMOD:02126 (was XLMOD:02010) and EDC is XLMOD:02010 (was XLMOD:02009).
- **Affinity proteomics template (1.0.0)**: `comment[dilution]` and `comment[normalization method]` changed from OPTIONAL to RECOMMENDED.
- **`comment[scan polarity]`** (ms-metabolomics): a file may combine positive and negative runs; the single-value-per-file rule was removed.
- **BREAKING: Immunopeptidomics field renames**: `characteristics[MHC class]` → `characteristics[mhc protein complex]` (GO:0042611), `characteristics[MHC allele]`/`characteristics[HLA typing]` → `characteristics[mhc typing]` (PRIDE:0000893), `characteristics[HLA typing method]` → `characteristics[mhc typing method]` (PRIDE:0000894). Values updated to use MRO/GO ontology terms. Existing datasets must update column names and values. Column names are lowercase.
- **Organism templates**: `developmental stage` and `strain/breed` changed to REQUIRED in invertebrates, vertebrates, and plants. `sex` changed to RECOMMENDED in vertebrates. `growth conditions` and `treatment` changed to RECOMMENDED in plants.
- **Human template**: `age` and `sex` changed to REQUIRED. Age pattern now allows standalone month/week/day values (e.g. `6M`, `3W`, `14D`).
- **BioSample accession**: regex fixed from `^SAM[NED]A?\d+$` to `^SAM(N|EA|D)\d+$` to reject invalid prefixes.
- **Affinity proteomics**: version set to 1.0.0. `comment[instrument]` renamed to `comment[platform]` (REQUIRED); new `comment[instrument]` added as OPTIONAL for actual sequencer/reader. Sample type values normalized to use spaces (`sample control`, `negative control`, etc.).
- **Cell-lines**: added PATO ontology to disease field for `normal` (PATO:0000461). Added `characteristics[culture medium]` (RECOMMENDED) and `characteristics[storage temperature]` (RECOMMENDED).
- **MS-proteomics/DDA**: mass tolerance patterns updated to accept `not available`/`not applicable` when those flags are set. DDA mass tolerance kept as RECOMMENDED.
- **Quick Start page** refactored as an educational concepts guide (column types, ontology usage, common patterns, validation) with CTA linking to the new Template Builder.
- **Navigation** updated across all pages to include Template Builder link.
- **CI/CD link checker** optimized with concurrency limits, retries, and GITHUB_TOKEN to avoid 429 rate-limit failures. Repository links point to the current repository name, `proteomics-sample-metadata`.
- **Dev/Stable version links** now use a placeholder system in inject-headers.py, resolved at build time based on `--dev` flag.
- **Specification restructured** with clearer organization: Quick Start → Validation → Specification Structure → Notational Conventions → Sample Metadata → Data File Metadata → Templates → Factor Values.
- **Column naming**: `fileformat` changed to `file_format` for consistency with underscore convention.
- **Ontology recommendations**: added NCIT and PRIDE to general purpose; added PATO for healthy samples (`normal` = PATO:0000461).
- **BioSamples section** shortened with citation added.
- **Replicates section** simplified with clearer examples.
- **Pooled samples section** simplified; added simple `pooled` value option alongside detailed `SN=` format.
- Standardized proteomics data acquisition method terms across all annotated projects.
- Updated enzyme.tsv file; removed enzyme regular expression requirement.
- Small changes in typos and grammar throughout the specification.

### Removed

- Outdated readthedocs link and configuration (.readthedocs.yaml).
- Verbose/redundant sections consolidated into metadata guidelines documents.

## [1.0.0] - 2023-05-24

### Added

- First release of the project.
- First version of the SDRF specification document (psi-document/SDRF_Proteomics_Specification_v1.0.0.docx).
- First projects annotated in the SDRF format.

### Fixed

- Nothing fixed.

### Changed

- Nothing changed. 

### Removed

- Nothing removed.
