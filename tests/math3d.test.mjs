import test from 'node:test';
import assert from 'node:assert/strict';

import { CHROMOSOMES_T2T } from '../src/data/chromosomesT2T.js';
import { CELL_IDENTITY_MATRIX } from '../src/data/curatedLoci.js';
import {
  createCamera,
  projectPoint3D,
  pickNearest3DTarget,
  generateHelix3DGeometry,
  generateNucleus3DGeometry,
  generateKaryotype3DGeometry,
  generateChromatinLoop3DGeometry,
  generateFrontierGlobe3DGeometry,
  generateFactory3DGeometry,
} from '../src/utils/math3d.js';

test('projectPoint3D projects origin cleanly to canvas center and shrinks distant points', () => {
  const cam = createCamera({ yaw: 0, pitch: 0, zoom: 1, fov: 500 });
  const center = projectPoint3D({ x: 0, y: 0, z: 0 }, cam, 800, 600);
  assert.equal(center.visible, true);
  assert.equal(center.x, 400);
  assert.equal(center.y, 300);
  assert.equal(center.scale, 1);

  const far = projectPoint3D({ x: 0, y: 0, z: 500 }, cam, 800, 600);
  assert.ok(far.scale < center.scale);
});

test('generateHelix3DGeometry builds antiparallel strands, H-bond dots, peptide chain, and clickable base targets', () => {
  const geom = generateHelix3DGeometry({
    sequence: 'ATGGTGCATCTG',
    rnaPeptide: [
      { codon: 'AUG', aa3: 'Met', aa1: 'M', name: 'Methionine', bioClass: 'nonpolar' },
      { codon: 'GUG', aa3: 'Val', aa1: 'V', name: 'Valine', bioClass: 'nonpolar' },
    ],
    mutatedIndices: [4],
    xrayMode: false,
    time: 0,
  });
  assert.ok(geom.lines.length > 20);
  assert.ok(geom.spheres.length > 20);
  const baseTargets = geom.targets.filter((t) => t.kind === 'base');
  assert.equal(baseTargets.length, 12);
  assert.equal(baseTargets[0].base, 'A');
  assert.equal(baseTargets[0].comp, 'T');
  assert.equal(baseTargets[0].hBonds, 2);
  assert.equal(baseTargets[2].hBonds, 3);
});

test('generateNucleus3DGeometry places open genes toward interior and exposes Unknome targets', () => {
  const geom = generateNucleus3DGeometry({
    cellType: 'photoreceptor',
    chromatinStates: CELL_IDENTITY_MATRIX.cells[0].chromatinStates,
    xrayMode: true,
    time: 0,
  });
  assert.ok(geom.targets.some((t) => t.symbol === 'RHO' && t.status === 'open'));
  assert.ok(geom.targets.some((t) => t.symbol === 'TMEM254' && t.tier === 'unknown'));
});

test('generateKaryotype3DGeometry renders all 24 T2T chromosomes in Biology and X-Ray modes', () => {
  const bio = generateKaryotype3DGeometry({
    chromosomes: CHROMOSOMES_T2T,
    selectedChrId: 'Y',
    xrayMode: false,
    time: 0,
  });
  const xray = generateKaryotype3DGeometry({
    chromosomes: CHROMOSOMES_T2T,
    selectedChrId: 'Y',
    xrayMode: true,
    time: 0,
  });
  assert.equal(bio.targets.length, 24);
  assert.equal(xray.targets.length, 24);
  assert.ok(xray.lines.length > bio.lines.length);
});

test('generateChromatinLoop3DGeometry brings enhancer and promoter closer when loopIntact is true', () => {
  const closed = generateChromatinLoop3DGeometry({ loopIntact: true, enhancerActive: true });
  const open = generateChromatinLoop3DGeometry({ loopIntact: false, enhancerActive: true });

  const cEnh = closed.targets.find((t) => t.kind === 'enhancer').pos;
  const cProm = closed.targets.find((t) => t.kind === 'promoter').pos;
  const oEnh = open.targets.find((t) => t.kind === 'enhancer').pos;
  const oProm = open.targets.find((t) => t.kind === 'promoter').pos;

  const closedDist = Math.hypot(cEnh.x - cProm.x, cEnh.y - cProm.y, cEnh.z - cProm.z);
  const openDist = Math.hypot(oEnh.x - oProm.x, oEnh.y - oProm.y, oEnh.z - oProm.z);
  assert.ok(closedDist < 70);
  assert.ok(openDist > 150);
  assert.ok(closed.targets.some((t) => t.kind === 'cohesin'));
  assert.ok(!open.targets.some((t) => t.kind === 'cohesin'));
});

test('generateFrontierGlobe3DGeometry creates 4 interactive epistemic tier orbs and pickNearest3DTarget picks closest hit', () => {
  const globe = generateFrontierGlobe3DGeometry({ selectedTier: 'unknown', time: 0 });
  assert.equal(globe.targets.length, 4);

  const cam = createCamera();
  const projected = globe.targets.map((t) => ({ ...t, ...projectPoint3D(t.pos, cam, 800, 500) }));
  const first = projected[0];
  const picked = pickNearest3DTarget(projected, first.x + 2, first.y - 2, 30);
  assert.equal(picked.interactiveId, first.interactiveId);
});

function isPurpleOrVioletHex(hex) {
  if (typeof hex !== 'string' || !hex.startsWith('#')) return false;
  const n = Number.parseInt(hex.slice(1, 7), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  if (d < 0.08) return false;
  let h = 0;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  const deg = (h * 60 + 360) % 360;
  return deg >= 250 && deg <= 325;
}

test('generateFactory3DGeometry builds volumetric Pol II, Spliceosome, Ribosome, Intron, and Fold Limit targets with zero purple/violet hues', () => {
  const bio = generateFactory3DGeometry({ stageProgress: 0.5, xrayMode: false, time: 0 });
  assert.ok(bio.lines.length > 80, 'should generate diagonal helix, RNA, lariat, and peptide lines');
  assert.ok(bio.spheres.length > 140, 'should generate volumetric macromolecular spheres');
  assert.equal(bio.targets.length, 4);

  const kinds = new Set(bio.targets.map((t) => t.kind));
  assert.deepEqual(kinds, new Set(['pol2', 'spliceosome', 'ribosome', 'fold-limit']));

  // All 3D coordinates must be finite and every target must be selectable via pickNearest3DTarget
  const cam = createCamera({ yaw: 0.22, pitch: 0.14, zoom: 1.04, fov: 560 });
  const projected = bio.targets.map((t) => ({ ...t, ...projectPoint3D(t.pos, cam, 1440, 900) }));
  for (const tgt of projected) {
    assert.equal(tgt.visible, true);
    assert.ok(Number.isFinite(tgt.x) && Number.isFinite(tgt.y));
    const hit = pickNearest3DTarget(projected, tgt.x + 1, tgt.y - 1, 30);
    assert.equal(hit.interactiveId, tgt.interactiveId);
  }

  // Strictly zero purple/violet colors in biology or X-Ray mode
  const xray = generateFactory3DGeometry({ stageProgress: 0.5, xrayMode: true, time: 1.2 });
  for (const g of [bio, xray]) {
    for (const ln of g.lines) {
      assert.equal(isPurpleOrVioletHex(ln.color), false, `Purple/violet line color forbidden: ${ln.color}`);
    }
    for (const sp of g.spheres) {
      assert.equal(isPurpleOrVioletHex(sp.color), false, `Purple/violet sphere color forbidden: ${sp.color}`);
      if (sp.ringColor) {
        assert.equal(isPurpleOrVioletHex(sp.ringColor), false, `Purple/violet ring color forbidden: ${sp.ringColor}`);
      }
    }
  }
});

test('generateFactory3DGeometry responds dynamically to stageProgress, xrayMode, and keeps labels strictly on glowing landmarks', () => {
  const stage1 = generateFactory3DGeometry({ stageProgress: 0.15, xrayMode: false, time: 0 });
  const stage3 = generateFactory3DGeometry({ stageProgress: 0.92, xrayMode: false, time: 0 });

  // Emerging peptide chain grows across stageProgress
  assert.ok(stage3.spheres.length > stage1.spheres.length);

  // Biology mode includes warm gold #F59E0B Pol II; X-Ray shifts Pol II cluster toward verified #2DD4BF
  const polBio = stage1.spheres.find((s) => s.label === 'RNA Pol II');
  const xray = generateFactory3DGeometry({ stageProgress: 0.15, xrayMode: true, time: 0 });
  const polXray = xray.spheres.find((s) => s.label === 'RNA Pol II');
  assert.equal(polBio.color, '#F59E0B');
  assert.equal(polXray.color, '#2DD4BF');

  // Every labeled sphere must carry glow: true (priority 1) so fullBleed never suffers background label soup
  const labeledSpheres = stage3.spheres.filter((s) => Boolean(s.label));
  assert.ok(labeledSpheres.length >= 3 && labeledSpheres.length <= 4);
  for (const s of labeledSpheres) {
    assert.equal(s.glow, true);
  }
});

