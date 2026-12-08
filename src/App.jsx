import { useState } from 'react';
import { EXPEDITION_NODES } from './data/expeditionNodes.js';
import { ILLUSTRATION_DATA_URLS } from './data/illustrationDataUrls.js';
import Masthead from './components/Masthead.jsx';
import EpistemicOverviewRibbon from './components/EpistemicOverviewRibbon.jsx';
import ExpeditionView from './components/ExpeditionView.jsx';
import AtlasView from './components/AtlasView.jsx';
import SandboxView from './components/SandboxView.jsx';
import InspectorView from './components/InspectorView.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('story');
  const [depthLens, setDepthLens] = useState('intuition');

  // Shared Expedition state across all views
  const [expeditionNodeId, setExpeditionNodeId] = useState('cell-root');
  const [visitedNodeIds, setVisitedNodeIds] = useState(() => new Set(['cell-root']));

  // Deep-linking context across tools
  const [atlasLink, setAtlasLink] = useState({ locusId: null, key: 0 });
  const [sandboxLink, setSandboxLink] = useState({ templateId: null, customSeq: null, key: 0 });
  const [inspectorLink, setInspectorLink] = useState({ request: null, key: 0 });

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenSandboxFromAtlas(templateId) {
    setSandboxLink((prev) => ({ templateId: templateId || 'hbb', customSeq: null, key: prev.key + 1 }));
    setActiveTab('sandbox');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenInspectorFromAtlas({ mode, query }) {
    setInspectorLink((prev) => ({ request: { mode, query }, key: prev.key + 1 }));
    setActiveTab('inspector');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSendSequenceToSandbox(cleanSequence) {
    setSandboxLink((prev) => ({ templateId: null, customSeq: cleanSequence, key: prev.key + 1 }));
    setActiveTab('sandbox');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectTab(tabId) {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  return (
    <div className="app-shell">
      <Masthead
        activeTab={activeTab}
        onChangeTab={handleSelectTab}
        depthLens={depthLens}
        onChangeDepthLens={setDepthLens}
        exploredCount={visitedNodeIds.size}
      />

      {showOverviewRibbon && (
        <EpistemicOverviewRibbon
          depthLens={depthLens}
          onNavigateExample={handleNavigateExample}
        />
      )}

      <main className="workspace-main">
        <div className="container">
          {/* Cohesive Visual Context Banner connecting Labs & Inspector back to the active Expedition World */}
          {activeTab !== 'story' && (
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
                    From Your Expedition · {bannerScale}
                  </div>
                  <strong style={{ fontSize: '0.94rem' }}>{currentExpeditionNode.title}</strong>
                </div>
              </div>
              <button
                id="back-to-expedition-btn"
                type="button"
                className="btn-secondary"
                onClick={() => handleSelectTab('story')}
              >
                ← Back to Visual Expedition
              </button>
            </div>
          )}

          {activeTab === 'story' && (
            <ExpeditionView
              depthLens={depthLens}
              activeNodeId={expeditionNodeId}
              visitedNodeIds={visitedNodeIds}
              onSelectNode={handleSelectExpeditionNode}
              onLaunchTab={handleLaunchTabFromExpedition}
              onLaunchInspector={(mode, query) =>
                handleOpenInspectorFromAtlas({ mode, query })
              }
            />
          )}
          {activeTab === 'sandbox' && (
            <SandboxView
              key={sandboxLink.key}
              depthLens={depthLens}
              initialTemplateId={sandboxLink.templateId}
              customSequenceInput={sandboxLink.customSeq}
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
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            ExploreDna · Scientific Reference Baseline: T2T-CHM13v2.0 &amp; T2T-Y (2022–2023), GRCh38, ENCODE3, Zoonomia, Human Unknome, and live Ensembl/NCBI ClinVar APIs.
          </span>
          <span>
            Educational tool only — never treat computational predictions or Variants of Uncertain Significance (VUS) as medical diagnosis.
          </span>
        </div>
      </footer>
    </div>
  );
}
