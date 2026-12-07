import { DEPTH_LENSES } from '../data/epistemicTiers.js';

const PILLARS = [
  { id: 'story', index: '01', label: 'Visual Expedition' },
  { id: 'sandbox', index: '02', label: '3D Mutation Lab' },
  { id: 'atlas', index: '03', label: '24-Chr & Loci Atlas' },
  { id: 'inspector', index: '04', label: 'Live Genome Search' },
];

export default function Masthead({
  activeTab,
  onChangeTab,
  depthLens,
  onChangeDepthLens,
  exploredCount = 1,
}) {
  const currentLens = DEPTH_LENSES.find((l) => l.id === depthLens) || DEPTH_LENSES[0];

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <div className="masthead-top">
          <div className="brand-block">
            <span className="brand-kicker">ExploreDna · Interactive Genomic Expedition</span>
            <h1 className="brand-title">Human DNA: The Verified Map &amp; The Uncharted Frontier</h1>
            <p className="brand-subtitle">
              Zoom through living cells down to single nucleotides—combining illustrated molecular maps, interactive 3D models, and live genomic data.
            </p>
          </div>

          <div className="depth-lens-bar" role="group" aria-label="Explanation Depth Lens">
            <span className="depth-lens-caption">Depth Lens (Synced Across App)</span>
            <div className="segmented-control">
              {DEPTH_LENSES.map((lens) => (
                <button
                  key={lens.id}
                  id={`depth-lens-${lens.id}`}
                  type="button"
                  className={`segmented-btn ${depthLens === lens.id ? 'is-active' : ''}`}
                  onClick={() => onChangeDepthLens(lens.id)}
                  aria-pressed={depthLens === lens.id}
                >
                  {lens.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <nav className="masthead-nav-row" aria-label="Primary Workspace Navigation">
          <div className="pillar-tabs" role="tablist">
            {PILLARS.map((tab) => (
              <button
                key={tab.id}
                id={`nav-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`pillar-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => onChangeTab(tab.id)}
              >
                <span className="pillar-index">{tab.index}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <span className="explored-pill mono" title="Expedition worlds explored">
              {exploredCount} / 6 Worlds Explored
            </span>
            <span className="lens-active-summary">
              Lens: <strong>{currentLens.label}</strong>
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
