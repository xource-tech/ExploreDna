import { useEffect, useRef, useState } from 'react';
import {
  PALETTE_3D,
  createCamera,
  projectPoint3D,
  pickNearest3DTarget,
  generateHelix3DGeometry,
  generateNucleus3DGeometry,
  generateKaryotype3DGeometry,
  generateChromatinLoop3DGeometry,
  generateFrontierGlobe3DGeometry,
} from '../utils/math3d.js';

export default function Dna3DCanvas({
  scene = 'nucleus',
  scaleBadge = '10 µm · Living Cell Nucleus',
  hintText = 'Drag to orbit 360° · Click glowing nodes to explore',
  xrayMode = false,
  onToggleXray,
  sceneProps = {},
  onSelectTarget,
  height = 460,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [autoOrbit, setAutoOrbit] = useState(true);
  const [hoveredTarget, setHoveredTarget] = useState(null);

  // Mutable camera & frame state for smooth 60fps loop without React re-render churn
  const cameraRef = useRef(createCamera({ yaw: 0.42, pitch: 0.22, zoom: 1.0, fov: 560 }));
  const dragRef = useRef({ active: false, startX: 0, startY: 0, lastX: 0, lastY: 0, moved: false });
  const projectedTargetsRef = useRef([]);
  const timeRef = useRef(0);

  // Keep latest props available to rAF loop
  const latestPropsRef = useRef({ scene, xrayMode, sceneProps, autoOrbit });
  useEffect(() => {
    latestPropsRef.current = { scene, xrayMode, sceneProps, autoOrbit };
  }, [scene, xrayMode, sceneProps, autoOrbit]);

  // Reset camera framing neatly when scene changes
  useEffect(() => {
    if (scene === 'karyotype3d') {
      cameraRef.current = createCamera({ yaw: 0.35, pitch: 0.32, zoom: 1.02, fov: 560 });
    } else if (scene === 'chromatin3d') {
      cameraRef.current = createCamera({ yaw: 0.16, pitch: 0.14, zoom: 1.06, fov: 560 });
    } else if (scene === 'helix3d') {
      cameraRef.current = createCamera({ yaw: 0.28, pitch: 0.12, zoom: 1.04, fov: 560 });
    } else {
      cameraRef.current = createCamera({ yaw: 0.42, pitch: 0.2, zoom: 1.0, fov: 560 });
    }
  }, [scene]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    let width = container.clientWidth || 640;
    let cssHeight = height;

    function syncSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, container.clientWidth || 640);
      cssHeight = container.clientHeight || height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(container);

    let rafId = 0;
    let lastTimestamp = performance.now();

    function drawFrame(now) {
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      const {
        scene: curScene,
        xrayMode: curXray,
        sceneProps: curProps,
        autoOrbit: curAuto,
      } = latestPropsRef.current;

      if (curAuto && !dragRef.current.active) {
        timeRef.current += dt;
        cameraRef.current.yaw += dt * 0.12;
      }

      const t = timeRef.current;
      let geom;
      if (curScene === 'helix3d') {
        geom = generateHelix3DGeometry({ ...curProps, xrayMode: curXray, time: t });
      } else if (curScene === 'karyotype3d') {
        geom = generateKaryotype3DGeometry({ ...curProps, xrayMode: curXray, time: t });
      } else if (curScene === 'chromatin3d') {
        geom = generateChromatinLoop3DGeometry({ ...curProps, xrayMode: curXray, time: t });
      } else if (curScene === 'frontier3d') {
        geom = generateFrontierGlobe3DGeometry({ ...curProps, time: t });
      } else {
        geom = generateNucleus3DGeometry({ ...curProps, xrayMode: curXray, time: t });
      }

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, width, cssHeight);

        const cam = cameraRef.current;
        const drawQueue = [];

        // Project lines
        for (const line of geom.lines) {
          const a = projectPoint3D(line.p1, cam, width, cssHeight);
          const b = projectPoint3D(line.p2, cam, width, cssHeight);
          if (!a.visible || !b.visible) continue;
          const midZ = (a.z + b.z) * 0.5;
          drawQueue.push({
            kind: 'line',
            z: midZ,
            a,
            b,
            color: line.color,
            width: line.width * ((a.scale + b.scale) * 0.5),
            alpha: line.alpha ?? 0.85,
          });
        }

        // Project spheres
        for (const sph of geom.spheres) {
          const p = projectPoint3D(sph.pos, cam, width, cssHeight);
          if (!p.visible) continue;
          drawQueue.push({
            kind: 'sphere',
            z: p.z,
            p,
            r: Math.max(1.8, sph.radius * p.scale),
            color: sph.color,
            alpha: sph.alpha ?? 0.95,
            label: sph.label || null,
            badge: sph.badge || null,
            glow: Boolean(sph.glow),
            ringColor: sph.ringColor || null,
          });
        }

        // Painter's algorithm: back to front (descending zCam)
        drawQueue.sort((u, v) => v.z - u.z);

        for (const item of drawQueue) {
          if (item.kind === 'line') {
            ctx.save();
            ctx.globalAlpha = item.alpha;
            ctx.strokeStyle = item.color;
            ctx.lineWidth = Math.max(1, item.width);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(item.a.x, item.a.y);
            ctx.lineTo(item.b.x, item.b.y);
            ctx.stroke();
            ctx.restore();
          } else {
            const { p, r, color, alpha, glow, ringColor, label, badge } = item;
            ctx.save();
            ctx.globalAlpha = alpha;

            if (glow) {
              const halo = ctx.createRadialGradient(p.x, p.y, r * 0.3, p.x, p.y, r * 2.1);
              halo.addColorStop(0, `${color}66`);
              halo.addColorStop(1, `${color}00`);
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(p.x, p.y, r * 2.1, 0, Math.PI * 2);
              ctx.fill();
            }

            // Volumetric sphere shading
            const grad = ctx.createRadialGradient(
              p.x - r * 0.32,
              p.y - r * 0.32,
              r * 0.12,
              p.x,
              p.y,
              r
            );
            grad.addColorStop(0, '#FFFFFF');
            grad.addColorStop(0.28, color);
            grad.addColorStop(1, '#091116');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            ctx.fill();

            if (ringColor) {
              ctx.strokeStyle = ringColor;
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.arc(p.x, p.y, r + 3.2, 0, Math.PI * 2);
              ctx.stroke();
            }

            if (badge && p.scale > 0.7) {
              ctx.fillStyle = '#FCFBF7';
              ctx.font = '700 10px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(badge, p.x, p.y + 0.5);
            }

            if (label && p.scale > 0.72) {
              ctx.fillStyle = 'rgba(245, 242, 234, 0.92)';
              ctx.font = '600 10.5px "JetBrains Mono", monospace';
              ctx.textAlign = 'center';
              ctx.fillText(label, p.x, p.y + r + 12);
            }
            ctx.restore();
          }
        }

        // Update interactive hit-test coordinates
        projectedTargetsRef.current = geom.targets.map((tgt) => {
          const proj = projectPoint3D(tgt.pos, cam, width, cssHeight);
          return { ...tgt, ...proj };
        });
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    rafId = requestAnimationFrame(drawFrame);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [height]);

  function getPointerLocal(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  function handlePointerDown(e) {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e) {
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      if (Math.hypot(e.clientX - dragRef.current.startX, e.clientY - dragRef.current.startY) > 5) {
        dragRef.current.moved = true;
      }
      cameraRef.current.yaw += dx * 0.0085;
      cameraRef.current.pitch = Math.max(
        -1.2,
        Math.min(1.2, cameraRef.current.pitch + dy * 0.007)
      );
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    } else {
      const { x, y } = getPointerLocal(e);
      const hit = pickNearest3DTarget(projectedTargetsRef.current, x, y, 26);
      setHoveredTarget(hit);
    }
  }

  function handlePointerUp(e) {
    const wasMoved = dragRef.current.moved;
    dragRef.current.active = false;
    if (!wasMoved) {
      const { x, y } = getPointerLocal(e);
      const hit = pickNearest3DTarget(projectedTargetsRef.current, x, y, 28);
      if (hit && onSelectTarget) {
        onSelectTarget(hit);
      }
    }
  }

  function adjustZoom(delta) {
    cameraRef.current.zoom = Math.max(0.68, Math.min(1.75, cameraRef.current.zoom + delta));
  }

  function resetCamera() {
    cameraRef.current = createCamera({ yaw: 0.35, pitch: 0.2, zoom: 1.0, fov: 560 });
  }

  return (
    <div
      ref={containerRef}
      className="stage-3d-viewport"
      style={{ height: `${height}px` }}
    >
      <canvas
        ref={canvasRef}
        className="stage-3d-canvas"
        style={{ cursor: hoveredTarget ? 'pointer' : 'grab' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          dragRef.current.active = false;
          setHoveredTarget(null);
        }}
        role="img"
        aria-label={`Interactive 3D biological scene: ${scaleBadge}`}
      />

      {/* Top HUD */}
      <div className="stage-hud-top">
        <div className="stage-hud-badge-group">
          <span className="stage-scale-pill">{scaleBadge}</span>
          <span className="stage-hint-text">{hintText}</span>
        </div>

        <div className="stage-hud-controls">
          {onToggleXray && (
            <button
              id="xray-toggle-btn"
              type="button"
              className={`hud-btn ${xrayMode ? 'is-xray-active' : ''}`}
              onClick={onToggleXray}
            >
              {xrayMode ? 'Knowledge X-Ray: ON' : 'Knowledge X-Ray: OFF'}
            </button>
          )}
          <button
            id="orbit-toggle-btn"
            type="button"
            className="hud-btn"
            onClick={() => setAutoOrbit((v) => !v)}
          >
            {autoOrbit ? 'Pause Orbit' : 'Resume Orbit'}
          </button>
          <button
            id="zoom-in-btn"
            type="button"
            className="hud-btn"
            onClick={() => adjustZoom(0.16)}
            aria-label="Zoom in 3D view"
          >
            +
          </button>
          <button
            id="zoom-out-btn"
            type="button"
            className="hud-btn"
            onClick={() => adjustZoom(-0.16)}
            aria-label="Zoom out 3D view"
          >
            −
          </button>
          <button
            id="reset-camera-btn"
            type="button"
            className="hud-btn"
            onClick={resetCamera}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Hover Tooltip HUD */}
      {hoveredTarget && (
        <div className="stage-hover-card" role="status">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
            <span
              style={{
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                background: PALETTE_3D[hoveredTarget.tier] || PALETTE_3D.ivory,
                display: 'inline-block',
              }}
            />
            <strong>{hoveredTarget.title}</strong>
          </div>
          <div style={{ fontSize: '0.78rem', opacity: 0.86 }}>{hoveredTarget.subtitle}</div>
        </div>
      )}

      {/* Bottom Epistemic X-Ray Legend */}
      {xrayMode && (
        <div className="stage-xray-legend">
          <span>
            <i style={{ background: PALETTE_3D.verified }} /> Tier 1 Verified (3.2%)
          </span>
          <span>
            <i style={{ background: PALETTE_3D.correlated }} /> Tier 2 Correlated (11.8%)
          </span>
          <span>
            <i style={{ background: PALETTE_3D.debated }} /> Tier 3 Debated (65%)
          </span>
          <span>
            <i style={{ background: PALETTE_3D.unknown }} /> Tier 4 Unknown / VUS (20%)
          </span>
        </div>
      )}
    </div>
  );
}
