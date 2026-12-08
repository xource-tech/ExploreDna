export const DEPTH_LENSES = [
  {
    id: 'intuition',
    label: 'Newcomer Story',
    shortLabel: 'Plain',
    description: 'Concrete, jargon-free mental models of how DNA works and where our map goes blank.',
  },
  {
    id: 'mechanism',
    label: 'Molecular Mechanism',
    shortLabel: 'Bio',
    description: 'Exact macromolecular machinery: chromatin loops, RNA Pol II, spliceosome, and ribosomes.',
  },
  {
    id: 'evidence',
    label: 'Scientific Proof',
    shortLabel: 'Proof',
    description: 'Landmark consortium datasets, clinical consensus standards, and PubMed-indexed papers.',
  },
];

export const EPISTEMIC_TIERS = {
  verified: {
    id: 'verified',
    tierNumber: 1,
    name: 'Verified Mechanism',
    shortName: 'Verified',
    tagline: 'Causally proven molecular mechanism or multi-lab clinical consensus',
    color: '#2DD4BF',
    tint: 'rgba(45, 212, 191, 0.15)',
    patternId: 'pattern-verified',
    legendLabel: 'Bioluminescent teal — Verified causal truth',
    copy: {
      intuition:
        'Rules and parts we have watched work step-by-step in living cells. Changing a letter here causes a predictable change we can explain.',
      mechanism:
        'Experimentally validated causal pathways: genetic code triplets, canonical GT-AG splice sites, validated enhancers/promoters (e.g., LCT -13910*T), and 2–4★ ClinVar expert-reviewed variants.',
      evidence:
        'Supported by direct perturbation assays (CRISPR, reporter mutagenesis), structural biology (cryo-EM/X-ray), or ClinVar >=2★ concordant assertions (ACMG/AMP 2015, PMID:25741868).',
    },
  },
  correlated: {
    id: 'correlated',
    tierNumber: 2,
    name: 'Statistical Correlation Only',
    shortName: 'Correlated',
    tagline: 'Replicated population or evolutionary signal without full causal proof',
    color: '#38BDF8',
    tint: 'rgba(56, 189, 248, 0.15)',
    patternId: 'pattern-correlated',
    legendLabel: 'Cerulean cyan — Statistical signal, incomplete causality',
    copy: {
      intuition:
        'We know this stretch of DNA travels alongside a health trait or stays unchanged across mammals, so it likely matters—but we have not caught the exact domino chain in the act yet.',
      mechanism:
        'Genome-wide association hits (p < 5e-8) in linkage disequilibrium blocks and Zoonomia mammalian phyloP-constrained elements where the target gene, effector cell type, or molecular mechanism remains unresolved.',
      evidence:
        'NHGRI-EBI GWAS Catalog signals (e.g., 9p21.3 coronary locus) and Zoonomia 240-mammal comparative constraint (~10.7% of human bases conserved, Christmas et al., Science 2023, PMID:37104599).',
    },
  },
  debated: {
    id: 'debated',
    tierNumber: 3,
    name: 'Active Debate / Unconfirmed',
    shortName: 'Debated',
    tagline: 'Biochemical activity vs. neutral noise, or conflicting clinical lab calls',
    color: '#F59E0B',
    tint: 'rgba(245, 158, 11, 0.16)',
    patternId: 'pattern-debated',
    legendLabel: 'Warm amber — Contested interpretation',
    copy: {
      intuition:
        'Cells often copy or touch these stretches of DNA, or two clinical labs disagree on whether a mutation is harmless or dangerous. Scientists actively argue whether much of this is vital wiring or molecular background static.',
      mechanism:
        'Pervasive low-level transcription (lncRNAs, retrotransposon relics like LINE/SINE/ERVs) showing ENCODE chromatin marks without clear purifying selection, plus ClinVar variants carrying conflicting interpretations across laboratories.',
      evidence:
        'Reflects the ENCODE3 (~80% biochemical contact, PMID:32728249) vs. evolutionary constraint (~8–15% selected bases, Doolittle/Graur critique) divide and ClinVar "Conflicting interpretations of pathogenicity" entries.',
    },
  },
  unknown: {
    id: 'unknown',
    tierNumber: 4,
    name: 'Sequenced, Function Unknown',
    shortName: 'Unknown',
    tagline: 'Letters read end-to-end, yet biological role or variant impact is blank',
    color: '#F26444',
    tint: 'rgba(242, 100, 68, 0.17)',
    patternId: 'pattern-unknown',
    legendLabel: 'Terracotta crosshatch — Terra incognita / VUS',
    copy: {
      intuition:
        'We know the exact A, T, C, G spelling—nothing is physically missing from the book anymore—but we still do not know what thousands of these paragraphs do, or whether a rare spelling change in a patient is harmless or harmful.',
      mechanism:
        'Includes ~2,500+ human "Unknome" protein-coding genes with near-zero functional assays, newly closed T2T pericentromeric/acrocentric satellite arrays, and Variants of Uncertain Significance (VUS) lacking functional or segregation evidence.',
      evidence:
        'T2T-CHM13v2.0 closed the final ~8% sequence gap (Nurk et al., Science 2022, PMID:35357919); Rocha et al. (PLoS Biol 2023, PMID:37552676) formalized the neglected "Unknome"; ~47% of ClinVar variants remain VUS.',
    },
  },
};

export const TIER_ORDER = ['verified', 'correlated', 'debated', 'unknown'];

export const GENOME_PROPORTION_MAP = {
  id: 'genome-bp',
  title: '3.055 Billion Base Pairs — What Science Actually Knows About the Human Sequence',
  subtitle: 'Reference: T2T-CHM13v2.0 gapless haploid assembly + GRCh38 annotations',
  segments: [
    {
      tier: 'verified',
      percent: 3.2,
      approxMb: '~98 Mb',
      title: 'Characterized Coding Exons & Proven Switches (~3.2%)',
      breakdown: '1.5% well-characterized protein-coding exons + ~1.7% causally validated promoters, enhancers, essential ncRNAs (rRNA, tRNA, snRNA), and mechanical centromere/telomere anchors.',
      copy: {
        intuition:
          'Only ~3% of your DNA consists of verified protein recipes and proven "on/off" dimmer switches whose rules scientists have directly confirmed.',
        mechanism:
          'Includes ~1.5% coding sequences (CDS) of characterized genes plus ~1.7% functionally dissected cis-regulatory modules, structural telomere (TTAGGG)n arrays, and essential non-coding RNAs.',
        evidence:
          'GENCODE v46 coding CDS (~34 Mb), ENCODE functionally validated cCREs, and T2T centromeric kinetochore-binding HOR arrays (Altemose et al., Science 2022, PMID:35357921).',
      },
      exampleAction: { targetTab: 'atlas', targetLocusId: 'hbb', label: 'Inspect HBB & MCM6 Enhancer' },
    },
    {
      tier: 'correlated',
      percent: 11.8,
      approxMb: '~360 Mb',
      title: 'Conserved & GWAS-Linked Non-Coding Regions (~11.8%)',
      breakdown: '~10.7% mammal-constrained bases (Zoonomia) & ~1.1% replicated non-coding GWAS/eQTL intervals without proven single-base causal mechanism.',
      copy: {
        intuition:
          'Evolution preserved these stretches across whales, bats, and humans, or big population studies link them to heart disease or height—meaning something important happens here, even when the exact mechanism is still under investigation.',
        mechanism:
          'Strong phyloP/PhastCons evolutionary constraint and statistical LD intervals where causal variants are entangled with dozens of co-inherited passenger SNPs.',
        evidence:
          'Zoonomia Consortium (240 placental mammals, PMID:37104599) + NHGRI-EBI GWAS Catalog (>90% of risk variants lie outside protein-coding exons).',
      },
      exampleAction: { targetTab: 'atlas', targetLocusId: '9p21', label: 'Explore 9p21.3 Heart GWAS Locus' },
    },
    {
      tier: 'debated',
      percent: 65.0,
      approxMb: '~1,986 Mb',
      title: 'Repetitive Fossils & Pervasive Transcription Debate (~65.0%)',
      breakdown: '~45% ancient transposable elements (LINE, SINE/Alu, LTR) + ~20% neutrally drifting introns/intergenic space with transient biochemical marks.',
      copy: {
        intuition:
          'Most of our DNA is made of ancient viral/jumping-gene copies and sprawling spacer text. Some bits were repurposed into vital switches (like a viral gene that builds the human placenta!), while scientists still debate how much of the rest is quiet scaffolding versus cellular noise.',
        mechanism:
          'LINE-1 (17%), Alu (11%), ERV/LTR (~8%), and uncharacterized lncRNAs that show RNA Pol II or histone modification occupancy without demonstrated purifying selection or loss-of-function phenotypes.',
        evidence:
          'Central tension between ENCODE biochemical activity definitions (PMID:32728249) and neutral molecular evolution models (Doolittle 2013; Palazzo & Gregory 2014).',
      },
      exampleAction: { targetTab: 'atlas', targetLocusId: 'ervw1', label: 'Explore ERVW-1 & Transposon Debate' },
    },
    {
      tier: 'unknown',
      percent: 20.0,
      approxMb: '~611 Mb',
      title: 'Terra Incognita: Unknome Proteins & Newly Closed T2T Arrays (~20.0%)',
      breakdown: 'Includes ~238 Mb newly sequenced T2T heterochromatin/acrocentric short arms, ~2,500+ poorly characterized "Unknome" protein genes, and unmapped structural variation.',
      copy: {
        intuition:
          'Even after reading the final missing 8% of the human genome in 2022–2023, huge repetitive neighborhoods and over two thousand human protein genes still have almost zero confirmed biological explanations.',
        mechanism:
          'Pericentromeric HSat1–3 arrays, acrocentric rDNA short arms (Chr 13, 14, 15, 21, 22), Chr Y heterochromatic q12, and conserved open reading frames (ORFs) lacking functional biochemical characterization.',
        evidence:
          'T2T-CHM13v2.0 (PMID:35357919), T2T-Y (Rhie et al., Nature 2023, PMID:37612507), and the Human Unknome Database (Rocha et al., PLoS Biol 2023, PMID:37552676).',
      },
      exampleAction: { targetTab: 'atlas', targetLocusId: 'unknome', label: 'Explore C11orf96 & T2T Frontier' },
    },
  ],
};

export const CLINVAR_PROPORTION_MAP = {
  id: 'clinvar-variants',
  title: '3.0M+ Human Clinical Variants (ClinVar) — Why Sequencing a Patient Still Leaves Questions',
  subtitle: 'Distribution of clinical variant classifications across submitted patient DNA tests',
  segments: [
    {
      tier: 'verified',
      percent: 47.0,
      approxLabel: '~18% Pathogenic + ~29% Benign',
      title: 'Verified Clinical Consensus (~47%)',
      copy: {
        intuition:
          'Roughly half of known human DNA spelling variations spotted in clinics have clear proof of either causing disease or being completely harmless.',
        mechanism:
          'Variants meeting ACMG/AMP 2015 multi-evidence thresholds (case-control, segregation, gnomAD frequency cutoffs, or functional assays) with concordant lab submissions.',
        evidence:
          'NCBI ClinVar aggregate release statistics: ~18% Pathogenic/Likely pathogenic and ~29% Benign/Likely benign with consistent criteria.',
      },
      exampleAction: { targetTab: 'inspector', targetQuery: 'rs334', targetMode: 'variant', label: 'Inspect Verified rs334 (HBB)' },
    },
    {
      tier: 'debated',
      percent: 6.0,
      approxLabel: '~6% Conflicting',
      title: 'Conflicting Interpretations (~6%)',
      copy: {
        intuition:
          'For roughly 1 in 16 clinical variants, reputable genetic testing laboratories genuinely disagree—one calls it harmless, another calls it uncertain or risky.',
        mechanism:
          'Discordant weighting of in-silico predictions, low-penetrance alleles, or incomplete population ancestry representation across diagnostic submitters.',
        evidence:
          'ClinVar review status: "criteria provided, conflicting interpretations" (e.g., BRCA1 rs587781737).',
      },
      exampleAction: { targetTab: 'inspector', targetQuery: 'rs587781737', targetMode: 'variant', label: 'Inspect Conflicting rs587781737' },
    },
    {
      tier: 'unknown',
      percent: 47.0,
      approxLabel: '~47% VUS',
      title: 'Variants of Uncertain Significance — VUS (~47%)',
      copy: {
        intuition:
          'Nearly half of all clinical DNA variants reported in databases today carry a scientifically honest shrug: "We see this rare change in your DNA, and we do not yet know if it does anything."',
        mechanism:
          'Rare missense, splice-region, or UTR substitutions lacking multiplexed assays of variant effect (MAVEs), deep family segregation, or diverse biobank frequencies.',
        evidence:
          'ClinVar VUS burden (~1.4M+ entries); even in the intensely studied BRCA1 gene, >4,800 variants remain VUS (check live counts in Inspector!).',
      },
      exampleAction: { targetTab: 'inspector', targetQuery: 'rs587781623', targetMode: 'variant', label: 'Inspect BRCA1 VUS rs587781623' },
    },
  ],
};

export const MYTH_VS_REALITY = [
  {
    id: 'myth-junk',
    myth: '"98.5% of human DNA is useless junk left over from evolution."',
    reality: 'Roughly 98.5% does NOT code for proteins, yet ~8–15% is evolutionarily constrained wiring—and scientists actively debate how much of the remaining ~85% is vital 3D spacing, evolutionary raw material, or neutral noise.',
    tier: 'debated',
    citation: 'ENCODE3 (PMID:32728249) vs. Zoonomia (PMID:37104599)',
  },
  {
    id: 'myth-one-gene',
    myth: '"There is a single gene for height, intelligence, or heart disease."',
    reality: 'Rare conditions like sickle cell (HBB) follow single-gene Mendelian rules, but height, blood pressure, and common diseases are shaped by thousands of tiny non-coding dimmer switches interacting with environment.',
    tier: 'correlated',
    citation: 'Yengo et al. Nature 2022 (12,111 independent height SNPs)',
  },
  {
    id: 'myth-cells',
    myth: '"Eye cells, brain cells, and heart cells must carry different DNA."',
    reality: 'Nearly every cell in your body carries the exact same 6.1-billion-letter DNA book. Cells differ because chemical bookmarks leave needed chapters open and lock unused ones away.',
    tier: 'verified',
    citation: 'Roadmap Epigenomics Consortium (Nature 2015, PMID:25693563)',
  },
  {
    id: 'myth-2003-done',
    myth: '"The Human Genome Project finished decoding everything about our DNA in 2003."',
    reality: 'The 2003 draft left ~8% of repetitive DNA physically unsequenced until the 2022–2023 T2T-CHM13/Y assemblies—and reading letters never automatically tells us what those letters do.',
    tier: 'unknown',
    citation: 'Nurk et al. Science 2022 (T2T-CHM13, PMID:35357919)',
  },
  {
    id: 'myth-vus',
    myth: '"If a genetic test spots a mutation in a cancer gene like BRCA1, doctors always know if it causes cancer."',
    reality: 'Nearly half of cataloged human clinical variants—including >4,800 variants in BRCA1 alone—are Variants of Uncertain Significance (VUS) where current science cannot responsibly claim pathogenic or benign status.',
    tier: 'unknown',
    citation: 'NCBI ClinVar & ACMG/AMP Guidelines (PMID:25741868)',
  },
];
