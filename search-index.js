// Auto-generated search index - do not edit
const SEARCH_INDEX = [
  {
    "title": "Sample and Data Relationship Format for Proteomics (SDRF-Proteomics)",
    "content": "// suppress inspection \"GrazieInspection\" for whole file\nSample and Data Relationship Format for Proteomics (SDRF-Proteomics)\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n// Links to the other documents of this specification (see ).\n// The PDF links to the published PDFs; the web and GitHub versions link to the pages.\n\nifndef::backend-pdf[]\n\n//GitHub specific settings\n\nStatus of this document\n\nThis document is a PSI Recommendation. It specifies the Sample and Data Relationship Format for Proteomics (SDRF-Proteomics), a standard for sample metadata annotations in public repositories. Distribution is unlimited.\n\n[cols=\"1,3\"]\n\n Document type | PSI Recommendation\n Status | Final\n Version | v{spec-version}\n\n Date | {revdate}\n\n Working groups | PSI Mass Spectrometry and Proteomics Informatics Working Groups\n Replaces | SDRF-Proteomics v1.0.0 (PSI Recommendation, final, 24 May 2023)\n Comments | GitHub issues of the SDRF-Proteomics repository\n\nAbstract\n\nThe Human Proteome Organisation (HUPO) Proteomics Standards Initiative (PSI) defines community standards for data representation in proteomics to facilitate data comparison, exchange, and verification. This document presents a specification for the Sample and Data Relationship Format (SDRF-Proteomics).\n\nFurther detailed information, including any updates to this document, implementations, and examples is available at SDRF GitHub Repository. The official PSI web page for the document is: HUPO-PSI SDRF.\n\nMotivation\n\nPublic proteomics data is valuable, but sample metadata is often missing or stored inconsistently across repositories (e.g., CPTAC uses Excel files, ProteomicsDB captures minimal properties) . This heterogeneity prevents reproducibility and cross-dataset integration.\n\nSDRF-Proteomics addresses this by providing a standard tab-delimited format to capture (Figure 1):\n\n- Sample metadata and characteristics\n- Data file acquisition parameters\n- Sample-to-fil",
    "url": "./specification.html",
    "section": "Core Specification",
    "keywords": "cleavage agent details PRIDE:0000629 disease synthetic peptide HANCESTRO PRIDE:0000447 data file cleavage agent PRIDE:0000627 modification parameters expected organism list MS:1002481 fraction identifier CLO proteomics data acquisition method tissue supergroup organism exclamation PRIDE:0000832 file uri metabolite assignment file sample type sdrf version MS2 analyzer type enrichment process cell type ms2 mass analyzer associated file uri ols_cache EFO label ecotype/cultivar PATO technology type pooled sample PRIDE:0000840 biosample accession number CL collision energy strain or breed comment acquisition method BTO NCIT MS:1003221 PRIDE:0000834 file your biological replicate tissue PRIDE:0000590 sex sampling site organism part sample PRIDE:0000839 source name sdrf template sdrf validation hash PATO:0000461 technical replicate ... disease staging characteristics MS:1000484 age MS developmental stage MS:1001251 PRIDE:0000659 assay name PRIDE:0000630 MONDO cell line instrument cultured cell individual associated data file faims compensation voltage sdrf annotation tool MS:1000206 UBERON MS:1000422 mhc typing PRIDE:0000450 DOID depletion strain/breed factor value PRIDE:0000650"
  },
  {
    "title": "Sample and Data Relationship Format for Proteomics (SDRF-Proteomics)",
    "content": "// suppress inspection \"GrazieInspection\" for whole file\nSample and Data Relationship Format for Proteomics (SDRF-Proteomics)\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n// Links to the other documents of this specification (see ).\n// The PDF links to the published PDFs; the web and GitHub versions link to the pages.\n\nifndef::backend-pdf[]\n\n//GitHub specific settings\n\nStatus of this document\n\nThis document is a PSI Recommendation. It specifies the Sample and Data Relationship Format for Proteomics (SDRF-Proteomics), a standard for sample metadata annotations in public repositories. Distribution is unlimited.\n\n[cols=\"1,3\"]\n\n Document type | PSI Recommendation\n Status | Final\n Version | v{spec-version}\n\n Date | {revdate}\n\n Working groups | PSI Mass Spectrometry and Proteomics Informatics Working Groups\n Replaces | SDRF-Proteomics v1.0.0 (PSI Recommendation, final, 24 May 2023)\n Comments | GitHub issues of the SDRF-Proteomics repository\n\nAbstract\n\nThe Human Proteome Organisation (HUPO) Proteomics Standards Initiative (PSI) defines community standards for data representation in proteomics to facilitate data comparison, exchange, and verification. This document presents a specification for the Sample and Data Relationship Format (SDRF-Proteomics).\n\nFurther detailed information, including any updates to this document, implementations, and examples is available at SDRF GitHub Repository. The official PSI web page for the document is: HUPO-PSI SDRF.\n\nMotivation\n\nPublic proteomics data is valuable, but sample metadata is often missing or stored inconsistently across repositories (e.g., CPTAC uses Excel files, ProteomicsDB captures minimal properties) . This heterogeneity prevents reproducibility and cross-dataset integration.\n\nSDRF-Proteomics addresses this by providing a standard tab-delimited format to capture (Figure 1):\n\n- Sample metadata and characteristics\n- Data file acquisition parameters\n- Sample-to-fil",
    "url": "./specification.html#sample-and-data-relationship-format-for-proteomics-sdrf-proteomics",
    "section": "Core Specification",
    "keywords": "cleavage agent details PRIDE:0000629 disease synthetic peptide HANCESTRO PRIDE:0000447 data file cleavage agent PRIDE:0000627 modification parameters expected organism list MS:1002481 fraction identifier CLO proteomics data acquisition method tissue supergroup organism PRIDE:0000832 file uri metabolite assignment file sample type sdrf version MS2 analyzer type enrichment process cell type ms2 mass analyzer associated file uri EFO label ecotype/cultivar PATO technology type pooled sample PRIDE:0000840 biosample accession number CL collision energy strain or breed comment acquisition method BTO NCIT MS:1003221 PRIDE:0000834 biological replicate tissue PRIDE:0000590 sex sampling site organism part PRIDE:0000839 source name sdrf template sdrf validation hash PATO:0000461 technical replicate ... disease staging MS:1000484 age MS developmental stage MS:1001251 PRIDE:0000659 assay name PRIDE:0000630 MONDO cell line instrument cultured cell individual associated data file faims compensation voltage sdrf annotation tool MS:1000206 UBERON MS:1000422 mhc typing PRIDE:0000450 DOID depletion strain/breed factor value PRIDE:0000650"
  },
  {
    "title": "SDRF Templates Guide",
    "content": "SDRF Templates Guide\n\nifndef::backend-pdf[]\n\nA comprehensive guide for template selection, combination rules, key column guidance, format conventions, and YAML schema definitions. It complements the per-template YAML definitions and auto-generated documentation.\n\n Source of truth: The YAML file for each template (in the sdrf-templates repository) is the authoritative definition of its columns, validators, and metadata. To add, remove, or modify a column, edit the corresponding YAML file. All other documentation \u2014 including this guide \u2014 is derived from or supplements those YAMLs.\n\n YAML templates do not define every possible column. Templates define the most common columns with their validators and requirement levels. Additional terms listed in the SDRF Terms Reference (TERMS.tsv, e.g., characteristics[xenograft], characteristics[mass]) can be added to any SDRF file without needing a corresponding YAML definition. The YAML templates capture what is most frequently needed; TERMS.tsv is an informative registry of recognised column names and ontology mappings, not a normative document.\n\nTemplate files location: sdrf-templates/\n\n[NOTE]\n====\nThis is supplementary document S1 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nTemplate Architecture\n\nLayers\n\nTemplates are organized in a hierarchy with two internal construction layers (base, sample-metadata) and three user-facing layers (technology, sample, experiment):\n\nbase                         Infrastructure (identifiers, data files, versioning)     [internal]\n  sample-metadata            Shared sample biology (organism, tissue, disease)        [internal]\n    technology templates     MS or affinity proteomics columns                        [layer: technology]\n    organism templates       Species-specific metadata (human, vertebrates, etc.)     [layer: sample]\n    clinic",
    "url": "./templates.html",
    "section": "Templates Guide",
    "keywords": "last mass synthetic peptide total nitrogen content soil texture XLMOD:02010 body MIXS:0000315 bacterial production cleavage agent plate cross-linker ammonium MIXS:0000508 MIXS:0000738 mean seasonal temperature PMID:12345678 water body type host body temperature total organic carbon method MIXS:0000325 dissolved inorganic nitrogen MIXS:0000204 carrier channel current land use soil type method MIXS:0000884 tissue supergroup size-fraction lower threshold MIXS:0000337 MIXS:0000650 organism spatial coordinates antibiotic treatment targeted technique total nitrogen content method sample collection time particulate organic carbon MIXS:0000706 ms min mz cell type menopausal status MIXS:0000751 internal standard sample storage temperature genotype MIXS:0000811 XLMOD:02126 host age MS:1003246 MIXS:0000544 MIXS:0000684 mhc protein complex MIXS:0000427 MIXS:0000183 MIXS:0000264 MIXS:0000872 ms2 scan range gradient downward PAR isolation window width MS:1001309 calcium treatment status history of flooding MIXS:0000335 density MS:1000598 horizon method total depth of water volume MIXS:0000340 MIXS:0000339 environmental medium host subject id water content alkalinity chromatography duration local environmental context host contamination table ms max rt MS:1003353 quenching reagent NCIT biological replicate microbial biomass tot normalization method extreme unusual properties of heavy metals method excluding total phosphorus soil local classification method MIXS:0000861 MIXS:0000421 dissolved carbon dioxide particulate organic nitrogen organic matter mock community organic carbon petroleum hydrocarbon pooling of DNA extracts MIXS:0000103 PRIDE:0000893 sdrf template sdrf validation hash MIXS:0000502 technical replicate MIXS:0000426 dissolved inorganic phosphorus host sex organism count metabolite_profiling disease staging cells per well age biorepository xenograft host pulse fractionation method pos developmental stage MIXS:0000755 protein separation method MS:1000133 MIXS:0000741 prefilter type host total mass silicate MIXS:0000263 PRIDE:0000630 MIXS:0000754 passage number ms3 scan range MONDO MIXS:0000312 cell line instrument diether lipids ms2 resolution metabolite assignment file md5 number of MS2 spectra ihmc medication code separation method MIXS:0000328 tumor grading MIXS:0000135 PRIDE:0000450 prefix depletion factor value MIXS:0000874 MIXS:0000181 MIXS:0000329 PRIDE:0000629 cell diameter MIXS:0000102 MIXS:0000310 glucosidase activity MIXS:0000322 MIXS:0000179 history of agrochemical additions prefix__suffix host body-mass index cell viability MIXS:0000176 host body product total dissolved copper concentration lc batch chlorophyll enrichment marker MIXS:0000719 MIXS:0000205 bishomohopanol weight MIXS:0001080 fragment mass tolerance MIXS:0000119 MIXS:0000191 redox potential sample matrix chloride history of fire MIXS:0000895 growth condition MIXS:0000698 soil taxonomic local classification total inorganic nitrogen sample collection method MIXS:0000282 soil taxonomic of FAO classification microbial biomass method mean seasonal precipitation pre-existing condition metabolite assignment file MIXS:0000652 aluminum saturation bromide MIXS:0000274 enrichment process MIXS:0000116 material type MIXS:0000365 MIXS:0000185 MIXS:0000433 phospholipid fatty acid processed data file ms2 mass analyzer CHEBI potassium dissolved oxygen sulfate label host family relationship precursor mass tolerance MIXS:0000725 exposure duration MIXS:0000747 mean friction velocity MIXS:0000018 host genotype history of previous land use method filter type total particulate carbon MS:1001917 MIXS:0000110 MIXS:0000752 MIXS:0000905 link classification information PATO MIXS:0000430 technology type sample storage PRIDE:0000894 dissolved inorganic carbon alkylation reagent soil horizon MIXS:0000031 MIXS:0000515 host disease status chromatography type antibody enrichment side scatter MIXS:0000753 analyte class MIXS:0000010 panel name MS:1001304 host diet MIXS:0000175 sex dia method dissolved hydrogen weiss grade sampling site MIXS:0000498 environmental sample type whitespace host organism history of tillage chemical administration cardinality PATO:0000461 MIXS:0000744 cellosaurus accession XLMOD:02001 depth current vegetation method drainage classification MS biomass estimation perturbation contaminant database medication MS:1001251 nitrogen single cell isolation protocol DIA method MS:1003354 MIXS:0000320 MIXS:0000331 alkyl diethers with fluorescence MIXS:0000639 MIXS:0000750 XLMOD:02000 MIXS:0000424 MIXS:0000173 MIXS:0000321 accession clinical history PRIDE:0000650 ms max charge scan polarity scan window upper limit reduction reagent PMID:98765432 not chromatography column elevation quantification unit cleavage agent details MIXS:0000490 disease UO:0000189 host occupation MIXS:0000184 gc column extraction method MIXS:0000316 MIXS:0000343 dukes stage altitude link to additional analysis of link climate information data file dilution loc phosphate sulfide size-fraction upper threshold survival time ann arbor stage ms min charge sample storage duration MIXS:0000704 current vegetation fraction identifier MIXS:0000136 MIXS:0000703 liver disorder slope gradient MS:1001306 MIXS:0000334 biomass proteomics data acquisition method ms3 max mz MIXS:0000428 MIXS:0000333 MIXS:0000106 MIXS:0000423 ms1 resolution nanopots chip version MIXS:0000425 sample type host body site CHMO:0001024 MIXS:0000314 biopsy site tissue mass MIXS:0000280 MIXS:0000683 total dissolved cobalt concentration ion source tumor size Disease MIXS:0000317 light intensity cell identifier section pooled sample microbiome source MIXS:0000172 history of previous land use treatment response cell cycle phase oxygenation status of sample sampling depth zone turbidity biosample accession number CL MIXS:0000516 collision energy MIXS:0000177 atmospheric data soluble reactive phosphorus gastrointestinal tract disorder last follow up UO MIXS:0000162 MIXS:0000327 crosslink enrichment method filter size histologic subtype reference channel scan window lower limit MIXS:0000736 HP total nitrogen concentration collection date MIXS:0000141 org flow rate soil type MIXS:0000897 MIXS:0000113 ms2 max mz dissociation method XLMOD:00004 organism part aluminum saturation method sample preparation batch tissue section source name MIXS:0000870 sample storage location broad-scale environmental context ms min rt MIXS:0000533 MS:1000008 ... chemical cross-linking coupled with ms crosslinking reaction time MIXS:0000298 platform pH method host last meal ms2 min mz soil texture method total dissolved zinc concentration storage conditions MIXS:0001086 lot number MIXS:0000093 MIXS:0000888 mitotic rate MIXS:0000530 assay name total dissolved iron concentration individual MIXS:0000319 genetic modification ph MIXS:0000436 MIXS:0001107 smoking status GO:0042611 MIXS:0000607 of_columns_no_duplicate mhc typing photon flux MIXS:0000324 slope aspect host phenotype culture medium miscellaneous parameter total dissolved nickel concentration metastasis site MIXS:0000634 PRIDE:0000447 conductivity crosslinker to protein ratio salinity bacterial respiration MIXS:0000180 special diet pressure PRIDE:0000627 ethnicity modification parameters dose expected organism list MIXS:0000338 total organic carbon phaeopigments extraction solvent project name ms3 min mz MIXS:0000092 MIXS:0000896 CHMO:0002302 phenotype MIXS:0000111 mhc typing method primary production elution conditions history of extreme event spiked compound positive derivatization name UO:0000010 tidal stage suspended particulate matter sdrf version MIXS:0000735 MIXS:0000745 mobile phase a oven program total dissolved cadmium concentration raw data file md5 body_mass alkalinity method MIXS:0000255 subject MS:1003352 height other MIXS:0000318 ms min im GO sampling time MIXS:0000178 dissolved organic nitrogen acquisition date lcm microscope model immunopeptidome enrichment method precursor mass range MIXS:0000504 MIXS:0001081 microfluidics chip type MIXS:0000117 MIXS:0000434 observed host symbionts strain or breed magnesium CHMO:0001025 forward scatter MIXS:0000014 ms1 scan range comment sample volume or weight for DNA extraction acquisition method mean annual temperature MIXS:0000140 MIXS:0000174 cellosaurus name tumor stage carrier gas sdrf ... crosslinking temperature tumor mass tissue sample name mobile phase b MS:1003351 body mass index exclusive mock community composition medical history performed processed data file md5 MIXS:0000137 MIXS:0000435 MIXS:0000412 total dissolved manganese concentration MIXS:0000336 MIXS:0001106 mean peak friction velocity cell line authentication metagenome accession bacterial carbon production aminopeptidase activity ancestry category extreme unusual properties of heavy metals ms max mz facs sorting mode number of MS1 spectra host height top-down approach derivatization agent gleason score geographic location dissolved organic carbon sieving organic nitrogen MIXS:0000505 PRIDE:0000659 MIXS:0000182 facs nozzle size soil water content method MIXS:0000869 profile position MIXS:0000330 nitrate sodium compound MIXS:0001298 treatment temperature water current crosslink distance nitrite total dissolved nitrogen carbon nitrogen ratio n-alkanes MIXS:0000323 faims compensation voltage sdrf annotation tool crosslinker concentration mean annual precipitation MIXS:0000429 crop rotation MS:1000422 MIXS:0000867 MS:1000044 ms max im MIXS:0001097 clinical data"
  },
  {
    "title": "SDRF Templates Guide",
    "content": "SDRF Templates Guide\n\nifndef::backend-pdf[]\n\nA comprehensive guide for template selection, combination rules, key column guidance, format conventions, and YAML schema definitions. It complements the per-template YAML definitions and auto-generated documentation.\n\n Source of truth: The YAML file for each template (in the sdrf-templates repository) is the authoritative definition of its columns, validators, and metadata. To add, remove, or modify a column, edit the corresponding YAML file. All other documentation \u2014 including this guide \u2014 is derived from or supplements those YAMLs.\n\n YAML templates do not define every possible column. Templates define the most common columns with their validators and requirement levels. Additional terms listed in the SDRF Terms Reference (TERMS.tsv, e.g., characteristics[xenograft], characteristics[mass]) can be added to any SDRF file without needing a corresponding YAML definition. The YAML templates capture what is most frequently needed; TERMS.tsv is an informative registry of recognised column names and ontology mappings, not a normative document.\n\nTemplate files location: sdrf-templates/\n\n[NOTE]\n====\nThis is supplementary document S1 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nTemplate Architecture\n\nLayers\n\nTemplates are organized in a hierarchy with two internal construction layers (base, sample-metadata) and three user-facing layers (technology, sample, experiment):\n\nbase                         Infrastructure (identifiers, data files, versioning)     [internal]\n  sample-metadata            Shared sample biology (organism, tissue, disease)        [internal]\n    technology templates     MS or affinity proteomics columns                        [layer: technology]\n    organism templates       Species-specific metadata (human, vertebrates, etc.)     [layer: sample]\n    clinic",
    "url": "./templates.html#sdrf-templates-guide",
    "section": "Templates Guide",
    "keywords": "mass synthetic peptide total nitrogen content soil texture XLMOD:02010 MIXS:0000315 bacterial production cleavage agent plate cross-linker ammonium MIXS:0000508 MIXS:0000738 mean seasonal temperature PMID:12345678 water body type host body temperature total organic carbon method MIXS:0000325 dissolved inorganic nitrogen MIXS:0000204 carrier channel current land use soil type method MIXS:0000884 tissue supergroup size-fraction lower threshold MIXS:0000337 MIXS:0000650 organism spatial coordinates antibiotic treatment targeted technique total nitrogen content method sample collection time particulate organic carbon MIXS:0000706 ms min mz cell type menopausal status MIXS:0000751 internal standard sample storage temperature genotype MIXS:0000811 XLMOD:02126 host age MS:1003246 MIXS:0000544 MIXS:0000684 mhc protein complex MIXS:0000427 MIXS:0000183 MIXS:0000264 MIXS:0000872 ms2 scan range gradient downward PAR isolation window width MS:1001309 calcium treatment status history of flooding MIXS:0000335 density MS:1000598 horizon method total depth of water volume MIXS:0000340 MIXS:0000339 environmental medium host subject id water content alkalinity chromatography duration local environmental context host contamination ms max rt MS:1003353 quenching reagent NCIT biological replicate microbial biomass normalization method extreme unusual properties of heavy metals method total phosphorus soil local classification method MIXS:0000861 MIXS:0000421 dissolved carbon dioxide particulate organic nitrogen organic matter mock community organic carbon petroleum hydrocarbon pooling of DNA extracts MIXS:0000103 PRIDE:0000893 sdrf template sdrf validation hash MIXS:0000502 technical replicate MIXS:0000426 dissolved inorganic phosphorus host sex organism count disease staging cells per well age biorepository xenograft host pulse fractionation method developmental stage MIXS:0000755 protein separation method MS:1000133 MIXS:0000741 prefilter type host total mass silicate MIXS:0000263 PRIDE:0000630 MIXS:0000754 passage number ms3 scan range MONDO MIXS:0000312 cell line instrument diether lipids ms2 resolution metabolite assignment file md5 number of MS2 spectra ihmc medication code separation method MIXS:0000328 tumor grading MIXS:0000135 PRIDE:0000450 depletion factor value MIXS:0000874 MIXS:0000181 MIXS:0000329 PRIDE:0000629 cell diameter MIXS:0000102 MIXS:0000310 glucosidase activity MIXS:0000322 MIXS:0000179 history of agrochemical additions host body-mass index cell viability MIXS:0000176 host body product total dissolved copper concentration lc batch chlorophyll enrichment marker MIXS:0000719 MIXS:0000205 bishomohopanol weight MIXS:0001080 fragment mass tolerance MIXS:0000119 MIXS:0000191 redox potential sample matrix chloride history of fire MIXS:0000895 growth condition MIXS:0000698 soil taxonomic local classification total inorganic nitrogen sample collection method MIXS:0000282 soil taxonomic of FAO classification microbial biomass method mean seasonal precipitation pre-existing condition metabolite assignment file MIXS:0000652 aluminum saturation bromide MIXS:0000274 enrichment process MIXS:0000116 material type MIXS:0000365 MIXS:0000185 MIXS:0000433 phospholipid fatty acid processed data file ms2 mass analyzer CHEBI potassium dissolved oxygen sulfate label host family relationship precursor mass tolerance MIXS:0000725 exposure duration MIXS:0000747 mean friction velocity MIXS:0000018 host genotype history of previous land use method filter type total particulate carbon MS:1001917 MIXS:0000110 MIXS:0000752 MIXS:0000905 link classification information PATO MIXS:0000430 technology type sample storage PRIDE:0000894 dissolved inorganic carbon alkylation reagent soil horizon MIXS:0000031 MIXS:0000515 host disease status chromatography type antibody enrichment side scatter MIXS:0000753 analyte class MIXS:0000010 panel name MS:1001304 host diet MIXS:0000175 sex dia method dissolved hydrogen weiss grade sampling site MIXS:0000498 environmental sample type host organism history of tillage chemical administration PATO:0000461 MIXS:0000744 cellosaurus accession XLMOD:02001 depth current vegetation method drainage classification MS biomass estimation perturbation contaminant database MS:1001251 nitrogen single cell isolation protocol DIA method MS:1003354 MIXS:0000320 MIXS:0000331 alkyl diethers fluorescence MIXS:0000639 MIXS:0000750 XLMOD:02000 MIXS:0000424 MIXS:0000173 MIXS:0000321 clinical history PRIDE:0000650 ms max charge scan polarity scan window upper limit reduction reagent PMID:98765432 chromatography column elevation quantification unit cleavage agent details MIXS:0000490 disease UO:0000189 host occupation MIXS:0000184 gc column extraction method MIXS:0000316 MIXS:0000343 dukes stage altitude link to additional analysis link climate information data file dilution phosphate sulfide size-fraction upper threshold survival time ann arbor stage ms min charge sample storage duration MIXS:0000704 current vegetation fraction identifier MIXS:0000136 MIXS:0000703 liver disorder slope gradient MS:1001306 MIXS:0000334 biomass proteomics data acquisition method ms3 max mz MIXS:0000428 MIXS:0000333 MIXS:0000106 MIXS:0000423 ms1 resolution nanopots chip version MIXS:0000425 sample type host body site CHMO:0001024 MIXS:0000314 biopsy site tissue mass MIXS:0000280 MIXS:0000683 total dissolved cobalt concentration ion source tumor size Disease MIXS:0000317 light intensity cell identifier pooled sample microbiome source MIXS:0000172 history of previous land use treatment response cell cycle phase oxygenation status of sample sampling depth zone turbidity biosample accession number CL MIXS:0000516 collision energy MIXS:0000177 atmospheric data soluble reactive phosphorus gastrointestinal tract disorder last follow up UO MIXS:0000162 MIXS:0000327 crosslink enrichment method filter size histologic subtype reference channel scan window lower limit MIXS:0000736 HP total nitrogen concentration collection date MIXS:0000141 flow rate soil type MIXS:0000897 MIXS:0000113 ms2 max mz dissociation method XLMOD:00004 organism part aluminum saturation method sample preparation batch tissue section source name MIXS:0000870 sample storage location broad-scale environmental context ms min rt MIXS:0000533 MS:1000008 ... chemical cross-linking coupled with ms crosslinking reaction time MIXS:0000298 platform pH method host last meal ms2 min mz soil texture method total dissolved zinc concentration storage conditions MIXS:0001086 lot number MIXS:0000093 MIXS:0000888 mitotic rate MIXS:0000530 assay name total dissolved iron concentration individual MIXS:0000319 genetic modification ph MIXS:0000436 MIXS:0001107 smoking status GO:0042611 MIXS:0000607 mhc typing photon flux MIXS:0000324 slope aspect host phenotype culture medium miscellaneous parameter total dissolved nickel concentration metastasis site MIXS:0000634 PRIDE:0000447 conductivity crosslinker to protein ratio salinity bacterial respiration MIXS:0000180 special diet pressure PRIDE:0000627 ethnicity modification parameters dose expected organism list MIXS:0000338 total organic carbon phaeopigments extraction solvent project name ms3 min mz MIXS:0000092 MIXS:0000896 CHMO:0002302 phenotype MIXS:0000111 mhc typing method primary production elution conditions history of extreme event spiked compound derivatization UO:0000010 tidal stage suspended particulate matter sdrf version MIXS:0000735 MIXS:0000745 mobile phase a oven program total dissolved cadmium concentration raw data file md5 alkalinity method MIXS:0000255 MS:1003352 height MIXS:0000318 ms min im GO sampling time MIXS:0000178 dissolved organic nitrogen acquisition date lcm microscope model immunopeptidome enrichment method precursor mass range MIXS:0000504 MIXS:0001081 microfluidics chip type MIXS:0000117 MIXS:0000434 observed host symbionts strain or breed magnesium CHMO:0001025 forward scatter MIXS:0000014 ms1 scan range comment sample volume or weight for DNA extraction acquisition method mean annual temperature MIXS:0000140 MIXS:0000174 cellosaurus name tumor stage carrier gas sdrf ... crosslinking temperature tumor mass tissue sample name mobile phase b MS:1003351 body mass index mock community composition medical history performed processed data file md5 MIXS:0000137 MIXS:0000435 MIXS:0000412 total dissolved manganese concentration MIXS:0000336 MIXS:0001106 mean peak friction velocity cell line authentication metagenome accession bacterial carbon production aminopeptidase activity ancestry category extreme unusual properties of heavy metals ms max mz facs sorting mode number of MS1 spectra host height top-down approach derivatization agent gleason score geographic location dissolved organic carbon sieving organic nitrogen MIXS:0000505 PRIDE:0000659 MIXS:0000182 facs nozzle size soil water content method MIXS:0000869 profile position MIXS:0000330 nitrate sodium compound MIXS:0001298 treatment temperature water current crosslink distance nitrite total dissolved nitrogen carbon nitrogen ratio n-alkanes MIXS:0000323 faims compensation voltage sdrf annotation tool crosslinker concentration mean annual precipitation MIXS:0000429 crop rotation MS:1000422 MIXS:0000867 MS:1000044 ms max im MIXS:0001097 clinical data"
  },
  {
    "title": "SDRF-Proteomics: Tool Support",
    "content": "SDRF-Proteomics: Tool Support\n\nifndef::backend-pdf[]\n\n//GitHub specific settings\n\n[NOTE]\n====\nThis is supplementary document S4 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nIntroduction\n\nThis document provides an overview of tools that support the SDRF-Proteomics format. These tools are developed by the community to help researchers create, validate, and use SDRF files in their proteomics workflows.\n\nThe tools are organized into three categories:\n\n* Annotators: Tools for creating and editing SDRF files\n* Validators: Tools for validating SDRF files against the specification\n* Analysis Tools: Proteomics analysis pipelines that accept SDRF as input\n\nAnnotators\n\nAnnotator tools help researchers create SDRF files from scratch or from existing metadata. These tools typically provide user-friendly interfaces to guide users through the annotation process.\n\nlesSDRF\n\nlesSDRF is a web-based tool for creating SDRF files with minimal effort.\n\nFeature |Description\n\nType\nWeb application\n\nURL\n\nDescription\nA streamlined web interface for creating SDRF-Proteomics files. The tool guides users through the annotation process with an intuitive form-based interface, reducing the complexity of manual SDRF creation.\n\nKey Features\na|\n* Interactive web-based interface\n* Template-based annotation\n* Real-time validation feedback\n* Export to SDRF-Proteomics format\n\nPublication\nClaeys T, Van Den Bossche T, Perez-Riverol Y, Gevaert K, Vizca\u00edno JA, Martens L. lesSDRF is more: maximizing the value of proteomics data through streamlined metadata annotation. Nature Communications 14, 6743 (2023).\n\nCupCAKE\n\nCupCAKE (Curation Portal for Curation, Annotation, and Knowledge Extraction) is a comprehensive platform for proteomics data annotation.\n\nFeature |Description\n\nType\nWeb application\n\nRepository\n\nDescription\nCupCAKE provides a web-based platform",
    "url": "./tools.html",
    "section": "Tool Support",
    "keywords": "label exclamation"
  },
  {
    "title": "SDRF-Proteomics: Tool Support",
    "content": "SDRF-Proteomics: Tool Support\n\nifndef::backend-pdf[]\n\n//GitHub specific settings\n\n[NOTE]\n====\nThis is supplementary document S4 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nIntroduction\n\nThis document provides an overview of tools that support the SDRF-Proteomics format. These tools are developed by the community to help researchers create, validate, and use SDRF files in their proteomics workflows.\n\nThe tools are organized into three categories:\n\n* Annotators: Tools for creating and editing SDRF files\n* Validators: Tools for validating SDRF files against the specification\n* Analysis Tools: Proteomics analysis pipelines that accept SDRF as input\n\nAnnotators\n\nAnnotator tools help researchers create SDRF files from scratch or from existing metadata. These tools typically provide user-friendly interfaces to guide users through the annotation process.\n\nlesSDRF\n\nlesSDRF is a web-based tool for creating SDRF files with minimal effort.\n\nFeature |Description\n\nType\nWeb application\n\nURL\n\nDescription\nA streamlined web interface for creating SDRF-Proteomics files. The tool guides users through the annotation process with an intuitive form-based interface, reducing the complexity of manual SDRF creation.\n\nKey Features\na|\n* Interactive web-based interface\n* Template-based annotation\n* Real-time validation feedback\n* Export to SDRF-Proteomics format\n\nPublication\nClaeys T, Van Den Bossche T, Perez-Riverol Y, Gevaert K, Vizca\u00edno JA, Martens L. lesSDRF is more: maximizing the value of proteomics data through streamlined metadata annotation. Nature Communications 14, 6743 (2023).\n\nCupCAKE\n\nCupCAKE (Curation Portal for Curation, Annotation, and Knowledge Extraction) is a comprehensive platform for proteomics data annotation.\n\nFeature |Description\n\nType\nWeb application\n\nRepository\n\nDescription\nCupCAKE provides a web-based platform",
    "url": "./tools.html#sdrf-proteomics-tool-support",
    "section": "Tool Support",
    "keywords": "label"
  },
  {
    "title": "Sample Metadata Guidelines",
    "content": "Sample Metadata Guidelines\n\nifndef::backend-pdf[]\n\n[NOTE]\n====\nThis is supplementary document S2 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nIntroduction\n\nThis document provides guidelines for annotating general sample metadata in SDRF-Proteomics format. These guidelines apply to samples from any organism (human, animal, plant, microorganism).\n\nFor human-specific metadata (disease staging, comorbidities, treatment history), see Human Template.\n\nVersion 2.0.0\n\nColumns Beyond the YAML Templates\n\nThe YAML templates define the most common columns with validators and requirement levels. However, not every recognised SDRF column needs a YAML definition. The file TERMS.tsv (SDRF Terms Reference) is an informative registry of column names, ontology mappings, and allowed values; it is not one of the normative documents of the specification. Submitters may add any term listed in TERMS.tsv (e.g., characteristics[xenograft], characteristics[mass]) to their SDRF file even if no YAML template includes it, following the rules in Extending Templates of the specification. Such columns are not subject to template-level validation.\n\nBest Practices\n\n1. Write ontology values as the ontology labels them (see ); reserved words are always lowercase.\n2. Use ontology terms mapped to MONDO (diseases), CL/BTO/CLO (cell types), UBERON (anatomy), PATO (phenotypes).\n3. Be consistent with format across all samples in a dataset.\n4. Document unknowns using not available (unknown) or not applicable (not relevant) - never leave cells empty.\n5. Validate before submission using sdrf-pipelines to check ontology mappings.\n\nGeneral Formatting Conventions\n\nCapitalization Rules\n\nThe specification sets the rule (Format rules): cell values are compared case-insensitively, reserved words are written in lowercase, and ontology labels are written as the on",
    "url": "./sample-guidelines.html",
    "section": "Sample Metadata Guidelines",
    "keywords": "enrichment process mass BTO age disease EFO:0000651 xenograft material type UBERON:0000948 CL:0000624 cell type synthetic peptide PRIDE:0000837 CL:0000066 CL:0000235 EFO NCIT UBERON:0000955 developmental stage genotype label factor value tissue UBERON:0002107 UBERON:0001969 body mass index MONDO cell line dose sex PATO individual compound treatment sampling time CLO phenotype sampling site smoking status organism part EFO:0007725 CL:0000815 MONDO:0004989 EFO:0009090 CL:0000057 CL UBERON source name tissue supergroup DOID spiked compound organism depletion PATO:0000047 PATO:0000461 CL:0000084 EFO:0004340 exclamation CL:0000236"
  },
  {
    "title": "Sample Metadata Guidelines",
    "content": "Sample Metadata Guidelines\n\nifndef::backend-pdf[]\n\n[NOTE]\n====\nThis is supplementary document S2 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nIntroduction\n\nThis document provides guidelines for annotating general sample metadata in SDRF-Proteomics format. These guidelines apply to samples from any organism (human, animal, plant, microorganism).\n\nFor human-specific metadata (disease staging, comorbidities, treatment history), see Human Template.\n\nVersion 2.0.0\n\nColumns Beyond the YAML Templates\n\nThe YAML templates define the most common columns with validators and requirement levels. However, not every recognised SDRF column needs a YAML definition. The file TERMS.tsv (SDRF Terms Reference) is an informative registry of column names, ontology mappings, and allowed values; it is not one of the normative documents of the specification. Submitters may add any term listed in TERMS.tsv (e.g., characteristics[xenograft], characteristics[mass]) to their SDRF file even if no YAML template includes it, following the rules in Extending Templates of the specification. Such columns are not subject to template-level validation.\n\nBest Practices\n\n1. Write ontology values as the ontology labels them (see ); reserved words are always lowercase.\n2. Use ontology terms mapped to MONDO (diseases), CL/BTO/CLO (cell types), UBERON (anatomy), PATO (phenotypes).\n3. Be consistent with format across all samples in a dataset.\n4. Document unknowns using not available (unknown) or not applicable (not relevant) - never leave cells empty.\n5. Validate before submission using sdrf-pipelines to check ontology mappings.\n\nGeneral Formatting Conventions\n\nCapitalization Rules\n\nThe specification sets the rule (Format rules): cell values are compared case-insensitively, reserved words are written in lowercase, and ontology labels are written as the on",
    "url": "./sample-guidelines.html#sample-metadata-guidelines",
    "section": "Sample Metadata Guidelines",
    "keywords": "enrichment process mass BTO age disease EFO:0000651 xenograft material type UBERON:0000948 CL:0000624 cell type synthetic peptide PRIDE:0000837 CL:0000066 CL:0000235 EFO NCIT UBERON:0000955 developmental stage genotype label factor value tissue UBERON:0002107 UBERON:0001969 body mass index MONDO cell line dose sex PATO individual compound treatment sampling time CLO phenotype sampling site smoking status organism part EFO:0007725 CL:0000815 MONDO:0004989 EFO:0009090 CL:0000057 CL UBERON source name tissue supergroup DOID spiked compound organism depletion PATO:0000047 PATO:0000461 CL:0000084 EFO:0004340 CL:0000236"
  },
  {
    "title": "Data Analysis Metadata Guidelines",
    "content": "Data Analysis Metadata Guidelines\n\nifndef::backend-pdf[]\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n//GitHub specific settings\n\n[NOTE]\n====\nThis is supplementary document S3 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nStatus of this Guideline\n\nThis document provides information about the data analysis metadata guidelines for SDRF-Proteomics. These guidelines extend the core SDRF-Proteomics specification to capture computational analysis parameters that are essential for reproducibility and re-analysis of proteomics datasets.\n\nScope: Bottom-up LC-MS proteomics experiments without labeling\n\nAbstract\n\nThe Data Analysis Metadata Guidelines define standardized parameters to capture computational analysis settings in SDRF-Proteomics files. These guidelines address the critical need for reproducible data analysis by providing machine-readable descriptions of key analysis parameters, enabling transparent re-processing and validation of proteomics results.\n\nMotivation\n\nThe Reproducibility Challenge\n\nDifferently parametrized data analysis and usage of different software tools and algorithms often lead to substantially different results, creating significant challenges for the reproducibility of proteomics research findings.\n\nObjectives\n\nThese guidelines tackle these challenges by:\n\n- Standardizing Parameter Documentation: Adding a set of generalized parameters to the SDRF file format to facilitate reproducing data analysis results\n- Enabling Cross-Platform Analysis: Providing standardized parameter descriptions that can be interpreted across different analysis pipelines\n- Supporting Workflow Standardization: Contributing to the standardization of data analysis workflows and their settings\n\nDevelopment Context\n\nThe collection and definition of these parame",
    "url": "./data-analysis.html",
    "section": "Data Analysis Metadata Guidelines",
    "keywords": "maximum peptide length comment reverse ions fdr on protein level fdr on peptide level MS minimum number of peptides per protein minimum peptide length parameter name de novo quantification method fdr on psm level threshold for statistical test fdr num match_between maximum allowed modifications allowed miscleavages normalization method forward ions summarization to peptides method peptide error isotope error range precursor minimum precursor charge add decoys protein inference method num peptide hits transformation of quantitative values fdr run match between runs summarization to proteins method method for correction of multiple testing exclamation run statistical tests maximum precursor charge"
  },
  {
    "title": "Data Analysis Metadata Guidelines",
    "content": "Data Analysis Metadata Guidelines\n\nifndef::backend-pdf[]\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n//GitHub specific settings\n\n[NOTE]\n====\nThis is supplementary document S3 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nStatus of this Guideline\n\nThis document provides information about the data analysis metadata guidelines for SDRF-Proteomics. These guidelines extend the core SDRF-Proteomics specification to capture computational analysis parameters that are essential for reproducibility and re-analysis of proteomics datasets.\n\nScope: Bottom-up LC-MS proteomics experiments without labeling\n\nAbstract\n\nThe Data Analysis Metadata Guidelines define standardized parameters to capture computational analysis settings in SDRF-Proteomics files. These guidelines address the critical need for reproducible data analysis by providing machine-readable descriptions of key analysis parameters, enabling transparent re-processing and validation of proteomics results.\n\nMotivation\n\nThe Reproducibility Challenge\n\nDifferently parametrized data analysis and usage of different software tools and algorithms often lead to substantially different results, creating significant challenges for the reproducibility of proteomics research findings.\n\nObjectives\n\nThese guidelines tackle these challenges by:\n\n- Standardizing Parameter Documentation: Adding a set of generalized parameters to the SDRF file format to facilitate reproducing data analysis results\n- Enabling Cross-Platform Analysis: Providing standardized parameter descriptions that can be interpreted across different analysis pipelines\n- Supporting Workflow Standardization: Contributing to the standardization of data analysis workflows and their settings\n\nDevelopment Context\n\nThe collection and definition of these parame",
    "url": "./data-analysis.html#data-analysis-metadata-guidelines",
    "section": "Data Analysis Metadata Guidelines",
    "keywords": "maximum peptide length comment reverse ions fdr on protein level fdr on peptide level MS minimum number of peptides per protein minimum peptide length parameter name quantification method fdr on psm level threshold for statistical test fdr maximum allowed modifications allowed miscleavages normalization method forward ions summarization to peptides method isotope error range minimum precursor charge add decoys protein inference method num peptide hits transformation of quantitative values run match between runs summarization to proteins method method for correction of multiple testing run statistical tests maximum precursor charge"
  },
  {
    "title": "Affinity Proteomics Template",
    "content": "SDRF template for affinity-based proteomics experiments (Olink, SomaScan, NULISA). This is the base template for all affinity proteomics experiments. The affinity-proteomics template is one of three usable-alone technology templates. It\ncovers antibody-based (Olink PEA, NULISA) and aptamer-based (SomaScan) proteomics platforms.\n\nUse this template directly for affinity experiments and combine with an organism template.\n\nKey differences from ms-proteomics:\n- No sample preparation chemistry columns (no digestion, reduction, alkylation).\n- `characteristics[sample type]` is required to distinguish study samples from controls and\n  reference materials used for assay calibration/quality control (e.g. study sample,\n  negative control, positive control, calibrator, plate control, quality control sample).\n- `comment[platform]` identifies the specific instrument/platform.\n- `comment[panel name]` is RECOMMENDED, but it MUST be provided when `comment[platform]`\n  refers to a platform family with multiple panels/menus and the panel/menu cannot be\n  uniquely inferred (e.g., `Olink Target 96`, `SomaScan Assay v5.0`).\n- `comment[quantification unit]`: NPX for Olink, RFU for SomaScan, NPQ for NULISA.\n- `characteristics[sample matrix]`: The biological fluid analyzed (serum, plasma, CSF, etc.).\n- `comment[dilution]`: Recommended; record the sample dilution (bin) each measurement comes from, especially for SomaScan.\n- `comment[lot number]`: Optional reagent lot for traceability.\n- `comment[normalization method]`: Recommended; how data was normalized (plate control, bridge, ANML, etc.), with the version where applicable.\n\nMutually exclusive with ms-proteomics and ms-metabolomics.\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organ",
    "url": "./templates/affinity-proteomics.html",
    "section": "Technology Template",
    "keywords": "r characteristics[sample type] comment[sdrf annotation tool] u e f characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[tissue supergroup] a x proteomics characteristics[sampling time] comment[plate]   comment[quantification unit] assay name characteristics[material type] characteristics[disease] technology comment[platform] l comment[technical replicate] characteristics[cell type] comment[panel name] technology type comment[sdrf validation hash] z comment[instrument] q k characteristics[spiked compound] characteristics[biosample accession number] comment[lot number] comment[sdrf version] y v b characteristics[synthetic peptide] comment[normalization method] characteristics[sample matrix] i characteristics[organism] s h characteristics[pooled sample] source name m d affinity comment[dilution] o characteristics[tissue mass] characteristics[treatment] characteristics[organism part] comment[data file] c g p t"
  },
  {
    "title": "Base Template",
    "content": "Base SDRF template with infrastructure columns (identifiers, data files, versioning) inherited by all proteomics templates. This is a construction artifact and cannot be used directly. The base template provides the foundational columns inherited by every SDRF file.\nIt is never used directly \u2014 all other templates inherit from it through sample-metadata.\n\nKey conventions:\n- `source name` must be unique per biological sample across the entire SDRF file.\n- `assay name` must be unique per data acquisition run.\n- `comment[data file]` must exactly match the filename deposited in the data repository.\n- `comment[technical replicate]` starts at 1 for each biological sample.\n- `comment[sdrf template]` records which templates were combined, using format\n  `NT=template_name;VV=vX.Y.Z` or `template_name vX.Y.Z`.\n\nValidation rules enforced at this level:\n- No trailing whitespace in any cell.\n- No empty cells allowed.\n- The combination of source name + assay name must be unique (no duplicate rows).\n- Column order must follow the template definition order.\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking",
    "url": "./templates/base.html",
    "section": "Internal Template",
    "keywords": "r characteristics[sample type] comment[sdrf annotation tool] e u f comment[sdrf template] n a   assay name base l comment[technical replicate] technology type comment[sdrf validation hash] y comment[sdrf version] v i s h source name m d o comment[data file] c g p t"
  },
  {
    "title": "Cell Lines Template",
    "content": "SDRF template for cell line samples with Cellosaurus-based annotation. Cell lines can originate from any organism - combine with appropriate organism template (human for HeLa, vertebrates for NIH 3T3, invertebrates for Sf9). The cell-lines template provides standardized annotation for cultured cell lines using\nCellosaurus as the primary reference database.\n\nRequired combination: technology template + organism template (based on cell line origin).\nExample: HeLa study = cell-lines + human + ms-proteomics. The same sample-layer\ncombination can also be paired with ms-metabolomics when the experiment is metabolomics.\n\nKey guidance:\n- `characteristics[cellosaurus accession]`: Required. Look up accessions at\n  https://www.cellosaurus.org/. Format: CVCL_XXXX (e.g., CVCL_0030 for HeLa).\n- `characteristics[cell line]`: Required. Use standard cell line names from CLO/BTO/EFO.\n- `characteristics[disease]`: Required. The disease of the donor tissue from which the\n  cell line was originally derived. Use `normal` for non-disease-derived cell lines.\n- `characteristics[tissue supergroup]`: Optional broader anatomical bucket inherited from\n  `sample-metadata` for higher-level grouping of tissue of origin, for example `heart`,\n  `liver`, `brain`, or `gastrointestinal tract`.\n- `characteristics[sampling site]`: Preserve the original Cellosaurus source term, local\n  provenance, or finer tissue-of-origin context. It can be equal to\n  `characteristics[organism part]` when no better distinction exists.\n- `characteristics[passage number]`: Recommended. Document passage for reproducibility.\n  Passage drift can significantly affect proteomics results.\n- `characteristics[culture medium]`: Recommended. Use NCIT terms (DMEM, RPMI 1640).\n- `characteristics[cell line authentication]`: Optional but encouraged. STR profiling\n  is the gold standard for human cell lines.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate ",
    "url": "./templates/cell-lines.html",
    "section": "Experiment Template",
    "keywords": "characteristics[developmental stage] r characteristics[sample type] comment[sdrf annotation tool] e u F lines characteristics[sampling site] f I characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[tissue supergroup] a C characteristics[sampling time] characteristics[passage number] E   characteristics[culture medium] T assay name characteristics[material type] characteristics[disease] l comment[technical replicate] characteristics[cell type] technology type comment[sdrf validation hash] L O characteristics[cell line] characteristics[cellosaurus name] k characteristics[spiked compound] characteristics[biosample accession number] characteristics[ancestry category] characteristics[sample storage temperature] comment[sdrf version] y v b characteristics[synthetic peptide] experiment i cell characteristics[organism] s h B characteristics[pooled sample] source name m d N characteristics[cellosaurus accession] characteristics[tissue mass] characteristics[biorepository] o characteristics[treatment] characteristics[organism part] comment[data file] c characteristics[cell line authentication] g p t"
  },
  {
    "title": "Clinical Metadata Template",
    "content": "SDRF template for clinical study samples with treatment, demographics, and lifestyle metadata. Applicable to any organism. Combine with organism template (human, vertebrates) and technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The clinical-metadata template captures treatment, demographics, and lifestyle data for\ninterventional and observational studies. It extends sample-metadata and is also the parent\nof oncology-metadata.\n\nKey guidance:\n- For drug studies, use `characteristics[compound]` + `characteristics[dose]` +\n  `characteristics[exposure duration]` together for detailed pharmacological annotation.\n- `characteristics[treatment]`: Broader treatment description. Use `untreated` for controls.\n- `characteristics[treatment status]`: When the sample was collected relative to treatment\n  (pre-treatment, on treatment, post-treatment, treatment naive).\n- `characteristics[treatment response]`: Clinical response assessment (complete response,\n  partial response, progressive disease, stable disease).\n- `characteristics[sampling time]`: Time of collection with unit (0 hour, 24 hour,\n  7 day). Critical for time-course and pharmacokinetic studies.\n- `characteristics[tissue supergroup]`: Optional broader anatomical bucket inherited from\n  `sample-metadata` for values such as `heart`, `liver`, `brain`, or a broader system like\n  `gastrointestinal tract`.\n- `characteristics[sampling site]`: Local anatomical context or provenance relative to the\n  normalized `characteristics[organism part]` (tumor, normal tissue adjacent to tumor,\n  heart left ventricle). Important for matched tissue designs.\n- `characteristics[genotype]`: Known genetic variants (BRCA1 mutation carrier, wild type).\n- `characteristics[phenotype]`: Observable characteristics (drug resistant, HER2-positive).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=",
    "url": "./templates/clinical-metadata.html",
    "section": "Sample Template",
    "keywords": "characteristics[genotype] characteristics[phenotype] r characteristics[sample type] comment[sdrf annotation tool] characteristics[menopausal status] e u characteristics[sampling site] f clinical characteristics[body mass index] characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[compound] characteristics[tissue supergroup] a metadata x characteristics[dose] characteristics[weight] characteristics[sampling time] characteristics[treatment status] w   assay name characteristics[material type] characteristics[disease] l comment[technical replicate] characteristics[cell type] technology type comment[sdrf validation hash] k characteristics[spiked compound] characteristics[biosample accession number] y comment[sdrf version] v b characteristics[pre-existing condition] characteristics[synthetic peptide] characteristics[treatment response] i characteristics[genetic modification] characteristics[organism] s sample characteristics[height] h characteristics[pooled sample] source name characteristics[exposure duration] m d characteristics[smoking status] o characteristics[tissue mass] characteristics[treatment] - characteristics[organism part] comment[data file] c g p t"
  },
  {
    "title": "Crosslinking Template",
    "content": "SDRF template for crosslinking mass spectrometry (XL-MS) experiments. Extends ms-proteomics with crosslinking-specific columns for data analysis. The crosslinking template adds XL-MS-specific columns for structural proteomics studies.\nCross-linker identity is required and enrichment is recommended for proper data interpretation.\n\nKey guidance:\n- `comment[cross-linker]`: Required. Use structured format with ontology accession:\n  `NT=DSS;AC=XLMOD:02001` for simple notation, or extended format with cleavability,\n  target residues, and mass: `NT=DSSO;AC=XLMOD:02126;CL=yes;TA=K,S,T,Y,nterm;MH=54.01;ML=85.98`.\n- `characteristics[enrichment process]`: Recommended. Should be `enrichment of cross-linked peptides`.\n- `comment[dissociation method]`: Required (overridden from ms-proteomics recommended).\n  Dissociation method critically affects cleavable linker stub ion generation.\n  Common: HCD, CID, ETD, EThcD, stepped HCD.\n- `comment[collision energy]`: Recommended. Stepped collision energies are common for\n  cleavable linkers (e.g., `25 NCE;27 NCE;30 NCE`).\n- `characteristics[crosslink distance]`: Maximum Calpha-Calpha distance constraint in\n  Angstroms (30 \u00c5 for DSS/BS3, 26.4 \u00c5 for DSSO, 11.4 \u00c5 for EDC zero-length).\n- `comment[crosslinker to protein ratio]`: Molar ratio (50:1, 100:1).\n\nCommon cross-linkers: DSS (XLMOD:02001), BS3 (XLMOD:02000), DSSO (XLMOD:02126, cleavable),\nEDC (XLMOD:02010, zero-length).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the samp",
    "url": "./templates/crosslinking.html",
    "section": "Experiment Template",
    "keywords": "2 4 r comment[sdrf annotation tool] u f S comment[ms min rt] a E comment[ms3 max mz] 7 comment[number of MS1 spectra] characteristics[crosslinking reaction time] characteristics[cell type] O U characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] comment[modification parameters] comment[crosslinker concentration] comment[ms min im] characteristics[treatment] 8 comment[ms max mz] 6 comment[label] comment[ms3 min mz] comment[dissociation method] 3 characteristics[biological replicate] comment[sdrf template] x characteristics[disease] comment[number of MS2 spectra] comment[chemical cross-linking coupled with ms] : technology type comment[fractionation method] comment[ms2 min mz] q comment[ms2 max mz] comment[lc batch] comment[crosslinker to protein ratio] v comment[alkylation reagent] b R comment[ms min mz] characteristics[organism] s comment[quenching reagent] comment[ms max rt] d comment[elution conditions] comment[precursor mass tolerance] comment[ms3 scan range] - 1 p comment[cross-linker] characteristics[sample type] e I characteristics[enrichment process] characteristics[tissue supergroup] characteristics[crosslinking temperature] M C w   characteristics[material type] comment[fraction identifier] crosslinking characteristics[depletion] z 5 comment[sdrf validation hash] L comment[instrument] comment[ms1 scan range] k y comment[sdrf version] comment[cleavage agent details] comment[ms max charge] characteristics[synthetic peptide] comment[proteomics data acquisition method] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] characteristics[organism part] g t comment[reduction reagent] comment[ms min charge] n characteristics[sampling time] 0 comment[ms max im] comment[crosslink enrichment method] P assay name D l comment[technical replicate] 9 X characteristics[crosslink distance] experiment comment[ms2 mass analyzer] comment[collision energy] h comment[chromatography duration] comment[data file] c"
  },
  {
    "title": "Dia Acquisition Template",
    "content": "SDRF template for Data-independent acquisition (DIA) experiments. Extends ms-proteomics with DIA-specific columns. The dia-acquisition template restricts the acquisition method to DIA (or a DIA\ndescendant under PRIDE:0000659) and adds DIA-specific window parameters.\n\nKey guidance:\n- `comment[proteomics data acquisition method]`: Must be DIA or a DIA\n  descendant of PRIDE:0000659. Recommended form:\n  `NT=Data-independent acquisition;AC=PRIDE:0000450`. Plain free-text\n  `Data-independent acquisition` is also allowed. Specific DIA variants\n  (e.g. diaPASEF, SWATH MS) are recorded in this same column as DIA\n  descendants, e.g. `NT=diaPASEF;AC=PRIDE:0000650`.\n- `comment[scan window lower limit]` / `comment[scan window upper limit]`: The overall\n  m/z range of the DIA method (e.g., 400-1200 for a typical SWATH experiment).\n- `comment[isolation window width]`: Width of individual isolation windows in m/z.\n  Common values: 25 (wide SWATH), 8 (narrow windows), 4 (high-resolution DIA).\n\nThis template inherits all ms-proteomics columns (instrument, label, cleavage agent, etc.).\nThe ms-proteomics range columns (ms min/max mz, rt, im) are also relevant for DIA methods.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled sample",
    "url": "./templates/dia-acquisition.html",
    "section": "Experiment Template",
    "keywords": "2 4 r comment[sdrf annotation tool] u f S comment[ms min rt] a E comment[ms3 max mz] comment[number of MS1 spectra] characteristics[cell type] O U dia characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] comment[modification parameters] comment[scan window upper limit] comment[ms min im] characteristics[treatment] 8 comment[ms max mz] 6 comment[label] comment[ms3 min mz] comment[dissociation method] 3 characteristics[biological replicate] comment[sdrf template] x characteristics[disease] comment[number of MS2 spectra] : technology type comment[fractionation method] comment[ms2 min mz] q comment[ms2 max mz] comment[lc batch] R v comment[alkylation reagent] b acquisition comment[ms min mz] characteristics[organism] s comment[ms max rt] d comment[elution conditions] comment[precursor mass tolerance] comment[ms3 scan range] 1 p characteristics[sample type] e I characteristics[enrichment process] characteristics[tissue supergroup] M w   characteristics[material type] comment[fraction identifier] characteristics[depletion] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] comment[cleavage agent details] comment[ms max charge] characteristics[synthetic peptide] comment[proteomics data acquisition method] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] characteristics[organism part] g t comment[reduction reagent] comment[ms min charge] n characteristics[sampling time] 0 comment[ms max im] P assay name D l comment[technical replicate] 9 experiment comment[ms2 mass analyzer] comment[collision energy] h comment[chromatography duration] comment[isolation window width] comment[scan window lower limit] comment[data file] c"
  },
  {
    "title": "Gc Ms Metabolomics Template",
    "content": "SDRF template for GC-MS-based metabolomics experiments. Extends ms-metabolomics with derivatization and GC-specific columns. The gc-ms-metabolomics template constrains technology type to GC-MS-based metabolomics and\nadds derivatization and GC-specific columns (derivatization, GC column, carrier gas, oven\nprogram). It also tightens comment[ion source] to GC-typical sources (EI, CI).\n\nPolar metabolite analyses on GC-MS routinely require derivatization (e.g. methoximation\nfollowed by silylation with MSTFA), so comment[derivatization] is required. Use `none` to\nexplicitly indicate that no derivatization was performed (rare for polar metabolites,\nacceptable for volatiles).\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) and optionally\nwith clinical-metadata or oncology-metadata for clinical studies.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Whether the sample is a pooled sample combining material from multiple biological sources. Use 'not pooled' for individual sam",
    "url": "./templates/gc-ms-metabolomics.html",
    "section": "Experiment Template",
    "keywords": "2 r gc comment[sdrf annotation tool] u f S a comment[ion source] characteristics[cell type] characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] characteristics[treatment] 8 comment[ms max mz] comment[oven program] comment[gc column] characteristics[biological replicate] comment[sdrf template] x metabolomics comment[processed data file md5] characteristics[disease] comment[internal standard] : technology type comment[carrier gas] q comment[lc batch] v b ms comment[ms min mz] characteristics[organism] s d characteristics[analyte class] comment[precursor mass tolerance] 1 p comment[raw data file md5] comment[extraction method] characteristics[sample type] e characteristics[enrichment process] characteristics[tissue supergroup] M comment[metabolite assignment file md5] w   comment[processed data file] characteristics[material type] comment[metabolite assignment file] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] characteristics[synthetic peptide] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] comment[scan polarity] characteristics[organism part] g t comment[acquisition method] n characteristics[sampling time] 0 assay name comment[extraction solvent] l comment[technical replicate] comment[derivatization] experiment characteristics[sample matrix] comment[ms2 mass analyzer] comment[collision energy] h comment[derivatization agent] comment[data file] c"
  },
  {
    "title": "Human Template",
    "content": "Human SDRF template with human-specific sample metadata fields. Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The human template adds demographic and individual-level tracking columns for Homo sapiens\nsamples. It overrides `characteristics[disease]` to required and adds age, sex, ancestry,\nand individual identifiers.\n\nKey guidance:\n- `characteristics[age]`: Strict format with Y>M>W>D order. Examples: `45Y`, `6M`,\n  `30Y6M`, `40Y-50Y`. Use `anonymized` when age is protected, `pooled` for pooled samples.\n- `characteristics[sex]`: Required. Values: `male`, `female`, `intersex`.\n- `characteristics[individual]`: Recommended for longitudinal, matched (tumor/normal), or\n  multi-sample designs. Use consistent identifiers across all samples from the same donor.\n- `characteristics[ancestry category]`: HANCESTRO terms (European, African, East Asian,\n  Hispanic or Latin American, etc.). Recommended for population studies.\n- `characteristics[developmental stage]`: EFO terms (adult, fetal stage, etc.).\n\nAdd clinical-metadata for treatment studies, oncology-metadata for cancer studies,\ncell-lines for cultured human cell lines.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for po",
    "url": "./templates/human.html",
    "section": "Sample Template",
    "keywords": "characteristics[developmental stage] r characteristics[sex] characteristics[sample type] comment[sdrf annotation tool] e u H F f S characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[tissue supergroup] a x C characteristics[sampling time] E   T assay name characteristics[material type] characteristics[disease] l comment[technical replicate] characteristics[cell type] technology type comment[sdrf validation hash] O k characteristics[spiked compound] characteristics[age] characteristics[biosample accession number] characteristics[ancestry category] characteristics[individual] comment[sdrf version] y v R b characteristics[synthetic peptide] i human characteristics[organism] s sample h characteristics[pooled sample] source name m d N o characteristics[tissue mass] characteristics[treatment] A characteristics[organism part] comment[data file] c g p t"
  },
  {
    "title": "Human Gut Template",
    "content": "SDRF template for human gut metaproteomics. Extends metaproteomics with host-associated columns aligned with the GSC MIxS human-gut extension (0016004). Combine with ms-proteomics for MS acquisition columns.\n The human-gut template adds host-associated metadata fields from the MIxS\nhuman-gut extension. These columns describe the host organism, its health\nstatus, diet, and other clinical context relevant to gut microbiome studies.\n\nPRIDE ontology terms (PRIDE:0000674 children) include MIxS cross-references.\n\nUsage: human-gut + ms-proteomics\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environmental material from which the sample was obtained (ENVO term). Corresponds to MIxS env_medium (MIXS:0000014). characteristics[project name] Name of the project within which the sequencing was organized (MIXS:0000092). characteristics[geographic location] Geographic location where sample was collected (GAZ term or coordinates). Corresponds to MIxS geo_loc_name (MIXS:0000010). characteristics[collection date] Date when sample was collected (ISO 8601) characteristics[sample collection method] Method used to collect the environmental sample characteristics[depth] Depth at which sample was collected. Corresponds to MIxS depth (MIXS:0000018). characteristics[altitude] Altitude or elevation of sampling site. Corresponds to MIxS elevation (MIXS:0000093). characteristics[temperature] Temperature at sampling location. Corresponds to MIxS temperature (MIXS:00",
    "url": "./templates/human-gut.html",
    "section": "Sample Template",
    "keywords": "2 4 r comment[sdrf annotation tool] characteristics[gastrointestinal tract disorder] u f S characteristics[host family relationship] a E 7 comment[sample volume or weight for DNA extraction] comment[miscellaneous parameter] characteristics[host phenotype] comment[oxygenation status of sample] i human characteristics[host last meal] characteristics[host body site] characteristics[broad-scale environmental context] characteristics[host body-mass index] N A characteristics[host total mass] 8 6 characteristics[local environmental context] characteristics[host age] 3 characteristics[host genotype] comment[sdrf template] comment[sample storage location] characteristics[special diet] x characteristics[medical history performed] characteristics[geographic location] j characteristics[ihmc medication code] : technology type R b v characteristics[altitude] characteristics[mock community composition] characteristics[biomass estimation] s characteristics[project name] d characteristics[host occupation] - 1 characteristics[observed host symbionts] p characteristics[environmental medium] characteristics[ph] characteristics[sample type] characteristics[liver disorder] e I gut characteristics[host pulse] comment[organism count] M characteristics[host height] w   characteristics[host diet] 5 comment[sdrf validation hash] comment[sample storage temperature] k characteristics[collection date] comment[expected organism list] y comment[sdrf version] comment[data file] sample source name m characteristics[chemical administration] characteristics[host body temperature] o g _ t characteristics[temperature] n characteristics[sample name] characteristics[mock community] characteristics[host disease status] 0 comment[sample storage duration] assay name D characteristics[perturbation] P l comment[technical replicate] characteristics[host contamination] X 9 characteristics[sample collection method] characteristics[ethnicity] characteristics[host subject id] characteristics[antibiotic treatment] characteristics[host sex] characteristics[sample storage] characteristics[microbiome source] h comment[contaminant database] characteristics[depth] characteristics[host organism] characteristics[host body product] c comment[metagenome accession]"
  },
  {
    "title": "Immunopeptidomics Template",
    "content": "SDRF template for immunopeptidomics experiments (MHC-bound peptide identification). Works with any organism - combine with appropriate sample template (human for HLA typing, vertebrates for H-2/MHC typing in mouse, etc.). The immunopeptidomics template captures MHC-bound peptidome analysis metadata for\nimmunology, vaccine design, and neoantigen discovery studies.\n\nKey guidance:\n- `characteristics[mhc protein complex]`: Required. Specify the MHC class targeted\n  (class I, class II, non-classical, mutant). Determines the expected peptide length\n  distribution (class I: 8-12aa, class II: 12-25aa).\n- `characteristics[mhc typing]`: Use IPD-IMGT/HLA notation for human (HLA-A*02:01),\n  H-2 notation for mouse (H-2Kb, H-2Db). Supports 2-4 field resolution and multi-allele\n  semicolon-separated format (HLA-A*02:01;HLA-B*07:02;HLA-C*07:02).\n- `characteristics[mhc typing method]`: How alleles were determined (NGS-based typing,\n  sequence-based typing, predicted from RNA-seq, inferred from mass spectrometry,\n  inbred strain known genotype).\n- `characteristics[antibody enrichment]`: The antibody clone used for immunoprecipitation.\n  Common clones: W6/32 (pan-class I), BB7.2 (HLA-A*02), Tu39 (pan-class II).\n- `characteristics[immunopeptidome enrichment method]`: The IP method used (immunoaffinity\n  purification, mild acid elution, detergent lysis).\n\nCombine with human template for HLA typing or vertebrates for mouse H-2 typing.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level buck",
    "url": "./templates/immunopeptidomics.html",
    "section": "Experiment Template",
    "keywords": "2 4 r comment[sdrf annotation tool] u f S comment[ms min rt] a E comment[ms3 max mz] 7 comment[number of MS1 spectra] characteristics[cell type] O U characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i G comment[ms2 scan range] comment[modification parameters] N comment[ms min im] characteristics[treatment] 8 comment[ms max mz] 6 comment[label] comment[ms3 min mz] comment[dissociation method] 3 characteristics[mhc protein complex] characteristics[biological replicate] comment[sdrf template] x T characteristics[disease] comment[number of MS2 spectra] : technology type comment[fractionation method] comment[ms2 min mz] q comment[ms2 max mz] comment[lc batch] R v comment[alkylation reagent] b comment[ms min mz] characteristics[antibody enrichment] characteristics[organism] s immunopeptidomics characteristics[immunopeptidome enrichment method] comment[ms max rt] d comment[elution conditions] comment[precursor mass tolerance] comment[ms3 scan range] 1 p characteristics[sample type] e I characteristics[enrichment process] characteristics[tissue supergroup] C M   characteristics[material type] comment[fraction identifier] characteristics[depletion] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] comment[cleavage agent details] comment[ms max charge] characteristics[synthetic peptide] comment[proteomics data acquisition method] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] characteristics[organism part] g t characteristics[mhc typing method] comment[reduction reagent] comment[ms min charge] characteristics[mhc typing] n characteristics[sampling time] 0 comment[ms max im] P assay name D l comment[technical replicate] 9 experiment comment[ms2 mass analyzer] comment[collision energy] h comment[chromatography duration] comment[data file] c"
  },
  {
    "title": "Invertebrates Template",
    "content": "SDRF template for invertebrate samples (Drosophila, C. elegans, insects, etc.). Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The invertebrates template covers Drosophila, C. elegans, insects, and other arthropods.\n\nKey guidance:\n- `characteristics[strain or breed]`: Required. Use standard strain names\n  (Oregon-R, w1118, Canton-S for Drosophila; N2, Bristol for C. elegans).\n- `characteristics[developmental stage]`: Required. Use organism-specific ontologies:\n  FBdv for Drosophila, WBls for C. elegans, or general EFO/UBERON terms.\n- `characteristics[genotype]`: Optional. Use standard genetic notation\n  (wild type, daf-2(e1370), w[*]; P{GAL4}).\n- `characteristics[disease]`: Required.\n\nMutually exclusive with human, vertebrates, and plants.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Whether the sample is a pooled sample combining material from multiple biological sources. Use 'not pooled' for individual samples, 'pooled' when sources are ",
    "url": "./templates/invertebrates.html",
    "section": "Sample Template",
    "keywords": "characteristics[genotype] characteristics[developmental stage] r characteristics[sample type] comment[sdrf annotation tool] e u F f characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[tissue supergroup] a invertebrates characteristics[sampling time] characteristics[strain or breed] E   assay name characteristics[material type] characteristics[disease] l comment[technical replicate] characteristics[cell type] technology type comment[sdrf validation hash] O U k characteristics[spiked compound] characteristics[biosample accession number] R y comment[sdrf version] v b characteristics[synthetic peptide] i characteristics[organism] s sample h B characteristics[pooled sample] source name m d N o characteristics[tissue mass] characteristics[treatment] characteristics[organism part] comment[data file] c g p t"
  },
  {
    "title": "Lc Ms Metabolomics Template",
    "content": "SDRF template for LC-MS-based metabolomics experiments. Extends ms-metabolomics with chromatography-specific columns. The lc-ms-metabolomics template constrains technology type to LC-MS-based metabolomics and\nadds chromatography columns (chromatography type, column, mobile phases, gradient, flow rate).\n\nPolarity-switching annotation rule (also documented on the parent ms-metabolomics):\n- When a sample is acquired in both positive and negative ion modes producing TWO distinct\n  raw files, use TWO ROWS per source name \u2014 one row per (source name x scan polarity), each\n  with its own comment[data file]. Do NOT use comment[scan polarity] = polarity switching\n  in this case.\n- Reserve the value `polarity switching` for true in-method polarity switching that produces\n  a single combined raw file.\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) and optionally\nwith clinical-metadata or oncology-metadata for clinical studies.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Wh",
    "url": "./templates/lc-ms-metabolomics.html",
    "section": "Experiment Template",
    "keywords": "2 r comment[sdrf annotation tool] u f S a comment[ion source] characteristics[cell type] O characteristics[spiked compound] comment[sample preparation batch] comment[flow rate] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] characteristics[treatment] 8 comment[ms max mz] comment[chromatography column] 3 characteristics[biological replicate] comment[sdrf template] x metabolomics comment[processed data file md5] characteristics[disease] comment[internal standard] : technology type q comment[lc batch] v b ms comment[ms min mz] characteristics[organism] s d characteristics[analyte class] comment[precursor mass tolerance] 1 p comment[raw data file md5] comment[extraction method] characteristics[sample type] e H characteristics[enrichment process] characteristics[tissue supergroup] lc M comment[metabolite assignment file md5] C w   comment[processed data file] characteristics[material type] comment[metabolite assignment file] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] characteristics[synthetic peptide] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] comment[scan polarity] characteristics[organism part] g t comment[acquisition method] n comment[mobile phase a] comment[mobile phase b] characteristics[sampling time] 0 assay name comment[extraction solvent] l comment[technical replicate] comment[chromatography type] comment[gradient] experiment characteristics[sample matrix] comment[ms2 mass analyzer] comment[collision energy] h comment[data file] c"
  },
  {
    "title": "Metaproteomics Template",
    "content": "Base SDRF template for metaproteomics experiments (microbial community proteomics). Extends base directly and defines MIxS-aligned sample metadata. When combined with ms-proteomics, sample-metadata columns (organism, disease, cell type) are excluded. Use a child template (human-gut, soil, water) for environment-specific fields.\n The metaproteomics template is aligned with the Genomics Standards Consortium (GSC)\nMIxS standard for environmental and host-associated sample metadata.\n\nTemplate hierarchy:\n  metaproteomics (this template) - shared environmental context\n    human-gut  - human gut microbiome (MIxS human-gut extension)\n    soil       - soil metaproteomics (MIxS soil extension)\n    water      - aquatic metaproteomics (MIxS water extension)\n\nUsage: combine a child template with ms-proteomics, e.g.:\n  human-gut + ms-proteomics\n  soil + ms-proteomics\n\nKey columns:\n- `characteristics[geographic location]`: Recommended. GAZ term or coordinates.\n- `characteristics[collection date]`: ISO 8601 date of sample collection.\n- `characteristics[environmental medium]`: ENVO term for the environmental material.\n- `comment[metagenome accession]`: Link to matched metagenome dataset.\n\nPRIDE ontology terms include MIxS cross-references in their definitions\n(e.g., MIXS:0001107). Column names use spaces (SDRF convention) rather than\nunderscores (MIxS convention).\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environmental material from which the sample",
    "url": "./templates/metaproteomics.html",
    "section": "Sample Template",
    "keywords": "2 4 characteristics[ph] characteristics[local environmental context] r characteristics[sample type] comment[sdrf annotation tool] e u 3 8 I S f metaproteomics comment[sdrf template] characteristics[temperature] n characteristics[sample name] a characteristics[mock community] p M x 0   7 characteristics[geographic location] assay name j t l comment[technical replicate] characteristics[host contamination] X : 9 characteristics[sample collection method] technology type comment[sdrf validation hash] k characteristics[collection date] comment[expected organism list] y comment[sdrf version] characteristics[sample storage] characteristics[altitude] characteristics[microbiome source] characteristics[mock community composition] characteristics[biomass estimation] v b i s sample h source name characteristics[project name] characteristics[broad-scale environmental context] m d o comment[contaminant database] characteristics[depth] - 1 comment[data file] c g comment[metagenome accession] characteristics[environmental medium]"
  },
  {
    "title": "Ms Metabolomics Template",
    "content": "Base SDRF template for mass spectrometry-based metabolomics. This is the parent template for LC-MS and GC-MS metabolomics experiments. The ms-metabolomics template is a usable-alone technology template for mass-spectrometry-based\nmetabolomics. It is the third sibling technology under sample-metadata, alongside ms-proteomics\nand affinity-proteomics, and is mutually exclusive with both. It serves as the parent for the\ntechnique-specific templates lc-ms-metabolomics and gc-ms-metabolomics.\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) to add\nspecies-specific columns. Add clinical-metadata or oncology-metadata for clinical studies.\n\nNaming conventions follow SDRF-Proteomics: lowercase column names, comment[...]/characteristics[...]\nbrackets, and the flat row model (one row = one sample x acquisition). MetaboBank\n(MAGE-TAB-style) submissions can be mapped onto this template via the mapping document at\ndocs/mappings/metabobank-sdrf-mapping.md.\n\nKey annotation guidance:\n- `comment[scan polarity]`: Use `positive scan` (MS:1000130) or `negative scan` (MS:1000129)\n  for single-polarity acquisitions. Reserve `polarity switching` only for true in-method\n  polarity switching that produces a single combined raw file. When a sample is acquired in\n  both POS and NEG modes producing two distinct raw files, use TWO ROWS per source name \u2014\n  one row per (source name x polarity), each with its own comment[data file].\n- `comment[ion source]`: PSI-MS term (MS:1000008 child) such as ESI, APCI, EI, MALDI.\n  Children of this template (lc-ms / gc-ms) further constrain the set of valid sources.\n- `comment[acquisition method]`: Free-text or PRIDE term \u2014 DDA, DIA, SIM, MRM, full scan.\n- `comment[data file]` (inherited from base): vendor raw or open format (mzML, mzXML, .raw, .d).\n- `comment[metabolite assignment file]`: Per-assay constant pointer to the MAF result file.\n  Repeated identically across all rows of the same assay for SDRF self-containment, mirroring\n  MetaboBank semantics.\n- `comment[*md5]` columns: Optional MD5 integrity hashes for raw / processed / MAF files.\n  32-character lowercase or uppercase hex.\n\nMutually exclusive with ms-proteomics and affinity-proteomics.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification us",
    "url": "./templates/ms-metabolomics.html",
    "section": "Technology Template",
    "keywords": "2 r comment[sdrf annotation tool] u f S a comment[ion source] characteristics[cell type] characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] characteristics[treatment] 8 comment[ms max mz] 3 characteristics[biological replicate] comment[sdrf template] x metabolomics . comment[processed data file md5] characteristics[disease] comment[internal standard] : technology type q comment[lc batch] v b ms comment[ms min mz] characteristics[organism] s d characteristics[analyte class] comment[precursor mass tolerance] 1 p comment[raw data file md5] comment[extraction method] characteristics[sample type] e characteristics[enrichment process] characteristics[tissue supergroup] M comment[metabolite assignment file md5] w   comment[processed data file] technology characteristics[material type] * comment[metabolite assignment file] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] characteristics[synthetic peptide] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] comment[scan polarity] characteristics[organism part] g t comment[acquisition method] n characteristics[sampling time] 0 assay name comment[extraction solvent] l comment[technical replicate] 9 characteristics[sample matrix] comment[ms2 mass analyzer] comment[collision energy] h comment[data file] c"
  },
  {
    "title": "Ms Proteomics Template",
    "content": "Base SDRF template for mass spectrometry-based proteomics. This is the minimum valid template for any MS experiment. The ms-proteomics template is one of three usable-alone technology templates (the others\nare affinity-proteomics and ms-metabolomics). It provides all columns needed for a basic\nMS proteomics experiment and serves as the parent for specialized experiment templates\n(DIA, XL-MS, immunopeptidomics, single-cell, metaproteomics).\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) to add\nspecies-specific columns. Add clinical-metadata or oncology-metadata for clinical studies.\n\nKey annotation guidance:\n- `comment[label]`: Always required. Use `label free sample` for LFQ, specific channel\n  names for multiplexed (TMT126, iTRAQ114, SILAC light/heavy).\n- `comment[fraction identifier]`: Always required. Use `1` for non-fractionated samples.\n  For fractionated experiments, each fraction gets its own row with the same source name.\n- `comment[cleavage agent details]`: Use CV term format `NT=Trypsin;AC=MS:1001251`.\n- `comment[modification parameters]`: Multiple cardinality. Each PTM gets its own column.\n  Format: `NT=Oxidation;MT=Variable;TA=M;AC=Unimod:35`.\n- `comment[collision energy]`: Format `{value} {unit}` (e.g., `30 NCE`). For stepped\n  energies: `25 NCE;27 NCE;30 NCE` or `stepped 27+-6%`.\n- `comment[precursor mass tolerance]` / `comment[fragment mass tolerance]`: Use ppm or Da\n  (e.g., `10 ppm`, `0.02 Da`).\n- `comment[number of MS1 spectra]` / `comment[number of MS2 spectra]`:\n  Optional observed counts for the exact raw data file in `comment[data file]`.\n  Include empty scans; do not substitute counts of identified spectra or averaged\n  cohort statistics. Express counts as unadorned nonnegative integers, including\n  `0` only when a zero was actually measured. The implicit count unit is\n  UO:0000189 (count unit).\n- `comment[chromatography duration]`: Optional observed time span computed as\n  maximum minus minimum *finite spectrum retention times* across all MS levels.\n  Express in seconds as `{value} s` (e.g. `3600.5 s` or `1e-05 s`), with unit\n  UO:0000010 (second). This is not a programmed LC gradient length or a\n  per-level duration. Use `not available` when there is no finite retention\n  time; `0 s` is valid with only one finite retention time.\n- For these three QC fields, a repeated raw data file in multiple SDRF rows\n  has the same measured value in each row. Do not replace existing conflicting\n  values automatically, and do not interpret an unavailable measurement as 0.\n  Values `not applicable`, negatives, fractional scan counts and unitless\n  durations are not valid. The numeric syntax check does not independently\n  guarantee that an extreme exponent is numerically representable.\n- PSI-MS accessions define the *measurements*, not permission to create new\n  SDRF column names. These column headers and seconds syntax are proposed and\n  still require acceptance in the SDRF-Proteomics term registry before ",
    "url": "./templates/ms-proteomics.html",
    "section": "Technology Template",
    "keywords": "2 r comment[sdrf annotation tool] u f S comment[ms min rt] a proteomics E comment[ms3 max mz] 7 comment[number of MS1 spectra] characteristics[cell type] O U characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] comment[modification parameters] comment[ms min im] characteristics[treatment] 8 comment[ms max mz] 6 comment[label] comment[ms3 min mz] comment[dissociation method] 3 characteristics[biological replicate] comment[sdrf template] / x characteristics[disease] comment[number of MS2 spectra] : technology type comment[fractionation method] comment[ms2 min mz] q comment[ms2 max mz] comment[lc batch] R v comment[alkylation reagent] b ms comment[ms min mz] characteristics[organism] s comment[ms max rt] d comment[elution conditions] comment[precursor mass tolerance] comment[ms3 scan range] 1 p characteristics[sample type] e I characteristics[enrichment process] characteristics[tissue supergroup] M   technology characteristics[material type] comment[fraction identifier] characteristics[depletion] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] comment[cleavage agent details] comment[ms max charge] characteristics[synthetic peptide] comment[proteomics data acquisition method] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] characteristics[organism part] g t comment[reduction reagent] comment[ms min charge] n characteristics[sampling time] 0 comment[ms max im] P assay name D l comment[technical replicate] 9 comment[ms2 mass analyzer] comment[collision energy] h comment[chromatography duration] comment[data file] c"
  },
  {
    "title": "Oncology Metadata Template",
    "content": "SDRF template for cancer/oncology study samples with tumor staging, grading, and clinical outcome metadata. Extends clinical-metadata with oncology-specific columns. Combine with organism template (human, vertebrates) and technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The oncology-metadata template extends clinical-metadata with cancer-specific staging,\ngrading, and outcome columns. It supports multiple standardized staging systems.\n\nKey guidance:\n- `characteristics[disease staging]`: General disease stage (stage I-IV). Use NCIT or\n  EFO terms.\n- `characteristics[tumor stage]`: TNM notation (e.g., T2N1M0). Prefix with p for\n  pathological or c for clinical staging.\n- Specialized staging systems (use the appropriate column for the cancer type):\n  - `characteristics[dukes stage]`: Colorectal cancer (A, B, C, D).\n  - `characteristics[ann arbor stage]`: Lymphoma (I-IV with A/B/E/S suffix).\n  - `characteristics[gleason score]`: Prostate cancer (sum or components: 3+4, 4+3).\n  - `characteristics[weiss grade]`: Adrenal cortical carcinoma (low, high).\n- `characteristics[histologic subtype]`: Molecular/histologic classification (luminal A,\n  triple-negative, adenocarcinoma, squamous cell carcinoma).\n- `characteristics[survival time]` / `characteristics[last follow up]`: Time with unit\n  for clinical outcome tracking.\n- `characteristics[metastasis site]` / `characteristics[biopsy site]`: UBERON/BTO terms\n  for anatomical locations.\n\nInherits all clinical-metadata columns (compound, dose, treatment, demographics).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main no",
    "url": "./templates/oncology-metadata.html",
    "section": "Sample Template",
    "keywords": "characteristics[phenotype] r comment[sdrf annotation tool] u f a metadata E characteristics[cell type] O U characteristics[spiked compound] characteristics[biosample accession number] i characteristics[height] characteristics[gleason score] characteristics[smoking status] N characteristics[treatment] characteristics[genotype] characteristics[menopausal status] characteristics[biological replicate] comment[sdrf template] x T characteristics[disease] technology type R v b characteristics[pre-existing condition] characteristics[genetic modification] characteristics[organism] characteristics[tumor grading] s d - characteristics[tumor mass] p characteristics[sample type] e I characteristics[disease staging] characteristics[body mass index] characteristics[enrichment process] characteristics[tissue supergroup] C w   characteristics[clinical history] characteristics[material type] characteristics[clinical data] z oncology comment[sdrf validation hash] k y comment[sdrf version] characteristics[synthetic peptide] characteristics[dukes stage] sample characteristics[mitotic rate] characteristics[pooled sample] source name characteristics[exposure duration] m o characteristics[tissue mass] characteristics[organism part] characteristics[metastasis site] characteristics[compound] g t characteristics[last follow up] characteristics[histologic subtype] F characteristics[sampling site] characteristics[tumor size] n characteristics[dose] characteristics[weight] characteristics[survival time] characteristics[sampling time] characteristics[treatment status] assay name characteristics[weiss grade] comment[technical replicate] characteristics[tumor stage] l characteristics[biopsy site] characteristics[treatment response] characteristics[ann arbor stage] h B comment[data file] c"
  },
  {
    "title": "Plants Template",
    "content": "SDRF template for plant samples (Arabidopsis, crops, etc.). Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The plants template covers Arabidopsis thaliana, rice, maize, wheat, and other plant species.\n\nKey guidance:\n- `characteristics[strain or breed]`: Recommended. Use cultivar/ecotype/accession names\n  (Col-0, Ler-0 for Arabidopsis; Nipponbare for rice; B73 for maize).\n- `characteristics[developmental stage]`: Required. Use Plant Ontology (PO) or EFO terms\n  (seedling stage, flowering stage, rosette growth stage, senescent stage).\n- `characteristics[growth condition]`: Recommended. Free-text description of growth\n  conditions (long day 16h/8h, short day, continuous light, greenhouse).\n- `characteristics[treatment]`: Recommended. Use NCIT or EFO terms for treatments\n  (drought stress, salt stress, pathogen infection, hormone treatment).\n- `characteristics[disease]`: Required.\n\nMutually exclusive with human, vertebrates, and invertebrates.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biol",
    "url": "./templates/plants.html",
    "section": "Sample Template",
    "keywords": "characteristics[developmental stage] r characteristics[sample type] comment[sdrf annotation tool] e u F characteristics[growth condition] f I characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[tissue supergroup] a C characteristics[sampling time] characteristics[strain or breed] E   w T assay name characteristics[material type] characteristics[disease] l comment[technical replicate] characteristics[cell type] technology type comment[sdrf validation hash] O k characteristics[spiked compound] characteristics[biosample accession number] plants y comment[sdrf version] v b characteristics[synthetic peptide] i characteristics[organism] s sample h characteristics[pooled sample] source name m d N o characteristics[tissue mass] characteristics[treatment] characteristics[organism part] comment[data file] c g p t"
  },
  {
    "title": "Sample Metadata Template",
    "content": "SDRF template with shared sample metadata columns (organism, tissue, disease). This is an internal construction layer inherited by technology and organism templates - not used directly. The sample-metadata template is the shared biological layer inherited by all technology\nand organism templates. It defines the core sample identity and biology columns.\n\nKey columns and guidance:\n- `characteristics[organism]`: Use NCBI Taxonomy names in lowercase (e.g., `homo sapiens`).\n- `characteristics[organism part]`: Use UBERON or BTO terms. Supports multiple cardinality\n  for mixed-tissue samples (add multiple columns with the same header). This is the main\n  normalized anatomy field used for integration across studies.\n- `characteristics[tissue supergroup]`: Optional broader anatomical bucket (for example\n  `heart`, `liver`, `brain`, or a higher-level system such as `gastrointestinal tract`)\n  used alongside `characteristics[organism part]` when higher-level grouping is useful.\n- `characteristics[disease]`: Use `normal` (PATO:0000461) for healthy/control samples.\n  Organism templates (human, vertebrates, etc.) override this to required.\n- `characteristics[biological replicate]`: Integer starting from 1. Use `pooled` for\n  pooled reference samples only.\n- `characteristics[sample type]`: Classifies the sample's role in the experiment.\n  Use `study sample` for biological samples under investigation. Control wells use\n  PRIDE control terms (e.g. negative control, positive control, calibrator, plate control,\n  quality control sample). Multiplexed or plate-normalization roles include reference,\n  bridge, carrier, pooled, and empty.\n- `characteristics[biosample accession number]`: Link to BioSample record (SAMN/SAMEA/SAMD).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sd",
    "url": "./templates/sample-metadata.html",
    "section": "Internal Template",
    "keywords": "4 r characteristics[sample type] comment[sdrf annotation tool] e u f characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[tissue supergroup] a metadata 6 characteristics[sampling time] E 0   T P assay name characteristics[material type] characteristics[disease] l comment[technical replicate] : characteristics[cell type] technology type comment[sdrf validation hash] O U k characteristics[spiked compound] characteristics[biosample accession number] R y comment[sdrf version] v b characteristics[synthetic peptide] i characteristics[organism] s sample h B characteristics[pooled sample] source name m d N o characteristics[tissue mass] characteristics[treatment] A characteristics[organism part] comment[data file] c 1 g p t"
  },
  {
    "title": "Single Cell Template",
    "content": "SDRF template for single-cell proteomics (SCP) experiments. Works with any organism - combine with appropriate sample template (human, vertebrates, invertebrates, or plants). Aligned with Nature Methods SCP guidelines (Gatto et al., 2023). The single-cell template follows the Nature Methods SCP guidelines (Gatto et al., 2023)\nfor standardized annotation of single-cell proteomics experiments.\n\nKey guidance:\n- `characteristics[single cell isolation protocol]`: Required. The method used to isolate\n  single cells (FACS, cellenONE, LCM, nanoPOTS, microfluidics, manual picking).\n- `characteristics[cell identifier]`: Required. Unique per-cell label within the experiment.\n  Use special values `carrier`, `reference`, or `empty` for non-single-cell wells in\n  multiplexed designs (e.g., SCoPE-MS, plexDIA).\n- `characteristics[cells per well]`: Recommended. Use `1` for true single cells. Higher numbers\n  (5, 10, 100) for small cell pools.\n- `comment[carrier channel]` / `comment[reference channel]`: Recommended for TMT-based SCP.\n  Specify the TMT channel used for carrier proteome and reference normalization.\n- `comment[sample preparation batch]`: Critical for batch effect correction in SCP.\n  Plate-level batch effects are a major confounder in single-cell studies.\n- `characteristics[individual]`: Recommended. Links cells to the same donor/patient.\n- Flow cytometry data (forward/side scatter, enrichment markers): Optional but valuable\n  for cell size and identity documentation.\n- `characteristics[spatial coordinates]` / `comment[tissue section]`: For spatially resolved SCP\n  (e.g., LCM-based isolation from tissue sections).\n- Isolation method-specific parameters (all optional): `comment[facs nozzle size]`,\n  `comment[facs sorting mode]`, `comment[microfluidics chip type]`,\n  `comment[lcm microscope model]`, `comment[nanopots chip version]`.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF ",
    "url": "./templates/single-cell.html",
    "section": "Experiment Template",
    "keywords": "2 characteristics[cell diameter] r comment[sdrf annotation tool] u f S comment[ms min rt] a E comment[ms3 max mz] 7 comment[number of MS1 spectra] characteristics[cell type] characteristics[cell identifier] O U characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] comment[modification parameters] characteristics[enrichment marker] comment[ms min im] characteristics[spatial coordinates] characteristics[treatment] 8 comment[ms max mz] 6 comment[tissue section] comment[label] comment[ms3 min mz] comment[dissociation method] 3 comment[nanopots chip version] characteristics[biological replicate] comment[sdrf template] characteristics[cells per well] single x comment[microfluidics chip type] characteristics[disease] comment[number of MS2 spectra] : technology type comment[fractionation method] comment[ms2 min mz] q comment[ms2 max mz] comment[lc batch] R v comment[alkylation reagent] b comment[ms min mz] characteristics[organism] s comment[ms max rt] comment[facs sorting mode] d comment[elution conditions] comment[precursor mass tolerance] comment[ms3 scan range] 1 p comment[carrier channel] characteristics[sample type] e I characteristics[enrichment process] characteristics[tissue supergroup] comment[reference channel] M comment[facs nozzle size] w   characteristics[material type] characteristics[forward scatter] comment[fraction identifier] characteristics[depletion] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] comment[cleavage agent details] comment[ms max charge] characteristics[synthetic peptide] comment[proteomics data acquisition method] characteristics[pooled sample] source name m comment[acquisition date] characteristics[cell viability] characteristics[tissue mass] o characteristics[organism part] g characteristics[side scatter] cell t comment[reduction reagent] comment[lcm microscope model] comment[ms min charge] characteristics[single cell isolation protocol] n characteristics[sampling time] 0 comment[ms max im] P assay name D l comment[technical replicate] 9 characteristics[cell cycle phase] experiment comment[ms2 mass analyzer] comment[collision energy] h comment[chromatography duration] comment[data file] c"
  },
  {
    "title": "Soil Template",
    "content": "SDRF template for soil metaproteomics. Extends metaproteomics with soil-specific columns aligned with the GSC MIxS soil extension (0016012). Combine with ms-proteomics for MS acquisition columns.\n The soil template adds soil-specific environmental metadata from the MIxS\nsoil extension. These columns describe soil properties, land use, and\nchemical/physical context relevant to soil microbiome studies.\n\nPRIDE ontology terms (PRIDE:0000828 children) include MIxS cross-references.\n\nUsage: soil + ms-proteomics\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environmental material from which the sample was obtained (ENVO term). Corresponds to MIxS env_medium (MIXS:0000014). characteristics[project name] Name of the project within which the sequencing was organized (MIXS:0000092). characteristics[geographic location] Geographic location where sample was collected (GAZ term or coordinates). Corresponds to MIxS geo_loc_name (MIXS:0000010). characteristics[collection date] Date when sample was collected (ISO 8601) characteristics[sample collection method] Method used to collect the environmental sample characteristics[depth] Depth at which sample was collected. Corresponds to MIxS depth (MIXS:0000018). characteristics[altitude] Altitude or elevation of sampling site. Corresponds to MIxS elevation (MIXS:0000093). characteristics[temperature] Temperature at sampling location. Corresponds to MIxS temperature (MIXS:0000113). characteristics[ph] pH at s",
    "url": "./templates/soil.html",
    "section": "Sample Template",
    "keywords": "2 characteristics[aluminum saturation] 4 r comment[sdrf annotation tool] u S f characteristics[soil local classification method] a characteristics[slope aspect] E characteristics[profile position] 7 characteristics[mean seasonal precipitation] characteristics[history of agrochemical additions] comment[sample volume or weight for DNA extraction] comment[miscellaneous parameter] characteristics[total organic carbon] characteristics[history of fire] O c i characteristics[total organic carbon method] characteristics[extreme unusual properties of heavy metals method] characteristics[broad-scale environmental context] characteristics[link classification information] N characteristics[slope gradient] A characteristics[soil texture method] 8 6 characteristics[elevation] characteristics[local environmental context] 3 characteristics[history of tillage] characteristics[soil type] comment[sdrf template] x comment[current vegetation method] characteristics[soil texture] soil characteristics[geographic location] j characteristics[current vegetation] : technology type R b v characteristics[altitude] characteristics[extreme unusual properties of heavy metals] characteristics[mock community composition] characteristics[biomass estimation] characteristics[history of flooding] s characteristics[mean annual temperature] characteristics[project name] d characteristics[soil taxonomic local classification] - 1 p characteristics[environmental medium] characteristics[mean seasonal temperature] characteristics[ph] characteristics[sample type] e H I M characteristics[drainage classification] w   characteristics[soil taxonomic of FAO classification] comment[horizon method] z 5 comment[sdrf validation hash] comment[link to additional analysis] characteristics[current land use] k comment[history of previous land use method] characteristics[collection date] comment[expected organism list] y comment[sdrf version] characteristics[soil horizon] characteristics[link climate information] sample source name m o comment[microbial biomass method] characteristics[soil water content method] g t F characteristics[soil type method] characteristics[temperature] n characteristics[sample name] characteristics[mock community] 0 characteristics[pH method] characteristics[organic nitrogen] P assay name characteristics[sieving] D characteristics[organic matter] l comment[technical replicate] characteristics[host contamination] X 9 characteristics[sample collection method] characteristics[total nitrogen content] characteristics[total nitrogen content method] characteristics[sample storage] characteristics[microbiome source] characteristics[crop rotation] characteristics[pooling of DNA extracts] h characteristics[history of extreme event] comment[storage conditions] characteristics[water content] characteristics[history of previous land use] comment[contaminant database] characteristics[depth] characteristics[mean annual precipitation] comment[microbial biomass] comment[data file] characteristics[aluminum saturation method] comment[metagenome accession]"
  },
  {
    "title": "Targeted Proteomics Template",
    "content": "SDRF template for targeted proteomics experiments that spike in labelled standards (recombinant proteins or peptides) for absolute quantification. Extends ms-proteomics with the spiked-in panel, its production technique and lot. The targeted-proteomics template is an experiment layer on top of ms-proteomics. Combine it\nwith ms-proteomics (technology layer) and an organism template. It records the spiked-in\nstandard panel that targeted experiments use for absolute quantification, for example the\nProteomEdge SIS-PrEST panels (https://www.proteomedge.com/).\n\nThe SDRF does not hold the target list or the spiked-in amounts. The panel name and lot\nidentify them; keep the list of target proteins and their spiked-in levels with the data.\n\nKey additions to ms-proteomics:\n- `comment[targeted technique]`: Required. Technique used to produce the labelled standards\n  of the panel (SIS-PrEST, AQUA, FLEXIQuant, PSAQ, ...). It tells how the standards are built\n  and therefore which part of the protein they cover.\n- `comment[panel name]`: Required. Name of the spiked-in panel, as for affinity-proteomics.\n- `comment[lot number]`: Recommended. Lot of the panel used, for traceability.\n- `characteristics[spiked compound]`: Recommended here (optional in sample-metadata). Describe\n  the spiked-in panel with the existing key-value format, for example\n  `CT=mixture;CN=ApoEdge;CV=ProteomEdge;QY=1 pmol`. Single standards can be listed one column\n  per compound, for example `CT=protein;AC=P02647;QY=20 fmol`.\n- `characteristics[sample matrix]` and `comment[plate]`: Same definitions as in\n  affinity-proteomics.\n- The heavy label of the standards (for example `NT=Label:13C(6)15N(2);AC=UNIMOD:259;TA=K;MT=Variable`)\n  goes in the inherited `comment[modification parameters]`, as in ms-proteomics.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;",
    "url": "./templates/targeted-proteomics.html",
    "section": "Experiment Template",
    "keywords": "2 r comment[sdrf annotation tool] u f S comment[ms min rt] a proteomics E comment[ms3 max mz] 7 comment[number of MS1 spectra] characteristics[cell type] O U characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] comment[modification parameters] comment[ms min im] characteristics[treatment] 8 comment[ms max mz] 6 comment[label] comment[ms3 min mz] comment[dissociation method] 3 characteristics[biological replicate] comment[sdrf template] x comment[plate] characteristics[disease] comment[number of MS2 spectra] : comment[panel name] technology type comment[fractionation method] comment[ms2 min mz] q comment[ms2 max mz] comment[lc batch] R v comment[alkylation reagent] b comment[ms min mz] characteristics[organism] s comment[targeted technique] comment[ms max rt] d comment[elution conditions] comment[precursor mass tolerance] comment[ms3 scan range] 1 targeted p characteristics[sample type] e I characteristics[enrichment process] characteristics[tissue supergroup] M   characteristics[material type] comment[fraction identifier] characteristics[depletion] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] comment[cleavage agent details] comment[ms max charge] characteristics[synthetic peptide] comment[proteomics data acquisition method] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] characteristics[organism part] g t comment[reduction reagent] comment[ms min charge] n characteristics[sampling time] 0 comment[ms max im] P assay name D l comment[technical replicate] 9 comment[lot number] experiment comment[ms2 mass analyzer] comment[collision energy] characteristics[sample matrix] h comment[chromatography duration] comment[data file] c"
  },
  {
    "title": "Top Down Template",
    "content": "SDRF template for top-down and middle-down proteomics experiments, where intact proteins (proteoforms) or large protein fragments are analyzed without full tryptic digestion. Extends ms-proteomics with the approach and resolution columns and top-down guidance for cleavage agent, dissociation method and modifications. The top-down template captures the metadata that differs from a bottom-up (peptide-centric)\nexperiment. Combine it with ms-proteomics (technology layer) and an organism template.\n\nKey guidance:\n- `comment[top-down approach]`: Required. Distinguishes top-down (`MS:1003351`), native\n  top-down (`MS:1003352`), non-native top-down (`MS:1003353`) and middle-down (`MS:1003354`)\n  experiments. PSI-MS has no term yet for targeted top-down; until it is added use the free\n  text `targeted top-down proteomics`.\n- `comment[cleavage agent details]`: Intact proteins are not digested, so use\n  `not applicable`. Middle-down experiments use a restricted enzyme (Glu-C, Asp-N, Lys-C,\n  Arg-C) - record it as `NT=Glu-C;AC=MS:1001917` style CV terms.\n- `comment[dissociation method]`: Required. ETD/ECD, EThcD, HCD, CID and UVPD are all used, and\n  one run often combines several of them (for example ETD and HCD scans in the same raw file).\n  Repeat the column, one column per method, as for modification parameters. Use\n  `not available` only when it cannot be recovered from the files or the publication.\n- `comment[label]`: Mostly `label free sample`; SILAC channels and chemical labels such as\n  TMT are also used, with the same label terms as in ms-proteomics.\n- `comment[separation method]`: Online separation before MS, for example reversed-phase\n  liquid chromatography or capillary zone electrophoresis. Offline fractionation of the\n  proteins goes in `comment[fractionation method]`.\n- `comment[isolation window width]` and `comment[faims compensation voltage]`: Precursor\n  isolation width in m/z and FAIMS compensation voltages, when they were set.\n- `comment[ms1 resolution]` / `comment[ms2 resolution]`: Resolving power of the MS1 and MS2\n  scans (e.g. `120000 at 200m/z`). Top-down data sets are often split into high/high and\n  medium/high (isotopically unresolved MS1) data, which change how they must be searched.\n- `comment[modification parameters]`: Unlike in ms-proteomics, where it lists the modifications\n  set in the search, list the modifications known or expected to be present in the sample, at\n  least the common ones (for example N-terminal acetylation, lysine acetylation, methylation,\n  phosphorylation), one column per modification, as in bottom-up.\n  Intact proteins carry their modifications, so do not use `not applicable` just because no\n  fixed search modification was set. Do not list processing steps such as carbamidomethylation\n  unless the sample was actually alkylated.\n- `comment[precursor mass tolerance]` / `comment[fragment mass tolerance]`: Same format as\n  bottom-up. Absolute-mass searches commonly use Da tolerances (for example `2.2 Da`) fo",
    "url": "./templates/top-down.html",
    "section": "Experiment Template",
    "keywords": "2 4 r comment[sdrf annotation tool] u f S comment[ms min rt] a E comment[ms3 max mz] 7 comment[number of MS1 spectra] comment[ms2 resolution] characteristics[cell type] O U comment[ms1 resolution] characteristics[spiked compound] comment[sample preparation batch] characteristics[biosample accession number] comment[fragment mass tolerance] i comment[ms2 scan range] comment[separation method] comment[modification parameters] comment[ms min im] characteristics[treatment] 8 comment[ms max mz] 6 comment[label] comment[ms3 min mz] comment[dissociation method] 3 characteristics[biological replicate] comment[sdrf template] top x down characteristics[disease] comment[number of MS2 spectra] : technology type comment[fractionation method] comment[ms2 min mz] q comment[ms2 max mz] comment[lc batch] R v comment[alkylation reagent] b comment[ms min mz] characteristics[organism] s comment[ms max rt] d comment[elution conditions] comment[precursor mass tolerance] comment[ms3 scan range] - 1 p comment[faims compensation voltage] characteristics[sample type] e I characteristics[enrichment process] characteristics[tissue supergroup] M w   characteristics[material type] comment[fraction identifier] characteristics[depletion] z 5 comment[sdrf validation hash] comment[instrument] comment[ms1 scan range] k y comment[sdrf version] comment[cleavage agent details] comment[ms max charge] characteristics[synthetic peptide] comment[proteomics data acquisition method] characteristics[pooled sample] source name m comment[acquisition date] o characteristics[tissue mass] characteristics[organism part] g t comment[reduction reagent] comment[ms min charge] n characteristics[sampling time] 0 comment[ms max im] P assay name D l comment[technical replicate] 9 experiment comment[ms2 mass analyzer] comment[collision energy] h comment[chromatography duration] comment[top-down approach] comment[isolation window width] comment[data file] c"
  },
  {
    "title": "Vertebrates Template",
    "content": "SDRF template for non-human vertebrate samples (mammals, birds, fish, reptiles, amphibians). Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The vertebrates template covers all non-human vertebrate model organisms including mouse,\nrat, zebrafish, and other mammals, birds, fish, reptiles, and amphibians.\n\nKey guidance:\n- `characteristics[strain or breed]`: Recommended. Use NCBI Taxonomy strain names\n  (C57BL/6, BALB/c, Sprague-Dawley, Wistar for mammals; AB, TU for zebrafish).\n- `characteristics[developmental stage]`: Required. Use EFO or UBERON terms\n  (adult, embryo, juvenile, larval stage).\n- `characteristics[sex]`: Recommended. Values: `male`, `female`, `hermaphrodite`.\n- `characteristics[disease]`: Required (overridden from sample-metadata). Use `normal`\n  for healthy animals.\n\nMutually exclusive with human, invertebrates, and plants.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Whether the sample is a pooled sample combining material f",
    "url": "./templates/vertebrates.html",
    "section": "Sample Template",
    "keywords": "characteristics[developmental stage] r characteristics[sex] characteristics[sample type] comment[sdrf annotation tool] e u F f characteristics[enrichment process] characteristics[biological replicate] comment[sdrf template] n characteristics[tissue supergroup] a x characteristics[sampling time] characteristics[strain or breed] E   assay name characteristics[material type] characteristics[disease] l comment[technical replicate] characteristics[cell type] technology type comment[sdrf validation hash] O U k characteristics[spiked compound] characteristics[biosample accession number] R y comment[sdrf version] v b characteristics[synthetic peptide] i characteristics[organism] s sample h B characteristics[pooled sample] source name m d N o characteristics[tissue mass] characteristics[treatment] characteristics[organism part] comment[data file] c g p vertebrates t"
  },
  {
    "title": "Water Template",
    "content": "SDRF template for aquatic metaproteomics. Extends metaproteomics with water-specific columns aligned with the GSC MIxS water extension (0016014). Combine with ms-proteomics for MS acquisition columns.\n The water template adds aquatic environment metadata from the MIxS water\nextension. These columns describe water body properties, chemical/physical\nmeasurements, and sampling context for aquatic microbiome studies.\n\nSet `characteristics[water body type]` on every row. When it is `ocean` or\n`ocean water`, these columns are required:\n\n- `characteristics[filter type]`\n- `characteristics[filter size]`\n- `characteristics[prefilter type]`\n- `characteristics[sample collection time]`\n- `characteristics[dissolved oxygen]`\n- `characteristics[chlorophyll]`\n- `characteristics[total dissolved iron concentration]`\n- `characteristics[total dissolved zinc concentration]`\n- `characteristics[total dissolved cobalt concentration]`\n- `characteristics[total dissolved cadmium concentration]`\n- `characteristics[total dissolved copper concentration]`\n- `characteristics[total dissolved nickel concentration]`\n- `characteristics[total dissolved manganese concentration]`\n\nThe same columns are optional for every other water body. Use\n`not applicable` on those rows when the column is present in a mixed file.\n\nPRIDE ontology terms (PRIDE:0000829 children) include MIxS cross-references.\n\nUsage: water + ms-proteomics\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environm",
    "url": "./templates/water.html",
    "section": "Sample Template",
    "keywords": "2 4 characteristics[total dissolved cobalt concentration] r comment[sdrf annotation tool] characteristics[prefilter type] u S f characteristics[bacterial carbon production] a E 7 comment[sample volume or weight for DNA extraction] characteristics[fluorescence] characteristics[dissolved inorganic nitrogen] characteristics[alkalinity] comment[miscellaneous parameter] characteristics[total phosphorus] characteristics[water body type] comment[oxygenation status of sample] characteristics[n-alkanes] characteristics[carbon nitrogen ratio] characteristics[phaeopigments] characteristics[petroleum hydrocarbon] characteristics[diether lipids] characteristics[pressure] characteristics[salinity] i characteristics[sulfide] characteristics[photon flux] characteristics[broad-scale environmental context] characteristics[dissolved oxygen] characteristics[suspended particulate matter] N A 8 characteristics[glucosidase activity] characteristics[bishomohopanol] 6 characteristics[elevation] characteristics[local environmental context] comment[bacterial production] characteristics[total inorganic nitrogen] 3 comment[sdrf template] characteristics[bromide] comment[sample storage location] x characteristics[potassium] characteristics[atmospheric data] comment[size-fraction lower threshold] characteristics[light intensity] characteristics[downward PAR] characteristics[geographic location] characteristics[nitrate] j characteristics[dissolved carbon dioxide] : characteristics[dissolved organic nitrogen] technology type characteristics[dissolved hydrogen] characteristics[total dissolved nitrogen] R v b characteristics[altitude] characteristics[mock community composition] characteristics[biomass estimation] characteristics[calcium] characteristics[dissolved inorganic carbon] characteristics[magnesium] s characteristics[total particulate carbon] characteristics[mean friction velocity] characteristics[project name] d characteristics[total dissolved zinc concentration] characteristics[ammonium] characteristics[biomass] characteristics[nitrogen] - 1 characteristics[dissolved organic carbon] characteristics[tidal stage] p characteristics[phosphate] characteristics[environmental medium] characteristics[ph] characteristics[particulate organic carbon] characteristics[sample type] e characteristics[density] characteristics[total dissolved manganese concentration] I comment[organism count] characteristics[filter size] characteristics[total dissolved iron concentration] M w   characteristics[total depth of water volume] water characteristics[organic carbon] z characteristics[filter type] comment[sdrf validation hash] comment[sample storage temperature] 5 k characteristics[collection date] characteristics[turbidity] comment[expected organism list] characteristics[sodium] comment[sdrf version] characteristics[alkyl diethers] y characteristics[alkalinity method] sample characteristics[mean peak friction velocity] characteristics[dissolved inorganic phosphorus] source name m characteristics[chlorophyll] o characteristics[chloride] g t characteristics[nitrite] characteristics[soluble reactive phosphorus] characteristics[water current] characteristics[temperature] n characteristics[sample name] characteristics[mock community] characteristics[sample collection time] characteristics[aminopeptidase activity] 0 characteristics[organic nitrogen] characteristics[total nitrogen concentration] characteristics[total dissolved cadmium concentration] comment[sample storage duration] assay name P characteristics[perturbation] D characteristics[organic matter] l comment[technical replicate] characteristics[host contamination] characteristics[sulfate] X 9 characteristics[sample collection method] characteristics[conductivity] characteristics[phospholipid fatty acid] characteristics[bacterial respiration] characteristics[sample storage] characteristics[microbiome source] characteristics[primary production] characteristics[particulate organic nitrogen] h characteristics[total dissolved copper concentration] characteristics[silicate] characteristics[sampling depth zone] characteristics[total dissolved nickel concentration] comment[size-fraction upper threshold] characteristics[redox potential] comment[contaminant database] characteristics[depth] comment[data file] c comment[metagenome accession]"
  },
  {
    "title": "Column: source name",
    "content": "source name anchor column PRIDE:0000623 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Unique identifier for the biological sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "source name PRIDE:0000623 PRIDE"
  },
  {
    "title": "Column: assay name",
    "content": "assay name anchor column NCIT:C178857 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Unique identifier for the assay or sample within a study (e.g. MS run name for mass spectrometry, sample ID from platform data file for affinity proteomics)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "assay name NCIT:C178857 NCIT"
  },
  {
    "title": "Column: technology type",
    "content": "technology type anchor column PRIDE:0000663 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Type of technology used",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "technology type PRIDE:0000663 PRIDE"
  },
  {
    "title": "Column: organism",
    "content": "organism characteristics COB:0000022 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Species of the sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "organism COB:0000022 COB"
  },
  {
    "title": "Column: organism part",
    "content": "organism part characteristics EFO:0000635 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Main normalized anatomical term for the sample; use the clearest ontology-backed anatomy term available for integration across datasets",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "organism part EFO:0000635 EFO"
  },
  {
    "title": "Column: tissue supergroup",
    "content": "tissue supergroup characteristics  affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Optional broader anatomical bucket or system-level grouping for the sample, used alongside organism part for higher-level organization (e.g., digestive system, nervous system).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tissue supergroup"
  },
  {
    "title": "Column: disease",
    "content": "disease characteristics MONDO:0000001 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Disease state of the sample (use 'normal' from PATO for healthy samples)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "disease MONDO:0000001 MONDO"
  },
  {
    "title": "Column: cell type",
    "content": "cell type characteristics EFO:0000324 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Cell type of the sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cell type EFO:0000324 EFO"
  },
  {
    "title": "Column: material type",
    "content": "material type characteristics PRIDE:0000837 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Type of biological material being analyzed (derived from MAGE-TAB specification)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "material type PRIDE:0000837 PRIDE"
  },
  {
    "title": "Column: biological replicate",
    "content": "biological replicate characteristics MS:1001809 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Identifier for the biological replicate",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "biological replicate MS:1001809 MS"
  },
  {
    "title": "Column: ancestry category",
    "content": "ancestry category characteristics HANCESTRO:0004 cell-lines, human Ancestry or ethnic background of the donor",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ancestry category HANCESTRO:0004 HANCESTRO"
  },
  {
    "title": "Column: age",
    "content": "age characteristics EFO:0000246 human Age of the donor at sample collection",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "age EFO:0000246 EFO"
  },
  {
    "title": "Column: sex",
    "content": "sex characteristics PATO:0000047 human, vertebrates Biological sex of the donor",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sex PATO:0000047 PATO"
  },
  {
    "title": "Column: developmental stage",
    "content": "developmental stage characteristics EFO:0000399 cell-lines, human, invertebrates, plants, vertebrates Developmental stage of the organism or donor",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "developmental stage EFO:0000399 EFO"
  },
  {
    "title": "Column: individual",
    "content": "individual characteristics EFO:0000542 human Unique identifier for the donor individual",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "individual EFO:0000542 EFO"
  },
  {
    "title": "Column: cell line",
    "content": "cell line characteristics CLO:0000031 cell-lines Name of the cell line",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cell line CLO:0000031 CLO"
  },
  {
    "title": "Column: cellosaurus accession",
    "content": "cellosaurus accession characteristics PRIDE:0000835 cell-lines Cellosaurus accession number for the cell line",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cellosaurus accession PRIDE:0000835 PRIDE"
  },
  {
    "title": "Column: cellosaurus name",
    "content": "cellosaurus name characteristics PRIDE:0000836 cell-lines Official Cellosaurus name for the cell line",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cellosaurus name PRIDE:0000836 PRIDE"
  },
  {
    "title": "Column: sampling site",
    "content": "sampling site characteristics EFO:0000688 cell-lines, clinical-metadata, oncology-metadata Local sampling context, provenance, or original source label relative to the organism part. May be equal to the organism part or provide finer context (e.g., normal tissue adjacent to tumor, apex of left ventricle).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sampling site EFO:0000688 EFO"
  },
  {
    "title": "Column: disease staging",
    "content": "disease staging characteristics EFO:0000410 oncology-metadata Disease progression stage (stage I-IV, chronic phase, end stage). Distinct from tumor-specific staging.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "disease staging EFO:0000410 EFO"
  },
  {
    "title": "Column: tumor grading",
    "content": "tumor grading characteristics OBI:0600002 oncology-metadata Histological tumor grade (grade 1-4). Describes how abnormal cells look.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tumor grading OBI:0600002 OBI"
  },
  {
    "title": "Column: tumor stage",
    "content": "tumor stage characteristics EFO:0004925 oncology-metadata TNM staging notation (T0-4, N0-3, M0-1). Describes extent of cancer spread.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tumor stage EFO:0004925 EFO"
  },
  {
    "title": "Column: clinical data",
    "content": "clinical data characteristics EFO:0030083 oncology-metadata Free-text clinical details (receptor status, treatment history, surgical details). Use for context not captured in structured fields.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "clinical data EFO:0030083 EFO"
  },
  {
    "title": "Column: clinical history",
    "content": "clinical history characteristics EFO:0000352 oncology-metadata Relevant medical history information for the patient.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "clinical history EFO:0000352 EFO"
  },
  {
    "title": "Column: phenotype",
    "content": "phenotype characteristics EFO:0000651 clinical-metadata, oncology-metadata Observable characteristics or traits (drug sensitivity, molecular markers, expression phenotypes, environmental responses). Captures how sample behaves/appears.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "phenotype EFO:0000651 EFO"
  },
  {
    "title": "Column: metastasis site",
    "content": "metastasis site characteristics NCIT:C172233 oncology-metadata Location where cancer has spread from primary site.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "metastasis site NCIT:C172233 NCIT"
  },
  {
    "title": "Column: survival time",
    "content": "survival time characteristics EFO:0000714 oncology-metadata Patient survival time for survival analysis studies.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "survival time EFO:0000714 EFO"
  },
  {
    "title": "Column: tumor size",
    "content": "tumor size characteristics EFO:0004134 oncology-metadata Tumor size measurement (e.g., 2.5 cm).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tumor size EFO:0004134 EFO"
  },
  {
    "title": "Column: tumor mass",
    "content": "tumor mass characteristics EFO:0007062 oncology-metadata Tumor mass/weight measurement.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tumor mass EFO:0007062 EFO"
  },
  {
    "title": "Column: biopsy site",
    "content": "biopsy site characteristics EFO:0000288 oncology-metadata Specific anatomical location of biopsy.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "biopsy site EFO:0000288 EFO"
  },
  {
    "title": "Column: last follow up",
    "content": "last follow up characteristics EFO:0007058 oncology-metadata Time of last clinical follow-up for longitudinal studies.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "last follow up EFO:0007058 EFO"
  },
  {
    "title": "Column: exposure duration",
    "content": "exposure duration characteristics NCIT:C83280 clinical-metadata, oncology-metadata Duration of treatment exposure (e.g., 24 hour, 5 day)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "exposure duration NCIT:C83280 NCIT"
  },
  {
    "title": "Column: genetic modification",
    "content": "genetic modification characteristics EFO:0000510 clinical-metadata, oncology-metadata Method of genetic modification (knockout, knockdown, overexpression, transduction). Describes HOW modification was done.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "genetic modification EFO:0000510 EFO"
  },
  {
    "title": "Column: compound",
    "content": "compound characteristics CHEBI:24431 clinical-metadata, oncology-metadata Chemical compound or drug applied to sample. Use ChEBI ontology for standardization.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "compound CHEBI:24431 CHEBI"
  },
  {
    "title": "Column: dose",
    "content": "dose characteristics NCIT:C25488 clinical-metadata, oncology-metadata Dose or concentration of compound treatment. Quantitative values preferred.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dose NCIT:C25488 NCIT"
  },
  {
    "title": "Column: pre-existing condition",
    "content": "pre-existing condition characteristics NCIT:C54056 clinical-metadata, oncology-metadata Pre-existing medical conditions or comorbidities.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "pre-existing condition NCIT:C54056 NCIT"
  },
  {
    "title": "Column: treatment status",
    "content": "treatment status characteristics NCIT:C45501 clinical-metadata, oncology-metadata Treatment status at time of sampling.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "treatment status NCIT:C45501 NCIT"
  },
  {
    "title": "Column: treatment response",
    "content": "treatment response characteristics NCIT:C50995 clinical-metadata, oncology-metadata Response to treatment (complete response, partial response, progressive disease).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "treatment response NCIT:C50995 NCIT"
  },
  {
    "title": "Column: body mass index",
    "content": "body mass index characteristics EFO:0004340 clinical-metadata, oncology-metadata Body mass index (BMI) in kg/m^2.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "body mass index EFO:0004340 EFO"
  },
  {
    "title": "Column: smoking status",
    "content": "smoking status characteristics NCIT:C19796 clinical-metadata, oncology-metadata Patient smoking status.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "smoking status NCIT:C19796 NCIT"
  },
  {
    "title": "Column: menopausal status",
    "content": "menopausal status characteristics NCIT:C16151 clinical-metadata, oncology-metadata Menopausal status for female patients.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "menopausal status NCIT:C16151 NCIT"
  },
  {
    "title": "Column: histologic subtype",
    "content": "histologic subtype characteristics NCIT:C19790 oncology-metadata Breast cancer molecular subtype (luminal A, luminal B, HER2-enriched, triple-negative).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "histologic subtype NCIT:C19790 NCIT"
  },
  {
    "title": "Column: single cell isolation protocol",
    "content": "single cell isolation protocol characteristics EFO:0010214 single-cell Method used to isolate single cells",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "single cell isolation protocol EFO:0010214 EFO"
  },
  {
    "title": "Column: cell identifier",
    "content": "cell identifier characteristics EFO:0010197 single-cell Unique identifier for the single cell",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cell identifier EFO:0010197 EFO"
  },
  {
    "title": "Column: cell viability",
    "content": "cell viability characteristics CMPO:0000013 single-cell Viability status of the cell at isolation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cell viability CMPO:0000013 CMPO"
  },
  {
    "title": "Column: cell cycle phase",
    "content": "cell cycle phase characteristics GO:0022403 single-cell Cell cycle phase of the isolated cell",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cell cycle phase GO:0022403 GO"
  },
  {
    "title": "Column: enrichment marker",
    "content": "enrichment marker characteristics PRIDE:0000940 single-cell Markers used for cell sorting/enrichment",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "enrichment marker PRIDE:0000940 PRIDE"
  },
  {
    "title": "Column: genotype",
    "content": "genotype characteristics EFO:0000513 clinical-metadata, invertebrates, oncology-metadata Known genetic variant, mutation, or genotype of the subject",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "genotype EFO:0000513 EFO"
  },
  {
    "title": "Column: strain or breed",
    "content": "strain or breed characteristics GENO:0000112 invertebrates, plants, vertebrates Strain, breed, cultivar, or ecotype of the organism",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "strain or breed GENO:0000112 GENO"
  },
  {
    "title": "Column: mhc protein complex",
    "content": "mhc protein complex characteristics GO:0042611 immunopeptidomics MHC protein complex targeted for immunopeptidome enrichment (MRO terms under GO:0042611)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mhc protein complex GO:0042611 GO"
  },
  {
    "title": "Column: immunopeptidome enrichment method",
    "content": "immunopeptidome enrichment method characteristics PRIDE:0000586 immunopeptidomics Method used to enrich MHC-bound peptides",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "immunopeptidome enrichment method PRIDE:0000586 PRIDE"
  },
  {
    "title": "Column: mhc typing",
    "content": "mhc typing characteristics PRIDE:0000893 immunopeptidomics MHC allelic composition of the sample following IPD-MHC nomenclature",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mhc typing PRIDE:0000893 PRIDE"
  },
  {
    "title": "Column: mhc typing method",
    "content": "mhc typing method characteristics PRIDE:0000894 immunopeptidomics Method used to determine MHC alleles",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mhc typing method PRIDE:0000894 PRIDE"
  },
  {
    "title": "Column: enrichment process",
    "content": "enrichment process characteristics EFO:0009090 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Enrichment strategy applied to the sample (phosphopeptide, crosslinked peptide, glycopeptide enrichment, etc.)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "enrichment process EFO:0009090 EFO"
  },
  {
    "title": "Column: crosslink distance",
    "content": "crosslink distance characteristics PRIDE:0000948 crosslinking Maximum distance constraint provided by the crosslinker",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "crosslink distance PRIDE:0000948 PRIDE"
  },
  {
    "title": "Column: crosslinking reaction time",
    "content": "crosslinking reaction time characteristics PRIDE:0000949 crosslinking Duration of the crosslinking reaction",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "crosslinking reaction time PRIDE:0000949 PRIDE"
  },
  {
    "title": "Column: crosslinking temperature",
    "content": "crosslinking temperature characteristics PRIDE:0000950 crosslinking Temperature at which crosslinking was performed",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "crosslinking temperature PRIDE:0000950 PRIDE"
  },
  {
    "title": "Column: environmental sample type",
    "content": "environmental sample type characteristics PRIDE:0000993 metaproteomics, human-gut, soil, water Type of environmental sample analyzed",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "environmental sample type PRIDE:0000993 PRIDE"
  },
  {
    "title": "Column: environmental medium",
    "content": "environmental medium characteristics PRIDE:0000994 human-gut, metaproteomics, soil, water Environmental material from which the sample was obtained",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "environmental medium PRIDE:0000994 PRIDE"
  },
  {
    "title": "Column: sample collection method",
    "content": "sample collection method characteristics PRIDE:0000997 human-gut, metaproteomics, soil, water Method used to collect the environmental sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample collection method PRIDE:0000997 PRIDE"
  },
  {
    "title": "Column: geographic location",
    "content": "geographic location characteristics PRIDE:0000995 human-gut, metaproteomics, soil, water Geographic location where sample was collected",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "geographic location PRIDE:0000995 PRIDE"
  },
  {
    "title": "Column: collection date",
    "content": "collection date characteristics PRIDE:0000996 human-gut, metaproteomics, soil, water Date when sample was collected",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "collection date PRIDE:0000996 PRIDE"
  },
  {
    "title": "Column: depth",
    "content": "depth characteristics PRIDE:0000711 human-gut, metaproteomics, soil, water Depth at which sample was collected",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "depth PRIDE:0000711 PRIDE"
  },
  {
    "title": "Column: altitude",
    "content": "altitude characteristics PRIDE:0000712 human-gut, metaproteomics, soil, water Altitude or elevation of sampling site",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "altitude PRIDE:0000712 PRIDE"
  },
  {
    "title": "Column: temperature",
    "content": "temperature characteristics PRIDE:0000703 human-gut, metaproteomics, soil, water Temperature at sampling location",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "temperature PRIDE:0000703 PRIDE"
  },
  {
    "title": "Column: ph",
    "content": "ph characteristics PRIDE:0000746 human-gut, metaproteomics, soil, water pH at sampling location",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ph PRIDE:0000746 PRIDE"
  },
  {
    "title": "Column: microbiome source",
    "content": "microbiome source characteristics PRIDE:0000986 human-gut, metaproteomics, soil, water Source of the microbiome being studied",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "microbiome source PRIDE:0000986 PRIDE"
  },
  {
    "title": "Column: mock community",
    "content": "mock community characteristics PRIDE:0000987 human-gut, metaproteomics, soil, water Identifier or name of mock community standard used",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mock community PRIDE:0000987 PRIDE"
  },
  {
    "title": "Column: mock community composition",
    "content": "mock community composition characteristics PRIDE:0000988 human-gut, metaproteomics, soil, water Description of mock community composition",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mock community composition PRIDE:0000988 PRIDE"
  },
  {
    "title": "Column: host organism",
    "content": "host organism characteristics PRIDE:0000998 human-gut Host organism for host-associated microbiome samples",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host organism PRIDE:0000998 PRIDE"
  },
  {
    "title": "Column: host subject id",
    "content": "host subject id characteristics PRIDE:0000680 human-gut De-identified unique identifier for the host subject",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host subject id PRIDE:0000680 PRIDE"
  },
  {
    "title": "Column: host disease status",
    "content": "host disease status characteristics PRIDE:0000682 human-gut Host disease diagnoses",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host disease status PRIDE:0000682 PRIDE"
  },
  {
    "title": "Column: host body site",
    "content": "host body site characteristics PRIDE:0000685 human-gut Body site where sample was obtained",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host body site PRIDE:0000685 PRIDE"
  },
  {
    "title": "Column: host age",
    "content": "host age characteristics PRIDE:0000681 human-gut Age of host at the time of sampling",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host age PRIDE:0000681 PRIDE"
  },
  {
    "title": "Column: host sex",
    "content": "host sex characteristics PRIDE:0000999 human-gut Sex of the host organism",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host sex PRIDE:0000999 PRIDE"
  },
  {
    "title": "Column: host body-mass index",
    "content": "host body-mass index characteristics PRIDE:0000695 human-gut Body mass index (weight/height^2)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host body-mass index PRIDE:0000695 PRIDE"
  },
  {
    "title": "Column: host height",
    "content": "host height characteristics PRIDE:0000688 human-gut Height of the host",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host height PRIDE:0000688 PRIDE"
  },
  {
    "title": "Column: host total mass",
    "content": "host total mass characteristics PRIDE:0000687 human-gut Total mass of the host",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host total mass PRIDE:0000687 PRIDE"
  },
  {
    "title": "Column: ethnicity",
    "content": "ethnicity characteristics PRIDE:0000696 human-gut Ethnicity of the host",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ethnicity PRIDE:0000696 PRIDE"
  },
  {
    "title": "Column: host diet",
    "content": "host diet characteristics PRIDE:0000689 human-gut Diet type of the host",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host diet PRIDE:0000689 PRIDE"
  },
  {
    "title": "Column: special diet",
    "content": "special diet characteristics PRIDE:0000679 human-gut Special dietary restrictions",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "special diet PRIDE:0000679 PRIDE"
  },
  {
    "title": "Column: host last meal",
    "content": "host last meal characteristics PRIDE:0000690 human-gut Content of last meal and time since feeding",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host last meal PRIDE:0000690 PRIDE"
  },
  {
    "title": "Column: gastrointestinal tract disorder",
    "content": "gastrointestinal tract disorder characteristics PRIDE:0000677 human-gut History of GI tract disorders",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "gastrointestinal tract disorder PRIDE:0000677 PRIDE"
  },
  {
    "title": "Column: liver disorder",
    "content": "liver disorder characteristics PRIDE:0000678 human-gut History of liver disorders",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "liver disorder PRIDE:0000678 PRIDE"
  },
  {
    "title": "Column: antibiotic treatment",
    "content": "antibiotic treatment characteristics PRIDE:0001000 human-gut Recent antibiotic exposure of the host",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "antibiotic treatment PRIDE:0001000 PRIDE"
  },
  {
    "title": "Column: ihmc medication code",
    "content": "ihmc medication code characteristics PRIDE:0000683 human-gut Medication codes (IHMC)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ihmc medication code PRIDE:0000683 PRIDE"
  },
  {
    "title": "Column: host body product",
    "content": "host body product characteristics PRIDE:0000686 human-gut Substance produced by the body where sample was obtained",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host body product PRIDE:0000686 PRIDE"
  },
  {
    "title": "Column: host body temperature",
    "content": "host body temperature characteristics PRIDE:0000694 human-gut Core body temperature at sample collection",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host body temperature PRIDE:0000694 PRIDE"
  },
  {
    "title": "Column: soil type",
    "content": "soil type characteristics PRIDE:0001001 soil Soil classification type",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil type PRIDE:0001001 PRIDE"
  },
  {
    "title": "Column: soil horizon",
    "content": "soil horizon characteristics PRIDE:0001002 soil Soil horizon from which sample was collected",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil horizon PRIDE:0001002 PRIDE"
  },
  {
    "title": "Column: land use",
    "content": "land use characteristics PRIDE:0000713 soil Land use type at sampling site",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "land use PRIDE:0000713 PRIDE"
  },
  {
    "title": "Column: vegetation",
    "content": "vegetation characteristics PRIDE:0001003 soil Dominant vegetation at sampling site",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "vegetation PRIDE:0001003 PRIDE"
  },
  {
    "title": "Column: total organic carbon",
    "content": "total organic carbon characteristics PRIDE:0000749 soil Total organic carbon content",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total organic carbon PRIDE:0000749 PRIDE"
  },
  {
    "title": "Column: total nitrogen",
    "content": "total nitrogen characteristics PRIDE:0000751 soil Total nitrogen content",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total nitrogen PRIDE:0000751 PRIDE"
  },
  {
    "title": "Column: water content",
    "content": "water content characteristics PRIDE:0000727 soil Water content of soil sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "water content PRIDE:0000727 PRIDE"
  },
  {
    "title": "Column: soil texture measurement",
    "content": "soil texture measurement characteristics PRIDE:0000744 soil Soil texture measurement (sand/silt/clay percentages)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil texture measurement PRIDE:0000744 PRIDE"
  },
  {
    "title": "Column: current vegetation",
    "content": "current vegetation characteristics PRIDE:0000714 soil Current vegetation type at sampling site",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "current vegetation PRIDE:0000714 PRIDE"
  },
  {
    "title": "Column: crop rotation",
    "content": "crop rotation characteristics PRIDE:0000718 soil Crop rotation history",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "crop rotation PRIDE:0000718 PRIDE"
  },
  {
    "title": "Column: water body type",
    "content": "water body type characteristics PRIDE:0001004 water Type of water body from which sample was collected",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "water body type PRIDE:0001004 PRIDE"
  },
  {
    "title": "Column: salinity",
    "content": "salinity characteristics PRIDE:0000701 water Salinity measurement",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "salinity PRIDE:0000701 PRIDE"
  },
  {
    "title": "Column: dissolved oxygen",
    "content": "dissolved oxygen characteristics PRIDE:0000788 water Dissolved oxygen concentration",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved oxygen PRIDE:0000788 PRIDE"
  },
  {
    "title": "Column: chlorophyll",
    "content": "chlorophyll characteristics PRIDE:0000775 water Chlorophyll concentration if measured",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "chlorophyll PRIDE:0000775 PRIDE"
  },
  {
    "title": "Column: sampling depth zone",
    "content": "sampling depth zone characteristics PRIDE:0001005 water Ecological depth zone of the sampling site",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sampling depth zone PRIDE:0001005 PRIDE"
  },
  {
    "title": "Column: turbidity",
    "content": "turbidity characteristics PRIDE:0000827 water Turbidity measurement",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "turbidity PRIDE:0000827 PRIDE"
  },
  {
    "title": "Column: alkalinity",
    "content": "alkalinity characteristics PRIDE:0000760 water Alkalinity measurement",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "alkalinity PRIDE:0000760 PRIDE"
  },
  {
    "title": "Column: nitrate",
    "content": "nitrate characteristics PRIDE:0000796 water Nitrate concentration",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "nitrate PRIDE:0000796 PRIDE"
  },
  {
    "title": "Column: phosphate",
    "content": "phosphate characteristics PRIDE:0000805 water Phosphate concentration",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "phosphate PRIDE:0000805 PRIDE"
  },
  {
    "title": "Column: conductivity",
    "content": "conductivity characteristics PRIDE:0000776 water Electrical conductivity of water sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "conductivity PRIDE:0000776 PRIDE"
  },
  {
    "title": "Column: total dissolved solids",
    "content": "total dissolved solids characteristics PRIDE:0001007 water Total dissolved solids",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total dissolved solids PRIDE:0001007 PRIDE"
  },
  {
    "title": "Column: light intensity",
    "content": "light intensity characteristics PRIDE:0000792 water Light intensity at sampling depth",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "light intensity PRIDE:0000792 PRIDE"
  },
  {
    "title": "Column: current",
    "content": "current characteristics PRIDE:0001006 water Water current velocity",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "current PRIDE:0001006 PRIDE"
  },
  {
    "title": "Column: perturbation",
    "content": "perturbation characteristics PRIDE:0000700 human-gut, water Type of perturbation applied",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "perturbation PRIDE:0000700 PRIDE"
  },
  {
    "title": "Column: chemical administration",
    "content": "chemical administration characteristics PRIDE:0000684 human-gut Chemical compounds administered",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "chemical administration PRIDE:0000684 PRIDE"
  },
  {
    "title": "Column: proteomics data acquisition method",
    "content": "proteomics data acquisition method comment PRIDE:0000659 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Mass spectrometry acquisition method",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "proteomics data acquisition method PRIDE:0000659 PRIDE"
  },
  {
    "title": "Column: label",
    "content": "label comment PRIDE:0000514 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Labeling strategy used for quantification",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "label PRIDE:0000514 PRIDE"
  },
  {
    "title": "Column: instrument",
    "content": "instrument comment MS:1000031 affinity-proteomics, crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Mass spectrometer instrument used",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "instrument MS:1000031 MS"
  },
  {
    "title": "Column: cleavage agent details",
    "content": "cleavage agent details comment MS:1001044 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Enzyme or chemical used for protein digestion (not applicable for intact-protein top-down; restricted enzyme for middle-down)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cleavage agent details MS:1001044 MS"
  },
  {
    "title": "Column: fraction identifier",
    "content": "fraction identifier comment MS:1000858 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Fraction number for fractionated samples",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "fraction identifier MS:1000858 MS"
  },
  {
    "title": "Column: technical replicate",
    "content": "technical replicate comment MS:1001808 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Identifier for the technical replicate",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "technical replicate MS:1001808 MS"
  },
  {
    "title": "Column: data file",
    "content": "data file comment MS:1003083 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Name of the primary/canonical raw data file (e.g. .raw, .wiff, .d). For vendor formats that ship multiple files (e.g. AB Sciex .wiff + .wiff.scan), use comment[associated data file] for the secondary files.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "data file MS:1003083 MS"
  },
  {
    "title": "Column: associated data file",
    "content": "associated data file comment  ms-proteomics, dia-acquisition Name of an auxiliary file required to read the primary data file (e.g. AB Sciex .wiff.scan companion to a .wiff). Multiple columns are allowed when several auxiliary files are needed. Pending accession from PRIDE-Archive/pride-ontology#180.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "associated data file"
  },
  {
    "title": "Column: associated file uri",
    "content": "associated file uri comment PRIDE:0000403 ms-proteomics, dia-acquisition URI to retrieve the auxiliary file referenced by comment[associated data file]. Multiple columns are allowed when several auxiliary files are needed.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "associated file uri PRIDE:0000403 PRIDE"
  },
  {
    "title": "Column: modification parameters",
    "content": "modification parameters comment MS:1001055 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Post-translational modifications searched; in top-down, the modifications known or expected in the sample, at least the common ones such as N-terminal and lysine acetylation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "modification parameters MS:1001055 MS"
  },
  {
    "title": "Column: precursor mass tolerance",
    "content": "precursor mass tolerance comment PRIDE:0000575 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Precursor mass tolerance for database search",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "precursor mass tolerance PRIDE:0000575 PRIDE"
  },
  {
    "title": "Column: fragment mass tolerance",
    "content": "fragment mass tolerance comment PRIDE:0000576 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Fragment mass tolerance for database search",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "fragment mass tolerance PRIDE:0000576 PRIDE"
  },
  {
    "title": "Column: ms min mz",
    "content": "ms min mz comment PRIDE:0000476 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined minimum precursor m/z setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms min mz PRIDE:0000476 PRIDE"
  },
  {
    "title": "Column: ms max mz",
    "content": "ms max mz comment PRIDE:0000477 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined maximum precursor m/z setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms max mz PRIDE:0000477 PRIDE"
  },
  {
    "title": "Column: ms min charge",
    "content": "ms min charge comment PRIDE:0000472 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined minimum precursor charge state setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms min charge PRIDE:0000472 PRIDE"
  },
  {
    "title": "Column: ms max charge",
    "content": "ms max charge comment PRIDE:0000473 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined maximum precursor charge state setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms max charge PRIDE:0000473 PRIDE"
  },
  {
    "title": "Column: ms min rt",
    "content": "ms min rt comment PRIDE:0000474 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down LC method-defined minimum retention time setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms min rt PRIDE:0000474 PRIDE"
  },
  {
    "title": "Column: ms max rt",
    "content": "ms max rt comment PRIDE:0000475 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down LC method-defined maximum retention time setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms max rt PRIDE:0000475 PRIDE"
  },
  {
    "title": "Column: ms min im",
    "content": "ms min im comment PRIDE:0000841 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined minimum ion mobility setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms min im PRIDE:0000841 PRIDE"
  },
  {
    "title": "Column: ms max im",
    "content": "ms max im comment PRIDE:0000842 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined maximum ion mobility setting used to acquire the data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms max im PRIDE:0000842 PRIDE"
  },
  {
    "title": "Column: ms2 min mz",
    "content": "ms2 min mz comment PRIDE:0001032 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined minimum product ion (MS2) m/z setting",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms2 min mz PRIDE:0001032 PRIDE"
  },
  {
    "title": "Column: ms2 max mz",
    "content": "ms2 max mz comment PRIDE:0001033 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined maximum product ion (MS2) m/z setting",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms2 max mz PRIDE:0001033 PRIDE"
  },
  {
    "title": "Column: ms3 min mz",
    "content": "ms3 min mz comment PRIDE:0001034 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined minimum product ion (MS3) m/z setting",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms3 min mz PRIDE:0001034 PRIDE"
  },
  {
    "title": "Column: ms3 max mz",
    "content": "ms3 max mz comment PRIDE:0001035 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down MS method-defined maximum product ion (MS3) m/z setting",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms3 max mz PRIDE:0001035 PRIDE"
  },
  {
    "title": "Column: ms1 scan range",
    "content": "ms1 scan range comment PRIDE:0001029 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down m/z scan range for MS1 spectra as an interval",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms1 scan range PRIDE:0001029 PRIDE"
  },
  {
    "title": "Column: ms2 scan range",
    "content": "ms2 scan range comment PRIDE:0001030 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down m/z scan range for MS2 spectra as an interval",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms2 scan range PRIDE:0001030 PRIDE"
  },
  {
    "title": "Column: ms3 scan range",
    "content": "ms3 scan range comment PRIDE:0001031 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down m/z scan range for MS3 spectra as an interval",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms3 scan range PRIDE:0001031 PRIDE"
  },
  {
    "title": "Column: number of MS1 spectra",
    "content": "number of MS1 spectra comment MS:4000059 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Measured number of MS1 spectra in the raw data file named by comment[data file], including empty scans; not the count of identified spectra or a cohort estimate.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "number of MS1 spectra MS:4000059 MS"
  },
  {
    "title": "Column: number of MS2 spectra",
    "content": "number of MS2 spectra comment MS:4000060 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Measured number of MS2 spectra in the raw data file named by comment[data file], including empty scans; not the count of identified spectra or a cohort estimate.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "number of MS2 spectra MS:4000060 MS"
  },
  {
    "title": "Column: chromatography duration",
    "content": "chromatography duration comment MS:4000053 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Observed raw-run retention-time span in seconds: maximum minus minimum finite spectrum retention time across all MS levels; not the planned gradient length.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "chromatography duration MS:4000053 MS"
  },
  {
    "title": "Column: sample type",
    "content": "sample type characteristics PRIDE:0000895 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample type PRIDE:0000895 PRIDE"
  },
  {
    "title": "Column: passage number",
    "content": "passage number characteristics EFO:0007061 cell-lines Passage number of the cell line",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "passage number EFO:0007061 EFO"
  },
  {
    "title": "Column: biorepository",
    "content": "biorepository characteristics NCIT:C48800 cell-lines Repository or source from which the cell line was obtained",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "biorepository NCIT:C48800 NCIT"
  },
  {
    "title": "Column: cell line authentication",
    "content": "cell line authentication characteristics PRIDE:0000955 cell-lines Method used to authenticate the cell line identity",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cell line authentication PRIDE:0000955 PRIDE"
  },
  {
    "title": "Column: cells per well",
    "content": "cells per well characteristics UO:0000317 single-cell Number of cells per well/reaction (single-cell proteomics; use 1 for true single cells)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cells per well UO:0000317 UO"
  },
  {
    "title": "Column: tissue mass",
    "content": "tissue mass characteristics OBA:2045411 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Mass of tissue used for extraction",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tissue mass OBA:2045411 OBA"
  },
  {
    "title": "Column: antibody enrichment",
    "content": "antibody enrichment characteristics PRIDE:0000954 immunopeptidomics Antibody clone used for MHC immunoprecipitation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "antibody enrichment PRIDE:0000954 PRIDE"
  },
  {
    "title": "Column: elution conditions",
    "content": "elution conditions comment OBI:0302905 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Conditions used for peptide elution from MHC complexes",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "elution conditions OBI:0302905 OBI"
  },
  {
    "title": "Column: chemical cross-linking coupled with ms",
    "content": "chemical cross-linking coupled with ms comment PRIDE:0000430 crosslinking MS-based cross-linking methodology used",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "chemical cross-linking coupled with ms PRIDE:0000430 PRIDE"
  },
  {
    "title": "Column: cross-linker",
    "content": "cross-linker comment XLMOD:00004 crosslinking Cross-linker compound with structured properties",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cross-linker XLMOD:00004 XLMOD"
  },
  {
    "title": "Column: crosslinker concentration",
    "content": "crosslinker concentration comment PRIDE:0000951 crosslinking Concentration of crosslinking reagent used",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "crosslinker concentration PRIDE:0000951 PRIDE"
  },
  {
    "title": "Column: crosslinker to protein ratio",
    "content": "crosslinker to protein ratio comment PRIDE:0000952 crosslinking Molar ratio of crosslinker to protein",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "crosslinker to protein ratio PRIDE:0000952 PRIDE"
  },
  {
    "title": "Column: quenching reagent",
    "content": "quenching reagent comment PRIDE:0000953 crosslinking Reagent used to quench the crosslinking reaction",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "quenching reagent PRIDE:0000953 PRIDE"
  },
  {
    "title": "Column: crosslink enrichment method",
    "content": "crosslink enrichment method comment PRIDE:0000838 crosslinking Method used to enrich crosslinked peptides",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "crosslink enrichment method PRIDE:0000838 PRIDE"
  },
  {
    "title": "Column: metagenome accession",
    "content": "metagenome accession comment PRIDE:0000956 human-gut, metaproteomics, soil, water Accession number for matched metagenome data",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "metagenome accession PRIDE:0000956 PRIDE"
  },
  {
    "title": "Column: sample storage",
    "content": "sample storage characteristics PRIDE:0000730 human-gut, metaproteomics, soil, water Storage conditions for the sample before analysis",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample storage PRIDE:0000730 PRIDE"
  },
  {
    "title": "Column: biomass estimation",
    "content": "biomass estimation characteristics PRIDE:0000990 human-gut, metaproteomics, soil, water Estimated microbial biomass in the sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "biomass estimation PRIDE:0000990 PRIDE"
  },
  {
    "title": "Column: host contamination",
    "content": "host contamination characteristics PRIDE:0000991 human-gut, metaproteomics, soil, water Level of host protein contamination if known",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host contamination PRIDE:0000991 PRIDE"
  },
  {
    "title": "Column: contaminant database",
    "content": "contaminant database comment PRIDE:0000992 human-gut, metaproteomics, soil, water Contaminant database(s) used in database search",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "contaminant database PRIDE:0000992 PRIDE"
  },
  {
    "title": "Column: expected organism list",
    "content": "expected organism list comment PRIDE:0000989 human-gut, metaproteomics, soil, water Semicolon-separated list of organisms expected in mock community",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "expected organism list PRIDE:0000989 PRIDE"
  },
  {
    "title": "Column: scan window lower limit",
    "content": "scan window lower limit comment MS:1000501 dia-acquisition Lower m/z limit of the DIA scan window",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "scan window lower limit MS:1000501 MS"
  },
  {
    "title": "Column: scan window upper limit",
    "content": "scan window upper limit comment MS:1000500 dia-acquisition Upper m/z limit of the DIA scan window",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "scan window upper limit MS:1000500 MS"
  },
  {
    "title": "Column: isolation window width",
    "content": "isolation window width comment MS:1000792 dia-acquisition, top-down Width of the isolation window in m/z units",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "isolation window width MS:1000792 MS"
  },
  {
    "title": "Column: collision energy",
    "content": "collision energy comment MS:1000045 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Collision energy used for fragmentation. Examples: 30 NCE, 30% NCE, 27 eV, 25 NCE;27 NCE;30 NCE",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "collision energy MS:1000045 MS"
  },
  {
    "title": "Column: dissociation method",
    "content": "dissociation method comment MS:1000044 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Fragmentation method used (top-down: one column per method when a run combines several)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissociation method MS:1000044 MS"
  },
  {
    "title": "Column: ms2 mass analyzer",
    "content": "ms2 mass analyzer comment MS:1000443 crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Mass analyzer used for MS2 acquisition",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms2 mass analyzer MS:1000443 MS"
  },
  {
    "title": "Column: fractionation method",
    "content": "fractionation method comment PRIDE:0000550 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Peptide fractionation method used before MS analysis (intact-protein fractionation in top-down: GELFrEE, ion exchange, RPLC, SEC, CZE)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "fractionation method PRIDE:0000550 PRIDE"
  },
  {
    "title": "Column: sdrf version",
    "content": "sdrf version comment PRIDE:0000839 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Version of the SDRF-Proteomics specification used to annotate this file",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sdrf version PRIDE:0000839 PRIDE"
  },
  {
    "title": "Column: sdrf template",
    "content": "sdrf template comment PRIDE:0000832 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Template name and version used for annotation. Multiple templates can be specified using multiple columns.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sdrf template PRIDE:0000832 PRIDE"
  },
  {
    "title": "Column: sdrf annotation tool",
    "content": "sdrf annotation tool comment PRIDE:0000840 affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Software tool or method used to generate or annotate the SDRF file",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sdrf annotation tool PRIDE:0000840 PRIDE"
  },
  {
    "title": "Column: sdrf validation hash",
    "content": "sdrf validation hash comment  affinity-proteomics, base, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, human-gut, immunopeptidomics, invertebrates, lc-ms-metabolomics, metaproteomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, soil, targeted-proteomics, top-down, vertebrates, water Hash value for SDRF validation integrity checking",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sdrf validation hash"
  },
  {
    "title": "Column: pooled sample",
    "content": "pooled sample characteristics NCIT:C165587 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Whether the sample is a pooled sample combining material from multiple biological sources",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "pooled sample NCIT:C165587 NCIT"
  },
  {
    "title": "Column: biosample accession number",
    "content": "biosample accession number characteristics NCIT:C175889 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates BioSample accession number for the sample",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "biosample accession number NCIT:C175889 NCIT"
  },
  {
    "title": "Column: reduction reagent",
    "content": "reduction reagent comment PRIDE:0000607 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Chemical reagent used for disulfide bond reduction",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "reduction reagent PRIDE:0000607 PRIDE"
  },
  {
    "title": "Column: alkylation reagent",
    "content": "alkylation reagent comment PRIDE:0000598 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Chemical reagent used for cysteine alkylation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "alkylation reagent PRIDE:0000598 PRIDE"
  },
  {
    "title": "Column: depletion",
    "content": "depletion characteristics PRIDE:0000020 crosslinking, dia-acquisition, immunopeptidomics, ms-proteomics, single-cell, targeted-proteomics, top-down Whether abundant protein depletion was performed",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "depletion PRIDE:0000020 PRIDE"
  },
  {
    "title": "Column: sample preparation batch",
    "content": "sample preparation batch comment  crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Batch identifier for sample preparation (plate, chip, processing batch)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample preparation batch"
  },
  {
    "title": "Column: lc batch",
    "content": "lc batch comment  crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Liquid chromatography batch identifier for batch effect tracking",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "lc batch"
  },
  {
    "title": "Column: acquisition date",
    "content": "acquisition date comment  crosslinking, dia-acquisition, gc-ms-metabolomics, immunopeptidomics, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, single-cell, targeted-proteomics, top-down Date of MS data acquisition",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "acquisition date"
  },
  {
    "title": "Column: culture medium",
    "content": "culture medium characteristics OBI:0000079 cell-lines Culture medium used to grow the cell line",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "culture medium OBI:0000079 OBI"
  },
  {
    "title": "Column: sample storage temperature",
    "content": "sample storage temperature characteristics PRIDE:0000705 cell-lines, human-gut, water Storage temperature of the cell line",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample storage temperature PRIDE:0000705 PRIDE"
  },
  {
    "title": "Column: cell diameter",
    "content": "cell diameter characteristics OBA:0000048 single-cell Physical diameter of the isolated cell",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "cell diameter OBA:0000048 OBA"
  },
  {
    "title": "Column: forward scatter",
    "content": "forward scatter characteristics PRIDE:0000937 single-cell Forward scatter (FSC) value from flow cytometry - proxy for cell size",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "forward scatter PRIDE:0000937 PRIDE"
  },
  {
    "title": "Column: side scatter",
    "content": "side scatter characteristics PRIDE:0000938 single-cell Side scatter (SSC) value from flow cytometry - proxy for cell granularity",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "side scatter PRIDE:0000938 PRIDE"
  },
  {
    "title": "Column: carrier channel",
    "content": "carrier channel comment PRIDE:0000901 single-cell TMT channel used for the carrier proteome in multiplexed SCP",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "carrier channel PRIDE:0000901 PRIDE"
  },
  {
    "title": "Column: reference channel",
    "content": "reference channel comment PRIDE:0000899 single-cell TMT channel used for the reference sample for normalization",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "reference channel PRIDE:0000899 PRIDE"
  },
  {
    "title": "Column: spatial coordinates",
    "content": "spatial coordinates characteristics PRIDE:0000939 single-cell X,Y coordinates for spatially resolved single-cell proteomics",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "spatial coordinates PRIDE:0000939 PRIDE"
  },
  {
    "title": "Column: tissue section",
    "content": "tissue section comment NCIT:C158415 single-cell Tissue section identifier for spatially resolved single-cell proteomics",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tissue section NCIT:C158415 NCIT"
  },
  {
    "title": "Column: facs nozzle size",
    "content": "facs nozzle size comment PRIDE:0000981 single-cell Nozzle diameter used for FACS-based single cell isolation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "facs nozzle size PRIDE:0000981 PRIDE"
  },
  {
    "title": "Column: facs sorting mode",
    "content": "facs sorting mode comment PRIDE:0000982 single-cell Sorting mode used during FACS isolation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "facs sorting mode PRIDE:0000982 PRIDE"
  },
  {
    "title": "Column: microfluidics chip type",
    "content": "microfluidics chip type comment PRIDE:0000983 single-cell Type and manufacturer of the microfluidics chip used for single cell isolation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "microfluidics chip type PRIDE:0000983 PRIDE"
  },
  {
    "title": "Column: lcm microscope model",
    "content": "lcm microscope model comment PRIDE:0000984 single-cell Model of the laser capture microdissection microscope used for cell isolation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "lcm microscope model PRIDE:0000984 PRIDE"
  },
  {
    "title": "Column: nanopots chip version",
    "content": "nanopots chip version comment PRIDE:0000985 single-cell Version of the nanoPOTS chip used for single cell sample preparation",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "nanopots chip version PRIDE:0000985 PRIDE"
  },
  {
    "title": "Column: treatment",
    "content": "treatment characteristics EFO:0000727 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Treatment or perturbation applied to the sample (drug, stimulus, environmental stress)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "treatment EFO:0000727 EFO"
  },
  {
    "title": "Column: synthetic peptide",
    "content": "synthetic peptide characteristics PRIDE:0000495 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Whether the sample is a synthetic peptide library or biological material",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "synthetic peptide PRIDE:0000495 PRIDE"
  },
  {
    "title": "Column: spiked compound",
    "content": "spiked compound characteristics PRIDE:0000496 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Spiked-in compound details (peptides, proteins, mixtures for standards or RT alignment)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "spiked compound PRIDE:0000496 PRIDE"
  },
  {
    "title": "Column: weight",
    "content": "weight characteristics EFO:0004324 clinical-metadata, oncology-metadata Body weight of the subject",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "weight EFO:0004324 EFO"
  },
  {
    "title": "Column: height",
    "content": "height characteristics EFO:0004339 clinical-metadata, oncology-metadata Height of the subject",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "height EFO:0004339 EFO"
  },
  {
    "title": "Column: sampling time",
    "content": "sampling time characteristics EFO:0000689 affinity-proteomics, cell-lines, clinical-metadata, crosslinking, dia-acquisition, gc-ms-metabolomics, human, immunopeptidomics, invertebrates, lc-ms-metabolomics, ms-metabolomics, ms-proteomics, oncology-metadata, plants, sample-metadata, single-cell, targeted-proteomics, top-down, vertebrates Time at which the sample was collected",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sampling time EFO:0000689 EFO"
  },
  {
    "title": "Column: dukes stage",
    "content": "dukes stage characteristics NCIT:C16475 oncology-metadata Dukes staging for colorectal cancer",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dukes stage NCIT:C16475 NCIT"
  },
  {
    "title": "Column: ann arbor stage",
    "content": "ann arbor stage characteristics NCIT:C16282 oncology-metadata Ann Arbor staging for lymphoma",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ann arbor stage NCIT:C16282 NCIT"
  },
  {
    "title": "Column: gleason score",
    "content": "gleason score characteristics NCIT:C28091 oncology-metadata Gleason score for prostate cancer grading",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "gleason score NCIT:C28091 NCIT"
  },
  {
    "title": "Column: weiss grade",
    "content": "weiss grade characteristics NCIT:C160679 oncology-metadata Weiss scoring system for adrenal cortical carcinoma",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "weiss grade NCIT:C160679 NCIT"
  },
  {
    "title": "Column: mitotic rate",
    "content": "mitotic rate characteristics NCIT:C62401 oncology-metadata Number of mitoses per high-power field",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mitotic rate NCIT:C62401 NCIT"
  },
  {
    "title": "Column: growth condition",
    "content": "growth condition characteristics EFO:0000523 plants Growth conditions for the plant (photoperiod, temperature, growth medium)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "growth condition EFO:0000523 EFO"
  },
  {
    "title": "Column: platform",
    "content": "platform comment  affinity-proteomics Affinity proteomics platform used (e.g., Olink Explore HT, SomaScan Assay 7K)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "platform"
  },
  {
    "title": "Column: panel name",
    "content": "panel name comment  affinity-proteomics, targeted-proteomics Name of the commercial panel used",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "panel name"
  },
  {
    "title": "Column: panel version",
    "content": "panel version comment  affinity-proteomics Version of the assay panel",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "panel version"
  },
  {
    "title": "Column: quantification unit",
    "content": "quantification unit comment PRIDE:0000392 affinity-proteomics Unit of quantification for the assay (NPX for Olink, RFU for SomaScan, NPQ for NULISA)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "quantification unit PRIDE:0000392 PRIDE"
  },
  {
    "title": "Column: plate",
    "content": "plate comment  affinity-proteomics, targeted-proteomics Plate identifier for batch effect analysis",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "plate"
  },
  {
    "title": "Column: sample matrix",
    "content": "sample matrix characteristics  affinity-proteomics, gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics, targeted-proteomics Type of biological matrix used as input (serum, plasma, CSF, urine)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample matrix"
  },
  {
    "title": "Column: normalization method",
    "content": "normalization method comment  affinity-proteomics Normalization method applied to quantification values",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "normalization method"
  },
  {
    "title": "Column: dilution",
    "content": "dilution comment OBI:0002483 affinity-proteomics Sample dilution factor used in SomaScan assay",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dilution OBI:0002483 OBI"
  },
  {
    "title": "Column: xenograft",
    "content": "xenograft characteristics EFO:0003942 human, vertebrates Indicates if sample is a patient-derived xenograft (PDX). Metadata (age, sex) must refer to the original patient, not the host organism.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "xenograft EFO:0003942 EFO"
  },
  {
    "title": "Column: mass",
    "content": "mass characteristics PRIDE:0000505 sample-metadata Injected mass of the sample. Used for spiked-in experiments and quantitative comparisons.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mass PRIDE:0000505 PRIDE"
  },
  {
    "title": "Column: top-down approach",
    "content": "top-down approach comment MS:1003350 top-down Top-down family of the experiment",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "top-down approach MS:1003350 MS"
  },
  {
    "title": "Column: ms1 resolution",
    "content": "ms1 resolution comment MS:1000800 top-down Mass resolving power of the MS1 scans",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms1 resolution MS:1000800 MS"
  },
  {
    "title": "Column: ms2 resolution",
    "content": "ms2 resolution comment MS:1000800 top-down Mass resolving power of the MS2 scans",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ms2 resolution MS:1000800 MS"
  },
  {
    "title": "Column: separation method",
    "content": "separation method comment CHMO:0000999 top-down Online separation of the proteins before MS (offline fractionation goes in fractionation method)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "separation method CHMO:0000999 CHMO"
  },
  {
    "title": "Column: faims compensation voltage",
    "content": "faims compensation voltage comment MS:1001581 top-down FAIMS compensation voltage(s) used in the run",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "faims compensation voltage MS:1001581 MS"
  },
  {
    "title": "Column: targeted technique",
    "content": "targeted technique comment  targeted-proteomics Technique used to produce the labelled standards of the spiked-in panel",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "targeted technique"
  },
  {
    "title": "Column: lot number",
    "content": "lot number comment  affinity-proteomics, targeted-proteomics Reagent or panel lot number, for traceability",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "lot number"
  },
  {
    "title": "Column: ion source",
    "content": "ion source comment MS:1000008 gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics ",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ion source MS:1000008 MS"
  },
  {
    "title": "Column: derivatization",
    "content": "derivatization comment  gc-ms-metabolomics Derivatization protocol applied to the sample prior to GC injection.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "derivatization"
  },
  {
    "title": "Column: derivatization agent",
    "content": "derivatization agent comment  gc-ms-metabolomics Chemical reagent(s) used for derivatization",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "derivatization agent"
  },
  {
    "title": "Column: gc column",
    "content": "gc column comment  gc-ms-metabolomics GC column used for separation, including stationary phase and dimensions",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "gc column"
  },
  {
    "title": "Column: carrier gas",
    "content": "carrier gas comment  gc-ms-metabolomics Carrier gas used in the GC system",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "carrier gas"
  },
  {
    "title": "Column: oven program",
    "content": "oven program comment  gc-ms-metabolomics Free-text description of the GC oven temperature program",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "oven program"
  },
  {
    "title": "Column: host genotype",
    "content": "host genotype characteristics PRIDE:0000692 human-gut Observed genotype MIXS:0000365.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host genotype PRIDE:0000692 PRIDE"
  },
  {
    "title": "Column: host phenotype",
    "content": "host phenotype characteristics PRIDE:0000693 human-gut Phenotype of human or other host MIXS:0000274.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host phenotype PRIDE:0000693 PRIDE"
  },
  {
    "title": "Column: host family relationship",
    "content": "host family relationship characteristics PRIDE:0000691 human-gut Relationships to other hosts in the same study; can include multiple relationships MIXS:0000872.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host family relationship PRIDE:0000691 PRIDE"
  },
  {
    "title": "Column: host occupation",
    "content": "host occupation characteristics PRIDE:0000697 human-gut Most frequent job performed by subject MIXS:0000896.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host occupation PRIDE:0000697 PRIDE"
  },
  {
    "title": "Column: host pulse",
    "content": "host pulse characteristics PRIDE:0000699 human-gut Resting pulse, measured as beats per minutes (MIXS:0000333).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "host pulse PRIDE:0000699 PRIDE"
  },
  {
    "title": "Column: observed host symbionts",
    "content": "observed host symbionts characteristics PRIDE:0000708 human-gut The taxonomic name of the organism(s) found living in mutualistic, commensalistic, or parasitic symbiosis with the specific host (MIXS:0001298).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "observed host symbionts PRIDE:0000708 PRIDE"
  },
  {
    "title": "Column: medical history performed",
    "content": "medical history performed characteristics PRIDE:0000698 human-gut Whether full medical history was collected (MIXS:0000897).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "medical history performed PRIDE:0000698 PRIDE"
  },
  {
    "title": "Column: sample storage location",
    "content": "sample storage location comment PRIDE:0000709 human-gut, water Location at which sample was stored (MIXS:0000755).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample storage location PRIDE:0000709 PRIDE"
  },
  {
    "title": "Column: sample storage duration",
    "content": "sample storage duration comment PRIDE:0000707 human-gut, water Duration for which the sample was stored (MIXS:0000116).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample storage duration PRIDE:0000707 PRIDE"
  },
  {
    "title": "Column: sample volume or weight for DNA extraction",
    "content": "sample volume or weight for DNA extraction comment PRIDE:0000706 human-gut, soil, water Volume (ml) or mass (g) of total collected sample processed for DNA extraction (MIXS:0000111).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample volume or weight for DNA extraction PRIDE:0000706 PRIDE"
  },
  {
    "title": "Column: organism count",
    "content": "organism count comment PRIDE:0000704 human-gut, water Total cell count of any organism per gram, volume, or area of sample, including count (MIXS:0000103).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "organism count PRIDE:0000704 PRIDE"
  },
  {
    "title": "Column: oxygenation status of sample",
    "content": "oxygenation status of sample comment PRIDE:0000702 human-gut, water Oxygenation status of sample (MIXS:0000753).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "oxygenation status of sample PRIDE:0000702 PRIDE"
  },
  {
    "title": "Column: miscellaneous parameter",
    "content": "miscellaneous parameter comment PRIDE:0000710 human-gut, soil, water Any other measurement performed or parameter collected, that is not listed here (MIXS:0000752).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "miscellaneous parameter PRIDE:0000710 PRIDE"
  },
  {
    "title": "Column: chromatography type",
    "content": "chromatography type comment  lc-ms-metabolomics Chromatography mode used for separation.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "chromatography type"
  },
  {
    "title": "Column: chromatography column",
    "content": "chromatography column comment  lc-ms-metabolomics LC column used for separation, including manufacturer, model, and dimensions",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "chromatography column"
  },
  {
    "title": "Column: mobile phase a",
    "content": "mobile phase a comment  lc-ms-metabolomics Composition of mobile phase A",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mobile phase a"
  },
  {
    "title": "Column: mobile phase b",
    "content": "mobile phase b comment  lc-ms-metabolomics Composition of mobile phase B",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mobile phase b"
  },
  {
    "title": "Column: gradient",
    "content": "gradient comment  lc-ms-metabolomics Free-text description of the chromatographic gradient program",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "gradient"
  },
  {
    "title": "Column: flow rate",
    "content": "flow rate comment  lc-ms-metabolomics Mobile-phase flow rate",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "flow rate"
  },
  {
    "title": "Column: sample name",
    "content": "sample name characteristics PRIDE:0000623 human-gut, metaproteomics, soil, water Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sample name PRIDE:0000623 PRIDE"
  },
  {
    "title": "Column: project name",
    "content": "project name characteristics PRIDE:0000676 human-gut, metaproteomics, soil, water Name of the project within which the sequencing was organized (MIXS:0000092).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "project name PRIDE:0000676 PRIDE"
  },
  {
    "title": "Column: broad-scale environmental context",
    "content": "broad-scale environmental context characteristics MIXS:0000012 human-gut, metaproteomics, soil, water Report the major environmental system the sample or specimen came from.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "broad-scale environmental context MIXS:0000012 MIXS"
  },
  {
    "title": "Column: local environmental context",
    "content": "local environmental context characteristics MIXS:0000013 human-gut, metaproteomics, soil, water Report the specific environmental setting or feature surrounding the sample within the broader ecosystem.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "local environmental context MIXS:0000013 MIXS"
  },
  {
    "title": "Column: scan polarity",
    "content": "scan polarity comment MS:1000465 gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Scan polarity (positive scan, negative scan, or polarity switching).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "scan polarity MS:1000465 MS"
  },
  {
    "title": "Column: acquisition method",
    "content": "acquisition method comment PRIDE:0000659 gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Mass spectrometry acquisition method (DDA, DIA, SIM, MRM, full scan)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "acquisition method PRIDE:0000659 PRIDE"
  },
  {
    "title": "Column: metabolite assignment file",
    "content": "metabolite assignment file comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Pointer to the metabolite assignment file (MAF) for this assay.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "metabolite assignment file"
  },
  {
    "title": "Column: extraction method",
    "content": "extraction method comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Sample extraction method used to obtain the metabolite fraction",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "extraction method"
  },
  {
    "title": "Column: extraction solvent",
    "content": "extraction solvent comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Solvent or solvent mixture used for metabolite extraction",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "extraction solvent"
  },
  {
    "title": "Column: analyte class",
    "content": "analyte class characteristics  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Class of metabolites targeted by the extraction and acquisition method",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "analyte class"
  },
  {
    "title": "Column: internal standard",
    "content": "internal standard comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Internal standard(s) spiked into the sample for normalization or retention-time calibration",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "internal standard"
  },
  {
    "title": "Column: raw data file md5",
    "content": "raw data file md5 comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics MD5 integrity hash for the raw data file referenced in comment[data file]. Mirrors MetaboBank Comment[Raw Data File md5].",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "raw data file md5"
  },
  {
    "title": "Column: processed data file",
    "content": "processed data file comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics Pointer to the processed data file (e.g. peak table, feature matrix).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "processed data file"
  },
  {
    "title": "Column: processed data file md5",
    "content": "processed data file md5 comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics MD5 integrity hash for the processed data file.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "processed data file md5"
  },
  {
    "title": "Column: metabolite assignment file md5",
    "content": "metabolite assignment file md5 comment  gc-ms-metabolomics, lc-ms-metabolomics, ms-metabolomics MD5 integrity hash for the metabolite assignment file.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "metabolite assignment file md5"
  },
  {
    "title": "Column: elevation",
    "content": "elevation characteristics PRIDE:0000712 soil, water Height of the sampling site above mean sea level.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "elevation PRIDE:0000712 PRIDE"
  },
  {
    "title": "Column: slope gradient",
    "content": "slope gradient characteristics PRIDE:0000740 soil The angle between ground surface and a horizontal line (MIxS:0000646).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "slope gradient PRIDE:0000740 PRIDE"
  },
  {
    "title": "Column: slope aspect",
    "content": "slope aspect characteristics PRIDE:0000741 soil The direction a slope faces (MIxS:0000647).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "slope aspect PRIDE:0000741 PRIDE"
  },
  {
    "title": "Column: profile position",
    "content": "profile position characteristics PRIDE:0000742 soil Cross-sectional position in the hillslope where sample was collected (MIxS:0001084).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "profile position PRIDE:0000742 PRIDE"
  },
  {
    "title": "Column: drainage classification",
    "content": "drainage classification characteristics PRIDE:0000743 soil Drainage classification from a standard system such as the USDA system (MIxS:0001085).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "drainage classification PRIDE:0000743 PRIDE"
  },
  {
    "title": "Column: soil type method",
    "content": "soil type method characteristics PRIDE:0001009 soil Method used to determine or classify soil type, including the classification system, field assessment protocol, or laboratory procedure applied (MIXS:0000334).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil type method PRIDE:0001009 PRIDE"
  },
  {
    "title": "Column: current land use",
    "content": "current land use characteristics PRIDE:0000713 soil Present state of sample site (MIXS:0001080).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "current land use PRIDE:0000713 PRIDE"
  },
  {
    "title": "Column: current vegetation method",
    "content": "current vegetation method comment PRIDE:0000715 soil method used in vegetation classification (MIXS:0000314).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "current vegetation method PRIDE:0000715 PRIDE"
  },
  {
    "title": "Column: history of previous land use",
    "content": "history of previous land use characteristics PRIDE:0000717 soil Previous land use and dates (MIXS:0000315).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "history of previous land use PRIDE:0000717 PRIDE"
  },
  {
    "title": "Column: history of previous land use method",
    "content": "history of previous land use method comment PRIDE:0000715 soil Reference or method used in determining previous land use (MIXS:0000316).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "history of previous land use method PRIDE:0000715 PRIDE"
  },
  {
    "title": "Column: history of agrochemical additions",
    "content": "history of agrochemical additions characteristics PRIDE:0000719 soil Addition of fertilizers, pesticides, etc. - amount and time of applications (MIXS:0000639).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "history of agrochemical additions PRIDE:0000719 PRIDE"
  },
  {
    "title": "Column: history of tillage",
    "content": "history of tillage characteristics PRIDE:0000720 soil tilling methods (MIXS:0001081).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "history of tillage PRIDE:0000720 PRIDE"
  },
  {
    "title": "Column: history of fire",
    "content": "history of fire characteristics PRIDE:0000721 soil evidence of fire (MIXS:0001086).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "history of fire PRIDE:0000721 PRIDE"
  },
  {
    "title": "Column: history of flooding",
    "content": "history of flooding characteristics PRIDE:0000722 soil evidence of flooding (MIXS:0000319).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "history of flooding PRIDE:0000722 PRIDE"
  },
  {
    "title": "Column: history of extreme event",
    "content": "history of extreme event characteristics PRIDE:0000723 soil events that may have affected microbial populations (MIXS:0000320).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "history of extreme event PRIDE:0000723 PRIDE"
  },
  {
    "title": "Column: horizon method",
    "content": "horizon method comment PRIDE:0000725 soil method used in determining the horizon (MIXS:0000321).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "horizon method PRIDE:0000725 PRIDE"
  },
  {
    "title": "Column: soil taxonomic of FAO classification",
    "content": "soil taxonomic of FAO classification characteristics PRIDE:0000737 soil Soil classification from the FAO World soil distribution (MIxS:0001083)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil taxonomic of FAO classification PRIDE:0000737 PRIDE"
  },
  {
    "title": "Column: link classification information",
    "content": "link classification information characteristics PRIDE:0000736 soil Link to digitized soil maps or other soil classification information (MIXS:0000329).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "link classification information PRIDE:0000736 PRIDE"
  },
  {
    "title": "Column: soil taxonomic local classification",
    "content": "soil taxonomic local classification characteristics PRIDE:0000738 soil Soil classification based on local soil classification system (MIXS:0000330).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil taxonomic local classification PRIDE:0000738 PRIDE"
  },
  {
    "title": "Column: soil local classification method",
    "content": "soil local classification method characteristics PRIDE:0000739 soil Method used for local soil classification, including reference to the classification system or methodology applied (MIXS:0000331).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil local classification method PRIDE:0000739 PRIDE"
  },
  {
    "title": "Column: soil texture",
    "content": "soil texture characteristics PRIDE:0000744 soil The relative proportion of different grain sizes of mineral particles in a soil, expressed as percentages of sand, silt, and clay, optionally including a textural class (MIXS:0000335).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil texture PRIDE:0000744 PRIDE"
  },
  {
    "title": "Column: soil texture method",
    "content": "soil texture method characteristics PRIDE:0000745 soil Method used to determine soil texture, including reference to the analytical or classification approach applied.(MIXS:0000336)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil texture method PRIDE:0000745 PRIDE"
  },
  {
    "title": "Column: link climate information",
    "content": "link climate information characteristics PRIDE:0000731 soil Link to climate resource associated with the sampling site.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "link climate information PRIDE:0000731 PRIDE"
  },
  {
    "title": "Column: mean annual temperature",
    "content": "mean annual temperature characteristics PRIDE:0000732 soil Mean annual temperature at the sampling site, typically expressed in degrees Celsius.(MIXS:0000135)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mean annual temperature PRIDE:0000732 PRIDE"
  },
  {
    "title": "Column: mean seasonal temperature",
    "content": "mean seasonal temperature characteristics PRIDE:0000733 soil Mean seasonal temperature range or average during a defined season at the sampling site.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mean seasonal temperature PRIDE:0000733 PRIDE"
  },
  {
    "title": "Column: mean annual precipitation",
    "content": "mean annual precipitation characteristics PRIDE:0000734 soil Total annual precipitation at the sampling site, typically measured in millimeters per year.(MIXS:0000140)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mean annual precipitation PRIDE:0000734 PRIDE"
  },
  {
    "title": "Column: mean seasonal precipitation",
    "content": "mean seasonal precipitation characteristics PRIDE:0000735 soil Precipitation amount during a defined season at the sampling site.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mean seasonal precipitation PRIDE:0000735 PRIDE"
  },
  {
    "title": "Column: pH method",
    "content": "pH method characteristics PRIDE:0000747 soil Method used to determine pH in the sample.(MIXS:0001106)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "pH method PRIDE:0000747 PRIDE"
  },
  {
    "title": "Column: organic matter",
    "content": "organic matter characteristics PRIDE:0000748 soil, water Organic matter content of the sample.(MIXS:0000204)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "organic matter PRIDE:0000748 PRIDE"
  },
  {
    "title": "Column: total organic carbon method",
    "content": "total organic carbon method characteristics PRIDE:0000750 soil Method used to determine total organic carbon.(MIXS:0000337)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total organic carbon method PRIDE:0000750 PRIDE"
  },
  {
    "title": "Column: organic nitrogen",
    "content": "organic nitrogen characteristics PRIDE:0000800 soil, water Organic nitrogen content of the sample.(MIXS:0000205)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "organic nitrogen PRIDE:0000800 PRIDE"
  },
  {
    "title": "Column: total nitrogen content",
    "content": "total nitrogen content characteristics PRIDE:0000751 soil Total nitrogen content of the sample.(MIXS:0000530)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total nitrogen content PRIDE:0000751 PRIDE"
  },
  {
    "title": "Column: total nitrogen content method",
    "content": "total nitrogen content method characteristics PRIDE:0000752 soil Method used to determine total nitrogen content.(MIXS:0000338)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total nitrogen content method PRIDE:0000752 PRIDE"
  },
  {
    "title": "Column: soil water content method",
    "content": "soil water content method characteristics PRIDE:0000728 soil Method used to determine soil water content.(MIXS:0000323)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soil water content method PRIDE:0000728 PRIDE"
  },
  {
    "title": "Column: microbial biomass",
    "content": "microbial biomass comment PRIDE:0000753 soil Microbial biomass present in the sample.(MIXS:0000650)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "microbial biomass PRIDE:0000753 PRIDE"
  },
  {
    "title": "Column: microbial biomass method",
    "content": "microbial biomass method comment PRIDE:0000754 soil Method used to determine microbial biomass.(MIXS:0000339)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "microbial biomass method PRIDE:0000754 PRIDE"
  },
  {
    "title": "Column: extreme unusual properties of heavy metals",
    "content": "extreme unusual properties of heavy metals characteristics PRIDE:0000756 soil Concentration of heavy metals in the sample, including elements such as lead, cadmium, mercury, and others.(MIXS:0000652)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "extreme unusual properties of heavy metals PRIDE:0000756 PRIDE"
  },
  {
    "title": "Column: extreme unusual properties of heavy metals method",
    "content": "extreme unusual properties of heavy metals method characteristics PRIDE:0000757 soil Method used to determine heavy metal concentrations in the sample.(MIXS:0000343)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "extreme unusual properties of heavy metals method PRIDE:0000757 PRIDE"
  },
  {
    "title": "Column: aluminum saturation",
    "content": "aluminum saturation characteristics PRIDE:0000758 soil Aluminum saturation of the soil, typically expressed as a percentage of cation exchange capacity occupied by aluminum.(MIXS:0000607)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "aluminum saturation PRIDE:0000758 PRIDE"
  },
  {
    "title": "Column: aluminum saturation method",
    "content": "aluminum saturation method characteristics PRIDE:0000759 soil Method used to determine aluminum saturation in the sample.(MIXS:0000324)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "aluminum saturation method PRIDE:0000759 PRIDE"
  },
  {
    "title": "Column: sieving",
    "content": "sieving characteristics PRIDE:0000726 soil Size of mesh used to sieve the sample prior to analysis.(MIXS:0000322)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sieving PRIDE:0000726 PRIDE"
  },
  {
    "title": "Column: pooling of DNA extracts",
    "content": "pooling of DNA extracts characteristics PRIDE:0000729 soil Whether multiple DNA extracts were pooled prior to sequencing.(MIXS:0000325)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "pooling of DNA extracts PRIDE:0000729 PRIDE"
  },
  {
    "title": "Column: storage conditions",
    "content": "storage conditions comment PRIDE:0000730 soil Storage conditions of the sample prior to analysis, including temperature and duration if known.(MIXS:0000327)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "storage conditions PRIDE:0000730 PRIDE"
  },
  {
    "title": "Column: link to additional analysis",
    "content": "link to additional analysis comment PRIDE:0000755 soil Link to additional analysis results or external resources related to the sample.(MIXS:0000340)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "link to additional analysis PRIDE:0000755 PRIDE"
  },
  {
    "title": "Column: tidal stage",
    "content": "tidal stage characteristics PRIDE:0000820 water Stage of tide (MIXS:0000750).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "tidal stage PRIDE:0000820 PRIDE"
  },
  {
    "title": "Column: total depth of water volume",
    "content": "total depth of water volume characteristics PRIDE:0000821 water Measurement of total depth of water column (MIXS:0000634).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total depth of water volume PRIDE:0000821 PRIDE"
  },
  {
    "title": "Column: water current",
    "content": "water current characteristics PRIDE:0001006 water Measured speed and direction of water flow",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "water current PRIDE:0001006 PRIDE"
  },
  {
    "title": "Column: mean friction velocity",
    "content": "mean friction velocity characteristics PRIDE:0000794 water Measurement of mean friction velocity (MIXS:0000498).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mean friction velocity PRIDE:0000794 PRIDE"
  },
  {
    "title": "Column: mean peak friction velocity",
    "content": "mean peak friction velocity characteristics PRIDE:0000795 water Measurement of mean peak friction velocity (MIXS:0000502).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "mean peak friction velocity PRIDE:0000795 PRIDE"
  },
  {
    "title": "Column: pressure",
    "content": "pressure characteristics PRIDE:0000809 water Pressure to which the sample is subject to, in atmospheres (MIXS:0000412)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "pressure PRIDE:0000809 PRIDE"
  },
  {
    "title": "Column: density",
    "content": "density characteristics PRIDE:0000777 water Density of the sample, which is its mass per unit volume (aka volumetric mass density) (MIXS:0000435).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "density PRIDE:0000777 PRIDE"
  },
  {
    "title": "Column: redox potential",
    "content": "redox potential characteristics PRIDE:0000811 water Redox potential, measured relative to a hydrogen cell, indicating oxidation or reduction potential (MIXS:0000182).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "redox potential PRIDE:0000811 PRIDE"
  },
  {
    "title": "Column: fluorescence",
    "content": "fluorescence characteristics PRIDE:0000790 water Raw or converted fluorescence of water (MIXS:0000704).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "fluorescence PRIDE:0000790 PRIDE"
  },
  {
    "title": "Column: downward PAR",
    "content": "downward PAR characteristics PRIDE:0000789 water Visible waveband radiance and irradiance measurements in the water column (MIXS:0000703).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "downward PAR PRIDE:0000789 PRIDE"
  },
  {
    "title": "Column: photon flux",
    "content": "photon flux characteristics PRIDE:0000807 water Measurement of photon flux (MIXS:0000725).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "photon flux PRIDE:0000807 PRIDE"
  },
  {
    "title": "Column: nitrite",
    "content": "nitrite characteristics PRIDE:0000797 water Nitrite concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "nitrite PRIDE:0000797 PRIDE"
  },
  {
    "title": "Column: nitrogen",
    "content": "nitrogen characteristics PRIDE:0000798 water Nitrogen concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "nitrogen PRIDE:0000798 PRIDE"
  },
  {
    "title": "Column: ammonium",
    "content": "ammonium characteristics PRIDE:0000764 water Ammonium concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "ammonium PRIDE:0000764 PRIDE"
  },
  {
    "title": "Column: dissolved inorganic nitrogen",
    "content": "dissolved inorganic nitrogen characteristics PRIDE:0000784 water Dissolved inorganic nitrogen concentration (MIXS:0000698).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved inorganic nitrogen PRIDE:0000784 PRIDE"
  },
  {
    "title": "Column: total inorganic nitrogen",
    "content": "total inorganic nitrogen characteristics PRIDE:0000828 water total inorganic nitrogen concentration (MIXS:0000745).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total inorganic nitrogen PRIDE:0000828 PRIDE"
  },
  {
    "title": "Column: total dissolved nitrogen",
    "content": "total dissolved nitrogen characteristics PRIDE:0000822 water total dissolved nitrogen concentration (MIXS:0000744).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total dissolved nitrogen PRIDE:0000822 PRIDE"
  },
  {
    "title": "Column: dissolved inorganic phosphorus",
    "content": "dissolved inorganic phosphorus characteristics PRIDE:0000785 water Dissolved inorganic phosphorus concentration (MIXS:0000106).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved inorganic phosphorus PRIDE:0000785 PRIDE"
  },
  {
    "title": "Column: total nitrogen concentration",
    "content": "total nitrogen concentration characteristics PRIDE:0000824 water total nitrogen concentration (MIXS:0000102).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total nitrogen concentration PRIDE:0000824 PRIDE"
  },
  {
    "title": "Column: total phosphorus",
    "content": "total phosphorus characteristics PRIDE:0000826 water total phosphorus concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total phosphorus PRIDE:0000826 PRIDE"
  },
  {
    "title": "Column: soluble reactive phosphorus",
    "content": "soluble reactive phosphorus characteristics PRIDE:0000816 water soluble reactive phosphorus concentration (MIXS:0000738).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "soluble reactive phosphorus PRIDE:0000816 PRIDE"
  },
  {
    "title": "Column: silicate",
    "content": "silicate characteristics PRIDE:0000812 water ssilicate concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "silicate PRIDE:0000812 PRIDE"
  },
  {
    "title": "Column: alkalinity method",
    "content": "alkalinity method characteristics PRIDE:0000761 water Method used for alkalinity measurement (MIXS:0000298).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "alkalinity method PRIDE:0000761 PRIDE"
  },
  {
    "title": "Column: calcium",
    "content": "calcium characteristics PRIDE:0000772 water Calcium concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "calcium PRIDE:0000772 PRIDE"
  },
  {
    "title": "Column: magnesium",
    "content": "magnesium characteristics PRIDE:0000793 water Magnesium concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "magnesium PRIDE:0000793 PRIDE"
  },
  {
    "title": "Column: potassium",
    "content": "potassium characteristics PRIDE:0000808 water Potassium concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "potassium PRIDE:0000808 PRIDE"
  },
  {
    "title": "Column: sodium",
    "content": "sodium characteristics PRIDE:0000815 water Sodium concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sodium PRIDE:0000815 PRIDE"
  },
  {
    "title": "Column: chloride",
    "content": "chloride characteristics PRIDE:0000774 water Sodium concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "chloride PRIDE:0000774 PRIDE"
  },
  {
    "title": "Column: sulfate",
    "content": "sulfate characteristics PRIDE:0000817 water Sulfate concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sulfate PRIDE:0000817 PRIDE"
  },
  {
    "title": "Column: sulfide",
    "content": "sulfide characteristics PRIDE:0000818 water Sulfide concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "sulfide PRIDE:0000818 PRIDE"
  },
  {
    "title": "Column: bromide",
    "content": "bromide characteristics PRIDE:0000771 water Bromide concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "bromide PRIDE:0000771 PRIDE"
  },
  {
    "title": "Column: atmospheric data",
    "content": "atmospheric data characteristics PRIDE:0000765 water Measurement of atmospheric data; can include multiple data (MIXS:0001097).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "atmospheric data PRIDE:0000765 PRIDE"
  },
  {
    "title": "Column: dissolved organic carbon",
    "content": "dissolved organic carbon characteristics PRIDE:0000786 water Dissolved organic carbon concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved organic carbon PRIDE:0000786 PRIDE"
  },
  {
    "title": "Column: dissolved inorganic carbon",
    "content": "dissolved inorganic carbon characteristics PRIDE:0000781 water Dissolved inorganic carbon concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved inorganic carbon PRIDE:0000781 PRIDE"
  },
  {
    "title": "Column: dissolved carbon dioxide",
    "content": "dissolved carbon dioxide characteristics PRIDE:0000779 water Dissolved carbon dioxide concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved carbon dioxide PRIDE:0000779 PRIDE"
  },
  {
    "title": "Column: dissolved hydrogen",
    "content": "dissolved hydrogen characteristics PRIDE:0000780 water Dissolved hydrogen concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved hydrogen PRIDE:0000780 PRIDE"
  },
  {
    "title": "Column: dissolved organic nitrogen",
    "content": "dissolved organic nitrogen characteristics PRIDE:0000787 water Dissolved organic nitrogen concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "dissolved organic nitrogen PRIDE:0000787 PRIDE"
  },
  {
    "title": "Column: organic carbon",
    "content": "organic carbon characteristics PRIDE:0000799 water Organic carbon concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "organic carbon PRIDE:0000799 PRIDE"
  },
  {
    "title": "Column: particulate organic carbon",
    "content": "particulate organic carbon characteristics PRIDE:0000801 water Particulate organic carbon concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "particulate organic carbon PRIDE:0000801 PRIDE"
  },
  {
    "title": "Column: particulate organic nitrogen",
    "content": "particulate organic nitrogen characteristics PRIDE:0000802 water Particulate organic nitrogen concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "particulate organic nitrogen PRIDE:0000802 PRIDE"
  },
  {
    "title": "Column: total particulate carbon",
    "content": "total particulate carbon characteristics PRIDE:0000825 water Total particulate carbon content.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "total particulate carbon PRIDE:0000825 PRIDE"
  },
  {
    "title": "Column: carbon nitrogen ratio",
    "content": "carbon nitrogen ratio characteristics PRIDE:0000773 water Carbon to nitrogen concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "carbon nitrogen ratio PRIDE:0000773 PRIDE"
  },
  {
    "title": "Column: suspended particulate matter",
    "content": "suspended particulate matter characteristics PRIDE:0000819 water Suspended particulate matter concentration.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "suspended particulate matter PRIDE:0000819 PRIDE"
  },
  {
    "title": "Column: n-alkanes",
    "content": "n-alkanes characteristics MIXS:0000503 water Concentration or composition of n-alkanes present in the sample. n-Alkanes are straight-chain saturated hydrocarbons that can be used as indicators of organic matter sources and environmental conditions.",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "n-alkanes MIXS:0000503 MIXS"
  },
  {
    "title": "Column: primary production",
    "content": "primary production characteristics PRIDE:0000810 water Primary production measurement",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "primary production PRIDE:0000810 PRIDE"
  },
  {
    "title": "Column: bacterial production",
    "content": "bacterial production comment PRIDE:0000767 water bacterial production measurement (MIXS:0000683)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "bacterial production PRIDE:0000767 PRIDE"
  },
  {
    "title": "Column: bacterial respiration",
    "content": "bacterial respiration characteristics PRIDE:0000768 water bacterial respiration measurement (MIXS:0000684)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "bacterial respiration PRIDE:0000768 PRIDE"
  },
  {
    "title": "Column: bacterial carbon production",
    "content": "bacterial carbon production characteristics PRIDE:0000766 water bacterial carbon production measurement (MIXS:0000173)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "bacterial carbon production PRIDE:0000766 PRIDE"
  },
  {
    "title": "Column: aminopeptidase activity",
    "content": "aminopeptidase activity characteristics PRIDE:0000763 water Aminopeptidase activity measurement (MIXS:0000172)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "aminopeptidase activity PRIDE:0000763 PRIDE"
  },
  {
    "title": "Column: glucosidase activity",
    "content": "glucosidase activity characteristics PRIDE:0000791 water glucosidase activity measurement (MIXS:0000137)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "glucosidase activity PRIDE:0000791 PRIDE"
  },
  {
    "title": "Column: phaeopigments",
    "content": "phaeopigments characteristics PRIDE:0000804 water phaeopigments concentration (MIXS:0000180)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "phaeopigments PRIDE:0000804 PRIDE"
  },
  {
    "title": "Column: biomass",
    "content": "biomass characteristics PRIDE:0000769 water Total cell count of any organism (MIXS:0000174)",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "biomass PRIDE:0000769 PRIDE"
  },
  {
    "title": "Column: alkyl diethers",
    "content": "alkyl diethers characteristics PRIDE:0000762 water Alkyl diethers concentration (MIXS:0000490).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "alkyl diethers PRIDE:0000762 PRIDE"
  },
  {
    "title": "Column: diether lipids",
    "content": "diether lipids characteristics PRIDE:0000778 water Diether lipids concentration (MIXS:0000178).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "diether lipids PRIDE:0000778 PRIDE"
  },
  {
    "title": "Column: bishomohopanol",
    "content": "bishomohopanol characteristics PRIDE:0000770 water Bishomohopanol concentration (MIXS:0000175).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "bishomohopanol PRIDE:0000770 PRIDE"
  },
  {
    "title": "Column: phospholipid fatty acid",
    "content": "phospholipid fatty acid characteristics PRIDE:0000806 water Phospholipid fatty acid concentration (MIXS:0000181).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "phospholipid fatty acid PRIDE:0000806 PRIDE"
  },
  {
    "title": "Column: petroleum hydrocarbon",
    "content": "petroleum hydrocarbon characteristics PRIDE:0000803 water Petroleum hydrocarbon concentration (MIXS:0000516).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "petroleum hydrocarbon PRIDE:0000803 PRIDE"
  },
  {
    "title": "Column: size-fraction lower threshold",
    "content": "size-fraction lower threshold comment PRIDE:0000813 water mesh/pore size used to pre-filter/pre-sort the sample (MIXS:0000735).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "size-fraction lower threshold PRIDE:0000813 PRIDE"
  },
  {
    "title": "Column: size-fraction upper threshold",
    "content": "size-fraction upper threshold comment PRIDE:0000814 water Mesh or pore size of the device used to retain the sample (MIXS:0000736).",
    "url": "./sdrf-terms.html",
    "section": "SDRF Terms Reference",
    "keywords": "size-fraction upper threshold PRIDE:0000814 PRIDE"
  }
];
