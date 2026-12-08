import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { EXPEDITION_NODES, EXPEDITION_ORDER } from '../src/data/expeditionNodes.js';
import { ILLUSTRATION_DATA_URLS } from '../src/data/illustrationDataUrls.js';

const PUBLIC_DIR = path.resolve('public');

test('expeditionNodes defines 6 interconnected exploration nodes with valid WebP+PNG illustrations, hotspots, steps, and portals', () => {
  assert.equal(EXPEDITION_ORDER.length, 6);
  for (const id of EXPEDITION_ORDER) {
    const node = EXPEDITION_NODES[id];
    assert.ok(node, `Missing node ${id}`);

    assert.ok(
      ILLUSTRATION_DATA_URLS[id]?.startsWith('data:image/webp;base64,'),
      `Inline WebP data URL missing for node ID ${id}`
    );

    // Verify parent link exists if non-null
    if (node.parentId) {
      assert.ok(EXPEDITION_NODES[node.parentId], `Invalid parentId ${node.parentId} on ${id}`);
    }

    // Verify primary WebP illustration and fallback PNG exist on disk and exceed 10 KB
    assert.ok(node.illustration.startsWith('/illustrations/') && node.illustration.endsWith('.webp'));
    const diskPath = path.join(PUBLIC_DIR, node.illustration.slice(1));
    assert.ok(fs.existsSync(diskPath), `WebP illustration missing on disk: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 10_000, `WebP illustration too small: ${diskPath}`);

    assert.ok(node.fallbackIllustration?.endsWith('.png'));
    const fallbackDiskPath = path.join(PUBLIC_DIR, node.fallbackIllustration.slice(1));
    assert.ok(fs.existsSync(fallbackDiskPath), `Fallback PNG missing on disk: ${fallbackDiskPath}`);

    // Verify 4 calibrated hotspots within [5, 95] percent bounds and comfortable zoom <= 1.35
    assert.equal(node.hotspots.length, 4, `${id} should have 4 hotspots`);
    for (const hs of node.hotspots) {
      assert.ok(hs.x >= 5 && hs.x <= 95, `${id} hotspot ${hs.id} x out of bounds: ${hs.x}`);
      assert.ok(hs.y >= 5 && hs.y <= 95, `${id} hotspot ${hs.id} y out of bounds: ${hs.y}`);
      assert.ok(hs.zoomScale <= 1.35, `${id} hotspot ${hs.id} zoomScale too tight: ${hs.zoomScale}`);
      assert.ok(hs.newcomerTitle, `${id} hotspot ${hs.id} missing newcomerTitle`);
      assert.ok(hs.detail.intuition && hs.detail.mechanism && hs.detail.evidence);
    }

    // Verify 4 visual steps with valid hotspot links and 3-lens copy
    const hsIds = new Set(node.hotspots.map((h) => h.id));
    assert.equal(node.steps.length, 4, `${id} should have 4 steps`);
    for (const st of node.steps) {
      assert.ok(hsIds.has(st.hotspotId), `${id} step ${st.stepNumber} invalid hotspotId ${st.hotspotId}`);
      assert.ok(st.diagramId);
      assert.ok(st.copy.intuition && st.copy.mechanism && st.copy.evidence);
    }

    // Verify branch portal targets resolve cleanly
    assert.ok(node.branches.length >= 1);
    for (const br of node.branches) {
      assert.ok(EXPEDITION_NODES[br.targetId], `${id} branch invalid target ${br.targetId}`);
    }
    for (const cp of node.canvasPortals) {
      assert.ok(EXPEDITION_NODES[cp.targetId], `${id} canvas portal invalid target ${cp.targetId}`);
    }
  }
});
