// Pre-verified rich scientific fallback & instant-preview profiles for curated preset lookups
// so every preset in Inspector renders in 0 ms and seamlessly enriches with live Ensembl/ClinVar data.

export const PRESET_GENES = [
  { symbol: 'BRCA1', label: 'BRCA1 (Cancer Repair · 4,800+ Uncertain)', tier: 'unknown' },
  { symbol: 'HBB', label: 'HBB (Oxygen Carrier · Proven)', tier: 'verified' },
  { symbol: 'FOXP2', label: 'FOXP2 (Speech & Brain Myths)', tier: 'correlated' },
  { symbol: 'C11orf96', label: 'C11orf96 (Mystery "Unknome" Gene)', tier: 'unknown' },
  { symbol: 'TMEM254', label: 'TMEM254 (Mystery "Unknome" Gene)', tier: 'unknown' },
  { symbol: 'TP53', label: 'TP53 (Cell Guardian · Tumor Suppressor)', tier: 'verified' },
];

export const PRESET_VARIANTS = [
  { rsid: 'rs334', label: 'rs334 · Sickle-Cell Change (Proven)', tier: 'verified' },
  { rsid: 'rs4988235', label: 'rs4988235 · Adult Milk Digestion Switch', tier: 'verified' },
  { rsid: 'rs1333049', label: 'rs1333049 · Heart Risk Clues (Study Link)', tier: 'correlated' },
  { rsid: 'rs587781737', label: 'rs587781737 · Labs Disagree (BRCA1)', tier: 'debated' },
  { rsid: 'rs587781623', label: 'rs587781623 · Uncertain Result / VUS (BRCA1)', tier: 'unknown' },
];

export const PRESET_SEQUENCES = [
  {
    id: 'seq-hbb',
    label: 'Hemoglobin (HBB) Recipe Snippet',
    sequence: '>HBB_Exon1_Homo_sapiens\nATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAG',
  },
  {
    id: 'seq-cpg',
    label: 'Gene "On/Off" Control Island (CpG)',
    sequence: '>Promoter_CpG_Island_Sample\nGCGCGCGCGGCGCCGCGCGTATAAAAGGCGGCGGGCGGGCGCGCGGCGGCGGCGGGCGCGCGCCCGGGCGGCGCGGCGCCGCGCGCGGCGGCGCGCGGCGGCGCGCGGCGGCGGCCGCGGCGCGCGCGGCGGCGGGCGCGGCGCGCGGCGGCGGCGCGGCGCGGCGGCGGCGCGGCGGCGGGCGCGCGGCGGCGCGGCGCGGCGGCGGCGCGGC',
  },
  {
    id: 'seq-telomere',
    label: 'Chromosome Protective End Cap (TTAGGG)n',
    sequence: '>Chr1_Telomere_TTAGGG_Repeat\nTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGGTTAGGG',
  },
  {
    id: 'seq-23andme',
    label: 'Sample 23andMe / Ancestry SNP Line',
    sequence: '# rsid\tchromosome\tposition\tgenotype\nrs4988235\t2\t136608646\tCT\nrs334\t11\t5248232\tTT\nrs1333049\t9\t22125503\tCG',
  },
];

function makeExonTrack(start, end, count) {
  const exons = [];
  const step = Math.floor((end - start) / count);
  for (let i = 0; i < count; i += 1) {
    const s = start + i * step;
    const len = Math.max(120, Math.min(3400, Math.floor(step * 0.25)));
    exons.push({ id: `ex-${i + 1}`, rank: i + 1, start: s, end: Math.min(end, s + len), length: len });
  }
  return exons;
}

export const CURATED_GENE_PROFILES = {
  BRCA1: {
    symbol: 'BRCA1',
    name: 'BRCA1 DNA repair coordinator',
    ensemblId: 'ENSG00000012048',
    chromosome: '17',
    start: 43044295,
    end: 43170245,
    strand: -1,
    biotype: 'protein_coding',
    tier: 'verified',
    transcriptCount: 59,
    canonicalExons: makeExonTrack(43044295, 43170245, 23),
    pathways: ['Homologous recombination DNA repair', 'Ubiquitin-mediated proteolysis'],
    newcomerPathways: ['Emergency DNA repair crew', 'Prevents harmful cell overgrowth'],
    hasHighVusFrontier: true,
    verifiedSummary: {
      intuition:
        'A critical DNA emergency-repair coordinator. Inheriting one broken copy raises breast and ovarian cancer risk because cells lose an essential backup crew for fixing broken chromosomes.',
      mechanism:
        'Encodes a 1,863-aa nuclear E3 ubiquitin ligase forming BRCA1-BARD1 and PALB2/BRCA2 complexes to drive homologous recombination repair of double-strand breaks.',
      evidence:
        'OMIM #113705; thousands of ClinVar 3★–4★ pathogenic truncations & RING/BRCT assays (Findlay et al., Nature 2018, PMID:30209399).',
    },
    unknownSummary: {
      intuition:
        'Even in this world-famous gene, more DNA changes spotted in patients sit in the "Uncertain" bucket (4,886) than the "Confirmed Risk" bucket (3,933). Honest science refuses to guess.',
      mechanism:
        'Central exon 11 (~3.4 kb) is largely intrinsically disordered; thousands of rare missense substitutions and splice-region variants lack saturation assay coverage.',
      evidence:
        'ClinVar holds >4,800 BRCA1 VUS and >1,800 conflicting submissions alongside ~3,900 pathogenic variants.',
    },
    fallbackClinvarCounts: { pathogenic: 3933, benign: 4709, conflicting: 1895, vus: 4886 },
  },
  HBB: {
    symbol: 'HBB',
    name: 'Hemoglobin subunit beta (oxygen carrier)',
    ensemblId: 'ENSG00000244734',
    chromosome: '11',
    start: 5225464,
    end: 5229395,
    strand: -1,
    biotype: 'protein_coding',
    tier: 'verified',
    transcriptCount: 6,
    canonicalExons: makeExonTrack(5225464, 5229395, 3),
    pathways: ['Oxygen transport', 'Malaria host interaction'],
    newcomerPathways: ['Carries oxygen inside red blood cells', 'Shapes flexible blood cells'],
    hasHighVusFrontier: false,
    verifiedSummary: {
      intuition:
        'Builds half of the oxygen-carrying hemoglobin protein inside red blood cells—one of the clearest, best-understood genes in all of human medicine.',
      mechanism:
        '3-exon gene forming a tetramer (α2β2) with HBA1/HBA2; transcription controlled by the upstream LCR super-enhancer and developmental globin switching (BCL11A represses fetal HbF after birth).',
      evidence:
        'ClinVar & ClinGen Hemoglobinopathy VCEP 3★–4★ guidelines; CRISPR reactivation of fetal hemoglobin via BCL11A enhancer (Casgevy) proves mechanism therapeutically.',
    },
    unknownSummary: {
      intuition:
        'While core sickle-cell mutations are 100% solved, ~215 rare changes still sit in the uncertain bucket, and scientists are still mapping why two people with the exact same mutation can have very different symptom severity.',
      mechanism:
        'Epistatic modifiers outside HBB (BCL11A, HBS1L-MYB intergenic enhancers) shift fetal hemoglobin levels across patients.',
      evidence:
        'ClinVar still catalogs ~200+ HBB VUS entries alongside ~500+ pathogenic alleles.',
    },
    fallbackClinvarCounts: { pathogenic: 518, benign: 145, conflicting: 34, vus: 215 },
  },
  FOXP2: {
    symbol: 'FOXP2',
    name: 'Forkhead box P2 (brain motor-speech coordinator)',
    ensemblId: 'ENSG00000128573',
    chromosome: '7',
    start: 114086327,
    end: 114693772,
    strand: -1,
    biotype: 'protein_coding',
    tier: 'correlated',
    transcriptCount: 24,
    canonicalExons: makeExonTrack(114086327, 114693772, 17),
    pathways: ['Transcriptional regulation in neural circuits'],
    newcomerPathways: ['Helps wire vocal-muscle brain coordination'],
    hasHighVusFrontier: false,
    verifiedSummary: {
      intuition:
        'Popular headlines wrongly called FOXP2 "the language gene." In verified reality, mice and songbirds have FOXP2 too! It helps wire brain circuits for fine vocal muscle coordination—and rare broken copies disrupt speech sequencing.',
      mechanism:
        'Forkhead-box transcription factor regulating cortico-basal ganglia and cerebellar neurodevelopment; rare loss-of-function variants cause childhood apraxia of speech (SPCH1).',
      evidence:
        'Lai et al., Nature 2001 (KE family R553H missense, PMID:11586359); Atkinson et al., Cell 2018 debunked claims of a recent human-specific selective sweep.',
    },
    unknownSummary: {
      intuition:
        'Why two tiny letter differences between humans and chimps might (or might not) matter for human speech is still hotly debated—and normal FOXP2 differences do not explain everyday vocabulary or reading skill.',
      mechanism:
        'Downstream transcriptional networks in human cortical interneurons and non-coding enhancer divergence remain incompletely resolved.',
      evidence:
        'Atkinson et al., Cell 2018 (PMID:30078708) overturned the 2002 selective-sweep narrative using diverse global genomes.',
    },
    fallbackClinvarCounts: { pathogenic: 42, benign: 98, conflicting: 11, vus: 148 },
  },
  C11orf96: {
    symbol: 'C11orf96',
    name: 'Chromosome 11 open reading frame 96 (Human Unknome)',
    ensemblId: 'ENSG00000187479',
    chromosome: '11',
    start: 43919820,
    end: 43922260,
    strand: 1,
    biotype: 'protein_coding',
    tier: 'unknown',
    transcriptCount: 1,
    canonicalExons: makeExonTrack(43919820, 43922260, 1),
    pathways: [],
    newcomerPathways: [],
    hasHighVusFrontier: true,
    verifiedSummary: {
      intuition:
        'We know its exact street address on Chromosome 11, we know your cells copy it, and mammals share the recipe—that is almost all science has confirmed so far.',
      mechanism:
        'Confirmed short conserved protein-coding ORF transcribed across diverse human tissues (GTEx).',
      evidence:
        'Ensembl GRCh38 annotation ENSG00000187479 + GTEx expression matrix.',
    },
    unknownSummary: {
      intuition:
        'Notice its clunky name: "Chromosome 11 Open Reading Frame 96." It does not even have an English name yet because nobody knows what job this protein performs in the body!',
      mechanism:
        'Exemplar of the ~2,500+ human "Unknome" genes with zero verified enzymatic/structural mechanism, no KEGG pathway assignment, and zero resolved ClinVar pathogenic disease causality.',
      evidence:
        'Rocha et al., PLoS Biology 2023 (Unknome database, PMID:37552676).',
    },
    fallbackClinvarCounts: { pathogenic: 0, benign: 2, conflicting: 0, vus: 6 },
  },
  TMEM254: {
    symbol: 'TMEM254',
    name: 'Transmembrane protein 254 (Human Unknome)',
    ensemblId: 'ENSG00000133678',
    chromosome: '10',
    start: 80086251,
    end: 80102287,
    strand: 1,
    biotype: 'protein_coding',
    tier: 'unknown',
    transcriptCount: 5,
    canonicalExons: makeExonTrack(80086251, 80102287, 4),
    pathways: [],
    newcomerPathways: [],
    hasHighVusFrontier: true,
    verifiedSummary: {
      intuition:
        'Cells read this gene and build a protein shaped to sit inside cell walls—yet we still do not know what cargo it moves or which organ depends on it.',
      mechanism:
        'Multi-exon conserved open reading frame encoding predicted transmembrane helices (123–149 aa isoforms).',
      evidence:
        'Ensembl ENSG00000133678 + sequence hydrophobicity topology.',
    },
    unknownSummary: {
      intuition:
        'Zero confirmed diseases, zero assigned biological pathways, and almost zero experiments—proof that reading all DNA letters leaves thousands of machines unexplained.',
      mechanism:
        'Subcellular membrane compartment, interaction partners, and physiological necessity remain uncharacterized.',
      evidence:
        'Human Unknome Survey (PMID:37552676) & Pharos "Tdark" understudied genome target classification.',
    },
    fallbackClinvarCounts: { pathogenic: 0, benign: 3, conflicting: 0, vus: 9 },
  },
  TP53: {
    symbol: 'TP53',
    name: 'Tumor protein p53 ("Guardian of the Genome")',
    ensemblId: 'ENSG00000141510',
    chromosome: '17',
    start: 7661779,
    end: 7687538,
    strand: -1,
    biotype: 'protein_coding',
    tier: 'verified',
    transcriptCount: 28,
    canonicalExons: makeExonTrack(7661779, 7687538, 11),
    pathways: ['p53 signaling pathway', 'Cell cycle checkpoint & apoptosis'],
    newcomerPathways: ['Emergency brake on damaged cells', 'Pauses dividing cells to repair DNA'],
    hasHighVusFrontier: true,
    verifiedSummary: {
      intuition:
        'Acts like the emergency brake inside your cells: when DNA breaks or mutates dangerously, p53 pauses cell division to repair the damage—or orders a hopelessly damaged cell to self-destruct before cancer starts.',
      mechanism:
        'Tetrameric transcription factor activating CDKN1A (p21) cell-cycle arrest and BAX/PUMA apoptosis upon ATM/ATR DNA-damage phosphorylation.',
      evidence:
        'Over 40 years of functional oncology + ClinGen TP53 VCEP 4★ consensus guidelines.',
    },
    unknownSummary: {
      intuition:
        'Even in the most famous tumor-suppressor gene ever studied, more than 1,400 rare patient changes remain uncertain (VUS), and scientists still debate why elephants carrying 20 copies almost never get cancer.',
      mechanism:
        'Isoform-specific dominant-negative thresholds and tissue-specific cofactor interactions remain active research.',
      evidence:
        'ClinVar catalogs ~1,450 TP53 VUS alongside ~1,950 pathogenic variants.',
    },
    fallbackClinvarCounts: { pathogenic: 1954, benign: 612, conflicting: 482, vus: 1456 },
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
    reviewStatusLabel: 'Expert panel consensus: Causes sickle cell (2 copies) · Protects from malaria (1 copy)',
    clinicalSignificance: ['pathogenic', 'protective', 'benign'],
    gnomadAf: 0.00348,
    caddPhred: 7.28,
    phenotypes: [
      { trait: 'Sickle cell anemia (2 inherited copies)', pvalue: 'ClinVar Proven', source: 'ClinVar / OMIM' },
      { trait: 'Strong protection against severe malaria (1 copy)', pvalue: '1.0e-50+', source: 'MalariaGEN / GWAS' },
    ],
    verdict: {
      intuition:
        '100% proven biology: inheriting two copies causes sickle-cell anemia, while carrying just ONE copy protects against deadly malaria—which is why evolution kept this spelling change common in malaria regions.',
      mechanism:
        'Swaps GAG (Glutamate) -> GTG (Valine) at β-globin codon 6 (HGVS p.Glu7Val). Under low oxygen, hydrophobic Val6 sticks to adjacent β-globin chains, polymerizing into rigid sickle fibers.',
      evidence:
        'ClinVar Pathogenic + MalariaGEN host-genetic protection GWAS (PMID:26416757); CADD computational score alone (7.28) would actually underestimate it—proving why real experimental proof beats algorithmic predictions!',
    },
  },
  rs4988235: {
    rsid: 'rs4988235',
    geneSymbol: 'MCM6 (switch for LCT milk enzyme)',
    chromosome: '2',
    positionGrch38: 135851076,
    alleles: 'G/A (minus strand C>T)',
    consequence: 'intron_variant (verified regulatory enhancer)',
    tier: 'verified',
    reviewStars: 3,
    reviewStatusLabel: 'Multiple labs & experiments agree: Adult milk digestion switch',
    clinicalSignificance: ['benign / trait-associated'],
    gnomadAf: 0.351,
    caddPhred: 1.9,
    phenotypes: [
      { trait: 'Ability to digest milk in adulthood (Lactase persistence)', pvalue: '1.0e-120', source: 'NHGRI-EBI GWAS / Enattah 2002' },
    ],
    verdict: {
      intuition:
        'Sits OUTSIDE the milk-digesting gene inside a neighboring gene’s spacer—yet it is a proven dimmer switch allowing adults with the T spelling to keep digesting dairy.',
      mechanism:
        'Creates a functional OCT-1 transcription factor binding motif 13.9 kb upstream of LCT, maintaining open chromatin and preventing post-weaning LCT methylation.',
      evidence:
        'Enattah et al., Nat Genet 2002 (PMID:11788828); Lewinsky et al., Hum Mol Genet 2005; strong recent positive selection across Eurasian pastoralist genomes.',
    },
  },
  rs1333049: {
    rsid: 'rs1333049',
    geneSymbol: '9p21.3 heart-risk region (outside protein genes)',
    chromosome: '9',
    positionGrch38: 22125504,
    alleles: 'C/G',
    consequence: 'regulatory_region_variant / intergenic_variant',
    tier: 'correlated',
    reviewStars: 0,
    reviewStatusLabel: 'Population study link only — exact step-by-step cause still unclear',
    clinicalSignificance: ['risk_factor (statistical study link only)'],
    gnomadAf: 0.472,
    caddPhred: 2.1,
    phenotypes: [
      { trait: 'Coronary artery disease & heart attack odds', pvalue: '1.0e-57', source: 'NHGRI-EBI GWAS Catalog' },
    ],
    verdict: {
      intuition:
        'Almost half of human chromosomes carry this version! Large studies clearly link it to slightly higher heart-disease odds—yet scientists are still figuring out which specific neighboring DNA letters cause the effect.',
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
    reviewStatusLabel: 'Medical laboratories disagree (Likely harmless vs. Uncertain)',
    clinicalSignificance: ['Conflicting interpretations of pathogenicity'],
    gnomadAf: 0.00004,
    caddPhred: 14.3,
    phenotypes: [
      { trait: 'Breast-ovarian cancer genetic test (Labs disagree)', pvalue: 'ClinVar Conflicting', source: 'ClinVar' },
    ],
    verdict: {
      intuition:
        'Real medical testing labs genuinely disagree on this BRCA1 change: some say it looks harmless because the swapped building blocks act very similar, while others still mark it uncertain.',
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
    reviewStatusLabel: 'Multiple labs agree completely: Impact is still UNCERTAIN (VUS)',
    clinicalSignificance: ['Uncertain significance'],
    gnomadAf: 0.000008,
    caddPhred: 19.32,
    phenotypes: [
      { trait: 'Breast-ovarian cancer genetic test — Unknown Impact (VUS)', pvalue: 'ClinVar VUS', source: 'ClinVar' },
    ],
    verdict: {
      intuition:
        'Notice the twist: multiple clinical labs agree completely on this BRCA1 change—they ALL agree science does NOT yet know whether it raises cancer risk or is completely harmless! Even a high computer prediction score is NOT medical proof.',
      mechanism:
        'Missense substitution p.Thr1597Asn near the C-terminal BRCT junction; lacks sufficient clinical family co-segregation or definitive functional repair rescue data.',
      evidence:
        'ClinVar 2★ consensus: "Uncertain significance" — Tier 4 Unknown Clinical Impact (VUS). Medical guidelines forbid acting on VUS as pathogenic.',
    },
  },
};
