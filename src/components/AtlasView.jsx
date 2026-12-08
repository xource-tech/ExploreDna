import { useState } from 'react';
import { CHROMOSOMES_T2T, TOTAL_T2T_WITH_Y_BP } from '../data/chromosomesT2T.js';
import { CELL_IDENTITY_MATRIX, CURATED_LOCI } from '../data/curatedLoci.js';
import { EPISTEMIC_TIERS, MYTH_VS_REALITY } from '../data/epistemicTiers.js';
import { complementBase, transcribeToRna, translateRnaToProtein } from '../utils/dnaEngine.js';
import TierBadge from './TierBadge.jsx';

const SCALES = [
  { id: 'karyotype', unit: '5 µm · 24 Chromosomes', newcomerUnit: 'All 24 Chapters', name: '1. T2T Human Karyotype', newcomerName: '1. Complete 24-Chromosome Map' },
  { id: 'cell', unit: '10 µm · Nucleus', newcomerUnit: 'Inside a Cell', name: '2. Cell Identity & Epigenetics', newcomerName: '2. How Cells Turn Genes On/Off' },
  { id: 'chromatin', unit: '30 nm · 3D TAD Loop', newcomerUnit: '3D DNA Loops', name: '3. 3D Chromatin Folding', newcomerName: '3. How Distant Switches Touch' },
  { id: 'locus', unit: '10 kb–1 Mb · Real Loci', newcomerUnit: 'Real Human Genes', name: '4. Real Human Gene Loci', newcomerName: '4. Real Genes: Solved vs. Unknown' },
  { id: 'helix', unit: '0.34 nm · Base Pairs', newcomerUnit: 'Individual Letters', name: '5. Antiparallel Helix & Code', newcomerName: '5. Twin DNA Strands & Code' },
];

const HELIX_SNIPPET = 'ATGGTGCATCTGACTCCTGAGGAGAAG'; // 27 bp -> 9 codons of HBB

export default function AtlasView({
  depthLens,
  initialLocusId,
  onOpenSandbox,
  onOpenInspector,
}) {
  const isNewcomer = depthLens === 'intuition';
  const [activeScale, setActiveScale] = useState(initialLocusId ? 'locus' : 'karyotype');
  const [selectedCellId, setSelectedCellId] = useState('photoreceptor');
  const [selectedChrId, setSelectedChrId] = useState('11');

  // 3D chromatin loop state
  const [loopEnhancerH3K27ac, setLoopEnhancerH3K27ac] = useState(true);
  const [loopPromoterMethylated, setLoopPromoterMethylated] = useState(false);
  const [loopCtcfIntact, setLoopCtcfIntact] = useState(true);

  // Real Loci state
  const [tierFilter, setTierFilter] = useState('all');
  const [selectedLocusId, setSelectedLocusId] = useState(initialLocusId || 'hbb');
  const [selectedFeatureId, setSelectedFeatureId] = useState(null);

  // Helix scale state
  const [selectedHelixIndex, setSelectedHelixIndex] = useState(19); // GAG -> Glu7

  // Myth vs Reality index
  const [mythIdx, setMythIdx] = useState(0);

  const selectedCell =
    CELL_IDENTITY_MATRIX.cells.find((c) => c.id === selectedCellId) || CELL_IDENTITY_MATRIX.cells[0];
  const selectedChr =
    CHROMOSOMES_T2T.find((c) => c.id === selectedChrId) || CHROMOSOMES_T2T[0];

  const filteredLoci =
    tierFilter === 'all'
      ? CURATED_LOCI
      : CURATED_LOCI.filter((l) => l.tier === tierFilter);

  const selectedLocus =
    filteredLoci.find((l) => l.id === selectedLocusId) ||
    CURATED_LOCI.find((l) => l.id === selectedLocusId) ||
    filteredLoci[0] ||
    CURATED_LOCI[0];

  const selectedFeature =
    selectedLocus.tracks.find((t) => t.id === selectedFeatureId) || selectedLocus.tracks[0];

  // Chromatin loop transcription math
  let loopOutputPct = 100;
  let loopVerdict = isNewcomer
    ? '3D Loop Connected — Limb Switch Active'
    : 'Active 3D Enhancer-Promoter Contact';
  if (loopPromoterMethylated) {
    loopOutputPct = 3;
    loopVerdict = isNewcomer
      ? 'Gene Locked Off by Chemical Padlock'
      : 'Promoter Methylated & Compacted — Transcription Locked OFF';
  } else if (!loopCtcfIntact) {
    loopOutputPct = 16;
    loopVerdict = isNewcomer
      ? '3D Loop Anchor Lost — Switch Cannot Reach SHH!'
      : 'CTCF/Cohesin Anchor Lost — Enhancer Cannot Reach SHH Promoter (or Mis-wires Neighbor!)';
  } else if (!loopEnhancerH3K27ac) {
    loopOutputPct = 14;
    loopVerdict = isNewcomer
      ? 'Dimmer Switch Off — Faint Background Copying'
      : 'Deacetylated ZRS Enhancer — Basal Expression Only';
  }

  // Helix translation
  const helixRna = transcribeToRna(HELIX_SNIPPET);
  const { codons: helixCodons } = translateRnaToProtein(helixRna, false);
  const activeBase = HELIX_SNIPPET[selectedHelixIndex] || 'A';
  const activeComp = complementBase(activeBase);
  const activeHbonds = activeBase === 'A' || activeBase === 'T' ? 2 : 3;
  const activeCodon = helixCodons[Math.floor(selectedHelixIndex / 3)];

  const activeMyth = MYTH_VS_REALITY[mythIdx];

  return (
    <section aria-labelledby="atlas-section-heading">
      <div className="section-header">
        <div>
          <h2 id="atlas-section-heading" className="section-title">
            {isNewcomer
              ? 'Pillar 03 · 24-Chromosome & Real Human Gene Atlas'
              : 'Pillar 03 · Multi-Scale Real Human Genome Atlas'}
          </h2>
          <p className="section-lead">
            {isNewcomer
              ? 'Explore all 24 human chromosomes, see why eye cells differ from heart cells, and compare solved genes against mysteries.'
              : 'Zoom smoothly from a living cell nucleus down to individual hydrogen-bonded nucleotides—tracking at every scale what science has proven versus what remains unmapped.'}
          </p>
        </div>
      </div>

      {/* 5-Scale Rail */}
      <div className="scale-rail" role="tablist" aria-label="Biological Zoom Scales">
        {SCALES.map((sc) => (
          <button
            key={sc.id}
            id={`scale-btn-${sc.id}`}
            type="button"
            role="tab"
            aria-selected={activeScale === sc.id}
            className={`scale-btn ${activeScale === sc.id ? 'is-active' : ''}`}
            onClick={() => setActiveScale(sc.id)}
          >
            <span className="scale-unit">{isNewcomer ? sc.newcomerUnit : sc.unit}</span>
            <span className="scale-name">{isNewcomer ? sc.newcomerName : sc.name}</span>
          </button>
        ))}
      </div>

      {/* SCALE 1: CELL IDENTITY */}
      {activeScale === 'cell' && (
        <div className="sheet-panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
            <div>
              <h3>
                {isNewcomer
                  ? 'How Identical DNA Builds 200+ Different Human Cells'
                  : 'How Identical DNA Builds 200+ Completely Different Human Cells'}
              </h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginTop: '4px', maxWidth: '72ch' }}>
                {CELL_IDENTITY_MATRIX.intro[depthLens]}
              </p>
            </div>
            <TierBadge
              tier="verified"
              depthLens={depthLens}
              customLabel={isNewcomer ? 'Proven Mechanism + Open Questions' : 'Verified Mechanism + Unknome Overlap'}
            />
          </div>

          <div className="cell-cards-row" role="group" aria-label="Select Human Cell Type">
            {CELL_IDENTITY_MATRIX.cells.map((cell) => (
              <button
                key={cell.id}
                id={`cell-select-${cell.id}`}
                type="button"
                className={`cell-card-btn ${selectedCellId === cell.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCellId(cell.id)}
              >
                <span className="cell-organ">{cell.organ}</span>
                <strong>{cell.name}</strong>
                <span style={{ fontSize: '0.78rem', opacity: 0.82 }}>
                  {isNewcomer && cell.newcomerRole ? cell.newcomerRole : cell.role}
                </span>
              </button>
            ))}
          </div>

          <div className="recessed-well" style={{ marginBottom: '16px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px' }}>
            <div>
              <strong>Selected Cell: {selectedCell.name}</strong>
              <span style={{ marginLeft: '10px', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                {isNewcomer && selectedCell.newcomerGenomeCopyNote
                  ? selectedCell.newcomerGenomeCopyNote
                  : selectedCell.genomeCopyNote}
              </span>
            </div>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--tier-verified)' }}>
              {isNewcomer
                ? 'Same 6.1B-letter book · Different open pages'
                : 'Same A/T/C/G book · Different cellular bookmarks'}
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table className="cell-table">
              <thead>
                <tr>
                  <th>Real Human Gene</th>
                  <th>{isNewcomer ? `Open or Locked in ${selectedCell.name}` : `Chromatin Accessibility in ${selectedCell.name}`}</th>
                  <th>{isNewcomer ? 'What the Cell Does' : 'Molecular Result'}</th>
                  <th>{isNewcomer ? 'What Science Knows' : 'Epistemic Tier'}</th>
                </tr>
              </thead>
              <tbody>
                {CELL_IDENTITY_MATRIX.genes.map((gene) => {
                  const state = selectedCell.chromatinStates[gene.symbol];
                  return (
                    <tr key={gene.symbol}>
                      <td>
                        <strong className="mono">{gene.symbol}</strong>{' '}
                        <span style={{ color: 'var(--ink-muted)', fontSize: '0.78rem' }}>({gene.chromosome})</span>
                        <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                          {isNewcomer && gene.newcomerTitle ? gene.newcomerTitle : gene.title}
                        </div>
                      </td>
                      <td>
                        <span className={`chromatin-pill chromatin-pill--${state.status}`}>
                          {isNewcomer && state.newcomerLabel ? state.newcomerLabel : state.label}
                        </span>
                      </td>
                      <td style={{ color: 'var(--ink-secondary)' }}>
                        {isNewcomer && state.newcomerOutput ? state.newcomerOutput : state.output}
                      </td>
                      <td>
                        <TierBadge tier={gene.tier} depthLens={depthLens} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SCALE 2: 24-CHROMOSOME T2T KARYOTYPE */}
      {activeScale === 'karyotype' && (
        <div className="sheet-panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginBottom: '18px' }}>
            <div>
              <h3>
                {isNewcomer
                  ? 'All 24 Human Chromosomes (First Completed End-to-End in 2022–2023)'
                  : 'Complete Gapless Human Karyotype (T2T-CHM13v2.0 + T2T-Y)'}
              </h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: '4px', maxWidth: '72ch' }}>
                {depthLens === 'intuition'
                  ? 'Your DNA comes packed into 24 distinct chromosome "volumes" (1–22 plus X & Y), totaling ~3.12 billion letters. Click any chromosome below to see which pieces are solved protein recipes versus brand-new repeating territories.'
                  : depthLens === 'mechanism'
                  ? 'Every ideogram highlights the centromere constriction (p-arm vs. q-arm), acrocentric rDNA short arms (13, 14, 15, 21, 22), and the 4-tier epistemic composition across coding CDS, Zoonomia constraint, repeats, and uncharacterized T2T satellites.'
                  : 'Coordinates & lengths follow T2T-CHM13v2.0 (Nurk et al., Science 2022, PMID:35357919) and HG002 T2T-Y (Rhie et al., Nature 2023, PMID:37612507), summing to 3,117,275,501 bp across 22 autosomes + X + Y.'}
              </p>
            </div>
            <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              {isNewcomer ? 'Total length: 3.12 billion letters' : `Total 24-chr length: ${(TOTAL_T2T_WITH_Y_BP / 1e9).toFixed(3)} Gb`}
            </span>
          </div>

          <div className="karyotype-layout">
            <div className="karyotype-grid" role="group" aria-label="24 Human Chromosomes">
              {CHROMOSOMES_T2T.map((chr) => {
                const heightPx = Math.max(24, Math.round((chr.lengthBp / 248387328) * 76));
                const pHeight = Math.max(6, Math.round(heightPx * chr.pArmRatio));
                const qHeight = Math.max(12, heightPx - pHeight - 3);
                const unknownShare = chr.tiers.unknown;
                return (
                  <button
                    key={chr.id}
                    id={`chr-tile-${chr.id}`}
                    type="button"
                    className={`chr-tile ${selectedChrId === chr.id ? 'is-active' : ''}`}
                    onClick={() => setSelectedChrId(chr.id)}
                  >
                    <svg width="26" height={heightPx + 8} viewBox={`0 0 26 ${heightPx + 8}`} aria-hidden="true">
                      {/* p-arm */}
                      <rect
                        x="6"
                        y="2"
                        width="14"
                        height={pHeight}
                        rx="6"
                        fill={chr.isAcrocentric ? '#F26444' : '#2DD4BF'}
                        opacity={chr.isAcrocentric ? '0.86' : '0.82'}
                      />
                      {/* Centromere constriction */}
                      <rect x="9" y={pHeight + 2} width="8" height="3" rx="1.5" fill="#9FB5C4" />
                      {/* q-arm */}
                      <rect
                        x="6"
                        y={pHeight + 5}
                        width="14"
                        height={qHeight}
                        rx="6"
                        fill={unknownShare > 25 ? '#F26444' : '#38BDF8'}
                        opacity="0.78"
                      />
                    </svg>
                    <span className="chr-label">Chr {chr.id}</span>
                    <span className="chr-mb">
                      {isNewcomer
                        ? `${Math.round(chr.lengthBp / 1e6)}M letters`
                        : `${(chr.lengthBp / 1e6).toFixed(1)} Mb`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Chromosome Deep Card */}
            <aside className="recessed-well" aria-live="polite">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '1.15rem' }}>{selectedChr.name}</h3>
                {selectedChr.isAcrocentric && (
                  <TierBadge
                    tier="unknown"
                    depthLens={depthLens}
                    customLabel={isNewcomer ? 'Dense Repeating Top Arm' : 'Acrocentric T2T Arm'}
                  />
                )}
              </div>
              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', display: 'grid', gap: '4px', marginBottom: '12px' }}>
                <div>
                  {isNewcomer ? 'Total DNA letters:' : 'Length (T2T):'}{' '}
                  <strong>{selectedChr.lengthBp.toLocaleString()} {isNewcomer ? 'letters' : 'bp'}</strong>
                </div>
                <div>Protein-coding genes: <strong>{selectedChr.codingGenes.toLocaleString()}</strong></div>
                <div>
                  {isNewcomer ? 'Newly unlocked in 2022–23:' : 'New DNA closed in T2T (2022–23):'}{' '}
                  <strong>
                    {isNewcomer
                      ? `+${selectedChr.t2tNewMb} million letters`
                      : `+${selectedChr.t2tNewMb} Mb`}
                  </strong>
                </div>
              </div>

              <div className="proportion-bar" style={{ height: '22px', marginBottom: '8px' }}>
                <div className="proportion-seg proportion-seg--verified" style={{ width: `${selectedChr.tiers.verified}%` }}>
                  {selectedChr.tiers.verified >= 5 ? `${selectedChr.tiers.verified}%` : ''}
                </div>
                <div className="proportion-seg proportion-seg--correlated" style={{ width: `${selectedChr.tiers.correlated}%` }}>
                  {selectedChr.tiers.correlated}%
                </div>
                <div className="proportion-seg proportion-seg--debated" style={{ width: `${selectedChr.tiers.debated}%` }}>
                  {selectedChr.tiers.debated}%
                </div>
                <div className="proportion-seg proportion-seg--unknown" style={{ width: `${selectedChr.tiers.unknown}%` }}>
                  {selectedChr.tiers.unknown}%
                </div>
              </div>

              <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
                {isNewcomer
                  ? `Proven ${selectedChr.tiers.verified}% · Linked ${selectedChr.tiers.correlated}% · Debated ${selectedChr.tiers.debated}% · Mystery ${selectedChr.tiers.unknown}%`
                  : `Verified ${selectedChr.tiers.verified}% · Correlated ${selectedChr.tiers.correlated}% · Debated ${selectedChr.tiers.debated}% · Unknown ${selectedChr.tiers.unknown}%`}
              </div>

              <div style={{ marginBottom: '12px' }}>
                <div className="editorial-kicker">
                  {isNewcomer ? 'Famous Genes & Mystery Zones' : 'Landmark Proven & Open Features'}
                </div>
                <ul className="fact-list">
                  {(isNewcomer && selectedChr.newcomerHighlights
                    ? selectedChr.newcomerHighlights
                    : selectedChr.highlights
                  ).map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="editorial-kicker">
                  {isNewcomer
                    ? `What We Still Don’t Know About Chr ${selectedChr.id}`
                    : `Why Part of Chr ${selectedChr.id} Remains Uncharted`}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {isNewcomer && selectedChr.newcomerMysteryNote
                    ? selectedChr.newcomerMysteryNote
                    : selectedChr.mysteryNote}
                </p>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* SCALE 3: 3D CHROMATIN LOOP & EPIGENETICS */}
      {activeScale === 'chromatin' && (
        <div className="sheet-panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginBottom: '16px' }}>
            <div>
              <h3>
                {isNewcomer
                  ? '3D DNA Loops: How Distant Switches Touch Genes Across 1,000,000 Letters'
                  : '3D Chromatin Loops: How Distant DNA Switches Touch Genes Across 1,000,000 Base Pairs'}
              </h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: '4px', maxWidth: '72ch' }}>
                {depthLens === 'intuition'
                  ? 'DNA inside a cell nucleus is not a stiff ruler—it folds like shoelaces held together by molecular rings (cohesin) and wall stops (CTCF). Toggle the switches on the right to see how a distant limb switch talks to the SHH gene.'
                  : depthLens === 'mechanism'
                  ? 'Cohesin extrudes chromatin loops until arrested at convergent CTCF insulator motifs, creating a Topologically Associating Domain (TAD) that aligns the H3K27ac-marked ZRS enhancer (~1 Mb away inside LMBR1 intron 5) with the SHH promoter.'
                  : 'Modeled on the human Chr 7 SHH–ZRS TAD (Lettice et al., PMID:12837695; Williamson et al., Nat Genet 2016): deleting CTCF anchors or inverting TAD boundaries causes severe limb/developmental mis-regulation even with an intact SHH protein.'}
              </p>
            </div>
            <TierBadge
              tier="verified"
              depthLens={depthLens}
              customLabel={isNewcomer ? 'Proven 3D Folding' : 'Verified 3D Mechanism'}
            />
          </div>

          <div className="loop-grid">
            <div className="recessed-well">
              <svg viewBox="0 0 640 275" className="locus-track-svg" role="img" aria-label="Interactive 3D Chromatin Loop diagram">
                <rect x="0" y="0" width="640" height="275" rx="8" fill="#081118" />
                {/* Linear DNA vs 3D looped curve */}
                {loopCtcfIntact ? (
                  <>
                    {/* Cohesin ring */}
                    <ellipse cx="320" cy="186" rx="44" ry="20" fill="none" stroke="#38BDF8" strokeWidth="5" strokeDasharray="6 4" />
                    <text x="320" y="220" textAnchor="middle" fontSize="11" fill="#38BDF8" fontFamily="JetBrains Mono">
                      {isNewcomer ? '3D DNA Loop Ring + Anchor Stops' : 'Cohesin Ring + Convergent CTCF Anchors'}
                    </text>
                    {/* Loop path bringing Enhancer near Promoter */}
                    <path
                      d="M 60 190 L 285 190 C 235 65, 405 65, 355 190 L 580 190"
                      fill="none"
                      stroke="#688294"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    {/* Enhancer sitting near top-left contact */}
                    <circle
                      cx="296"
                      cy="112"
                      r="18"
                      fill={loopEnhancerH3K27ac ? '#2DD4BF' : '#F59E0B'}
                    />
                    <text x="296" y="116" textAnchor="middle" fontSize="10" fill="#061017" fontWeight="700" fontFamily="JetBrains Mono">
                      ZRS
                    </text>
                    {/* Promoter right next to it */}
                    <rect
                      x="332"
                      y="98"
                      width="48"
                      height="28"
                      rx="6"
                      fill={loopPromoterMethylated ? '#F26444' : '#1A3142'}
                    />
                    <text x="356" y="116" textAnchor="middle" fontSize="10" fill="#F0F7FA" fontWeight="700" fontFamily="JetBrains Mono">
                      SHH
                    </text>
                    {/* Active RNA Pol II bridge */}
                    {loopEnhancerH3K27ac && !loopPromoterMethylated && (
                      <line x1="314" y1="112" x2="332" y2="112" stroke="#2DD4BF" strokeWidth="4" />
                    )}
                    <text x="320" y="54" textAnchor="middle" fontSize="12" fill="#F0F7FA" fontFamily="Plus Jakarta Sans" fontWeight="600">
                      {isNewcomer
                        ? '850,000 spacer letters tucked harmlessly in a loop overhead'
                        : '850 kb intervening DNA looped harmlessly overhead'}
                    </text>
                  </>
                ) : (
                  <>
                    {/* Broken TAD: flat unlooped line */}
                    <line x1="50" y1="150" x2="590" y2="150" stroke="#F26444" strokeWidth="5" strokeDasharray="8 6" />
                    <circle cx="150" cy="150" r="18" fill={loopEnhancerH3K27ac ? '#2DD4BF' : '#F59E0B'} />
                    <text x="150" y="154" textAnchor="middle" fontSize="10" fill="#061017" fontWeight="700" fontFamily="JetBrains Mono">
                      ZRS
                    </text>
                    <rect x="440" y="136" width="60" height="28" rx="6" fill={loopPromoterMethylated ? '#F26444' : '#1A3142'} />
                    <text x="470" y="154" textAnchor="middle" fontSize="10" fill="#F0F7FA" fontWeight="700" fontFamily="JetBrains Mono">
                      SHH
                    </text>
                    <text x="320" y="96" textAnchor="middle" fontSize="13" fill="#F26444" fontFamily="Plus Jakarta Sans" fontWeight="600">
                      {isNewcomer
                        ? '1,000,000 letters apart — Dimmer switch cannot physically reach SHH!'
                        : '1,000,000 bp separation — Enhancer cannot physically reach SHH!'}
                    </text>
                  </>
                )}

                {/* Output Status Footer inside SVG */}
                <text x="24" y="252" fontSize="12" fill="#F0F7FA" fontFamily="JetBrains Mono" fontWeight="600">
                  {isNewcomer ? `Gene Copying: ${loopOutputPct}% — ${loopVerdict}` : `Transcription Output: ${loopOutputPct}% — ${loopVerdict}`}
                </text>
              </svg>
            </div>

            <div className="toggle-list">
              <div className="toggle-row">
                <div>
                  <strong>{isNewcomer ? 'Distant Limb Dimmer Switch (ZRS)' : 'ZRS Enhancer H3K27ac Mark'}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {isNewcomer
                      ? 'Turns on the limb switch 1 million letters away so helper proteins can dock.'
                      : 'Opens chromatin at the 1 Mb distant enhancer so limb transcription factors can dock.'}
                  </div>
                </div>
                <button
                  id="atlas-toggle-enhancer"
                  type="button"
                  className={`toggle-switch-btn ${loopEnhancerH3K27ac ? 'is-on' : ''}`}
                  onClick={() => setLoopEnhancerH3K27ac((v) => !v)}
                >
                  {loopEnhancerH3K27ac ? 'ACTIVE' : 'OFF'}
                </button>
              </div>

              <div className="toggle-row">
                <div>
                  <strong>{isNewcomer ? '3D DNA Folding Loop Anchor' : 'CTCF / Cohesin Loop Anchor'}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {isNewcomer
                      ? 'Holds the 3D DNA loop together so the distant ZRS switch touches the SHH gene.'
                      : 'Anchors the 3D TAD loop bringing ZRS directly against the SHH promoter.'}
                  </div>
                </div>
                <button
                  id="atlas-toggle-ctcf"
                  type="button"
                  className={`toggle-switch-btn ${loopCtcfIntact ? 'is-on' : 'is-warn'}`}
                  onClick={() => setLoopCtcfIntact((v) => !v)}
                >
                  {loopCtcfIntact ? 'INTACT' : 'BROKEN'}
                </button>
              </div>

              <div className="toggle-row">
                <div>
                  <strong>{isNewcomer ? 'SHH Chemical "Off" Padlock' : 'SHH Promoter CpG Methylation'}</strong>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {isNewcomer
                      ? 'Snaps chemical padlocks directly onto the gene starter switch, locking it off.'
                      : 'Adds methyl chemical locks directly onto promoter CpG islands, silencing transcription.'}
                  </div>
                </div>
                <button
                  id="atlas-toggle-methylation"
                  type="button"
                  className={`toggle-switch-btn ${loopPromoterMethylated ? 'is-warn' : ''}`}
                  onClick={() => setLoopPromoterMethylated((v) => !v)}
                >
                  {loopPromoterMethylated ? 'LOCKED' : 'CLEAR'}
                </button>
              </div>

              <div className="recessed-well">
                <div className="editorial-kicker">
                  {isNewcomer ? 'Gene Copying Activity Meter' : 'Relative Transcription Meter'}
                </div>
                <div className="meter-bar-wrap" style={{ marginBottom: '6px' }}>
                  <div className="meter-bar-fill" style={{ width: `${loopOutputPct}%` }} />
                </div>
                <span className="mono" style={{ fontSize: '0.82rem' }}>
                  {loopOutputPct}% {isNewcomer ? 'SHH gene output' : 'SHH mRNA synthesis'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCALE 4: REAL HUMAN LOCI EXPLORER */}
      {activeScale === 'locus' && (
        <div className="sheet-panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
            <div>
              <h3>
                {isNewcomer
                  ? 'Real Human Genes: Proven Facts vs. Mysteries'
                  : 'Curated Real Human Loci Across All 4 Epistemic Tiers'}
              </h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                {isNewcomer
                  ? 'Filter by what science knows, click any piece on the gene map, or test edits in the 3D Lab.'
                  : 'Filter by epistemic status, click any region along the genomic track, or launch live clinical inspection.'}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {['all', 'verified', 'correlated', 'debated', 'unknown'].map((t) => (
                <button
                  key={t}
                  id={`atlas-tier-filter-${t}`}
                  type="button"
                  className={`pill-filter ${tierFilter === t ? 'is-active' : ''}`}
                  onClick={() => setTierFilter(t)}
                >
                  {t === 'all'
                    ? 'All Stories (7)'
                    : isNewcomer
                    ? t === 'verified'
                      ? 'Proven'
                      : t === 'correlated'
                      ? 'Linked Only'
                      : t === 'debated'
                      ? 'Debated'
                      : 'Mystery'
                    : EPISTEMIC_TIERS[t].shortName}
                </button>
              ))}
            </div>
          </div>

          <div className="loci-tabs" role="tablist" aria-label="Curated Human Genomic Loci">
            {filteredLoci.map((locus) => (
              <button
                key={locus.id}
                id={`locus-tab-${locus.id}`}
                type="button"
                role="tab"
                aria-selected={selectedLocus.id === locus.id}
                className={`pill-filter ${selectedLocus.id === locus.id ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedLocusId(locus.id);
                  setSelectedFeatureId(null);
                }}
              >
                {locus.symbol}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <h4 style={{ fontSize: '1.15rem', fontWeight: 600 }}>{selectedLocus.name}</h4>
                <TierBadge tier={selectedLocus.tier} depthLens={depthLens} />
              </div>
              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                {selectedLocus.coords} · {selectedLocus.category}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                id="atlas-locus-to-sandbox"
                type="button"
                className="btn-secondary"
                onClick={() => onOpenSandbox(selectedLocus.sandboxTemplateId)}
              >
                {isNewcomer ? 'Test in 3D Lab →' : 'Experiment in Sandbox →'}
              </button>
              <button
                id="atlas-locus-to-inspector"
                type="button"
                className="btn-primary"
                onClick={() =>
                  onOpenInspector({
                    mode: selectedLocus.inspectorMode,
                    query: selectedLocus.inspectorQuery,
                  })
                }
              >
                {isNewcomer ? 'Open in Gene Search →' : 'Inspect Live Clinical Data →'}
              </button>
            </div>
          </div>

          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem', marginBottom: '16px' }}>
            {selectedLocus.summary[depthLens]}
          </p>

          {/* Genomic Track SVG */}
          <div className="recessed-well">
            <div className="editorial-kicker">
              {isNewcomer ? 'Interactive Gene Map (Click Any Piece)' : 'Interactive Genomic Architecture Track (Click Any Feature)'}
            </div>
            <svg viewBox="0 0 800 118" className="locus-track-svg" role="img" aria-label={`Genomic track for ${selectedLocus.symbol}`}>
              <line x1="16" y1="54" x2="784" y2="54" stroke="#688294" strokeWidth="2.5" />
              {selectedLocus.tracks.map((feat) => {
                const px = 16 + (feat.x / 100) * 768;
                const pw = Math.max(24, (feat.w / 100) * 768);
                const isSelected = selectedFeature.id === feat.id;
                const fill = EPISTEMIC_TIERS[feat.tier].color;
                const y = feat.kind === 'intron' || feat.kind === 'repeat' ? 43 : 33;
                const h = feat.kind === 'intron' || feat.kind === 'repeat' ? 22 : 42;
                return (
                  <g
                    key={feat.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedFeatureId(feat.id)}
                  >
                    <rect
                      x={px}
                      y={y}
                      width={pw}
                      height={h}
                      rx="5"
                      fill={fill}
                      opacity={isSelected ? '1' : '0.82'}
                      stroke={isSelected ? '#F0F7FA' : 'none'}
                      strokeWidth={isSelected ? '2.5' : '0'}
                    />
                    <text
                      x={px + pw / 2}
                      y="96"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono"
                      fill="#F0F7FA"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {feat.label.length > 26 ? `${feat.label.slice(0, 24)}…` : feat.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="locus-feature-detail">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <strong>{selectedFeature.label}</strong>
                <TierBadge tier={selectedFeature.tier} depthLens={depthLens} />
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {isNewcomer && selectedFeature.newcomerDetail
                  ? selectedFeature.newcomerDetail
                  : selectedFeature.detail}
              </p>
            </div>
          </div>

          <div className="myth-grid">
            <div className="myth-box">
              <div className="editorial-kicker">Popular Myth</div>
              <p className="quote-serif">“{selectedLocus.mythReality.myth}”</p>
            </div>
            <div className="reality-box">
              <div className="editorial-kicker">Verified Reality</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {isNewcomer && selectedLocus.mythReality.newcomerReality
                  ? selectedLocus.mythReality.newcomerReality
                  : selectedLocus.mythReality.reality}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SCALE 5: 0.34 nm ANTIPARALLEL DOUBLE HELIX & CODE */}
      {activeScale === 'helix' && (
        <div className="sheet-panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', marginBottom: '14px' }}>
            <div>
              <h3>
                {isNewcomer
                  ? 'Twin DNA Strands & How Letters Read Into Protein Beads'
                  : '0.34 nm Antiparallel Double Helix & Where Sequence Rules Stop'}
              </h3>
              <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: '4px', maxWidth: '72ch' }}>
                {depthLens === 'intuition'
                  ? 'Two complementary strands run in opposite chemical directions. A always pairs with T (2 tiny magnetic bonds) and C always pairs with G (3 bonds). Click any rung below to trace how 3-letter words build amino acids—and where certainty ends.'
                  : depthLens === 'mechanism'
                  ? 'Antiparallel deoxyribose-phosphate backbones align Watson-Crick base pairs every 0.34 nm (~10.5 bp/turn). RNA Pol II copies the sense coding code into mRNA (T→U), and ribosomes translate triplets via the universal 64-codon table.'
                  : 'X-ray diffraction (Franklin/Gosling & Watson/Crick 1953) + Nirenberg/Khorana codon deciphering (1961–66) yield 100% deterministic DNA→Amino-Acid translation, whereas predicting 3D protein folding and cellular fitness remains probabilistic (AlphaFold3 / MAVE assays).'}
              </p>
            </div>
            <TierBadge
              tier="verified"
              depthLens={depthLens}
              customLabel={isNewcomer ? 'Code Proven · 3D Shape Complex' : 'Code Verified · Folding Context Complex'}
            />
          </div>

          <div className="helix-track" role="group" aria-label="Interactive HBB Double Helix Nucleotides">
            {HELIX_SNIPPET.split('').map((base, idx) => {
              const comp = complementBase(base);
              const isCodonStart = idx % 3 === 0;
              return (
                <button
                  key={idx}
                  id={`helix-base-${idx}`}
                  type="button"
                  className={`helix-pair-col ${selectedHelixIndex === idx ? 'is-active' : ''}`}
                  style={isCodonStart && idx > 0 ? { marginLeft: '6px' } : undefined}
                  onClick={() => setSelectedHelixIndex(idx)}
                >
                  <span className="seq-pos-num">{idx + 1}</span>
                  <span className={`base-chip base-chip--${base}`}>{base}</span>
                  <span className="hbond-line">{base === 'A' || base === 'T' ? '‖' : '|||'}</span>
                  <span className={`base-chip base-chip--${comp}`}>{comp}</span>
                </button>
              );
            })}
          </div>

          <div className="epistemic-split-cols" style={{ marginTop: '16px' }}>
            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer ? 'Proven Here (Step-by-Step Chemistry)' : 'Tier 1 · Mechanistically Verified Here'}
              </div>
              <p style={{ fontSize: '0.9rem', marginBottom: '8px' }}>
                {isNewcomer ? (
                  <>
                    Letter <strong>#{selectedHelixIndex + 1}</strong>: Top strand{' '}
                    <strong className="mono">{activeBase}</strong> pairs with bottom strand{' '}
                    <strong className="mono">{activeComp}</strong> via{' '}
                    <strong>{activeHbonds} tiny chemical bonds</strong>.
                  </>
                ) : (
                  <>
                    Position <strong>#{selectedHelixIndex + 1}</strong>: Coding strand{' '}
                    <strong className="mono">5′-{activeBase}-3′</strong> pairs with template{' '}
                    <strong className="mono">3′-{activeComp}-5′</strong> via{' '}
                    <strong>{activeHbonds} hydrogen bonds</strong>.
                  </>
                )}
              </p>
              {activeCodon && (
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {isNewcomer ? (
                    <>
                      Part of 3-letter word #{activeCodon.codonIndex}:{' '}
                      <strong className="mono">{activeCodon.codon}</strong> → builds{' '}
                      <strong>
                        {activeCodon.name} ({activeCodon.aa3})
                      </strong>{' '}
                      [{activeCodon.bioClass} building block].
                    </>
                  ) : (
                    <>
                      Belongs to Codon #{activeCodon.codonIndex}:{' '}
                      <strong className="mono">{activeCodon.codon}</strong> →{' '}
                      <strong>
                        {activeCodon.name} ({activeCodon.aa3})
                      </strong>{' '}
                      [{activeCodon.bioClass} side chain].
                    </>
                  )}
                </p>
              )}
            </div>

            <div className="recessed-well">
              <div className="editorial-kicker">
                {isNewcomer ? 'What Letters Alone Cannot Tell Us' : 'Tier 4 · Where Simple Code Prediction Stops'}
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {isNewcomer
                  ? 'Reading DNA letters gives us the exact ingredient list — yet it cannot by itself reveal whether a brain cell leaves this gene unlocked, how cells trim the message, or whether a random swap affects health without real patient data.'
                  : 'Reading DNA letters deterministically gives the amino acid sequence—but it cannot by itself reveal whether this locus is epigenetically locked in a brain cell, how alternative splicing edits the message, or whether a random missense change alters disease risk without clinical evidence.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Global Myth vs Reality Field Guide Strip */}
      <div className="myth-section">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <div>
            <h3>Popular Myths vs. Verified Genomic Reality</h3>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              {mythIdx + 1} / {MYTH_VS_REALITY.length}
            </span>
            <button
              id="myth-nav-prev"
              type="button"
              className="btn-secondary"
              onClick={() => setMythIdx((i) => (i - 1 + MYTH_VS_REALITY.length) % MYTH_VS_REALITY.length)}
            >
              ← Previous
            </button>
            <button
              id="myth-nav-next"
              type="button"
              className="btn-secondary"
              onClick={() => setMythIdx((i) => (i + 1) % MYTH_VS_REALITY.length)}
            >
              Next Myth →
            </button>
          </div>
        </div>

        <div className="myth-grid">
          <div className="myth-box">
            <div className="editorial-kicker">Common Misconception</div>
            <p className="quote-serif">{activeMyth.myth}</p>
          </div>
          <div className="reality-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="editorial-kicker" style={{ marginBottom: 0 }}>What Science Knows Today</span>
              <TierBadge tier={activeMyth.tier} depthLens={depthLens} />
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>{activeMyth.reality}</p>
            <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: '8px' }}>
              Source: {activeMyth.citation}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
