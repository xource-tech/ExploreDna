// Pure 3D projection, lighting, hit-testing, and biological geometry builders
// for ExploreDna's interactive optical 3D microscope canvas.
// Zero external dependencies; strictly free of purple/violet colors.

import { complementBase } from './dnaEngine.js';

export const PALETTE_3D = {
  verified: '#2DD4BF',
  correlated: '#38BDF8',
  debated: '#F59E0B',
  unknown: '#F26444',
  ivory: '#F0F7FA',
  muted: '#688294',
  slate: '#2B5366',
  bases: {
    A: '#2DD4BF',
    T: '#F26444',
    U: '#F26444',
    C: '#38BDF8',
    G: '#F59E0B',
    N: '#688294',
  },
};

export function createCamera({ yaw = 0.42, pitch = 0.2, zoom = 1, fov = 560 } = {}) {
  return { yaw, pitch, zoom, fov };
}

export function projectPoint3D(pt, camera, width, height) {
  const cosY = Math.cos(camera.yaw);
  const sinY = Math.sin(camera.yaw);
  const cosP = Math.cos(camera.pitch);
  const sinP = Math.sin(camera.pitch);

  // Rotate around Y axis (yaw)
  const x1 = pt.x * cosY - pt.z * sinY;
  const z1 = pt.x * sinY + pt.z * cosY;
  const y1 = pt.y;

  // Rotate around X axis (pitch)
  const y2 = y1 * cosP - z1 * sinP;
  const z2 = y1 * sinP + z1 * cosP;

  const camDist = camera.fov;
  const zCam = z2 + camDist;
  if (zCam <= 40) {
    return { x: width / 2, y: height / 2, z: zCam, scale: 0, visible: false };
  }

  const scale = (camera.fov * camera.zoom) / zCam;
  return {
    x: width / 2 + x1 * scale,
    y: height / 2 + y2 * scale,
    z: zCam,
    scale,
    visible: true,
  };
}

export function pickNearest3DTarget(projectedTargets, pointerX, pointerY, maxRadius = 26) {
  let best = null;
  let bestScore = Infinity;

  for (const t of projectedTargets) {
    if (!t.visible) continue;
    const dx = t.x - pointerX;
    const dy = t.y - pointerY;
    const dist = Math.hypot(dx, dy);
    const hitRadius = Math.max(12, Math.min(maxRadius, (t.hitRadius || 16) * t.scale));
    if (dist <= hitRadius) {
      // Favor closer pointer hit and nearer Z depth
      const score = dist + t.z * 0.012;
      if (score < bestScore) {
        bestScore = score;
        best = t;
      }
    }
  }
  return best;
}

export function generateHelix3DGeometry({
  sequence = 'ATGGTGCATCTGACTCCTGAGGAGAAG',
  rnaPeptide = [],
  mutatedIndices = [],
  selectedIndex = null,
  spliceBroken = false,
  transcriptionRate = 100,
  tier = 'verified',
  xrayMode = false,
  time = 0,
}) {
  const cleanSeq = String(sequence || 'ATGGTGCATCTGACTCCTGAGGAGAAG').slice(0, 30).toUpperCase();
  const lines = [];
  const spheres = [];
  const targets = [];

  const n = cleanSeq.length;
  const radius = 46;
  const rise = 8.0;
  const twistPerBp = 0.598; // ~34.3 deg (10.5 bp/turn)
  const strandOffset = 2.44; // ~140 deg major/minor groove asymmetry
  const startY = -((n - 1) * rise) / 2;
  const shiftX = rnaPeptide && rnaPeptide.length > 0 ? -74 : 0;
  const mutatedCodonSet = new Set(mutatedIndices.map((idx) => Math.floor(idx / 3)));

  let prevS1 = null;
  let prevS2 = null;

  for (let i = 0; i < n; i += 1) {
    const base = cleanSeq[i];
    const comp = complementBase(base);
    const angle = i * twistPerBp + time * 0.45;
    const y = startY + i * rise;

    const p1 = {
      x: shiftX + Math.cos(angle) * radius,
      y,
      z: Math.sin(angle) * radius,
    };
    const p2 = {
      x: shiftX + Math.cos(angle + strandOffset) * radius,
      y,
      z: Math.sin(angle + strandOffset) * radius,
    };
    const mid = {
      x: (p1.x + p2.x) * 0.5,
      y,
      z: (p1.z + p2.z) * 0.5,
    };

    const isMutated = mutatedIndices.includes(i);
    const isSelected = selectedIndex === i;

    const tierColor = PALETTE_3D[tier] || PALETTE_3D.verified;
    const baseColor1 = xrayMode
      ? isMutated
        ? PALETTE_3D[tier]
        : PALETTE_3D.verified
      : PALETTE_3D.bases[base] || PALETTE_3D.ivory;
    const baseColor2 = xrayMode
      ? isMutated
        ? PALETTE_3D[tier]
        : PALETTE_3D.verified
      : PALETTE_3D.bases[comp] || PALETTE_3D.ivory;

    // Backbone ribbons
    if (prevS1) {
      lines.push({
        p1: prevS1,
        p2: p1,
        color: xrayMode ? tierColor : '#DCE6E9',
        width: 3.4,
        alpha: 0.78,
      });
    }
    if (prevS2) {
      lines.push({
        p1: prevS2,
        p2: p2,
        color: xrayMode ? tierColor : '#9BB5C0',
        width: 3.0,
        alpha: 0.68,
      });
    }
    prevS1 = p1;
    prevS2 = p2;

    // Half-rungs
    lines.push({
      p1,
      p2: mid,
      color: baseColor1,
      width: isMutated || isSelected ? 4.4 : 2.6,
      alpha: isMutated || isSelected ? 0.98 : 0.85,
    });
    lines.push({
      p1: mid,
      p2,
      color: baseColor2,
      width: isMutated || isSelected ? 4.4 : 2.6,
      alpha: isMutated || isSelected ? 0.98 : 0.85,
    });

    // Backbone nucleotide beads (only label mutated/selected bases to avoid visual pile-up)
    spheres.push({
      pos: p1,
      radius: isMutated || isSelected ? 8.2 : 5.6,
      color: baseColor1,
      label: isMutated || isSelected ? base : null,
      glow: isMutated || isSelected,
      ringColor: isMutated ? PALETTE_3D[tier] : isSelected ? PALETTE_3D.ivory : null,
    });
    spheres.push({
      pos: p2,
      radius: isMutated || isSelected ? 7.4 : 5.0,
      color: baseColor2,
      label: isMutated || isSelected ? comp : null,
      glow: false,
    });

    // H-bond indicator dot at midpoint (2 vs 3 bonds)
    const hBonds = base === 'A' || base === 'T' || base === 'U' ? 2 : 3;
    spheres.push({
      pos: mid,
      radius: hBonds === 3 ? 2.8 : 2.0,
      color: isMutated ? PALETTE_3D.unknown : PALETTE_3D.ivory,
      alpha: 0.8,
    });

    targets.push({
      kind: 'base',
      interactiveId: `base-${i}`,
      index: i,
      base,
      comp,
      hBonds,
      tier: isMutated ? tier : 'verified',
      title: `Position #${i + 1}: 5′-${base} : ${comp}-3′`,
      subtitle: `${hBonds} hydrogen bonds · Codon #${Math.floor(i / 3) + 1}${isMutated ? ' (Mutated)' : ''}`,
      pos: mid,
      hitRadius: 18,
    });
  }

  // Optional parallel 3D Folded Polypeptide Amino Acid Chain
  if (rnaPeptide && rnaPeptide.length > 0) {
    const aaCount = Math.min(18, rnaPeptide.length);
    const aaStepY = aaCount > 12 ? 9.6 : 11.4;
    const aaStartY = -((aaCount - 1) * aaStepY) / 2;
    let prevAaPos = null;
    const isSilenced = transcriptionRate <= 15;

    for (let j = 0; j < aaCount; j += 1) {
      const aa = rnaPeptide[j];
      const wobble = Math.sin(j * 0.95 + time * 1.1) * 14;
      const depthWobble = Math.cos(j * 0.85 + time * 0.9) * 18;
      // Sickle-cell Glu->Val sticky patch kinks outward noticeably
      const isSicklePatch = aa.aa3 === 'Val' && j === 6;
      const pos = {
        x: 108 + wobble + (isSicklePatch ? 18 : 0),
        y: aaStartY + j * aaStepY,
        z: depthWobble + (isSicklePatch ? 16 : 0),
      };

      let aaColor = PALETTE_3D.verified;
      if (aa.isStop) aaColor = PALETTE_3D.unknown;
      else if (isSicklePatch) aaColor = PALETTE_3D.unknown;
      else if (tier === 'unknown') aaColor = PALETTE_3D.unknown;
      else if (aa.bioClass === 'acidic' || aa.bioClass === 'basic') aaColor = PALETTE_3D.correlated;
      else if (aa.bioClass === 'polar') aaColor = PALETTE_3D.debated;

      if (prevAaPos) {
        lines.push({
          p1: prevAaPos,
          p2: pos,
          color: spliceBroken ? PALETTE_3D.unknown : PALETTE_3D.ivory,
          width: 2.5,
          alpha: isSilenced ? 0.25 : 0.72,
        });
      }
      prevAaPos = pos;

      const isLandmarkAa =
        aa.isStop ||
        isSicklePatch ||
        mutatedCodonSet.has(j) ||
        j === 0 ||
        j === aaCount - 1;
      const aaLabel = aa.isStop
        ? 'STOP!'
        : isSicklePatch || mutatedCodonSet.has(j)
        ? `${aa.aa3} (#${j + 1})`
        : j === 0
        ? `Start (${aa.aa3})`
        : j === aaCount - 1
        ? `End (${aa.aa3})`
        : null;

      spheres.push({
        pos,
        radius: aa.isStop || isSicklePatch ? 9.2 : 6.6,
        color: aaColor,
        alpha: isSilenced ? 0.28 : 0.95,
        label: aaLabel,
        glow: Boolean(isLandmarkAa && (aa.isStop || isSicklePatch || mutatedCodonSet.has(j) || tier === 'unknown')),
        ringColor: tier === 'unknown' || isSicklePatch || aa.isStop ? PALETTE_3D.unknown : null,
        badge: tier === 'unknown' && j === 4 ? '?' : null,
      });

      targets.push({
        kind: 'aa',
        interactiveId: `aa-${j}`,
        index: j,
        tier: aa.isStop || isSicklePatch ? 'verified' : tier,
        title: `Word ${j + 1}: ${aa.codon} → ${aa.name} (${aa.aa3})`,
        subtitle:
          tier === 'unknown'
            ? 'Building block known; whether this harms the 3D protein is uncertain'
            : aa.isStop
            ? 'Premature Stop — protein builder stops early'
            : `Chemical type: ${aa.bioClass}`,
        pos,
        hitRadius: 16,
      });
    }
  }

  return { lines, spheres, targets };
}

export function generateNucleus3DGeometry({
  cellType = 'photoreceptor',
  chromatinStates = {},
  selectedGeneSymbol = null,
  xrayMode = false,
  time = 0,
}) {
  const lines = [];
  const spheres = [];
  const targets = [];

  // Geodesic nuclear envelope rings
  const envR = 148;
  const ringTilts = [
    { ax: 0, ay: 0 },
    { ax: Math.PI / 2, ay: 0.3 },
    { ax: 0.45, ay: Math.PI / 2 },
    { ax: -0.55, ay: 0.85 },
  ];

  ringTilts.forEach((tilt) => {
    const segs = 36;
    let prev = null;
    for (let s = 0; s <= segs; s += 1) {
      const a = (s / segs) * Math.PI * 2;
      const rx = Math.cos(a) * envR;
      const ry = Math.sin(a) * envR * Math.cos(tilt.ax);
      const rz = Math.sin(a) * envR * Math.sin(tilt.ax);
      const pt = {
        x: rx * Math.cos(tilt.ay) - rz * Math.sin(tilt.ay),
        y: ry,
        z: rx * Math.sin(tilt.ay) + rz * Math.cos(tilt.ay),
      };
      if (prev) {
        lines.push({
          p1: prev,
          p2: pt,
          color: PALETTE_3D.slate,
          width: 1.2,
          alpha: 0.34,
        });
      }
      prev = pt;
    }
  });

  // Soft curved interior chromatin fiber clouds so nucleus feels organic
  for (let strand = 0; strand < 6; strand += 1) {
    let prevArc = null;
    const basePhi = (strand - 2.5) * 0.34;
    const phaseOff = strand * 1.05;
    for (let k = 0; k <= 16; k += 1) {
      const frac = k / 16;
      const ang = phaseOff + frac * Math.PI * 1.45 + time * 0.04;
      const rArc = 52 + Math.sin(frac * Math.PI * 2 + strand) * 34;
      const pt = {
        x: Math.cos(ang) * Math.cos(basePhi + frac * 0.4) * rArc,
        y: Math.sin(basePhi + frac * 0.4) * rArc * 0.85,
        z: Math.sin(ang) * Math.cos(basePhi + frac * 0.4) * rArc,
      };
      if (prevArc) {
        lines.push({
          p1: prevArc,
          p2: pt,
          color: strand % 2 === 0 ? '#2D5866' : '#3B5166',
          width: 1.1,
          alpha: 0.24,
        });
      }
      prevArc = pt;
    }
  }

  // Gene territories in well-separated quadrants with plain tissue labels
  const geneSpecs = [
    { symbol: 'RHO', shortLabel: 'RHO · Eye', full: 'Light Sensor (Eye)', theta: 0.25, phi: 0.36, tier: 'verified' },
    { symbol: 'MYH7', shortLabel: 'MYH7 · Heart', full: 'Heart Muscle Motor', theta: 1.55, phi: -0.46, tier: 'verified' },
    { symbol: 'DRD2', shortLabel: 'DRD2 · Brain', full: 'Brain Signal Receiver', theta: 2.85, phi: 0.34, tier: 'verified' },
    { symbol: 'HBB', shortLabel: 'HBB · Blood', full: 'Blood Oxygen Carrier', theta: 3.95, phi: -0.26, tier: 'verified' },
    { symbol: 'ACTB', shortLabel: 'ACTB · Frame', full: 'Cell Structure Frame (Always On)', theta: 5.15, phi: 0.62, tier: 'verified' },
    { symbol: 'TMEM254', shortLabel: 'TMEM254 · Mystery ?', full: 'Human Unknome (Job Unknown)', theta: 0.95, phi: -0.72, tier: 'unknown' },
    { symbol: 'C11orf96', shortLabel: 'C11orf96 · Mystery ?', full: 'Human Unknome (Job Unknown)', theta: 4.55, phi: -0.76, tier: 'unknown' },
  ];

  // Central nucleolus glow (no colliding text label)
  spheres.push({
    pos: { x: 0, y: 0, z: 0 },
    radius: 16,
    color: '#25424F',
    alpha: 0.5,
  });

  geneSpecs.forEach((g, idx) => {
    const state = chromatinStates[g.symbol] || {
      status: g.tier === 'unknown' ? 'unknown' : 'locked',
      label: g.tier === 'unknown' ? 'Mystery Gene · Job Unknown' : 'Locked Tight Against Rim',
      output: g.tier === 'unknown' ? 'Active, biological job unknown' : 'Switched Off',
    };

    const isOpen = state.status === 'open';
    const isUnknown = state.status === 'unknown' || g.tier === 'unknown';
    const r = isOpen ? 68 + (idx % 2) * 14 : isUnknown ? 104 : 132;
    const angle = g.theta + time * (isOpen ? 0.14 : 0.05);

    const pos = {
      x: Math.cos(angle) * Math.cos(g.phi) * r,
      y: Math.sin(g.phi) * r,
      z: Math.sin(angle) * Math.cos(g.phi) * r,
    };

    const color = xrayMode
      ? PALETTE_3D[g.tier]
      : isUnknown
      ? PALETTE_3D.unknown
      : isOpen
      ? PALETTE_3D.verified
      : PALETTE_3D.muted;

    // Connect gene to nuclear center or lamina to visualize chromatin tether
    lines.push({
      p1: isOpen ? { x: 0, y: 0, z: 0 } : pos,
      p2: isOpen
        ? pos
        : {
            x: pos.x * 1.12,
            y: pos.y * 1.12,
            z: pos.z * 1.12,
          },
      color,
      width: isOpen ? 2.2 : 1.5,
      alpha: isOpen ? 0.58 : 0.36,
    });

    // Animated mRNA spark particles streaming out of open genes
    if (isOpen) {
      for (let p = 0; p < 3; p += 1) {
        const phase = ((time * 0.7 + p * 0.33 + idx * 0.17) % 1);
        const mRnaPos = {
          x: pos.x * (1 + phase * 0.55),
          y: pos.y * (1 + phase * 0.55) - phase * 14,
          z: pos.z * (1 + phase * 0.55),
        };
        spheres.push({
          pos: mRnaPos,
          radius: 3.1 * (1 - phase * 0.5),
          color: PALETTE_3D.verified,
          alpha: 0.9 * (1 - phase),
          glow: true,
        });
      }
    }

    const isSelected = selectedGeneSymbol === g.symbol;
    spheres.push({
      pos,
      radius: isOpen ? 12.5 : isUnknown ? 10.5 : 8.0,
      color,
      label: g.shortLabel,
      frontLabelOnly: !isOpen && !isSelected,
      badge: isUnknown ? '?' : null,
      glow: isOpen || isUnknown || isSelected,
      ringColor: isSelected ? PALETTE_3D.ivory : isUnknown ? PALETTE_3D.unknown : null,
    });

    targets.push({
      kind: 'gene',
      interactiveId: `nuc-gene-${g.symbol}`,
      symbol: g.symbol,
      status: state.status,
      tier: g.tier,
      title: `${g.symbol} — ${g.full}`,
      subtitle: `${state.label} · ${state.output}`,
      pos,
      hitRadius: 22,
    });
  });

  return { lines, spheres, targets, meta: { cellType } };
}

export function generateKaryotype3DGeometry({
  chromosomes = [],
  selectedChrId = '11',
  xrayMode = false,
  t2tReveal = 1,
  time = 0,
}) {
  const lines = [];
  const spheres = [];
  const targets = [];
  const count = chromosomes.length || 24;
  const ringRadius = 152;
  const maxBp = 248387328;
  const reveal = Math.max(0, Math.min(1, t2tReveal));

  chromosomes.forEach((chr, idx) => {
    const angle = (idx / count) * Math.PI * 2 + time * 0.08;
    const cx = Math.cos(angle) * ringRadius;
    const cz = Math.sin(angle) * ringRadius;
    const totalH = Math.max(28, (chr.lengthBp / maxBp) * 92);
    const topY = -totalH / 2;
    const bottomY = totalH / 2;
    const centromereY = topY + totalH * chr.pArmRatio;
    const isSelected = chr.id === selectedChrId;
    const isT2tNovel = chr.isAcrocentric || chr.id === 'Y' || chr.tiers.unknown >= 25;
    const bandAlphaBoost = isT2tNovel ? 0.26 + reveal * 0.72 : 0.85;

    if (xrayMode) {
      // Segment rod into exact 4 epistemic tier proportions
      const segments = [
        { tier: 'verified', pct: chr.tiers.verified },
        { tier: 'correlated', pct: chr.tiers.correlated },
        { tier: 'debated', pct: chr.tiers.debated },
        { tier: 'unknown', pct: chr.tiers.unknown },
      ];
      let curY = topY;
      for (const seg of segments) {
        const segH = (seg.pct / 100) * totalH;
        if (segH <= 0.5) continue;
        lines.push({
          p1: { x: cx - 2.5, y: curY, z: cz },
          p2: { x: cx - 2.5, y: curY + segH, z: cz },
          color: PALETTE_3D[seg.tier],
          width: isSelected ? 7 : 4.6,
          alpha: isSelected ? 1 : seg.tier === 'unknown' ? 0.35 + reveal * 0.55 : 0.88,
        });
        lines.push({
          p1: { x: cx + 2.5, y: curY, z: cz },
          p2: { x: cx + 2.5, y: curY + segH, z: cz },
          color: PALETTE_3D[seg.tier],
          width: isSelected ? 7 : 4.6,
          alpha: isSelected ? 1 : seg.tier === 'unknown' ? 0.35 + reveal * 0.55 : 0.88,
        });
        curY += segH;
      }
    } else {
      const pColor = chr.isAcrocentric ? PALETTE_3D.unknown : PALETTE_3D.verified;
      const qColor = chr.tiers.unknown > 25 ? PALETTE_3D.unknown : PALETTE_3D.correlated;
      // Sister chromatids p-arm + q-arm
      [-2.8, 2.8].forEach((offset) => {
        lines.push({
          p1: { x: cx + offset, y: topY, z: cz },
          p2: { x: cx + offset, y: centromereY - 2, z: cz },
          color: pColor,
          width: isSelected ? 6.5 : 4.2,
          alpha: isSelected ? 0.45 + reveal * 0.55 : chr.isAcrocentric ? bandAlphaBoost : 0.86,
        });
        lines.push({
          p1: { x: cx + offset, y: centromereY + 2, z: cz },
          p2: { x: cx + offset, y: bottomY, z: cz },
          color: qColor,
          width: isSelected ? 6.5 : 4.2,
          alpha: isSelected ? 0.45 + reveal * 0.55 : chr.tiers.unknown > 25 ? bandAlphaBoost : 0.86,
        });
      });
    }

    // Centromere marker + label anchor (front-row only unless selected)
    spheres.push({
      pos: { x: cx, y: centromereY, z: cz },
      radius: isSelected ? 5.5 + reveal * 1.8 : 3.8,
      color: isSelected ? PALETTE_3D.ivory : reveal > 0.7 && isT2tNovel ? PALETTE_3D.unknown : '#101F2C',
      ringColor: isSelected ? PALETTE_3D.ivory : null,
      label: `Chr ${chr.id}`,
      frontLabelOnly: !isSelected,
      badge: chr.tiers.unknown >= 28 && xrayMode ? `${chr.tiers.unknown}%?` : null,
      frontBadgeOnly: !isSelected,
      glow: isSelected || (reveal > 0.78 && isT2tNovel),
    });

    targets.push({
      kind: 'chromosome',
      interactiveId: `chr3d-${chr.id}`,
      chrId: chr.id,
      tier: chr.tiers.unknown >= 28 ? 'unknown' : 'verified',
      title: chr.name,
      subtitle: `${(chr.lengthBp / 1e6).toFixed(1)} Mb · ${chr.codingGenes} genes · ${chr.tiers.unknown}% Unknown`,
      pos: { x: cx, y: 0, z: cz },
      hitRadius: 20,
    });
  });

  return { lines, spheres, targets };
}

export function generateChromatinLoop3DGeometry({
  loopIntact = true,
  foldProgress,
  enhancerActive = true,
  promoterMethylated = false,
  xrayMode = false,
  time = 0,
}) {
  const lines = [];
  const spheres = [];
  const targets = [];

  const points = [];
  const flatPoints = [];
  const steps = 48;
  const f =
    typeof foldProgress === 'number'
      ? Math.max(0, Math.min(1, foldProgress))
      : loopIntact
      ? 1
      : 0;
  const compaction = promoterMethylated ? 0.68 : 1;

  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    // Extended unfolded fiber wave
    const fx = (-168 + t * 336) * compaction;
    const fy = Math.sin(t * Math.PI * 3 + time * 0.6) * 20;
    const fz = Math.cos(t * Math.PI * 2) * 30;
    flatPoints.push({ x: fx, y: fy, z: fz });

    // Looped teardrop bringing Enhancer into contact with Promoter
    let lx;
    let ly;
    let lz;
    if (t < 0.22) {
      const u = t / 0.22;
      lx = -165 + u * 135;
      ly = 75;
      lz = Math.sin(u * Math.PI) * 18;
    } else if (t <= 0.78) {
      const u = (t - 0.22) / 0.56;
      const theta = u * Math.PI * 1.85 - Math.PI * 0.42;
      lx = Math.sin(theta) * 68;
      ly = 75 - (1 - Math.cos(theta)) * 78;
      lz = Math.sin(u * Math.PI * 2) * 32;
    } else {
      const u = (t - 0.78) / 0.22;
      lx = 30 + u * 135;
      ly = 75;
      lz = -Math.sin(u * Math.PI) * 18;
    }

    points.push({
      x: fx + (lx - fx) * f,
      y: fy + (ly - fy) * f,
      z: fz + (lz - fz) * f,
    });
  }

  for (let i = 1; i < points.length; i += 1) {
    lines.push({
      p1: points[i - 1],
      p2: points[i],
      color: promoterMethylated ? PALETTE_3D.unknown : xrayMode ? PALETTE_3D.debated : '#7FA1B0',
      width: 4.0,
      alpha: 0.85,
    });
  }

  // Histone Nucleosome Spools along the chromatin fiber
  [6, 12, 18, 24, 30, 36, 42].forEach((ptIdx) => {
    const pos = points[ptIdx];
    spheres.push({
      pos,
      radius: 9.2,
      color: promoterMethylated ? '#9E4835' : '#4E6B78',
      alpha: 0.9,
      ringColor: promoterMethylated ? PALETTE_3D.unknown : null,
    });
  });

  const flatEnhancer = flatPoints[10];
  const flatPromoter = flatPoints[38];
  const loopEnhancer = { x: -24, y: -56, z: 10 };
  const loopPromoter = { x: 24, y: -56, z: -10 };
  const enhancerPos = {
    x: flatEnhancer.x + (loopEnhancer.x - flatEnhancer.x) * f,
    y: flatEnhancer.y + (loopEnhancer.y - flatEnhancer.y) * f,
    z: flatEnhancer.z + (loopEnhancer.z - flatEnhancer.z) * f,
  };
  const promoterPos = {
    x: flatPromoter.x + (loopPromoter.x - flatPromoter.x) * f,
    y: flatPromoter.y + (loopPromoter.y - flatPromoter.y) * f,
    z: flatPromoter.z + (loopPromoter.z - flatPromoter.z) * f,
  };

  // Cohesin Torus / Ring when loop brings distal switch into anchor contact
  if (f >= 0.72) {
    const cohesinSegs = 20;
    let prevC = null;
    for (let s = 0; s <= cohesinSegs; s += 1) {
      const a = (s / cohesinSegs) * Math.PI * 2;
      const pt = {
        x: Math.cos(a) * 34,
        y: 66 + Math.sin(a) * 8,
        z: Math.sin(a) * 24,
      };
      if (prevC) {
        lines.push({
          p1: prevC,
          p2: pt,
          color: PALETTE_3D.correlated,
          width: 5.0,
          alpha: Math.min(0.95, 0.4 + f * 0.55),
        });
      }
      prevC = pt;
    }

    targets.push({
      kind: 'cohesin',
      interactiveId: 'loop-cohesin',
      tier: 'verified',
      title: 'CTCF / Cohesin 3D Loop Anchor',
      subtitle: 'Click to break or restore the 3D TAD loop holding distant DNA switches together',
      pos: { x: 0, y: 66, z: 0 },
      hitRadius: 26,
    });
  }

  // Active transcription bridge & mRNA beads
  const isTranscribing = f >= 0.78 && enhancerActive && !promoterMethylated;
  if (isTranscribing) {
    lines.push({
      p1: enhancerPos,
      p2: promoterPos,
      color: PALETTE_3D.verified,
      width: 4.5,
      alpha: 0.95,
    });
    for (let p = 0; p < 5; p += 1) {
      const phase = (time * 0.8 + p * 0.2) % 1;
      spheres.push({
        pos: {
          x: promoterPos.x + 18 + phase * 65,
          y: promoterPos.y - phase * 42,
          z: promoterPos.z + Math.sin(phase * 6) * 14,
        },
        radius: 4.2,
        color: PALETTE_3D.verified,
        alpha: 1 - phase * 0.7,
        glow: true,
      });
    }
  }

  spheres.push({
    pos: enhancerPos,
    radius: 15,
    color: enhancerActive ? PALETTE_3D.verified : PALETTE_3D.debated,
    label: 'Enhancer',
    glow: enhancerActive,
    ringColor: PALETTE_3D.ivory,
  });

  spheres.push({
    pos: promoterPos,
    radius: 15,
    color: promoterMethylated ? PALETTE_3D.unknown : PALETTE_3D.correlated,
    label: promoterMethylated ? 'Promoter (LOCKED)' : 'Promoter',
    glow: isTranscribing || promoterMethylated,
    ringColor: promoterMethylated ? PALETTE_3D.unknown : PALETTE_3D.ivory,
  });

  targets.push(
    {
      kind: 'enhancer',
      interactiveId: 'loop-enhancer',
      tier: 'verified',
      title: 'Distal Enhancer Switch (e.g. ZRS / MCM6 -13910*T)',
      subtitle: 'Click to toggle Enhancer activation (H3K27ac / OCT-1 docking)',
      pos: enhancerPos,
      hitRadius: 24,
    },
    {
      kind: 'promoter',
      interactiveId: 'loop-promoter',
      tier: 'verified',
      title: 'Target Gene Promoter',
      subtitle: 'Click to toggle CpG Methylation epigenetic lock',
      pos: promoterPos,
      hitRadius: 24,
    }
  );

  return { lines, spheres, targets };
}

export function generateFrontierGlobe3DGeometry({ selectedTier = null, time = 0 }) {
  const lines = [];
  const spheres = [];
  const targets = [];

  // Inner sphere: 120 Fibonacci lattice points representing 3.055B Human Base Pairs
  const totalPts = 120;
  const innerR = 92;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  // Proportions out of 120: 4 verified (3.2%), 14 correlated (11.8%), 78 debated (65%), 24 unknown (20%)
  for (let i = 0; i < totalPts; i += 1) {
    const yNorm = 1 - (i / (totalPts - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
    const theta = goldenAngle * i + time * 0.22;

    const pos = {
      x: Math.cos(theta) * rAtY * innerR,
      y: yNorm * innerR,
      z: Math.sin(theta) * rAtY * innerR,
    };

    let tier = 'debated';
    if (i < 4) tier = 'verified';
    else if (i < 18) tier = 'correlated';
    else if (i >= 96) tier = 'unknown';

    const highlighted = !selectedTier || selectedTier === tier;
    spheres.push({
      pos,
      radius: tier === 'verified' ? 6.5 : 4.8,
      color: PALETTE_3D[tier],
      alpha: highlighted ? 0.94 : 0.25,
      glow: highlighted && (tier === 'verified' || tier === 'unknown'),
    });
  }

  // Outer tilted orbital ring: 60 points representing 3.0M+ ClinVar Clinical Variants (47% Verified, 6% Debated, 47% VUS)
  const clinPts = 60;
  const outerR = 148;
  for (let j = 0; j < clinPts; j += 1) {
    const a = (j / clinPts) * Math.PI * 2 - time * 0.16;
    const pos = {
      x: Math.cos(a) * outerR,
      y: Math.sin(a) * outerR * 0.36,
      z: Math.sin(a) * outerR * 0.92,
    };
    let tier = 'unknown';
    if (j < 28) tier = 'verified';
    else if (j < 32) tier = 'debated';

    const highlighted = !selectedTier || selectedTier === tier;
    spheres.push({
      pos,
      radius: 4.5,
      color: PALETTE_3D[tier],
      alpha: highlighted ? 0.9 : 0.22,
    });
  }

  // 4 Interactive Tier Anchor Orbs around perimeter
  const anchors = [
    { tier: 'verified', label: '3.2% Verified Genome · 47% ClinVar', a: 0.4 },
    { tier: 'correlated', label: '11.8% Correlated GWAS / Zoonomia', a: 2.0 },
    { tier: 'debated', label: '65% Active Debate (ENCODE vs Noise)', a: 3.6 },
    { tier: 'unknown', label: '20% Unknome/T2T · 47% ClinVar VUS', a: 5.2 },
  ];

  anchors.forEach((anc) => {
    const pos = {
      x: Math.cos(anc.a + time * 0.12) * 165,
      y: Math.sin(anc.a * 2) * 38,
      z: Math.sin(anc.a + time * 0.12) * 165,
    };
    const isSel = selectedTier === anc.tier;
    spheres.push({
      pos,
      radius: isSel ? 14 : 11,
      color: PALETTE_3D[anc.tier],
      label: anc.label,
      badge: anc.tier === 'unknown' ? '?' : null,
      glow: true,
      ringColor: isSel ? PALETTE_3D.ivory : null,
    });
    targets.push({
      kind: 'tier',
      interactiveId: `globe-tier-${anc.tier}`,
      tier: anc.tier,
      title: anc.label,
      subtitle: 'Click to highlight this epistemic slice on the 3D globe',
      pos,
      hitRadius: 24,
    });
  });

  return { lines, spheres, targets };
}

export function generateFactory3DGeometry({
  stageProgress = 0.5,
  xrayMode = false,
  time = 0,
} = {}) {
  const p = Number.isFinite(stageProgress) ? Math.max(0, Math.min(1, stageProgress)) : 0.5;
  const lines = [];
  const spheres = [];
  const targets = [];

  const polFocus = Math.max(0.25, 1 - Math.abs(p - 0.18) * 1.5);
  const spliceFocus = Math.max(0.25, 1 - Math.abs(p - 0.52) * 1.6);
  const riboFocus = Math.max(0.25, 1 - Math.abs(p - 0.85) * 1.5);

  // Orthonormal frame for sweeping diagonal DNA double helix (upper-left -> lower-right)
  const rawU = { x: 0.78, y: 0.56, z: 0.28 };
  const lenU = Math.hypot(rawU.x, rawU.y, rawU.z);
  const u = { x: rawU.x / lenU, y: rawU.y / lenU, z: rawU.z / lenU };
  const rawV1 = { x: -u.y, y: u.x, z: 0 };
  const lenV1 = Math.hypot(rawV1.x, rawV1.y);
  const v1 = { x: rawV1.x / lenV1, y: rawV1.y / lenV1, z: 0 };
  const v2 = {
    x: u.y * v1.z - u.z * v1.y,
    y: u.z * v1.x - u.x * v1.z,
    z: u.x * v1.y - u.y * v1.x,
  };

  const addVec = (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
  const scaleVec = (v, s) => ({ x: v.x * s, y: v.y * s, z: v.z * s });

  const helixSteps = 52;
  const startS = -255;
  const stepS = 10;
  const baseCodes = ['A', 'T', 'G', 'C', 'G', 'A', 'T', 'C', 'A', 'G', 'C', 'T'];
  let prevP1 = null;
  let prevP2 = null;

  for (let i = 0; i < helixSteps; i += 1) {
    const s = startS + i * stepS;
    const swoop1 = Math.sin(s * 0.013 + 0.4) * 20;
    const swoop2 = Math.cos(s * 0.011 - 0.3) * 15;
    const axisPt = addVec(
      scaleVec(u, s),
      addVec(scaleVec(v1, swoop1), scaleVec(v2, swoop2))
    );

    // Transcription bubble centered inside Pol II (s ~ -34)
    const dBubble = (s + 34) / 22;
    const bubbleWeight = Math.exp(-(dBubble * dBubble));
    const helixR = 19 + bubbleWeight * 17 * (0.86 + 0.24 * polFocus);
    const twist = s * 0.145 + time * 0.28;
    const strandOffset = 2.42;

    const p1 = addVec(
      axisPt,
      addVec(scaleVec(v1, Math.cos(twist) * helixR), scaleVec(v2, Math.sin(twist) * helixR))
    );
    const p2 = addVec(
      axisPt,
      addVec(
        scaleVec(v1, Math.cos(twist + strandOffset) * helixR),
        scaleVec(v2, Math.sin(twist + strandOffset) * helixR)
      )
    );
    const mid = {
      x: (p1.x + p2.x) * 0.5,
      y: (p1.y + p2.y) * 0.5,
      z: (p1.z + p2.z) * 0.5,
    };

    const isDistal = Math.abs(s) > 110;
    const strand1Color = xrayMode
      ? isDistal
        ? PALETTE_3D.debated
        : PALETTE_3D.verified
      : '#2DD4BF';
    const strand2Color = xrayMode
      ? isDistal
        ? PALETTE_3D.unknown
        : PALETTE_3D.correlated
      : '#E87A54';

    if (prevP1) {
      lines.push({
        p1: prevP1,
        p2: p1,
        color: strand1Color,
        width: 3.1,
        alpha: 0.84,
      });
    }
    if (prevP2) {
      lines.push({
        p1: prevP2,
        p2: p2,
        color: strand2Color,
        width: 2.9,
        alpha: 0.8,
      });
    }
    prevP1 = p1;
    prevP2 = p2;

    const base = baseCodes[i % baseCodes.length];
    const comp = complementBase(base);
    const bColor1 = xrayMode ? strand1Color : PALETTE_3D.bases[base] || PALETTE_3D.verified;
    const bColor2 = xrayMode ? strand2Color : PALETTE_3D.bases[comp] || PALETTE_3D.debated;

    if (bubbleWeight < 0.42) {
      lines.push({ p1, p2: mid, color: bColor1, width: 2.0, alpha: 0.78 });
      lines.push({ p1: mid, p2, color: bColor2, width: 2.0, alpha: 0.78 });
    } else {
      // Open unzipped DNA base stubs inside the active Pol II transcription bubble
      const stub1 = {
        x: p1.x + (mid.x - p1.x) * 0.36,
        y: p1.y + (mid.y - p1.y) * 0.36,
        z: p1.z + (mid.z - p1.z) * 0.36,
      };
      const stub2 = {
        x: p2.x + (mid.x - p2.x) * 0.36,
        y: p2.y + (mid.y - p2.y) * 0.36,
        z: p2.z + (mid.z - p2.z) * 0.36,
      };
      lines.push({ p1, p2: stub1, color: bColor1, width: 2.4, alpha: 0.92, glow: true });
      lines.push({ p1: p2, p2: stub2, color: bColor2, width: 2.4, alpha: 0.92, glow: true });
    }

    spheres.push({
      pos: p1,
      radius: bubbleWeight >= 0.42 ? 4.8 : 3.6,
      color: bColor1,
      alpha: 0.9,
      softCore: true,
    });
    spheres.push({
      pos: p2,
      radius: bubbleWeight >= 0.42 ? 4.8 : 3.5,
      color: bColor2,
      alpha: 0.88,
      softCore: true,
    });
  }

  // Helper to assemble volumetric cryo-EM style macromolecular lobes
  function addMolecularCluster({
    subcenters,
    palette,
    baseRadius,
    spheresPerSub = 7,
    pulse = 0.5,
    seed = 1,
    alpha = 0.96,
    glowShell = false,
  }) {
    subcenters.forEach((sc, scIdx) => {
      for (let k = 0; k < spheresPerSub; k += 1) {
        const phi = Math.acos(1 - (2 * (k + 0.5)) / spheresPerSub);
        const theta = k * 2.399963 + scIdx * 1.4 + seed;
        const spread = baseRadius * (0.45 + 0.42 * Math.sin(k * 2.17 + scIdx + seed));
        const breathe = Math.sin(time * 1.3 + k * 0.8 + seed) * 1.1;
        const pos = {
          x: sc.x + Math.sin(phi) * Math.cos(theta) * (spread + breathe),
          y: sc.y + Math.cos(phi) * (spread + breathe) * 0.92,
          z: sc.z + Math.sin(phi) * Math.sin(theta) * (spread + breathe),
        };
        const rJitter = 0.72 + 0.52 * ((Math.sin(k * 3.1 + scIdx * 1.9 + seed) + 1) * 0.5);
        const colorIdx = (k + scIdx) % palette.length;
        const isOuterHighlight = k % 3 === 0;
        spheres.push({
          pos,
          radius: baseRadius * rJitter,
          color: palette[colorIdx],
          alpha,
          softCore: true,
          glow: glowShell && isOuterHighlight,
          haloScale: 2.3 + pulse * 0.55,
        });
      }
    });
  }

  // Upstream & downstream DNA accessory clamps along the diagonal helix
  addMolecularCluster({
    subcenters: [{ x: -106, y: -76, z: -26 }],
    palette: xrayMode ? ['#0D9488', '#2DD4BF', '#5EEAD4'] : ['#B45309', '#D97706', '#F59E0B', '#FBBF24'],
    baseRadius: 11,
    spheresPerSub: 7,
    pulse: 0.3,
    seed: 11,
    alpha: 0.92,
  });
  addMolecularCluster({
    subcenters: [{ x: 124, y: 88, z: 36 }],
    palette: xrayMode ? ['#0D9488', '#2DD4BF', '#F59E0B'] : ['#0F766E', '#2DD4BF', '#F59E0B', '#FBBF24'],
    baseRadius: 10.5,
    spheresPerSub: 7,
    pulse: 0.3,
    seed: 19,
    alpha: 0.9,
  });

  // 1. Warm Gold RNA Pol II Lobe (#F59E0B)
  const polPalette = xrayMode
    ? ['#0F766E', '#0D9488', '#2DD4BF', '#5EEAD4', '#99F6E4']
    : ['#B45309', '#D97706', '#F59E0B', '#FBBF24', '#FCD34D'];
  addMolecularCluster({
    subcenters: [
      { x: -46, y: -24, z: 18 },
      { x: -26, y: -18, z: 2 },
      { x: -32, y: -2, z: 20 },
      { x: -16, y: -34, z: 10 },
    ],
    palette: polPalette,
    baseRadius: 16.5,
    spheresPerSub: 7,
    pulse: polFocus,
    seed: 3,
    glowShell: true,
  });
  const polTargetPos = { x: -32, y: -18, z: 14 };
  spheres.push({
    pos: polTargetPos,
    radius: 13.5,
    color: xrayMode ? PALETTE_3D.verified : '#F59E0B',
    alpha: 0.96,
    softCore: true,
    glow: true,
    haloScale: 3.0 + polFocus * 0.5,
    label: 'RNA Pol II',
    ringColor: polFocus > 0.65 ? PALETTE_3D.ivory : null,
  });
  targets.push({
    kind: 'pol2',
    interactiveId: 'factory-pol2',
    tier: 'verified',
    title: 'RNA Polymerase II (Pol II)',
    subtitle: 'Unzips ~14 bp of DNA and writes a live pre-mRNA copy at ~2,000 letters/min',
    pos: polTargetPos,
    hitRadius: 28,
  });

  // 2. Bioluminescent Emerald Spliceosome Subunit (#2DD4BF)
  const splicePalette = xrayMode
    ? ['#0D9488', '#14B8A6', '#2DD4BF', '#5EEAD4', '#38BDF8']
    : ['#0F766E', '#14B8A6', '#10B981', '#2DD4BF', '#5EEAD4'];
  addMolecularCluster({
    subcenters: [
      { x: 8, y: 6, z: 26 },
      { x: 24, y: 18, z: 16 },
      { x: 16, y: -6, z: 18 },
    ],
    palette: splicePalette,
    baseRadius: 15.2,
    spheresPerSub: 7,
    pulse: spliceFocus,
    seed: 7,
    glowShell: true,
  });
  const spliceTargetPos = { x: 18, y: 10, z: 24 };
  spheres.push({
    pos: spliceTargetPos,
    radius: 12.5,
    color: '#2DD4BF',
    alpha: 0.96,
    softCore: true,
    glow: true,
    haloScale: 2.9 + spliceFocus * 0.5,
    label: 'Spliceosome',
    ringColor: spliceFocus > 0.65 ? PALETTE_3D.ivory : null,
  });
  targets.push({
    kind: 'spliceosome',
    interactiveId: 'factory-spliceosome',
    tier: 'verified',
    title: 'Spliceosome (GT…AG Scissors)',
    subtitle: 'Spots exact 5′ GT and 3′ AG markers to cut out non-coding intron lariats',
    pos: spliceTargetPos,
    hitRadius: 26,
  });

  // 3. Bioluminescent Emerald 80S Ribosome Subunit (#2DD4BF / #10B981 / #38BDF8)
  const riboPalette = ['#0D9488', '#10B981', '#2DD4BF', '#38BDF8', '#5EEAD4'];
  addMolecularCluster({
    subcenters: [
      { x: 16, y: 54, z: -4 },
      { x: 36, y: 60, z: -18 },
      { x: 22, y: 72, z: -8 },
    ],
    palette: riboPalette,
    baseRadius: 15.0,
    spheresPerSub: 7,
    pulse: riboFocus,
    seed: 13,
    glowShell: true,
  });
  const riboTargetPos = { x: 26, y: 58, z: -12 };
  spheres.push({
    pos: riboTargetPos,
    radius: 12.5,
    color: '#2DD4BF',
    alpha: 0.96,
    softCore: true,
    glow: true,
    haloScale: 2.9 + riboFocus * 0.5,
    label: 'Ribosome',
    ringColor: riboFocus > 0.65 ? PALETTE_3D.ivory : null,
  });
  targets.push({
    kind: 'ribosome',
    interactiveId: 'factory-ribosome',
    tier: 'verified',
    title: '80S Ribosome (Protein Builder)',
    subtitle: 'Reads 3-letter mRNA codons to snap amino-acid beads into proteins',
    pos: riboTargetPos,
    hitRadius: 26,
  });

  // 4. Coral-Terracotta Excised Intron Lariat & Uncharted Mist (#F26444)
  addMolecularCluster({
    subcenters: [
      { x: 56, y: 4, z: 8 },
      { x: 70, y: 14, z: -2 },
    ],
    palette: ['#C2410C', '#EA580C', '#F26444', '#FB923C', '#FDBA74'],
    baseRadius: 13.5,
    spheresPerSub: 7,
    pulse: spliceFocus,
    seed: 23,
    alpha: 0.92,
    glowShell: true,
  });

  // Animated coral excised intron lariat lasso emerging at splice site
  const lariatSegs = 16;
  const lariatDrift = p * 18 + Math.sin(time * 1.2) * 3;
  const lariatCenter = { x: 64 + lariatDrift, y: -12, z: 16 };
  const lariatRadius = 18 + spliceFocus * 5;
  let prevLariat = { x: 26, y: 10, z: 22 };
  for (let k = 0; k <= lariatSegs; k += 1) {
    const a = (k / lariatSegs) * Math.PI * 2;
    const pt = {
      x: lariatCenter.x + Math.cos(a) * lariatRadius,
      y: lariatCenter.y + Math.sin(a) * lariatRadius * 0.78,
      z: lariatCenter.z + Math.sin(a * 2 + time * 0.8) * 9,
    };
    lines.push({
      p1: prevLariat,
      p2: pt,
      color: '#F26444',
      width: 2.6,
      alpha: 0.58 + spliceFocus * 0.34,
      glow: true,
    });
    if (k % 2 === 0) {
      spheres.push({
        pos: pt,
        radius: 3.3,
        color: k % 4 === 0 ? '#FB923C' : '#F26444',
        alpha: 0.78,
        glow: spliceFocus > 0.5,
        softCore: true,
      });
    }
    prevLariat = pt;
  }

  // Soft translucent coral-terracotta mist particles (pervasive RNA / dark genome haze)
  for (let m = 0; m < 9; m += 1) {
    const phase = time * 0.45 + m * 0.82;
    spheres.push({
      pos: {
        x: 74 + Math.cos(phase) * 20 + (m % 3) * 8,
        y: -18 + Math.sin(phase * 1.1) * 26,
        z: -8 + Math.sin(phase * 0.7 + m) * 20,
      },
      radius: 4.5 + (m % 3) * 2.1,
      color: m % 2 === 0 ? '#F26444' : '#FB923C',
      alpha: 0.24 + ((m % 3) * 0.08),
      glow: true,
      haloScale: 2.6,
      softCore: true,
    });
  }

  // 5. Glowing Live RNA Strand Streaming from Pol II -> Spliceosome -> Ribosome
  const rnaControlPts = [
    { x: -46, y: -24, z: 10 },
    { x: -16, y: -28, z: 34 },
    { x: 16, y: 8, z: 28 },
    { x: 26, y: 52, z: -6 },
  ];
  const sampleCubic = (pts, tNorm) => {
    const inv = 1 - tNorm;
    return {
      x:
        inv ** 3 * pts[0].x +
        3 * inv ** 2 * tNorm * pts[1].x +
        3 * inv * tNorm ** 2 * pts[2].x +
        tNorm ** 3 * pts[3].x,
      y:
        inv ** 3 * pts[0].y +
        3 * inv ** 2 * tNorm * pts[1].y +
        3 * inv * tNorm ** 2 * pts[2].y +
        tNorm ** 3 * pts[3].y,
      z:
        inv ** 3 * pts[0].z +
        3 * inv ** 2 * tNorm * pts[1].z +
        3 * inv * tNorm ** 2 * pts[2].z +
        tNorm ** 3 * pts[3].z,
    };
  };

  const rnaSegs = 22;
  let prevRna = null;
  for (let r = 0; r <= rnaSegs; r += 1) {
    const tNorm = r / rnaSegs;
    const basePt = sampleCubic(rnaControlPts, tNorm);
    const pt = {
      x: basePt.x + Math.sin(tNorm * 14 - time * 2.2) * 3.5,
      y: basePt.y + Math.cos(tNorm * 12 - time * 2.2) * 3.2,
      z: basePt.z + Math.sin(tNorm * 10 - time * 1.8) * 3.5,
    };
    const rnaColor = tNorm < 0.45 ? '#F26444' : tNorm < 0.72 ? '#F59E0B' : '#2DD4BF';
    if (prevRna) {
      lines.push({
        p1: prevRna,
        p2: pt,
        color: rnaColor,
        width: 3.3,
        alpha: 0.94,
        glow: true,
      });
    }
    prevRna = pt;
    if (r % 2 === 0) {
      const streamPulse = Math.exp(-(((tNorm - ((time * 0.35) % 1)) * 5) ** 2));
      spheres.push({
        pos: pt,
        radius: 3.3 + streamPulse * 1.8,
        color: streamPulse > 0.4 ? '#FCD34D' : rnaColor,
        alpha: 0.92,
        glow: streamPulse > 0.35 || polFocus > 0.6,
        haloScale: 2.5,
        softCore: true,
      });
    }
  }

  // 6. Emerging Amino-Acid Polypeptide Beads + Disordered Fold Limit (~35% Dynamic Tail)
  const aaCount = 6 + Math.round(p * 6);
  const foldedCount = Math.max(3, Math.floor(aaCount * 0.65));
  let prevAa = { x: 26, y: 68, z: -8 };
  let foldLimitPos = prevAa;

  for (let a = 0; a < aaCount; a += 1) {
    const frac = (a + 1) / aaCount;
    const isDisordered = a >= foldedCount;
    const jitter = isDisordered ? Math.sin(time * 2.3 + a * 1.4) * 7.5 : Math.sin(a * 1.1 + time * 0.9) * 4.5;
    const pos = {
      x: 28 + frac * 58 + jitter,
      y: 70 + frac * 24 + Math.cos(a * 1.3 + time * (isDisordered ? 2.1 : 0.7)) * (isDisordered ? 6.5 : 4.0),
      z: -6 + frac * 26 + Math.sin(a * 0.9 + time * 1.6) * (isDisordered ? 7.0 : 4.0),
    };

    const aaColor = isDisordered
      ? a === aaCount - 1
        ? PALETTE_3D.unknown
        : '#FB923C'
      : a % 3 === 0
      ? '#2DD4BF'
      : a % 3 === 1
      ? '#38BDF8'
      : '#F59E0B';

    lines.push({
      p1: prevAa,
      p2: pos,
      color: isDisordered ? PALETTE_3D.unknown : PALETTE_3D.ivory,
      width: 2.6,
      alpha: isDisordered ? 0.85 : 0.78,
      glow: isDisordered,
    });
    prevAa = pos;

    const isTailTip = a === aaCount - 1;
    if (isTailTip) {
      foldLimitPos = pos;
    }

    spheres.push({
      pos,
      radius: isTailTip ? 9.4 : isDisordered ? 7.2 : 6.4,
      color: aaColor,
      alpha: 0.96,
      glow: isTailTip || (isDisordered && riboFocus > 0.55),
      haloScale: isTailTip ? 3.1 : 2.2,
      ringColor: isTailTip ? PALETTE_3D.unknown : null,
      badge: isTailTip ? '?' : null,
      label: isTailTip ? 'Fold Limit' : null,
    });
  }

  targets.push({
    kind: 'fold-limit',
    interactiveId: 'factory-fold-limit',
    tier: 'unknown',
    title: 'Disordered Fold Limit (~35% Dynamic)',
    subtitle: 'Roughly 35% of human protein regions stay fluid and shape-shifting inside living cells',
    pos: foldLimitPos,
    hitRadius: 24,
  });

  return { lines, spheres, targets };
}

