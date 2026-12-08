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
      newcomerRole: 'Senses dim light inside your eye and turns photons into vision signals.',
      genomeCopyNote: '100% identical nuclear DNA sequence (~6.1 Gb diploid)',
      newcomerGenomeCopyNote: '100% identical 6.1-billion-letter DNA book',
      chromatinStates: {
        RHO: { status: 'open', label: 'Open Euchromatin · H3K27ac HIGH', newcomerLabel: 'Unlocked & Switched ON', output: 'High transcription (Rhodopsin)', newcomerOutput: 'Actively builds light sensor' },
        MYH7: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Padlocked)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        DRD2: { status: 'locked', label: 'Polycomb Repressed · H3K27me3', newcomerLabel: 'Locked Shut (Folded Away)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        HBB: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Tightly Packed)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', newcomerLabel: 'Always Open (Housekeeping)', output: 'Active (Cytoskeleton)', newcomerOutput: 'Active (cell scaffolding)' },
        TMEM254: { status: 'unknown', label: 'Moderately Accessible · Unknome', newcomerLabel: 'Open, Body Job Unknown', output: 'Expressed — biological role unknown', newcomerOutput: 'Copied by cell — purpose unknown' },
      },
    },
    {
      id: 'cardiomyocyte',
      name: 'Ventricular Cardiomyocyte',
      organ: 'Heart',
      role: 'Rhythmically contracts across an entire human lifetime using specialized myosin motors.',
      newcomerRole: 'Pumps rhythmically for a lifetime using tiny molecular muscle motors.',
      genomeCopyNote: '100% identical nuclear DNA sequence (~6.1 Gb diploid)',
      newcomerGenomeCopyNote: '100% identical 6.1-billion-letter DNA book',
      chromatinStates: {
        RHO: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Padlocked)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        MYH7: { status: 'open', label: 'Open Euchromatin · Super-Enhancer ACTIVE', newcomerLabel: 'Wide Open & Boosted ON', output: 'High transcription (β-Myosin)', newcomerOutput: 'Actively builds heart motor' },
        DRD2: { status: 'locked', label: 'Polycomb Repressed · LOCKED', newcomerLabel: 'Locked Shut (Folded Away)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        HBB: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Tightly Packed)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', newcomerLabel: 'Always Open (Housekeeping)', output: 'Active (Cytoskeleton)', newcomerOutput: 'Active (cell scaffolding)' },
        TMEM254: { status: 'unknown', label: 'Low-Level Accessible · Unknome', newcomerLabel: 'Slightly Open, Job Unknown', output: 'Expressed — biological role unknown', newcomerOutput: 'Copied by cell — purpose unknown' },
      },
    },
    {
      id: 'neuron',
      name: 'Dopaminergic Neuron',
      organ: 'Brain (Substantia Nigra)',
      role: 'Releases dopamine across synapses to coordinate movement, reward, and learning.',
      newcomerRole: 'Sends dopamine brain signals for smooth movement, reward, and learning.',
      genomeCopyNote: '100% identical nuclear DNA sequence (~6.1 Gb diploid)',
      newcomerGenomeCopyNote: '100% identical 6.1-billion-letter DNA book',
      chromatinStates: {
        RHO: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Tightly Packed)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        MYH7: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Padlocked)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        DRD2: { status: 'open', label: 'Open Euchromatin · H3K27ac HIGH', newcomerLabel: 'Unlocked & Switched ON', output: 'High transcription (D2 Receptor)', newcomerOutput: 'Actively builds dopamine sensor' },
        HBB: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Tightly Packed)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', newcomerLabel: 'Always Open (Housekeeping)', output: 'Active (Cytoskeleton)', newcomerOutput: 'Active (cell scaffolding)' },
        TMEM254: { status: 'unknown', label: 'Open Promoter · Unknome', newcomerLabel: 'Open, Body Job Unknown', output: 'Expressed — biological role unknown', newcomerOutput: 'Copied by cell — purpose unknown' },
      },
    },
    {
      id: 'erythroblast',
      name: 'Bone Marrow Erythroblast',
      organ: 'Bone Marrow (Red Blood Precursor)',
      role: 'Synthesizes massive quantities of hemoglobin via the β-globin LCR loop before ejecting its nucleus.',
      newcomerRole: 'Fills up with oxygen-carrying hemoglobin before becoming a mature red blood cell.',
      genomeCopyNote: '100% identical nuclear DNA sequence (prior to terminal enucleation)',
      newcomerGenomeCopyNote: '100% identical DNA book (before mature red cells drop their nucleus)',
      chromatinStates: {
        RHO: { status: 'locked', label: 'Compacted Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Tightly Packed)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        MYH7: { status: 'locked', label: 'Methylated Heterochromatin · LOCKED', newcomerLabel: 'Locked Shut (Padlocked)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        DRD2: { status: 'locked', label: 'Polycomb Repressed · LOCKED', newcomerLabel: 'Locked Shut (Folded Away)', output: 'Silenced (0%)', newcomerOutput: 'Kept closed (0%)' },
        HBB: { status: 'open', label: '3D LCR Loop Active · H3K27ac HIGH', newcomerLabel: '3D Loop ON — Full Blast', output: 'Massive transcription (β-Globin)', newcomerOutput: 'Builds massive oxygen carrier' },
        ACTB: { status: 'open', label: 'Constitutive Open Promoter', newcomerLabel: 'Always Open (Housekeeping)', output: 'Active (Cytoskeleton)', newcomerOutput: 'Active (cell scaffolding)' },
        TMEM254: { status: 'unknown', label: 'Uncharacterized Chromatin State', newcomerLabel: 'Open/Closed Status Unstudied', output: 'Role in red cell maturation unstudied', newcomerOutput: 'Role in blood cells unknown' },
      },
    },
  ],
  genes: [
    { symbol: 'RHO', chromosome: 'Chr 3', tier: 'verified', title: 'Rhodopsin (Photoreceptor pigment)', newcomerTitle: 'Eye light-sensing pigment' },
    { symbol: 'MYH7', chromosome: 'Chr 14', tier: 'verified', title: 'Cardiac β-Myosin Heavy Chain', newcomerTitle: 'Heart muscle motor protein' },
    { symbol: 'DRD2', chromosome: 'Chr 11', tier: 'verified', title: 'Dopamine Receptor D2', newcomerTitle: 'Brain dopamine signal sensor' },
    { symbol: 'HBB', chromosome: 'Chr 11', tier: 'verified', title: 'Hemoglobin Subunit Beta', newcomerTitle: 'Red blood cell oxygen carrier' },
    { symbol: 'ACTB', chromosome: 'Chr 7', tier: 'verified', title: 'Beta-Actin (Housekeeping protein)', newcomerTitle: 'Basic cell skeleton scaffolding' },
    { symbol: 'TMEM254', chromosome: 'Chr 10', tier: 'unknown', title: 'Transmembrane Protein 254 (Unknome)', newcomerTitle: 'Mystery "Unknome" cell-wall protein' },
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
      { id: 'lcr', label: 'LCR Enhancer (-50 kb)', kind: 'enhancer', tier: 'verified', x: 4, w: 14, detail: 'Binds GATA1/TAL1 and physically loops 50 kb to touch the HBB promoter in erythroblasts.', newcomerDetail: 'Remote dimmer switch (~50,000 letters away) that folds through 3D space to boost blood-gene copying in developing red blood cells.' },
      { id: 'prom', label: 'HBB Promoter', kind: 'promoter', tier: 'verified', x: 24, w: 10, detail: 'Contains conserved TATA and CACCC boxes recruiting RNA Pol II.', newcomerDetail: 'The green-light landing strip where DNA copying machines dock to start reading this gene.' },
      { id: 'ex1', label: 'Exon 1 (rs334)', kind: 'exon', tier: 'verified', x: 35, w: 14, detail: 'Encodes amino acids 1–30; codon 6/7 GAG>GTG causes Sickle Cell Disease.', newcomerDetail: 'Protein recipe Part 1 (words 1–30). Flipping 1 single letter at word #7 turns flexible blood cells into stiff sickle shapes.' },
      { id: 'in1', label: 'Intron 1', kind: 'intron', tier: 'verified', x: 49, w: 11, detail: '130 bp spacer spliced out cleanly; GT/AG boundary mutations cause β-thalassemia.', newcomerDetail: '130-letter non-coding spacer cut cleanly out by cellular scissors; breaking its GT/AG edge tags prevents normal blood-protein assembly.' },
      { id: 'ex2', label: 'Exon 2', kind: 'exon', tier: 'verified', x: 60, w: 18, detail: 'Encodes heme-pocket residues critical for oxygen binding.', newcomerDetail: 'Protein recipe Part 2: builds the cradle that grabs and carries oxygen through your bloodstream.' },
      { id: 'in2', label: 'Intron 2', kind: 'intron', tier: 'debated', x: 78, w: 10, detail: '850 bp intron; splice boundaries are verified, internal base drift is largely neutral.', newcomerDetail: 'Long 850-letter non-coding spacer; its cut borders are proven essential while most middle letters appear harmless.' },
      { id: 'ex3', label: 'Exon 3', kind: 'exon', tier: 'verified', x: 88, w: 9, detail: 'Final coding segment + 3\' UTR poly-A signal.', newcomerDetail: 'Final protein recipe segment plus the tail bookmark marking the end of the message.' },
    ],
    mythReality: {
      myth: 'A mutation in an intron never causes disease because introns are cut out anyway.',
      reality: 'Changing the canonical GT or AG splice flags at intron borders causes β-thalassemia by tricking the spliceosome into skipping exons or keeping dead-end intron sequence.',
      newcomerReality: 'Changing the special "GT" or "AG" cut flags at the edge of a non-coding spacer tricks cellular scissors into leaving dead-end spacer text in the protein—causing inherited blood disease.',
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
      { id: 'lct-ex', label: 'LCT Coding Exons', kind: 'exon', tier: 'verified', x: 6, w: 26, detail: 'Identical protein sequence in both lactose-tolerant and lactose-intolerant people!', newcomerDetail: 'Identical milk-digesting enzyme recipe in both lactose-tolerant and lactose-intolerant people!' },
      { id: 'lct-prom', label: 'LCT Promoter', kind: 'promoter', tier: 'verified', x: 34, w: 12, detail: 'Silenced via CpG methylation after childhood unless rescued by an active upstream enhancer.', newcomerDetail: 'The milk gene’s starter switch — normally locked off with chemical padlocks after infancy unless boosted.' },
      { id: 'mcm-gap', label: 'MCM6 Exons 14–17', kind: 'intron', tier: 'verified', x: 48, w: 22, detail: 'Unrelated DNA replication helicase gene whose body physically hosts another gene’s enhancer.', newcomerDetail: 'An unrelated neighbor gene whose spacer happens to house the switch controlling the milk gene.' },
      { id: 'rs4988235', label: 'Intron 13: -13910 C>T', kind: 'enhancer', tier: 'verified', x: 72, w: 22, detail: 'Non-coding switch rs4988235: T allele binds OCT-1 and keeps LCT active in adults.', newcomerDetail: 'Single letter flip C→T inside a spacer keeps adult milk digestion switched ON without changing any protein blocks.' },
    ],
    mythReality: {
      myth: 'Traits come from mutations inside the protein-coding gene for that trait.',
      reality: 'Lactase-persistent adults have the exact same LCT protein recipe; the evolutionarily selected difference sits 14,000 bp away inside a neighboring gene’s intron.',
      newcomerReality: 'Adults who digest milk easily have the exact same milk-enzyme protein recipe; only a single letter inside a switch 14,000 letters away changed!',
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
      { id: 'ctcf1', label: 'CTCF Anchor L', kind: 'insulator', tier: 'verified', x: 5, w: 8, detail: 'Convergent CTCF motif anchoring the left wall of the SHH TAD.', newcomerDetail: 'Molecular bumper wall holding the left end of this 3D DNA neighborhood loop.' },
      { id: 'shh-gene', label: 'SHH Gene', kind: 'exon', tier: 'verified', x: 15, w: 16, detail: 'Sonic Hedgehog developmental morphogen gene.', newcomerDetail: 'Key growth-signal gene that helps pattern developing hands and limbs.' },
      { id: 'desert', label: '850 kb Intergenic Space', kind: 'intron', tier: 'debated', x: 33, w: 36, detail: 'Vast intervening stretch looped out of the way in 3D space; exact role of every sub-base debated.', newcomerDetail: 'Huge 850,000-letter stretch tucked harmlessly into a 3D loop; scientists still debate what parts of it do.' },
      { id: 'zrs', label: 'ZRS Limb Enhancer (in LMBR1)', kind: 'enhancer', tier: 'verified', x: 71, w: 17, detail: '1 Mb distant enhancer inside LMBR1 intron 5; single-base swaps cause extra fingers.', newcomerDetail: 'Dimmer switch 1 million letters away — folds over in 3D to touch the hand-patterning gene.' },
      { id: 'ctcf2', label: 'CTCF Anchor R', kind: 'insulator', tier: 'verified', x: 90, w: 7, detail: 'Right TAD boundary keeping ZRS from accidentally activating outside genes.', newcomerDetail: 'Right neighborhood fence stopping this limb switch from accidentally activating neighbor genes.' },
    ],
    mythReality: {
      myth: 'Nearby DNA controls nearby genes, and distant DNA cannot touch a gene.',
      reality: 'Cohesin loop extrusion brings enhancers ~1,000,000 base pairs away into direct physical contact with target promoters—while TAD borders block unintended neighbors.',
      newcomerReality: 'Molecular ring motors pull distant switches 1,000,000 letters away straight onto their target gene — while fence proteins block wrong neighbors.',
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
      { id: 'ring', label: 'RING Domain Exons 2–6', kind: 'exon', tier: 'verified', x: 6, w: 16, detail: 'Saturation genome editing mapped ~2,000 RING variants functionally.', newcomerDetail: 'Front clamp zone where lab experiments have tested ~2,000 spelling changes clearly.' },
      { id: 'central', label: 'Exon 11 Disordered Region (VUS Hotspot)', kind: 'exon', tier: 'unknown', x: 24, w: 38, detail: 'Massive 3.4 kb exon packing thousands of clinical VUS and conflicting lab calls.', newcomerDetail: 'Huge flexible middle section containing thousands of uncertain ("VUS") and conflicting hospital test results.' },
      { id: 'coiled', label: 'Coiled-Coil Domain', kind: 'exon', tier: 'debated', x: 64, w: 14, detail: 'PALB2 interaction zone with mixed single-submitter/conflicting variants.', newcomerDetail: 'Partner docking bridge where testing labs still occasionally disagree on rare swaps.' },
      { id: 'brct', label: 'BRCT Domain Exons 16–24', kind: 'exon', tier: 'verified', x: 80, w: 16, detail: 'Phosphopeptide-binding DNA repair hub; loss causes homologous recombination deficiency.', newcomerDetail: 'Tail repair dock: losing this piece breaks emergency chromosome repair.' },
    ],
    mythReality: {
      myth: 'For famous medical genes like BRCA1, genetic tests give a crisp yes/no answer for every mutation.',
      reality: 'Live ClinVar counts show more VUS (>4,800) in BRCA1 than confirmed pathogenic variants (~3,900). Honest genetics refuses to guess when evidence is missing.',
      newcomerReality: 'Hospital records actually show MORE uncertain findings (>4,800) in BRCA1 than proven harmful ones (~3,900). Honest doctors never guess without evidence.',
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
      { id: 'cdkn2a', label: 'CDKN2A/B Genes', kind: 'exon', tier: 'verified', x: 8, w: 20, detail: 'Cell-cycle inhibitors >100 kb away from the risk haplotype.', newcomerDetail: 'Nearby cell-growth brakes sitting over 100,000 letters away from the risk signal.' },
      { id: 'anril', label: 'CDKN2B-AS1 (ANRIL) lncRNA', kind: 'intron', tier: 'debated', x: 32, w: 26, detail: 'Long non-coding RNA isoforms whose vascular roles remain actively debated.', newcomerDetail: 'A working RNA copy made in blood vessels whose exact heart-risk job is still debated.' },
      { id: 'ldblock', label: '58 kb GWAS LD Block (rs1333049)', kind: 'gwas', tier: 'correlated', x: 60, w: 34, detail: 'Dozens of tightly linked SNPs travel together; GWAS confirms risk (p < 1e-50), causality remains tangled.', newcomerDetail: 'A block of linked DNA differences inherited together — studies prove heart risk link, though exact cause is tangled.' },
    ],
    mythReality: {
      myth: 'A GWAS "heart disease gene" headline means scientists found the exact faulty switch and know how it works.',
      reality: 'Over 90% of GWAS hits sit in non-coding LD blocks where dozens of SNPs co-travel. Finding a statistical signpost is only step one of proving mechanism.',
      newcomerReality: 'Over 90% of population study clues flag stretches where dozens of letters travel together — pointing to a smoke signal before we know which letter sparks the fire.',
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
      { id: 'line1', label: 'LINE-1 Retrotransposon Fossils', kind: 'repeat', tier: 'debated', x: 5, w: 28, detail: '17% of human DNA consists of LINE-1 copies; most are truncated and mutationally inactive.', newcomerDetail: '17% of human DNA is weathered "jumping gene" fossils; most copies are quiet fragments no longer moving.' },
      { id: 'ervw1-orf', label: 'ERVW-1 (Syncytin-1 Viral ORF)', kind: 'exon', tier: 'verified', x: 35, w: 22, detail: 'Domesticated retroviral envelope protein essential for human placental fusion.', newcomerDetail: 'An ancient viral protein tamed by primate evolution — now essential for fusing human placenta cells.' },
      { id: 'alu', label: 'Alu / SINE Clusters', kind: 'repeat', tier: 'debated', x: 59, w: 36, detail: '>1 million Alu copies (~11% of genome); occasional exonization/enhancer exaptation vs. neutral passengers.', newcomerDetail: 'Over 1 million short repeating copies (~11% of DNA); occasionally recycled as new switches, mostly neutral fossils.' },
    ],
    mythReality: {
      myth: 'Either all repetitive DNA is 100% useless garbage, OR all 80% of biochemically touched DNA is finely tuned circuitry.',
      reality: 'Both extremes fail evidence: transposons are mostly neutral fossils, yet evolution repeatedly scavenged viral pieces (like ERVW-1 and immune enhancers) for vital jobs.',
      newcomerReality: 'Both extremes miss the truth: most repeating copies are neutral fossils, yet evolution occasionally recycled viral DNA for vital human body jobs.',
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
      { id: 'unk-prom', label: 'Active Human Promoter', kind: 'promoter', tier: 'correlated', x: 6, w: 14, detail: 'Confirmed active transcription across tissues in GTEx RNA-seq.', newcomerDetail: 'Proven switched ON and actively copied across many healthy human organs.' },
      { id: 'c11orf96', label: 'C11orf96 Coding Sequence', kind: 'unknome', tier: 'unknown', x: 22, w: 28, detail: 'Conserved protein-coding ORF with almost zero experimentally verified function.', newcomerDetail: 'Clean protein recipe shared across mammals, yet nobody knows what cellular job it does.' },
      { id: 'tmem254', label: 'TMEM254 Membrane ORF', kind: 'unknome', tier: 'unknown', x: 52, w: 22, detail: 'Predicted transmembrane helix protein; phenotype and substrate unknown.', newcomerDetail: 'Shaped to sit in cell walls — what it transports or senses is still unknown.' },
      { id: 't2t-sat', label: 'T2T Satellite Repeats', kind: 'repeat', tier: 'unknown', x: 76, w: 19, detail: 'Letters resolved in 2022–2023; clinical & somatic repeat variation unmapped.', newcomerDetail: 'Newly decoded 2022–2023 repeating neighborhoods whose medical significance is still wide open.' },
    ],
    mythReality: {
      myth: 'Once we know the DNA sequence of a gene, we know what protein it builds and what that protein does in the body.',
      reality: 'The genetic code translates letters into amino acids—but predicting 3D function, binding partners, and disease consequences in a living cell fails for thousands of Unknome genes.',
      newcomerReality: 'Reading DNA letters gives us the amino-acid ingredient list — yet figuring out what job that protein actually performs in a living body still leaves thousands of mysteries.',
    },
  },
];

export const SANDBOX_TEMPLATES = {
  hbb: {
    id: 'hbb',
    geneSymbol: 'HBB',
    title: 'HBB (β-Globin) — Verified Coding, Splice & Enhancer Model',
    newcomerTitle: 'HBB (Blood Oxygen Gene) — How One Letter Can Change Everything',
    tier: 'verified',
    defaultSwitches: {
      promoterMethylated: false,
      enhancerActive: true,
      ctcfLoopIntact: true,
    },
    enhancerNote: 'LCR Enhancer (-50 kb) looping to HBB promoter in erythroid cells',
    newcomerEnhancerNote: 'Remote dimmer switch active in red blood cells (~50,000 letters away)',
    exon1: 'ATGGTGCATCTGACTCCTGAGGAGAAGTCT', // 30 bp -> M V H L T P E E K S
    intron1: 'GTTGGTATCTAAGTTACAAG',          // 20 bp -> GT...AG, internal TAA stop if retained!
    exon2: 'GCCGTTACTGCCCTGTGGGGC',           // 21 bp -> A V T A L W G
    codonOffsetNote: 'HGVS numbers Met1 as codon 1 (Glu7Val); mature hemoglobin cleaves Met1 so classic medicine calls it Glu6Val.',
    newcomerOffsetNote: 'Medical textbooks often count from word #2 after removing the initial Start signal (so word #7 is famously called "position 6").',
  },
  brca1: {
    id: 'brca1',
    geneSymbol: 'BRCA1',
    title: 'BRCA1 Central Exon 11 — Verified Repair Gene + VUS Uncertainty',
    newcomerTitle: 'BRCA1 (Cancer Repair Gene) — Clear Rules vs. Uncertain Results',
    tier: 'unknown',
    defaultSwitches: {
      promoterMethylated: false,
      enhancerActive: true,
      ctcfLoopIntact: true,
    },
    enhancerNote: 'BRCA1 constitutive promoter + repair complex chromatin hub',
    newcomerEnhancerNote: 'Built-in switch that keeps this DNA repair gene ready when cells divide',
    exon1: 'ATGGAATTTATCTGCTCTTCGCGTTGAAGA', // overwritten cleanly below
    intron1: 'GTAAGTAGCTAAATCTCCAG',
    exon2: 'GTACAAAATGTGGTCACACTTTGT',
    codonOffsetNote: 'Missense changes outside the RING/BRCT domains frequently remain Variants of Uncertain Significance (VUS) in real clinics.',
    newcomerOffsetNote: 'When a random single-letter swap appears here, science knows the new amino acid — yet often cannot predict cancer risk without hospital records.',
  },
  'mcm6-lct': {
    id: 'mcm6-lct',
    geneSymbol: 'MCM6 / LCT',
    title: 'MCM6 Intron 13 Enhancer -> LCT Milk-Enzyme Switch',
    newcomerTitle: 'MCM6 / LCT (Adult Milk Digestion) — Switch Outside the Gene',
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
    newcomerEnhancerNote: 'Dimmer switch located 14,000 letters away: flipping letter C to T leaves the milk-enzyme gene ON in adults.',
    exon1: 'ATGGAGCTGTCTTGGCATGTAGTCTTTATT', // M E L S W H V V F I
    intron1: 'GTGAGTGACTAAATGTCTAG',
    exon2: 'GCCCTGCTAAGTTTTTCATGCTGG',       // A L L S F S C W
    codonOffsetNote: 'Notice that the adult lactose-tolerance mutation never alters LCT protein amino acids—it changes regulatory binding 14 kb away.',
    newcomerOffsetNote: 'Notice that zero letters inside the milk-enzyme protein itself change — only the nearby dimmer switch flips!',
  },
  tmem254: {
    id: 'tmem254',
    geneSymbol: 'TMEM254',
    title: 'TMEM254 ("Unknome") — Conserved Protein, Unknown Cellular Role',
    newcomerTitle: 'TMEM254 (Mystery "Unknome" Gene) — Active Recipe, Unknown Job',
    tier: 'unknown',
    defaultSwitches: {
      promoterMethylated: false,
      enhancerActive: true,
      ctcfLoopIntact: true,
    },
    enhancerNote: 'Active GTEx promoter, unmapped tissue-specific enhancer',
    newcomerEnhancerNote: 'Known to be switched on across many tissues, though its exact control switches aren’t mapped yet',
    exon1: 'ATGGCTGCTCCGGTGCTGGCCCTGCTGCTG', // M A A P V L A L L L
    intron1: 'GTAAGGGTGCTAATCCCTAG',
    exon2: 'GGCCTGGTGGCCACCTGGCTCTAC',       // G L V A T W L Y
    codonOffsetNote: 'Even though the ribosome deterministically translates every codon here, biology does not yet know what TMEM254 does in humans.',
    newcomerOffsetNote: 'Cells actively read and build this protein every day, yet biology still hasn’t discovered what job it performs!',
  },
};

// Fix BRCA1 exon1 to real BRCA1 start codons with zero premature stop:
// Real human BRCA1 Exon 2 start: ATGGATTTATCTGCTCTTCGCGTTGAAGAA -> M D L S A L R V E E (30 bp, clean!)
SANDBOX_TEMPLATES.brca1.exon1 = 'ATGGATTTATCTGCTCTTCGCGTTGAAGAA';

export const GUIDED_EXPERIMENTS = [
  {
    id: 'sandbox-exp-1',
    label: '1. Sickle-Cell Point Swap (rs334)',
    newcomerLabel: '1. One Letter Swap Causes Sickle Cell',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 19, type: 'sub', base: 'T', label: 'c.20A>T (Glu→Val)' }],
    takeaway: 'One single nucleotide out of 6.1 billion swaps polar Glutamate for hydrophobic Valine, causing hemoglobin fibers to sickle.',
    newcomerTakeaway: 'Changing 1 single letter out of 6.1 billion turns a water-friendly spot into a sticky patch that stiffens blood cells.',
  },
  {
    id: 'sandbox-exp-2',
    label: '2. Silent Synonymous Swap',
    newcomerLabel: '2. Harmless Backup Spelling Swap',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 20, type: 'sub', base: 'A', label: 'c.21G>A (GAG→GAA)' }],
    takeaway: 'Redundancy in the genetic code means GAG and GAA both code for Glutamate—the amino acid sequence stays 100% identical.',
    newcomerTakeaway: 'Because the genetic code has backup spellings, GAG and GAA both spell Glutamate — your protein stays 100% identical.',
  },
  {
    id: 'sandbox-exp-3',
    label: '3. 1-bp Frameshift Deletion',
    newcomerLabel: '3. Deleting 1 Letter Scrambles the Message',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 4, type: 'del', label: 'c.5delT (Frameshift→Stop)' }],
    takeaway: 'Deleting 1 letter shifts every downstream 3-letter codon frame, creating an immediate premature TGA Stop signal.',
    newcomerTakeaway: 'Deleting just 1 letter scrambles every 3-letter word after it, triggering an immediate early "Stop" sign.',
  },
  {
    id: 'sandbox-exp-4',
    label: '4. Intron Splice Donor (GT→AT)',
    newcomerLabel: '4. Breaking the Spacer "Cut Here" Flag',
    badge: 'Tier 1 · Verified',
    tier: 'verified',
    templateId: 'hbb',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'intron1', index: 0, type: 'sub', base: 'A', label: 'IVS1+1G>A (Splice disruption)' }],
    takeaway: 'Even though introns do not encode protein, breaking the first two GT letters tricks the spliceosome into retaining an intron with a stop codon.',
    newcomerTakeaway: 'Even though spacers aren’t protein recipes, erasing their "GT" cut flag leaves the spacer stuck inside the final protein.',
  },
  {
    id: 'sandbox-exp-5',
    label: '5. Non-Coding Lactase Switch',
    newcomerLabel: '5. Adult Milk Switch (Outside the Gene)',
    badge: 'Tier 1 · Non-Coding',
    tier: 'verified',
    templateId: 'mcm6-lct',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'enhancer', index: 11, type: 'sub', base: 'T', label: 'rs4988235 -13910C>T' }],
    takeaway: 'A non-coding mutation 14 kb away binds OCT-1 and keeps LCT switched ON into adulthood—while changing zero amino acids in the protein.',
    newcomerTakeaway: 'A letter swap far outside the milk-enzyme gene flips an adult dimmer switch ON — without changing a single protein block.',
  },
  {
    id: 'sandbox-exp-6',
    label: '6. BRCA1 Missense VUS & Unknome',
    newcomerLabel: '6. BRCA1 Swap: Where Science Says "Unsure"',
    badge: 'Tier 4 · Unknown / VUS',
    tier: 'unknown',
    templateId: 'brca1',
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
    mutations: [{ region: 'exon1', index: 13, type: 'sub', base: 'G', label: 'p.Ala5Gly (Uncharacterized Missense)' }],
    takeaway: 'The genetic code reliably tells us Alanine swaps to Glycine—yet without clinical or functional experiments, science honestly labels disease risk UNCERTAIN (VUS).',
    newcomerTakeaway: 'The code clearly shows one amino acid swaps for another — yet without real patient studies, doctors still label the risk UNCERTAIN.',
  },
];
