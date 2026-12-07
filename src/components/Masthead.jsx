import { DEPTH_LENSES } from '../data/epistemicTiers.js';

const PILLARS = [
  { id: 'story', index: '01', label: 'Interactive 3D Story' },
  { id: 'sandbox', index: '02', label: '3D Mutation Lab' },
  { id: 'atlas', index: '03', label: 'Full Genome Atlas' },
  { id: 'inspector', index: '04', label: 'Live Gene & Variant Inspector' },
];

export default function Masthead({ activeTab, onChangeTab, depthLens, onChangeDepthLens }) {
  const currentLens = DEPTH_LENSES.find((l) => l.id === depthLens) || DEPTH_LENSES[0];

  return (
    <header className="masthead">
      <div className="masthead-inner">
        <div className="masthead-top">
          <div className="brand-block">
            <span className="brand-kicker">ExploreDna · Epistemic Field Guide to Human Genomics</span>
            <h1 className="brand-title">Human DNA: The Verified Map &amp; The Uncharted Frontier</h1>
            <p className="brand-subtitle">
              Separating everything causally verified in modern biology from statistical correlations, active debates, and the sequenced unknown.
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
          <span className="lens-active-summary">
            Active lens: <strong>{currentLens.label}</strong> — {currentLens.description}
          </span>
        </nav>
      </div>
    </header>
  );
}
