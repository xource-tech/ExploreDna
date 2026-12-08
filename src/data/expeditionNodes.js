// 6-Node Branching Visual Expedition Graph for ExploreDna
// Each node pairs a fast .webp dark-field illustration (+ .png fallback),
// an interactive 3D scene, 4 calibrated clickable hotspots, 4 progressive visual steps,
// and explicit choose-your-path zoom portals.

export const EXPEDITION_ORDER = [
  'cell-root',
  'chromosomes-frontier',
  'chromatin-origami',
  'molecular-factory',
  'single-letter-fate',
  'unknome-vus-frontier',
];

export const EXPEDITION_NODES = {
  'cell-root': {
    id: 'cell-root',
    parentId: null,
    level: 0,
    shortTitle: 'Living Human Cell',
    title: 'Inside One Living Human Cell',
    scaleBadge: '10 µm · Nuclear Cross-Section',
    newcomerScale: 'Microscopic View · Inside One Human Cell',
    illustration: '/illustrations/cell-nucleus.webp',
    fallbackIllustration: '/illustrations/cell-nucleus.png',
    scene3d: 'nucleus',
    lead: {
      intuition:
        'Almost every cell in your body holds the exact same 6.1-billion-letter DNA book. Explore the cell center below to see how one identical book builds 200+ completely different body parts—while still hiding thousands of unnamed mystery genes.',
      mechanism:
        'Open euchromatin filaments localize to active RNA Pol II hubs near the nuclear interior, lineage-inappropriate genes condense into lamina-associated heterochromatin, and ~2,500+ Unknome ORFs remain transcriptionally active yet functionally uncharacterized.',
      evidence:
        'Roadmap Epigenomics Consortium (Nature 2015, PMID:25693563); Human Unknome Survey (Rocha et al., PLoS Biol 2023, PMID:37552676).',
    },
    hotspots: [
      {
        id: 'hs-euchromatin',
        x: 50,
        y: 48,
        zoomScale: 1.26,
        tier: 'verified',
        title: 'Open Euchromatin Filaments',
        newcomerTitle: 'Open "Active" DNA Chapters',
        shortCallout: 'Open Active DNA Loops',
        detail: {
          intuition:
            'Brightly unpacked DNA threads in the middle. Only the chapters needed by THIS cell (like light sensors in an eye cell) unwind here so cellular copiers can read them.',
          mechanism:
            'Histone H3K27ac and H3K4me3 acetylation neutralize positive lysine tails, loosening nucleosome compaction so Mediator and RNA Pol II initiate transcription.',
          evidence:
            'ATAC-seq & ChIP-seq open chromatin profiles confirm >95% concordance with tissue-specific gene expression.',
        },
      },
      {
        id: 'hs-territories',
        x: 28,
        y: 36,
        zoomScale: 1.26,
        tier: 'correlated',
        title: 'Chromosome Territories',
        newcomerTitle: 'Organized Chromosome Neighborhoods',
        shortCallout: '46 Chromosome Zones',
        detail: {
          intuition:
            'Each of your 46 chromosomes sits neatly in its own neighborhood inside the cell rather than tangling randomly like cooked spaghetti.',
          mechanism:
            'Hi-C chromosome conformation capture proves individual chromosomes segregate into discrete 3D territories separated by interchromatin channels.',
          evidence:
            'Lieberman-Aiden et al., Science 2009 (Hi-C); spectral karyotyping & chromosome painting FISH.',
        },
      },
      {
        id: 'hs-coiled-rim',
        x: 68,
        y: 24,
        zoomScale: 1.28,
        tier: 'verified',
        title: 'Coiled Chromatin & Rim Locks',
        newcomerTitle: 'Tightly Coiled & Locked Chapters',
        shortCallout: 'Locked Edge Chromatin',
        detail: {
          intuition:
            'Chapters this cell does NOT use (like heart-muscle recipes inside your eye) stay tightly wound around tiny protein spools and pinned against the outer wall.',
          mechanism:
            'H3K9me3 and CpG DNA methylation compact inactive genes into Lamin-Associated Domains (LADs) along the nuclear periphery.',
          evidence:
            'Verified across single-cell DamID and bisulfite methylation atlases.',
        },
      },
      {
        id: 'hs-unknome-bodies',
        x: 78,
        y: 58,
        zoomScale: 1.28,
        tier: 'unknown',
        title: 'Pulsing "Unknome" Genes',
        newcomerTitle: '~2,500 Active Mystery Genes ("The Unknome")',
        shortCallout: '~2,500 Unknome Genes',
        detail: {
          intuition:
            'Notice these glowing coral clusters: over 2,500 human genes are actively copied inside living cells, yet science still does not know what job they do.',
          mechanism:
            'Conserved open reading frames (e.g., C11orf96, TMEM254) exhibit promoter H3K4me3 and spliced GTEx transcripts but lack confirmed substrates or pathways.',
          evidence:
            'Rocha et al., PLoS Biology 2023 (PMID:37552676) — "Functional characterization of the Unknome".',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'One 6.1-Billion-Letter Library in Every Cell',
        diagramId: 'library-cells',
        hotspotId: 'hs-territories',
        tier: 'verified',
        copy: {
          intuition:
            'Your eye cell, heart cell, and brain cell carry the exact same 6.1 billion DNA letters. Cells look different not because they own different DNA, but because they read different pages.',
          mechanism:
            'Diploid somatic nuclei carry two 3.055 Gb sets of 23 chromosomes; identical primary DNA sequence is preserved across tissues aside from rare somatic mosaicism and V(D)J immune recombination.',
          evidence:
            'Verified across comparative multi-tissue whole-genome sequencing (Roadmap Epigenomics, PMID:25693563).',
        },
      },
      {
        stepNumber: 2,
        title: 'Opening Needed Chapters & Padlocking the Rest',
        diagramId: 'epigenetic-switch',
        hotspotId: 'hs-euchromatin',
        tier: 'verified',
        copy: {
          intuition:
            'Glowing green threads in the middle are open chapters actively building parts for this specific cell, while amber clusters on the edge wear chemical "off" padlocks.',
          mechanism:
            'Lineage transcription factors recruit histone acetyltransferases (p300/CBP) to open target enhancers while Polycomb/DNMTs silence unused loci.',
          evidence:
            'CRISPR epigenetic editing (dCas9-p300 / dCas9-KRAB) proves causal control over chromatin opening without changing a single DNA base.',
        },
      },
      {
        stepNumber: 3,
        title: 'Packing 6.5 Feet of DNA Inside One Microscopic Cell',
        diagramId: 'scale-coil',
        hotspotId: 'hs-coiled-rim',
        tier: 'verified',
        copy: {
          intuition:
            'Stretched end-to-end, the DNA inside a SINGLE microscopic cell is 2 meters (6.5 feet) tall! Wrapping it neatly around protein spools lets it fit inside a space 10× smaller than a speck of dust.',
          mechanism:
            'Hierarchical folding progresses from 2 nm B-DNA → 11 nm nucleosome beads → 30 nm+ looped TADs → 5 µm mitotic/interphase chromosome territories.',
          evidence:
            'Cryo-EM and X-ray crystallography solved the 147 bp nucleosome core particle at atomic resolution (Luger et al., Nature 1997).',
        },
      },
      {
        stepNumber: 4,
        title: 'First Surprise: 2,500 Active Genes Still Unknown',
        diagramId: 'unknome-question',
        hotspotId: 'hs-unknome-bodies',
        tier: 'unknown',
        copy: {
          intuition:
            'Right next to well-known genes sit ~2,500 active human genes named only by their chromosome street address (like C11orf96). Ready to zoom in? Pick any path below!',
          mechanism:
            'Roughly 12–15% of human protein-coding genes sit in the "Tdark" Unknome with minimal experimental perturbation data or pathway assignment.',
          evidence:
            'Human Unknome Database & Pharos Illuminating the Druggable Genome initiative (PMID:37552676).',
        },
      },
    ],
    canvasPortals: [
      { targetId: 'chromosomes-frontier', label: 'Zoom: 24 Chromosomes', x: 22, y: 78 },
      { targetId: 'chromatin-origami', label: 'Zoom: 3D Folding Loops', x: 74, y: 38 },
      { targetId: 'molecular-factory', label: 'Zoom: DNA → Protein Factory', x: 52, y: 80 },
    ],
    branches: [
      {
        targetId: 'chromosomes-frontier',
        title: 'Zoom into the 24 Chromosomes',
        scale: 'Chromosome View',
        tier: 'unknown',
        question: 'Why did 97% of our chromosome length surprise scientists after sequencing finished?',
      },
      {
        targetId: 'chromatin-origami',
        title: 'Zoom into 3D DNA Origami',
        scale: '3D Loops View',
        tier: 'verified',
        question: 'How does a switch 1,000,000 letters away turn a gene ON without touching it?',
      },
      {
        targetId: 'molecular-factory',
        title: 'Zoom into the Molecular Factory',
        scale: 'Assembly Line',
        tier: 'verified',
        question: 'How do cells unzip DNA, cut out spacer text, and assemble proteins?',
      },
    ],
  },

  'chromosomes-frontier': {
    id: 'chromosomes-frontier',
    parentId: 'cell-root',
    level: 1,
    shortTitle: '24 Chromosomes',
    title: '24 Monuments, Viral Fossils & Newly Read Continents',
    scaleBadge: '5 µm · Complete T2T Chromosome Structure',
    newcomerScale: 'Chromosome Scale · Protective Tips to Dark Stretches',
    illustration: '/illustrations/chromosome-frontier.webp',
    fallbackIllustration: '/illustrations/chromosome-frontier.png',
    scene3d: 'karyotype3d',
    lead: {
      intuition:
        'Inside the cell, DNA is packed onto 24 distinct human chromosome types (1–22, X, and Y). In 2022–2023 scientists finally read every last missing letter from tip to tip—revealing huge newly mapped territories we still barely understand.',
      mechanism:
        'Telomere-to-Telomere (T2T-CHM13v2.0 + T2T-Y) long-read sequencing closed ~238 Mb of repetitive centromeric HOR arrays, acrocentric rDNA arms, and Yq12 heterochromatin.',
      evidence:
        'Nurk et al., Science 2022 (PMID:35357919); Rhie et al., Nature 2023 T2T-Y (PMID:37612507).',
    },
    hotspots: [
      {
        id: 'hs-telomere',
        x: 20,
        y: 34,
        zoomScale: 1.24,
        tier: 'verified',
        title: 'Protective Telomere Caps (TTAGGG)n',
        newcomerTitle: 'Protective Shoelace-Tip End Caps',
        shortCallout: 'Telomere End Caps',
        detail: {
          intuition:
            'Like plastic shoelace aglets, thousands of repeated TTAGGG letters protect chromosome ends from fraying or sticking together when cells divide.',
          mechanism:
            'Shelterin protein complexes cap G-rich 3′ telomeric overhangs into T-loops; telomerase (TERT) maintains length in germ and stem cells.',
          evidence:
            'Nobel-verified telomere protection mechanics (Blackburn, Greider, Szostak).',
        },
      },
      {
        id: 'hs-centromere',
        x: 40,
        y: 62,
        zoomScale: 1.24,
        tier: 'verified',
        title: 'Centromere Kinetochore & Spindles',
        newcomerTitle: 'Pinched Waist Anchor (For Cell Division)',
        shortCallout: 'Centromere Waist Anchor',
        detail: {
          intuition:
            'The pinched waist of every chromosome grabs onto blue cellular cables during cell division so each new cell inherits the exact right number of chromosomes.',
          mechanism:
            'CENP-A epigenetic nucleosomes assemble on alpha-satellite Higher-Order Repeats (HORs), anchoring kinetochore microtubule fibers.',
          evidence:
            'T2T-CHM13 decoded complete human centromere HOR methylation dips (Altemose et al., Science 2022, PMID:35357921).',
        },
      },
      {
        id: 'hs-coding-vs-repeats',
        x: 56,
        y: 44,
        zoomScale: 1.24,
        tier: 'debated',
        title: '1.5% Coding vs. 65% Debated Repeats',
        newcomerTitle: 'Tiny Protein Islands vs. Ancient Virus Fossils',
        shortCallout: '3.2% Coding vs. Repeats',
        detail: {
          intuition:
            'Only ~3.2% of our chromosome length holds proven protein recipes and switches. Most of the middle consists of ancient viral & jumping-gene fossils whose everyday usefulness scientists still debate.',
          mechanism:
            'LINE-1 (17%), Alu (11%), and ERV/LTR relics make up ~45% of human DNA; rare insertions (e.g., placental ERVW-1) became vital, while most drift neutrally.',
          evidence:
            'Central scientific debate between ENCODE biochemical activity (PMID:32728249) and evolutionary selection (Zoonomia, PMID:37104599).',
        },
      },
      {
        id: 'hs-t2t-tail',
        x: 78,
        y: 28,
        zoomScale: 1.24,
        tier: 'unknown',
        title: 'T2T Heterochromatic Dark Continents',
        newcomerTitle: 'Newly Read Stretches (Jobs Still Unknown)',
        shortCallout: 'New T2T Dark Stretches',
        detail: {
          intuition:
            'These massive coral-colored blocks—like half of the Y chromosome and the tips of five chromosomes—were literal blank gaps until 2022–2023. Scientists can now spell them, yet their role in health is largely unmapped.',
          mechanism:
            'Megabase HSat1–3 tandem arrays and acrocentric rDNA pseudo-homologous regions resolved via PacBio HiFi + Oxford Nanopore ultra-long reads.',
          evidence:
            'T2T-CHM13v2.0 (2022) & T2T-Y (2023) closed the letters; physiological variation studies are only beginning.',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Shoelace End Caps & Division Anchors',
        diagramId: 'telomere-to-tail',
        hotspotId: 'hs-telomere',
        tier: 'verified',
        copy: {
          intuition:
            'Every chromosome starts with golden protective tips (like shoelace aglets) and a pinched waist that makes sure splitting cells share DNA evenly.',
          mechanism:
            'Shelterin-bound telomeres and CENP-A kinetochore attachments are mechanistically verified structural pillars of genome stability.',
          evidence:
            'Verified across single-molecule imaging, yeast/human genetics, and T2T centromere assemblies.',
        },
      },
      {
        stepNumber: 2,
        title: 'The 97% Plot Twist: Protein Recipes Are Tiny Islands',
        diagramId: 'transposon-sea',
        hotspotId: 'hs-coding-vs-repeats',
        tier: 'debated',
        copy: {
          intuition:
            'Moving along the chromosome reveals a huge shock: protein-making recipes take up only ~1.5% of our letters! Around 45% is ancient jumping-gene and virus fossils.',
          mechanism:
            'ENCODE finds ~80% of bases show transient biochemical contact, whereas 240-mammal Zoonomia comparisons find ~10.7% under purifying evolutionary selection.',
          evidence:
            'The gap between 10.7% evolutionary selection and 80% biochemical transcription defines Tier 3 Active Debate.',
        },
      },
      {
        stepNumber: 3,
        title: 'When Evolution Recycles Ancient Viruses',
        diagramId: 'cohesin-loop',
        hotspotId: 'hs-centromere',
        tier: 'verified',
        copy: {
          intuition:
            'Not all virus fossils are idle! On Chromosome 7, human ancestors domesticated an ancient virus gene (Syncytin-1) to build the placenta during pregnancy.',
          mechanism:
            'ERVW-1 retains a conserved fusogenic retroviral env ORF expressed selectively in placental syncytiotrophoblasts.',
          evidence:
            'Mi et al., Nature 2000 (PMID:10696747) verified viral co-option; dozens of immune enhancers likewise derive from LTRs.',
        },
      },
      {
        stepNumber: 4,
        title: 'Newly Read Continents: Letters Known, Roles Unknown',
        diagramId: 'unknome-question',
        hotspotId: 'hs-t2t-tail',
        tier: 'unknown',
        copy: {
          intuition:
            'Over 50% of the human Y chromosome (~30 million letters) remained blank gaps until 2023. We can now spell every letter—but still ask what these dense blocks do.',
          mechanism:
            'Pericentromeric HSat repeats and acrocentric short arms exhibit hypervariable repeat copy numbers whose clinical impact remains uncharted.',
          evidence:
            'T2T-Y (Rhie et al., Nature 2023, PMID:37612507) + Human Pangenome Reference Consortium.',
        },
      },
    ],
    canvasPortals: [
      { targetId: 'unknome-vus-frontier', label: 'Zoom: Mystery Genes & VUS', x: 76, y: 78 },
      { targetId: 'chromatin-origami', label: 'Zoom: Unwind 3D Loops', x: 22, y: 80 },
    ],
    branches: [
      {
        targetId: 'unknome-vus-frontier',
        title: 'Enter Terra Incognita (Mysteries & Uncertain Variants)',
        scale: 'Unknown Frontier',
        tier: 'unknown',
        question: 'How do we map the 2,500 unknown genes and 47% uncertain patient test results?',
      },
      {
        targetId: 'chromatin-origami',
        title: 'Unwind Into 3D DNA Origami',
        scale: '3D Loops View',
        tier: 'verified',
        question: 'Zoom inside a chromosome band to see how genes fold and switch ON.',
      },
    ],
    externalLaunch: {
      tab: 'atlas',
      label: 'Explore All 24 Human Chromosomes in Detail →',
    },
  },

  'chromatin-origami': {
    id: 'chromatin-origami',
    parentId: 'cell-root',
    level: 1,
    shortTitle: '3D DNA Origami',
    title: '3D DNA Origami: Switches a Million Letters Away',
    scaleBadge: '30 nm · Nucleosomes, Methylation & Cohesin Loops',
    newcomerScale: '3D Folding Scale · Spools, Locks & Loop Motors',
    illustration: '/illustrations/chromatin-origami.webp',
    fallbackIllustration: '/illustrations/chromatin-origami.png',
    scene3d: 'chromatin3d',
    lead: {
      intuition:
        'Why do switches outside genes matter so much? Because DNA folds into 3D origami! Protein spools pack chapters away, chemical padlocks seal them, and ring motors reel distant switches right onto target genes across a million letters.',
      mechanism:
        'Nucleosome wrapping (147 bp), CpG methylation, and CTCF/cohesin loop extrusion dynamically wire distal enhancers (like SHH ZRS and MCM6/LCT -13910*T) to target promoters.',
      evidence:
        'Lettice et al., Hum Mol Genet 2003 (PMID:12837695); Enattah et al., Nat Genet 2002 (PMID:11788828).',
    },
    hotspots: [
      {
        id: 'hs-nucleosomes',
        x: 18,
        y: 26,
        zoomScale: 1.25,
        tier: 'verified',
        title: 'Histone Octamer Spools (147 bp)',
        newcomerTitle: 'Protein Spools (Thread Around a Bobbin)',
        shortCallout: 'Histone Protein Spools',
        detail: {
          intuition:
            'DNA wraps neatly around barrel-shaped protein spools—like thread around a bobbin—protecting the strand and controlling which sections can be read.',
          mechanism:
            'Each nucleosome core binds ~147 bp around an octamer of H2A, H2B, H3, and H4; chemical acetyl/methyl tails dictate open vs. closed spacing.',
          evidence:
            'Solved at 2.8 Å resolution via X-ray crystallography and modern cryo-EM.',
        },
      },
      {
        id: 'hs-methyl-locks',
        x: 22,
        y: 66,
        zoomScale: 1.28,
        tier: 'verified',
        title: 'CpG Methylation Chemical Locks',
        newcomerTitle: 'Chemical "Off" Padlocks on Genes',
        shortCallout: 'CpG Off Padlock Tags',
        detail: {
          intuition:
            'Small coral-colored chemical tags snap onto DNA without changing any letters—acting like padlock seals that keep a gene silent even when a cell copies itself.',
          mechanism:
            '5-methylcytosine (5mC) at promoter CpG islands recruits MeCP2/MBD repressors and HDACs, locking chromatin into silent heterochromatin.',
          evidence:
            'Causally proven in X-chromosome inactivation, genomic imprinting, and dCas9-DNMT3A editing.',
        },
      },
      {
        id: 'hs-cohesin-ring',
        x: 44,
        y: 45,
        zoomScale: 1.26,
        tier: 'verified',
        title: 'Cohesin Loop Motor & CTCF Anchors',
        newcomerTitle: 'Ring Motor Reeling 3D DNA Loops',
        shortCallout: 'Cohesin 3D Loop Ring',
        detail: {
          intuition:
            'This glowing blue ring acts like a carabiner reeling DNA into giant 3D loops—bringing a thumb-shaping switch 1,000,000 letters away straight against its target gene!',
          mechanism:
            'SMC cohesin rings extrude chromatin until arrested by convergent CTCF boundary insulators, confining enhancer contacts within a Topologically Associating Domain (TAD).',
          evidence:
            'Hi-C, single-molecule loop extrusion imaging, and CRISPR CTCF inversion studies.',
        },
      },
      {
        id: 'hs-enhancer-hub',
        x: 71,
        y: 48,
        zoomScale: 1.26,
        tier: 'correlated',
        title: 'Enhancer Hub & GWAS Origami Web',
        newcomerTitle: 'Distant Dimmer Switch Turning a Gene On',
        shortCallout: 'Remote Enhancer Switch',
        detail: {
          intuition:
            'Here a golden dimmer switch touches a gene starter to release glowing green messages. Over 90% of statistical disease clues sit in switches like this—many still being mapped!',
          mechanism:
            'Proven cases like MCM6 -13910*T (LCT adult lactase persistence) sit inside neighboring genes; meanwhile, 9p21.3 heart-risk SNPs remain Tier 2 statistical correlations.',
          evidence:
            'Enattah 2002 (verified OCT-1 LCT switch) vs. NHGRI-EBI GWAS Catalog (>90% non-coding hits).',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Wrapping DNA Around Protein Spools',
        diagramId: 'nucleosome-wrap',
        hotspotId: 'hs-nucleosomes',
        tier: 'verified',
        copy: {
          intuition:
            'Every 147 letters of DNA wraps cleanly around an 8-part protein spool. Loose spools invite readers in; padlocked spools pack tight and shut the gene down.',
          mechanism:
            'Chromatin remodelers (SWI/SNF) slide nucleosomes aside at active promoters while DNMT methyltransferases add 5mC locks at silenced CpGs.',
          evidence:
            'Verified via MNase-seq nucleosome positioning and cryo-EM remodeling structures.',
        },
      },
      {
        stepNumber: 2,
        title: 'Reeling a 1-Million-Letter Loop Through a Ring',
        diagramId: 'cohesin-loop',
        hotspotId: 'hs-cohesin-ring',
        tier: 'verified',
        copy: {
          intuition:
            'The switch that tells an embryo where to grow a thumb sits 1,000,000 letters away inside a completely unrelated gene—yet this blue ring reels them face-to-face in 3D space!',
          mechanism:
            'Disrupting CTCF boundaries or mutating the ZRS limb enhancer causes polydactyly (extra fingers) while leaving the SHH protein sequence 100% untouched.',
          evidence:
            'Williamson et al., Nature Genetics 2016; Lettice et al., PMID:12837695.',
        },
      },
      {
        stepNumber: 3,
        title: 'How Adults Digest Milk Without Changing the Milk Gene',
        diagramId: 'lactase-switch',
        hotspotId: 'hs-enhancer-hub',
        tier: 'verified',
        copy: {
          intuition:
            'Lactose-tolerant adults carry the exact same milk-enzyme gene as everyone else—one single C→T switch 14,000 letters away keeps that gene switched ON after babyhood!',
          mechanism:
            'rs4988235 (-13910*T) generates an OCT-1 transcription factor binding motif that prevents post-weaning CpG methylation of the LCT promoter.',
          evidence:
            'Enattah et al., Nat Genet 2002; Lewinsky et al., Hum Mol Genet 2005.',
        },
      },
      {
        stepNumber: 4,
        title: 'Why 90% of Disease Clues Hide in Unsolved Loops',
        diagramId: 'transposon-sea',
        hotspotId: 'hs-methyl-locks',
        tier: 'correlated',
        copy: {
          intuition:
            'Because DNA folds across huge 3D distances, when big health studies link a non-coding letter to heart disease, scientists still have to trace which gene it loops to.',
          mechanism:
            'Linkage disequilibrium bundles dozens of co-inherited SNPs across distal enhancers, requiring CRISPRi Perturb-seq in specific cell types to prove causality.',
          evidence:
            '9p21.3 CAD locus (PMID:17478679; Lo Sardo et al., Cell 2018) exemplifies Tier 2 Statistical Correlation.',
        },
      },
    ],
    canvasPortals: [
      { targetId: 'molecular-factory', label: 'Zoom: Unzip & Build Protein', x: 75, y: 58 },
      { targetId: 'unknome-vus-frontier', label: 'Zoom: Unsolved Loops & VUS', x: 26, y: 76 },
    ],
    branches: [
      {
        targetId: 'molecular-factory',
        title: 'Zoom Inside the Molecular Factory',
        scale: 'Assembly Line',
        tier: 'verified',
        question: 'Watch cells copy the open gene, cut out spacer text, and translate proteins.',
      },
      {
        targetId: 'unknome-vus-frontier',
        title: 'Inspect the Unsolved DNA Frontier',
        scale: 'Unknown Frontier',
        tier: 'correlated',
        question: 'Why are thousands of non-coding switches and uncertain test results still unsolved?',
      },
    ],
    externalLaunch: {
      tab: 'sandbox',
      templateId: 'mcm6-lct',
      label: 'Test the Milk Switch & Padlocks Yourself in 3D Lab →',
    },
  },

  'molecular-factory': {
    id: 'molecular-factory',
    parentId: 'cell-root',
    level: 1,
    shortTitle: 'Molecular Factory',
    title: 'The Molecular Factory: Unzipping, Editing & Building Proteins',
    scaleBadge: '2 nm – 0.34 nm · Central Dogma Assembly Line',
    newcomerScale: 'Molecular Assembly Line · Copying to Building Proteins',
    illustration: '/illustrations/molecular-factory.webp',
    fallbackIllustration: '/illustrations/molecular-factory.png',
    scene3d: 'factory3d',
    lead: {
      intuition:
        'Follow one genetic message from left to right across the molecular assembly line: first a copier unzips DNA into an RNA draft, then molecular scissors cut out non-coding spacer loops, and finally a protein builder turns 3-letter words into building-block chains.',
      mechanism:
        'RNA Polymerase II transcribes pre-mRNA (T→U), the spliceosome excises introns via canonical GT…AG borders, and ribosomes translate consecutive triplet codons via tRNA anticodons.',
      evidence:
        'Structural cryo-EM snapshots of Pol II, spliceosome B/C complexes, and 80S ribosomes + Nirenberg/Khorana codon table.',
    },
    hotspots: [
      {
        id: 'hs-pol2',
        x: 20,
        y: 49,
        zoomScale: 1.25,
        tier: 'verified',
        title: 'RNA Polymerase II Unzipping DNA',
        newcomerTitle: 'Copy Machine Unzipping DNA',
        shortCallout: 'RNA Copy Streaming Live',
        detail: {
          intuition:
            'This glowing emerald machine glides down the DNA spiral, separates the two strands gently, and writes a fresh RNA working copy without harming the master DNA.',
          mechanism:
            'RNA Pol II reads the 3′→5′ template strand to synthesize a 5′→3′ pre-mRNA matching the coding strand (with Uracil replacing Thymine).',
          evidence:
            'Atomic structures solved by Roger Kornberg (Nobel Prize 2006).',
        },
      },
      {
        id: 'hs-spliceosome',
        x: 49,
        y: 52,
        zoomScale: 1.28,
        tier: 'verified',
        title: 'Spliceosome Excising Intron Lariat (GT…AG)',
        newcomerTitle: 'Molecular Scissors Cutting Out Spacer Text',
        shortCallout: 'Splice Cut',
        detail: {
          intuition:
            'Human genes contain long spacer paragraphs called introns. These blue-and-amber scissors spot exact "GT" and "AG" border flags, snip out the coral loop, and stitch the real recipe cleanly together.',
          mechanism:
            'snRNPs (U1, U2, U4/U5/U6) recognize the 5′ GU donor, branchpoint A, and 3′ AG acceptor; mutating GT or AG causes intron retention or exon skipping.',
          evidence:
            'Verified across cryo-EM spliceosome dynamics and thousands of clinical splice-site disease alleles.',
        },
      },
      {
        id: 'hs-ribosome',
        x: 80,
        y: 54,
        zoomScale: 1.25,
        tier: 'verified',
        title: 'Ribosome Translating Triplet Codons',
        newcomerTitle: 'Protein Builder Reading 3-Letter Words',
        shortCallout: 'Ribosome Protein Chain',
        detail: {
          intuition:
            'The ribosome slides along the edited RNA reading 3 letters at a time (AUG, GAG, AAG…). Each 3-letter word calls in one matching amino acid bead to grow a protein chain.',
          mechanism:
            '64 triplet codons deterministically specify 20 standard amino acids plus 3 stop signals (UAA, UAG, UGA); frameshifts scramble every downstream triplet.',
          evidence:
            'Universal genetic code deciphered 1961–1966; ribosomal cryo-EM (Ramakrishnan, Steitz, Yonath).',
        },
      },
      {
        id: 'hs-folding-limit',
        x: 76,
        y: 26,
        zoomScale: 1.28,
        tier: 'debated',
        title: 'Where Rules End: Folding & Splicing Variants',
        newcomerTitle: 'Where Certainty Stops: 3D Folding & Splicing Mixes',
        shortCallout: 'Uncharted Intron Mist',
        detail: {
          intuition:
            'Predicting the exact string of protein beads is 100% solved! Yet knowing how one rare letter swap changes the protein’s 3D fold in a crowded cell—or which mix of cut-and-pasted parts a brain cell prefers—often remains unconfirmed.',
          mechanism:
            '~95% of multi-exon human genes undergo alternative splicing; tissue-specific isoform functions and rare missense stability impacts frequently exceed pure sequence rules.',
          evidence:
            'GTEx isoform catalogs & AlphaFold3/MAVE limitations demonstrate why experimental validation remains essential.',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Unzipping & Photocopying the Master Book',
        diagramId: 'pol2-unzip',
        hotspotId: 'hs-pol2',
        tier: 'verified',
        copy: {
          intuition:
            'DNA stays safely inside the cell center like a rare master reference book. A copying enzyme makes disposable RNA notes of one gene at a time.',
          mechanism:
            '5′-capped pre-mRNA elongates at ~2,000 nucleotides per minute with proofreading fidelity.',
          evidence:
            'Single-molecule optical tweezers and cryo-EM elongation complexes.',
        },
      },
      {
        stepNumber: 2,
        title: 'Snipping Out Spacer Loops at Exact GT…AG Flags',
        diagramId: 'splice-lariat',
        hotspotId: 'hs-spliceosome',
        tier: 'verified',
        copy: {
          intuition:
            'Molecular scissors cut out coral spacer loops wherever they spot exact "GT" and "AG" border flags. Breaking even ONE flag letter causes blood diseases like β-thalassemia.',
          mechanism:
            'Canonical 5′ GT and 3′ AG dinucleotides anchor U1/U2AF binding; alternative splicing mixes exons to build multiple proteins from one gene.',
          evidence:
            'ClinVar catalogs thousands of verified canonical ±1/±2 splice disruption variants.',
        },
      },
      {
        stepNumber: 3,
        title: 'Three Letters = One Protein Building Block',
        diagramId: 'ribosome-triplet',
        hotspotId: 'hs-ribosome',
        tier: 'verified',
        copy: {
          intuition:
            'The protein builder reads edited RNA strictly in 3-letter words. Because there are no spaces between words, deleting even 1 single letter scrambles every word after it!',
          mechanism:
            'Frameshift indels shift the triplet reading frame until hitting a premature stop codon, triggering Nonsense-Mediated mRNA Decay (NMD).',
          evidence:
            '100% deterministic codon-to-amino-acid table across human biology.',
        },
      },
      {
        stepNumber: 4,
        title: 'Choose Your Zoom: Proven Typo vs. Uncertain Result',
        diagramId: 'vus-cliff',
        hotspotId: 'hs-folding-limit',
        tier: 'unknown',
        copy: {
          intuition:
            'Pick a path below: follow ONE single letter swap all the way to human red blood cells (100% proven), OR see why nearly half of medical DNA results still leave doctors saying "Uncertain."',
          mechanism:
            'Contrasts solved Mendelian structural mechanisms (HBB Glu6Val) against unassayed missense variants (BRCA1 VUS) and Unknome proteins.',
          evidence:
            'Pauling 1949 / Ingram 1957 vs. modern ClinVar ~47% VUS landscape.',
        },
      },
    ],
    canvasPortals: [
      { targetId: 'single-letter-fate', label: 'Zoom: One Letter Typo', x: 20, y: 66 },
      { targetId: 'unknome-vus-frontier', label: 'Zoom: Uncertain DNA Tests (VUS)', x: 76, y: 34 },
    ],
    branches: [
      {
        targetId: 'single-letter-fate',
        title: 'Zoom to 1 Letter Out of 6 Billion',
        scale: 'Single Letter',
        tier: 'verified',
        question: 'See visually how changing one single A to T transforms hemoglobin and red blood cells.',
      },
      {
        targetId: 'unknome-vus-frontier',
        title: 'Jump to the Uncertain Variant & Mystery Frontier',
        scale: 'Unknown Frontier',
        tier: 'unknown',
        question: 'If we know every 3-letter word, why are 47% of patient DNA results still "Uncertain"?',
      },
    ],
  },

  'single-letter-fate': {
    id: 'single-letter-fate',
    parentId: 'molecular-factory',
    level: 2,
    shortTitle: 'One Letter Fate',
    title: 'One Letter Out of Six Billion: Single Typo to Human Cell',
    scaleBadge: '0.34 nm ➔ 8 µm · Multi-Scale Causal Chain',
    newcomerScale: 'Single Base Pair ➔ Whole Blood Cell',
    illustration: '/illustrations/mutation-impact.webp',
    fallbackIllustration: '/illustrations/mutation-impact.png',
    scene3d: 'helix3d',
    lead: {
      intuition:
        'This illustration connects DNA atoms straight to whole human cells: one glowing coral letter swap in the blood gene makes oxygen-carrying hemoglobin stick together into rigid rods, bending round red blood cells into crescents.',
      mechanism:
        'HBB c.20A>T (rs334, classic Glu6Val) replaces negatively charged surface Glutamate with hydrophobic Valine; deoxygenated HbS polymerizes into 14-strand fibers, distorting erythrocytes.',
      evidence:
        'Pauling et al., Science 1949; Ingram, Nature 1957; ClinVar 4★ Pathogenic & MalariaGEN protective heterozygote GWAS.',
    },
    hotspots: [
      {
        id: 'hs-single-rung',
        x: 20,
        y: 46,
        zoomScale: 1.26,
        tier: 'verified',
        title: 'One Base Swap: GAG → GTG (rs334)',
        newcomerTitle: 'One Single Letter Flips (A → T)',
        shortCallout: 'One Letter Flip (A → T)',
        detail: {
          intuition:
            'Out of 6.1 billion DNA letters, changing ONE single A to T flips one 3-letter word from water-loving Glutamate to sticky, oil-like Valine.',
          mechanism:
            'A>T transversion at chr11:5,227,002 (GRCh38) swaps acidic Glu for nonpolar Val on the outer β-globin helix.',
          evidence:
            'Verified via Sanger sequencing, ClinVar Pathogenic consensus, and CRISPR prime-editing rescue.',
        },
      },
      {
        id: 'hs-polymer-fiber',
        x: 56,
        y: 48,
        zoomScale: 1.26,
        tier: 'verified',
        title: 'Hydrophobic Sticky Patch & Rigid Polymer',
        newcomerTitle: 'Sticky Proteins Snap Into Rigid Rods',
        shortCallout: 'Sticky Protein Rods',
        detail: {
          intuition:
            'Because oily Valine avoids surrounding cell water, when hemoglobin drops off oxygen, mutated proteins lock together into stiff molecular cables.',
          mechanism:
            'Val6 docks into a hydrophobic EF-helix pocket (Phe85/Leu88) of an adjacent β-globin tetramer, nucleating rigid double-stranded polymers.',
          evidence:
            'Solved by X-ray crystallography and cryo-EM fiber reconstruction.',
        },
      },
      {
        id: 'hs-red-cells',
        x: 80,
        y: 62,
        zoomScale: 1.25,
        tier: 'verified',
        title: 'Biconcave Healthy vs. Sickled Red Cell',
        newcomerTitle: 'Smooth Donut Cell vs. Sickled Cell',
        shortCallout: 'Round vs. Sickle Cell',
        detail: {
          intuition:
            'Soft donut-shaped red blood cells glide easily through tiny vessels. Rigid protein rods stretch the cell into a stiff crescent—yet inheriting just ONE copy strongly protects against deadly malaria!',
          mechanism:
            'Homozygous HbSS causes sickle-cell anemia; heterozygous HbAS confers ~90% protection against severe Plasmodium falciparum malaria.',
          evidence:
            'Classic balanced polymorphism; FDA-approved Casgevy CRISPR therapy cures symptoms by reactivating fetal HbF via BCL11A enhancer.',
        },
      },
      {
        id: 'hs-modifier-mystery',
        x: 44,
        y: 30,
        zoomScale: 1.25,
        tier: 'correlated',
        title: 'Modifier Mystery: Same Mutation, Different Lives',
        newcomerTitle: 'Why Identical Typos Affect People Differently',
        shortCallout: 'Hidden Modifier Genes',
        detail: {
          intuition:
            'Even in the best-understood genetic condition in history, two people with the EXACT same A→T letter swap can have very different pain levels because background dimmer switches vary.',
          mechanism:
            'Trans-acting enhancers at BCL11A and HBS1L-MYB shift residual fetal hemoglobin (HbF) concentration, partially buffering HbS polymerization.',
          evidence:
            'GWAS & polygenic modifier research ongoing to explain full clinical heterogeneity.',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'One Rung Out of 3 Billion Pairs Flips',
        diagramId: 'sickle-polymer',
        hotspotId: 'hs-single-rung',
        tier: 'verified',
        copy: {
          intuition:
            'Look at the glowing coral rung on the left: swapping one letter turns Glutamate into Valine. Swap the 3rd letter of that same word (GAG→GAA) instead, and NOTHING changes!',
          mechanism:
            'Demonstrates exact biochemical polarity sensitivity vs. third-base wobble redundancy in the genetic code.',
          evidence:
            '100% deterministic via standard codon table + β-globin peptide chemistry.',
        },
      },
      {
        stepNumber: 2,
        title: 'Sticky Proteins Self-Assemble Into Cables',
        diagramId: 'sickle-polymer',
        hotspotId: 'hs-polymer-fiber',
        tier: 'verified',
        copy: {
          intuition:
            'Normally hemoglobin molecules bounce harmlessly apart. One tiny oil-like Valine patch makes thousands snap together like Velcro rods whenever oxygen runs low.',
          mechanism:
            'Deoxygenated T-state conformation exposes the Phe85/Leu88 acceptor pocket that captures Val6.',
          evidence:
            'Atomic-level proof across biochemistry and cryo-EM.',
        },
      },
      {
        stepNumber: 3,
        title: 'One Copy Fights Malaria; Gene Editing Flips a Backup Switch',
        diagramId: 'lactase-switch',
        hotspotId: 'hs-red-cells',
        tier: 'verified',
        copy: {
          intuition:
            'In 2023, the first CRISPR gene-editing cure did not even repair the blood gene directly—it flipped a separate dimmer switch so adults keep making healthy baby hemoglobin!',
          mechanism:
            'Disrupting the erythroid +58 kb BCL11A enhancer reactivates γ-globin (HbF), blocking HbS fiber polymerization.',
          evidence:
            'Casgevy (exagamglogene autotemcel) clinical trials proved durable transfusion independence.',
        },
      },
      {
        stepNumber: 4,
        title: 'The Limit: Why Can’t Doctors Predict Every Typo Like This?',
        diagramId: 'vus-cliff',
        hotspotId: 'hs-modifier-mystery',
        tier: 'unknown',
        copy: {
          intuition:
            'Solving sickle cell took 75 years of crystal snapshots and patient studies. For thousands of rare changes in genes like BRCA1, science still does NOT know if one swap breaks the protein!',
          mechanism:
            'Predicting subtle thermodynamic ΔΔG stability shifts and clinical penetrance from DNA sequence alone remains incomplete without MAVE/ClinVar proof.',
          evidence:
            'Zoom next to Terra Incognita or test mutations live inside the 3D Mutation Lab.',
        },
      },
    ],
    canvasPortals: [
      { targetId: 'unknome-vus-frontier', label: 'Zoom: Why 47% Are Uncertain', x: 44, y: 36 },
    ],
    branches: [
      {
        targetId: 'unknome-vus-frontier',
        title: 'Explore Why Science Stops at Uncertain Variants (VUS)',
        scale: 'Unknown Frontier',
        tier: 'unknown',
        question: 'Contrast HBB certainty with BRCA1 uncertain results and the 2,500 mystery genes.',
      },
    ],
    externalLaunch: {
      tab: 'sandbox',
      templateId: 'hbb',
      label: 'Edit Hemoglobin DNA Yourself in 3D Lab →',
    },
  },

  'unknome-vus-frontier': {
    id: 'unknome-vus-frontier',
    parentId: 'cell-root',
    level: 2,
    shortTitle: 'The Unknown Frontier',
    title: 'Terra Incognita: Mystery Genes & Uncertain Test Results',
    scaleBadge: 'Frontier · 20% Sequence + 47% Clinical Variants Unknown',
    newcomerScale: 'Frontier · Where Solved Science Meets Honest Mystery',
    illustration: '/illustrations/unknome-frontier.webp',
    fallbackIllustration: '/illustrations/unknome-frontier.png',
    scene3d: 'frontier3d',
    lead: {
      intuition:
        'Look at where DNA science stands today: on the left, crisp emerald ribbons show proteins we have solved down to every atom. On the right, glowing coral mist shows honest mystery—2,500+ unnamed human genes and nearly half of all patient DNA test findings.',
      mechanism:
        'Separates the 3.2% causally verified functional core from 11.8% statistical correlations, 65% actively debated repetitive/pervasive space, 20% unmapped T2T/Unknome territory, and ~47% ClinVar Variants of Uncertain Significance.',
      evidence:
        'T2T-CHM13v2.0 (PMID:35357919), Unknome (PMID:37552676), and live NCBI ClinVar counts.',
    },
    hotspots: [
      {
        id: 'hs-solved-core',
        x: 24,
        y: 44,
        zoomScale: 1.25,
        tier: 'verified',
        title: 'Solved Atomic Core (3.2% Genome · 47% ClinVar)',
        newcomerTitle: 'Solved Core (3.2% of DNA · 47% of Patient Tests Settled)',
        shortCallout: 'Solved 3.2% Atomic Core',
        detail: {
          intuition:
            'Crisp, mapped biological machinery where scientists watched exact cause-and-effect work in living cells and verified medical test results across multiple hospitals.',
          mechanism:
            'Characterized coding domains (e.g., BRCA1 RING/BRCT, HBB tetramer), canonical GT–AG splicing, and validated enhancers.',
          evidence:
            'ClinVar 2★–4★ guidelines + saturation genome editing (Findlay et al., Nature 2018, PMID:30209399).',
        },
      },
      {
        id: 'hs-binding-pockets',
        x: 34,
        y: 66,
        zoomScale: 1.26,
        tier: 'correlated',
        title: 'Statistical Clues & Conserved Pockets (11.8%)',
        newcomerTitle: 'Study Clues & Animal Comparisons (11.8%)',
        shortCallout: '11.8% Mammal Clues',
        detail: {
          intuition:
            'DNA stretches preserved across 240 mammal species or flagged repeatedly in big population health studies—strong smoke signals pointing to biology still being unraveled.',
          mechanism:
            'Zoonomia evolutionary constraint and NHGRI-EBI GWAS linkage blocks awaiting causal fine-mapping.',
          evidence:
            'Christmas et al., Science 2023 (PMID:37104599).',
        },
      },
      {
        id: 'hs-unknome-mist',
        x: 62,
        y: 52,
        zoomScale: 1.25,
        tier: 'unknown',
        title: 'The 2,500-Gene "Unknome" (C11orf96, TMEM254)',
        newcomerTitle: 'The ~2,500 Mystery Genes ("Unknome")',
        shortCallout: '~2,500 Unknome Genes',
        detail: {
          intuition:
            'Human protein machines whose DNA letters we read cleanly and whose cells actively build—yet nobody knows what job they actually perform inside your body.',
          mechanism:
            'Understudied conserved ORFs omitted from historical research funding due to publication bias toward well-known pathways.',
          evidence:
            'Rocha et al., PLoS Biology 2023 knocked down Unknome orthologs and immediately uncovered unexpected fertility & stress phenotypes!',
        },
      },
      {
        id: 'hs-vus-cliff',
        x: 78,
        y: 66,
        zoomScale: 1.25,
        tier: 'unknown',
        title: 'The 47% Clinical VUS Cliff (BRCA1 >4,800 VUS)',
        newcomerTitle: '47% Uncertain Patient Results ("VUS")',
        shortCallout: '47% Uncertain VUS Cliff',
        detail: {
          intuition:
            'When a patient gets tested for cancer genes like BRCA1 today, doctors often report a "VUS" (Variant of Uncertain Significance): "We see this rare change, and science cannot yet tell if it is harmless or harmful."',
          mechanism:
            'Rare missense and UTR variants lacking family co-segregation, diverse population allele frequencies, or functional MAVEs.',
          evidence:
            'Live MyVariant/ClinVar queries inside ExploreDna Inspector show ~4,886 BRCA1 VUS alongside ~3,933 pathogenic alleles!',
        },
      },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Reading All 3.055B Letters Was Only Chapter 1',
        diagramId: 'solved-vs-mystery',
        hotspotId: 'hs-solved-core',
        tier: 'verified',
        copy: {
          intuition:
            'Finishing the full human DNA sequence in 2022–2023 gave us every single letter on paper—yet owning a dictionary in an unfamiliar dialect does not automatically tell you what every paragraph means.',
          mechanism:
            'Sequence completeness decoupled physical assembly from functional and clinical annotation.',
          evidence:
            'T2T-CHM13v2.0 (2022) & T2T-Y (2023).',
        },
      },
      {
        stepNumber: 2,
        title: 'Meet the "Unknome": Unnamed Human Machines',
        diagramId: 'unknome-question',
        hotspotId: 'hs-unknome-mist',
        tier: 'unknown',
        copy: {
          intuition:
            'Over 2,500 active human genes still carry placeholder street-address names like C11orf96 or TMEM254 simply because earlier research focused heavily on the same famous 10% of genes.',
          mechanism:
            'Global genome-wide CRISPR screens and Pharos Tdark initiatives are systematically knocking out Unknome proteins to assign first-ever biological functions.',
          evidence:
            'Rocha et al., PLoS Biol 2023 (PMID:37552676).',
        },
      },
      {
        stepNumber: 3,
        title: 'The Uncertain Patient Result Problem (47% VUS)',
        diagramId: 'vus-cliff',
        hotspotId: 'hs-vus-cliff',
        tier: 'unknown',
        copy: {
          intuition:
            'Even in famous cancer gene BRCA1, more rare changes sit in the "Uncertain" bucket (4,886) than in the "Confirmed Risk" bucket (3,933)! Honest science never guesses on patient risk.',
          mechanism:
            'ACMG/AMP 2015 clinical standards prohibit treating computational scores (like CADD) alone as diagnostic proof.',
          evidence:
            'Richards et al., Genet Med 2015 (PMID:25741868); live ClinVar counts via MyVariant.info.',
        },
      },
      {
        stepNumber: 4,
        title: 'Look Up Real Genes & Patient Variants Yourself',
        diagramId: 'transposon-sea',
        hotspotId: 'hs-binding-pockets',
        tier: 'correlated',
        copy: {
          intuition:
            'Use the Live Genome Search tool below to look up BRCA1, mystery gene C11orf96, proven sickle-cell rs334, or a real uncertain patient change (rs587781623) right now!',
          mechanism:
            'Live queries aggregate Ensembl GRCh38, MyGene.info, and MyVariant ClinVar/gnomAD/CADD data transparently.',
          evidence:
            'Connected to rest.ensembl.org, myvariant.info, and mygene.info.',
        },
      },
    ],
    canvasPortals: [],
    branches: [
      {
        targetId: 'cell-root',
        title: 'Zoom Back Out to the Living Cell',
        scale: 'Cell Overview',
        tier: 'verified',
        question: 'Return to the overview or choose a new zoom path from inside the nucleus.',
      },
    ],
    externalLaunch: {
      tab: 'inspector',
      mode: 'gene',
      query: 'BRCA1',
      label: 'Check Live BRCA1: 3,933 Risk vs. 4,886 Uncertain →',
    },
  },
};
