export const CELL_IDENTITY_MATRIX = {
  intro: {
    intuition:
      'Every specialized cell in your body carries the exact same 6.1-billion-letter DNA handbook. Cells look and act completely different because epigenetic locks keep irrelevant chapters shut while leaving only that cell’s working chapters open.',
    mechanism:
      'Cell identity is maintained by chromatin accessibility (open euchromatin marked by H3K27ac/H3K4me3 vs. compacted heterochromatin marked by H3K9me3/H3K27me3 and CpG methylation) plus lineage-specific transcription factors.',
    evidence:
      'Roadmap Epigenomics Consortium profiled 111 primary human tissues/cells (Nature 2015, PMID:25693563); single-cell ATAC-seq + RNA-seq atlases directly verify shared DNA sequence with cell-type chromatin switching.',
  },
  cells: [
    {
      id: 'photoreceptor',
      name: 'Retinal Rod Photoreceptor',
      organ: 'Eye (Retina)',
      role: 'Converts single photons into electrical signals via light-sensitive opsin disks.',
      genomeCopyNote: '100% identical nuclear DNA sequence (~6.1 Gb diploid)',
      chromatinStates: {
        RHO: { status: 'open', label: 'Open Euchromatin · H3K27ac HIGH', output: 'High transcription (Rhodopsin)' },
        MYH7: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        DRD2: { status: 'locked', label: 'Polycomb Repressed · H3K27me3', output: 'Silenced (0%)' },
        HBB: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', output: 'Active (Cytoskeleton)' },
        TMEM254: { status: 'unknown', label: 'Moderately Accessible · Unknome', output: 'Expressed — biological role unknown' },
      },
    },
    {
      id: 'cardiomyocyte',
      name: 'Ventricular Cardiomyocyte',
      organ: 'Heart',
      role: 'Rhythmically contracts across an entire human lifetime using specialized myosin motors.',
      genomeCopyNote: '100% identical nuclear DNA sequence (~6.1 Gb diploid)',
      chromatinStates: {
        RHO: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        MYH7: { status: 'open', label: 'Open Euchromatin · Super-Enhancer ACTIVE', output: 'High transcription (β-Myosin)' },
        DRD2: { status: 'locked', label: 'Polycomb Repressed · LOCKED', output: 'Silenced (0%)' },
        HBB: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', output: 'Active (Cytoskeleton)' },
        TMEM254: { status: 'unknown', label: 'Low-Level Accessible · Unknome', output: 'Expressed — biological role unknown' },
      },
    },
    {
      id: 'neuron',
      name: 'Dopaminergic Neuron',
      organ: 'Brain (Substantia Nigra)',
      role: 'Releases dopamine across synapses to coordinate movement, reward, and learning.',
      genomeCopyNote: '100% identical nuclear DNA sequence (~6.1 Gb diploid)',
      chromatinStates: {
        RHO: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        MYH7: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        DRD2: { status: 'open', label: 'Open Euchromatin · H3K27ac HIGH', output: 'High transcription (D2 Receptor)' },
        HBB: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', output: 'Active (Cytoskeleton)' },
        TMEM254: { status: 'unknown', label: 'Open Promoter · Unknome', output: 'Expressed — biological role unknown' },
      },
    },
    {
      id: 'erythroblast',
      name: 'Bone Marrow Erythroblast',
      organ: 'Bone Marrow (Red Blood Precursor)',
      role: 'Synthesizes massive quantities of hemoglobin via the β-globin LCR loop before ejecting its nucleus.',
      genomeCopyNote: '100% identical nuclear DNA sequence (prior to terminal enucleation)',
      chromatinStates: {
        RHO: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        MYH7: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', output: 'Silenced (0%)' },
        DRD2: { status: 'locked', label: 'Polycomb Repressed · LOCKED', output: 'Silenced (0%)' },
        HBB: { status: 'open', label: '3D LCR Loop Active · H3K27ac HIGH', output: 'Massive transcription (β-Globin)' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', output: 'Active (Cytoskeleton)' },
        TMEM254: { status: 'unknown', label: 'Uncharacterized Chromatin State', output: 'Role in red cell maturation unstudied' },
      },
    },
  ],
  genes: [
    { symbol: 'RHO', chromosome: 'Chr 3', tier: 'verified', title: 'Rhodopsin (Photoreceptor pigment)' },
    { symbol: 'MYH7', chromosome: 'Chr 14', tier: 'verified', title: 'Cardiac β-Myosin Heavy Chain' },
    { symbol: 'DRD2', chromosome: 'Chr 11', tier: 'verified', title: 'Dopamine Receptor D2' },
    { symbol: 'HBB', chromosome: 'Chr 11', tier: 'verified', title: 'Hemoglobin Subunit Beta' },
    { symbol: 'ACTB', chromosome: 'Chr 7', tier: 'verified', title: 'Beta-Actin (Housekeeping protein)' },
    { symbol: 'TMEM254', chromosome: 'Chr 10', tier: 'unknown', title: 'Transmembrane Protein 254 (Unknome)' },
  ],
};

export const CURATED_LOCI = [
  {
    id: 'hbb',
    symbol: 'HBB',
    name: 'Hemoglobin Subunit Beta & LCR 3D Loop',
    coords: 'chr11:5,225,464–5,229,395 (GRCh38)',
    tier: 'verified',
    category: 'Verified Mendelian Gene + Long-Range Control',
    inspectorQuery: 'HBB',
    inspectorMode: 'gene',
    sandboxTemplateId: 'hbb',
    summary: {
      intuition:
        'A compact 3-chapter protein recipe (Exons 1, 2, 3) interrupted by two non-coding spacers (Introns 1 and 2). A powerful dimmer switch ~50,000 letters upstream bends through 3D space to crank HBB up exclusively inside red blood precursor cells.',
      mechanism:
        'Contains 3 coding exons and 2 introns spliced via canonical GU–AG spliceosome recognition. Regulated by the upstream Locus Control Region (LCR) super-enhancer via LDB1/GATA1/CTCF chromatin looping. A single A>T transversion at c.20 (rs334) swaps polar Glu6 for hydrophobic Val6, triggering deoxyhemoglobin S fiber polymerization.',
      evidence:
        'First human disease solved at atomic amino acid resolution (Pauling et al. 1949; Ingram 1957); ClinVar Pathogenic 3★–4★ review status for rs334; ENCODE/Capture-C verified LCR chromatin looping.',
    },
    tracks: [
      { id: 'lcr', label: 'LCR Enhancer (-50 kb)', kind: 'enhancer', tier: 'verified', x: 4, w: 14, detail: 'Binds GATA1/TAL1 and physically loops 50 kb to touch the HBB promoter in erythroblasts.' },
      { id: 'prom', label: 'HBB Promoter', kind: 'promoter', tier: 'verified', x: 24, w: 10, detail: 'Contains conserved TATA and CACCC boxes recruiting RNA Pol II.' },
      { id: 'ex1', label: 'Exon 1 (rs334)', kind: 'exon', tier: 'verified', x: 35, w: 14, detail: 'Encodes amino acids 1–30; codon 6/7 GAG>GTG causes Sickle Cell Disease.' },
      { id: 'in1', label: 'Intron 1', kind: 'intron', tier: 'verified', x: 49, w: 11, detail: '130 bp spacer spliced out cleanly; GT/AG boundary mutations cause β-thalassemia.' },
      { id: 'ex2', label: 'Exon 2', kind: 'exon', tier: 'verified', x: 60, w: 18, detail: 'Encodes heme-pocket residues critical for oxygen binding.' },
      { id: 'in2', label: 'Intron 2', kind: 'intron', tier: 'debated', x: 78, w: 10, detail: '850 bp intron; splice boundaries are verified, internal base drift is largely neutral.' },
      { id: 'ex3', label: 'Exon 3', kind: 'exon', tier: 'verified', x: 88, w: 9, detail: 'Final coding segment + 3\' UTR poly-A signal.' },
    ],
    mythReality: {
      myth: 'A mutation in an intron never causes disease because introns are cut out anyway.',
      reality: 'Changing the canonical GT or AG splice flags at intron borders causes β-thalassemia by tricking the spliceosome into skipping exons or keeping dead-end intron sequence.',
    },
  },
  {
    id: 'mcm6-lct',
    symbol: 'MCM6 / LCT',
    name: 'Lactase Persistence Non-Coding Switch (rs4988235)',
    coords: 'chr2:135,851,076 (MCM6 Intron 13 -> LCT Promoter)',
    tier: 'verified',
    category: 'Verified Non-Coding Enhancer',
    inspectorQuery: 'rs4988235',
    inspectorMode: 'variant',
    sandboxTemplateId: 'mcm6-lct',
    summary: {
      intuition:
        'Normally humans switch off the milk-digesting LCT gene after infancy. A single non-coding letter swap (C->T) hidden inside an intron of a completely unrelated neighboring gene (MCM6) creates a new docking pad that keeps the LCT milk-enzyme switch ON into adulthood.',
      mechanism:
        'rs4988235 (-13910 C>T) sits inside Intron 13 of MCM6, 13.9 kb upstream of the LCT promoter. The T allele generates a high-affinity binding motif for transcription factor OCT-1 (POU2F1), preventing post-weaning epigenetic methylation and sustaining lactase expression in intestinal enterocytes.',
      evidence:
        'Enattah et al., Nature Genetics 2002 (PMID:11788828); Lewinsky et al., Hum Mol Genet 2005 (electrophoretic mobility shift & reporter assays proving OCT-1 binding); independent convergent mutations exist in East Africa (-13907*G, -14010*C).',
    },
    tracks: [
      { id: 'lct-ex', label: 'LCT Coding Exons', kind: 'exon', tier: 'verified', x: 6, w: 26, detail: 'Identical protein sequence in both lactose-tolerant and lactose-intolerant people!' },
      { id: 'lct-prom', label: 'LCT Promoter', kind: 'promoter', tier: 'verified', x: 34, w: 12, detail: 'Silenced via CpG methylation after childhood unless rescued by an active upstream enhancer.' },
      { id: 'mcm-gap', label: 'MCM6 Exons 14–17', kind: 'intron', tier: 'verified', x: 48, w: 22, detail: 'Unrelated DNA replication helicase gene whose body physically hosts another gene’s enhancer.' },
      { id: 'rs4988235', label: 'Intron 13: -13910 C>T', kind: 'enhancer', tier: 'verified', x: 72, w: 22, detail: 'Non-coding switch rs4988235: T allele binds OCT-1 and keeps LCT active in adults.' },
    ],
    mythReality: {
      myth: 'Traits come from mutations inside the protein-coding gene for that trait.',
      reality: 'Lactase-persistent adults have the exact same LCT protein recipe; the evolutionarily selected difference sits 14,000 bp away inside a neighboring gene’s intron.',
    },
  },
  {
    id: 'shh-zrs',
    symbol: 'SHH / ZRS',
    name: '1-Megabase 3D Chromatin Loop (Limb Enhancer)',
    coords: 'chr7:155,799,986 – 156,791,600 (1,000,000 bp span)',
    tier: 'verified',
    category: 'Verified 3D Topological Architecture',
    inspectorQuery: 'SHH',
    inspectorMode: 'gene',
    sandboxTemplateId: 'hbb',
    summary: {
      intuition:
        'DNA does not act like a straight clothesline inside your nucleus—it folds into origami loops. The dimmer switch that tells an embryo’s hand where to grow a thumb sits 1 MILLION letters away from the SHH gene, buried inside a totally different gene (LMBR1), touching SHH only in 3D space.',
      mechanism:
        'CTCF insulator proteins and ring-shaped cohesin complexes extrude DNA into a Topologically Associating Domain (TAD), bringing the ZRS enhancer (LMBR1 intron 5) directly against the SHH promoter. Single point mutations inside ZRS cause preaxial polydactyly (extra digits) while leaving the SHH protein sequence untouched.',
      evidence:
        'Lettice et al., Hum Mol Genet 2003 (PMID:12837695); Williamson et al., Nature Genetics 2016; 3D Hi-C and CRISPR inversion experiments deleting CTCF boundaries.',
    },
    tracks: [
      { id: 'ctcf1', label: 'CTCF Anchor L', kind: 'insulator', tier: 'verified', x: 5, w: 8, detail: 'Convergent CTCF motif anchoring the left wall of the SHH TAD.' },
      { id: 'shh-gene', label: 'SHH Gene', kind: 'exon', tier: 'verified', x: 15, w: 16, detail: 'Sonic Hedgehog developmental morphogen gene.' },
      { id: 'desert', label: '850 kb Intergenic Space', kind: 'intron', tier: 'debated', x: 33, w: 36, detail: 'Vast intervening stretch looped out of the way in 3D space; exact role of every sub-base debated.' },
      { id: 'zrs', label: 'ZRS Limb Enhancer (in LMBR1)', kind: 'enhancer', tier: 'verified', x: 71, w: 17, detail: '1 Mb distant enhancer inside LMBR1 intron 5; single-base swaps cause extra fingers.' },
      { id: 'ctcf2', label: 'CTCF Anchor R', kind: 'insulator', tier: 'verified', x: 90, w: 7, detail: 'Right TAD boundary keeping ZRS from accidentally activating outside genes.' },
    ],
    mythReality: {
      myth: 'Nearby DNA controls nearby genes, and distant DNA cannot touch a gene.',
      reality: 'Cohesin loop extrusion brings enhancers ~1,000,000 base pairs away into direct physical contact with target promoters—while TAD borders block unintended neighbors.',
    },
  },
  {
    id: 'brca1',
    symbol: 'BRCA1',
    name: 'BRCA1 DNA Repair — Verified Science Meets the VUS Cliff',
    coords: 'chr17:43,044,295–43,170,245 (GRCh38)',
    tier: 'unknown',
    category: 'Verified Gene / Massive Clinical Unknown (VUS)',
    inspectorQuery: 'BRCA1',
    inspectorMode: 'gene',
    sandboxTemplateId: 'brca1',
    summary: {
      intuition:
        'Even in the most intensely studied human cancer-susceptibility gene on Earth, over 4,800 rare spelling variants found in real patients remain Variants of Uncertain Significance (VUS)—and ~1,800 more have conflicting lab verdicts.',
      mechanism:
        'BRCA1 encodes a 1,863-aa E3 ubiquitin ligase scaffold vital for homologous recombination repair of double-strand DNA breaks. While frameshifts, nonsense mutations, and RING/BRCT domain disruptions are causally pathogenic, thousands of missense substitutions across its long disordered central exons lack functional confirmation.',
      evidence:
        'ClinVar live database (>3,900 Pathogenic, >4,700 Benign, >4,800 VUS, >1,800 Conflicting); Findlay et al., Nature 2018 saturation genome editing (PMID:30209399) resolved RING/BRCT domains, leaving vast central regions unassayed.',
    },
    tracks: [
      { id: 'ring', label: 'RING Domain Exons 2–6', kind: 'exon', tier: 'verified', x: 6, w: 16, detail: 'Saturation genome editing mapped ~2,000 RING variants functionally.' },
      { id: 'central', label: 'Exon 11 Disordered Region (VUS Hotspot)', kind: 'exon', tier: 'unknown', x: 24, w: 38, detail: 'Massive 3.4 kb exon packing thousands of clinical VUS and conflicting lab calls.' },
      { id: 'coiled', label: 'Coiled-Coil Domain', kind: 'exon', tier: 'debated', x: 64, w: 14, detail: 'PALB2 interaction zone with mixed single-submitter/conflicting variants.' },
      { id: 'brct', label: 'BRCT Domain Exons 16–24', kind: 'exon', tier: 'verified', x: 80, w: 16, detail: 'Phosphopeptide-binding DNA repair hub; loss causes homologous recombination deficiency.' },
    ],
    mythReality: {
      myth: 'For famous medical genes like BRCA1, genetic tests give a crisp yes/no answer for every mutation.',
      reality: 'Live ClinVar counts show more VUS (>4,800) in BRCA1 than confirmed pathogenic variants (~3,900). Honest genetics refuses to guess when evidence is missing.',
    },
  },
  {
    id: '9p21',
    symbol: '9p21.3 / ANRIL',
    name: '9p21.3 Coronary Artery Risk Locus (rs1333049)',
    coords: 'chr9:21,967,752–22,125,504 (GRCh38)',
    tier: 'correlated',
    category: 'Statistical Correlation Without Full Causal Proof',
    inspectorQuery: 'rs1333049',
    inspectorMode: 'variant',
    sandboxTemplateId: 'hbb',
    summary: {
      intuition:
        'One of the strongest statistical clues for heart disease in human populations sits in a stretch of DNA with zero protein recipes. We are certain the signal is real across millions of people, yet scientists still disagree on which exact letters and pathways drive the disease.',
      mechanism:
        'Contains ~58 kb linkage disequilibrium (LD) block overlapping non-coding RNA CDKN2B-AS1 (ANRIL) enhancers ~100 kb downstream of CDKN2A/CDKN2B tumor suppressors. Multiple co-inherited SNPs (rs1333049, rs10757278) correlate at p < 1e-50 with coronary artery disease, potentially altering vascular smooth muscle proliferation.',
      evidence:
        'Helgadottir et al. / McPherson et al., Science 2007 (PMID:17478681, PMID:17478679); Lo Sardo et al., Cell 2018 (iPSC haplotype deletion, PMID:30528431) — yet causal individual SNP prioritization and therapeutic mechanism remain active research.',
    },
    tracks: [
      { id: 'cdkn2a', label: 'CDKN2A/B Genes', kind: 'exon', tier: 'verified', x: 8, w: 20, detail: 'Cell-cycle inhibitors >100 kb away from the risk haplotype.' },
      { id: 'anril', label: 'CDKN2B-AS1 (ANRIL) lncRNA', kind: 'intron', tier: 'debated', x: 32, w: 26, detail: 'Long non-coding RNA isoforms whose vascular roles remain actively debated.' },
      { id: 'ldblock', label: '58 kb GWAS LD Block (rs1333049)', kind: 'gwas', tier: 'correlated', x: 60, w: 34, detail: 'Dozens of tightly linked SNPs travel together; GWAS confirms risk (p < 1e-50), causality remains tangled.' },
    ],
    mythReality: {
      myth: 'A GWAS "heart disease gene" headline means scientists found the exact faulty switch and know how it works.',
      reality: 'Over 90% of GWAS hits sit in non-coding LD blocks where dozens of SNPs co-travel. Finding a statistical signpost is only step one of proving mechanism.',
    },
  },
  {
    id: 'ervw1',
    symbol: 'ERVW-1 & Retrotransposons',
    name: 'Syncytin-1 Viral Co-option vs. Active Transposon Debate',
    coords: 'chr7:92,468,380–92,477,946 (GRCh38)',
    tier: 'debated',
    category: 'Active Debate: Evolutionary Co-option vs. Neutral Repeats',
    inspectorQuery: 'ERVW-1',
    inspectorMode: 'gene',
    sandboxTemplateId: 'hbb',
    summary: {
      intuition:
        'Nearly half of your DNA consists of weathered fossils of ancient jumping genes and retroviruses. A tiny fraction got domesticated into essential tools—like ERVW-1, a captured viral gene humans need to fuse placenta cells! Meanwhile, scientists fiercely debate whether most remaining copies do subtle jobs or simply drift quietly.',
      mechanism:
        'ERVW-1 preserves an endogenous retrovirus envelope ORF (HERV-W, integrated ~25–40 Mya in primate ancestors) encoding Syncytin-1, which mediates trophoblast cell fusion in the placenta. Surrounding LINE-1, Alu, and LTR retrotransposons account for ~45% of human DNA and exhibit widespread ENCODE chromatin transcription despite weak purifying selection.',
      evidence:
        'Mi et al., Nature 2000 (PMID:10696747) verified Syncytin-1 fusogenic role; contrast with ENCODE3 (PMID:32728249) vs. Palazzo & Gregory 2014 / Graur 2017 debates over repetitive genome functionality.',
    },
    tracks: [
      { id: 'line1', label: 'LINE-1 Retrotransposon Fossils', kind: 'repeat', tier: 'debated', x: 5, w: 28, detail: '17% of human DNA consists of LINE-1 copies; most are truncated and mutationally inactive.' },
      { id: 'ervw1-orf', label: 'ERVW-1 (Syncytin-1 Viral ORF)', kind: 'exon', tier: 'verified', x: 35, w: 22, detail: 'Domesticated retroviral envelope protein essential for human placental fusion.' },
      { id: 'alu', label: 'Alu / SINE Clusters', kind: 'repeat', tier: 'debated', x: 59, w: 36, detail: '>1 million Alu copies (~11% of genome); occasional exonization/enhancer exaptation vs. neutral passengers.' },
    ],
    mythReality: {
      myth: 'Either all repetitive DNA is 100% useless garbage, OR all 80% of biochemically touched DNA is finely tuned circuitry.',
      reality: 'Both extremes fail evidence: transposons are mostly neutral fossils, yet evolution repeatedly scavenged viral pieces (like ERVW-1 and immune enhancers) for vital jobs.',
    },
  },
  {
    id: 'unknome',
    symbol: 'C11orf96 & TMEM254',
    name: 'The Human "Unknome" & T2T Acrocentric Short Arms',
    coords: 'chr11:43,919,820 / chr10:80,086,251 / chr14p12',
    tier: 'unknown',
    category: 'Sequenced End-to-End, Biological Function Unknown',
    inspectorQuery: 'C11orf96',
    inspectorMode: 'gene',
    sandboxTemplateId: 'tmem254',
    summary: {
      intuition:
        'Scientists have now read every single letter of human DNA from tip to tip—yet over 2,500 human protein-coding genes (like C11orf96 and TMEM254) remain near-total mysteries, named only by their chromosome street address because nobody knows their primary job.',
      mechanism:
        'C11orf96 and TMEM254 are conserved across mammals, carry active promoters, and transcribe spliced mRNAs across human tissues (GTEx), yet lack confirmed biochemical substrates, interacting partners, or clinical phenotypes. Alongside them, T2T-CHM13 newly closed ~238 Mb of pericentromeric HSat and acrocentric short-arm repeats whose physiological variation remains largely uncharacterized.',
      evidence:
        'Rocha et al., PLoS Biology 2023 "Functional characterization of the Unknome" (PMID:37552676) & Nurk et al., Science 2022 T2T-CHM13 (PMID:35357919).',
    },
    tracks: [
      { id: 'unk-prom', label: 'Active Human Promoter', kind: 'promoter', tier: 'correlated', x: 6, w: 14, detail: 'Confirmed active transcription across tissues in GTEx RNA-seq.' },
      { id: 'c11orf96', label: 'C11orf96 Coding Sequence', kind: 'unknome', tier: 'unknown', x: 22, w: 28, detail: 'Conserved protein-coding ORF with almost zero experimentally verified function.' },
      { id: 'tmem254', label: 'TMEM254 Membrane ORF', kind: 'unknome', tier: 'unknown', x: 52, w: 22, detail: 'Predicted transmembrane helix protein; phenotype and substrate unknown.' },
      { id: 't2t-sat', label: 'T2T Satellite Repeats', kind: 'repeat', tier: 'unknown', x: 76, w: 19, detail: 'Letters resolved in 2022–2023; clinical & somatic repeat variation unmapped.' },
    ],
    mythReality: {
      myth: 'Once we know the DNA sequence of a gene, we know what protein it builds and what that protein does in the body.',
      reality: 'The genetic code translates letters into amino acids—but predicting 3D function, binding partners, and disease consequences in a living cell fails for thousands of Unknome genes.',
    },
  },
];

export const SANDBOX_TEMPLATES = {
  hbb: {
    id: 'hbb',
    geneSymbol: 'HBB',
    title: 'HBB (β-Globin) — Verified Coding, Splice & Enhancer Model',
    tier: 'verified',
    defaultSwitches: {
      promoterMethylated: false,
      enhancerActive: true,
      ctcfLoopIntact: true,
    },
    enhancerNote: 'LCR Enhancer (-50 kb) looping to HBB promoter in erythroid cells',
    exon1: 'ATGGTGCATCTGACTCCTGAGGAGAAGTCT', // 30 bp -> M V H L T P E E K S
    intron1: 'GTTGGTATCTAAGTTACAAG',          // 20 bp -> GT...AG, internal TAA stop if retained!
    exon2: 'GCCGTTACTGCCCTGTGGGGC',           // 21 bp -> A V T A L W G
    codonOffsetNote: 'HGVS numbers Met1 as codon 1 (Glu7Val); mature hemoglobin cleaves Met1 so classic medicine calls it Glu6Val.',
  },
  brca1: {
    id: 'brca1',
    geneSymbol: 'BRCA1',
    title: 'BRCA1 Central Exon 11 — Verified Repair Gene + VUS Uncertainty',
    tier: 'unknown',
    defaultSwitches: {
      promoterMethylated: false,
      enhancerActive: true,
      ctcfLoopIntact: true,
    },
    enhancerNote: 'BRCA1 constitutive promoter + repair complex chromatin hub',
    exon1: 'ATGGAATTTATCTGCTCTTCGCGTTGAAGA', // 30 bp -> M E F I C S S R *? Wait let's check codons!
    // Wait: ATG GAA TTT ATC TGC TCT TCG CGT TGA AGA -> TGA is at index 24! Let's fix BRCA1 exon1 so WT has NO premature stop!
    intron1: 'GTAAGTAGCTAAATCTCCAG',
    exon2: 'GTACAAAATGTGGTCACACTTTGT',
    codonOffsetNote: 'Missense changes outside the RING/BRCT domains frequently remain Variants of Uncertain Significance (VUS) in real clinics.',
  },
  'mcm6-lct': {
    id: 'mcm6-lct',
    geneSymbol: 'MCM6 / LCT',
    title: 'MCM6 Intron 13 Enhancer -> LCT Milk-Enzyme Switch',
    tier: 'verified',
    defaultSwitches: {
      promoterMethylated: false,
      enhancerActive: false, // Ancestral infant-only C allele starts OFF in adult enterocytes until rs4988235 C>T turns it ON!
      ctcfLoopIntact: true,
    },
    isRegulatoryFocus: true,
    enhancerSeq: 'GGCAATACAGATAAGATAATGTAG', // -13910 C at position 11 -> T makes OCT-1 motif!
    enhancerMotifIndex: 11,
    enhancerAncestralBase: 'C',
    enhancerDerivedBase: 'T',
    enhancerNote: 'MCM6 Intron 13 (-13910 C>T, rs4988235): switching C->T creates an OCT-1 enhancer pad keeping LCT active in adults.',
    exon1: 'ATGGAGCTGTCTTGGCATGTAGTCTTTATT', // M E L S W H V V F I
    intron1: 'GTGAGTGACTAAATGTCTAG',
    exon2: 'GCCCTGCTAAGTTTTTCATGCTGG',       // A L L S F S C W
    codonOffsetNote: 'Notice that the adult lactose-tolerance mutation never alters LCT protein amino acids—it changes regulatory binding 14 kb away.',
  },
  tmem254: {
    id: 'tmem254',
    geneSymbol: 'TMEM254',
    title: 'TMEM254 ("Unknome") — Conserved Protein, Unknown Cellular Role',
    tier: 'unknown',
    defaultSwitches: {
      promoterMethylated: false,
      enhancerActive: true,
      ctcfLoopIntact: true,
    },
    enhancerNote: 'Active GTEx promoter, unmapped tissue-specific enhancer',
    exon1: 'ATGGCTGCTCCGGTGCTGGCCCTGCTGCTG', // M A A P V L A L L L
    intron1: 'GTAAGGGTGCTAATCCCTAG',
    exon2: 'GGCCTGGTGGCCACCTGGCTCTAC',       // G L V A T W L Y
    codonOffsetNote: 'Even though the ribosome deterministically translates every codon here, biology does not yet know what TMEM254 does in humans.',
  },
};

// Fix BRCA1 exon1 to real BRCA1 start codons with zero premature stop:
// Real human BRCA1 Exon 2 start: ATGGATTTATCTGCTCTTCGCGTTGAAGAA -> M D L S A L R V E E (30 bp, clean!)
SANDBOX_TEMPLATES.brca1.exon1 = 'ATGGATTTATCTGCTCTTCGCGTTGAAGAA';

export const GUIDED_EXPERIMENTS = [
  {
    id: 'sandbox-exp-1',
    label: '1. Sickle-Cell Point Swap (rs334)',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 19, type: 'sub', base: 'T', label: 'c.20A>T (Glu→Val)' }],
    takeaway: 'One single nucleotide out of 6.1 billion swaps polar Glutamate for hydrophobic Valine, causing hemoglobin fibers to sickle.',
  },
  {
    id: 'sandbox-exp-2',
    label: '2. Silent Synonymous Swap',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 20, type: 'sub', base: 'A', label: 'c.21G>A (GAG→GAA)' }],
    takeaway: 'Redundancy in the genetic code means GAG and GAA both code for Glutamate—the amino acid sequence stays 100% identical.',
  },
  {
    id: 'sandbox-exp-3',
    label: '3. 1-bp Frameshift Deletion',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 4, type: 'del', label: 'c.5delT (Frameshift→Stop)' }],
    takeaway: 'Deleting 1 letter shifts every downstream 3-letter codon frame, creating an immediate premature TGA Stop signal.',
  },
  {
    id: 'sandbox-exp-4',
    label: '4. Intron Splice Donor (GT→AT)',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'intron1', index: 0, type: 'sub', base: 'A', label: 'IVS1+1G>A (Splice disruption)' }],
    takeaway: 'Even though introns do not encode protein, breaking the first two GT letters tricks the spliceosome into retaining an intron with a stop codon.',
  },
  {
    id: 'sandbox-exp-5',
    label: '5. Non-Coding Lactase Switch',
    badge: 'Tier 1 · Non-Coding',
    tier: 'verified',
    templateId: 'mcm6-lct',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'enhancer', index: 11, type: 'sub', base: 'T', label: 'rs4988235 -13910C>T' }],
    takeaway: 'A non-coding mutation 14 kb away binds OCT-1 and keeps LCT switched ON into adulthood—while changing zero amino acids in the protein.',
  },
  {
    id: 'sandbox-exp-6',
    label: '6. BRCA1 Missense VUS & Unknome',
    badge: 'Tier 4 · Unknown / VUS',
    tier: 'unknown',
    templateId: 'brca1',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 13, type: 'sub', base: 'G', label: 'p.Ala5Gly (Uncharacterized Missense)' }],
    takeaway: 'The genetic code reliably tells us Alanine swaps to Glycine—yet without clinical or functional experiments, science honestly labels disease risk UNCERTAIN (VUS).',
  },
];
