export const STORY_CHAPTERS = [
  {
    id: 'story-chap-1',
    number: 1,
    scene: 'nucleus',
    scaleBadge: '10 µm · Inside One Living Cell Nucleus',
    hintText: 'Drag 360° to orbit nucleus · Click any glowing gene star',
    kicker: 'Chapter 01 · Cell Fate & The Unknome',
    title: 'One Book, 200 Identities — & 2,500 Mystery Chapters',
    tier: 'verified',
    narrative: {
      intuition:
        'An eye cell and a heart cell carry the exact same 6.1-billion-letter DNA book. How do they look and behave completely differently? Epigenetic bookmarks keep only the relevant chapters open in the bright center of the nucleus while locking unused chapters tight against the outer wall. Yet look at the pulsing terracotta “?” stars—even after reading the whole genome, over 2,500 human protein genes still have no known biological job!',
      mechanism:
        'Euchromatin territories (H3K27ac / Pol II hubs) localize toward the transcriptionally active nuclear interior, shedding mRNA transcripts, while lineage-inappropriate genes condense into H3K9me3/lamina-associated heterochromatin. Meanwhile, “Unknome” proteins like TMEM254 and C11orf96 are actively transcribed across human tissues without verified enzymatic substrates or physiological roles.',
      evidence:
        'Roadmap Epigenomics Consortium (Nature 2015, PMID:25693563) established identical genomic DNA with tissue-specific chromatin states across 111 human tissues; Rocha et al. (PLoS Biol 2023, PMID:37552676) cataloged ~2,500 understudied human Unknome genes.',
    },
    missionPrompt:
      'Explore the 3D Nucleus: Switch the cell type below OR click a pulsing terracotta “?” Unknome star inside the 3D nucleus.',
    discoveryReveal: {
      title: 'Discovery Unlocked: Epigenetics Is Verified — Yet Thousands of Genes Stay Dark',
      body: 'Switching from an eye photoreceptor to a heart cell flips RHO off and MYH7 on without changing a single DNA letter. Yet in every cell type, Unknome genes like TMEM254 and C11orf96 sit actively transcribed while science still asks what they actually do.',
      tier: 'unknown',
    },
  },
  {
    id: 'story-chap-2',
    number: 2,
    scene: 'karyotype3d',
    scaleBadge: '5 µm · 24 T2T Human Chromosomes',
    hintText: 'Drag to orbit the 24-chromosome ring · Click any chromosome rod',
    kicker: 'Chapter 02 · The Gapless Map & The 97% Plot Twist',
    title: '24 Monuments & The 97% Plot Twist',
    tier: 'correlated',
    narrative: {
      intuition:
        'Inside your nucleus, those 6.1 billion DNA letters are packed onto 23 pairs of chromosomes (shown here as the 24 distinct human types: 1–22, X, and Y). In 2022–2023, scientists finally read the final missing 8% of repetitive letters from tip to tip. Turn on “Knowledge X-Ray” in the top-right corner of the 3D window to reveal the shock: only ~3.2% of our chromosome length consists of verified protein recipes and proven switches!',
      mechanism:
        'T2T-CHM13v2.0 and T2T-Y closed ~238 Mb of pericentromeric satellite arrays, acrocentric rDNA short arms (Chr 13, 14, 15, 21, 22), and the 30 Mb Chr Yq12 heterochromatic block. Yet coding exons occupy ~1.5% and validated switches ~1.7%, leaving ~11.8% statistically correlated (Zoonomia/GWAS), ~65% under active debate (transposon fossils vs. neutral noise), and ~20% functionally unmapped.',
      evidence:
        'Nurk et al., Science 2022 (PMID:35357919); Rhie et al., Nature 2023 T2T-Y (PMID:37612507); Zoonomia 240-mammal constraint (PMID:37104599); ENCODE3 (PMID:32728249).',
    },
    missionPrompt:
      'Turn ON “Knowledge X-Ray” in the 3D viewport and click Chromosome Y or Chromosome 9 to inspect where the unknown frontiers cluster.',
    discoveryReveal: {
      title: 'Discovery Unlocked: Sequencing Every Letter Did Not Decode Every Meaning',
      body: 'Over half of Chromosome Y (~30.2 Mb of repetitive Yq12) was literal blank gaps until 2023—and its physiological role remains unknown. Finishing the spelling of DNA was just Step 1; understanding the non-coding and repetitive 97% is modern biology’s great adventure.',
      tier: 'unknown',
    },
  },
  {
    id: 'story-chap-3',
    number: 3,
    scene: 'chromatin3d',
    scaleBadge: '30 nm · 3D Chromatin Origami & Cohesin Loop',
    hintText: 'Click the 3D Enhancer, Cohesin Ring, or Promoter directly',
    kicker: 'Chapter 03 · 3D Folding & Non-Coding Switches',
    title: 'DNA Origami: Switches a Million Letters Away',
    tier: 'verified',
    narrative: {
      intuition:
        'If DNA acted like a rigid straight ruler, how could a tiny switch hidden 1,000,000 letters away turn a gene on or off? Inside a living cell, ring-shaped cohesin molecules reel DNA into 3D origami loops so distant “dimmer switches” physically kiss their target genes! That is also how a single non-coding letter change inside a neighboring gene keeps adult milk digestion (LCT) switched ON.',
      mechanism:
        'Cohesin extrudes chromatin until halted by convergent CTCF insulator motifs, forming Topologically Associating Domains (TADs). Histone H3K27ac opens enhancers (such as the 1 Mb SHH ZRS limb enhancer or MCM6 Intron 13 -13910*T OCT-1 motif), while promoter CpG methylation recruits repressive complexes that compact nucleosomes and silence RNA Pol II.',
      evidence:
        'Lettice et al., Hum Mol Genet 2003 (PMID:12837695); Enattah et al., Nat Genet 2002 (PMID:11788828); Hi-C 3D chromatin loop extrusion proofs.',
    },
    missionPrompt:
      'Break the 3D Cohesin Loop (click the blue ring or button below) OR flip the Adult Lactase Enhancer switch to watch transcription respond in 3D.',
    discoveryReveal: {
      title: 'Discovery Unlocked: Traits Often Live Outside Protein Genes in 3D Space',
      body: 'Over 90% of statistical GWAS disease signals sit outside protein-coding genes inside this 3D folding origami. Proving which distant loop touches which target gene in which cell type is why so many GWAS clues remain Tier 2 Correlations rather than solved mechanisms.',
      tier: 'correlated',
    },
  },
  {
    id: 'story-chap-4',
    number: 4,
    scene: 'helix3d',
    scaleBadge: '0.34 nm · Double Helix & Polypeptide Chain',
    hintText: 'Click any glowing base-pair rung in 3D to mutate it',
    kicker: 'Chapter 04 · The Genetic Code & Clinical Humility',
    title: 'One Letter Out of Six Billion — Certainty vs. VUS',
    tier: 'unknown',
    narrative: {
      intuition:
        'Zoom all the way down to the iconic double helix—plus the amino acid chain being built beside it. Changing ONE letter in hemoglobin (rs334) swaps Glutamate for Valine, making red blood cells sickle (100% verified!). Yet run the BRCA1 experiment below: even when we know the exact amino acid swap, doctors often CANNOT tell if a rare patient mutation causes cancer or is harmless!',
      mechanism:
        'Watson-Crick pairing (A=T 2 H-bonds, G≡C 3 H-bonds) and triplet codon translation are strictly deterministic: frameshift indels and canonical GT–AG splice breaks reliably trigger premature stop codons and Nonsense-Mediated Decay. However, translating DNA → amino acid does NOT automatically solve 3D protein stability or clinical penetrance.',
      evidence:
        'Pauling/Ingram 1957 (HBB Glu6Val); Nirenberg/Khorana genetic code (1961–66); ACMG/AMP ClinVar 2015 framework (PMID:25741868) showing ~47% of cataloged clinical variants remain Variants of Uncertain Significance (VUS).',
    },
    missionPrompt:
      'Click any 3D base-pair rung on the helix OR test the “BRCA1 Clinical Mystery (VUS)” button to compare verified certainty with honest uncertainty.',
    discoveryReveal: {
      title: 'Discovery Unlocked: The Genetic Code Is Solved — Disease Prediction Is Not Always',
      body: 'Science predicts the codon change with 100% certainty—yet ~47% of all human clinical variants in ClinVar remain Variants of Uncertain Significance (VUS). Honest genomics draws a bright line between what letters prove and what requires real human evidence.',
      tier: 'unknown',
    },
  },
  {
    id: 'story-chap-5',
    number: 5,
    scene: 'frontier3d',
    scaleBadge: '3.055 Gb Genome · 3.0M+ Clinical Variants',
    hintText: 'Orbit the Dual Frontier Globe · Click any 3D epistemic anchor orb',
    kicker: 'Chapter 05 · Your Turn to Explore',
    title: 'Step Onto the Frontier Yourself',
    tier: 'verified',
    narrative: {
      intuition:
        'This 3D globe unites everything you just discovered: the inner sphere represents all 3.055 billion letters of the human genome (mostly debated or unmapped outside the 3.2% verified core), while the tilted outer ring represents 3.0+ million clinical patient variants in ClinVar—almost half of which are still VUS mysteries. Now the tools are yours.',
      mechanism:
        'Continue into the 3D Mutation Lab to engineer custom edits & splicing disruptions, browse all 24 T2T chromosomes and curated loci in the Full Genome Atlas, or query live Ensembl GRCh38, MyGene, and ClinVar APIs in the Inspector.',
      evidence:
        'Live integration across rest.ensembl.org, myvariant.info (ClinVar/gnomAD/CADD), and mygene.info (NCBI RefSeq/KEGG), anchored to T2T-CHM13v2.0.',
    },
    missionPrompt:
      'Click any 3D tier orb on the Frontier Globe OR launch one of the open research tools below to investigate real human genes and variants.',
    discoveryReveal: {
      title: 'Journey Complete — You Now See DNA Like a Modern Genomicist',
      body: 'You understand why 1960s textbook cartoons fall short: DNA is an epigenetic 3D origami system where verified molecular rules sit right beside vast uncharted frontiers.',
      tier: 'verified',
    },
  },
];
