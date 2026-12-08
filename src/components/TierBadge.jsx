import { EPISTEMIC_TIERS } from '../data/epistemicTiers.js';

const NEWCOMER_LABELS = {
  verified: 'Proven How It Works',
  correlated: 'Linked in Studies (Steps Unclear)',
  debated: 'Scientists Still Debate This',
  unknown: 'Still a Mystery',
};

export default function TierBadge({ tier, depthLens = 'mechanism', customLabel }) {
  const info = EPISTEMIC_TIERS[tier] || EPISTEMIC_TIERS.unknown;
  const label =
    customLabel ||
    (depthLens === 'intuition'
      ? NEWCOMER_LABELS[info.id] || info.name
      : `Tier ${info.tierNumber} · ${info.name}`);

  return (
    <span className={`tier-badge tier-badge--${info.id}`} title={info.tagline}>
      <span className={`tier-swatch tier-swatch--${info.id}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
