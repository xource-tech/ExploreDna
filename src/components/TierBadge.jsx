import { EPISTEMIC_TIERS } from '../data/epistemicTiers.js';

export default function TierBadge({ tier, customLabel }) {
  const info = EPISTEMIC_TIERS[tier] || EPISTEMIC_TIERS.unknown;
  return (
    <span className={`tier-badge tier-badge--${info.id}`} title={info.tagline}>
      <span className={`tier-swatch tier-swatch--${info.id}`} aria-hidden="true" />
      <span>{customLabel || `Tier ${info.tierNumber} · ${info.name}`}</span>
    </span>
  );
}
