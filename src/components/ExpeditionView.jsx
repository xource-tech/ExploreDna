import { useState } from 'react';
import { EXPEDITION_NODES, EXPEDITION_ORDER } from '../data/expeditionNodes.js';
import { ILLUSTRATION_DATA_URLS } from '../data/illustrationDataUrls.js';
import { CELL_IDENTITY_MATRIX, SANDBOX_TEMPLATES } from '../data/curatedLoci.js';
import { CHROMOSOMES_T2T } from '../data/chromosomesT2T.js';
import { EPISTEMIC_TIERS } from '../data/epistemicTiers.js';
import { simulateLocusExpression } from '../utils/dnaEngine.js';
import Dna3DCanvas from './Dna3DCanvas.jsx';
import StepDiagramSvg from './StepDiagramSvg.jsx';
import TierBadge from './TierBadge.jsx';

export default function ExpeditionView({
  depthLens,
  activeNodeId,
  visitedNodeIds,
  onSelectNode,
  onLaunchTab,
  onLaunchInspector,
}) {
  const [stageMode, setStageMode] = useState('illustration'); // 'illustration' | '3d'
  const [xrayMode, setXrayMode] = useState(false);
  const [showMap, setShowMap] = useState(false);

  const [stepIdx, setStepIdx] = useState(0);
  const [selectedHotspotId, setSelectedHotspotId] = useState(null);
  const [isCameraZoomed, setIsCameraZoomed] = useState(false);

  // Interactive 3D Sub-controls synced when user toggles to Interactive 3D Model
  const [cellId, setCellId] = useState('photoreceptor');
  const [chrId, setChrId] = useState('Y');
  const [loopIntact, setLoopIntact] = useState(true);
  const [enhancerActive, setEnhancerActive] = useState(true);
  const [promoterMethylated, setPromoterMethylated] = useState(false);
  const [helixPreset, setHelixPreset] = useState('sickle');
  const [globeTier, setGlobeTier] = useState(null);

  const simple = depthLens === 'intuition';
  const node = EXPEDITION_NODES[activeNodeId] || EXPEDITION_NODES['cell-root'];
  const currentStep = node.steps[stepIdx] || node.steps[0];
  const activeHotspot =
    node.hotspots.find((h) => h.id === (selectedHotspotId || currentStep.hotspotId)) ||
    node.hotspots[0];

  const displayScale = simple && node.newcomerScale ? node.newcomerScale : node.scaleBadge;
  const hotspotLabel = (hs) => (simple && hs.newcomerTitle ? hs.newcomerTitle : hs.title);

  // Build clickable Zoom Breadcrumb Trail from root to active node
  const trail = [];
  let cursor = node;
  const guard = new Set();
  while (cursor && !guard.has(cursor.id)) {
    trail.unshift(cursor);
    guard.add(cursor.id);
    cursor = cursor.parentId ? EXPEDITION_NODES[cursor.parentId] : null;
  }

  function enterNode(targetId) {
    if (!EXPEDITION_NODES[targetId]) return;
    onSelectNode(targetId);
    setStageMode('illustration');
    setStepIdx(0);
    setSelectedHotspotId(null);
    setIsCameraZoomed(false);
    setShowMap(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectStep(nextIdx) {
    const bounded = Math.max(0, Math.min(node.steps.length - 1, nextIdx));
    setStepIdx(bounded);
    const stepHotspot = node.steps[bounded]?.hotspotId || null;
    setSelectedHotspotId(stepHotspot);
    setIsCameraZoomed(true);
  }

  function selectHotspot(hs) {
    setSelectedHotspotId(hs.id);
    setIsCameraZoomed(true);
    const matchingStepIdx = node.steps.findIndex((s) => s.hotspotId === hs.id);
    if (matchingStepIdx !== -1) {
      setStepIdx(matchingStepIdx);
    }
  }

  function handleImgError(fallbackUrl) {
    return (e) => {
      if (!fallbackUrl) return;
      const img = e.currentTarget;
      if (img.dataset.usedFallback) return;
      img.dataset.usedFallback = '1';
      img.src = fallbackUrl;
    };
  }

  // Smooth clamped pan & zoom transform inside optical illustration frame
  let camStyle = { transform: 'scale(1) translate(0%, 0%)' };
  if (isCameraZoomed && activeHotspot) {
    const s = activeHotspot.zoomScale || 1.25;
    const maxShift = (1 - 1 / s) * 44;
    const tx = Math.max(-maxShift, Math.min(maxShift, (50 - activeHotspot.x) * 0.55));
    const ty = Math.max(-maxShift, Math.min(maxShift, (50 - activeHotspot.y) * 0.55));
    camStyle = {
      transform: `scale(${s}) translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%)`,
    };
  }

  // 3D Scene props when stageMode === '3d'
  const selectedCell =
    CELL_IDENTITY_MATRIX.cells.find((c) => c.id === cellId) || CELL_IDENTITY_MATRIX.cells[0];
  const ch4Template = helixPreset === 'vus' ? SANDBOX_TEMPLATES.brca1 : SANDBOX_TEMPLATES.hbb;
  const ch4Mutations =
    helixPreset === 'wild'
      ? []
      : helixPreset === 'sickle'
      ? [{ region: 'exon1', index: 19, type: 'sub', base: 'T' }]
      : helixPreset === 'frameshift'
      ? [{ region: 'exon1', index: 4, type: 'del' }]
      : [{ region: 'exon1', index: 13, type: 'sub', base: 'G' }];
  const ch4Sim = simulateLocusExpression({
    template: ch4Template,
    mutations: ch4Mutations,
    switches: { promoterMethylated: false, enhancerActive: true, ctcfLoopIntact: true },
  });

  let sceneProps = {};
  if (node.scene3d === 'nucleus') {
    sceneProps = { cellType: cellId, chromatinStates: selectedCell.chromatinStates };
  } else if (node.scene3d === 'karyotype3d') {
    sceneProps = { chromosomes: CHROMOSOMES_T2T, selectedChrId: chrId };
  } else if (node.scene3d === 'chromatin3d') {
    sceneProps = { loopIntact, enhancerActive, promoterMethylated };
  } else if (node.scene3d === 'helix3d') {
    sceneProps = {
      sequence: ch4Sim.mutExon1,
      rnaPeptide: ch4Sim.mutPeptide,
      mutatedIndices: ch4Mutations.map((m) => m.index),
      spliceBroken: !ch4Sim.spliceIntact,
      transcriptionRate: ch4Sim.transcriptionRate,
      tier: ch4Sim.tier,
    };
  } else if (node.scene3d === 'frontier3d') {
    sceneProps = { selectedTier: globeTier };
  }

  return (
    <section aria-labelledby="expedition-section-heading">
      {/* Zoom Breadcrumb Trail + Expedition Constellation Map Toggle */}
      <div className="expedition-trail-bar">
        <div className="trail-crumbs" role="navigation" aria-label="Zoom Trail">
          {node.parentId && (
            <button
              id="zoom-out-btn"
              type="button"
              className="btn-secondary"
              style={{ padding: '5px 10px', fontSize: '0.78rem' }}
              onClick={() => enterNode(node.parentId)}
            >
              ← Zoom Out
            </button>
          )}
          {trail.map((crumb, idx) => (
            <span key={crumb.id} className="trail-crumb-wrap">
              {idx > 0 && <span className="trail-sep" aria-hidden="true">▸</span>}
              <button
                id={`trail-crumb-${crumb.id}`}
                type="button"
                className={`trail-crumb-btn ${crumb.id === node.id ? 'is-current' : ''}`}
                onClick={() => enterNode(crumb.id)}
              >
                <span>{crumb.shortTitle}</span>
              </button>
            </span>
          ))}
        </div>

        <button
          id="toggle-expedition-map-btn"
          type="button"
          className={`pill-filter ${showMap ? 'is-active' : ''}`}
          onClick={() => setShowMap((v) => !v)}
        >
          {showMap ? 'Close Expedition Map' : `Expedition Map (${visitedNodeIds.size} / 6 Explored)`}
        </button>
      </div>

      {/* Expandable 6-World Illustrated Expedition Constellation Map */}
      {showMap && (
        <div className="sheet-panel expedition-map-drawer" aria-label="All 6 Illustrated Exploration Worlds">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem' }}>Complete Genomic Expedition Map — Choose Any View to Explore</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Start from the living cell and zoom down any path, or jump straight to the unknown frontier.
              </p>
            </div>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--tier-verified)' }}>
              {visitedNodeIds.size} / 6 Worlds Visited
            </span>
          </div>

          <div id="map-constellation-grid" className="map-constellation-grid">
            {EXPEDITION_ORDER.map((id) => {
              const item = EXPEDITION_NODES[id];
              const isCurrent = item.id === node.id;
              const isVisited = visitedNodeIds.has(item.id);
              return (
                <button
                  key={item.id}
                  id={`map-node-${item.id}`}
                  type="button"
                  className={`map-node-card ${isCurrent ? 'is-current' : ''}`}
                  onClick={() => enterNode(item.id)}
                >
                  <img
                    src={ILLUSTRATION_DATA_URLS[item.id] || item.illustration}
                    alt={item.title}
                    className="map-node-thumb"
                    onError={handleImgError(item.fallbackIllustration)}
                  />
                  <div className="map-node-meta">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '4px' }}>
                      <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                        {simple ? (item.newcomerScale?.split('·')[0].trim() || item.shortTitle) : item.scaleBadge.split('·')[0].trim()}
                      </span>
                      {isVisited && (
                        <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--tier-verified)' }}>
                          ✓ Explored
                        </span>
                      )}
                    </div>
                    <strong style={{ fontSize: '0.86rem' }}>{item.shortTitle}</strong>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Split Stage: Optical Illustrated/3D Viewport (Left) + Step-by-Step Guide (Right) */}
      <div className="story-stage-grid">
        <div className="story-canvas-col">
          {stageMode === 'illustration' ? (
            <div className="stage-optical-frame">
              {/* Top Optical Bezel */}
              <div className="stage-bezel-top">
                <span className="stage-scale-pill">{displayScale}</span>
                <div className="stage-hud-controls">
                  <button
                    id="stage-mode-illustration"
                    type="button"
                    className="hud-btn is-xray-active"
                    onClick={() => setStageMode('illustration')}
                  >
                    Illustrated Plate
                  </button>
                  <button
                    id="stage-mode-3d"
                    type="button"
                    className="hud-btn"
                    onClick={() => setStageMode('3d')}
                  >
                    Interactive 3D Model
                  </button>
                  <button
                    id="xray-toggle-btn"
                    type="button"
                    className={`hud-btn ${xrayMode ? 'is-xray-active' : ''}`}
                    onClick={() => setXrayMode((v) => !v)}
                  >
                    {xrayMode ? 'Knowledge X-Ray: ON' : 'Knowledge X-Ray: OFF'}
                  </button>
                  {isCameraZoomed && (
                    <button
                      id="reset-focus-btn"
                      type="button"
                      className="hud-btn"
                      onClick={() => setIsCameraZoomed(false)}
                    >
                      Full Overview
                    </button>
                  )}
                </div>
              </div>

              {/* Clean 16:9 Optical Artwork Viewport */}
              <div className="artwork-stage-box">
                <div className="artwork-camera-layer" style={camStyle}>
                  <img
                    key={node.id}
                    src={ILLUSTRATION_DATA_URLS[node.id] || node.illustration}
                    alt={node.title}
                    className="artwork-plate-img"
                    onError={handleImgError(node.fallbackIllustration)}
                  />

                  {/* 4 Interactive Hotspot Pins */}
                  {node.hotspots.map((hs, idx) => {
                    const isActive = activeHotspot.id === hs.id;
                    const tierColor = EPISTEMIC_TIERS[hs.tier]?.color || '#156E56';
                    const tagOnLeft = hs.x >= 50;
                    const labelText = hotspotLabel(hs);
                    const xrayWord = {
                      verified: 'Proven',
                      correlated: 'Linked',
                      debated: 'Debated',
                      unknown: 'Mystery',
                    }[hs.tier];
                    return (
                      <button
                        key={hs.id}
                        id={`hotspot-pin-${idx}`}
                        type="button"
                        className={`hotspot-pin hotspot-pin--${hs.tier} ${
                          isActive ? 'is-active' : ''
                        } ${tagOnLeft ? 'is-tag-left' : ''} ${
                          isCameraZoomed && !isActive ? 'is-dimmed' : ''
                        }`}
                        style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                        onClick={() => selectHotspot(hs)}
                        title={labelText}
                      >
                        <span className="hotspot-num">{idx + 1}</span>
                        {isActive && (
                          <span className="hotspot-tag" style={{ borderColor: tierColor }}>
                            {labelText}
                          </span>
                        )}
                        {!isActive && !isCameraZoomed && xrayMode && (
                          <span className="hotspot-tag is-compact" style={{ borderColor: tierColor }}>
                            {simple ? xrayWord : `Tier ${EPISTEMIC_TIERS[hs.tier].tierNumber}`}
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {/* Clickable On-Canvas Branch Zoom Portals (only shown in unzoomed Full Overview so they never clip) */}
                  {!isCameraZoomed &&
                    node.canvasPortals.map((portal) => (
                      <button
                        key={portal.targetId}
                        id={`canvas-portal-${portal.targetId}`}
                        type="button"
                        className="canvas-zoom-portal"
                        style={{ left: `${portal.x}%`, top: `${portal.y}%` }}
                        onClick={() => enterNode(portal.targetId)}
                      >
                        <span>⊕ {portal.label}</span>
                      </button>
                    ))}
                </div>
              </div>

              {/* Bottom Optical Legend / Hint Bezel */}
              {xrayMode ? (
                <div className="stage-bezel-bottom">
                  <span><i style={{ background: '#22B58B' }} /> {simple ? '3.2% Proven How It Works' : 'Tier 1 Verified (3.2%)'}</span>
                  <span><i style={{ background: '#4599E8' }} /> {simple ? '11.8% Study Link Only' : 'Tier 2 Correlated (11.8%)'}</span>
                  <span><i style={{ background: '#E59A38' }} /> {simple ? '65% Scientists Debate' : 'Tier 3 Debated (65%)'}</span>
                  <span><i style={{ background: '#E06346' }} /> {simple ? '20% Still a Mystery (47% of Patient Tests Uncertain)' : 'Tier 4 Unknown / VUS (20%)'}</span>
                </div>
              ) : (
                <div className="stage-bezel-bottom is-hint">
                  <span>Click numbered spots (1–4) to inspect · Click ⊕ zoom portals on the artwork to dive deeper</span>
                </div>
              )}
            </div>
          ) : (
            <div>
              <Dna3DCanvas
                scene={node.scene3d}
                scaleBadge={displayScale}
                hintText="Drag 360° to rotate · Click glowing 3D shapes to inspect"
                xrayMode={xrayMode}
                onToggleXray={() => setXrayMode((v) => !v)}
                sceneProps={sceneProps}
                depthLens={depthLens}
                height={318}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  id="stage-mode-illustration"
                  type="button"
                  className="btn-secondary"
                  onClick={() => setStageMode('illustration')}
                >
                  ← Switch Back to Detailed Illustrated Plate
                </button>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {node.scene3d === 'nucleus' &&
                    CELL_IDENTITY_MATRIX.cells.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className={`pill-filter ${cellId === c.id ? 'is-active' : ''}`}
                        onClick={() => setCellId(c.id)}
                      >
                        {c.organ.split(' ')[0]}
                      </button>
                    ))}
                  {node.scene3d === 'karyotype3d' &&
                    ['1', '17', '9', 'Y'].map((cid) => (
                      <button
                        key={cid}
                        type="button"
                        className={`pill-filter ${chrId === cid ? 'is-active' : ''}`}
                        onClick={() => setChrId(cid)}
                      >
                        Chr {cid}
                      </button>
                    ))}
                  {node.scene3d === 'chromatin3d' && (
                    <>
                      <button
                        type="button"
                        className={`pill-filter ${loopIntact ? 'is-active' : ''}`}
                        onClick={() => setLoopIntact((v) => !v)}
                      >
                        3D Loop: {loopIntact ? 'Intact' : 'Broken'}
                      </button>
                      <button
                        type="button"
                        className={`pill-filter ${enhancerActive ? 'is-active' : ''}`}
                        onClick={() => setEnhancerActive((v) => !v)}
                      >
                        Dimmer Switch: {enhancerActive ? 'ON' : 'OFF'}
                      </button>
                      <button
                        type="button"
                        className={`pill-filter ${promoterMethylated ? 'is-active' : ''}`}
                        onClick={() => setPromoterMethylated((v) => !v)}
                      >
                        Off Padlock: {promoterMethylated ? 'LOCKED' : 'OPEN'}
                      </button>
                    </>
                  )}
                  {node.scene3d === 'helix3d' &&
                    ['wild', 'sickle', 'frameshift', 'vus'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        className={`pill-filter ${helixPreset === k ? 'is-active' : ''}`}
                        onClick={() => setHelixPreset(k)}
                      >
                        {k === 'wild' ? 'Normal' : k === 'sickle' ? 'Sickle Cell' : k === 'frameshift' ? 'Deleted Letter' : 'Uncertain (VUS)'}
                      </button>
                    ))}
                  {node.scene3d === 'frontier3d' &&
                    ['verified', 'correlated', 'debated', 'unknown'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`pill-filter ${globeTier === t ? 'is-active' : ''}`}
                        onClick={() => setGlobeTier((prev) => (prev === t ? null : t))}
                      >
                        {simple
                          ? t === 'verified'
                            ? 'Proven'
                            : t === 'correlated'
                            ? 'Study Links'
                            : t === 'debated'
                            ? 'Debated'
                            : 'Mystery'
                          : EPISTEMIC_TIERS[t].shortName}
                      </button>
                    ))}
                </div>
              </div>
              {node.scene3d === 'nucleus' && (
                <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginTop: '6px' }}>
                  <strong>Gene Key:</strong> RHO = Eye light sensor · MYH7 = Heart muscle motor · DRD2 = Brain signal receiver · HBB = Blood oxygen · ACTB = Cell frame (always on) · ? = Mystery &quot;Unknome&quot; gene
                </div>
              )}
            </div>
          )}

          {/* Active Hotspot Inspection Strip */}
          {activeHotspot && (
            <div className="story-controls-dock">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '4px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    SPOT #{node.hotspots.findIndex((h) => h.id === activeHotspot.id) + 1}
                  </span>
                  <strong>{hotspotLabel(activeHotspot)}</strong>
                </div>
                <TierBadge tier={activeHotspot.tier} depthLens={depthLens} />
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                {activeHotspot.detail[depthLens]}
              </p>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Step-by-Step Visual Guide */}
        <aside className="sheet-panel story-narrative-col">
          <div className="editorial-kicker" style={{ textTransform: 'none' }}>{displayScale}</div>
          <h2 id="expedition-section-heading" className="story-chapter-title">
            {node.title}
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
            {node.lead[depthLens]}
          </p>

          {/* Step-by-Step Selector Pills */}
          <div className="step-pills-row" role="tablist" aria-label="Visual Step-by-Step Guide">
            {node.steps.map((st, idx) => (
              <button
                key={st.stepNumber}
                id={`step-pill-${st.stepNumber}`}
                type="button"
                role="tab"
                aria-selected={stepIdx === idx}
                className={`step-pill-btn ${stepIdx === idx ? 'is-active' : ''}`}
                onClick={() => selectStep(idx)}
              >
                Step {st.stepNumber}
              </button>
            ))}
          </div>

          {/* Current Step Bespoke Schematic + Explanation */}
          <div className="recessed-well">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
              <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                Visual Guide · Step {currentStep.stepNumber} of {node.steps.length}
              </span>
              <TierBadge tier={currentStep.tier} depthLens={depthLens} />
            </div>

            <StepDiagramSvg diagramId={currentStep.diagramId} depthLens={depthLens} />

            <h3 style={{ fontSize: '1.02rem', marginTop: '10px', marginBottom: '6px' }}>
              {currentStep.title}
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              {currentStep.copy[depthLens]}
            </p>
          </div>

          <div className="story-nav-footer">
            <button
              id="step-prev-btn"
              type="button"
              className="btn-secondary"
              disabled={stepIdx === 0}
              onClick={() => selectStep(stepIdx - 1)}
            >
              ← Prev Step
            </button>
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
              Step {stepIdx + 1} / {node.steps.length}
            </span>
            <button
              id="step-next-btn"
              type="button"
              className="btn-primary"
              disabled={stepIdx === node.steps.length - 1}
              onClick={() => selectStep(stepIdx + 1)}
            >
              Next Step →
            </button>
          </div>

          {node.externalLaunch && (
            <div style={{ marginTop: '12px' }}>
              <button
                id="node-external-launch-btn"
                type="button"
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  if (node.externalLaunch.tab === 'inspector') {
                    onLaunchInspector(node.externalLaunch.mode, node.externalLaunch.query);
                  } else {
                    onLaunchTab(node.externalLaunch.tab, node.externalLaunch.templateId);
                  }
                }}
              >
                {node.externalLaunch.label}
              </button>
            </div>
          )}
        </aside>
      </div>

      {/* Choose Where to Zoom Next — Illustrated Branch Portal Cards */}
      <div className="branches-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <h3 style={{ fontSize: '1.12rem' }}>Choose Your Next Visual Path to Zoom Into</h3>
          <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            Explore paths in any order · Return anytime via the Zoom Trail above
          </span>
        </div>

        <div className="branches-grid">
          {node.branches.map((br) => {
            const target = EXPEDITION_NODES[br.targetId];
            if (!target) return null;
            return (
              <button
                key={br.targetId}
                id={`branch-card-${br.targetId}`}
                type="button"
                className="branch-portal-card"
                onClick={() => enterNode(br.targetId)}
              >
                <img
                  src={ILLUSTRATION_DATA_URLS[target.id] || target.illustration}
                  alt={target.title}
                  className="branch-thumb-img"
                  onError={handleImgError(target.fallbackIllustration)}
                />
                <div className="branch-card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      {br.scale}
                    </span>
                    <TierBadge tier={br.tier} depthLens={depthLens} />
                  </div>
                  <strong style={{ fontSize: '0.96rem' }}>{br.title}</strong>
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {br.question}
                  </p>
                  <span className="branch-cta-link">Zoom Into This Path →</span>
                </div>
              </button>
            );
          })}

          {node.id === 'unknome-vus-frontier' && (
            <>
              <button
                id="branch-live-brca1"
                type="button"
                className="branch-portal-card"
                onClick={() => onLaunchInspector('gene', 'BRCA1')}
              >
                <div className="branch-card-body">
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--tier-unknown)' }}>
                    Patient DNA Database (ClinVar)
                  </span>
                  <strong style={{ fontSize: '0.96rem' }}>Look Up Real BRCA1 Test Results</strong>
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    Compare 3,933 proven high-risk changes against 4,886 uncertain results (VUS).
                  </p>
                  <span className="branch-cta-link">Open Live Search →</span>
                </div>
              </button>
              <button
                id="branch-live-unknome"
                type="button"
                className="branch-portal-card"
                onClick={() => onLaunchInspector('gene', 'C11orf96')}
              >
                <div className="branch-card-body">
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--tier-unknown)' }}>
                    Mystery Gene Example
                  </span>
                  <strong style={{ fontSize: '0.96rem' }}>Look Up Mystery Gene C11orf96</strong>
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    See what science knows about its DNA letters vs. its zero known biological job.
                  </p>
                  <span className="branch-cta-link">Open Live Search →</span>
                </div>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
