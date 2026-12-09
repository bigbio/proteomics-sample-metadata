# Proteomics Sample Metadata Format

[![Version](https://img.shields.io/badge/sdrf--proteomics-2.0.0-orange?style=flat)](CHANGELOG.md)
[![License](https://img.shields.io/github/license/bigbio/proteomics-sample-metadata?style=flat)](https://github.com/bigbio/proteomics-sample-metadata/blob/master/LICENSE)
[![Open Issues](https://img.shields.io/github/issues/bigbio/proteomics-sample-metadata?style=flat)](https://github.com/bigbio/proteomics-sample-metadata/issues)
[![Open PRs](https://img.shields.io/github/issues-pr/bigbio/proteomics-sample-metadata?style=flat)](https://github.com/bigbio/proteomics-sample-metadata/pulls)
![Contributors](https://img.shields.io/github/contributors/bigbio/proteomics-sample-metadata?style=flat)
![Watchers](https://img.shields.io/github/watchers/bigbio/proteomics-sample-metadata?style=flat)
![Stars](https://img.shields.io/github/stars/bigbio/proteomics-sample-metadata?style=flat)
[![llms.txt](https://img.shields.io/badge/llms.txt-available-blue?style=flat)](llms.txt)

## Improving metadata annotation of Proteomics datasets

Metadata is essential in proteomics data repositories and is crucial to interpret and reanalyze the deposited data sets. While the dataset general description and standard data file formats are supported and captured for every dataset by ProteomeXchange partners, the information regarding the sample to data files is mostly missing. Members of the European Bioinformatics Community for Mass Spectrometry (EuBIC - <https://eubic-ms.org/>) have created this open-source project to enable the standardization of sample metadata of public proteomics data sets.

The **SDRF-Proteomics** (Sample and Data Relationship Format for Proteomics) is a tab-delimited file format that captures the relationship between samples and data files in proteomics experiments. It defines the minimum information required to report the experimental design of proteomics experiments, enabling automated re-processing and reuse of deposited data by the proteomics community.

SDRF-Proteomics is fully compatible with the SDRF component of [MAGE-TAB v1.1](https://www.fged.org/projects/mage-tab/), the file format used in transcriptomics. This compatibility enables future multiomics experiments submissions and better integration with other omics data.

Our goal is to ensure maximum reusability of the deposited data. The following design principles guide the SDRF-Proteomics specification:

- The SDRF-Proteomics captures the Sample to Data relationships for proteomics experiments.
- The format is fully compatible with MAGE-TAB SDRF used in transcriptomics.
- The format enables data submitters and curators to annotate a proteomics dataset at different levels, including the sample metadata (e.g. organism and tissues), technical metadata (e.g. instrument model) and the experimental design.
- The format facilitates the automatic reanalysis of public proteomics datasets, by providing a better representation of quantitative datasets in public repositories.

### SDRF-Proteomics

The SDRF-Proteomics file captures the Sample to Data information that is missing (or not standardized) in ProteomeXchange datasets. The standardization of sample metadata for proteomics is the main objective of this project ([Read more about SDRF-Proteomics](sdrf-proteomics/README.adoc))

## Final PSI specification

The current HUPO-PSI specification is [SDRF-Proteomics v2.0.0](psi-document/v2.0.0/sdrf-proteomics-specification-v2.0.0.pdf). Its supplementary documents are in [psi-document/v2.0.0/supplementary-information](psi-document/v2.0.0/supplementary-information); [psi-document/v2.0.0](psi-document/v2.0.0) lists all the documents. The previous version is [SDRF-Proteomics v1.0.0](psi-document/v1.0.0/SDRF_Proteomics_Specification_v1.0.0.pdf).

## How to contribute

External contributors, researchers and the proteomics community are more than welcome to contribute to this project.

For information on building the documentation website locally, see the [Development Guide](DEVELOPMENT.md).

Contribute with the specification: you can contribute to the specification with ideas or refinements by adding an issue into the [issue tracker](https://github.com/bigbio/proteomics-sample-metadata/issues) or performing a PR.

Annotated SDRF dataset files are now maintained in the dedicated repository
[`bigbio/sdrf-annotated-datasets`](https://github.com/bigbio/sdrf-annotated-datasets)
under `datasets/{ACCESSION}/{ACCESSION}.sdrf.tsv`.
If you would like to contribute annotations, open a pull request in that
repository. If you do not have a project in mind, you can still pick one from
the [issues](https://github.com/bigbio/proteomics-sample-metadata/issues) and
prepare the SDRF annotation.

Annotate a dataset in 5 steps:

- Read the [SDRF-Proteomics specification](https://github.com/bigbio/proteomics-sample-metadata/tree/master/sdrf-proteomics).
- Depending on the type of dataset, choose the appropriate [sample template](https://github.com/bigbio/proteomics-sample-metadata/tree/master/sdrf-proteomics#sdrf-templates).
- Annotate the corresponding ProteomeXchange PXD dataset following the guidelines.
- Validate your SDRF file:

In order to validate your SDRF, you can install the sdrf-pipelines tool in Python

```bash
pip install sdrf-pipelines
```

validate the SDRF file

```bash
parse_sdrf validate-sdrf --sdrf_file PXD020294.sdrf.tsv
```

You can read more about the validator [here](https://github.com/bigbio/sdrf-pipelines).

- Fork `bigbio/sdrf-annotated-datasets`, add a folder under `datasets/` with
  the ProteomeXchange accession and the annotated `.sdrf.tsv` file.

## 30 Minutes Guide to SDRF-Proteomics

We have created a 30-minute Guide to the file format in [the github repository](https://github.com/bigbio/proteomics-sample-metadata/wiki). Additionally, the following material is relevant for new users:

- [Introduction to SDRF-Proteomics - YouTube Video](https://www.youtube.com/watch?v=TMDu_yTzYQM)


## Core contributors and collaborators

Authors of SDRF-Proteomics 2.0.0:

- Yasset Perez-Riverol (EMBL-EBI, UK)
- Alexandra Naba (University of Illinois at Chicago)
- Nithu Sara John (EMBL-EBI)
- Toan Phung (University of Dundee)
- Jonas Scheid (Tübingen University, Quantitative Biology Center (QBiC))
- Chengxin Dai (Chongqing University of Posts and Telecommunications, Chongqing, China)
- Lev Levitsky (INEPCP FRCCP RAS, Moscow, Russia)
- Alejandro Brenes (Centre for Inflammation Research, University of Edinburgh, UK)
- Asier Larrea (EMBL-EBI)
- Deepti Jaiswal Kundu (EMBL-EBI)
- Timo Sachsenberg (Tübingen University, Germany)
- Henry Webel (Novo Nordisk Foundation Center for Protein Research, University of Copenhagen, Denmark)
- Diogo Borges Lima (Exact Sciences Corp.)
- Caroline Jachmann (CompOmics, Ghent University)
- Justin Sing (EMBL-EBI)
- Julianus Pfeuffer (Pfizer)
- Magnus Palmblad (Leiden University Medical Center)
- Matthias Anagho-Mattanovich (University of Southern Denmark)
- Tine Claeys (CompOmics, VIB-UGent Center for Medical Biotechnology, Ghent University, Belgium)
- Fabian Egli (ETH Zurich, Switzerland)
- Yufei Shen (Chongqing University of Posts and Telecommunications)
- Michael R. Shortreed (University of Wisconsin–Madison)
- Cheng Chang (State Key Laboratory of Medical Proteomics, Beijing Proteome Research Center)
- Veit Schwämmle (University of Southern Denmark, Denmark)
- Enrique Audain (University of Oldenburg, Germany)
- Juan Antonio Vizcaíno (EMBL-EBI, UK)
- Eric W. Deutsch (Institute for Systems Biology, USA)

### Past contributors

Authors of earlier versions of the specification:

- Anja Füllgrabe (EMBL-EBI, UK)
- Elizaveta Solovyeva (Moscow Institute of Physics and Technology and INEPCP FRCCP RAS, Moscow, Russia)
- Marc Vaudel (University of Bergen, Norway)
- Stefan Schulze (University of Pennsylvania, USA)
- Mathias Wilhelm (Technical University of Munich, Germany)
- Patroklos Samaras (Technical University of Munich, Germany)
- Melanie Christine Föll (Northeastern University, USA)
- Pablo Moreno (EMBL-EBI, UK)
- Johannes Griss (Medical University of Vienna, Austria)
- Mikhail V. Gorshkov (INEPCP FRCCP RAS, Moscow, Russia)
- David Bouyssié (IPBS, University of Toulouse, CNRS, UPS, Toulouse, France)
- Tim Van Den Bossche (Ghent University, Ghent, Belgium)
- Julian Uszkoreit (Ruhr University Bochum, Bochum, Germany)
- Nuno Bandeira (University of California San Diego, USA)
- Mingze Bai (Chongqing University of Posts and Telecommunications, Chongqing, China)
- Hong Wang (Chongqing University of Posts and Telecommunications, China)

The contributors to the templates, the validator (sdrf-pipelines) and the annotated datasets are listed in the [specification](sdrf-proteomics/README.adoc). The list is generated from [`sdrf-proteomics/authors.yaml`](sdrf-proteomics/authors.yaml).

IMPORTANT: If you contribute to the specification, please add your name to [`sdrf-proteomics/authors.yaml`](sdrf-proteomics/authors.yaml).

## Code of Conduct

As part of our efforts toward delivering open and inclusive science, we follow the [Contributor Covenant Code of Conduct for Open Source Projects](https://www.contributor-covenant.org/version/2/0/code_of_conduct/).

## How to cite

- Dai C, Füllgrabe A, Pfeuffer J, Solovyeva EM, Deng J, Moreno P, Kamatchinathan S, Kundu DJ, George N, Fexova S, Grüning B, Föll MC, Griss J, Vaudel M, Audain E, Locard-Paulet M, Turewicz M, Eisenacher M, Uszkoreit J, Van Den Bossche T, Schwämmle V, Webel H, Schulze S, Bouyssié D, Jayaram S, Duggineni VK, Samaras P, Wilhelm M, Choi M, Wang M, Kohlbacher O, Brazma A, Papatheodorou I, Bandeira N, Deutsch EW, Vizcaíno JA, Bai M, Sachsenberg T, Levitsky LI, Perez-Riverol Y. A proteomics sample metadata representation for multiomics integration and big data analysis. Nat Commun. 2021 Oct 6;12(1):5854. doi: 10.1038/s41467-021-26111-3. PMID: 34615866; PMCID: PMC8494749. [Manuscript](https://www.nature.com/articles/s41467-021-26111-3)
- Perez-Riverol, Yasset, European Bioinformatics Community for Mass Spectrometry. "Towards a sample metadata standard in public proteomics repositories." Journal of Proteome Research (2020) [Manuscript](https://pubs.acs.org/doi/abs/10.1021/acs.jproteome.0c00376).


## Copyright notice


    This information is free; you can redistribute it and/or modify it
    under the terms of the GNU General Public License as published by
    the Free Software Foundation; either version 2 of the License, or
    (at your option) any later version.

    This information is distributed in the hope that it will be useful,
    but WITHOUT ANY WARRANTY; without even the implied warranty of
    MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
    GNU General Public License for more details.

    You should have received a copy of the GNU General Public License
    along with this work; if not, write to the Free Software
    Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301, USA.
