import { useState, useEffect, useRef } from 'react';
import {
  PRESET_GENES,
  PRESET_VARIANTS,
  PRESET_SEQUENCES,
} from '../data/curatedInspectorPresets.js';
import { lookupGeneLive, lookupVariantLive } from '../services/genomicApi.js';
import { analyzeRawSequence } from '../utils/dnaEngine.js';
import TierBadge from './TierBadge.jsx';

export default function InspectorView({
  depthLens,
  initialRequest,
  onSendSequenceToSandbox,
}) {
  const [mode, setMode] = useState(initialRequest?.mode || 'gene');
  const [inputText, setInputText] = useState(initialRequest?.query || 'BRCA1');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);
  const requestSeqRef = useRef(0);

  async function executeInspection(targetMode, rawVal) {
    const val = String(rawVal || '').trim();
    if (!val) return;
    const reqId = ++requestSeqRef.current;
    setErrorMsg('');
    setResult(null);

    if (targetMode === 'sequence') {
      const seqReport = analyzeRawSequence(val);
      if (reqId !== requestSeqRef.current) return;
      if (seqReport.inputKind === 'empty') {
        setErrorMsg(seqReport.error);
        setResult(null);
      } else {
        setResult({ kind: 'sequence', report: seqReport });
      }
      return;
    }

    setLoading(true);
    try {
      const data =
        targetMode === 'variant'
          ? await lookupVariantLive(val)
          : await lookupGeneLive(val);
      if (reqId !== requestSeqRef.current) return;
      setResult(data);
    } catch (err) {
      if (reqId !== requestSeqRef.current) return;
      setErrorMsg(err.message || 'Lookup failed.');
      setResult(null);
    } finally {
      if (reqId === requestSeqRef.current) {
        setLoading(false);
      }
    }
  }

  useEffect(() => {
    const initMode = initialRequest?.mode || 'gene';
    const initQuery = initialRequest?.query || 'BRCA1';
    if (initMode === 'sequence') return;

    const reqId = ++requestSeqRef.current;
    (async () => {
      try {
        const data =
          initMode === 'variant'
            ? await lookupVariantLive(initQuery)
            : await lookupGeneLive(initQuery);
        if (reqId === requestSeqRef.current) {
          setResult(data);
        }
      } catch (err) {
        if (reqId === requestSeqRef.current) {
          setErrorMsg(err.message || 'Lookup failed.');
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
    setResult(null);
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
    executeInspection(mode, inputText);
  }

  function renderGeneArchitectureSvg(gene) {
    const exons = gene.canonicalExons || [];
    if (exons.length === 0 || !gene.start || !gene.end) {
      return null;
    }
    const span = Math.max(1, gene.end - gene.start);
    return (
      <div className="recessed-well" style={{ marginTop: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
          <span className="editorial-kicker" style={{ marginBottom: 0 }}>
            Live Ensembl GRCh38 Exon-Intron Architecture ({exons.length} exons · {gene.transcriptCount} transcripts)
          </span>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            Chr {gene.chromosome}: {gene.start.toLocaleString()}–{gene.end.toLocaleString()}
          </span>
        </div>
        <svg viewBox="0 0 760 58" className="locus-track-svg" role="img" aria-label={`${gene.symbol} exon structure`}>
          <line x1="12" y1="29" x2="748" y2="29" stroke="#6B727D" strokeWidth="2" />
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
                fill={gene.tier === 'unknown' ? '#9A3F2A' : '#156E56'}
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
          <div className="editorial-kicker">ClinVar Clinical Variant Knowledge Distribution</div>
          <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
            Almost zero human clinical variants cataloged in ClinVar for this locus—reflecting minimal medical characterization.
          </p>
        </div>
      );
    }

    const pct = (n) => ((n / total) * 100).toFixed(1);
    return (
      <div className="recessed-well" style={{ marginTop: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
          <span className="editorial-kicker" style={{ marginBottom: 0 }}>
            Live ClinVar Epistemic Breakdown ({total.toLocaleString()} Cataloged Variants)
          </span>
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--tier-unknown)' }}>
            {pct(counts.vus)}% remain Uncertain (VUS)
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
          <span><strong className="mono">{counts.pathogenic.toLocaleString()}</strong> Pathogenic</span>
          <span><strong className="mono">{counts.benign.toLocaleString()}</strong> Benign</span>
          <span><strong className="mono">{counts.conflicting.toLocaleString()}</strong> Conflicting (Tier 3)</span>
          <span><strong className="mono">{counts.vus.toLocaleString()}</strong> VUS — Unknown (Tier 4)</span>
        </div>
      </div>
    );
  }

  return (
    <section aria-labelledby="inspector-section-heading">
      <div className="section-header">
        <div>
          <h2 id="inspector-section-heading" className="section-title">
            Pillar 04 · Live Gene, Variant &amp; DNA Sequence Inspector
          </h2>
          <p className="section-lead">
            Query live public genomic databases (Ensembl GRCh38, NCBI ClinVar via MyVariant.info, MyGene/KEGG) or paste your own DNA/FASTA/23andMe SNP lines—with every answer graded by what is verified versus unknown.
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
              Human Gene Symbol
            </button>
            <button
              id="inspector-mode-variant"
              type="button"
              role="tab"
              aria-selected={mode === 'variant'}
              className={`segmented-btn ${mode === 'variant' ? 'is-active' : ''}`}
              onClick={() => handleModeSwitch('variant')}
            >
              Variant (rsID)
            </button>
            <button
              id="inspector-mode-sequence"
              type="button"
              role="tab"
              aria-selected={mode === 'sequence'}
              className={`segmented-btn ${mode === 'sequence' ? 'is-active' : ''}`}
              onClick={() => handleModeSwitch('sequence')}
            >
              DNA / FASTA / 23andMe Line
            </button>
          </div>
          <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
            Live CORS-enabled endpoints: rest.ensembl.org · myvariant.info · mygene.info
          </span>
        </div>

        <form className="inspector-form" onSubmit={handleSubmit}>
          {mode === 'sequence' ? (
            <textarea
              id="inspector-input"
              className="inspector-textarea"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste raw A/T/C/G/U bases, >FASTA format, or 23andMe/AncestryDNA tab lines (e.g., rs4988235 2 136608646 CT)"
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
                  ? 'Enter dbSNP rsID (e.g., rs334, rs4988235, rs1333049, rs587781623)'
                  : 'Enter HGNC gene symbol or keyword (e.g., BRCA1, HBB, FOXP2, C11orf96)'
              }
              aria-label={mode === 'variant' ? 'Variant rsID input' : 'Gene symbol input'}
            />
          )}
          <button id="inspector-submit-btn" type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Querying Live Databases…' : 'Inspect Epistemic Status'}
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
                className="pill-filter"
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

      {errorMsg && (
        <div className="recessed-well" role="alert" style={{ color: 'var(--tier-unknown)', marginBottom: '16px' }}>
          <strong>Inspection Notice:</strong> {errorMsg}
        </div>
      )}

      {(loading || (!result && !errorMsg && mode !== 'sequence')) && (
        <div className="recessed-well" role="status" aria-live="polite" style={{ marginBottom: '16px' }}>
          <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Querying live Ensembl GRCh38, MyGene.info &amp; NCBI ClinVar databases for <strong>{inputText}</strong>…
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
                <TierBadge tier={result.tier} />
                {result.isLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--tier-verified)' }}>
                    ● Live API Verified
                  </span>
                )}
              </div>
              <div style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>{result.name}</div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                {result.ensemblId || 'Ensembl mapped'} · Chr {result.chromosome} · Biotype: {result.biotype}
              </div>
            </div>
            {result.liveSources.length > 0 && (
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textAlign: 'right' }}>
                Sources: {result.liveSources.join(' + ')}
              </div>
            )}
          </div>

          <p style={{ marginTop: '12px', fontSize: '0.94rem', color: 'var(--ink-primary)' }}>
            {result.epistemicSummary}
          </p>

          {renderGeneArchitectureSvg(result)}
          {renderGeneClinvarBreakdown(result.clinvarCounts)}

          <div className="epistemic-split-cols" style={{ marginTop: '16px' }}>
            <div className="recessed-well">
              <div className="editorial-kicker">Tier 1 · What Is Verified About {result.symbol}</div>
              {result.curatedFallback ? (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.curatedFallback.verifiedSummary[depthLens]}
                </p>
              ) : (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.summary || 'Genomic locus coordinates and transcript exons are mapped on GRCh38.'}
                </p>
              )}
              {result.pathways.length > 0 && (
                <div style={{ marginTop: '8px', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  <strong>KEGG Pathways:</strong> {result.pathways.join(' · ')}
                </div>
              )}
            </div>

            <div className="recessed-well">
              <div className="editorial-kicker">Tier 3/4 · What Remains Unconfirmed or Unknown</div>
              {result.curatedFallback ? (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.curatedFallback.unknownSummary[depthLens]}
                </p>
              ) : (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {result.clinvarCounts.vus > 0
                    ? `ClinVar lists ${result.clinvarCounts.vus.toLocaleString()} Variants of Uncertain Significance (VUS) whose health impact cannot yet be verified.`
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
                <TierBadge tier={result.tier} />
                {result.isLive && (
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--tier-verified)' }}>
                    ● Live ClinVar / Ensembl
                  </span>
                )}
              </div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                Gene: <strong>{result.geneSymbol}</strong> · Chr {result.chromosome}
                {result.positionGrch38 ? `:${result.positionGrch38.toLocaleString()} (GRCh38)` : ''} · Alleles:{' '}
                <strong>{result.alleles}</strong> · Consequence: <strong>{result.consequence}</strong>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="clinvar-stars" title={result.reviewStatusLabel}>
                {'★'.repeat(result.reviewStars)}
                {'☆'.repeat(Math.max(0, 4 - result.reviewStars))}
              </div>
              <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                ClinVar Review Level ({result.reviewStars}/4)
              </div>
            </div>
          </div>

          <div className="recessed-well" style={{ marginTop: '14px' }}>
            <div className="editorial-kicker">Epistemic Verdict ({depthLens} lens)</div>
            <p style={{ fontSize: '0.94rem', color: 'var(--ink-primary)' }}>
              {result.curatedFallback?.verdict?.[depthLens] || result.rationale}
            </p>
          </div>

          <div className="inspector-result-grid" style={{ marginTop: '16px' }}>
            <div className="recessed-well">
              <div className="editorial-kicker">ClinVar Lab Assertions &amp; Review Evidence</div>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginBottom: '8px' }}>
                <strong>Review Status:</strong> {result.reviewStatusLabel}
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
                  <strong>gnomAD Exome Allele Frequency:</strong>{' '}
                  <span className="mono">
                    {result.gnomadAf !== null ? `${(result.gnomadAf * 100).toFixed(4)}%` : 'Absent / Ultra-rare in gnomAD exomes'}
                  </span>
                </div>
                <div style={{ marginTop: '4px' }}>
                  <strong>CADD Computational Score:</strong>{' '}
                  <span className="mono">{result.maxCadd !== null ? result.maxCadd.toFixed(2) : 'N/A'}</span>{' '}
                  <span style={{ color: 'var(--ink-muted)' }}>
                    (In-silico statistical prediction only — NEVER counts as verified clinical proof!)
                  </span>
                </div>
              </div>
            </div>

            <div className="recessed-well">
              <div className="editorial-kicker">
                NHGRI-EBI GWAS Trait Associations ({result.allPhenotypesCount} total)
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
                  No genome-wide significant GWAS trait associations reported.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* RAW DNA / FASTA / 23ANDME REPORT */}
      {result && result.kind === 'sequence' && result.report.inputKind === 'consumer_snp' && (
        <div className="sheet-panel" aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <div>
              <h3>Parsed Consumer DNA Genotype Lines (23andMe / Ancestry Format)</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Detected {result.report.snps.length} SNP genotype row(s). Click “Inspect Live Variant” on any row to check its verified clinical/GWAS status versus unconfirmed associations.
              </p>
            </div>
            <TierBadge tier="correlated" customLabel="SNP Array Parser" />
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="cell-table">
              <thead>
                <tr>
                  <th>rsID</th>
                  <th>Chromosome</th>
                  <th>Position</th>
                  <th>Your Genotype</th>
                  <th>Check Live Evidence</th>
                </tr>
              </thead>
              <tbody>
                {result.report.snps.map((row, idx) => (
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
                        Inspect Live Variant →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {result && result.kind === 'sequence' && result.report.inputKind === 'dna' && (
        <div className="sheet-panel" aria-live="polite">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div>
              <h3>Raw DNA Sequence Analysis ({result.report.length.toLocaleString()} nucleotides)</h3>
              {result.report.sanitized.header && (
                <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  FASTA Header: {result.report.sanitized.header}
                </div>
              )}
            </div>
            <button
              id="inspector-load-sandbox-btn"
              type="button"
              className="btn-primary"
              onClick={() => onSendSequenceToSandbox(result.report.sanitized.sequence)}
            >
              Load into Mutation Sandbox →
            </button>
          </div>

          <div className="recessed-well" style={{ marginBottom: '14px' }}>
            <div className="mono" style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', fontSize: '0.84rem' }}>
              <span>A: <strong>{result.report.counts.A}</strong></span>
              <span>T: <strong>{result.report.counts.T}</strong></span>
              <span>C: <strong>{result.report.counts.C}</strong></span>
              <span>G: <strong>{result.report.counts.G}</strong></span>
              <span>GC%: <strong>{result.report.gcPercent}%</strong></span>
              <span>CpG Obs/Exp: <strong>{result.report.cpgObservedExpected}</strong></span>
            </div>
            <div style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '6px' }}>
              <strong>CpG Island Assessment:</strong> {result.report.cpgStatus}
            </div>
          </div>

          {result.report.motifs.length > 0 && (
            <div className="recessed-well" style={{ marginBottom: '14px' }}>
              <div className="editorial-kicker">Detected Sequence Motifs</div>
              <ul className="fact-list">
                {result.report.motifs.map((m, i) => (
                  <li key={i}>
                    <strong>{m.label}</strong> (×{m.count} at nt {m.positions.join(', ')}) — {m.explanation}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="recessed-well" style={{ marginBottom: '14px' }}>
            <div className="editorial-kicker">Forward 3-Frame Translation Preview (+1 / +2 / +3)</div>
            <div style={{ display: 'grid', gap: '6px', marginTop: '6px' }}>
              {result.report.frames.map((f) => (
                <div key={f.frame} className="mono" style={{ fontSize: '0.78rem' }}>
                  <strong>Frame {f.frame}:</strong> {f.previewAa || '(too short)'}{' '}
                  {f.hasStartAtg ? `[AUG at codon #${f.firstAtgCodonPos}]` : '[No AUG]'}
                </div>
              ))}
            </div>
          </div>

          <div className="epistemic-split-cols">
            <div className="recessed-well">
              <div className="editorial-kicker">Tier 1 · Deterministically Verified From Letters</div>
              <ul className="fact-list">
                {result.report.verifiedFindings.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>
            <div className="recessed-well">
              <div className="editorial-kicker">Tier 4 · What Sequence Letters Alone Cannot Tell You</div>
              <ul className="fact-list">
                {result.report.unknownFromLettersAlone.map((u, i) => (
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
