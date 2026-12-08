import { useState, useEffect, useRef, useMemo } from 'react';
import {
  PRESET_GENES,
  PRESET_VARIANTS,
  PRESET_SEQUENCES,
} from '../data/curatedInspectorPresets.js';
import {
  getInstantCuratedPreview,
  lookupGeneLive,
  lookupVariantLive,
} from '../services/genomicApi.js';
import { analyzeRawSequence } from '../utils/dnaEngine.js';
import TierBadge from './TierBadge.jsx';

export default function InspectorView({
  depthLens,
  initialRequest,
  onSendSequenceToSandbox,
}) {
  const [trackedRequest, setTrackedRequest] = useState(initialRequest);
  const [mode, setMode] = useState(initialRequest?.mode || 'gene');
  const [inputText, setInputText] = useState(initialRequest?.query || 'BRCA1');
  const [loading, setLoading] = useState(() => {
    const initMode = initialRequest?.mode || 'gene';
    const initQuery = initialRequest?.query || 'BRCA1';
    if (initMode === 'sequence') return false;
    return !getInstantCuratedPreview(initMode, initQuery);
  });
  const [refreshingLive, setRefreshingLive] = useState(() => {
    const initMode = initialRequest?.mode || 'gene';
    const initQuery = initialRequest?.query || 'BRCA1';
    if (initMode === 'sequence') return false;
    return Boolean(getInstantCuratedPreview(initMode, initQuery));
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [autoSwitchNotice, setAutoSwitchNotice] = useState('');
  const [result, setResult] = useState(() => {
    const initMode = initialRequest?.mode || 'gene';
    const initQuery = initialRequest?.query || 'BRCA1';
    if (initMode === 'sequence') {
      const seqReport = analyzeRawSequence(initQuery, depthLens);
      return seqReport.inputKind === 'empty' ? null : { kind: 'sequence', rawInput: initQuery };
    }
    return getInstantCuratedPreview(initMode, initQuery);
  });
  const requestSeqRef = useRef(0);

  if (initialRequest !== trackedRequest) {
    setTrackedRequest(initialRequest);
    const nextMode = initialRequest?.mode || 'gene';
    const nextQuery = initialRequest?.query || 'BRCA1';
    setMode(nextMode);
    setInputText(nextQuery);
    setErrorMsg('');
    setAutoSwitchNotice('');
    if (nextMode === 'sequence') {
      const seqReport = analyzeRawSequence(nextQuery, depthLens);
      setResult(seqReport.inputKind === 'empty' ? null : { kind: 'sequence', rawInput: nextQuery });
      setLoading(false);
      setRefreshingLive(false);
    } else {
      const instant = getInstantCuratedPreview(nextMode, nextQuery);
      setResult(instant || null);
      setLoading(!instant);
      setRefreshingLive(Boolean(instant));
    }
  }

  const sequenceReport = useMemo(() => {
    if (!result || result.kind !== 'sequence') return null;
    return analyzeRawSequence(result.rawInput, depthLens);
  }, [result, depthLens]);

  function detectEffectiveMode(currentMode, rawVal) {
    const v = String(rawVal || '').trim();
    if (/^rs\d+$/i.test(v)) return 'variant';
    if (
      /^>/.test(v) ||
      /^rs\d+\s+\S+\s+\d+\s+[ATCG-]{1,2}/im.test(v) ||
      (v.replace(/\s+/g, '').length >= 12 && /^[ATCGUatcgu\s]+$/.test(v))
    ) {
      return 'sequence';
    }
    if (currentMode === 'variant' && /^[A-Za-z][A-Za-z0-9-]{1,14}$/.test(v) && !/^rs\d+$/i.test(v)) {
      return 'gene';
    }
    return currentMode;
  }

  async function executeInspection(targetMode, rawVal) {
    const val = String(rawVal || '').trim();
    if (!val) return;
    const reqId = ++requestSeqRef.current;
    setErrorMsg('');

    if (targetMode === 'sequence') {
      setLoading(false);
      setRefreshingLive(false);
      const seqReport = analyzeRawSequence(val, depthLens);
      if (reqId !== requestSeqRef.current) return;
      if (seqReport.inputKind === 'empty') {
        setErrorMsg(seqReport.error);
        setResult(null);
      } else {
        setResult({ kind: 'sequence', rawInput: val });
      }
      return;
    }

    const instant = getInstantCuratedPreview(targetMode, val);
    if (instant) {
      setResult(instant);
      setLoading(false);
      setRefreshingLive(true);
    } else {
      setResult(null);
      setLoading(true);
      setRefreshingLive(false);
    }

    try {
      const data =
        targetMode === 'variant'
          ? await lookupVariantLive(val)
          : await lookupGeneLive(val);
      if (reqId !== requestSeqRef.current) return;
      setResult({ ...data, isSyncingLive: false });
    } catch (err) {
      if (reqId !== requestSeqRef.current) return;
      if (instant) {
        setResult((prev) => (prev ? { ...prev, isSyncingLive: false } : { ...instant, isSyncingLive: false }));
      } else {
        setErrorMsg(err.message || 'Lookup failed.');
        setResult(null);
      }
    } finally {
      if (reqId === requestSeqRef.current) {
        setLoading(false);
        setRefreshingLive(false);
      }
    }
  }

  useEffect(() => {
    const initMode = initialRequest?.mode || 'gene';
    const initQuery = initialRequest?.query || 'BRCA1';
    if (initMode === 'sequence') return undefined;

    const instant = getInstantCuratedPreview(initMode, initQuery);
    const reqId = ++requestSeqRef.current;
    (async () => {
      try {
        const data =
          initMode === 'variant'
            ? await lookupVariantLive(initQuery)
            : await lookupGeneLive(initQuery);
        if (reqId === requestSeqRef.current) {
          setResult({ ...data, isSyncingLive: false });
        }
      } catch (err) {
        if (reqId === requestSeqRef.current) {
          if (instant) {
            setResult((prev) => (prev ? { ...prev, isSyncingLive: false } : { ...instant, isSyncingLive: false }));
          } else {
            setErrorMsg(err.message || 'Lookup failed.');
          }
        }
      } finally {
        if (reqId === requestSeqRef.current) {
          setLoading(false);
          setRefreshingLive(false);
        }
      }
    })();

    return () => {
      requestSeqRef.current += 1;
    };
  }, [initialRequest]);

  function handleModeSwitch(nextMode) {
    setMode(nextMode);
    setErrorMsg('');
    setAutoSwitchNotice('');
    if (nextMode === 'gene') {
      setInputText('BRCA1');
      executeInspection('gene', 'BRCA1');
    } else if (nextMode === 'variant') {
      setInputText('rs334');
      executeInspection('variant', 'rs334');
    } else {
      const seq = PRESET_SEQUENCES[0].sequence;
      setInputText(seq);
      executeInspection('sequence', seq);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = String(inputText || '').trim();
    const targetMode = detectEffectiveMode(mode, trimmed);
    if (targetMode !== mode) {
      setMode(targetMode);
      const label =
        targetMode === 'variant'
          ? 'DNA Spelling Change (rsID)'
          : targetMode === 'sequence'
          ? 'DNA / 23andMe Snippet'
          : 'Human Gene';
      setAutoSwitchNotice(`Detected ${label} query "${trimmed}" — switched automatically.`);
    } else {
      setAutoSwitchNotice('');
    }
    executeInspection(targetMode, trimmed);
  }

  const isNewcomer = depthLens === 'intuition';

  function renderClinvarPlainGuide() {
    if (!isNewcomer) return null;
    return (
      <div
        style={{
          marginTop: '10px',
          paddingTop: '10px',
          borderTop: '1px solid var(--rule-hairline)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: '8px',
          fontSize: '0.78rem',
          color: 'var(--ink-secondary)',
        }}
      >
        <div>
          <strong style={{ color: 'var(--ink-primary)' }}>Pathogenic (Harmful):</strong>{' '}
          Proven in medical clinics to cause or strongly raise disease risk.
        </div>
        <div>
          <strong style={{ color: 'var(--ink-primary)' }}>Benign (Harmless):</strong>{' '}
          Normal healthy spelling difference between people.
        </div>
        <div>
          <strong style={{ color: 'var(--ink-primary)' }}>Conflicting:</strong>{' '}
          Different hospital labs currently disagree.
        </div>
        <div>
          <strong style={{ color: 'var(--ink-primary)' }}>Uncertain (VUS):</strong>{' '}
          Found in tests, but science still doesn&apos;t know what it does.
        </div>
      </div>
    );
  }

  function renderGeneArchitectureSvg(gene) {
    const exons = gene.canonicalExons || [];
    if (exons.length === 0 || !gene.start || !gene.end) {
      return null;
    }
    const span = Math.max(1, gene.end - gene.start);
    return (
      <div className="recessed-well" style={{ marginTop: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', flexWrap: 'wrap', gap: '6px' }}>
          <span className="editorial-kicker" style={{ marginBottom: 0 }}>
            {isNewcomer
              ? `Gene Map (${exons.length} key recipe parts · ${gene.transcriptCount} versions)`
              : `Live Ensembl GRCh38 Exon-Intron Architecture (${exons.length} exons · ${gene.transcriptCount} transcripts)`}
          </span>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            Chr {gene.chromosome}: {gene.start.toLocaleString()}–{gene.end.toLocaleString()}
          </span>
        </div>
        <svg viewBox="0 0 760 58" className="locus-track-svg" role="img" aria-label={`${gene.symbol} exon structure`}>
          <line x1="12" y1="29" x2="748" y2="29" stroke="#688294" strokeWidth="2" />
          {exons.map((ex) => {
            const relX = ((ex.start - gene.start) / span) * 736;
            const relW = Math.max(3, ((ex.end - ex.start) / span) * 736);
            return (
              <rect
                key={ex.id || ex.rank}
                x={12 + relX}
                y="13"
                width={relW}
                height="32"
                rx="2"
                fill={gene.tier === 'unknown' ? '#F26444' : '#2DD4BF'}
              >
                <title>{`Exon ${ex.rank}: ${ex.length} bp`}</title>
              </rect>
            );
          })}
        </svg>
      </div>
    );
  }

  function renderGeneClinvarBreakdown(counts) {
    const total =
      (counts.pathogenic || 0) +
      (counts.benign || 0) +
      (counts.conflicting || 0) +
      (counts.vus || 0);
    if (total === 0) {
      return (
        <div className="recessed-well" style={{ marginTop: '14px' }}>
          <div className="editorial-kicker">
            {isNewcomer ? 'Hospital DNA Records (ClinVar)' : 'ClinVar Clinical Variant Knowledge Distribution'}
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
            {isNewcomer
              ? 'Almost no medical test differences have been recorded here yet — meaning very little is known in patients.'
              : 'Almost zero human clinical variants cataloged in ClinVar for this locus—reflecting minimal medical characterization.'}
          </p>
        </div>
      );
    }

    const pct = (n) => ((n / total) * 100).toFixed(1);
    return (
      <div className="recessed-well" style={{ marginTop: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
          <span className="editorial-kicker" style={{ marginBottom: 0 }}>
            {isNewcomer
              ? `Hospital DNA Records (${total.toLocaleString()} Tested Spelling Changes)`
              : `Live ClinVar Epistemic Breakdown (${total.toLocaleString()} Cataloged Variants)`}
          </span>
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--tier-unknown)' }}>
            {pct(counts.vus)}% {isNewcomer ? 'still Uncertain (VUS)' : 'remain Uncertain (VUS)'}
          </span>
        </div>
        <div className="proportion-bar" style={{ height: '24px', marginBottom: '8px' }}>
          {counts.pathogenic + counts.benign > 0 && (
            <div
              className="proportion-seg proportion-seg--verified"
              style={{ width: `${pct(counts.pathogenic + counts.benign)}%`, minWidth: '18px' }}
            >
              {Number(pct(counts.pathogenic + counts.benign)) > 9 ? `${pct(counts.pathogenic + counts.benign)}%` : ''}
            </div>
          )}
          {counts.conflicting > 0 && (
            <div
              className="proportion-seg proportion-seg--debated"
              style={{ width: `${pct(counts.conflicting)}%`, minWidth: '14px' }}
            >
              {Number(pct(counts.conflicting)) > 8 ? `${pct(counts.conflicting)}%` : ''}
            </div>
          )}
          {counts.vus > 0 && (
            <div
              className="proportion-seg proportion-seg--unknown"
              style={{ width: `${pct(counts.vus)}%`, minWidth: '18px' }}
            >
              {Number(pct(counts.vus)) > 9 ? `${pct(counts.vus)}%` : ''}
            </div>
          )}
        </div>
        <div className="proportion-labels-row">
          <span><strong className="mono">{counts.pathogenic.toLocaleString()}</strong> {isNewcomer ? 'Harmful (Pathogenic)' : 'Pathogenic'}</span>
          <span><strong className="mono">{counts.benign.toLocaleString()}</strong> {isNewcomer ? 'Harmless (Benign)' : 'Benign'}</span>
          <span><strong className="mono">{counts.conflicting.toLocaleString()}</strong> {isNewcomer ? 'Conflicting (Debated)' : 'Conflicting (Tier 3)'}</span>
          <span><strong className="mono">{counts.vus.toLocaleString()}</strong> {isNewcomer ? 'Uncertain / Unknown (VUS)' : 'VUS — Unknown (Tier 4)'}</span>
        </div>
        {renderClinvarPlainGuide()}
      </div>
    );
  }

  return (
    <section aria-labelledby="inspector-section-heading">
      <div className="section-header">
        <div>
          <h2 id="inspector-section-heading" className="section-title">
            {isNewcomer
              ? 'Pillar 04 · Live Gene & DNA Search'
              : 'Pillar 04 · Live Gene, Variant & DNA Sequence Inspector'}
          </h2>
          <p className="section-lead">
            {isNewcomer
              ? 'Search real human genes (like BRCA1 or FOXP2), single DNA letter differences, or paste a DNA snippet to see what science proves today versus what stays unknown.'
              : 'Query live public genomic databases (Ensembl GRCh38, NCBI ClinVar via MyVariant.info, MyGene/KEGG) or paste your own DNA/FASTA/23andMe SNP lines—with every answer graded by what is verified versus unknown.'}
          </p>
        </div>
      </div>

      {/* Mode Tabs & Input Form */}
      <div className="sheet-panel inspector-controls">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div className="segmented-control" role="tablist" aria-label="Inspector Query Mode">
            <button
              id="inspector-mode-gene"
              type="button"
              role="tab"
              aria-selected={mode === 'gene'}
              className={`segmented-btn ${mode === 'gene' ? 'is-active' : ''}`}
              onClick={() => handleModeSwitch('gene')}
            >
              {isNewcomer ? 'Human Gene (e.g. BRCA1)' : 'Human Gene Symbol'}
            </button>
            <button
              id="inspector-mode-variant"
              type="button"
              role="tab"
              aria-selected={mode === 'variant'}
              className={`segmented-btn ${mode === 'variant' ? 'is-active' : ''}`}
              onClick={() => handleModeSwitch('variant')}
            >
              {isNewcomer ? 'DNA Spelling Change (rsID)' : 'Variant (rsID)'}
            </button>
            <button
              id="inspector-mode-sequence"
              type="button"
              role="tab"
              aria-selected={mode === 'sequence'}
              className={`segmented-btn ${mode === 'sequence' ? 'is-active' : ''}`}
              onClick={() => handleModeSwitch('sequence')}
            >
              {isNewcomer ? 'Paste DNA or 23andMe Line' : 'DNA / FASTA / 23andMe Line'}
            </button>
          </div>
          <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
            {isNewcomer
              ? 'Public genome libraries: Ensembl · ClinVar · MyGene'
              : 'Live endpoints: rest.ensembl.org · myvariant.info · mygene.info'}
          </span>
        </div>

        <form className="inspector-form" onSubmit={handleSubmit}>
          {mode === 'sequence' ? (
            <textarea
              id="inspector-input"
              className="inspector-textarea"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                isNewcomer
                  ? 'Paste A/T/C/G DNA letters or a line from a home DNA test (e.g., rs4988235 2 136608646 CT)'
                  : 'Paste raw A/T/C/G/U bases, >FASTA format, or 23andMe/AncestryDNA tab lines (e.g., rs4988235 2 136608646 CT)'
              }
              aria-label="DNA or SNP sequence input"
            />
          ) : (
            <input
              id="inspector-input"
              type="text"
              className="inspector-input"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                mode === 'variant'
                  ? isNewcomer
                    ? 'Type a variant ID (e.g., rs334 for sickle cell, rs4988235 for milk digestion)'
                    : 'Enter dbSNP rsID (e.g., rs334, rs4988235, rs1333049, rs587781623)'
                  : isNewcomer
                  ? 'Type a gene (BRCA1, FOXP2, C11orf96) or variant ID (rs334)...'
                  : 'Enter HGNC gene symbol (BRCA1, TP53, FOXP2) or rsID (rs334)...'
              }
              aria-label={mode === 'variant' ? 'Variant rsID input' : 'Gene symbol input'}
            />
          )}
          <button id="inspector-submit-btn" type="submit" className="btn-primary" disabled={loading}>
            {loading
              ? isNewcomer
                ? 'Searching Libraries…'
                : 'Querying Live Databases…'
              : isNewcomer
              ? 'Search What Science Knows'
              : 'Inspect Epistemic Status'}
          </button>
        </form>

        {/* 1-Click Presets */}
        <div className="preset-strip">
          <span className="editorial-kicker" style={{ marginBottom: 0 }}>Try Real Examples:</span>
          {mode === 'gene' &&
            PRESET_GENES.map((g) => (
              <button
                key={g.symbol}
                id={`preset-gene-${g.symbol}`}
                type="button"
                className={`pill-filter ${inputText.toUpperCase() === g.symbol.toUpperCase() ? 'is-active' : ''}`}
                onClick={() => {
                  setInputText(g.symbol);
                  executeInspection('gene', g.symbol);
                }}
              >
                {g.label}
              </button>
            ))}
          {mode === 'variant' &&
            PRESET_VARIANTS.map((v) => (
              <button
                key={v.rsid}
                id={`preset-var-${v.rsid}`}
                type="button"
                className={`pill-filter ${inputText.toLowerCase() === v.rsid ? 'is-active' : ''}`}
                onClick={() => {
                  setInputText(v.rsid);
                  executeInspection('variant', v.rsid);
                }}
              >
                {v.label}
              </button>
            ))}
          {mode === 'sequence' &&
            PRESET_SEQUENCES.map((s) => (
              <button
                key={s.id}
                id={`preset-${s.id}`}
                type="button"
                className={`pill-filter ${inputText.trim() === s.sequence.trim() ? 'is-active' : ''}`}
                onClick={() => {
                  setInputText(s.sequence);
                  executeInspection('sequence', s.sequence);
                }}
              >
                {s.label}
              </button>
            ))}
        </div>
      </div>

      {autoSwitchNotice && (
        <div className="recessed-well" role="status" style={{ color: 'var(--tier-verified)', marginBottom: '12px', fontSize: '0.84rem' }}>
          <strong>Smart Search:</strong> {autoSwitchNotice}
        </div>
      )}

      {errorMsg && (
        <div className="recessed-well" role="alert" style={{ color: 'var(--tier-unknown)', marginBottom: '16px' }}>
          <strong>Search Notice:</strong> {errorMsg}
        </div>
      )}

      {(loading || (!result && !errorMsg && mode !== 'sequence')) && (
        <div className="recessed-well" role="status" aria-live="polite" style={{ marginBottom: '16px' }}>
          <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            {isNewcomer
              ? `Searching public DNA databases for ${inputText}…`
              : `Querying live Ensembl GRCh38, MyGene.info & NCBI ClinVar databases for ${inputText}…`}
          </span>
        </div>
      )}

      {/* GENE REPORT */}
      {result && result.kind === 'gene' && (
        <div className="sheet-panel" aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <h3 style={{ fontSize: '1.45rem', fontFamily: 'var(--font-serif)' }}>{result.symbol}</h3>
                <TierBadge tier={result.tier} depthLens={depthLens} />
                {refreshingLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    ⟳ Refreshing live database…
                  </span>
                )}
                {!refreshingLive && result.isLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--tier-verified)' }}>
                    ● Live API Verified
                  </span>
                )}
                {!refreshingLive && !result.isLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    ● Verified Reference Record
                  </span>
                )}
              </div>
              <div style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>{result.name}</div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                {result.ensemblId || 'Ensembl mapped'} · Chr {result.chromosome} ·{' '}
                {isNewcomer
                  ? result.biotype === 'protein_coding'
                    ? 'Type: Protein Recipe'
                    : `Type: ${result.biotype}`
                  : `Biotype: ${result.biotype}`}
              </div>
            </div>
            {result.liveSources.length > 0 && (
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textAlign: 'right' }}>
                Sources: {result.liveSources.join(' + ')}
              </div>
            )}
          </div>

          <p style={{ marginTop: '12px', fontSize: '0.94rem', color: 'var(--ink-primary)' }}>
            {isNewcomer && result.epistemicSummaryIntuition
              ? result.epistemicSummaryIntuition
              : result.epistemicSummary}
          </p>

          {renderGeneArchitectureSvg(result)}
          {renderGeneClinvarBreakdown(result.clinvarCounts)}

          <div className="epistemic-split-cols" style={{ marginTop: '16px' }}>
            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer
                  ? `What Science Proves About ${result.symbol}`
                  : `Tier 1 · What Is Verified About ${result.symbol}`}
              </div>
              {result.curatedFallback ? (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.curatedFallback.verifiedSummary[depthLens]}
                </p>
              ) : (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.summary || 'Genomic locus coordinates and transcript exons are mapped on GRCh38.'}
                </p>
              )}
              {(isNewcomer && result.curatedFallback?.newcomerPathways?.length > 0
                ? result.curatedFallback.newcomerPathways
                : result.pathways
              ).length > 0 && (
                <div style={{ marginTop: '8px', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  <strong>{isNewcomer ? 'Body Jobs:' : 'KEGG Pathways:'}</strong>{' '}
                  {(isNewcomer && result.curatedFallback?.newcomerPathways?.length > 0
                    ? result.curatedFallback.newcomerPathways
                    : result.pathways
                  ).join(' · ')}
                </div>
              )}
            </div>

            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer ? 'What Remains Unclear or Unknown' : 'Tier 3/4 · What Remains Unconfirmed or Unknown'}
              </div>
              {result.curatedFallback ? (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.curatedFallback.unknownSummary[depthLens]}
                </p>
              ) : (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.clinvarCounts.vus > 0
                    ? isNewcomer
                      ? `Hospital records list ${result.clinvarCounts.vus.toLocaleString()} Uncertain differences (VUS) in ${result.symbol} whose health impact still cannot be verified.`
                      : `ClinVar lists ${result.clinvarCounts.vus.toLocaleString()} Variants of Uncertain Significance (VUS) whose health impact cannot yet be verified.`
                    : isNewcomer
                    ? 'Which organs keep this gene unlocked, backup versions it builds, and rare patient differences remain under active study.'
                    : 'Cell-type regulatory wiring, non-canonical isoforms, and rare patient missense consequences remain under active investigation.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VARIANT (rsID) REPORT */}
      {result && result.kind === 'variant' && (
        <div className="sheet-panel" aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <h3 className="mono" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{result.rsid}</h3>
                <TierBadge tier={result.tier} depthLens={depthLens} />
                {refreshingLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    ⟳ Refreshing live database…
                  </span>
                )}
                {!refreshingLive && result.isLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--tier-verified)' }}>
                    ● Live ClinVar / Ensembl
                  </span>
                )}
                {!refreshingLive && !result.isLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    ● Verified Reference Record
                  </span>
                )}
              </div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                Gene: <strong>{result.geneSymbol}</strong> · Chr {result.chromosome}
                {result.positionGrch38 ? `:${result.positionGrch38.toLocaleString()} (GRCh38)` : ''} ·{' '}
                {isNewcomer ? 'Letter Swap:' : 'Alleles:'} <strong>{result.alleles}</strong> · Effect:{' '}
                <strong>{isNewcomer ? String(result.consequence || '').replace(/_/g, ' ') : result.consequence}</strong>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="clinvar-stars" title={result.reviewStatusLabel}>
                {'★'.repeat(result.reviewStars)}
                {'☆'.repeat(Math.max(0, 4 - result.reviewStars))}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                {isNewcomer ? `Medical Evidence Strength (${result.reviewStars}/4)` : `ClinVar Review Level (${result.reviewStars}/4)`}
              </div>
            </div>
          </div>

          <div className="recessed-well" style={{ marginTop: '14px' }}>
            <div className="editorial-kicker">
              {isNewcomer ? 'Plain-English Takeaway' : `Epistemic Verdict (${depthLens} lens)`}
            </div>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-primary)' }}>
              {result.curatedFallback?.verdict?.[depthLens] || result.rationale}
            </p>
            {renderClinvarPlainGuide()}
          </div>

          <div className="inspector-result-grid" style={{ marginTop: '16px' }}>
            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer ? 'Hospital Lab Reports (ClinVar)' : 'ClinVar Lab Assertions & Review Evidence'}
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginBottom: '8px' }}>
                <strong>{isNewcomer ? 'Evidence Check:' : 'Review Status:'}</strong> {result.reviewStatusLabel}
              </p>
              {result.clinvarEntries.length > 0 ? (
                <ul className="fact-list">
                  {result.clinvarEntries.slice(0, 5).map((e, i) => (
                    <li key={i}>
                      <strong>{e.clinicalSignificance}</strong> — {e.conditions.join(', ') || 'Reported condition'} ({e.reviewStatus})
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  {result.clinvarSignificances.length > 0
                    ? `Reported clinical classes: ${result.clinvarSignificances.join(', ')}`
                    : 'No ClinVar clinical pathology submissions found for this SNP.'}
                </p>
              )}

              <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid var(--rule-hairline)', fontSize: '0.82rem' }}>
                <div>
                  <strong>{isNewcomer ? 'How Common in People:' : 'gnomAD Exome Allele Frequency:'}</strong>{' '}
                  <span className="mono">
                    {result.gnomadAf !== null ? `${(result.gnomadAf * 100).toFixed(4)}%` : 'Absent / Ultra-rare in gnomAD exomes'}
                  </span>
                </div>
                <div style={{ marginTop: '4px' }}>
                  <strong>{isNewcomer ? 'Computer Risk Guess:' : 'CADD Computational Score:'}</strong>{' '}
                  <span className="mono">{result.maxCadd !== null ? result.maxCadd.toFixed(2) : 'N/A'}</span>{' '}
                  <span style={{ color: 'var(--ink-muted)' }}>
                    (Computer prediction only — NEVER counts as medical proof!)
                  </span>
                </div>
              </div>
            </div>

            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer
                  ? `Population Trait Links (${result.allPhenotypesCount} total)`
                  : `NHGRI-EBI GWAS Trait Associations (${result.allPhenotypesCount} total)`}
              </div>
              {result.gwasPhenotypes.length > 0 ? (
                <ul className="fact-list">
                  {result.gwasPhenotypes.map((p, idx) => (
                    <li key={idx}>
                      <strong>{p.trait}</strong>{' '}
                      <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                        ({p.pvalue ? `p=${p.pvalue}` : p.source})
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  {isNewcomer
                    ? 'No large population study trait links reported yet.'
                    : 'No genome-wide significant trait links reported.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RAW DNA / FASTA / 23ANDME REPORT */}
      {sequenceReport && sequenceReport.inputKind === 'consumer_snp' && (
        <div className="sheet-panel" aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div>
              <h3>
                {isNewcomer
                  ? 'Plain-English Home DNA Test Breakdown (23andMe / Ancestry)'
                  : 'Parsed Consumer DNA Genotype Lines (23andMe / Ancestry Format)'}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {isNewcomer
                  ? `Found ${sequenceReport.snps.length} genetic marker row(s). Click “Check This Variant” on any row to see what science proves versus what stays uncertain.`
                  : `Detected ${sequenceReport.snps.length} SNP genotype row(s). Click “Check This Variant” on any row to see what science proves versus guesses.`}
              </p>
            </div>
            <TierBadge
              tier="correlated"
              depthLens={depthLens}
              customLabel={isNewcomer ? 'Home DNA Marker Reader' : 'SNP Array Parser'}
            />
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="cell-table">
              <thead>
                <tr>
                  <th>{isNewcomer ? 'Marker ID (rsID)' : 'rsID'}</th>
                  <th>Chromosome</th>
                  <th>{isNewcomer ? 'DNA Address' : 'Position'}</th>
                  <th>Your Letters</th>
                  <th>{isNewcomer ? 'See What Science Knows' : 'Check Live Evidence'}</th>
                </tr>
              </thead>
              <tbody>
                {sequenceReport.snps.map((row, idx) => (
                  <tr key={`${row.rsid}-${idx}`}>
                    <td className="mono"><strong>{row.rsid}</strong></td>
                    <td className="mono">Chr {row.chromosome}</td>
                    <td className="mono">{Number(row.position).toLocaleString()}</td>
                    <td className="mono"><strong>{row.genotype}</strong></td>
                    <td>
                      <button
                        id={`inspect-snp-row-${row.rsid}`}
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          setMode('variant');
                          setInputText(row.rsid);
                          executeInspection('variant', row.rsid);
                        }}
                      >
                        {isNewcomer ? 'Check This Variant →' : 'Inspect Live Variant →'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {sequenceReport && sequenceReport.inputKind === 'dna' && (
        <div className="sheet-panel" aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div>
              <h3>
                {isNewcomer
                  ? `Plain-English DNA Snippet Breakdown (${sequenceReport.length.toLocaleString()} letters)`
                  : `Raw DNA Sequence Analysis (${sequenceReport.length.toLocaleString()} letters)`}
              </h3>
              {sequenceReport.sanitized.header && (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  {isNewcomer ? 'Snippet Label:' : 'Sequence Header:'} {sequenceReport.sanitized.header}
                </div>
              )}
            </div>
            <button
              id="inspector-load-sandbox-btn"
              type="button"
              className="btn-primary"
              onClick={() => onSendSequenceToSandbox(sequenceReport.sanitized.sequence)}
            >
              Load into DNA Lab →
            </button>
          </div>

          <div className="recessed-well" style={{ marginBottom: '14px' }}>
            <div className="mono" style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '0.84rem' }}>
              <span>A: <strong>{sequenceReport.counts.A}</strong></span>
              <span>T: <strong>{sequenceReport.counts.T}</strong></span>
              <span>C: <strong>{sequenceReport.counts.C}</strong></span>
              <span>G: <strong>{sequenceReport.counts.G}</strong></span>
              <span>{isNewcomer ? 'G+C Share:' : 'GC%:'} <strong>{sequenceReport.gcPercent}%</strong></span>
              <span>
                {isNewcomer ? 'CG Switch Pairs:' : 'CpG Obs/Exp:'}{' '}
                <strong>
                  {isNewcomer ? sequenceReport.cpgCount : sequenceReport.cpgObservedExpected}
                </strong>
              </span>
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '6px' }}>
              <strong>{isNewcomer ? 'Gene Starter Switch Check:' : 'Promoter Cluster Check:'}</strong>{' '}
              {sequenceReport.cpgStatus}
            </div>
            {isNewcomer && (
              <div
                style={{
                  marginTop: '10px',
                  paddingTop: '10px',
                  borderTop: '1px solid var(--rule-hairline)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '8px',
                  fontSize: '0.78rem',
                  color: 'var(--ink-secondary)',
                }}
              >
                <div>
                  <strong style={{ color: 'var(--ink-primary)' }}>A / T / C / G Letters:</strong>{' '}
                  The 4 chemical letters of DNA (<span className="mono">A↔T</span>, <span className="mono">C↔G</span>).
                </div>
                <div>
                  <strong style={{ color: 'var(--ink-primary)' }}>G+C Share:</strong>{' '}
                  Percent of stronger <span className="mono">G</span>/<span className="mono">C</span> letters (gene hubs often exceed 50%).
                </div>
                <div>
                  <strong style={{ color: 'var(--ink-primary)' }}>CG Switch Pairs:</strong>{' '}
                  Adjacent <span className="mono">C+G</span> pairs where cells snap chemical &ldquo;Off&rdquo; padlocks.
                </div>
                <div>
                  <strong style={{ color: 'var(--ink-primary)' }}>Gene Starter Switch Check:</strong>{' '}
                  Dense <span className="mono">CG</span> clusters (200+ letters) often flag a gene&apos;s starting line.
                </div>
              </div>
            )}
          </div>

          {sequenceReport.motifs.length > 0 && (
            <div className="recessed-well" style={{ marginBottom: '14px' }}>
              <div className="editorial-kicker">
                {isNewcomer ? 'Recognized DNA Landmarks' : 'Detected Sequence Patterns'}
              </div>
              <ul className="fact-list">
                {sequenceReport.motifs.map((m, i) => (
                  <li key={i}>
                    <strong>{m.label}</strong> (×{m.count} at {isNewcomer ? 'letter' : 'bp'} {m.positions.join(', ')}) — {m.explanation}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="recessed-well" style={{ marginBottom: '14px' }}>
            <div className="editorial-kicker">
              {isNewcomer
                ? 'All 3 Possible Ways Cells Read These Letters (+1 / +2 / +3)'
                : 'Forward 3-Frame Translation Preview (+1 / +2 / +3)'}
            </div>
            <div style={{ display: 'grid', gap: '6px', marginTop: '6px' }}>
              {sequenceReport.frames.map((f) => (
                <div key={f.frame} className="mono" style={{ fontSize: '0.78rem' }}>
                  <strong>{isNewcomer ? `Track ${f.frame}:` : `Frame ${f.frame}:`}</strong>{' '}
                  {f.previewAa || '(too short)'}{' '}
                  {f.hasStartAtg ? `[Start Signal at #${f.firstAtgCodonPos}]` : '[No Start Signal]'}
                </div>
              ))}
            </div>
          </div>

          <div className="epistemic-split-cols">
            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer ? 'Proven Straight From the Letters' : 'Tier 1 · Deterministically Verified From Letters'}
              </div>
              <ul className="fact-list">
                {sequenceReport.verifiedFindings.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer ? 'What Letters Alone Cannot Tell You' : 'Tier 4 · What Sequence Letters Alone Cannot Tell You'}
              </div>
              <ul className="fact-list">
                {sequenceReport.unknownFromLettersAlone.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
