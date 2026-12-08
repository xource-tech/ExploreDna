import { useState } from 'react';
import {
  EPISTEMIC_TIERS,
  TIER_ORDER,
  GENOME_PROPORTION_MAP,
  CLINVAR_PROPORTION_MAP,
} from '../data/epistemicTiers.js';
import TierBadge from './TierBadge.jsx';

const NEWCOMER_SHORT = {
  verified: '1. Proven',
  correlated: '2. Linked Only',
  debated: '3. Debated',
  unknown: '4. Mystery',
};

export default function EpistemicOverviewRibbon({ depthLens, onNavigateExample }) {
  const [selectedMapId, setSelectedMapId] = useState('genome-bp');
  const [selectedTier, setSelectedTier] = useState('unknown');
  const isNewcomer = depthLens === 'intuition';

  const activeMap = selectedMapId === 'clinvar-variants' ? CLINVAR_PROPORTION_MAP : GENOME_PROPORTION_MAP;
  const activeSegment =
    activeMap.segments.find((s) => s.tier === selectedTier) ||
    activeMap.segments[activeMap.segments.length - 1];
  const tierMeta = EPISTEMIC_TIERS[activeSegment.tier];

  function handleSelect(mapId, tier) {
    setSelectedMapId(mapId);
    setSelectedTier(tier);
  }

  return (
    <section className="epistemic-ribbon" aria-label="4-Tier Epistemic Knowledge Map">
      <div className="container">
        <div className="ribbon-header">
          <div>
            <h2 className="ribbon-heading">
              {isNewcomer
                ? 'Big Picture: How Much DNA Science Has Solved vs. Not Solved Yet'
                : 'How Much of Human DNA Is Actually Verified vs. Unknown Today?'}
            </h2>
          </div>
          <div className="tier-legend-strip" role="group" aria-label="4-Tier Epistemic Legend">
            {TIER_ORDER.map((tierId) => {
              const t = EPISTEMIC_TIERS[tierId];
              return (
                <button
                  key={t.id}
                  id={`legend-tier-${t.id}`}
                  type="button"
                  className={`legend-chip ${selectedTier === t.id ? 'is-selected' : ''}`}
                  onClick={() => handleSelect('genome-bp', t.id)}
                >
                  <span className={`tier-swatch tier-swatch--${t.id}`} aria-hidden="true" />
                  <span>
                    {isNewcomer ? NEWCOMER_SHORT[t.id] : `Tier ${t.tierNumber}: ${t.shortName}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="proportion-maps-grid">
          {/* Map 1: Whole Human Genome Base Pairs */}
          <div className="proportion-card">
            <div>
              <div className="proportion-title">
                {isNewcomer ? 'Your Entire 3-Billion-Letter DNA Book' : GENOME_PROPORTION_MAP.title}
              </div>
              <div className="proportion-sub">
                {isNewcomer
                  ? 'Most DNA does not build proteins directly — lots of it is still being decoded.'
                  : GENOME_PROPORTION_MAP.subtitle}
              </div>
            </div>
            <div className="proportion-bar" role="group" aria-label="Genome base pair epistemic proportions">
              {GENOME_PROPORTION_MAP.segments.map((seg) => (
                <button
                  key={seg.tier}
                  id={`map-genome-seg-${seg.tier}`}
                  type="button"
                  className={`proportion-seg proportion-seg--${seg.tier} ${
                    selectedMapId === 'genome-bp' && selectedTier === seg.tier ? 'is-selected' : ''
                  }`}
                  style={{ width: `${seg.percent}%`, minWidth: '42px', fontSize: '0.7rem' }}
                  onClick={() => handleSelect('genome-bp', seg.tier)}
                  title={`${EPISTEMIC_TIERS[seg.tier].name}: ${seg.percent}% (${seg.approxMb})`}
                >
                  {seg.percent}%
                </button>
              ))}
            </div>
            <div className="proportion-labels-row">
              {GENOME_PROPORTION_MAP.segments.map((seg) => (
                <span key={seg.tier}>
                  <strong className="mono">{seg.percent}%</strong>{' '}
                  {isNewcomer ? NEWCOMER_SHORT[seg.tier] : EPISTEMIC_TIERS[seg.tier].shortName} ({seg.approxMb})
                </span>
              ))}
            </div>
          </div>

          {/* Map 2: Human Clinical Variants in ClinVar */}
          <div className="proportion-card">
            <div>
              <div className="proportion-title">
                {isNewcomer ? 'Tested Spelling Differences in Hospitals (ClinVar)' : CLINVAR_PROPORTION_MAP.title}
              </div>
              <div className="proportion-sub">
                {isNewcomer
                  ? 'Nearly half of single-letter changes found in patients are still medical mysteries.'
                  : CLINVAR_PROPORTION_MAP.subtitle}
              </div>
            </div>
            <div className="proportion-bar" role="group" aria-label="ClinVar clinical variant proportions">
              {CLINVAR_PROPORTION_MAP.segments.map((seg) => (
                <button
                  key={seg.tier}
                  id={`map-clinvar-seg-${seg.tier}`}
                  type="button"
                  className={`proportion-seg proportion-seg--${seg.tier} ${
                    selectedMapId === 'clinvar-variants' && selectedTier === seg.tier ? 'is-selected' : ''
                  }`}
                  style={{ width: `${seg.percent}%`, minWidth: '34px' }}
                  onClick={() => handleSelect('clinvar-variants', seg.tier)}
                  title={`${seg.title}`}
                >
                  {seg.percent}%
                </button>
              ))}
            </div>
            <div className="proportion-labels-row">
              {CLINVAR_PROPORTION_MAP.segments.map((seg) => (
                <span key={seg.tier}>
                  <strong className="mono">{seg.percent}%</strong> {seg.approxLabel}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Drill-Down Strip */}
        <div className="proportion-detail-drawer" role="region" aria-live="polite">
          <div className="drawer-copy">
            <div className="drawer-title-row">
              <TierBadge tier={tierMeta.id} depthLens={depthLens} />
              <strong>{activeSegment.title}</strong>
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              {activeSegment.copy[depthLens] || tierMeta.copy[depthLens]}
            </p>
            {activeSegment.breakdown && (
              <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{activeSegment.breakdown}</p>
            )}
          </div>
          {activeSegment.exampleAction && (
            <button
              id="overview-jump-example-btn"
              type="button"
              className="btn-secondary"
              onClick={() => onNavigateExample(activeSegment.exampleAction)}
            >
              {activeSegment.exampleAction.label} →
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
