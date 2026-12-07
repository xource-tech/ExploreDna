import { useState } from 'react';
import { STORY_CHAPTERS } from '../data/storyChapters.js';
import { CELL_IDENTITY_MATRIX, SANDBOX_TEMPLATES } from '../data/curatedLoci.js';
import { CHROMOSOMES_T2T } from '../data/chromosomesT2T.js';
import { EPISTEMIC_TIERS } from '../data/epistemicTiers.js';
import { simulateLocusExpression } from '../utils/dnaEngine.js';
import Dna3DCanvas from './Dna3DCanvas.jsx';
import TierBadge from './TierBadge.jsx';

export default function StoryJourneyView({
  depthLens,
  onNavigateTab,
  onOpenInspectorPreset,
}) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [xrayMode, setXrayMode] = useState(false);
  const [completedChapters, setCompletedChapters] = useState(() => new Set());
  const [lastClickedInfo, setLastClickedInfo] = useState(null);

  // Chapter 1 state (3D Nucleus)
  const [cellId, setCellId] = useState('photoreceptor');
  const [selectedNucGene, setSelectedNucGene] = useState(null);

  // Chapter 2 state (3D 24-Chromosome Ring)
  const [selectedChrId, setSelectedChrId] = useState('Y');

  // Chapter 3 state (3D Chromatin Origami)
  const [loopIntact, setLoopIntact] = useState(true);
  const [enhancerActive, setEnhancerActive] = useState(true);
  const [promoterMethylated, setPromoterMethylated] = useState(false);

  // Chapter 4 state (3D Helix + Polypeptide)
  const [ch4Preset, setCh4Preset] = useState('sickle'); // 'wild' | 'sickle' | 'frameshift' | 'vus'
  const [ch4SelectedBase, setCh4SelectedBase] = useState(19);
  const [ch4ManualMutations, setCh4ManualMutations] = useState([
    { region: 'exon1', index: 19, type: 'sub', base: 'T' },
  ]);

  // Chapter 5 state (3D Frontier Globe)
  const [globeTier, setGlobeTier] = useState(null);

  const chapter = STORY_CHAPTERS[chapterIdx];
  const selectedCell =
    CELL_IDENTITY_MATRIX.cells.find((c) => c.id === cellId) || CELL_IDENTITY_MATRIX.cells[0];
  const selectedChr =
    CHROMOSOMES_T2T.find((c) => c.id === selectedChrId) || CHROMOSOMES_T2T[23];

  // Chapter 4 live simulation
  const ch4Template =
    ch4Preset === 'vus' ? SANDBOX_TEMPLATES.brca1 : SANDBOX_TEMPLATES.hbb;
  const ch4Sim = simulateLocusExpression({
    template: ch4Template,
    mutations: ch4ManualMutations,
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
  });

  function markChapterComplete(chapId) {
    setCompletedChapters((prev) => {
      if (prev.has(chapId)) return prev;
      const next = new Set(prev);
      next.add(chapId);
      return next;
    });
  }

  function handleToggleXray() {
    setXrayMode((prev) => {
      const next = !prev;
      if (chapter.number === 2 && next) {
        markChapterComplete('story-chap-2');
      }
      return next;
    });
  }

  function handleSelect3DTarget(hit) {
    setLastClickedInfo(hit);
    if (chapter.scene === 'nucleus' && hit.kind === 'gene') {
      setSelectedNucGene(hit.symbol);
      if (hit.tier === 'unknown') {
        markChapterComplete('story-chap-1');
      }
    } else if (chapter.scene === 'karyotype3d' && hit.kind === 'chromosome') {
      setSelectedChrId(hit.chrId);
      if (xrayMode || hit.chrId === 'Y' || hit.chrId === '9') {
        markChapterComplete('story-chap-2');
      }
    } else if (chapter.scene === 'chromatin3d') {
      if (hit.kind === 'cohesin') {
        setLoopIntact((v) => !v);
      } else if (hit.kind === 'enhancer') {
        setEnhancerActive((v) => !v);
      } else if (hit.kind === 'promoter') {
        setPromoterMethylated((v) => !v);
      }
      markChapterComplete('story-chap-3');
    } else if (chapter.scene === 'helix3d' && hit.kind === 'base') {
      const bases = ['A', 'T', 'C', 'G'];
      const cur = ch4Template.exon1[hit.index] || 'A';
      const nextBase = bases[(bases.indexOf(cur) + 1) % bases.length];
      setCh4SelectedBase(hit.index);
      setCh4ManualMutations([{ region: 'exon1', index: hit.index, type: 'sub', base: nextBase }]);
      markChapterComplete('story-chap-4');
    } else if (chapter.scene === 'frontier3d' && hit.kind === 'tier') {
      setGlobeTier((prev) => (prev === hit.tier ? null : hit.tier));
      markChapterComplete('story-chap-5');
    }
  }

  function applyCh4Preset(presetKey) {
    setCh4Preset(presetKey);
    if (presetKey === 'wild') {
      setCh4ManualMutations([]);
      setCh4SelectedBase(null);
    } else if (presetKey === 'sickle') {
      setCh4ManualMutations([{ region: 'exon1', index: 19, type: 'sub', base: 'T' }]);
      setCh4SelectedBase(19);
    } else if (presetKey === 'frameshift') {
      setCh4ManualMutations([{ region: 'exon1', index: 4, type: 'del' }]);
      setCh4SelectedBase(4);
      markChapterComplete('story-chap-4');
    } else if (presetKey === 'vus') {
      setCh4ManualMutations([{ region: 'exon1', index: 13, type: 'sub', base: 'G' }]);
      setCh4SelectedBase(13);
      markChapterComplete('story-chap-4');
    }
  }

  // Build sceneProps for Dna3DCanvas
  let sceneProps = {};
  if (chapter.scene === 'nucleus') {
    sceneProps = {
      cellType: cellId,
      chromatinStates: selectedCell.chromatinStates,
      selectedGeneSymbol: selectedNucGene,
    };
  } else if (chapter.scene === 'karyotype3d') {
    sceneProps = {
      chromosomes: CHROMOSOMES_T2T,
      selectedChrId,
    };
  } else if (chapter.scene === 'chromatin3d') {
    sceneProps = {
      loopIntact,
      enhancerActive,
      promoterMethylated,
    };
  } else if (chapter.scene === 'helix3d') {
    sceneProps = {
      sequence: ch4Sim.mutExon1,
      rnaPeptide: ch4Sim.mutPeptide,
      mutatedIndices: ch4ManualMutations.map((m) => m.index),
      selectedIndex: ch4SelectedBase,
      spliceBroken: !ch4Sim.spliceIntact,
      transcriptionRate: ch4Sim.transcriptionRate,
      tier: ch4Sim.tier,
    };
  } else if (chapter.scene === 'frontier3d') {
    sceneProps = {
      selectedTier: globeTier,
    };
  }

  const missionDone = completedChapters.has(chapter.id);

  return (
    <section aria-labelledby="story-section-heading">
      {/* Chapter Progress Stepper */}
      <div className="story-stepper-bar" role="tablist" aria-label="Story Chapters">
        {STORY_CHAPTERS.map((chap, idx) => {
          const isDone = completedChapters.has(chap.id);
          return (
            <button
              key={chap.id}
              id={chap.id}
              type="button"
              role="tab"
              aria-selected={chapterIdx === idx}
              className={`story-step-btn ${chapterIdx === idx ? 'is-active' : ''} ${
                isDone ? 'is-done' : ''
              }`}
              onClick={() => {
                setChapterIdx(idx);
                setLastClickedInfo(null);
              }}
            >
              <span className="mono story-step-num">
                {isDone ? '✓' : `0${chap.number}`}
              </span>
              <span className="story-step-label">{chap.title.split('—')[0].trim()}</span>
            </button>
          );
        })}
      </div>

      {/* Main Split Stage: Interactive 3D Viewport (Left 60%) + Story & Mission Panel (Right 40%) */}
      <div className="story-stage-grid">
        <div className="story-canvas-col">
          <Dna3DCanvas
            scene={chapter.scene}
            scaleBadge={chapter.scaleBadge}
            hintText={chapter.hintText}
            xrayMode={xrayMode}
            onToggleXray={handleToggleXray}
            sceneProps={sceneProps}
            onSelectTarget={handleSelect3DTarget}
            height={470}
          />

          {/* Interactive 3D Controls Bar directly beneath 3D stage */}
          <div className="story-controls-dock">
            {chapter.scene === 'nucleus' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                  Switch Living Cell Type (Same DNA):
                </span>
                {CELL_IDENTITY_MATRIX.cells.map((c) => (
                  <button
                    key={c.id}
                    id={`story-cell-${c.id}`}
                    type="button"
                    className={`pill-filter ${cellId === c.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setCellId(c.id);
                      markChapterComplete('story-chap-1');
                    }}
                  >
                    {c.organ.split(' ')[0]} · {c.name.split(' ').slice(-1)[0]}
                  </button>
                ))}
              </div>
            )}

            {chapter.scene === 'karyotype3d' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                  Jump to Landmark Chromosome:
                </span>
                {[
                  { id: '1', label: 'Chr 1 (Largest)' },
                  { id: '17', label: 'Chr 17 · BRCA1' },
                  { id: '9', label: 'Chr 9 · 9p21 & 28 Mb T2T' },
                  { id: 'Y', label: 'Chr Y (50% Unknown!)' },
                ].map((item) => (
                  <button
                    key={item.id}
                    id={`story-chr-${item.id}`}
                    type="button"
                    className={`pill-filter ${selectedChrId === item.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setSelectedChrId(item.id);
                      if (item.id === 'Y' || item.id === '9' || xrayMode) {
                        markChapterComplete('story-chap-2');
                      }
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}

            {chapter.scene === 'chromatin3d' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                  Manipulate 3D Origami:
                </span>
                <button
                  id="story-loop-toggle"
                  type="button"
                  className={`pill-filter ${loopIntact ? 'is-active' : ''}`}
                  onClick={() => {
                    setLoopIntact((v) => !v);
                    markChapterComplete('story-chap-3');
                  }}
                >
                  {loopIntact ? 'Cohesin 3D Loop: INTACT (Break Loop)' : 'Cohesin Loop: BROKEN (Restore)'}
                </button>
                <button
                  id="story-enhancer-toggle"
                  type="button"
                  className={`pill-filter ${enhancerActive ? 'is-active' : ''}`}
                  onClick={() => {
                    setEnhancerActive((v) => !v);
                    markChapterComplete('story-chap-3');
                  }}
                >
                  {enhancerActive ? 'Enhancer Switch (-13910*T): ON' : 'Enhancer Switch: OFF'}
                </button>
                <button
                  id="story-methyl-toggle"
                  type="button"
                  className={`pill-filter ${promoterMethylated ? 'is-active' : ''}`}
                  onClick={() => {
                    setPromoterMethylated((v) => !v);
                    markChapterComplete('story-chap-3');
                  }}
                >
                  {promoterMethylated ? 'Methylation Lock: LOCKED' : 'Methylation Lock: CLEAR'}
                </button>
              </div>
            )}

            {chapter.scene === 'helix3d' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                  Test 3D Mutations:
                </span>
                {[
                  { key: 'wild', label: 'Normal HBB' },
                  { key: 'sickle', label: 'Sickle-Cell Swap (rs334)' },
                  { key: 'frameshift', label: '1-bp Frameshift' },
                  { key: 'vus', label: 'BRCA1 Clinical Mystery (VUS)' },
                ].map((p) => (
                  <button
                    key={p.key}
                    id={`story-helix-${p.key}`}
                    type="button"
                    className={`pill-filter ${ch4Preset === p.key ? 'is-active' : ''}`}
                    onClick={() => applyCh4Preset(p.key)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            {chapter.scene === 'frontier3d' && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                  Spotlight Tier on 3D Globe:
                </span>
                {['verified', 'correlated', 'debated', 'unknown'].map((t) => (
                  <button
                    key={t}
                    id={`story-globe-${t}`}
                    type="button"
                    className={`pill-filter ${globeTier === t ? 'is-active' : ''}`}
                    onClick={() => {
                      setGlobeTier((prev) => (prev === t ? null : t));
                      markChapterComplete('story-chap-5');
                    }}
                  >
                    {EPISTEMIC_TIERS[t].shortName}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Story Narrative + Live Observation + Discovery Mission */}
        <aside className="sheet-panel story-narrative-col">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <span className="editorial-kicker" style={{ marginBottom: 0 }}>{chapter.kicker}</span>
            <TierBadge tier={chapter.tier} />
          </div>

          <h2 id="story-section-heading" className="story-chapter-title">
            {chapter.title}
          </h2>

          <p className="story-body-prose">{chapter.narrative[depthLens]}</p>

          {/* Live Scene Telemetry Box */}
          <div className="recessed-well" style={{ marginTop: '14px' }}>
            {chapter.scene === 'nucleus' && (
              <>
                <div className="editorial-kicker">Inside {selectedCell.name}</div>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {lastClickedInfo
                    ? `${lastClickedInfo.title}: ${lastClickedInfo.subtitle}`
                    : `${selectedCell.role} Active genes glow in the nuclear interior; unused genes sit compacted near the rim.`}
                </p>
              </>
            )}

            {chapter.scene === 'karyotype3d' && (
              <>
                <div className="editorial-kicker">Selected 3D Monument: {selectedChr.name}</div>
                <div className="mono" style={{ fontSize: '0.78rem', marginBottom: '4px' }}>
                  {(selectedChr.lengthBp / 1e6).toFixed(1)} Mb · {selectedChr.codingGenes} genes ·{' '}
                  <strong>{selectedChr.tiers.unknown}% Unknown</strong>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {selectedChr.mysteryNote}
                </p>
              </>
            )}

            {chapter.scene === 'chromatin3d' && (
              <>
                <div className="editorial-kicker">Live 3D Loop Transcription Output</div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: '4px' }}>
                  {promoterMethylated
                    ? '0–3% (Silenced via CpG Methylation)'
                    : !loopIntact
                    ? '15% (Cohesin Loop Broken — Enhancer Stranded)'
                    : !enhancerActive
                    ? '12% (Enhancer Off)'
                    : '100% (3D Loop Active — mRNA Streaming!)'}
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                  {lastClickedInfo
                    ? `${lastClickedInfo.title}: ${lastClickedInfo.subtitle}`
                    : 'Notice the glowing green RNA beads leaving the promoter only when all three 3D conditions align.'}
                </p>
              </>
            )}

            {chapter.scene === 'helix3d' && (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span className="editorial-kicker" style={{ marginBottom: 0 }}>Live 3D Helix Verdict</span>
                  <TierBadge tier={ch4Sim.tier} />
                </div>
                <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>
                  {ch4Sim.effectTitle}
                </strong>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                  {ch4Sim.certainFacts[0]} {ch4Sim.unconfirmedQuestions[0]}
                </p>
              </>
            )}

            {chapter.scene === 'frontier3d' && (
              <>
                <div className="editorial-kicker">
                  {globeTier ? `Spotlight: ${EPISTEMIC_TIERS[globeTier].name}` : 'Launchpad Into Real Genomic Data'}
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginBottom: '10px' }}>
                  {globeTier
                    ? EPISTEMIC_TIERS[globeTier].copy[depthLens]
                    : 'Choose where to dive deeper next—every tool preserves the strict 4-tier line between verified truth and open mystery.'}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <button
                    id="story-go-sandbox"
                    type="button"
                    className="btn-primary"
                    onClick={() => onNavigateTab('sandbox')}
                  >
                    Open 3D Mutation Lab →
                  </button>
                  <button
                    id="story-go-atlas"
                    type="button"
                    className="btn-secondary"
                    onClick={() => onNavigateTab('atlas')}
                  >
                    Full Genome Atlas →
                  </button>
                  <button
                    id="story-go-inspector"
                    type="button"
                    className="btn-secondary"
                    onClick={() => onOpenInspectorPreset('gene', 'BRCA1')}
                  >
                    Inspect Live BRCA1 / VUS →
                  </button>
                  <button
                    id="story-go-unknome"
                    type="button"
                    className="btn-secondary"
                    onClick={() => onOpenInspectorPreset('gene', 'C11orf96')}
                  >
                    Inspect Unknome C11orf96 →
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Explorative Discovery Mission Box */}
          <div className={`mission-box ${missionDone ? 'is-completed' : ''}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                {missionDone ? '✓ Discovery Unlocked' : 'Explorative Mission'}
              </span>
              {missionDone && <TierBadge tier={chapter.discoveryReveal.tier} />}
            </div>

            {missionDone ? (
              <>
                <strong style={{ fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>
                  {chapter.discoveryReveal.title}
                </strong>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {chapter.discoveryReveal.body}
                </p>
              </>
            ) : (
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)' }}>
                {chapter.missionPrompt}
              </p>
            )}
          </div>

          {/* Chapter Navigation Footer */}
          <div className="story-nav-footer">
            <button
              id="story-prev-btn"
              type="button"
              className="btn-secondary"
              disabled={chapterIdx === 0}
              onClick={() => {
                setChapterIdx((i) => Math.max(0, i - 1));
                setLastClickedInfo(null);
              }}
            >
              ← Previous Chapter
            </button>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              {completedChapters.size} / {STORY_CHAPTERS.length} discoveries
            </span>
            <button
              id="story-next-btn"
              type="button"
              className="btn-primary"
              disabled={chapterIdx === STORY_CHAPTERS.length - 1}
              onClick={() => {
                setChapterIdx((i) => Math.min(STORY_CHAPTERS.length - 1, i + 1));
                setLastClickedInfo(null);
              }}
            >
              Next Chapter →
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
