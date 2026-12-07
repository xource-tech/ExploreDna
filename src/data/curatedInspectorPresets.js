// Pre-verified rich scientific fallback & enrichment profiles for curated preset lookups
// so every preset in Inspector works reliably even offline and enriches live Ensembl/MyVariant JSON.

export const PRESET_GENES = [
  { symbol: 'BRCA1', label: 'BRCA1 (Verified + 4,800+ VUS)', tier: 'unknown' },
  { symbol: 'HBB', label: 'HBB (Verified Mendelian)', tier: 'verified' },
  { symbol: 'FOXP2', label: 'FOXP2 (Neurobiology & Myths)', tier: 'correlated' },
  { symbol: 'C11orf96', label: 'C11orf96 (Tier 4 Unknome)', tier: 'unknown' },
  { symbol: 'TMEM254', label: 'TMEM254 (Tier 4 Unknome)', tier: 'unknown' },
];

export const PRESET_VARIANTS = [
  { rsid: 'rs334', label: 'rs334 · HBB Sickle Cell (Tier 1)', tier: 'verified' },
  { rsid: 'rs4988235', label: 'rs4988235 · LCT Enhancer (Tier 1 Non-Coding)', tier: 'verified' },
  { rsid: 'rs1333049', label: 'rs1333049 · 9p21.3 Heart GWAS (Tier 2)', tier: 'correlated' },
  { rsid: 'rs587781737', label: 'rs587781737 · BRCA1 Conflicting (Tier 3)', tier: 'debated' },
  { rsid: 'rs587781623', label: 'rs587781623 · BRCA1 VUS (Tier 4 Unknown)', tier: 'unknown' },
];

export const PRESET_SEQUENCES = [
  {
    id: 'seq-hbb',
    label: 'HBB Exon 1 Coding Snippet',
    sequence: '>HBB_Exon1_Homo_sapiens\nATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAG',
  },
  {
    id: 'seq-cpg',
    label: 'CpG-Rich Promoter Island',
    sequence: '>Promoter_CpG_Island_Sample\nGCGCGCGCGGCGCCGCGCGTATAAAAGGCGGCGGGCGGGCGCGCGGCGGCGGCGGGCGCGCGCCCGGGCGGCGCGGCGCCGCGCGCGGCGGCGCGCGGCGGCGCGCGGCGGCGGCCGCGGCGCGCGCGGCGGCGGGCGCGGCGCGCGGCGGCGGCGCGGCGCGGCGGCGGCGCGGCGGCGGGCGCGCGGCGGCGCGGCGCGGCGGCGGCGCGGC',
  },
  {
    id: 'seq-telomere',
    label: 'Human Telomere Array (TTAGGG)n',
    sequence: '>Chr1_Telomere_TTAGGG_Repeat\nTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGG',
  },
  {
    id: 'seq-23andme',
    label: 'Sample 23andMe / Ancestry SNP Line',
    sequence: '# rsid\tchromosome\tposition\tgenotype\nrs4988235\t2\t136608646\tCT\nrs334\t11\t5248232\tTT\nrs1333049\t9\t22125503\tCG',
  },
];

export const CURATED_GENE_PROFILES = {
  BRCA1: {
    symbol: 'BRCA1',
    name: 'BRCA1 DNA repair associated',
    ensemblId: 'ENSG00000012048',
    chromosome: '17',
    start: 43044295,
    end: 43170245,
    strand: -1,
    biotype: 'protein_coding',
    tier: 'verified',
    hasHighVusFrontier: true,
    verifiedSummary: {
      intuition:
        'A critical DNA emergency-repair coordinator. Having one inherited broken copy raises lifetime breast and ovarian cancer risk because cells lose a key backup system for fixing broken chromosomes.',
      mechanism:
        'Encodes a 1,863-aa nuclear E3 ubiquitin ligase forming BRCA1-BARD1 and PALB2/BRCA2 complexes to drive homologous recombination repair of double-strand breaks.',
      evidence:
        'OMIM #113705; thousands of ClinVar 3★–4★ pathogenic truncations & RING/BRCT assays (Findlay et al., Nature 2018, PMID:30209399).',
    },
    unknownSummary: {
      intuition:
        'Even in this world-famous gene, more patient variants in medical databases are labeled "Uncertain (VUS)" than "Definitely Harmful."',
      mechanism:
        'Central exon 11 (~3.4 kb) is largely intrinsically disordered; thousands of rare missense substitutions and splice-region variants lack saturation assay coverage.',
      evidence:
        'ClinVar holds >4,800 BRCA1 VUS and >1,800 conflicting submissions alongside ~3,900 pathogenic variants.',
    },
    fallbackClinvarCounts: { pathogenic: 3933, benign: 4709, conflicting: 1895, vus: 4886 },
  },
  HBB: {
    symbol: 'HBB',
    name: 'hemoglobin subunit beta',
    ensemblId: 'ENSG00000244734',
    chromosome: '11',
    start: 5225464,
    end: 5229395,
    strand: -1,
    biotype: 'protein_coding',
    tier: 'verified',
    hasHighVusFrontier: false,
    verifiedSummary: {
      intuition:
        'Encodes half of the oxygen-carrying hemoglobin protein inside red blood cells. One of the clearest, best-understood human genes.',
      mechanism:
        '3-exon gene forming a tetramer (α2β2) with HBA1/HBA2; transcription controlled by the upstream LCR super-enhancer and developmental globin switching (BCL11A represses fetal HbF after birth).',
      evidence:
        'ClinVar & ClinGen Hemoglobinopathy VCEP 3★–4★ guidelines; CRISPR reactivation of fetal hemoglobin via BCL11A enhancer (Casgevy) proves mechanism therapeutically.',
    },
    unknownSummary: {
      intuition:
        'While core sickle-cell and thalassemia mutations are textbook verified, ~200 rare patient variants in HBB still remain VUS, and subtle modifier genes explaining why identical sickle-cell mutations vary in severity are still being mapped.',
      mechanism:
        'Epistatic modifiers outside HBB (BCL11A, HBS1L-MYB intergenic enhancers) shift fetal hemoglobin levels across patients.',
      evidence:
        'ClinVar still catalogs ~200+ HBB VUS entries alongside ~500+ pathogenic alleles.',
    },
    fallbackClinvarCounts: { pathogenic: 518, benign: 145, conflicting: 34, vus: 215 },
  },
  FOXP2: {
    symbol: 'FOXP2',
    name: 'forkhead box P2',
    ensemblId: 'ENSG00000128573',
    chromosome: '7',
    start: 114086327,
    end: 114693772,
    strand: -1,
    biotype: 'protein_coding',
    tier: 'correlated',
    hasHighVusFrontier: false,
    verifiedSummary: {
      intuition:
        'Often falsely nicknamed "the language gene" in pop science. In verified reality, FOXP2 is a developmental dimmer-switch protein found across mammals and songbirds that helps wire brain circuits for fine vocal motor coordination—and severe mutations disrupt speech sequencing.',
      mechanism:
        'Forkhead-box transcription factor regulating cortico-basal ganglia and cerebellar neurodevelopment; rare loss-of-function variants cause childhood apraxia of speech (SPCH1).',
      evidence:
        'Lai et al., Nature 2001 (KE family R553H missense, PMID:11586359); Atkinson et al., Cell 2018 debunked claims of a recent human-specific selective sweep.',
    },
    unknownSummary: {
      intuition:
        'Why two human-specific amino acid differences compared to chimpanzees do—or do not—explain human speech evolution remains actively debated, and common FOXP2 variants fail to explain normal language differences.',
      mechanism:
        'Downstream transcriptional networks in human cortical interneurons and non-coding enhancer divergence remain incompletely resolved.',
      evidence:
        'Atkinson et al., Cell 2018 (PMID:30078708) overturned the 2002 selective-sweep narrative using diverse global genomes.',
    },
    fallbackClinvarCounts: { pathogenic: 42, benign: 98, conflicting: 11, vus: 148 },
  },
  C11orf96: {
    symbol: 'C11orf96',
    name: 'chromosome 11 open reading frame 96',
    ensemblId: 'ENSG00000187479',
    chromosome: '11',
    start: 43919820,
    end: 43922260,
    strand: 1,
    biotype: 'protein_coding',
    tier: 'unknown',
    hasHighVusFrontier: true,
    verifiedSummary: {
      intuition:
        'We know its exact genomic street address on Chromosome 11, we know human cells copy it into RNA, and we know mammals share a conserved protein recipe here.',
      mechanism:
        'Confirmed intronless/short conserved protein-coding ORF transcribed across diverse human tissues (GTEx).',
      evidence:
        'Ensembl GRCh38 annotation ENSG00000187479 + GTEx expression matrix.',
    },
    unknownSummary: {
      intuition:
        'Notice its name: "Chromosome 11 Open Reading Frame 96." It does not even have a functional English name yet because science has not confirmed its biological role in human cells.',
      mechanism:
        'Exemplar of the ~2,500+ human "Unknome" genes with zero verified enzymatic/structural mechanism, no KEGG pathway assignment, and zero resolved ClinVar pathogenic disease causality.',
      evidence:
        'Rocha et al., PLoS Biology 2023 (Unknome database, PMID:37552676).',
    },
    fallbackClinvarCounts: { pathogenic: 0, benign: 2, conflicting: 0, vus: 6 },
  },
  TMEM254: {
    symbol: 'TMEM254',
    name: 'transmembrane protein 254',
    ensemblId: 'ENSG00000133678',
    chromosome: '10',
    start: 80086251,
    end: 80102287,
    strand: 1,
    biotype: 'protein_coding',
    tier: 'unknown',
    hasHighVusFrontier: true,
    verifiedSummary: {
      intuition:
        'Cells actively read this gene and build a protein predicted to sit inside cellular membranes—but what job that protein actually performs in your organs is still unknown.',
      mechanism:
        'Multi-exon conserved open reading frame encoding predicted transmembrane helices (123–149 aa isoforms).',
      evidence:
        'Ensembl ENSG00000133678 + sequence hydrophobicity topology.',
    },
    unknownSummary: {
      intuition:
        'Zero confirmed human Mendelian disorders, zero assigned metabolic pathways, and minimal functional knockout data—proof that reading all DNA letters leaves thousands of proteins unexplained.',
      mechanism:
        'Subcellular membrane compartment, interaction partners, and physiological necessity remain uncharacterized.',
      evidence:
        'Human Unknome Survey (PMID:37552676) & Pharos "Tdark" understudied genome target classification.',
    },
    fallbackClinvarCounts: { pathogenic: 0, benign: 3, conflicting: 0, vus: 9 },
  },
};

export const CURATED_VARIANT_PROFILES = {
  rs334: {
    rsid: 'rs334',
    geneSymbol: 'HBB',
    chromosome: '11',
    positionGrch38: 5227002,
    alleles: 'T/A (coding strand A>T)',
    consequence: 'missense_variant',
    tier: 'verified',
    reviewStars: 4,
    reviewStatusLabel: 'Reviewed by expert panel / practice guideline (Pathogenic; protective against severe malaria)',
    clinicalSignificance: ['pathogenic', 'protective', 'benign'],
    gnomadAf: 0.00348,
    caddPhred: 7.28,
    phenotypes: [
      { trait: 'Sickle cell anemia (autosomal recessive)', pvalue: 'ClinVar Pathogenic', source: 'ClinVar / OMIM' },
      { trait: 'Resistance to severe Plasmodium falciparum malaria (heterozygote)', pvalue: '1.0e-50+', source: 'MalariaGEN / GWAS' },
    ],
    verdict: {
      intuition:
        'Textbook verified biology: two copies cause sickle-cell anemia, while one copy protects against severe malaria—explaining why evolution kept this allele common in malaria regions.',
      mechanism:
        'Swaps GAG (Glutamate) -> GTG (Valine) at β-globin codon 6 (HGVS p.Glu7Val). Under low oxygen, hydrophobic Val6 sticks to adjacent β-globin chains, polymerizing into rigid sickle fibers.',
      evidence:
        'ClinVar Pathogenic + MalariaGEN host-genetic protection GWAS (PMID:26416757); CADD computational score alone (7.28) would actually underestimate it—proving why real experimental proof beats algorithmic predictions!',
    },
  },
  rs4988235: {
    rsid: 'rs4988235',
    geneSymbol: 'MCM6 (regulates LCT)',
    chromosome: '2',
    positionGrch38: 135851076,
    alleles: 'G/A (minus strand C>T)',
    consequence: 'intron_variant (verified regulatory enhancer)',
    tier: 'verified',
    reviewStars: 3,
    reviewStatusLabel: 'Multiple submitters / functional enhancer proof (Lactase persistence)',
    clinicalSignificance: ['benign / drug-response / trait-associated'],
    gnomadAf: 0.351,
    caddPhred: 1.9,
    phenotypes: [
      { trait: 'Adult lactase persistence (milk digestion)', pvalue: '1.0e-120', source: 'NHGRI-EBI GWAS / Enattah 2002' },
    ],
    verdict: {
      intuition:
        'Sits outside the milk-digesting LCT gene inside an intron of neighboring MCM6—yet it is a verified non-coding dimmer switch allowing adults with the T allele to keep digesting dairy.',
      mechanism:
        'Creates a functional OCT-1 transcription factor binding motif 13.9 kb upstream of LCT, maintaining open chromatin and preventing post-weaning LCT methylation.',
      evidence:
        'Enattah et al., Nat Genet 2002 (PMID:11788828); Lewinsky et al., Hum Mol Genet 2005; strong recent positive selection across Eurasian pastoralist genomes.',
    },
  },
  rs1333049: {
    rsid: 'rs1333049',
    geneSymbol: 'CDKN2B-AS1 region (9p21.3)',
    chromosome: '9',
    positionGrch38: 22125504,
    alleles: 'C/G',
    consequence: 'regulatory_region_variant / intergenic_variant',
    tier: 'correlated',
    reviewStars: 0,
    reviewStatusLabel: 'GWAS statistical association only — no ClinVar Mendelian pathology assertion',
    clinicalSignificance: ['risk_factor (statistical GWAS only)'],
    gnomadAf: 0.472,
    caddPhred: 2.1,
    phenotypes: [
      { trait: 'Coronary artery disease & myocardial infarction', pvalue: '1.0e-57', source: 'NHGRI-EBI GWAS Catalog' },
    ],
    verdict: {
      intuition:
        'Carrying the C allele statistically nudges coronary artery disease odds up slightly across large populations (~20–30% per copy relative risk), yet ~47% of chromosomes carry it—and scientists are still disentangling which linked letters in this neighborhood actually cause the biology.',
      mechanism:
        'Tags a 58 kb linkage disequilibrium haplotype on chr9p21.3 overlapping enhancer elements and ANRIL lncRNA; cannot be proven causally independent of dozens of co-inherited SNPs by genetics alone.',
      evidence:
        'WTCCC & McPherson 2007 (PMID:17478679); exemplifies Tier 2 Statistical Correlation Only.',
    },
  },
  rs587781737: {
    rsid: 'rs587781737',
    geneSymbol: 'BRCA1',
    chromosome: '17',
    positionGrch38: 43094515,
    alleles: 'T/C (c.1016A>G, p.Lys339Arg)',
    consequence: 'missense_variant',
    tier: 'debated',
    reviewStars: 1,
    reviewStatusLabel: 'Criteria provided, conflicting interpretations (ClinVar 1★ conflict)',
    clinicalSignificance: ['Conflicting interpretations of pathogenicity'],
    gnomadAf: 0.00004,
    caddPhred: 14.3,
    phenotypes: [
      { trait: 'Hereditary breast-ovarian cancer panel testing (Conflicting Benign vs VUS)', pvalue: 'ClinVar Conflicting', source: 'ClinVar' },
    ],
    verdict: {
      intuition:
        'Real clinical testing laboratories disagree about this BRCA1 spelling change: some classify Lysine->Arginine here as likely benign (both are positively charged amino acids), while others still classify it as uncertain.',
      mechanism:
        'Conservative basic-to-basic missense substitution (p.Lys339Arg) inside BRCA1 exon 11 without definitive saturation mutagenesis loss-of-function proof.',
      evidence:
        'NCBI ClinVar "criteria provided, conflicting interpretations" — Tier 3 Active Debate / Unconfirmed consensus.',
    },
  },
  rs587781623: {
    rsid: 'rs587781623',
    geneSymbol: 'BRCA1',
    chromosome: '17',
    positionGrch38: 43071158,
    alleles: 'G/T (c.4790C>A, p.Thr1597Asn)',
    consequence: 'missense_variant',
    tier: 'unknown',
    reviewStars: 2,
    reviewStatusLabel: 'Criteria provided, multiple submitters — ALL agree: Uncertain significance (VUS)',
    clinicalSignificance: ['Uncertain significance'],
    gnomadAf: 0.000008,
    caddPhred: 19.32,
    phenotypes: [
      { trait: 'Breast-ovarian cancer susceptibility panel — Impact Unknown (VUS)', pvalue: 'ClinVar VUS', source: 'ClinVar' },
    ],
    verdict: {
      intuition:
        'Notice the twist: multiple clinical labs agree completely on this BRCA1 variant—they ALL agree science does NOT yet know whether it increases cancer risk or is completely harmless. Even an elevated computational prediction score (CADD Phred) is NOT clinical proof.',
      mechanism:
        'Missense substitution p.Thr1597Asn near the C-terminal BRCT junction; lacks sufficient clinical family co-segregation or definitive functional repair rescue data.',
      evidence:
        'ClinVar 2★ consensus: "Uncertain significance" — Tier 4 Unknown Clinical Impact (VUS). Medical guidelines forbid acting on VUS as pathogenic.',
    },
  },
};
