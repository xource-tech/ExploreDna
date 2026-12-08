import { useEffect, useState } from 'react';
import { EXPEDITION_NODES } from './data/expeditionNodes.js';
import { DEPTH_LENSES } from './data/epistemicTiers.js';
import { ILLUSTRATION_DATA_URLS } from './data/illustrationDataUrls.js';
import EpistemicOverviewRibbon from './components/EpistemicOverviewRibbon.jsx';
import ExpeditionView from './components/ExpeditionView.jsx';
import AtlasView from './components/AtlasView.jsx';
import SandboxView from './components/SandboxView.jsx';
import InspectorView from './components/InspectorView.jsx';

const DOCK_TABS = [
  { id: 'story', label: 'Zoom Story' },
  { id: 'sandbox', label: '3D Lab' },
  { id: 'atlas', label: '24-Chr Atlas' },
  { id: 'inspector', label: 'Gene Search' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('story');
  const [depthLens, setDepthLens] = useState('intuition');
  const [xrayMode, setXrayMode] = useState(false);
  const [isCompactHud, setIsCompactHud] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 720 : false
  );

  // Shared Expedition state across all views
  const [expeditionNodeId, setExpeditionNodeId] = useState('cell-root');
  const [visitedNodeIds, setVisitedNodeIds] = useState(() => new Set(['cell-root']));
  const [scrollJumpRequest, setScrollJumpRequest] = useState({ nodeId: null, key: 0 });

  // Deep-linking context across tools
  const [atlasLink, setAtlasLink] = useState({ locusId: null, key: 0 });
  const [sandboxLink, setSandboxLink] = useState({ templateId: null, customSeq: null, key: 0 });
  const [inspectorLink, setInspectorLink] = useState({ request: null, key: 0 });

  useEffect(() => {
    function syncViewport() {
      const compact = window.innerWidth < 720;
      setIsCompactHud((prev) => (prev === compact ? prev : compact));
    }
    syncViewport();
    window.addEventListener('resize', syncViewport, { passive: true });
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  function handleSelectExpeditionNode(nodeId) {
    setExpeditionNodeId(nodeId);
    setVisitedNodeIds((prev) => {
      if (prev.has(nodeId)) return prev;
      const next = new Set(prev);
      next.add(nodeId);
      return next;
    });
  }

  function handleNavigateExample(action) {
    if (!action) return;
    if (action.targetTab === 'atlas') {
      setAtlasLink((prev) => ({ locusId: action.targetLocusId || 'hbb', key: prev.key + 1 }));
      setActiveTab('atlas');
    } else if (action.targetTab === 'inspector') {
      setInspectorLink((prev) => ({
        request: { mode: action.targetMode || 'variant', query: action.targetQuery || 'rs334' },
        key: prev.key + 1,
      }));
      setActiveTab('inspector');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleOpenSandboxFromAtlas(templateId) {
    setSandboxLink((prev) => ({ templateId: templateId || 'hbb', customSeq: null, key: prev.key + 1 }));
    setActiveTab('sandbox');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleOpenInspectorFromAtlas({ mode, query }) {
    setInspectorLink((prev) => ({ request: { mode, query }, key: prev.key + 1 }));
    setActiveTab('inspector');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleSendSequenceToSandbox(cleanSequence) {
    setSandboxLink((prev) => ({ templateId: null, customSeq: cleanSequence, key: prev.key + 1 }));
    setActiveTab('sandbox');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleSelectTab(tabId, jumpTargetId = null) {
    if (tabId === 'story') {
      setActiveTab('story');
      const target = jumpTargetId || expeditionNodeId;
      if (target && target !== 'cell-root') {
        setScrollJumpRequest((prev) => ({ nodeId: target, key: prev.key + 1 }));
      } else {
        setScrollJumpRequest((prev) => ({ nodeId: 'cell-root', key: prev.key + 1 }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function handleLaunchTabFromExpedition(tabId, templateId) {
    if (tabId === 'sandbox') {
      handleOpenSandboxFromAtlas(templateId || 'hbb');
    } else {
      handleSelectTab(tabId);
    }
  }

  const showOverviewRibbon = activeTab === 'atlas';
  const currentExpeditionNode = EXPEDITION_NODES[expeditionNodeId] || EXPEDITION_NODES['cell-root'];
  const bannerScale =
    depthLens === 'intuition' && currentExpeditionNode.newcomerScale
      ? currentExpeditionNode.newcomerScale
      : currentExpeditionNode.scaleBadge;

  const lensPillGroup = (
    <div className="hud-lens-pills" role="group" aria-label="Explanation Reading Level">
      {DEPTH_LENSES.map((lens) => (
        <button
          key={lens.id}
          id={`depth-lens-${lens.id}`}
          type="button"
          className={`hud-lens-btn ${depthLens === lens.id ? 'is-active' : ''}`}
          onClick={() => setDepthLens(lens.id)}
          aria-pressed={depthLens === lens.id}
          title={lens.label}
        >
          {lens.shortLabel}
        </button>
      ))}
    </div>
  );

  return (
    <div className="app-shell">
      <h1 className="sr-only">ExploreDna — Interactive Visual Guide to Human DNA</h1>

      {/* Whisper-Thin Floating Top HUD (Concept A) */}
      <header className="futuristic-hud-top">
        <div className="hud-top-left">
          <button
            id="brand-home-btn"
            type="button"
            className="hud-wordmark"
            onClick={() => handleSelectTab('story', 'cell-root')}
          >
            <span className="hud-wordmark-dot" aria-hidden="true" />
            <span>ExploreDna</span>
          </button>

          {!isCompactHud && lensPillGroup}
        </div>

        <button
          id="global-xray-pill"
          type="button"
          className={`hud-xray-pill ${xrayMode ? 'is-xray-on' : ''}`}
          onClick={() => setXrayMode((v) => !v)}
          aria-pressed={xrayMode}
          title="Toggle Epistemic X-Ray showing Proven Science (3.2%) vs Unknown Frontier (96.8%)"
        >
          <span className="hud-xray-orb" aria-hidden="true" />
          <span className="hud-xray-text">
            {xrayMode ? (
              <>
                <strong>X-Ray ON</strong> · Mystery 96.8%
              </>
            ) : (
              <>
                Known <strong>3.2%</strong> <span className="hud-xray-sep">|</span> Mystery{' '}
                <strong>96.8%</strong>
              </>
            )}
          </span>
        </button>
      </header>

      {/* Primary View */}
      {activeTab === 'story' ? (
        <main className="story-fullbleed-main">
          <ExpeditionView
            depthLens={depthLens}
            onChangeDepthLens={setDepthLens}
            showInlineLens={isCompactHud}
            activeNodeId={expeditionNodeId}
            visitedNodeIds={visitedNodeIds}
            xrayMode={xrayMode}
            onToggleXray={() => setXrayMode((v) => !v)}
            onSelectNode={handleSelectExpeditionNode}
            onLaunchTab={handleLaunchTabFromExpedition}
            onLaunchInspector={(mode, query) =>
              handleOpenInspectorFromAtlas({ mode, query })
            }
            scrollJumpRequest={scrollJumpRequest}
          />
        </main>
      ) : (
        <main className="workspace-main is-lab-drawer">
          {showOverviewRibbon && (
            <EpistemicOverviewRibbon
              depthLens={depthLens}
              onNavigateExample={handleNavigateExample}
            />
          )}

          <div className="container">
            <div className="expedition-context-banner">
              <div className="context-banner-left">
                <img
                  src={ILLUSTRATION_DATA_URLS[currentExpeditionNode.id] || currentExpeditionNode.illustration}
                  alt={currentExpeditionNode.title}
                  className="context-banner-thumb"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (!img.dataset.usedFallback && currentExpeditionNode.fallbackIllustration) {
                      img.dataset.usedFallback = '1';
                      img.src = currentExpeditionNode.fallbackIllustration;
                    }
                  }}
                />
                <div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                    From Your Zoom Story · {bannerScale}
                  </div>
                  <strong style={{ fontSize: '0.94rem' }}>{currentExpeditionNode.title}</strong>
                </div>
              </div>
              <div className="context-banner-actions">
                {isCompactHud && lensPillGroup}
                <button
                  id="back-to-expedition-btn"
                  type="button"
                  className="btn-secondary"
                  onClick={() => handleSelectTab('story')}
                >
                  ← Return to Full-Screen Zoom Story
                </button>
              </div>
            </div>

            {activeTab === 'sandbox' && (
              <SandboxView
                key={sandboxLink.key}
                depthLens={depthLens}
                initialTemplateId={sandboxLink.templateId}
                customSequenceInput={sandboxLink.customSeq}
                xrayMode={xrayMode}
                onToggleXray={() => setXrayMode((v) => !v)}
              />
            )}
            {activeTab === 'atlas' && (
              <AtlasView
                key={atlasLink.key}
                depthLens={depthLens}
                initialLocusId={atlasLink.locusId}
                onOpenSandbox={handleOpenSandboxFromAtlas}
                onOpenInspector={handleOpenInspectorFromAtlas}
              />
            )}
            {activeTab === 'inspector' && (
              <InspectorView
                key={inspectorLink.key}
                depthLens={depthLens}
                initialRequest={inspectorLink.request}
                onSendSequenceToSandbox={handleSendSequenceToSandbox}
              />
            )}
          </div>

          <footer className="site-footer">
            <div className="container footer-inner">
              <span>
                ExploreDna · Baseline: T2T-CHM13v2.0 &amp; T2T-Y, GRCh38, ENCODE3, Zoonomia, Human Unknome, and live Ensembl/ClinVar APIs.
              </span>
              <span>
                Educational tool only — never treat Variants of Uncertain Significance (VUS) as medical diagnosis.
              </span>
            </div>
          </footer>
        </main>
      )}

      {/* Compact Floating Bottom Lab Dock */}
      <nav className="floating-lab-dock" aria-label="Workspace Switcher">
        {DOCK_TABS.map((tab) => (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            type="button"
            className={`floating-dock-btn ${activeTab === tab.id ? 'is-active' : ''}`}
            onClick={() => handleSelectTab(tab.id)}
            aria-current={activeTab === tab.id ? 'page' : undefined}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
