// Auto-generated search index - do not edit
const SEARCH_INDEX = [
  {
    "title": "Sample and Data Relationship Format for Proteomics (SDRF-Proteomics)",
    "content": "// suppress inspection \"GrazieInspection\" for whole file\nSample and Data Relationship Format for Proteomics (SDRF-Proteomics)\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n// Links to the other documents of this specification (see ).\n// The PDF links to the published PDFs; the web and GitHub versions link to the pages.\n\nifndef::backend-pdf[]\n\n//GitHub specific settings\n\nStatus of this document\n\nThis document is a PSI Recommendation. It specifies the Sample and Data Relationship Format for Proteomics (SDRF-Proteomics), a standard for sample metadata annotations in public repositories. Distribution is unlimited.\n\n[cols=\"1,3\"]\n\n Document type | PSI Recommendation\n Status | Final\n Version | v{spec-version}\n\n Date | {revdate}\n\n Working groups | PSI Mass Spectrometry and Proteomics Informatics Working Groups\n Replaces | SDRF-Proteomics v1.0.0 (PSI Recommendation, final, 24 May 2023)\n Comments | GitHub issues of the SDRF-Proteomics repository\n\nAbstract\n\nThe Human Proteome Organisation (HUPO) Proteomics Standards Initiative (PSI) defines community standards for data representation in proteomics to facilitate data comparison, exchange, and verification. This document presents a specification for the Sample and Data Relationship Format (SDRF-Proteomics).\n\nFurther detailed information, including any updates to this document, implementations, and examples is available at SDRF GitHub Repository. The official PSI web page for the document is: HUPO-PSI SDRF.\n\nMotivation\n\nPublic proteomics data is valuable, but sample metadata is often missing or stored inconsistently across repositories (e.g., CPTAC uses Excel files, ProteomicsDB captures minimal properties) . This heterogeneity prevents reproducibility and cross-dataset integration.\n\nSDRF-Proteomics addresses this by providing a standard tab-delimited format to capture (Figure 1):\n\n- Sample metadata and characteristics\n- Data file acquisition parameters\n- Sample-to-fil",
    "url": "./specification.html",
    "section": "Core Specification",
    "keywords": "technology type expected organism list cleavage agent enrichment process disease file uri ecotype/cultivar PATO:0000461 ... biosample accession number MONDO biological replicate characteristics synthetic peptide CL cell line collision energy sdrf validation hash PRIDE:0000590 MS:1002481 fraction identifier UBERON strain or breed tissue HANCESTRO NCIT instrument depletion faims compensation voltage BTO metabolite assignment file PATO PRIDE:0000630 organism developmental stage strain/breed PRIDE:0000450 DOID organism part sdrf template PRIDE:0000629 sdrf annotation tool PRIDE:0000834 associated data file individual modification parameters age source name acquisition method assay name PRIDE:0000627 disease staging comment label technical replicate PRIDE:0000650 data file PRIDE:0000839 sample PRIDE:0000447 tissue supergroup associated file uri cell type cultured cell sample type MS2 analyzer type ms2 mass analyzer file your EFO pooled sample MS:1000484 MS:1000422 PRIDE:0000659 sdrf version MS:1003221 factor value MS:1001251 sampling site PRIDE:0000832 sex MS:1000206 proteomics data acquisition method MS cleavage agent details ols_cache PRIDE:0000840 CLO exclamation mhc typing"
  },
  {
    "title": "Sample and Data Relationship Format for Proteomics (SDRF-Proteomics)",
    "content": "// suppress inspection \"GrazieInspection\" for whole file\nSample and Data Relationship Format for Proteomics (SDRF-Proteomics)\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n// Links to the other documents of this specification (see ).\n// The PDF links to the published PDFs; the web and GitHub versions link to the pages.\n\nifndef::backend-pdf[]\n\n//GitHub specific settings\n\nStatus of this document\n\nThis document is a PSI Recommendation. It specifies the Sample and Data Relationship Format for Proteomics (SDRF-Proteomics), a standard for sample metadata annotations in public repositories. Distribution is unlimited.\n\n[cols=\"1,3\"]\n\n Document type | PSI Recommendation\n Status | Final\n Version | v{spec-version}\n\n Date | {revdate}\n\n Working groups | PSI Mass Spectrometry and Proteomics Informatics Working Groups\n Replaces | SDRF-Proteomics v1.0.0 (PSI Recommendation, final, 24 May 2023)\n Comments | GitHub issues of the SDRF-Proteomics repository\n\nAbstract\n\nThe Human Proteome Organisation (HUPO) Proteomics Standards Initiative (PSI) defines community standards for data representation in proteomics to facilitate data comparison, exchange, and verification. This document presents a specification for the Sample and Data Relationship Format (SDRF-Proteomics).\n\nFurther detailed information, including any updates to this document, implementations, and examples is available at SDRF GitHub Repository. The official PSI web page for the document is: HUPO-PSI SDRF.\n\nMotivation\n\nPublic proteomics data is valuable, but sample metadata is often missing or stored inconsistently across repositories (e.g., CPTAC uses Excel files, ProteomicsDB captures minimal properties) . This heterogeneity prevents reproducibility and cross-dataset integration.\n\nSDRF-Proteomics addresses this by providing a standard tab-delimited format to capture (Figure 1):\n\n- Sample metadata and characteristics\n- Data file acquisition parameters\n- Sample-to-fil",
    "url": "./specification.html#sample-and-data-relationship-format-for-proteomics-sdrf-proteomics",
    "section": "Core Specification",
    "keywords": "technology type expected organism list cleavage agent enrichment process disease file uri ecotype/cultivar PATO:0000461 ... biosample accession number MONDO biological replicate synthetic peptide CL cell line collision energy sdrf validation hash PRIDE:0000590 MS:1002481 fraction identifier UBERON strain or breed tissue HANCESTRO NCIT instrument depletion faims compensation voltage BTO metabolite assignment file PATO PRIDE:0000630 organism developmental stage strain/breed PRIDE:0000450 DOID organism part sdrf template PRIDE:0000629 sdrf annotation tool PRIDE:0000834 associated data file individual modification parameters age source name acquisition method assay name PRIDE:0000627 disease staging comment label technical replicate PRIDE:0000650 data file PRIDE:0000839 PRIDE:0000447 tissue supergroup associated file uri cell type cultured cell sample type MS2 analyzer type ms2 mass analyzer EFO pooled sample MS:1000484 MS:1000422 PRIDE:0000659 sdrf version MS:1003221 factor value MS:1001251 sampling site PRIDE:0000832 sex MS:1000206 proteomics data acquisition method MS cleavage agent details PRIDE:0000840 CLO mhc typing"
  },
  {
    "title": "SDRF Templates Guide",
    "content": "SDRF Templates Guide\n\nifndef::backend-pdf[]\n\nA comprehensive guide for template selection, combination rules, key column guidance, format conventions, and YAML schema definitions. It complements the per-template YAML definitions and auto-generated documentation.\n\n Source of truth: The YAML file for each template (in the sdrf-templates repository) is the authoritative definition of its columns, validators, and metadata. To add, remove, or modify a column, edit the corresponding YAML file. All other documentation \u2014 including this guide \u2014 is derived from or supplements those YAMLs.\n\n YAML templates do not define every possible column. Templates define the most common columns with their validators and requirement levels. Additional terms listed in the SDRF Terms Reference (TERMS.tsv, e.g., characteristics[xenograft], characteristics[mass]) can be added to any SDRF file without needing a corresponding YAML definition. The YAML templates capture what is most frequently needed; TERMS.tsv is an informative registry of recognised column names and ontology mappings, not a normative document.\n\nTemplate files location: sdrf-templates/\n\n[NOTE]\n====\nThis is supplementary document S1 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nTemplate Architecture\n\nLayers\n\nTemplates are organized in a hierarchy with two internal construction layers (base, sample-metadata) and three user-facing layers (technology, sample, experiment):\n\nbase                         Infrastructure (identifiers, data files, versioning)     [internal]\n  sample-metadata            Shared sample biology (organism, tissue, disease)        [internal]\n    technology templates     MS or affinity proteomics columns                        [layer: technology]\n    organism templates       Species-specific metadata (human, vertebrates, etc.)     [layer: sample]\n    clinic",
    "url": "./templates.html",
    "section": "Templates Guide",
    "keywords": "lot number pooling of DNA extracts processed data file enrichment process alkalinity contaminant database host last meal cross-linker host occupation bacterial production spiked compound PATO:0000461 filter size biosample accession number biological replicate tumor stage last follow up MIXS:0000264 dukes stage MS:1001304 cell line MIXS:0000652 MIXS:0000205 MIXS:0000336 sdrf validation hash history of previous land use phaeopigments targeted technique MIXS:0000339 MIXS:0000423 strain or breed water current mitotic rate MIXS:0000329 nitrogen MIXS:0000327 MIXS:0000698 crosslinker to protein ratio total dissolved nickel concentration NCIT instrument precursor mass tolerance mock community composition MIXS:0000328 metabolite assignment file carrier channel biopsy site MIXS:0000639 PATO turbidity photon flux MIXS:0000706 mass scan polarity bacterial respiration mhc typing method bromide light intensity crosslink distance environmental sample type ms1 scan range MIXS:0000684 MIXS:0000316 MIXS:0000436 facs sorting mode exclusive sample matrix total organic carbon chlorophyll microfluidics chip type organic matter facs nozzle size MIXS:0000425 disease staging metabolite assignment file md5 aluminum saturation method filter type dissociation method dissolved inorganic nitrogen label MIXS:0000896 MIXS:0000180 data file total organic carbon method lcm microscope model PRIDE:0000447 sample collection time soluble reactive phosphorus tissue supergroup dissolved inorganic carbon link to additional analysis MIXS:0000433 MIXS:0000337 soil local classification method mean annual precipitation PMID:98765432 MS:1000598 MIXS:0000508 PMID:12345678 pooled sample dissolved carbon dioxide sample storage temperature sodium MIXS:0000343 MS:1000008 pre-existing condition bacterial carbon production phospholipid fatty acid pH method MIXS:0000320 biomass carrier gas PRIDE:0000894 of MIXS:0000106 sampling site chloride soil type prefix__suffix excluding medical history performed accession elevation height quantification unit MIXS:0000141 ms max rt processed data file md5 host body-mass index oxygenation status of sample host pulse perturbation MIXS:0000111 MIXS:0000738 dissolved inorganic phosphorus table medication organic carbon MIXS:0000502 storage conditions soil horizon clinical history miscellaneous parameter MIXS:0000719 body MIXS:0000331 MIXS:0000428 expected organism list MIXS:0000191 history of agrochemical additions atmospheric data cleavage agent total dissolved cobalt concentration disease ms max charge mean annual temperature MIXS:0000753 ms2 resolution ... compound mean seasonal precipitation ms2 min mz crop rotation prefilter type top-down approach MS:1003246 sample storage location body_mass collision energy MIXS:0000317 dissolved oxygen sampling time dissolved organic nitrogen downward PAR ms3 min mz particulate organic nitrogen tissue oven program sulfate sample preparation batch XLMOD:02000 weight biorepository total particulate carbon current vegetation method MIXS:0000334 MS:1003353 glucosidase activity faims compensation voltage MS:1000133 MIXS:0000330 quenching reagent collection date salinity total phosphorus host sex passage number host body site MIXS:0000162 XLMOD:02001 developmental stage MIXS:0000530 metabolite_profiling platform MIXS:0000704 cell identifier whitespace sdrf template sdrf annotation tool gastrointestinal tract disorder dose tumor grading Disease chemical cross-linking coupled with ms sample volume or weight for DNA extraction MIXS:0000323 positive MIXS:0000185 sample storage duration MIXS:0001080 MIXS:0000897 history of tillage MIXS:0000110 extraction solvent modification parameters nitrite MIXS:0000255 MIXS:0000319 age MIXS:0000010 source name MIXS:0000314 MIXS:0000333 nitrate MIXS:0000750 chromatography type assay name ihmc medication code GO MIXS:0001107 temperature total dissolved nitrogen altitude link climate information PRIDE:0000650 sdrf ... slope aspect mhc protein complex MIXS:0000725 MIXS:0000093 extreme unusual properties of heavy metals dissolved hydrogen ann arbor stage host genotype magnesium MIXS:0000888 CHEBI cell type MIXS:0000179 MIXS:0001298 derivatization organic nitrogen ms2 mass analyzer other bishomohopanol calcium MS:1003354 aminopeptidase activity factor value microbiome source MS:1001251 tissue section MIXS:0000177 MIXS:0000137 depth of_columns_no_duplicate prefix MS:1001309 MIXS:0000429 cell diameter fluorescence MS cleavage agent details dilution nanopots chip version material type MIXS:0000182 host height MIXS:0000322 histologic subtype cell cycle phase mhc typing MIXS:0000178 technology type MIXS:0000318 MIXS:0001106 forward scatter MIXS:0000263 MIXS:0000745 total depth of water volume plate dissolved organic carbon MONDO total dissolved manganese concentration weiss grade MIXS:0000280 synthetic peptide treatment response side scatter ethnicity sulfide sieving soil texture XLMOD:02010 ion source growth condition tumor mass MS:1001306 MIXS:0000741 fraction identifier mobile phase a CHMO:0001025 crosslink enrichment method not MIXS:0000861 mean seasonal temperature antibody enrichment MIXS:0000103 metastasis site clinical data ms min im XLMOD:02126 organism count CHMO:0002302 water body type host disease status total dissolved copper concentration normalization method pressure culture medium total dissolved cadmium concentration lc batch MIXS:0000321 current land use analyte class ms min mz local environmental context DIA method petroleum hydrocarbon PRIDE:0000630 CHMO:0001024 MIXS:0000755 MIXS:0000498 conductivity MIXS:0000872 MIXS:0000135 MIXS:0000421 PRIDE:0000450 ms3 scan range geographic location antibiotic treatment crosslinking reaction time ph flow rate gleason score individual MS:1001917 project name mobile phase b MIXS:0000634 elution conditions gc column immunopeptidome enrichment method MIXS:0000874 MIXS:0000204 MIXS:0001081 host age MIXS:0000181 cell viability history of flooding size-fraction lower threshold alkalinity method MIXS:0000754 ms max im MIXS:0000340 MIXS:0000274 observed host symbionts MIXS:0000895 MIXS:0000435 soil water content method extraction method cellosaurus name total nitrogen content method host family relationship raw data file md5 MIXS:0001086 MS:1003351 MIXS:0000140 soil type method MIXS:0000869 MIXS:0000172 history of fire link classification information MIXS:0000312 UO MS:1000044 primary production acquisition date scan window upper limit sampling depth zone MIXS:0000116 PRIDE:0000659 sdrf version ms2 max mz MIXS:0000747 MIXS:0000018 MIXS:0000703 host diet phenotype host organism total dissolved zinc concentration cells per well MIXS:0000884 tissue mass ms min rt with dia method liver disorder MIXS:0000533 number of MS1 spectra mock community MIXS:0000516 mean friction velocity redox potential ammonium sample collection method crosslinker concentration MIXS:0000174 host body product fragment mass tolerance MIXS:0000430 sample name org broad-scale environmental context microbial biomass chemical administration crosslinking temperature sample storage UO:0000189 treatment status current vegetation scan window lower limit MIXS:0000490 ms max mz MIXS:0000752 MIXS:0000113 density MIXS:0000324 loc MIXS:0000325 MIXS:0000427 CL reduction reagent history of previous land use method MIXS:0000515 MIXS:0000119 tidal stage particulate organic carbon tot total dissolved iron concentration MIXS:0000175 soil texture method fractionation method survival time suspended particulate matter name MIXS:0000183 MIXS:0000870 ms min charge MIXS:0000310 soil taxonomic local classification MIXS:0000811 UO:0000010 potassium smoking status ms1 resolution metagenome accession PRIDE:0000893 depletion chromatography duration cell line authentication history of extreme event microbial biomass method precursor mass range size-fraction upper threshold section exposure duration MIXS:0000117 MIXS:0000735 tumor size panel name MIXS:0000607 cellosaurus accession organism MIXS:0000412 pos cardinality HP organism part MIXS:0000424 PRIDE:0000629 biomass estimation MIXS:0000031 MIXS:0001097 alkylation reagent gradient ancestry category profile position host phenotype acquisition method water content total nitrogen content PRIDE:0000627 XLMOD:00004 alkyl diethers comment enrichment marker slope gradient genotype drainage classification horizon method technical replicate soil taxonomic of FAO classification ms3 max mz xenograft single cell isolation protocol internal standard MIXS:0000744 MIXS:0000905 MIXS:0000173 MIXS:0000426 spatial coordinates MIXS:0000751 MIXS:0000136 MIXS:0000683 menopausal status host body temperature GO:0042611 MIXS:0000736 sample type total inorganic nitrogen MIXS:0000504 separation method MS:1000422 ms2 scan range MIXS:0000176 treatment total nitrogen concentration diether lipids MIXS:0000544 derivatization agent protein separation method MIXS:0000014 MIXS:0000365 reference channel chromatography column host total mass extreme unusual properties of heavy metals method MS:1003352 subject last MIXS:0000102 MIXS:0000298 carbon nitrogen ratio silicate number of MS2 spectra sex special diet body mass index genetic modification MIXS:0000434 aluminum saturation MIXS:0000335 host contamination proteomics data acquisition method mean peak friction velocity isolation window width host subject id MIXS:0000505 environmental medium MIXS:0000282 MIXS:0000338 MIXS:0000650 phosphate MIXS:0000184 MIXS:0000867 MIXS:0000315 n-alkanes MIXS:0000092"
  },
  {
    "title": "SDRF Templates Guide",
    "content": "SDRF Templates Guide\n\nifndef::backend-pdf[]\n\nA comprehensive guide for template selection, combination rules, key column guidance, format conventions, and YAML schema definitions. It complements the per-template YAML definitions and auto-generated documentation.\n\n Source of truth: The YAML file for each template (in the sdrf-templates repository) is the authoritative definition of its columns, validators, and metadata. To add, remove, or modify a column, edit the corresponding YAML file. All other documentation \u2014 including this guide \u2014 is derived from or supplements those YAMLs.\n\n YAML templates do not define every possible column. Templates define the most common columns with their validators and requirement levels. Additional terms listed in the SDRF Terms Reference (TERMS.tsv, e.g., characteristics[xenograft], characteristics[mass]) can be added to any SDRF file without needing a corresponding YAML definition. The YAML templates capture what is most frequently needed; TERMS.tsv is an informative registry of recognised column names and ontology mappings, not a normative document.\n\nTemplate files location: sdrf-templates/\n\n[NOTE]\n====\nThis is supplementary document S1 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nTemplate Architecture\n\nLayers\n\nTemplates are organized in a hierarchy with two internal construction layers (base, sample-metadata) and three user-facing layers (technology, sample, experiment):\n\nbase                         Infrastructure (identifiers, data files, versioning)     [internal]\n  sample-metadata            Shared sample biology (organism, tissue, disease)        [internal]\n    technology templates     MS or affinity proteomics columns                        [layer: technology]\n    organism templates       Species-specific metadata (human, vertebrates, etc.)     [layer: sample]\n    clinic",
    "url": "./templates.html#sdrf-templates-guide",
    "section": "Templates Guide",
    "keywords": "lot number pooling of DNA extracts processed data file enrichment process alkalinity contaminant database host last meal cross-linker host occupation bacterial production spiked compound PATO:0000461 filter size biosample accession number biological replicate tumor stage last follow up MIXS:0000264 dukes stage MS:1001304 cell line MIXS:0000652 MIXS:0000205 MIXS:0000336 sdrf validation hash history of previous land use phaeopigments targeted technique MIXS:0000339 MIXS:0000423 strain or breed water current mitotic rate MIXS:0000329 nitrogen MIXS:0000327 MIXS:0000698 crosslinker to protein ratio total dissolved nickel concentration NCIT instrument precursor mass tolerance mock community composition MIXS:0000328 metabolite assignment file carrier channel biopsy site MIXS:0000639 PATO turbidity photon flux MIXS:0000706 mass scan polarity bacterial respiration mhc typing method bromide light intensity crosslink distance environmental sample type ms1 scan range MIXS:0000684 MIXS:0000316 MIXS:0000436 facs sorting mode sample matrix total organic carbon chlorophyll microfluidics chip type organic matter facs nozzle size MIXS:0000425 disease staging metabolite assignment file md5 aluminum saturation method filter type dissociation method dissolved inorganic nitrogen label MIXS:0000896 MIXS:0000180 data file total organic carbon method lcm microscope model PRIDE:0000447 sample collection time soluble reactive phosphorus tissue supergroup dissolved inorganic carbon link to additional analysis MIXS:0000433 MIXS:0000337 soil local classification method mean annual precipitation PMID:98765432 MS:1000598 MIXS:0000508 PMID:12345678 pooled sample dissolved carbon dioxide sample storage temperature sodium MIXS:0000343 MS:1000008 pre-existing condition bacterial carbon production phospholipid fatty acid pH method MIXS:0000320 biomass carrier gas PRIDE:0000894 MIXS:0000106 sampling site chloride soil type medical history performed elevation height quantification unit MIXS:0000141 ms max rt processed data file md5 host body-mass index oxygenation status of sample host pulse perturbation MIXS:0000111 MIXS:0000738 dissolved inorganic phosphorus organic carbon MIXS:0000502 storage conditions soil horizon clinical history miscellaneous parameter MIXS:0000719 MIXS:0000331 MIXS:0000428 expected organism list MIXS:0000191 history of agrochemical additions atmospheric data cleavage agent total dissolved cobalt concentration disease ms max charge mean annual temperature MIXS:0000753 ms2 resolution ... compound mean seasonal precipitation ms2 min mz crop rotation prefilter type top-down approach MS:1003246 sample storage location collision energy MIXS:0000317 dissolved oxygen sampling time dissolved organic nitrogen downward PAR ms3 min mz particulate organic nitrogen tissue oven program sulfate sample preparation batch XLMOD:02000 weight biorepository total particulate carbon current vegetation method MIXS:0000334 MS:1003353 glucosidase activity faims compensation voltage MS:1000133 MIXS:0000330 quenching reagent collection date salinity total phosphorus host sex passage number host body site MIXS:0000162 XLMOD:02001 developmental stage MIXS:0000530 platform MIXS:0000704 cell identifier sdrf template sdrf annotation tool gastrointestinal tract disorder dose tumor grading Disease chemical cross-linking coupled with ms sample volume or weight for DNA extraction MIXS:0000323 MIXS:0000185 sample storage duration MIXS:0001080 MIXS:0000897 history of tillage MIXS:0000110 extraction solvent modification parameters nitrite MIXS:0000255 MIXS:0000319 age MIXS:0000010 source name MIXS:0000314 MIXS:0000333 nitrate MIXS:0000750 chromatography type assay name ihmc medication code GO MIXS:0001107 temperature total dissolved nitrogen altitude link climate information PRIDE:0000650 sdrf ... slope aspect mhc protein complex MIXS:0000725 MIXS:0000093 extreme unusual properties of heavy metals dissolved hydrogen ann arbor stage host genotype magnesium MIXS:0000888 CHEBI cell type MIXS:0000179 MIXS:0001298 derivatization organic nitrogen ms2 mass analyzer bishomohopanol calcium MS:1003354 aminopeptidase activity factor value microbiome source MS:1001251 tissue section MIXS:0000177 MIXS:0000137 depth MS:1001309 MIXS:0000429 cell diameter fluorescence MS cleavage agent details dilution nanopots chip version material type MIXS:0000182 host height MIXS:0000322 histologic subtype cell cycle phase mhc typing MIXS:0000178 technology type MIXS:0000318 MIXS:0001106 forward scatter MIXS:0000263 MIXS:0000745 total depth of water volume plate dissolved organic carbon MONDO total dissolved manganese concentration weiss grade MIXS:0000280 synthetic peptide treatment response side scatter ethnicity sulfide sieving soil texture XLMOD:02010 ion source growth condition tumor mass MS:1001306 MIXS:0000741 fraction identifier mobile phase a CHMO:0001025 crosslink enrichment method MIXS:0000861 mean seasonal temperature antibody enrichment MIXS:0000103 metastasis site clinical data ms min im XLMOD:02126 organism count CHMO:0002302 water body type host disease status total dissolved copper concentration normalization method pressure culture medium total dissolved cadmium concentration lc batch MIXS:0000321 current land use analyte class ms min mz local environmental context DIA method petroleum hydrocarbon PRIDE:0000630 CHMO:0001024 MIXS:0000755 MIXS:0000498 conductivity MIXS:0000872 MIXS:0000135 MIXS:0000421 PRIDE:0000450 ms3 scan range geographic location antibiotic treatment crosslinking reaction time ph flow rate gleason score individual MS:1001917 project name mobile phase b MIXS:0000634 elution conditions gc column immunopeptidome enrichment method MIXS:0000874 MIXS:0000204 MIXS:0001081 host age MIXS:0000181 cell viability history of flooding size-fraction lower threshold alkalinity method MIXS:0000754 ms max im MIXS:0000340 MIXS:0000274 observed host symbionts MIXS:0000895 MIXS:0000435 soil water content method extraction method cellosaurus name total nitrogen content method host family relationship raw data file md5 MIXS:0001086 MS:1003351 MIXS:0000140 soil type method MIXS:0000869 MIXS:0000172 history of fire link classification information MIXS:0000312 UO MS:1000044 primary production acquisition date scan window upper limit sampling depth zone MIXS:0000116 PRIDE:0000659 sdrf version ms2 max mz MIXS:0000747 MIXS:0000018 MIXS:0000703 host diet phenotype host organism total dissolved zinc concentration cells per well MIXS:0000884 tissue mass ms min rt dia method liver disorder MIXS:0000533 number of MS1 spectra mock community MIXS:0000516 mean friction velocity redox potential ammonium sample collection method crosslinker concentration MIXS:0000174 host body product fragment mass tolerance MIXS:0000430 sample name broad-scale environmental context microbial biomass chemical administration crosslinking temperature sample storage UO:0000189 treatment status current vegetation scan window lower limit MIXS:0000490 ms max mz MIXS:0000752 MIXS:0000113 density MIXS:0000324 MIXS:0000325 MIXS:0000427 CL reduction reagent history of previous land use method MIXS:0000515 MIXS:0000119 tidal stage particulate organic carbon total dissolved iron concentration MIXS:0000175 soil texture method fractionation method survival time suspended particulate matter MIXS:0000183 MIXS:0000870 ms min charge MIXS:0000310 soil taxonomic local classification MIXS:0000811 UO:0000010 potassium smoking status ms1 resolution metagenome accession PRIDE:0000893 depletion chromatography duration cell line authentication history of extreme event microbial biomass method precursor mass range size-fraction upper threshold exposure duration MIXS:0000117 MIXS:0000735 tumor size panel name MIXS:0000607 cellosaurus accession organism MIXS:0000412 HP organism part MIXS:0000424 PRIDE:0000629 biomass estimation MIXS:0000031 MIXS:0001097 alkylation reagent gradient ancestry category profile position host phenotype acquisition method water content total nitrogen content PRIDE:0000627 XLMOD:00004 alkyl diethers comment enrichment marker slope gradient genotype drainage classification horizon method technical replicate soil taxonomic of FAO classification ms3 max mz xenograft single cell isolation protocol internal standard MIXS:0000744 MIXS:0000905 MIXS:0000173 MIXS:0000426 spatial coordinates MIXS:0000751 MIXS:0000136 MIXS:0000683 menopausal status host body temperature GO:0042611 MIXS:0000736 sample type total inorganic nitrogen MIXS:0000504 separation method MS:1000422 ms2 scan range MIXS:0000176 treatment total nitrogen concentration diether lipids MIXS:0000544 derivatization agent protein separation method MIXS:0000014 MIXS:0000365 reference channel chromatography column host total mass extreme unusual properties of heavy metals method MS:1003352 MIXS:0000102 MIXS:0000298 carbon nitrogen ratio silicate number of MS2 spectra sex special diet body mass index genetic modification MIXS:0000434 aluminum saturation MIXS:0000335 host contamination proteomics data acquisition method mean peak friction velocity isolation window width host subject id MIXS:0000505 environmental medium MIXS:0000282 MIXS:0000338 MIXS:0000650 phosphate MIXS:0000184 MIXS:0000867 MIXS:0000315 n-alkanes MIXS:0000092"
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
    "keywords": "age NCIT EFO:0000651 treatment source name depletion enrichment process disease factor value phenotype UBERON:0001969 MONDO:0004989 BTO CL:0000235 genotype CL:0000084 label sampling site EFO:0009090 PATO:0000461 spiked compound compound MONDO xenograft UBERON:0002107 PATO EFO:0004340 synthetic peptide sex UBERON:0000955 CL mass EFO:0007725 organism body mass index developmental stage cell line DOID organism part material type PATO:0000047 tissue supergroup PRIDE:0000837 sampling time cell type CL:0000236 dose UBERON:0000948 CLO CL:0000815 CL:0000057 UBERON CL:0000624 individual EFO tissue exclamation CL:0000066 smoking status"
  },
  {
    "title": "Sample Metadata Guidelines",
    "content": "Sample Metadata Guidelines\n\nifndef::backend-pdf[]\n\n[NOTE]\n====\nThis is supplementary document S2 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nIntroduction\n\nThis document provides guidelines for annotating general sample metadata in SDRF-Proteomics format. These guidelines apply to samples from any organism (human, animal, plant, microorganism).\n\nFor human-specific metadata (disease staging, comorbidities, treatment history), see Human Template.\n\nVersion 2.0.0\n\nColumns Beyond the YAML Templates\n\nThe YAML templates define the most common columns with validators and requirement levels. However, not every recognised SDRF column needs a YAML definition. The file TERMS.tsv (SDRF Terms Reference) is an informative registry of column names, ontology mappings, and allowed values; it is not one of the normative documents of the specification. Submitters may add any term listed in TERMS.tsv (e.g., characteristics[xenograft], characteristics[mass]) to their SDRF file even if no YAML template includes it, following the rules in Extending Templates of the specification. Such columns are not subject to template-level validation.\n\nBest Practices\n\n1. Write ontology values as the ontology labels them (see ); reserved words are always lowercase.\n2. Use ontology terms mapped to MONDO (diseases), CL/BTO/CLO (cell types), UBERON (anatomy), PATO (phenotypes).\n3. Be consistent with format across all samples in a dataset.\n4. Document unknowns using not available (unknown) or not applicable (not relevant) - never leave cells empty.\n5. Validate before submission using sdrf-pipelines to check ontology mappings.\n\nGeneral Formatting Conventions\n\nCapitalization Rules\n\nThe specification sets the rule (Format rules): cell values are compared case-insensitively, reserved words are written in lowercase, and ontology labels are written as the on",
    "url": "./sample-guidelines.html#sample-metadata-guidelines",
    "section": "Sample Metadata Guidelines",
    "keywords": "age NCIT EFO:0000651 treatment source name depletion enrichment process disease factor value phenotype UBERON:0001969 MONDO:0004989 BTO CL:0000235 genotype CL:0000084 label sampling site EFO:0009090 PATO:0000461 spiked compound compound MONDO xenograft UBERON:0002107 PATO EFO:0004340 synthetic peptide sex UBERON:0000955 CL mass EFO:0007725 organism body mass index developmental stage cell line DOID organism part material type PATO:0000047 tissue supergroup PRIDE:0000837 sampling time cell type CL:0000236 dose UBERON:0000948 CLO CL:0000815 CL:0000057 UBERON CL:0000624 individual EFO tissue CL:0000066 smoking status"
  },
  {
    "title": "Data Analysis Metadata Guidelines",
    "content": "Data Analysis Metadata Guidelines\n\nifndef::backend-pdf[]\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n//GitHub specific settings\n\n[NOTE]\n====\nThis is supplementary document S3 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nStatus of this Guideline\n\nThis document provides information about the data analysis metadata guidelines for SDRF-Proteomics. These guidelines extend the core SDRF-Proteomics specification to capture computational analysis parameters that are essential for reproducibility and re-analysis of proteomics datasets.\n\nScope: Bottom-up LC-MS proteomics experiments without labeling\n\nAbstract\n\nThe Data Analysis Metadata Guidelines define standardized parameters to capture computational analysis settings in SDRF-Proteomics files. These guidelines address the critical need for reproducible data analysis by providing machine-readable descriptions of key analysis parameters, enabling transparent re-processing and validation of proteomics results.\n\nMotivation\n\nThe Reproducibility Challenge\n\nDifferently parametrized data analysis and usage of different software tools and algorithms often lead to substantially different results, creating significant challenges for the reproducibility of proteomics research findings.\n\nObjectives\n\nThese guidelines tackle these challenges by:\n\n- Standardizing Parameter Documentation: Adding a set of generalized parameters to the SDRF file format to facilitate reproducing data analysis results\n- Enabling Cross-Platform Analysis: Providing standardized parameter descriptions that can be interpreted across different analysis pipelines\n- Supporting Workflow Standardization: Contributing to the standardization of data analysis workflows and their settings\n\nDevelopment Context\n\nThe collection and definition of these parame",
    "url": "./data-analysis.html",
    "section": "Data Analysis Metadata Guidelines",
    "keywords": "fdr num transformation of quantitative values parameter name maximum peptide length comment run statistical tests quantification method forward ions peptide precursor protein inference method summarization to peptides method isotope error range minimum number of peptides per protein MS error fdr on protein level method for correction of multiple testing summarization to proteins method match_between maximum precursor charge fdr on peptide level run match between runs minimum precursor charge fdr on psm level num peptide hits add decoys allowed miscleavages reverse ions maximum allowed modifications minimum peptide length exclamation normalization method threshold for statistical test fdr de novo"
  },
  {
    "title": "Data Analysis Metadata Guidelines",
    "content": "Data Analysis Metadata Guidelines\n\nifndef::backend-pdf[]\n\n//only works on some backends, not HTML\n\n//use style like Section 1 when referencing within the document.\n\n//GitHub specific settings\n\n[NOTE]\n====\nThis is supplementary document S3 to the SDRF-Proteomics specification. It is informative: it explains and illustrates the specification and adds no requirements. Where it differs from the specification, the specification prevails.\n====\n\nStatus of this Guideline\n\nThis document provides information about the data analysis metadata guidelines for SDRF-Proteomics. These guidelines extend the core SDRF-Proteomics specification to capture computational analysis parameters that are essential for reproducibility and re-analysis of proteomics datasets.\n\nScope: Bottom-up LC-MS proteomics experiments without labeling\n\nAbstract\n\nThe Data Analysis Metadata Guidelines define standardized parameters to capture computational analysis settings in SDRF-Proteomics files. These guidelines address the critical need for reproducible data analysis by providing machine-readable descriptions of key analysis parameters, enabling transparent re-processing and validation of proteomics results.\n\nMotivation\n\nThe Reproducibility Challenge\n\nDifferently parametrized data analysis and usage of different software tools and algorithms often lead to substantially different results, creating significant challenges for the reproducibility of proteomics research findings.\n\nObjectives\n\nThese guidelines tackle these challenges by:\n\n- Standardizing Parameter Documentation: Adding a set of generalized parameters to the SDRF file format to facilitate reproducing data analysis results\n- Enabling Cross-Platform Analysis: Providing standardized parameter descriptions that can be interpreted across different analysis pipelines\n- Supporting Workflow Standardization: Contributing to the standardization of data analysis workflows and their settings\n\nDevelopment Context\n\nThe collection and definition of these parame",
    "url": "./data-analysis.html#data-analysis-metadata-guidelines",
    "section": "Data Analysis Metadata Guidelines",
    "keywords": "transformation of quantitative values parameter name maximum peptide length comment run statistical tests quantification method forward ions protein inference method summarization to peptides method isotope error range minimum number of peptides per protein MS fdr on protein level method for correction of multiple testing summarization to proteins method maximum precursor charge fdr on peptide level run match between runs minimum precursor charge fdr on psm level num peptide hits add decoys allowed miscleavages reverse ions maximum allowed modifications minimum peptide length normalization method threshold for statistical test fdr"
  },
  {
    "title": "Affinity Proteomics Template",
    "content": "SDRF template for affinity-based proteomics experiments (Olink, SomaScan, NULISA). This is the base template for all affinity proteomics experiments. The affinity-proteomics template is one of three usable-alone technology templates. It\ncovers antibody-based (Olink PEA, NULISA) and aptamer-based (SomaScan) proteomics platforms.\n\nUse this template directly for affinity experiments and combine with an organism template.\n\nKey differences from ms-proteomics:\n- No sample preparation chemistry columns (no digestion, reduction, alkylation).\n- `characteristics[sample type]` is required to distinguish study samples from controls and\n  reference materials used for assay calibration/quality control (e.g. study sample,\n  negative control, positive control, calibrator, plate control, quality control sample).\n- `comment[platform]` identifies the specific instrument/platform.\n- `comment[panel name]` is RECOMMENDED, but it MUST be provided when `comment[platform]`\n  refers to a platform family with multiple panels/menus and the panel/menu cannot be\n  uniquely inferred (e.g., `Olink Target 96`, `SomaScan Assay v5.0`).\n- `comment[quantification unit]`: NPX for Olink, RFU for SomaScan, NPQ for NULISA.\n- `characteristics[sample matrix]`: The biological fluid analyzed (serum, plasma, CSF, etc.).\n- `comment[dilution]`: Recommended; record the sample dilution (bin) each measurement comes from, especially for SomaScan.\n- `comment[lot number]`: Optional reagent lot for traceability.\n- `comment[normalization method]`: Recommended; how data was normalized (plate control, bridge, ANML, etc.), with the version where applicable.\n\nMutually exclusive with ms-proteomics and ms-metabolomics.\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organ",
    "url": "./templates/affinity-proteomics.html",
    "section": "Technology Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] comment[platform] source name assay name comment[sdrf validation hash] comment[lot number] r e v l characteristics[synthetic peptide] i   comment[quantification unit] comment[data file] characteristics[material type] characteristics[sample type] comment[sdrf template] c proteomics technology n y characteristics[spiked compound] t s d f characteristics[biosample accession number] p z m characteristics[sample matrix] h characteristics[cell type] characteristics[pooled sample] comment[panel name] characteristics[organism part] g characteristics[treatment] a characteristics[organism] characteristics[enrichment process] k characteristics[disease] comment[normalization method] comment[sdrf version] comment[sdrf annotation tool] q x characteristics[biological replicate] b affinity u comment[plate] comment[instrument] o characteristics[tissue mass] comment[dilution] characteristics[tissue supergroup]"
  },
  {
    "title": "Base Template",
    "content": "Base SDRF template with infrastructure columns (identifiers, data files, versioning) inherited by all proteomics templates. This is a construction artifact and cannot be used directly. The base template provides the foundational columns inherited by every SDRF file.\nIt is never used directly \u2014 all other templates inherit from it through sample-metadata.\n\nKey conventions:\n- `source name` must be unique per biological sample across the entire SDRF file.\n- `assay name` must be unique per data acquisition run.\n- `comment[data file]` must exactly match the filename deposited in the data repository.\n- `comment[technical replicate]` starts at 1 for each biological sample.\n- `comment[sdrf template]` records which templates were combined, using format\n  `NT=template_name;VV=vX.Y.Z` or `template_name vX.Y.Z`.\n\nValidation rules enforced at this level:\n- No trailing whitespace in any cell.\n- No empty cells allowed.\n- The combination of source name + assay name must be unique (no duplicate rows).\n- Column order must follow the template definition order.\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking",
    "url": "./templates/base.html",
    "section": "Internal Template",
    "keywords": "technology type comment[technical replicate] source name assay name comment[sdrf validation hash] r e v i   comment[data file] characteristics[sample type] comment[sdrf template] c base n y t s d f p m h g a comment[sdrf version] comment[sdrf annotation tool] u l o"
  },
  {
    "title": "Cell Lines Template",
    "content": "SDRF template for cell line samples with Cellosaurus-based annotation. Cell lines can originate from any organism - combine with appropriate organism template (human for HeLa, vertebrates for NIH 3T3, invertebrates for Sf9). The cell-lines template provides standardized annotation for cultured cell lines using\nCellosaurus as the primary reference database.\n\nRequired combination: technology template + organism template (based on cell line origin).\nExample: HeLa study = cell-lines + human + ms-proteomics. The same sample-layer\ncombination can also be paired with ms-metabolomics when the experiment is metabolomics.\n\nKey guidance:\n- `characteristics[cellosaurus accession]`: Required. Look up accessions at\n  https://www.cellosaurus.org/. Format: CVCL_XXXX (e.g., CVCL_0030 for HeLa).\n- `characteristics[cell line]`: Required. Use standard cell line names from CLO/BTO/EFO.\n- `characteristics[disease]`: Required. The disease of the donor tissue from which the\n  cell line was originally derived. Use `normal` for non-disease-derived cell lines.\n- `characteristics[tissue supergroup]`: Optional broader anatomical bucket inherited from\n  `sample-metadata` for higher-level grouping of tissue of origin, for example `heart`,\n  `liver`, `brain`, or `gastrointestinal tract`.\n- `characteristics[sampling site]`: Preserve the original Cellosaurus source term, local\n  provenance, or finer tissue-of-origin context. It can be equal to\n  `characteristics[organism part]` when no better distinction exists.\n- `characteristics[passage number]`: Recommended. Document passage for reproducibility.\n  Passage drift can significantly affect proteomics results.\n- `characteristics[culture medium]`: Recommended. Use NCIT terms (DMEM, RPMI 1640).\n- `characteristics[cell line authentication]`: Optional but encouraged. STR profiling\n  is the gold standard for human cell lines.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate ",
    "url": "./templates/cell-lines.html",
    "section": "Experiment Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] I characteristics[cell line authentication] source name F assay name comment[sdrf validation hash] characteristics[developmental stage] r e v characteristics[ancestry category] characteristics[synthetic peptide] i   comment[data file] characteristics[material type] O characteristics[sample type] comment[sdrf template] c C experiment n y characteristics[sample storage temperature] characteristics[spiked compound] characteristics[passage number] t s d f characteristics[biosample accession number] p m h characteristics[cell type] characteristics[pooled sample] B g characteristics[organism part] lines characteristics[treatment] a cell characteristics[organism] characteristics[enrichment process] characteristics[cellosaurus accession] k characteristics[disease] characteristics[cellosaurus name] comment[sdrf version] comment[sdrf annotation tool] characteristics[sampling site] T characteristics[biological replicate] b characteristics[biorepository] characteristics[culture medium] N characteristics[cell line] u L l o characteristics[tissue mass] E characteristics[tissue supergroup]"
  },
  {
    "title": "Clinical Metadata Template",
    "content": "SDRF template for clinical study samples with treatment, demographics, and lifestyle metadata. Applicable to any organism. Combine with organism template (human, vertebrates) and technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The clinical-metadata template captures treatment, demographics, and lifestyle data for\ninterventional and observational studies. It extends sample-metadata and is also the parent\nof oncology-metadata.\n\nKey guidance:\n- For drug studies, use `characteristics[compound]` + `characteristics[dose]` +\n  `characteristics[exposure duration]` together for detailed pharmacological annotation.\n- `characteristics[treatment]`: Broader treatment description. Use `untreated` for controls.\n- `characteristics[treatment status]`: When the sample was collected relative to treatment\n  (pre-treatment, on treatment, post-treatment, treatment naive).\n- `characteristics[treatment response]`: Clinical response assessment (complete response,\n  partial response, progressive disease, stable disease).\n- `characteristics[sampling time]`: Time of collection with unit (0 hour, 24 hour,\n  7 day). Critical for time-course and pharmacokinetic studies.\n- `characteristics[tissue supergroup]`: Optional broader anatomical bucket inherited from\n  `sample-metadata` for values such as `heart`, `liver`, `brain`, or a broader system like\n  `gastrointestinal tract`.\n- `characteristics[sampling site]`: Local anatomical context or provenance relative to the\n  normalized `characteristics[organism part]` (tumor, normal tissue adjacent to tumor,\n  heart left ventricle). Important for matched tissue designs.\n- `characteristics[genotype]`: Known genetic variants (BRCA1 mutation carrier, wild type).\n- `characteristics[phenotype]`: Observable characteristics (drug resistant, HER2-positive).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=",
    "url": "./templates/clinical-metadata.html",
    "section": "Sample Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] characteristics[exposure duration] source name assay name comment[sdrf validation hash] characteristics[treatment response] r e v characteristics[synthetic peptide] i   comment[data file] characteristics[material type] characteristics[sample type] comment[sdrf template] c characteristics[treatment status] n characteristics[genetic modification] y clinical characteristics[spiked compound] t s d characteristics[weight] characteristics[biosample accession number] p f metadata m h characteristics[phenotype] characteristics[cell type] characteristics[pooled sample] characteristics[height] g characteristics[organism part] characteristics[smoking status] characteristics[menopausal status] sample characteristics[treatment] a characteristics[organism] characteristics[enrichment process] characteristics[body mass index] k characteristics[disease] characteristics[genotype] characteristics[pre-existing condition] w comment[sdrf version] comment[sdrf annotation tool] characteristics[dose] characteristics[sampling site] - x characteristics[biological replicate] b u characteristics[compound] l o characteristics[tissue mass] characteristics[tissue supergroup]"
  },
  {
    "title": "Crosslinking Template",
    "content": "SDRF template for crosslinking mass spectrometry (XL-MS) experiments. Extends ms-proteomics with crosslinking-specific columns for data analysis. The crosslinking template adds XL-MS-specific columns for structural proteomics studies.\nCross-linker identity is required and enrichment is recommended for proper data interpretation.\n\nKey guidance:\n- `comment[cross-linker]`: Required. Use structured format with ontology accession:\n  `NT=DSS;AC=XLMOD:02001` for simple notation, or extended format with cleavability,\n  target residues, and mass: `NT=DSSO;AC=XLMOD:02126;CL=yes;TA=K,S,T,Y,nterm;MH=54.01;ML=85.98`.\n- `characteristics[enrichment process]`: Recommended. Should be `enrichment of cross-linked peptides`.\n- `comment[dissociation method]`: Required (overridden from ms-proteomics recommended).\n  Dissociation method critically affects cleavable linker stub ion generation.\n  Common: HCD, CID, ETD, EThcD, stepped HCD.\n- `comment[collision energy]`: Recommended. Stepped collision energies are common for\n  cleavable linkers (e.g., `25 NCE;27 NCE;30 NCE`).\n- `characteristics[crosslink distance]`: Maximum Calpha-Calpha distance constraint in\n  Angstroms (30 \u00c5 for DSS/BS3, 26.4 \u00c5 for DSSO, 11.4 \u00c5 for EDC zero-length).\n- `comment[crosslinker to protein ratio]`: Molar ratio (50:1, 100:1).\n\nCommon cross-linkers: DSS (XLMOD:02001), BS3 (XLMOD:02000), DSSO (XLMOD:02126, cleavable),\nEDC (XLMOD:02010, zero-length).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the samp",
    "url": "./templates/crosslinking.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] U comment[crosslink enrichment method] 4 comment[quenching reagent] crosslinking characteristics[material type] 6 comment[elution conditions] y comment[ms max charge] t comment[label] z D h characteristics[cell type] characteristics[pooled sample] comment[ms min rt] S comment[ms3 max mz] characteristics[organism] comment[dissociation method] characteristics[disease] : comment[number of MS1 spectra] w comment[sdrf annotation tool] - comment[fractionation method] characteristics[biological replicate] comment[ms3 min mz] u comment[ms min mz] I comment[instrument] comment[fragment mass tolerance] comment[cross-linker] r 1 v   comment[proteomics data acquisition method] comment[sdrf template] comment[chemical cross-linking coupled with ms] C experiment characteristics[spiked compound] comment[ms min charge] s p 5 comment[modification parameters] comment[ms2 max mz] characteristics[organism part] g a comment[acquisition date] M k 2 comment[fraction identifier] P comment[ms3 scan range] l comment[crosslinker to protein ratio] characteristics[depletion] comment[technical replicate] comment[ms2 scan range] source name assay name R comment[crosslinker concentration] comment[lc batch] characteristics[synthetic peptide] comment[data file] O characteristics[crosslink distance] comment[collision energy] 0 d characteristics[biosample accession number] m comment[cleavage agent details] characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[sdrf version] characteristics[crosslinking temperature] q b o characteristics[tissue mass] comment[ms max rt] characteristics[tissue supergroup] comment[ms2 min mz] comment[sdrf validation hash] comment[reduction reagent] 9 characteristics[crosslinking reaction time] e i characteristics[sample type] c comment[ms max im] n comment[sample preparation batch] f 8 comment[alkylation reagent] comment[chromatography duration] comment[ms min im] 3 comment[number of MS2 spectra] x 7 X L comment[precursor mass tolerance] E"
  },
  {
    "title": "Dia Acquisition Template",
    "content": "SDRF template for Data-independent acquisition (DIA) experiments. Extends ms-proteomics with DIA-specific columns. The dia-acquisition template restricts the acquisition method to DIA (or a DIA\ndescendant under PRIDE:0000659) and adds DIA-specific window parameters.\n\nKey guidance:\n- `comment[proteomics data acquisition method]`: Must be DIA or a DIA\n  descendant of PRIDE:0000659. Recommended form:\n  `NT=Data-independent acquisition;AC=PRIDE:0000450`. Plain free-text\n  `Data-independent acquisition` is also allowed. Specific DIA variants\n  (e.g. diaPASEF, SWATH MS) are recorded in this same column as DIA\n  descendants, e.g. `NT=diaPASEF;AC=PRIDE:0000650`.\n- `comment[scan window lower limit]` / `comment[scan window upper limit]`: The overall\n  m/z range of the DIA method (e.g., 400-1200 for a typical SWATH experiment).\n- `comment[isolation window width]`: Width of individual isolation windows in m/z.\n  Common values: 25 (wide SWATH), 8 (narrow windows), 4 (high-resolution DIA).\n\nThis template inherits all ms-proteomics columns (instrument, label, cleavage agent, etc.).\nThe ms-proteomics range columns (ms min/max mz, rt, im) are also relevant for DIA methods.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled sample",
    "url": "./templates/dia-acquisition.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] U 4 characteristics[material type] 6 comment[elution conditions] y comment[ms max charge] t comment[label] z acquisition D h characteristics[cell type] characteristics[pooled sample] comment[ms min rt] S comment[ms3 max mz] characteristics[organism] comment[dissociation method] characteristics[disease] : comment[number of MS1 spectra] w comment[sdrf annotation tool] comment[fractionation method] characteristics[biological replicate] comment[ms3 min mz] u comment[ms min mz] I comment[instrument] comment[fragment mass tolerance] r dia 1 v   comment[proteomics data acquisition method] comment[sdrf template] experiment characteristics[spiked compound] comment[ms min charge] s p 5 comment[modification parameters] comment[ms2 max mz] characteristics[organism part] g a comment[acquisition date] M 2 k comment[fraction identifier] P comment[ms3 scan range] l characteristics[depletion] comment[technical replicate] comment[ms2 scan range] source name assay name R comment[lc batch] characteristics[synthetic peptide] comment[data file] O comment[collision energy] 0 d characteristics[biosample accession number] m comment[cleavage agent details] characteristics[treatment] comment[scan window upper limit] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[scan window lower limit] comment[sdrf version] q b o characteristics[tissue mass] comment[ms max rt] characteristics[tissue supergroup] comment[ms2 min mz] comment[isolation window width] comment[sdrf validation hash] comment[reduction reagent] 9 e i characteristics[sample type] c comment[ms max im] n comment[sample preparation batch] f 8 comment[alkylation reagent] comment[chromatography duration] comment[ms min im] 3 comment[number of MS2 spectra] x comment[precursor mass tolerance] E"
  },
  {
    "title": "Gc Ms Metabolomics Template",
    "content": "SDRF template for GC-MS-based metabolomics experiments. Extends ms-metabolomics with derivatization and GC-specific columns. The gc-ms-metabolomics template constrains technology type to GC-MS-based metabolomics and\nadds derivatization and GC-specific columns (derivatization, GC column, carrier gas, oven\nprogram). It also tightens comment[ion source] to GC-typical sources (EI, CI).\n\nPolar metabolite analyses on GC-MS routinely require derivatization (e.g. methoximation\nfollowed by silylation with MSTFA), so comment[derivatization] is required. Use `none` to\nexplicitly indicate that no derivatization was performed (rare for polar metabolites,\nacceptable for volatiles).\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) and optionally\nwith clinical-metadata or oncology-metadata for clinical studies.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Whether the sample is a pooled sample combining material from multiple biological sources. Use 'not pooled' for individual sam",
    "url": "./templates/gc-ms-metabolomics.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] comment[carrier gas] metabolomics comment[metabolite assignment file md5] characteristics[material type] characteristics[analyte class] y t z h characteristics[cell type] characteristics[pooled sample] S comment[ion source] characteristics[organism] characteristics[disease] : comment[metabolite assignment file] comment[derivatization agent] w comment[sdrf annotation tool] characteristics[biological replicate] comment[acquisition method] u comment[ms min mz] comment[extraction solvent] comment[instrument] comment[fragment mass tolerance] r 1 v   comment[sdrf template] experiment characteristics[spiked compound] s p comment[derivatization] 5 characteristics[sample matrix] g characteristics[organism part] a comment[acquisition date] M 2 k l comment[scan polarity] comment[technical replicate] comment[ms2 scan range] source name gc assay name comment[raw data file md5] comment[lc batch] characteristics[synthetic peptide] comment[data file] comment[collision energy] 0 comment[processed data file md5] d characteristics[biosample accession number] m characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[sdrf version] q comment[gc column] b o characteristics[tissue mass] comment[internal standard] characteristics[tissue supergroup] comment[processed data file] comment[sdrf validation hash] e i ms characteristics[sample type] c comment[extraction method] n comment[sample preparation batch] f 8 x comment[precursor mass tolerance] comment[oven program]"
  },
  {
    "title": "Human Template",
    "content": "Human SDRF template with human-specific sample metadata fields. Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The human template adds demographic and individual-level tracking columns for Homo sapiens\nsamples. It overrides `characteristics[disease]` to required and adds age, sex, ancestry,\nand individual identifiers.\n\nKey guidance:\n- `characteristics[age]`: Strict format with Y>M>W>D order. Examples: `45Y`, `6M`,\n  `30Y6M`, `40Y-50Y`. Use `anonymized` when age is protected, `pooled` for pooled samples.\n- `characteristics[sex]`: Required. Values: `male`, `female`, `intersex`.\n- `characteristics[individual]`: Recommended for longitudinal, matched (tumor/normal), or\n  multi-sample designs. Use consistent identifiers across all samples from the same donor.\n- `characteristics[ancestry category]`: HANCESTRO terms (European, African, East Asian,\n  Hispanic or Latin American, etc.). Recommended for population studies.\n- `characteristics[developmental stage]`: EFO terms (adult, fetal stage, etc.).\n\nAdd clinical-metadata for treatment studies, oncology-metadata for cancer studies,\ncell-lines for cultured human cell lines.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for po",
    "url": "./templates/human.html",
    "section": "Sample Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] source name F assay name comment[sdrf validation hash] characteristics[developmental stage] r R characteristics[individual] e human v characteristics[ancestry category] characteristics[synthetic peptide] i   comment[data file] characteristics[material type] O characteristics[sample type] comment[sdrf template] c characteristics[age] C n y characteristics[spiked compound] t s d f characteristics[biosample accession number] p m h characteristics[cell type] characteristics[pooled sample] H g characteristics[organism part] S A sample characteristics[treatment] a characteristics[organism] characteristics[enrichment process] k characteristics[disease] comment[sdrf version] comment[sdrf annotation tool] x T characteristics[biological replicate] b u N characteristics[sex] l o characteristics[tissue mass] E characteristics[tissue supergroup]"
  },
  {
    "title": "Human Gut Template",
    "content": "SDRF template for human gut metaproteomics. Extends metaproteomics with host-associated columns aligned with the GSC MIxS human-gut extension (0016004). Combine with ms-proteomics for MS acquisition columns.\n The human-gut template adds host-associated metadata fields from the MIxS\nhuman-gut extension. These columns describe the host organism, its health\nstatus, diet, and other clinical context relevant to gut microbiome studies.\n\nPRIDE ontology terms (PRIDE:0000674 children) include MIxS cross-references.\n\nUsage: human-gut + ms-proteomics\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environmental material from which the sample was obtained (ENVO term). Corresponds to MIxS env_medium (MIXS:0000014). characteristics[project name] Name of the project within which the sequencing was organized (MIXS:0000092). characteristics[geographic location] Geographic location where sample was collected (GAZ term or coordinates). Corresponds to MIxS geo_loc_name (MIXS:0000010). characteristics[collection date] Date when sample was collected (ISO 8601) characteristics[sample collection method] Method used to collect the environmental sample characteristics[depth] Depth at which sample was collected. Corresponds to MIxS depth (MIXS:0000018). characteristics[altitude] Altitude or elevation of sampling site. Corresponds to MIxS elevation (MIXS:0000093). characteristics[temperature] Temperature at sampling location. Corresponds to MIxS temperature (MIXS:00",
    "url": "./templates/human-gut.html",
    "section": "Sample Template",
    "keywords": "technology type characteristics[environmental medium] gut characteristics[host family relationship] 4 human characteristics[host height] 6 characteristics[host last meal] y characteristics[host body site] characteristics[biomass estimation] t characteristics[project name] D h S characteristics[sample name] characteristics[microbiome source] : characteristics[liver disorder] w comment[sdrf annotation tool] - characteristics[ethnicity] characteristics[observed host symbionts] u N characteristics[perturbation] I characteristics[ihmc medication code] r characteristics[mock community] 1 v comment[metagenome accession]   characteristics[medical history performed] characteristics[antibiotic treatment] comment[sdrf template] characteristics[chemical administration] s _ p 5 comment[oxygenation status of sample] g a characteristics[altitude] M 2 characteristics[host contamination] k characteristics[host occupation] characteristics[mock community composition] characteristics[host body-mass index] characteristics[broad-scale environmental context] P l comment[sample storage location] comment[sample storage duration] comment[technical replicate] characteristics[special diet] source name characteristics[host body temperature] assay name R comment[data file] 0 characteristics[host age] d characteristics[temperature] m comment[organism count] comment[sample volume or weight for DNA extraction] comment[miscellaneous parameter] sample A characteristics[host organism] characteristics[host diet] comment[sdrf version] characteristics[sample collection method] characteristics[host total mass] b characteristics[host phenotype] characteristics[local environmental context] o characteristics[host genotype] comment[sdrf validation hash] characteristics[geographic location] 9 characteristics[host subject id] comment[expected organism list] characteristics[depth] e j characteristics[gastrointestinal tract disorder] i comment[sample storage temperature] characteristics[sample type] c characteristics[host pulse] n characteristics[ph] characteristics[host body product] f 8 3 characteristics[host disease status] x E characteristics[sample storage] 7 characteristics[collection date] X characteristics[host sex] comment[contaminant database]"
  },
  {
    "title": "Immunopeptidomics Template",
    "content": "SDRF template for immunopeptidomics experiments (MHC-bound peptide identification). Works with any organism - combine with appropriate sample template (human for HLA typing, vertebrates for H-2/MHC typing in mouse, etc.). The immunopeptidomics template captures MHC-bound peptidome analysis metadata for\nimmunology, vaccine design, and neoantigen discovery studies.\n\nKey guidance:\n- `characteristics[mhc protein complex]`: Required. Specify the MHC class targeted\n  (class I, class II, non-classical, mutant). Determines the expected peptide length\n  distribution (class I: 8-12aa, class II: 12-25aa).\n- `characteristics[mhc typing]`: Use IPD-IMGT/HLA notation for human (HLA-A*02:01),\n  H-2 notation for mouse (H-2Kb, H-2Db). Supports 2-4 field resolution and multi-allele\n  semicolon-separated format (HLA-A*02:01;HLA-B*07:02;HLA-C*07:02).\n- `characteristics[mhc typing method]`: How alleles were determined (NGS-based typing,\n  sequence-based typing, predicted from RNA-seq, inferred from mass spectrometry,\n  inbred strain known genotype).\n- `characteristics[antibody enrichment]`: The antibody clone used for immunoprecipitation.\n  Common clones: W6/32 (pan-class I), BB7.2 (HLA-A*02), Tu39 (pan-class II).\n- `characteristics[immunopeptidome enrichment method]`: The IP method used (immunoaffinity\n  purification, mild acid elution, detergent lysis).\n\nCombine with human template for HLA typing or vertebrates for mouse H-2 typing.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level buck",
    "url": "./templates/immunopeptidomics.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] U 4 immunopeptidomics characteristics[material type] 6 comment[elution conditions] y comment[ms max charge] t comment[label] z D h characteristics[cell type] characteristics[pooled sample] comment[ms min rt] S comment[ms3 max mz] characteristics[organism] comment[dissociation method] characteristics[disease] : comment[number of MS1 spectra] comment[sdrf annotation tool] comment[fractionation method] characteristics[biological replicate] comment[ms3 min mz] u N comment[ms min mz] I comment[instrument] comment[fragment mass tolerance] characteristics[mhc protein complex] r 1 v   comment[proteomics data acquisition method] comment[sdrf template] C experiment characteristics[spiked compound] comment[ms min charge] s p 5 comment[modification parameters] comment[ms2 max mz] g characteristics[organism part] a comment[acquisition date] M k 2 comment[fraction identifier] P comment[ms3 scan range] l characteristics[depletion] comment[technical replicate] comment[ms2 scan range] characteristics[antibody enrichment] source name assay name R comment[lc batch] characteristics[synthetic peptide] comment[data file] O comment[collision energy] 0 d characteristics[biosample accession number] m comment[cleavage agent details] characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[sdrf version] q b o characteristics[mhc typing] characteristics[tissue mass] comment[ms max rt] characteristics[tissue supergroup] T comment[ms2 min mz] comment[sdrf validation hash] comment[reduction reagent] 9 e i characteristics[immunopeptidome enrichment method] characteristics[sample type] c comment[ms max im] n comment[sample preparation batch] f 8 comment[alkylation reagent] comment[chromatography duration] comment[ms min im] G 3 comment[number of MS2 spectra] characteristics[mhc typing method] x 7 comment[precursor mass tolerance] E"
  },
  {
    "title": "Invertebrates Template",
    "content": "SDRF template for invertebrate samples (Drosophila, C. elegans, insects, etc.). Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The invertebrates template covers Drosophila, C. elegans, insects, and other arthropods.\n\nKey guidance:\n- `characteristics[strain or breed]`: Required. Use standard strain names\n  (Oregon-R, w1118, Canton-S for Drosophila; N2, Bristol for C. elegans).\n- `characteristics[developmental stage]`: Required. Use organism-specific ontologies:\n  FBdv for Drosophila, WBls for C. elegans, or general EFO/UBERON terms.\n- `characteristics[genotype]`: Optional. Use standard genetic notation\n  (wild type, daf-2(e1370), w[*]; P{GAL4}).\n- `characteristics[disease]`: Required.\n\nMutually exclusive with human, vertebrates, and plants.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Whether the sample is a pooled sample combining material from multiple biological sources. Use 'not pooled' for individual samples, 'pooled' when sources are ",
    "url": "./templates/invertebrates.html",
    "section": "Sample Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] U source name F assay name comment[sdrf validation hash] characteristics[developmental stage] r R e v characteristics[synthetic peptide] i   comment[data file] characteristics[material type] O characteristics[sample type] comment[sdrf template] c n y characteristics[spiked compound] t s d f characteristics[biosample accession number] p invertebrates m h characteristics[cell type] characteristics[pooled sample] B g characteristics[organism part] sample characteristics[treatment] a characteristics[organism] characteristics[enrichment process] k characteristics[disease] characteristics[genotype] comment[sdrf version] comment[sdrf annotation tool] characteristics[strain or breed] characteristics[biological replicate] b u N l o characteristics[tissue mass] E characteristics[tissue supergroup]"
  },
  {
    "title": "Lc Ms Metabolomics Template",
    "content": "SDRF template for LC-MS-based metabolomics experiments. Extends ms-metabolomics with chromatography-specific columns. The lc-ms-metabolomics template constrains technology type to LC-MS-based metabolomics and\nadds chromatography columns (chromatography type, column, mobile phases, gradient, flow rate).\n\nPolarity-switching annotation rule (also documented on the parent ms-metabolomics):\n- When a sample is acquired in both positive and negative ion modes producing TWO distinct\n  raw files, use TWO ROWS per source name \u2014 one row per (source name x scan polarity), each\n  with its own comment[data file]. Do NOT use comment[scan polarity] = polarity switching\n  in this case.\n- Reserve the value `polarity switching` for true in-method polarity switching that produces\n  a single combined raw file.\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) and optionally\nwith clinical-metadata or oncology-metadata for clinical studies.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Wh",
    "url": "./templates/lc-ms-metabolomics.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] metabolomics comment[chromatography column] comment[metabolite assignment file md5] characteristics[material type] characteristics[analyte class] y t z h characteristics[cell type] characteristics[pooled sample] H S comment[ion source] characteristics[organism] characteristics[disease] : comment[metabolite assignment file] w comment[sdrf annotation tool] comment[flow rate] characteristics[biological replicate] comment[acquisition method] u comment[ms min mz] comment[extraction solvent] comment[instrument] comment[fragment mass tolerance] r 1 v   comment[sdrf template] C experiment characteristics[spiked compound] s p 5 characteristics[sample matrix] g characteristics[organism part] comment[chromatography type] a comment[acquisition date] lc M 2 k l comment[scan polarity] comment[technical replicate] comment[ms2 scan range] source name assay name comment[raw data file md5] comment[lc batch] characteristics[synthetic peptide] comment[data file] O comment[collision energy] 0 comment[processed data file md5] d characteristics[biosample accession number] m characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[sdrf version] q b o characteristics[tissue mass] comment[internal standard] characteristics[tissue supergroup] comment[processed data file] comment[sdrf validation hash] e comment[mobile phase a] i ms characteristics[sample type] c comment[extraction method] n comment[sample preparation batch] f 8 3 x comment[mobile phase b] comment[gradient] comment[precursor mass tolerance]"
  },
  {
    "title": "Metaproteomics Template",
    "content": "Base SDRF template for metaproteomics experiments (microbial community proteomics). Extends base directly and defines MIxS-aligned sample metadata. When combined with ms-proteomics, sample-metadata columns (organism, disease, cell type) are excluded. Use a child template (human-gut, soil, water) for environment-specific fields.\n The metaproteomics template is aligned with the Genomics Standards Consortium (GSC)\nMIxS standard for environmental and host-associated sample metadata.\n\nTemplate hierarchy:\n  metaproteomics (this template) - shared environmental context\n    human-gut  - human gut microbiome (MIxS human-gut extension)\n    soil       - soil metaproteomics (MIxS soil extension)\n    water      - aquatic metaproteomics (MIxS water extension)\n\nUsage: combine a child template with ms-proteomics, e.g.:\n  human-gut + ms-proteomics\n  soil + ms-proteomics\n\nKey columns:\n- `characteristics[geographic location]`: Recommended. GAZ term or coordinates.\n- `characteristics[collection date]`: ISO 8601 date of sample collection.\n- `characteristics[environmental medium]`: ENVO term for the environmental material.\n- `comment[metagenome accession]`: Link to matched metagenome dataset.\n\nPRIDE ontology terms include MIxS cross-references in their definitions\n(e.g., MIXS:0001107). Column names use spaces (SDRF convention) rather than\nunderscores (MIxS convention).\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environmental material from which the sample",
    "url": "./templates/metaproteomics.html",
    "section": "Sample Template",
    "keywords": "technology type comment[technical replicate] I source name assay name comment[sdrf validation hash] characteristics[environmental medium] r characteristics[geographic location] 9 characteristics[mock community] comment[expected organism list] characteristics[depth] 1 e 4 j v comment[metagenome accession] i   comment[data file] characteristics[sample type] comment[sdrf template] c n y 0 characteristics[ph] characteristics[biomass estimation] characteristics[project name] t d characteristics[temperature] s p f m h 8 metaproteomics S g sample a characteristics[sample name] characteristics[altitude] 3 M characteristics[microbiome source] characteristics[host contamination] k 2 : characteristics[mock community composition] characteristics[broad-scale environmental context] comment[sdrf version] comment[sdrf annotation tool] x - characteristics[sample collection method] characteristics[sample storage] 7 characteristics[collection date] b X u characteristics[local environmental context] l o comment[contaminant database]"
  },
  {
    "title": "Ms Metabolomics Template",
    "content": "Base SDRF template for mass spectrometry-based metabolomics. This is the parent template for LC-MS and GC-MS metabolomics experiments. The ms-metabolomics template is a usable-alone technology template for mass-spectrometry-based\nmetabolomics. It is the third sibling technology under sample-metadata, alongside ms-proteomics\nand affinity-proteomics, and is mutually exclusive with both. It serves as the parent for the\ntechnique-specific templates lc-ms-metabolomics and gc-ms-metabolomics.\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) to add\nspecies-specific columns. Add clinical-metadata or oncology-metadata for clinical studies.\n\nNaming conventions follow SDRF-Proteomics: lowercase column names, comment[...]/characteristics[...]\nbrackets, and the flat row model (one row = one sample x acquisition). MetaboBank\n(MAGE-TAB-style) submissions can be mapped onto this template via the mapping document at\ndocs/mappings/metabobank-sdrf-mapping.md.\n\nKey annotation guidance:\n- `comment[scan polarity]`: Use `positive scan` (MS:1000130) or `negative scan` (MS:1000129)\n  for single-polarity acquisitions. Reserve `polarity switching` only for true in-method\n  polarity switching that produces a single combined raw file. When a sample is acquired in\n  both POS and NEG modes producing two distinct raw files, use TWO ROWS per source name \u2014\n  one row per (source name x polarity), each with its own comment[data file].\n- `comment[ion source]`: PSI-MS term (MS:1000008 child) such as ESI, APCI, EI, MALDI.\n  Children of this template (lc-ms / gc-ms) further constrain the set of valid sources.\n- `comment[acquisition method]`: Free-text or PRIDE term \u2014 DDA, DIA, SIM, MRM, full scan.\n- `comment[data file]` (inherited from base): vendor raw or open format (mzML, mzXML, .raw, .d).\n- `comment[metabolite assignment file]`: Per-assay constant pointer to the MAF result file.\n  Repeated identically across all rows of the same assay for SDRF self-containment, mirroring\n  MetaboBank semantics.\n- `comment[*md5]` columns: Optional MD5 integrity hashes for raw / processed / MAF files.\n  32-character lowercase or uppercase hex.\n\nMutually exclusive with ms-proteomics and affinity-proteomics.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification us",
    "url": "./templates/ms-metabolomics.html",
    "section": "Technology Template",
    "keywords": "technology type characteristics[sampling time] metabolomics comment[metabolite assignment file md5] characteristics[material type] characteristics[analyte class] y t z h characteristics[cell type] characteristics[pooled sample] S comment[ion source] characteristics[organism] characteristics[disease] : comment[metabolite assignment file] w comment[sdrf annotation tool] characteristics[biological replicate] comment[acquisition method] u comment[ms min mz] comment[extraction solvent] comment[instrument] comment[fragment mass tolerance] r 1 v   comment[sdrf template] characteristics[spiked compound] s p 5 characteristics[sample matrix] g characteristics[organism part] a comment[acquisition date] M 2 k l comment[scan polarity] comment[technical replicate] comment[ms2 scan range] source name assay name comment[raw data file md5] comment[lc batch] characteristics[synthetic peptide] comment[data file] . comment[collision energy] 0 comment[processed data file md5] d characteristics[biosample accession number] m characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[sdrf version] q b * o characteristics[tissue mass] comment[internal standard] characteristics[tissue supergroup] comment[processed data file] comment[sdrf validation hash] 9 e i ms characteristics[sample type] c comment[extraction method] technology n comment[sample preparation batch] f 8 3 x comment[precursor mass tolerance]"
  },
  {
    "title": "Ms Proteomics Template",
    "content": "Base SDRF template for mass spectrometry-based proteomics. This is the minimum valid template for any MS experiment. The ms-proteomics template is one of three usable-alone technology templates (the others\nare affinity-proteomics and ms-metabolomics). It provides all columns needed for a basic\nMS proteomics experiment and serves as the parent for specialized experiment templates\n(DIA, XL-MS, immunopeptidomics, single-cell, metaproteomics).\n\nCombine with an organism template (human, vertebrates, invertebrates, plants) to add\nspecies-specific columns. Add clinical-metadata or oncology-metadata for clinical studies.\n\nKey annotation guidance:\n- `comment[label]`: Always required. Use `label free sample` for LFQ, specific channel\n  names for multiplexed (TMT126, iTRAQ114, SILAC light/heavy).\n- `comment[fraction identifier]`: Always required. Use `1` for non-fractionated samples.\n  For fractionated experiments, each fraction gets its own row with the same source name.\n- `comment[cleavage agent details]`: Use CV term format `NT=Trypsin;AC=MS:1001251`.\n- `comment[modification parameters]`: Multiple cardinality. Each PTM gets its own column.\n  Format: `NT=Oxidation;MT=Variable;TA=M;AC=Unimod:35`.\n- `comment[collision energy]`: Format `{value} {unit}` (e.g., `30 NCE`). For stepped\n  energies: `25 NCE;27 NCE;30 NCE` or `stepped 27+-6%`.\n- `comment[precursor mass tolerance]` / `comment[fragment mass tolerance]`: Use ppm or Da\n  (e.g., `10 ppm`, `0.02 Da`).\n- `comment[number of MS1 spectra]` / `comment[number of MS2 spectra]`:\n  Optional observed counts for the exact raw data file in `comment[data file]`.\n  Include empty scans; do not substitute counts of identified spectra or averaged\n  cohort statistics. Express counts as unadorned nonnegative integers, including\n  `0` only when a zero was actually measured. The implicit count unit is\n  UO:0000189 (count unit).\n- `comment[chromatography duration]`: Optional observed time span computed as\n  maximum minus minimum *finite spectrum retention times* across all MS levels.\n  Express in seconds as `{value} s` (e.g. `3600.5 s` or `1e-05 s`), with unit\n  UO:0000010 (second). This is not a programmed LC gradient length or a\n  per-level duration. Use `not available` when there is no finite retention\n  time; `0 s` is valid with only one finite retention time.\n- For these three QC fields, a repeated raw data file in multiple SDRF rows\n  has the same measured value in each row. Do not replace existing conflicting\n  values automatically, and do not interpret an unavailable measurement as 0.\n  Values `not applicable`, negatives, fractional scan counts and unitless\n  durations are not valid. The numeric syntax check does not independently\n  guarantee that an extreme exponent is numerically representable.\n- PSI-MS accessions define the *measurements*, not permission to create new\n  SDRF column names. These column headers and seconds syntax are proposed and\n  still require acceptance in the SDRF-Proteomics term registry before ",
    "url": "./templates/ms-proteomics.html",
    "section": "Technology Template",
    "keywords": "technology type characteristics[sampling time] U characteristics[material type] 6 comment[elution conditions] y comment[ms max charge] t comment[label] z D h characteristics[cell type] characteristics[pooled sample] comment[ms min rt] S comment[ms3 max mz] characteristics[organism] comment[dissociation method] characteristics[disease] : comment[number of MS1 spectra] comment[sdrf annotation tool] comment[fractionation method] characteristics[biological replicate] comment[ms3 min mz] u comment[ms min mz] I comment[instrument] comment[fragment mass tolerance] / r 1 v   comment[proteomics data acquisition method] comment[sdrf template] proteomics characteristics[spiked compound] comment[ms min charge] s p 5 comment[modification parameters] comment[ms2 max mz] characteristics[organism part] g a comment[acquisition date] M 2 k comment[fraction identifier] P comment[ms3 scan range] l characteristics[depletion] comment[technical replicate] comment[ms2 scan range] source name assay name R comment[lc batch] characteristics[synthetic peptide] comment[data file] O comment[collision energy] 0 d characteristics[biosample accession number] m comment[cleavage agent details] characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[sdrf version] q b o characteristics[tissue mass] comment[ms max rt] characteristics[tissue supergroup] comment[ms2 min mz] comment[sdrf validation hash] comment[reduction reagent] 9 e i ms characteristics[sample type] c comment[ms max im] technology n comment[sample preparation batch] f 8 comment[alkylation reagent] comment[chromatography duration] comment[ms min im] 3 comment[number of MS2 spectra] x 7 comment[precursor mass tolerance] E"
  },
  {
    "title": "Oncology Metadata Template",
    "content": "SDRF template for cancer/oncology study samples with tumor staging, grading, and clinical outcome metadata. Extends clinical-metadata with oncology-specific columns. Combine with organism template (human, vertebrates) and technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The oncology-metadata template extends clinical-metadata with cancer-specific staging,\ngrading, and outcome columns. It supports multiple standardized staging systems.\n\nKey guidance:\n- `characteristics[disease staging]`: General disease stage (stage I-IV). Use NCIT or\n  EFO terms.\n- `characteristics[tumor stage]`: TNM notation (e.g., T2N1M0). Prefix with p for\n  pathological or c for clinical staging.\n- Specialized staging systems (use the appropriate column for the cancer type):\n  - `characteristics[dukes stage]`: Colorectal cancer (A, B, C, D).\n  - `characteristics[ann arbor stage]`: Lymphoma (I-IV with A/B/E/S suffix).\n  - `characteristics[gleason score]`: Prostate cancer (sum or components: 3+4, 4+3).\n  - `characteristics[weiss grade]`: Adrenal cortical carcinoma (low, high).\n- `characteristics[histologic subtype]`: Molecular/histologic classification (luminal A,\n  triple-negative, adenocarcinoma, squamous cell carcinoma).\n- `characteristics[survival time]` / `characteristics[last follow up]`: Time with unit\n  for clinical outcome tracking.\n- `characteristics[metastasis site]` / `characteristics[biopsy site]`: UBERON/BTO terms\n  for anatomical locations.\n\nInherits all clinical-metadata columns (compound, dose, treatment, demographics).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main no",
    "url": "./templates/oncology-metadata.html",
    "section": "Sample Template",
    "keywords": "technology type characteristics[sampling time] U characteristics[material type] y t z h characteristics[cell type] characteristics[pooled sample] characteristics[menopausal status] characteristics[organism] characteristics[tumor grading] characteristics[disease] characteristics[genotype] w comment[sdrf annotation tool] - characteristics[biological replicate] N u characteristics[clinical history] I r v   comment[sdrf template] characteristics[weiss grade] characteristics[treatment status] C characteristics[genetic modification] characteristics[last follow up] characteristics[spiked compound] s characteristics[disease staging] p g characteristics[organism part] characteristics[smoking status] a characteristics[mitotic rate] k characteristics[dose] l characteristics[histologic subtype] comment[technical replicate] characteristics[exposure duration] source name characteristics[clinical data] F assay name characteristics[treatment response] R characteristics[synthetic peptide] characteristics[tumor size] comment[data file] O characteristics[tumor mass] characteristics[ann arbor stage] d characteristics[biosample accession number] m characteristics[height] B sample characteristics[treatment] characteristics[enrichment process] characteristics[metastasis site] characteristics[survival time] characteristics[pre-existing condition] comment[sdrf version] b characteristics[compound] o T characteristics[tissue mass] characteristics[tissue supergroup] comment[sdrf validation hash] e i characteristics[sample type] c n characteristics[weight] f metadata characteristics[phenotype] characteristics[dukes stage] characteristics[body mass index] characteristics[biopsy site] oncology characteristics[gleason score] x characteristics[tumor stage] characteristics[sampling site] E"
  },
  {
    "title": "Plants Template",
    "content": "SDRF template for plant samples (Arabidopsis, crops, etc.). Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The plants template covers Arabidopsis thaliana, rice, maize, wheat, and other plant species.\n\nKey guidance:\n- `characteristics[strain or breed]`: Recommended. Use cultivar/ecotype/accession names\n  (Col-0, Ler-0 for Arabidopsis; Nipponbare for rice; B73 for maize).\n- `characteristics[developmental stage]`: Required. Use Plant Ontology (PO) or EFO terms\n  (seedling stage, flowering stage, rosette growth stage, senescent stage).\n- `characteristics[growth condition]`: Recommended. Free-text description of growth\n  conditions (long day 16h/8h, short day, continuous light, greenhouse).\n- `characteristics[treatment]`: Recommended. Use NCIT or EFO terms for treatments\n  (drought stress, salt stress, pathogen infection, hormone treatment).\n- `characteristics[disease]`: Required.\n\nMutually exclusive with human, vertebrates, and invertebrates.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biol",
    "url": "./templates/plants.html",
    "section": "Sample Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] I source name F assay name comment[sdrf validation hash] characteristics[developmental stage] r e v characteristics[synthetic peptide] i   plants comment[data file] characteristics[material type] O characteristics[sample type] comment[sdrf template] c C n y characteristics[spiked compound] t s d f characteristics[biosample accession number] p m h characteristics[cell type] characteristics[pooled sample] g characteristics[organism part] sample characteristics[treatment] a characteristics[organism] characteristics[enrichment process] k characteristics[disease] w comment[sdrf version] comment[sdrf annotation tool] T characteristics[strain or breed] characteristics[biological replicate] b N u characteristics[growth condition] l o characteristics[tissue mass] E characteristics[tissue supergroup]"
  },
  {
    "title": "Sample Metadata Template",
    "content": "SDRF template with shared sample metadata columns (organism, tissue, disease). This is an internal construction layer inherited by technology and organism templates - not used directly. The sample-metadata template is the shared biological layer inherited by all technology\nand organism templates. It defines the core sample identity and biology columns.\n\nKey columns and guidance:\n- `characteristics[organism]`: Use NCBI Taxonomy names in lowercase (e.g., `homo sapiens`).\n- `characteristics[organism part]`: Use UBERON or BTO terms. Supports multiple cardinality\n  for mixed-tissue samples (add multiple columns with the same header). This is the main\n  normalized anatomy field used for integration across studies.\n- `characteristics[tissue supergroup]`: Optional broader anatomical bucket (for example\n  `heart`, `liver`, `brain`, or a higher-level system such as `gastrointestinal tract`)\n  used alongside `characteristics[organism part]` when higher-level grouping is useful.\n- `characteristics[disease]`: Use `normal` (PATO:0000461) for healthy/control samples.\n  Organism templates (human, vertebrates, etc.) override this to required.\n- `characteristics[biological replicate]`: Integer starting from 1. Use `pooled` for\n  pooled reference samples only.\n- `characteristics[sample type]`: Classifies the sample's role in the experiment.\n  Use `study sample` for biological samples under investigation. Control wells use\n  PRIDE control terms (e.g. negative control, positive control, calibrator, plate control,\n  quality control sample). Multiplexed or plate-normalization roles include reference,\n  bridge, carrier, pooled, and empty.\n- `characteristics[biosample accession number]`: Link to BioSample record (SAMN/SAMEA/SAMD).\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sd",
    "url": "./templates/sample-metadata.html",
    "section": "Internal Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] U source name assay name comment[sdrf validation hash] r R 1 4 e v characteristics[synthetic peptide] i   comment[data file] characteristics[material type] O characteristics[sample type] comment[sdrf template] c 6 n y 0 characteristics[spiked compound] t s d f characteristics[biosample accession number] p metadata m h characteristics[cell type] characteristics[pooled sample] B g characteristics[organism part] sample A characteristics[treatment] a characteristics[organism] characteristics[enrichment process] k characteristics[disease] : comment[sdrf version] comment[sdrf annotation tool] P T characteristics[biological replicate] b u N l o characteristics[tissue mass] E characteristics[tissue supergroup]"
  },
  {
    "title": "Single Cell Template",
    "content": "SDRF template for single-cell proteomics (SCP) experiments. Works with any organism - combine with appropriate sample template (human, vertebrates, invertebrates, or plants). Aligned with Nature Methods SCP guidelines (Gatto et al., 2023). The single-cell template follows the Nature Methods SCP guidelines (Gatto et al., 2023)\nfor standardized annotation of single-cell proteomics experiments.\n\nKey guidance:\n- `characteristics[single cell isolation protocol]`: Required. The method used to isolate\n  single cells (FACS, cellenONE, LCM, nanoPOTS, microfluidics, manual picking).\n- `characteristics[cell identifier]`: Required. Unique per-cell label within the experiment.\n  Use special values `carrier`, `reference`, or `empty` for non-single-cell wells in\n  multiplexed designs (e.g., SCoPE-MS, plexDIA).\n- `characteristics[cells per well]`: Recommended. Use `1` for true single cells. Higher numbers\n  (5, 10, 100) for small cell pools.\n- `comment[carrier channel]` / `comment[reference channel]`: Recommended for TMT-based SCP.\n  Specify the TMT channel used for carrier proteome and reference normalization.\n- `comment[sample preparation batch]`: Critical for batch effect correction in SCP.\n  Plate-level batch effects are a major confounder in single-cell studies.\n- `characteristics[individual]`: Recommended. Links cells to the same donor/patient.\n- Flow cytometry data (forward/side scatter, enrichment markers): Optional but valuable\n  for cell size and identity documentation.\n- `characteristics[spatial coordinates]` / `comment[tissue section]`: For spatially resolved SCP\n  (e.g., LCM-based isolation from tissue sections).\n- Isolation method-specific parameters (all optional): `comment[facs nozzle size]`,\n  `comment[facs sorting mode]`, `comment[microfluidics chip type]`,\n  `comment[lcm microscope model]`, `comment[nanopots chip version]`.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF ",
    "url": "./templates/single-cell.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] U characteristics[spatial coordinates] characteristics[cell identifier] comment[reference channel] characteristics[material type] 6 comment[elution conditions] y comment[ms max charge] t comment[label] z D h characteristics[cell type] characteristics[pooled sample] comment[ms min rt] S comment[ms3 max mz] characteristics[organism] comment[nanopots chip version] comment[dissociation method] characteristics[disease] : comment[number of MS1 spectra] characteristics[forward scatter] w comment[sdrf annotation tool] comment[fractionation method] characteristics[biological replicate] comment[ms3 min mz] u comment[ms min mz] I comment[instrument] comment[fragment mass tolerance] comment[lcm microscope model] r 1 v   comment[proteomics data acquisition method] comment[carrier channel] comment[sdrf template] characteristics[single cell isolation protocol] experiment characteristics[spiked compound] comment[ms min charge] s p 5 comment[modification parameters] characteristics[side scatter] comment[ms2 max mz] characteristics[organism part] g a comment[acquisition date] cell comment[facs nozzle size] M k 2 characteristics[enrichment marker] comment[facs sorting mode] comment[fraction identifier] P comment[ms3 scan range] l characteristics[depletion] comment[technical replicate] comment[ms2 scan range] source name assay name R comment[lc batch] characteristics[synthetic peptide] comment[data file] O comment[collision energy] 0 characteristics[cell viability] d characteristics[biosample accession number] comment[microfluidics chip type] m comment[tissue section] comment[cleavage agent details] characteristics[treatment] characteristics[cell diameter] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] characteristics[cell cycle phase] comment[ms1 scan range] comment[sdrf version] q b o characteristics[tissue mass] comment[ms max rt] characteristics[tissue supergroup] comment[ms2 min mz] comment[sdrf validation hash] comment[reduction reagent] 9 e i characteristics[sample type] c comment[ms max im] n characteristics[cells per well] comment[sample preparation batch] f 8 comment[alkylation reagent] comment[chromatography duration] comment[ms min im] single 3 comment[number of MS2 spectra] x 7 comment[precursor mass tolerance] E"
  },
  {
    "title": "Soil Template",
    "content": "SDRF template for soil metaproteomics. Extends metaproteomics with soil-specific columns aligned with the GSC MIxS soil extension (0016012). Combine with ms-proteomics for MS acquisition columns.\n The soil template adds soil-specific environmental metadata from the MIxS\nsoil extension. These columns describe soil properties, land use, and\nchemical/physical context relevant to soil microbiome studies.\n\nPRIDE ontology terms (PRIDE:0000828 children) include MIxS cross-references.\n\nUsage: soil + ms-proteomics\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environmental material from which the sample was obtained (ENVO term). Corresponds to MIxS env_medium (MIXS:0000014). characteristics[project name] Name of the project within which the sequencing was organized (MIXS:0000092). characteristics[geographic location] Geographic location where sample was collected (GAZ term or coordinates). Corresponds to MIxS geo_loc_name (MIXS:0000010). characteristics[collection date] Date when sample was collected (ISO 8601) characteristics[sample collection method] Method used to collect the environmental sample characteristics[depth] Depth at which sample was collected. Corresponds to MIxS depth (MIXS:0000018). characteristics[altitude] Altitude or elevation of sampling site. Corresponds to MIxS elevation (MIXS:0000093). characteristics[temperature] Temperature at sampling location. Corresponds to MIxS temperature (MIXS:0000113). characteristics[ph] pH at s",
    "url": "./templates/soil.html",
    "section": "Sample Template",
    "keywords": "technology type comment[microbial biomass] characteristics[organic matter] characteristics[soil taxonomic of FAO classification] characteristics[environmental medium] characteristics[link climate information] comment[storage conditions] 4 characteristics[soil type method] characteristics[sieving] characteristics[elevation] characteristics[soil texture] 6 characteristics[link classification information] y characteristics[biomass estimation] t characteristics[project name] z D h comment[current vegetation method] characteristics[history of flooding] S H characteristics[sample name] characteristics[mean seasonal temperature] characteristics[mean annual temperature] characteristics[history of extreme event] soil characteristics[microbiome source] characteristics[extreme unusual properties of heavy metals] : w comment[sdrf annotation tool] - N u characteristics[total nitrogen content] I comment[link to additional analysis] r characteristics[mean seasonal precipitation] characteristics[mock community] characteristics[pH method] 1 characteristics[water content] v comment[metagenome accession]   characteristics[profile position] comment[sdrf template] characteristics[soil type] s characteristics[history of fire] p characteristics[slope gradient] 5 characteristics[crop rotation] characteristics[aluminum saturation method] g characteristics[history of agrochemical additions] a characteristics[altitude] M 2 characteristics[host contamination] characteristics[soil local classification method] k characteristics[mock community composition] characteristics[broad-scale environmental context] P characteristics[soil taxonomic local classification] comment[horizon method] l comment[technical replicate] source name F assay name R characteristics[soil horizon] characteristics[current land use] comment[data file] O characteristics[drainage classification] characteristics[current vegetation] 0 d characteristics[temperature] m comment[sample volume or weight for DNA extraction] comment[miscellaneous parameter] sample characteristics[extreme unusual properties of heavy metals method] A characteristics[aluminum saturation] comment[microbial biomass method] characteristics[total organic carbon method] characteristics[pooling of DNA extracts] characteristics[history of tillage] comment[sdrf version] characteristics[sample collection method] characteristics[mean annual precipitation] b characteristics[local environmental context] o comment[sdrf validation hash] characteristics[geographic location] 9 comment[expected organism list] characteristics[depth] e j i characteristics[sample type] c comment[history of previous land use method] characteristics[history of previous land use] n characteristics[ph] characteristics[total nitrogen content method] f 8 characteristics[organic nitrogen] characteristics[total organic carbon] 3 characteristics[soil texture method] x characteristics[soil water content method] E characteristics[sample storage] characteristics[slope aspect] characteristics[collection date] 7 X comment[contaminant database]"
  },
  {
    "title": "Targeted Proteomics Template",
    "content": "SDRF template for targeted proteomics experiments that spike in labelled standards (recombinant proteins or peptides) for absolute quantification. Extends ms-proteomics with the spiked-in panel, its production technique and lot. The targeted-proteomics template is an experiment layer on top of ms-proteomics. Combine it\nwith ms-proteomics (technology layer) and an organism template. It records the spiked-in\nstandard panel that targeted experiments use for absolute quantification, for example the\nProteomEdge SIS-PrEST panels (https://www.proteomedge.com/).\n\nThe SDRF does not hold the target list or the spiked-in amounts. The panel name and lot\nidentify them; keep the list of target proteins and their spiked-in levels with the data.\n\nKey additions to ms-proteomics:\n- `comment[targeted technique]`: Required. Technique used to produce the labelled standards\n  of the panel (SIS-PrEST, AQUA, FLEXIQuant, PSAQ, ...). It tells how the standards are built\n  and therefore which part of the protein they cover.\n- `comment[panel name]`: Required. Name of the spiked-in panel, as for affinity-proteomics.\n- `comment[lot number]`: Recommended. Lot of the panel used, for traceability.\n- `characteristics[spiked compound]`: Recommended here (optional in sample-metadata). Describe\n  the spiked-in panel with the existing key-value format, for example\n  `CT=mixture;CN=ApoEdge;CV=ProteomEdge;QY=1 pmol`. Single standards can be listed one column\n  per compound, for example `CT=protein;AC=P02647;QY=20 fmol`.\n- `characteristics[sample matrix]` and `comment[plate]`: Same definitions as in\n  affinity-proteomics.\n- The heavy label of the standards (for example `NT=Label:13C(6)15N(2);AC=UNIMOD:259;TA=K;MT=Variable`)\n  goes in the inherited `comment[modification parameters]`, as in ms-proteomics.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;",
    "url": "./templates/targeted-proteomics.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] U characteristics[material type] 6 comment[elution conditions] y comment[ms max charge] t comment[label] z D h characteristics[cell type] characteristics[pooled sample] comment[ms min rt] S comment[ms3 max mz] characteristics[organism] comment[dissociation method] characteristics[disease] : comment[number of MS1 spectra] comment[sdrf annotation tool] comment[fractionation method] characteristics[biological replicate] comment[ms3 min mz] u comment[ms min mz] I comment[instrument] comment[fragment mass tolerance] r 1 v   comment[proteomics data acquisition method] comment[sdrf template] proteomics experiment characteristics[spiked compound] comment[ms min charge] s p 5 characteristics[sample matrix] comment[modification parameters] comment[ms2 max mz] g characteristics[organism part] a comment[acquisition date] M k 2 comment[fraction identifier] P comment[ms3 scan range] l characteristics[depletion] comment[technical replicate] comment[ms2 scan range] source name assay name R comment[lc batch] characteristics[synthetic peptide] comment[data file] O comment[collision energy] 0 d characteristics[biosample accession number] m comment[cleavage agent details] characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 scan range] comment[sdrf version] q b o characteristics[tissue mass] comment[ms max rt] characteristics[tissue supergroup] comment[ms2 min mz] comment[sdrf validation hash] comment[lot number] comment[reduction reagent] 9 e i comment[targeted technique] characteristics[sample type] c comment[ms max im] n comment[sample preparation batch] f 8 comment[alkylation reagent] comment[chromatography duration] comment[ms min im] comment[panel name] 3 comment[number of MS2 spectra] x targeted 7 comment[plate] comment[precursor mass tolerance] E"
  },
  {
    "title": "Top Down Template",
    "content": "SDRF template for top-down and middle-down proteomics experiments, where intact proteins (proteoforms) or large protein fragments are analyzed without full tryptic digestion. Extends ms-proteomics with the approach and resolution columns and top-down guidance for cleavage agent, dissociation method and modifications. The top-down template captures the metadata that differs from a bottom-up (peptide-centric)\nexperiment. Combine it with ms-proteomics (technology layer) and an organism template.\n\nKey guidance:\n- `comment[top-down approach]`: Required. Distinguishes top-down (`MS:1003351`), native\n  top-down (`MS:1003352`), non-native top-down (`MS:1003353`) and middle-down (`MS:1003354`)\n  experiments. PSI-MS has no term yet for targeted top-down; until it is added use the free\n  text `targeted top-down proteomics`.\n- `comment[cleavage agent details]`: Intact proteins are not digested, so use\n  `not applicable`. Middle-down experiments use a restricted enzyme (Glu-C, Asp-N, Lys-C,\n  Arg-C) - record it as `NT=Glu-C;AC=MS:1001917` style CV terms.\n- `comment[dissociation method]`: Required. ETD/ECD, EThcD, HCD, CID and UVPD are all used, and\n  one run often combines several of them (for example ETD and HCD scans in the same raw file).\n  Repeat the column, one column per method, as for modification parameters. Use\n  `not available` only when it cannot be recovered from the files or the publication.\n- `comment[label]`: Mostly `label free sample`; SILAC channels and chemical labels such as\n  TMT are also used, with the same label terms as in ms-proteomics.\n- `comment[separation method]`: Online separation before MS, for example reversed-phase\n  liquid chromatography or capillary zone electrophoresis. Offline fractionation of the\n  proteins goes in `comment[fractionation method]`.\n- `comment[isolation window width]` and `comment[faims compensation voltage]`: Precursor\n  isolation width in m/z and FAIMS compensation voltages, when they were set.\n- `comment[ms1 resolution]` / `comment[ms2 resolution]`: Resolving power of the MS1 and MS2\n  scans (e.g. `120000 at 200m/z`). Top-down data sets are often split into high/high and\n  medium/high (isotopically unresolved MS1) data, which change how they must be searched.\n- `comment[modification parameters]`: Unlike in ms-proteomics, where it lists the modifications\n  set in the search, list the modifications known or expected to be present in the sample, at\n  least the common ones (for example N-terminal acetylation, lysine acetylation, methylation,\n  phosphorylation), one column per modification, as in bottom-up.\n  Intact proteins carry their modifications, so do not use `not applicable` just because no\n  fixed search modification was set. Do not list processing steps such as carbamidomethylation\n  unless the sample was actually alkylated.\n- `comment[precursor mass tolerance]` / `comment[fragment mass tolerance]`: Same format as\n  bottom-up. Absolute-mass searches commonly use Da tolerances (for example `2.2 Da`) fo",
    "url": "./templates/top-down.html",
    "section": "Experiment Template",
    "keywords": "technology type characteristics[sampling time] U 4 characteristics[material type] 6 comment[elution conditions] y comment[ms max charge] comment[ms2 resolution] t comment[label] z D h characteristics[cell type] characteristics[pooled sample] comment[ms min rt] S comment[ms3 max mz] characteristics[organism] comment[dissociation method] characteristics[disease] : comment[number of MS1 spectra] w comment[sdrf annotation tool] - comment[fractionation method] characteristics[biological replicate] comment[ms3 min mz] u comment[ms min mz] I comment[instrument] comment[fragment mass tolerance] r 1 v   comment[proteomics data acquisition method] comment[sdrf template] experiment characteristics[spiked compound] comment[ms min charge] s p 5 comment[faims compensation voltage] comment[modification parameters] comment[ms2 max mz] g characteristics[organism part] a comment[acquisition date] M 2 k comment[fraction identifier] P comment[ms3 scan range] l characteristics[depletion] comment[technical replicate] comment[ms2 scan range] source name assay name R comment[lc batch] characteristics[synthetic peptide] comment[data file] O comment[collision energy] 0 d characteristics[biosample accession number] m comment[cleavage agent details] characteristics[treatment] characteristics[enrichment process] comment[ms max mz] comment[ms2 mass analyzer] comment[ms1 resolution] comment[ms1 scan range] comment[sdrf version] q b top o comment[top-down approach] characteristics[tissue mass] comment[ms max rt] characteristics[tissue supergroup] comment[ms2 min mz] comment[isolation window width] comment[sdrf validation hash] comment[reduction reagent] 9 comment[separation method] e i characteristics[sample type] c comment[ms max im] n comment[sample preparation batch] f 8 comment[alkylation reagent] comment[chromatography duration] comment[ms min im] 3 comment[number of MS2 spectra] x 7 down comment[precursor mass tolerance] E"
  },
  {
    "title": "Vertebrates Template",
    "content": "SDRF template for non-human vertebrate samples (mammals, birds, fish, reptiles, amphibians). Must be combined with a technology template (ms-proteomics, affinity-proteomics, or ms-metabolomics). The vertebrates template covers all non-human vertebrate model organisms including mouse,\nrat, zebrafish, and other mammals, birds, fish, reptiles, and amphibians.\n\nKey guidance:\n- `characteristics[strain or breed]`: Recommended. Use NCBI Taxonomy strain names\n  (C57BL/6, BALB/c, Sprague-Dawley, Wistar for mammals; AB, TU for zebrafish).\n- `characteristics[developmental stage]`: Required. Use EFO or UBERON terms\n  (adult, embryo, juvenile, larval stage).\n- `characteristics[sex]`: Recommended. Values: `male`, `female`, `hermaphrodite`.\n- `characteristics[disease]`: Required (overridden from sample-metadata). Use `normal`\n  for healthy animals.\n\nMutually exclusive with human, invertebrates, and plants.\n source name Unique identifier for the biological sample characteristics[sample type] Classification of the sample role in the experiment. Distinguishes study samples under investigation from controls, references, and other roles in multiplexed or plate-based experiments. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[organism] Species of the sample using NCBI Taxonomy characteristics[organism part] Main normalized anatomical term for the sample characteristics[tissue supergroup] Broader anatomical grouping or system-level bucket for the sample, used alongside the organism part for higher-level grouping characteristics[cell type] Cell type of the sample characteristics[biological replicate] Identifier for the biological replicate (integer starting from 1, or 'pooled' for pooled samples). RECOMMENDED: annotate whenever known. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, each distinct source name is a distinct biological sample. characteristics[pooled sample] Whether the sample is a pooled sample combining material f",
    "url": "./templates/vertebrates.html",
    "section": "Sample Template",
    "keywords": "technology type comment[technical replicate] characteristics[sampling time] U source name F assay name comment[sdrf validation hash] characteristics[developmental stage] r R e v characteristics[synthetic peptide] i   comment[data file] characteristics[material type] O characteristics[sample type] comment[sdrf template] c n y characteristics[spiked compound] t s d f characteristics[biosample accession number] p m h characteristics[cell type] characteristics[pooled sample] B g characteristics[organism part] sample vertebrates characteristics[treatment] a characteristics[organism] characteristics[enrichment process] k characteristics[disease] comment[sdrf version] comment[sdrf annotation tool] x characteristics[strain or breed] characteristics[biological replicate] b u N characteristics[sex] l o characteristics[tissue mass] E characteristics[tissue supergroup]"
  },
  {
    "title": "Water Template",
    "content": "SDRF template for aquatic metaproteomics. Extends metaproteomics with water-specific columns aligned with the GSC MIxS water extension (0016014). Combine with ms-proteomics for MS acquisition columns.\n The water template adds aquatic environment metadata from the MIxS water\nextension. These columns describe water body properties, chemical/physical\nmeasurements, and sampling context for aquatic microbiome studies.\n\nSet `characteristics[water body type]` on every row. When it is `ocean` or\n`ocean water`, these columns are required:\n\n- `characteristics[filter type]`\n- `characteristics[filter size]`\n- `characteristics[prefilter type]`\n- `characteristics[sample collection time]`\n- `characteristics[dissolved oxygen]`\n- `characteristics[chlorophyll]`\n- `characteristics[total dissolved iron concentration]`\n- `characteristics[total dissolved zinc concentration]`\n- `characteristics[total dissolved cobalt concentration]`\n- `characteristics[total dissolved cadmium concentration]`\n- `characteristics[total dissolved copper concentration]`\n- `characteristics[total dissolved nickel concentration]`\n- `characteristics[total dissolved manganese concentration]`\n\nThe same columns are optional for every other water body. Use\n`not applicable` on those rows when the column is present in a mixed file.\n\nPRIDE ontology terms (PRIDE:0000829 children) include MIxS cross-references.\n\nUsage: water + ms-proteomics\n source name Unique identifier for the biological sample characteristics[sample type] Role of the sample in the assay. Distinguishes study samples from controls and reference materials for assay interpretation and quality control. assay name Unique identifier for the data acquisition run technology type Type of technology used comment[technical replicate] Identifier for the technical replicate (integer starting from 1). RECOMMENDED: annotate whenever the same sample was acquired more than once. Leave the column out when unknown; do not fill 1 as a placeholder. When absent, tools must not infer technical replicates. comment[data file] Name of the raw data file comment[sdrf version] Version of the SDRF-Proteomics specification used to annotate this file comment[sdrf template] Template name and version used for annotation. Two formats are supported - key=value format (NT=template_name;VV=vX.Y.Z) or simple format (template_name vX.Y.Z). Multiple templates can be specified using multiple columns. comment[sdrf annotation tool] Software tool or method used to generate or annotate the SDRF file. Two formats are supported - key=value format (NT=tool_name;VV=vX.Y.Z) or simple format (tool_name vX.Y.Z). comment[sdrf validation hash] Hash value for SDRF validation integrity checking characteristics[sample name] Identifier of the sample, provided for backward compatibility with MIxS samp_name (MIXS:0001107). May be identical to `source name` (defined in base); use this column when preserving the original MIxS sample label is required. characteristics[environmental medium] Environm",
    "url": "./templates/water.html",
    "section": "Sample Template",
    "keywords": "technology type characteristics[total dissolved nitrogen] characteristics[organic matter] characteristics[environmental medium] characteristics[photon flux] 4 characteristics[elevation] 6 characteristics[tidal stage] characteristics[dissolved carbon dioxide] characteristics[sample collection time] y characteristics[phosphate] characteristics[total depth of water volume] characteristics[biomass estimation] t characteristics[project name] z characteristics[salinity] D characteristics[alkyl diethers] h S characteristics[sample name] characteristics[microbiome source] characteristics[nitrogen] : w characteristics[density] comment[sdrf annotation tool] characteristics[dissolved organic nitrogen] - characteristics[bacterial respiration] characteristics[redox potential] characteristics[phospholipid fatty acid] characteristics[potassium] characteristics[filter type] characteristics[ammonium] u N characteristics[total particulate carbon] characteristics[total dissolved iron concentration] characteristics[perturbation] I characteristics[atmospheric data] characteristics[suspended particulate matter] characteristics[bishomohopanol] characteristics[water body type] r characteristics[mock community] 1 v comment[metagenome accession] characteristics[mean peak friction velocity] characteristics[downward PAR]   characteristics[total nitrogen concentration] characteristics[nitrate] comment[sdrf template] comment[size-fraction lower threshold] characteristics[particulate organic nitrogen] characteristics[alkalinity] characteristics[total dissolved nickel concentration] s characteristics[conductivity] characteristics[sulfide] characteristics[bromide] p 5 characteristics[dissolved inorganic phosphorus] comment[oxygenation status of sample] characteristics[total phosphorus] characteristics[total dissolved copper concentration] characteristics[total inorganic nitrogen] comment[bacterial production] g a characteristics[dissolved hydrogen] characteristics[petroleum hydrocarbon] characteristics[sampling depth zone] characteristics[biomass] characteristics[altitude] characteristics[mean friction velocity] characteristics[silicate] M characteristics[host contamination] k 2 characteristics[mock community composition] characteristics[broad-scale environmental context] P water characteristics[chloride] l comment[sample storage location] comment[sample storage duration] comment[technical replicate] characteristics[total dissolved zinc concentration] characteristics[organic carbon] characteristics[filter size] source name characteristics[prefilter type] characteristics[sulfate] assay name characteristics[aminopeptidase activity] R characteristics[diether lipids] characteristics[fluorescence] comment[data file] characteristics[alkalinity method] characteristics[total dissolved cadmium concentration] comment[size-fraction upper threshold] characteristics[phaeopigments] characteristics[dissolved inorganic carbon] 0 d characteristics[temperature] characteristics[glucosidase activity] m characteristics[water current] comment[organism count] comment[sample volume or weight for DNA extraction] characteristics[soluble reactive phosphorus] characteristics[n-alkanes] comment[miscellaneous parameter] sample A characteristics[dissolved oxygen] comment[sdrf version] characteristics[sample collection method] characteristics[chlorophyll] b characteristics[total dissolved manganese concentration] characteristics[local environmental context] o characteristics[turbidity] characteristics[calcium] comment[sdrf validation hash] characteristics[geographic location] 9 comment[expected organism list] characteristics[depth] e j characteristics[total dissolved cobalt concentration] characteristics[particulate organic carbon] i characteristics[magnesium] comment[sample storage temperature] characteristics[sample type] c characteristics[pressure] n characteristics[nitrite] characteristics[ph] f characteristics[bacterial carbon production] 8 characteristics[organic nitrogen] characteristics[light intensity] characteristics[dissolved organic carbon] characteristics[carbon nitrogen ratio] 3 characteristics[primary production] x E characteristics[dissolved inorganic nitrogen] characteristics[sample storage] 7 characteristics[collection date] X characteristics[sodium] comment[contaminant database]"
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
