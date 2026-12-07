import { useState } from 'react';
import Masthead from './components/Masthead.jsx';
import EpistemicOverviewRibbon from './components/EpistemicOverviewRibbon.jsx';
import StoryJourneyView from './components/StoryJourneyView.jsx';
import AtlasView from './components/AtlasView.jsx';
import SandboxView from './components/SandboxView.jsx';
import InspectorView from './components/InspectorView.jsx';

export default function App() {
  const [activeTab, setActiveTab] = useState('story');
  const [depthLens, setDepthLens] = useState('intuition');

  // Deep-linking context across the 4 pillars
  const [atlasLink, setAtlasLink] = useState({ locusId: null, key: 0 });
  const [sandboxLink, setSandboxLink] = useState({ templateId: null, customSeq: null, key: 0 });
  const [inspectorLink, setInspectorLink] = useState({ request: null, key: 0 });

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

  const showOverviewRibbon = activeTab === 'atlas' || activeTab === 'inspector';

  return (
    <div className="app-shell">
      <Masthead
        activeTab={activeTab}
        onChangeTab={handleSelectTab}
        depthLens={depthLens}
        onChangeDepthLens={setDepthLens}
      />

      {showOverviewRibbon && (
        <EpistemicOverviewRibbon
          depthLens={depthLens}
          onNavigateExample={handleNavigateExample}
        />
      )}

      <main className="workspace-main">
        <div className="container">
          {activeTab === 'story' && (
            <StoryJourneyView
              depthLens={depthLens}
              onNavigateTab={handleSelectTab}
              onOpenInspectorPreset={(mode, query) =>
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
