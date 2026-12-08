import { useEffect, useRef, useState } from 'react';
import { EXPEDITION_NODES, EXPEDITION_ORDER } from '../data/expeditionNodes.js';
import { ILLUSTRATION_DATA_URLS } from '../data/illustrationDataUrls.js';
import { CELL_IDENTITY_MATRIX, SANDBOX_TEMPLATES } from '../data/curatedLoci.js';
import { CHROMOSOMES_T2T } from '../data/chromosomesT2T.js';
import { EPISTEMIC_TIERS } from '../data/epistemicTiers.js';
import { simulateLocusExpression } from '../utils/dnaEngine.js';
import Dna3DCanvas from './Dna3DCanvas.jsx';

const SCALE_STOPS = [
  { id: 'cell-root', short: 'Cell 10µm', timeline: '1. Cell' },
  { id: 'chromosomes-frontier', short: 'Chr 5µm', timeline: '2. Chromosomes' },
  { id: 'chromatin-origami', short: 'Loop 30nm', timeline: '3. Folding Loops' },
  { id: 'molecular-factory', short: 'Factory 2nm', timeline: '4. Protein Factory' },
  { id: 'single-letter-fate', short: 'Typo 0.34nm', timeline: '5. One-Letter Typo' },
  { id: 'unknome-vus-frontier', short: 'Mystery', timeline: '6. Mystery Frontier' },
];

const DEFAULT_SCRUBS = {
  'cell-root': 18,
  'chromosomes-frontier': 84,
  'chromatin-origami': 82,
  'molecular-factory': 48,
  'single-letter-fate': 56,
  'unknome-vus-frontier': 82,
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function buildDynamicState(nodeId, val, depthLens) {
  const lens = depthLens || 'intuition';

  if (nodeId === 'cell-root') {
    if (val <= 38) {
      return {
        tier: 'verified',
        statusTag: 'Eye Cell · RHO Vision Switch ON',
        text: {
          intuition:
            'Every cell holds the same 6.1-billion-letter DNA book. Inside this eye cell, vision genes unwind brightly in the open center while heart recipes stay padlocked against the edge.',
          mechanism:
            'Active H3K27ac euchromatin opens the rhodopsin (RHO) hub in the nuclear interior for RNA Pol II while cardiac MYH7 stays sequestered in peripheral H3K9me3 lamina domains.',
          evidence:
            'Roadmap Epigenomics (Nature 2015, PMID:25693563) verified identical primary sequences yet tissue-exclusive chromatin accessibility across 111 cell types.',
        }[lens],
      };
    }
    if (val <= 72) {
      return {
        tier: 'verified',
        statusTag: 'Heart Cell · Zero Letters Changed',
        text: {
          intuition:
            'Not a single DNA letter changed—yet shifting which chapters open turns the exact same cell into a beating heart muscle cell (MYH7 glowing ON, eye chapters locked).',
          mechanism:
            'Lineage transcription factors remodel nucleosome occupancy, shifting MYH7 to interior transcription factories while compacting photoreceptor opsins.',
          evidence:
            'CRISPR epigenome editing (dCas9-p300 / KRAB) causally flips gene output without altering any genomic base pair.',
        }[lens],
      };
    }
    return {
      tier: 'unknown',
      statusTag: '~2,500 Active Mystery Genes (Unknome)',
      text: {
        intuition:
          'Right beside famous genes, coral clusters like C11orf96 and TMEM254 are actively copied inside living cells—yet science still does not know what job they perform.',
        mechanism:
          'Conserved human ORFs exhibit clear promoter H3K4me3 and spliced GTEx transcripts yet sit in the "Tdark" proteome with unmapped substrates.',
        evidence:
          'Human Unknome Survey (Rocha et al., PLoS Biol 2023, PMID:37552676): >2,500 human genes lack confident functional annotation.',
      }[lens],
    };
  }

  if (nodeId === 'chromosomes-frontier') {
    if (val < 50) {
      return {
        tier: 'correlated',
        statusTag: '2003 Draft · 92% Mapped (~8% Blank)',
        text: {
          intuition:
            'For 20 years after the Human Genome Project, ~240 million repetitive letters—including centromere waists and half of Chromosome Y—remained unreadable gaps.',
          mechanism:
            'Short-read sequencing could not span multi-megabase α-satellite centromeric arrays, acrocentric rDNA stalks, or Yq12 heterochromatin repeats.',
          evidence:
            'GRCh38 retained ~150+ Mb of unresolved gaps and artificial satellite placeholders prior to ultra-long nanopore & HiFi assembly.',
        }[lens],
      };
    }
    return {
      tier: 'unknown',
      statusTag: '2023 Complete (100% T2T) · Only 3.2% Coding',
      text: {
        intuition:
          'Read tip-to-tip in 2022–2023, all 24 volumes are now 100% sequenced. The surprise: only 3.2% makes proteins—the rest mixes switches, echoes, and poorly understood repeats.',
        mechanism:
          'T2T-CHM13v2.0 + T2T-Y resolved 3.055 Gb end-to-end (~19,969 protein-coding genes), exposing dense pericentromeric methylation and Y palindromes.',
        evidence:
          'Nurk et al., Science 2022 (PMID:35357919) and Rhie et al., Nature 2023 (PMID:37612512) completed the first gapless human haploid and Y sequences.',
      }[lens],
    };
  }

  if (nodeId === 'chromatin-origami') {
    if (val < 38) {
      return {
        tier: 'unknown',
        statusTag: `Unfolded Fiber · Gene Output ~${Math.round(8 + val * 0.4)}%`,
        text: {
          intuition:
            'When DNA lies unfolded, a remote control switch 1,000,000 letters away cannot reach the gene starter—so protein copying stalls near zero.',
          mechanism:
            'Without CTCF/Cohesin loop extrusion, linear genomic distance (~1 Mb along chr7q36) physically isolates the distal enhancer from the basal promoter.',
          evidence:
            'Degrading RAD21/Cohesin eliminates TAD contact peaks on Hi-C maps and collapses enhancer-dependent transcription.',
        }[lens],
      };
    }
    if (val < 74) {
      return {
        tier: 'debated',
        statusTag: `Folding in 3D (${val}%) · Loop Forming`,
        text: {
          intuition:
            'Ring-shaped cellular motors are pinching 2 meters of DNA into a compact 3D origami loop—pulling that million-letter-distant dimmer switch toward the gene starter.',
          mechanism:
            'Cohesin extrudes chromatin fibers until stalled at convergent CTCF motifs, dynamically bridging enhancer and promoter hubs in 3D space.',
          evidence:
            'Live single-molecule imaging captures reversible loop extrusion and transient enhancer-promoter kisses prior to transcriptional bursts.',
        }[lens],
      };
    }
    return {
      tier: 'verified',
      statusTag: `3D Origami Locked · Gene Copying ${Math.round(78 + ((val - 74) / 26) * 22)}% ON`,
      text: {
        intuition:
          'Locked in 3D by the Cohesin ring, the remote switch touches the gene starter directly—sparks of emerald RNA messages stream out immediately.',
        mechanism:
          'TAD juxtaposition concentrates Mediator, p300/H3K27ac, and RNA Pol II across the enhancer-promoter bridge for productive elongation.',
        evidence:
          'Verified at the SHH–ZRS limb locus (Lettice et al., PMID:12837695; Williamson et al., Nat Genet 2016).',
      }[lens],
    };
  }

  if (nodeId === 'molecular-factory') {
    if (val <= 35) {
      return {
        tier: 'correlated',
        statusTag: 'Stage 1 · Copying RNA Messages',
        text: {
          intuition:
            'Cellular printers unzip the double helix and stream single-strand RNA copies (A↔U, C↔G), yet cells also transcribe millions of mysterious non-coding stretches.',
          mechanism:
            'RNA Polymerase II melts ~14 bp of B-DNA and synthesizes pre-mRNA 5′→3′, alongside pervasive low-abundance enhancer and antisense transcripts.',
          evidence:
            'ENCODE3 documents biochemical RNA contact across ~80% of bases while Zoonomia shows only ~10.7% under mammalian purifying constraint.',
        }[lens],
      };
    }
    if (val <= 70) {
      return {
        tier: 'verified',
        statusTag: 'Stage 2 · Precision Intron Splice (GT…AG)',
        text: {
          intuition:
            'Molecular scissors spot exact GT…AG start/stop markers to snip out long spacer segments (introns), stitching together clean protein-building instructions.',
          mechanism:
            'The spliceosome recognizes 5′ GU and 3′ AG splice sites plus branchpoint adenosine, excising lariat introns before nuclear export.',
          evidence:
            'Cryo-EM atomic structures prove the catalytic two-step transesterification mechanism across human pre-mRNA splicing.',
        }[lens],
      };
    }
    return {
      tier: 'unknown',
      statusTag: 'Stage 3 · Ribosome Chain & ~35% Shape-Shifting Limit',
      text: {
        intuition:
          'Ribosomes read 3 letters at a time into amino-acid beads that fold into 3D machines—yet ~35% of human protein regions stay fluid and shape-shifting, defying static predictions.',
        mechanism:
          'Peptidyl transferase reads triplet codons via tRNA anticodons, while intrinsically disordered regions (IDRs) undergo dynamic context-dependent folding.',
        evidence:
          'Even after AlphaFold2/3 breakthroughs, dynamic cellular condensates and allosteric complexes require live experimental assays.',
      }[lens],
    };
  }

  if (nodeId === 'single-letter-fate') {
    if (val < 50) {
      return {
        tier: 'verified',
        statusTag: 'Healthy Blood Recipe · GAG (Glu) · Round Cell',
        text: {
          intuition:
            'With the normal A letter in place (GAG), red blood cells build smooth, non-stick hemoglobin spheres that glide effortlessly through narrow vessels.',
          mechanism:
            'Codon 6 GAG encodes hydrophilic Glutamate on the outer surface of β-globin tetramers, preserving soluble hemoglobin inside biconcave erythrocytes.',
          evidence:
            'ClinVar Benign/Reference baseline for HBB p.Glu7 (legacy codon 6) across global reference cohorts.',
        }[lens],
      };
    }
    return {
      tier: 'unknown',
      statusTag: 'Sickle Typo · GTG (Val) · Unresolved Modifiers',
      text: {
        intuition:
          'Swapping 1 letter (A → T) turns GAG into GTG. Hemoglobin sticks into stiff rods that warp red blood cells into sickles—yet hidden modifier genes still leave doctors unable to predict exact severity.',
        mechanism:
          'HBB c.20A>T (p.Glu7Val) exposes a hydrophobic Val6 patch on deoxygenated HbS polymers, while epistatic modifiers (BCL11A, HbF, α-thalassemia) govern clinical penetrance.',
        evidence:
          'Ingram (Nature 1957) proved the 1-aa causal link; modern GWAS still discovers unexplained polygenic severity modifiers.',
      }[lens],
    };
  }

  // 'unknome-vus-frontier'
  if (val < 25) {
    return {
      tier: 'verified',
      statusTag: '3.2% Genome · Proven Mechanism',
      text: {
        intuition:
          'Only ~3.2% of our 6.1 billion letters comprises proven protein recipes and verified switches where changing a base predicts clear molecular mechanics.',
        mechanism:
          'Protein-coding exons (~1.5%) plus functionally validated cis-regulatory promoters, enhancers, and canonical splice elements (~1.7%).',
        evidence:
          'T2T-CHM13v2.0 annotation + ClinVar >=2★ expert panels + experimental CRISPR perturbation maps.',
      }[lens],
    };
  }
  if (val < 50) {
    return {
      tier: 'correlated',
      statusTag: '11.8% Genome · Evolution & Statistical Signals',
      text: {
        intuition:
          'Another ~11.8% shows clear evolutionary conservation across 240 mammals or population health links—strong smoke signals, often missing the exact cellular chain.',
        mechanism:
          'GWAS non-coding risk loci (p < 5e-8) and Zoonomia constrained bases awaiting causal effector gene and tissue resolution.',
        evidence:
          'Christmas et al., Science 2023 (PMID:37104599) & NHGRI-EBI GWAS Catalog.',
      }[lens],
    };
  }
  if (val < 75) {
    return {
      tier: 'debated',
      statusTag: '65% Genome · Active Scientific Debate',
      text: {
        intuition:
          'Roughly 65% of DNA carries faint enzyme touches or ancient viral echoes—scientists actively debate how much is delicate wiring vs. neutral background static.',
        mechanism:
          'Pervasive low-level transcription, LINE/SINE/ERV relics, and conflicting clinical assertions across genetic testing laboratories.',
        evidence:
          'Reflects the landmark ENCODE3 (~80% biochemical contact) vs. evolutionary neutral-drift critique.',
      }[lens],
    };
  }
  return {
    tier: 'unknown',
    statusTag: '20% Dark Genome · 47% of Patient Tests Uncertain (VUS)',
    text: {
      intuition:
        'Nearly half (47%) of real human DNA variations logged in hospital databases return as "Uncertain Significance" (VUS)—letters we read perfectly, whose health effect remains unknown.',
      mechanism:
        'Out of >2.4 million NCBI ClinVar variants, ~47% carry Uncertain Significance alongside ~2,500+ Unknome genes lacking pathway substrates.',
      evidence:
        'ClinVar clinical variant distribution (2024–2025) & ACMG/AMP 2015 clinical interpretation framework (PMID:25741868).',
    }[lens],
  };
}

export default function ExpeditionView({
  depthLens,
  activeNodeId,
  visitedNodeIds,
  xrayMode,
  onToggleXray,
  onSelectNode,
  onLaunchTab,
  onLaunchInspector,
  scrollJumpRequest,
}) {
  const simple = depthLens === 'intuition';
  const chapterRefs = useRef([]);

  const [scrollProgress, setScrollProgress] = useState(() => {
    const idx = EXPEDITION_ORDER.indexOf(activeNodeId);
    return idx >= 0 ? idx : 0;
  });
  const [scrubValues, setScrubValues] = useState(DEFAULT_SCRUBS);
  const [selectedCallout, setSelectedCallout] = useState(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 900 : false
  );

  // Sync external node jumps (e.g. clicking "Return to Zoom Story" or wordmark)
  useEffect(() => {
    if (!scrollJumpRequest?.nodeId) return;
    const idx = EXPEDITION_ORDER.indexOf(scrollJumpRequest.nodeId);
    if (idx >= 0 && chapterRefs.current[idx]) {
      chapterRefs.current[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollJumpRequest]);

  // Continuous scroll progress observer + mobile breakpoint watcher
  useEffect(() => {
    let raf = 0;

    function updateScrollState() {
      raf = 0;
      const mobileNow = window.innerWidth < 900;
      setIsMobile((prev) => (prev === mobileNow ? prev : mobileNow));

      const refs = chapterRefs.current;
      if (!refs.length || !refs[0]) return;

      const vh = window.innerHeight || 800;
      const probeY = window.scrollY + vh * 0.42;
      const tops = refs.map((el) => (el ? el.offsetTop : 0));

      let nextProg = 0;
      if (probeY <= tops[0]) {
        nextProg = 0;
      } else if (probeY >= tops[tops.length - 1]) {
        nextProg = tops.length - 1;
      } else {
        for (let i = 0; i < tops.length - 1; i += 1) {
          if (probeY >= tops[i] && probeY <= tops[i + 1]) {
            const span = Math.max(1, tops[i + 1] - tops[i]);
            nextProg = i + (probeY - tops[i]) / span;
            break;
          }
        }
      }

      setScrollProgress(clamp(nextProg, 0, EXPEDITION_ORDER.length - 1));
    }

    function onScrollOrResize() {
      if (!raf) {
        raf = requestAnimationFrame(updateScrollState);
      }
    }

    updateScrollState();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const activeIdx = clamp(Math.round(scrollProgress), 0, EXPEDITION_ORDER.length - 1);
  const currentScrolledId = EXPEDITION_ORDER[activeIdx];
  const localT = clamp(scrollProgress - (activeIdx - 0.5), 0, 1);

  // Sync visited / active node upward cleanly when dominant chapter changes
  useEffect(() => {
    if (currentScrolledId && currentScrolledId !== activeNodeId) {
      onSelectNode(currentScrolledId);
    }
  }, [currentScrolledId, activeNodeId, onSelectNode]);

  function scrollToChapter(indexOrId) {
    const idx =
      typeof indexOrId === 'number'
        ? clamp(indexOrId, 0, EXPEDITION_ORDER.length - 1)
        : Math.max(0, EXPEDITION_ORDER.indexOf(indexOrId));
    const el = chapterRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function updateScrub(nodeId, value) {
    const num = Number(value);
    setScrubValues((prev) => ({ ...prev, [nodeId]: num }));
  }

  const activeNode = EXPEDITION_NODES[currentScrolledId] || EXPEDITION_NODES['cell-root'];
  const activeScrub = scrubValues[activeNode.id] ?? 50;
  const visibleCallout = selectedCallout?.chapterId === activeNode.id ? selectedCallout : null;

  // Compute live 3D sceneProps driven by active chapter & its interactive thumb scrubber
  let liveSceneProps = {};
  if (activeNode.id === 'cell-root') {
    const cid =
      activeScrub <= 38
        ? 'photoreceptor'
        : activeScrub <= 72
        ? 'cardiomyocyte'
        : 'neuron';
    const selectedCell =
      CELL_IDENTITY_MATRIX.cells.find((c) => c.id === cid) || CELL_IDENTITY_MATRIX.cells[0];
    liveSceneProps = {
      cellType: selectedCell.id,
      chromatinStates: selectedCell.chromatinStates,
    };
  } else if (activeNode.id === 'chromosomes-frontier') {
    const reveal = clamp(activeScrub / 100, 0.12, 1);
    liveSceneProps = {
      chromosomes: CHROMOSOMES_T2T,
      selectedChrId: activeScrub >= 50 ? 'Y' : '11',
      t2tReveal: reveal,
    };
  } else if (activeNode.id === 'chromatin-origami') {
    const fold = clamp(activeScrub / 100, 0, 1);
    liveSceneProps = {
      foldProgress: fold,
      loopIntact: fold >= 0.72,
      enhancerActive: fold >= 0.45,
      promoterMethylated: false,
    };
  } else if (activeNode.id === 'molecular-factory') {
    const factorySim = simulateLocusExpression({
      template: SANDBOX_TEMPLATES.hbb,
      mutations: [],
      switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
      depthLens,
    });
    liveSceneProps = {
      sequence: factorySim.mutExon1,
      rnaPeptide: factorySim.mutPeptide,
      mutatedIndices: [],
      spliceBroken: activeScrub >= 36 && activeScrub <= 70,
      transcriptionRate: Math.round(45 + (activeScrub / 100) * 55),
      tier: activeScrub > 70 ? 'unknown' : 'verified',
    };
  } else if (activeNode.id === 'single-letter-fate') {
    const isSickle = activeScrub >= 50;
    const sickleMut = isSickle ? [{ region: 'exon1', index: 19, type: 'sub', base: 'T' }] : [];
    const sickleSim = simulateLocusExpression({
      template: SANDBOX_TEMPLATES.hbb,
      mutations: sickleMut,
      switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
      depthLens,
    });
    liveSceneProps = {
      sequence: sickleSim.mutExon1,
      rnaPeptide: sickleSim.mutPeptide,
      mutatedIndices: sickleMut.map((m) => m.index),
      spliceBroken: false,
      transcriptionRate: 100,
      tier: sickleSim.tier,
    };
  } else {
    const globeTier =
      activeScrub < 25
        ? 'verified'
        : activeScrub < 50
        ? 'correlated'
        : activeScrub < 75
        ? 'debated'
        : 'unknown';
    liveSceneProps = { selectedTier: globeTier };
  }

  // Calibrated kinetic beacons placed strictly in the unobstructed visual zone
  const mobileSlots = [
    { x: 10, y: 15, left: false },
    { x: 64, y: 19, left: true },
    { x: 12, y: 26, left: false },
    { x: 62, y: 30, left: true },
  ];

  const visualBeacons = activeNode.hotspots.map((hs, idx) => {
    let leftPct;
    let topPct;
    let isTagLeft;
    if (isMobile) {
      const slot = mobileSlots[idx % mobileSlots.length];
      leftPct = slot.x;
      topPct = slot.y;
      isTagLeft = slot.left;
    } else {
      leftPct = 48 + clamp((hs.x - 18) * 0.54, 4, 42);
      topPct = 20 + clamp((hs.y - 12) * 0.68, 2, 54);
      isTagLeft = leftPct > 74;
    }
    const rawLabel = simple ? hs.newcomerTitle : hs.title;
    const maxLen = isMobile ? 20 : 28;
    return {
      hs,
      leftPct,
      topPct,
      shortLabel: rawLabel.length > maxLen ? `${rawLabel.slice(0, maxLen - 2)}…` : rawLabel,
      isTagLeft,
    };
  });

  const rulerDotPct = (scrollProgress / (EXPEDITION_ORDER.length - 1)) * 100;

  return (
    <section className="scrolly-expedition" aria-label="Continuous Zoom Visual Expedition">
      {/* Sticky Full-Bleed Living Viewport (100dvh, zero borders) */}
      <div className="scrolly-sticky-stage">
        {/* Layer 1: Cross-Fading & Continuously Zooming Deep-Field WebP Plates */}
        <div className="scrolly-bg-plates" aria-hidden="true">
          {EXPEDITION_ORDER.map((id, idx) => {
            const node = EXPEDITION_NODES[id];
            const dist = Math.abs(scrollProgress - idx);
            const rawWeight = clamp(1 - dist, 0, 1);
            const opacity = rawWeight * (xrayMode ? 0.22 : 0.42);
            const scale = 1.03 + clamp(scrollProgress - idx + 0.5, 0, 1) * 0.14;
            return (
              <img
                key={id}
                src={ILLUSTRATION_DATA_URLS[id] || node.illustration}
                alt=""
                className="scrolly-bg-plate"
                style={{
                  opacity,
                  transform: `scale(${scale.toFixed(3)})`,
                }}
              />
            );
          })}
        </div>

        {/* Layer 2: Directional Obsidian Readability Mask (zero hard edges) */}
        <div
          className={`scrolly-atmosphere-mask ${xrayMode ? 'is-xray-on' : ''}`}
          aria-hidden="true"
        />

        {/* Layer 3: Full-Bleed Live 60fps Interactive 3D Molecular Engine */}
        <Dna3DCanvas
          fullBleed
          scene={activeNode.scene3d}
          scaleBadge={activeNode.scaleBadge}
          xrayMode={xrayMode}
          depthLens={depthLens}
          sceneProps={liveSceneProps}
          cameraZoomBoost={0.92 + localT * 0.18}
          centerBias={isMobile ? { x: 0, y: -0.15 } : { x: 0.17, y: -0.02 }}
          onSelectTarget={(hit) =>
            setSelectedCallout({
              chapterId: activeNode.id,
              title: hit.title,
              tier: hit.tier || 'verified',
              body: hit.subtitle,
            })
          }
        />

        {/* Layer 4: Epistemic X-Ray Floating Telemetry Bar when toggled ON */}
        {xrayMode && (
          <div className="scrolly-xray-hud" role="status">
            <span className="xray-chip is-verified">3.2% Proven</span>
            <span className="xray-chip is-correlated">11.8% Linked</span>
            <span className="xray-chip is-debated">65% Debated</span>
            <span className="xray-chip is-unknown">20% Dark · 47% Patient Tests Uncertain</span>
          </div>
        )}

        {/* Layer 5: Floating Kinetic Hotspots inside the unobstructed molecule field */}
        <div className="kinetic-beacons-layer">
          {visualBeacons.map(({ hs, leftPct, topPct, shortLabel, isTagLeft }) => {
            const isSelected = visibleCallout?.id === hs.id;
            return (
              <button
                key={hs.id}
                id={`kinetic-beacon-${hs.id}`}
                type="button"
                className={`kinetic-hotspot-pin kinetic-hotspot-pin--${hs.tier} ${
                  isSelected ? 'is-selected' : ''
                } ${isTagLeft ? 'is-tag-left' : ''}`}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                onClick={() =>
                  setSelectedCallout((prev) =>
                    prev?.id === hs.id && prev?.chapterId === activeNode.id
                      ? null
                      : {
                          id: hs.id,
                          chapterId: activeNode.id,
                          title: simple ? hs.newcomerTitle : hs.title,
                          tier: hs.tier,
                          body: hs.detail[depthLens] || hs.detail.intuition,
                        }
                  )
                }
                aria-label={shortLabel}
              >
                <span className="kinetic-pin-dot" />
                <span className="kinetic-pin-label">{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Borderless Inspect Callout Toast (above .scrolly-track so never occluded) */}
      {visibleCallout && (
        <div className="floating-callout-toast" role="dialog" aria-label={visibleCallout.title}>
          <div className="floating-callout-head">
            <span
              className="floating-callout-dot"
              style={{ background: EPISTEMIC_TIERS[visibleCallout.tier]?.color || '#2DD4BF' }}
            />
            <strong>{visibleCallout.title}</strong>
            <button
              type="button"
              className="floating-callout-close"
              onClick={() => setSelectedCallout(null)}
              aria-label="Dismiss detail"
            >
              ×
            </button>
          </div>
          <p className="floating-callout-body">{visibleCallout.body}</p>
        </div>
      )}

      {/* Right-Edge Continuous Zoom-Scale Altitude Ruler */}
      <aside className="altitude-ruler" aria-label="Scale Altitude Ruler">
        <div className="altitude-rail">
          <div className="altitude-dot" style={{ top: `${rulerDotPct.toFixed(1)}%` }} />
          {SCALE_STOPS.map((stop, idx) => {
            const isActive = idx === activeIdx;
            const isVisited = visitedNodeIds?.has(stop.id);
            const pct = (idx / (SCALE_STOPS.length - 1)) * 100;
            return (
              <button
                key={stop.id}
                id={`altitude-stop-${idx + 1}`}
                type="button"
                className={`altitude-stop-btn ${isActive ? 'is-active' : ''} ${
                  isVisited ? 'is-visited' : ''
                }`}
                style={{ top: `${pct}%` }}
                onClick={() => scrollToChapter(idx)}
                title={`${stop.timeline} (${stop.short})`}
                aria-label={`Jump to ${stop.timeline}`}
              >
                <span className="altitude-tick" />
                <span className="altitude-label">{stop.short}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Desktop Bottom Continuous Zoom Timeline Bar */}
      <nav className="zoom-timeline-bar" aria-label="Continuous Zoom Chapters">
        <div
          className="zoom-timeline-progress"
          style={{ width: `${rulerDotPct.toFixed(1)}%` }}
          aria-hidden="true"
        />
        {SCALE_STOPS.map((stop, idx) => (
          <button
            key={stop.id}
            id={`timeline-stop-${idx + 1}`}
            type="button"
            className={`zoom-timeline-btn ${idx === activeIdx ? 'is-active' : ''}`}
            onClick={() => scrollToChapter(idx)}
          >
            {stop.timeline}
          </button>
        ))}
      </nav>

      {/* Foreground Continuous-Scroll Unboxed Chapter Narratives */}
      <div className="scrolly-track">
        {EXPEDITION_ORDER.map((id, idx) => {
          const node = EXPEDITION_NODES[id];
          const val = scrubValues[id] ?? 50;
          const dyn = buildDynamicState(id, val, depthLens);
          const scaleText = simple && node.newcomerScale ? node.newcomerScale : node.scaleBadge;

          let scrubberMinLabel = 'Start';
          let scrubberMaxLabel = 'End';
          if (id === 'cell-root') {
            scrubberMinLabel = 'Eye Cell';
            scrubberMaxLabel = 'Mystery Genes';
          } else if (id === 'chromosomes-frontier') {
            scrubberMinLabel = '2003 Draft (92%)';
            scrubberMaxLabel = '2023 Complete (100%)';
          } else if (id === 'chromatin-origami') {
            scrubberMinLabel = 'Unfolded (OFF)';
            scrubberMaxLabel = 'Origami Loop (ON)';
          } else if (id === 'molecular-factory') {
            scrubberMinLabel = 'Copy RNA';
            scrubberMaxLabel = 'Fold Protein';
          } else if (id === 'single-letter-fate') {
            scrubberMinLabel = 'Healthy (GAG)';
            scrubberMaxLabel = 'Sickle Typo (GTG)';
          } else {
            scrubberMinLabel = '3.2% Proven';
            scrubberMaxLabel = '47% Uncertain Tests';
          }

          return (
            <article
              key={id}
              id={`chapter-${id}`}
              ref={(el) => {
                chapterRefs.current[idx] = el;
              }}
              className={`scrolly-chapter ${idx === activeIdx ? 'is-dominant' : ''}`}
              data-chapter-index={idx}
            >
              <div className="scrolly-narrative">
                <div className="scrolly-kicker-row">
                  <span className="scrolly-chapter-num mono">
                    0{idx + 1} / 06 · {scaleText}
                  </span>
                </div>

                <h2 className="scrolly-headline">
                  {id === 'single-letter-fate'
                    ? 'One Letter Changes Everything'
                    : id === 'chromosomes-frontier'
                    ? '24 Volumes, Finally Read End-to-End'
                    : id === 'chromatin-origami'
                    ? 'How 2 Meters of DNA Folds Like Origami'
                    : id === 'molecular-factory'
                    ? 'Inside the Protein Factory'
                    : id === 'cell-root'
                    ? 'One DNA Book, 200 Body Parts'
                    : 'What Science Knows — And Remains Dark'}
                </h2>

                <div className="scrolly-status-tag" data-tier={dyn.tier}>
                  <span className="status-glow-dot" />
                  <span>{dyn.statusTag}</span>
                </div>

                <p className="scrolly-body-text">{dyn.text}</p>

                {/* Chapter-specific Live Micro-Visuals (No Box Borders!) */}
                {id === 'chromosomes-frontier' && (
                  <div className="inline-t2t-bars" aria-hidden="true">
                    <div className="inline-t2t-row">
                      <span>2003 Draft</span>
                      <span>92%</span>
                    </div>
                    <div className="inline-t2t-track">
                      <div className="inline-t2t-fill is-draft" style={{ width: '92%' }} />
                    </div>
                    <div className="inline-t2t-row">
                      <span>2023 Complete (T2T)</span>
                      <span style={{ color: 'var(--tier-verified)' }}>
                        {Math.round(92 + (val / 100) * 8)}%
                      </span>
                    </div>
                    <div className="inline-t2t-track">
                      <div
                        className="inline-t2t-fill is-complete"
                        style={{ width: `${Math.round(92 + (val / 100) * 8)}%` }}
                      />
                    </div>
                  </div>
                )}

                {id === 'single-letter-fate' && (
                  <div className="inline-sickle-morph" aria-label="Red blood cell shape transition">
                    <svg viewBox="0 0 248 42" className="sickle-morph-svg" role="img" aria-label={val >= 50 ? 'Sickle red blood cell shape' : 'Round healthy red blood cell shape'}>
                      {val < 50 ? (
                        <g>
                          <ellipse cx="26" cy="21" rx="18" ry="11" fill="rgba(45,212,191,0.22)" stroke="#2DD4BF" strokeWidth="2.2" />
                          <ellipse cx="26" cy="21" rx="7" ry="4" fill="rgba(45,212,191,0.35)" />
                          <text x="54" y="25" fill="#2DD4BF" fontSize="11.5" fontFamily="JetBrains Mono" fontWeight="700">
                            GAG → Smooth Round Cell
                          </text>
                        </g>
                      ) : (
                        <g>
                          <path
                            d="M 10 26 C 14 7, 38 7, 42 26 C 33 17, 19 17, 10 26 Z"
                            fill="rgba(242,100,68,0.28)"
                            stroke="#F26444"
                            strokeWidth="2.2"
                          />
                          <text x="52" y="25" fill="#F26444" fontSize="11.5" fontFamily="JetBrains Mono" fontWeight="700">
                            GTG → Rigid Sickle Cell
                          </text>
                        </g>
                      )}
                    </svg>
                  </div>
                )}

                {/* Tactile Bioluminescent Thumb Scrubber */}
                <div className="futuristic-scrubber">
                  <input
                    id={`scrubber-${id}`}
                    type="range"
                    min="0"
                    max="100"
                    value={val}
                    onChange={(e) => updateScrub(id, e.target.value)}
                    className={`scrubber-range is-${dyn.tier}`}
                    aria-label={`Interactive scrubber for ${node.shortTitle}`}
                    style={{ '--pct': `${val}%` }}
                  />
                  <div className="scrubber-labels">
                    <button
                      type="button"
                      className={`scrubber-end-btn ${val < 50 ? 'is-on' : ''}`}
                      onClick={() => updateScrub(id, 15)}
                    >
                      {scrubberMinLabel}
                    </button>
                    <span className="scrubber-arrow" aria-hidden="true">⇄</span>
                    <button
                      type="button"
                      className={`scrubber-end-btn ${val >= 50 ? 'is-on' : ''}`}
                      onClick={() => updateScrub(id, 88)}
                    >
                      {scrubberMaxLabel}
                    </button>
                  </div>
                </div>

                {/* Branching Zoom / Lab Launch Pills (Borderless translucent) */}
                <div className="scrolly-actions-row">
                  {idx < EXPEDITION_ORDER.length - 1 ? (
                    <button
                      id={`chapter-next-${id}`}
                      type="button"
                      className="futuristic-pill-cta is-primary"
                      onClick={() => scrollToChapter(idx + 1)}
                    >
                      Zoom Deeper: {SCALE_STOPS[idx + 1].timeline.replace(/^\d+\.\s*/, '')} ↓
                    </button>
                  ) : (
                    <>
                      <button
                        id="chapter-launch-inspector"
                        type="button"
                        className="futuristic-pill-cta is-primary"
                        onClick={() => onLaunchInspector('gene', 'C11orf96')}
                      >
                        Search Real Gene Live →
                      </button>
                      <button
                        id="chapter-launch-sandbox"
                        type="button"
                        className="futuristic-pill-cta"
                        onClick={() => onLaunchTab('sandbox', 'hbb')}
                      >
                        3D Mutation Lab
                      </button>
                      <button
                        id="chapter-launch-atlas"
                        type="button"
                        className="futuristic-pill-cta"
                        onClick={() => onLaunchTab('atlas')}
                      >
                        24-Chr Atlas
                      </button>
                    </>
                  )}

                  {id === 'single-letter-fate' && (
                    <button
                      id="chapter-try-sickle-lab"
                      type="button"
                      className="futuristic-pill-cta"
                      onClick={() => onLaunchTab('sandbox', 'hbb')}
                    >
                      Mutate HBB in 3D Lab →
                    </button>
                  )}

                  {idx > 0 && idx < EXPEDITION_ORDER.length - 1 && (
                    <button
                      id={`chapter-xray-inline-${id}`}
                      type="button"
                      className="futuristic-pill-cta"
                      onClick={onToggleXray}
                    >
                      {xrayMode ? 'Return to Biology' : 'Peel Back Dark Genome'}
                    </button>
                  )}
                </div>

                {idx === EXPEDITION_ORDER.length - 1 && (
                  <p className="scrolly-colophon">
                    Science Baseline: T2T-CHM13v2.0 &amp; T2T-Y, GRCh38, ENCODE3, Zoonomia, Human Unknome, and live Ensembl / NCBI ClinVar APIs. Educational tool only — VUS results are never a medical diagnosis.
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
