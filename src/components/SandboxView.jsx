import { useState } from 'react';
import { SANDBOX_TEMPLATES, GUIDED_EXPERIMENTS } from '../data/curatedLoci.js';
import { simulateLocusExpression } from '../utils/dnaEngine.js';
import Dna3DCanvas from './Dna3DCanvas.jsx';
import TierBadge from './TierBadge.jsx';

export default function SandboxView({
  depthLens,
  initialTemplateId,
  customSequenceInput,
  xrayMode: syncedXrayMode,
  onToggleXray,
}) {
  const [localXrayMode, setLocalXrayMode] = useState(false);
  const xrayMode = typeof syncedXrayMode === 'boolean' ? syncedXrayMode : localXrayMode;
  const toggleXray = onToggleXray || (() => setLocalXrayMode((v) => !v));
  const hasCustom = Boolean(customSequenceInput && customSequenceInput.length >= 9);
  const resolvedInitTplId = hasCustom
    ? 'custom'
    : initialTemplateId && SANDBOX_TEMPLATES[initialTemplateId]
    ? initialTemplateId
    : 'hbb';
  const showDefaultExp = !hasCustom && !initialTemplateId;

  const [templateId, setTemplateId] = useState(resolvedInitTplId);
  const [activeExpId, setActiveExpId] = useState(showDefaultExp ? 'sandbox-exp-1' : null);
  const [mutations, setMutations] = useState(
    showDefaultExp ? GUIDED_EXPERIMENTS[0].mutations : []
  );
  const [switches, setSwitches] = useState(
    showDefaultExp
      ? GUIDED_EXPERIMENTS[0].switches
      : (SANDBOX_TEMPLATES[resolvedInitTplId]?.defaultSwitches || {
          promoterMethylated: false,
          enhancerActive: true,
          ctcfLoopIntact: true,
        })
  );
  const [selectedBaseTarget, setSelectedBaseTarget] = useState(null); // { region, index, currentBase }

  // Support custom DNA sequence sent from Inspector
  const customTemplate = hasCustom
    ? {
        id: 'custom',
        geneSymbol: 'Custom Sequence',
        title: `Imported Inspector DNA (${customSequenceInput.slice(0, 12)}…)`,
        tier: 'unknown',
        defaultSwitches: {
          promoterMethylated: false,
          enhancerActive: true,
          ctcfLoopIntact: true,
        },
        enhancerNote: 'Hypothetical promoter/enhancer context',
        exon1: customSequenceInput.slice(0, Math.min(30, customSequenceInput.length)),
        intron1: 'GTTGGTATCTAAGTTACAAG',
        exon2:
          customSequenceInput.length > 30
            ? customSequenceInput.slice(30, Math.min(54, customSequenceInput.length))
            : 'GCCGTTACTGCC',
        codonOffsetNote:
          'Imported sequence simulates codon reading & splice rules—actual biological function depends on living-cell chromatin & clinical data.',
      }
    : null;

  const template =
    templateId === 'custom' && customTemplate
      ? customTemplate
      : SANDBOX_TEMPLATES[templateId] || SANDBOX_TEMPLATES.hbb;

  const sim = simulateLocusExpression({ template, mutations, switches, depthLens });

  function selectTemplate(id) {
    const nextTpl = id === 'custom' && customTemplate ? customTemplate : SANDBOX_TEMPLATES[id];
    setTemplateId(id);
    setMutations([]);
    setSwitches(nextTpl.defaultSwitches);
    setActiveExpId(null);
    setSelectedBaseTarget(null);
  }

  function runExperiment(exp) {
    setTemplateId(exp.templateId);
    setMutations(exp.mutations);
    setSwitches(exp.switches);
    setActiveExpId(exp.id);
    setSelectedBaseTarget(null);
  }

  function applyBaseEdit(type, base) {
    if (!selectedBaseTarget) return;
    const { region, index } = selectedBaseTarget;
    const filtered = mutations.filter((m) => !(m.region === region && m.index === index));
    const nextMutations = [...filtered, { region, index, type, base }];
    setMutations(nextMutations);
    setActiveExpId(null);
    setSelectedBaseTarget(null);
  }

  function resetAll() {
    setMutations([]);
    setSwitches(template.defaultSwitches);
    setActiveExpId(null);
    setSelectedBaseTarget(null);
  }

  function renderRegionBases(regionKey, sequence, isIntron = false) {
    return sequence.split('').map((b, idx) => {
      const isMut = mutations.some((m) => m.region === regionKey && m.index === idx);
      const isSpliceBorder =
        isIntron && (idx < 2 || idx >= sequence.length - 2);
      const isSelected =
        selectedBaseTarget?.region === regionKey && selectedBaseTarget?.index === idx;
      return (
        <button
          key={`${regionKey}-${idx}`}
          id={`sb-base-${regionKey}-${idx}`}
          type="button"
          className={`seq-base-btn ${isMut ? 'is-mutated' : ''} ${
            isSpliceBorder ? 'is-splice-flag' : ''
          }`}
          style={isSelected ? { outline: '2px solid var(--tier-correlated)' } : undefined}
          onClick={() =>
            setSelectedBaseTarget({ region: regionKey, index: idx, currentBase: b })
          }
          title={`${regionKey} pos ${idx + 1} (${b}) — click to mutate`}
        >
          <span className="seq-pos-num">{idx + 1}</span>
          <span>{b}</span>
        </button>
      );
    });
  }

  const activeExperiment = GUIDED_EXPERIMENTS.find((e) => e.id === activeExpId);
  const simple = depthLens === 'intuition';

  return (
    <section aria-labelledby="sandbox-section-heading">
      <div className="section-header">
        <div>
          <h2 id="sandbox-section-heading" className="section-title">
            Pillar 02 · 3D Mutation &amp; Regulation Lab
          </h2>
          <p className="section-lead">
            {simple
              ? 'Edit real DNA letters or flip the switches below to watch how one tiny change affects a protein—and see where doctors can predict the outcome versus where science honestly says "we still aren’t sure."'
              : 'Edit real DNA letters or toggle 3D chromatin switches below to watch transcription, splicing, and codon translation respond live—and see the exact boundary where sequence prediction stops and clinical uncertainty begins.'}
          </p>
        </div>
        <button id="sandbox-reset-btn" type="button" className="btn-secondary" onClick={resetAll}>
          Reset to Normal DNA
        </button>
      </div>

      {/* 4-Stage Visual Central Dogma Pipeline Bar */}
      <div className="dogma-pipeline-bar" role="status" aria-label="DNA to Protein Visual Pipeline">
        <div className={`dogma-stage ${sim.transcriptionRate > 25 ? 'is-ok' : 'is-warn'}`}>
          <span className="mono dogma-step-kicker">
            {simple ? '1. Is the Gene Switched On?' : '1. DNA & Chromatin'}
          </span>
          <strong>
            {simple
              ? `${sim.transcriptionRate}% Active Copying`
              : `${sim.transcriptionRate}% RNA Transcription`}
          </strong>
        </div>
        <span className="dogma-arrow" aria-hidden="true">➔</span>
        <div className={`dogma-stage ${sim.spliceIntact ? 'is-ok' : 'is-warn'}`}>
          <span className="mono dogma-step-kicker">
            {simple ? '2. Spacer Cut Out Cleanly?' : '2. Spliceosome (GT…AG)'}
          </span>
          <strong>
            {sim.spliceIntact
              ? simple
                ? 'Spacer Snipped Cleanly'
                : 'Intron Cleanly Excised'
              : simple
              ? 'Cut Flag Broken (Spacer Left In!)'
              : 'Splice Border Disrupted'}
          </strong>
        </div>
        <span className="dogma-arrow" aria-hidden="true">➔</span>
        <div className={`dogma-stage ${sim.hasPrematureStop ? 'is-warn' : 'is-ok'}`}>
          <span className="mono dogma-step-kicker">
            {simple ? '3. Protein Building Blocks' : '3. Ribosome Codons'}
          </span>
          <strong>
            {sim.hasPrematureStop
              ? simple
                ? `Cut Short Early (${sim.mutPeptide.length} blocks)`
                : `Premature Stop (${sim.mutPeptide.length} aa)`
              : simple
              ? `${sim.mutPeptide.length} blocks (${sim.aaChangedCount} changed)`
              : `${sim.mutPeptide.length} aa (${sim.aaChangedCount} diff)`}
          </strong>
        </div>
        <span className="dogma-arrow" aria-hidden="true">➔</span>
        <div className={`dogma-stage ${sim.tier === 'verified' ? 'is-ok' : 'is-unknown'}`}>
          <span className="mono dogma-step-kicker">
            {simple ? '4. Can Science Predict It?' : '4. Epistemic Certainty'}
          </span>
          <strong>
            {sim.tier === 'verified'
              ? simple
                ? 'Proven How It Works'
                : 'Tier 1 · Mechanistically Verified'
              : sim.tier === 'debated'
              ? simple
                ? 'Inside Spacer (Effect Unclear)'
                : 'Tier 3 · Unconfirmed Intron'
              : simple
              ? 'Uncertain Result (VUS / Mystery)'
              : 'Tier 4 · Unknown / VUS Cliff'}
          </strong>
        </div>
      </div>

      {/* 6 Guided Experiments */}
      <div style={{ marginBottom: '18px' }}>
        <div className="editorial-kicker">
          {simple
            ? 'One-Click Guided Experiments (Clear Proof vs. Uncertain Results)'
            : 'One-Click Guided Experiments (Verified Truth vs. VUS Uncertainty)'}
        </div>
        <div className="experiments-grid">
          {GUIDED_EXPERIMENTS.map((exp) => (
            <button
              key={exp.id}
              id={exp.id}
              type="button"
              className={`exp-btn ${activeExpId === exp.id ? 'is-active' : ''}`}
              onClick={() => runExperiment(exp)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                <strong style={{ fontSize: '0.86rem' }}>
                  {simple && exp.newcomerLabel ? exp.newcomerLabel : exp.label}
                </strong>
              </div>
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                {simple
                  ? exp.tier === 'verified'
                    ? 'Proven Mechanism'
                    : 'Uncertain Result (VUS)'
                  : exp.badge}
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                {simple && exp.newcomerTakeaway ? exp.newcomerTakeaway : exp.takeaway}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Locus Template Selector */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '16px' }}>
        <span className="editorial-kicker" style={{ marginBottom: 0 }}>
          {simple ? 'Pick a Real Human Gene:' : 'Locus Model:'}
        </span>
        {Object.values(SANDBOX_TEMPLATES).map((tpl) => (
          <button
            key={tpl.id}
            id={`sandbox-tpl-${tpl.id}`}
            type="button"
            className={`pill-filter ${templateId === tpl.id ? 'is-active' : ''}`}
            onClick={() => selectTemplate(tpl.id)}
          >
            {tpl.geneSymbol}
          </button>
        ))}
        {customTemplate && (
          <button
            id="sandbox-tpl-custom"
            type="button"
            className={`pill-filter ${templateId === 'custom' ? 'is-active' : ''}`}
            onClick={() => selectTemplate('custom')}
          >
            Imported Sequence
          </button>
        )}
      </div>

      <div className="sandbox-workspace">
        {/* LEFT COLUMN: Editable DNA + Epigenetic Switches */}
        <div className="sheet-panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
            <div>
              <h3>{simple && template.newcomerTitle ? template.newcomerTitle : template.title}</h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '3px' }}>
                Click any DNA letter below to swap (A/T/C/G), add (+1 letter), or delete (-1 letter).
              </p>
            </div>
            <TierBadge tier={sim.tier} depthLens={depthLens} />
          </div>

          {activeExperiment && (
            <div className="recessed-well" style={{ marginBottom: '14px', fontSize: '0.86rem' }}>
              <strong>
                Active Experiment (
                {simple && activeExperiment.newcomerLabel
                  ? activeExperiment.newcomerLabel
                  : activeExperiment.label}
                ):
              </strong>{' '}
              {simple && activeExperiment.newcomerTakeaway
                ? activeExperiment.newcomerTakeaway
                : activeExperiment.takeaway}
            </div>
          )}

          {/* Optional Enhancer DNA Track for MCM6/LCT */}
          {sim.mutEnhancer && (
            <div style={{ marginBottom: '14px' }}>
              <div className="editorial-kicker">
                {simple
                  ? 'Distant Dimmer Switch Outside the Gene (Pos #12 = C/T Adult Milk Switch)'
                  : 'Non-Coding Distal Enhancer (MCM6 Intron 13 · Pos 12 = -13910 C/T)'}
              </div>
              <div className="sequence-region-row">
                {renderRegionBases('enhancer', sim.mutEnhancer, false)}
              </div>
            </div>
          )}

          <div style={{ marginBottom: '12px' }}>
            <div className="editorial-kicker">
              {simple
                ? `Recipe Part 1 — Kept in Final Protein Message (${sim.mutExon1.length} letters)`
                : `Exon 1 Coding Sequence (${sim.mutExon1.length} bp)`}
            </div>
            <div className="sequence-region-row">
              {renderRegionBases('exon1', sim.mutExon1, false)}
            </div>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <div className="editorial-kicker">
              {simple ? (
                <>
                  Non-Coding Spacer — Cut Out at <span className="mono">GT … AG</span> Borders ({sim.mutIntron1.length} letters)
                </>
              ) : (
                <>
                  Intron 1 ({sim.mutIntron1.length} bp · Canonical 5′ <span className="mono">GT</span> … 3′ <span className="mono">AG</span> Splice Borders Highlighted)
                </>
              )}
            </div>
            <div className="sequence-region-row">
              {renderRegionBases('intron1', sim.mutIntron1, true)}
            </div>
          </div>

          <div style={{ marginBottom: '14px' }}>
            <div className="editorial-kicker">
              {simple
                ? `Recipe Part 2 — Kept in Final Protein Message (${sim.mutExon2.length} letters)`
                : `Exon 2 Coding Sequence (${sim.mutExon2.length} bp)`}
            </div>
            <div className="sequence-region-row">
              {renderRegionBases('exon2', sim.mutExon2, false)}
            </div>
          </div>

          {selectedBaseTarget && (
            <div className="base-editor-popover" role="region" aria-label="Edit selected DNA base">
              <div className="mono" style={{ fontSize: '0.82rem' }}>
                Editing <strong>{selectedBaseTarget.region}</strong> pos{' '}
                <strong>#{selectedBaseTarget.index + 1}</strong> (currently{' '}
                <strong>{selectedBaseTarget.currentBase}</strong>):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {['A', 'T', 'C', 'G'].map((b) => (
                  <button
                    key={b}
                    id={`edit-sub-${b}`}
                    type="button"
                    className="btn-secondary"
                    disabled={b === selectedBaseTarget.currentBase}
                    onClick={() => applyBaseEdit('sub', b)}
                  >
                    → {b}
                  </button>
                ))}
                <button
                  id="edit-ins-A"
                  type="button"
                  className="btn-secondary"
                  onClick={() => applyBaseEdit('ins', 'A')}
                >
                  + Insert A
                </button>
                <button
                  id="edit-del"
                  type="button"
                  className="btn-secondary"
                  onClick={() => applyBaseEdit('del')}
                >
                  − Delete Base
                </button>
              </div>
            </div>
          )}

          {/* Live Epigenetic & 3D Chromatin Switches */}
          <div style={{ marginTop: '18px', borderTop: '1px solid var(--rule-hairline)', paddingTop: '14px' }}>
            <div className="editorial-kicker">
              {simple
                ? 'On/Off Switches & 3D Folding (Without Changing Any DNA Letters)'
                : 'Epigenetic & 3D Chromatin Context (Zero DNA Letter Change)'}
            </div>
            <div className="toggle-list">
              <div className="toggle-row">
                <div>
                  <strong>{simple ? 'Chemical "Off" Padlock' : 'Promoter Methylation Lock'}</strong>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    {simple
                      ? 'Snaps chemical padlocks directly onto this gene so the cell leaves it unread.'
                      : 'Adds CpG methyl groups that compact chromatin and silence transcription.'}
                  </div>
                </div>
                <button
                  id="sandbox-switch-methylation"
                  type="button"
                  className={`toggle-switch-btn ${switches.promoterMethylated ? 'is-warn' : ''}`}
                  onClick={() =>
                    setSwitches((s) => ({ ...s, promoterMethylated: !s.promoterMethylated }))
                  }
                >
                  {switches.promoterMethylated ? 'LOCKED' : 'OPEN'}
                </button>
              </div>

              <div className="toggle-row">
                <div>
                  <strong>{simple ? 'Distant Dimmer Switch (Enhancer)' : 'Distal Enhancer Activity (H3K27ac / OCT-1)'}</strong>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    {simple && template.newcomerEnhancerNote ? template.newcomerEnhancerNote : template.enhancerNote}
                  </div>
                </div>
                <button
                  id="sandbox-switch-enhancer"
                  type="button"
                  className={`toggle-switch-btn ${sim.effectiveEnhancerActive ? 'is-on' : ''}`}
                  onClick={() =>
                    setSwitches((s) => ({ ...s, enhancerActive: !s.enhancerActive }))
                  }
                >
                  {sim.effectiveEnhancerActive ? 'ACTIVE' : 'OFF'}
                </button>
              </div>

              <div className="toggle-row">
                <div>
                  <strong>{simple ? '3D Folding Loop Intact' : 'CTCF / Cohesin 3D Loop Intact'}</strong>
                  <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                    {simple
                      ? 'Keeps the distant dimmer switch physically touching this gene in 3D space.'
                      : 'Maintains physical contact between distal enhancer and promoter.'}
                  </div>
                </div>
                <button
                  id="sandbox-switch-ctcf"
                  type="button"
                  className={`toggle-switch-btn ${switches.ctcfLoopIntact ? 'is-on' : 'is-warn'}`}
                  onClick={() =>
                    setSwitches((s) => ({ ...s, ctcfLoopIntact: !s.ctcfLoopIntact }))
                  }
                >
                  {switches.ctcfLoopIntact ? 'INTACT' : 'BROKEN'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Live 3D Helix + Molecular Output + 4-Tier Epistemic Verdict */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Dna3DCanvas
            scene="helix3d"
            scaleBadge={simple ? `${template.geneSymbol} · 3D DNA Spiral & Protein Chain` : `0.34 nm · ${template.geneSymbol} 3D Helix & Protein`}
            hintText={simple ? 'Drag to rotate · Click any glowing rung in Part 1 to edit' : 'Drag to orbit · Click any 3D glowing base rung in Part 1 to edit'}
            xrayMode={xrayMode}
            onToggleXray={toggleXray}
            depthLens={depthLens}
            sceneProps={{
              sequence: sim.mutExon1,
              rnaPeptide: sim.mutPeptide,
              mutatedIndices: mutations
                .filter((m) => m.region === 'exon1')
                .map((m) => m.index),
              selectedIndex:
                selectedBaseTarget?.region === 'exon1' ? selectedBaseTarget.index : null,
              spliceBroken: !sim.spliceIntact,
              transcriptionRate: sim.transcriptionRate,
              tier: sim.tier,
            }}
            onSelectTarget={(hit) => {
              if (hit.kind === 'base' && hit.index < sim.mutExon1.length) {
                setSelectedBaseTarget({
                  region: 'exon1',
                  index: hit.index,
                  currentBase: sim.mutExon1[hit.index],
                });
              }
            }}
            height={348}
          />

          <div className="sheet-panel">
            <div className="editorial-kicker">
              {simple ? 'Step 1 · Gene Copying & Spacer Cleanup' : 'Step 1 · Transcription & Splicing Output'}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
              <strong>{sim.transcriptionRate}% {simple ? 'Active Copying' : 'RNA Output'}</strong>
              <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                {sim.spliceIntact
                  ? `Cut flags intact (${sim.spliceDonor}…${sim.spliceAcceptor})`
                  : `CUT FLAG BROKEN (${sim.spliceDonor}…${sim.spliceAcceptor})`}
              </span>
            </div>
            <div className="meter-bar-wrap" style={{ marginBottom: '8px' }}>
              <div className="meter-bar-fill" style={{ width: `${sim.transcriptionRate}%` }} />
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              {sim.transcriptionState}.{' '}
              {sim.spliceIntact
                ? 'Molecular scissors cleanly cut out the non-coding spacer before building the protein.'
                : 'Scissors missed the broken border — spacer text leaked into the protein recipe!'}
            </p>

            <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--rule-hairline)' }}>
              <div className="editorial-kicker">
                {simple ? 'Step 2 · Protein Building Blocks (Normal vs. Your Edit)' : 'Step 2 · Translated Protein Chain (Wild Type vs. Edited)'}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                Normal Reference ({sim.wtPeptide.length} {simple ? 'building blocks' : 'codons'}):
              </div>
              <div className="codon-strip">
                {sim.wtPeptide.map((c, idx) => (
                  <div key={`wt-${idx}`} className="codon-chip">
                    <span style={{ fontSize: '0.66rem', color: 'var(--ink-muted)' }}>{c.codon}</span>
                    <strong>{c.aa3}</strong>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '12px' }}>
                Your Edited Result ({sim.mutPeptide.length} {simple ? 'building blocks' : 'codons'} · {sim.aaChangedCount} changed):
              </div>
              <div className="codon-strip">
                {sim.mutPeptide.map((c, idx) => {
                  const wt = sim.wtPeptide[idx];
                  const isDiff = !wt || wt.aa1 !== c.aa1;
                  return (
                    <div
                      key={`mut-${idx}`}
                      className={`codon-chip ${isDiff ? 'is-diff' : ''} ${c.isStop ? 'is-stop' : ''}`}
                    >
                      <span style={{ fontSize: '0.66rem', opacity: 0.78 }}>{c.codon}</span>
                      <strong>{c.aa3}</strong>
                    </div>
                  );
                })}
              </div>
              {template.codonOffsetNote && (
                <p style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: '10px' }}>
                  Note: {simple && template.newcomerOffsetNote ? template.newcomerOffsetNote : template.codonOffsetNote}
                </p>
              )}
            </div>
          </div>

          {/* 4-Tier Epistemic Verdict Card */}
          <div className="sheet-panel" aria-live="polite">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="editorial-kicker" style={{ marginBottom: 0 }}>
                {simple ? 'What Can Science Confirm?' : 'Epistemic Predictability Verdict'}
              </span>
              <TierBadge tier={sim.tier} depthLens={depthLens} />
            </div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: '10px' }}>{sim.effectTitle}</h3>

            <div className="recessed-well" style={{ marginBottom: '10px' }}>
              <div className="editorial-kicker">
                {simple ? 'What Science Proves With Certainty' : 'What Science Can Confirm With Certainty'}
              </div>
              <ul className="fact-list">
                {sim.certainFacts.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="recessed-well" style={{ marginBottom: '10px' }}>
              <div className="editorial-kicker">
                {simple ? 'What Remains Uncertain & Why' : 'What Remains Uncertain / Unknown & Why'}
              </div>
              <ul className="fact-list">
                {sim.unconfirmedQuestions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </div>

            {!simple && (
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                <strong>Epistemic Boundary:</strong> {sim.whyScienceStopsHere}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
