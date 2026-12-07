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
