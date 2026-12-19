import { useCallback, useEffect, useRef, useState } from 'react';
import './LiquidVerticalDeck.css';

const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// Horizontal WebGL2 liquid-glass lens wipe faithful to LiquidDrag's exact shader math:
// direction > 0 (scroll down / next) sweeps RIGHT -> LEFT
// direction < 0 (scroll up / prev) sweeps LEFT -> RIGHT
const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform vec3 fromColor;
uniform vec3 toColor;
uniform float progress;
uniform float direction;
uniform float velocity;

float bell(float x) { return exp(-x * x); }

void main() {
  float amount = smoothstep(0.0, 0.16, min(progress, 1.0 - progress));
  float speed = clamp(velocity, -3.0, 3.0);

  // Horizontal axis matching LiquidDrag:
  // direction > 0 moves right -> left (1.22 -> -0.22)
  // direction < 0 moves left -> right (-0.22 -> 1.22)
  float y = uv.y - 0.5;
  float bow = bell(y * 3.45);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.017;
  float edge = direction > 0.0
    ? (1.22 - 1.44 * progress)
    : (-0.22 + 1.44 * progress);
  edge += amount * (curl + 0.035 * speed - 0.185 * tanh(speed * 0.62) * bow);

  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.16 * bow;
  float x = d / w;

  float lens = bell(x * (14.0 + 2.0 * bow));
  float band = bell(x * 5.2);
  float ridge = x + 0.023 * cos(uv.y * 6.28) + 0.008 + 0.008 * sin(uv.y * 14.0);

  // Specular highlights & chromatic dispersion along the vertical glass crest
  float glint = smoothstep(-1.25, 1.25, speed);
  float gleam = 0.24 * bell(ridge * 58.0) + 0.11 * bell(ridge * 30.0);
  gleam += mix(0.23, 0.035, glint) * bell((ridge + 0.083) * 84.0);
  gleam += mix(0.052, 0.223, glint) * bell((ridge - 0.134) * 86.0);
  gleam += 0.075 * bell((ridge - 0.207) * 50.0) + 0.061 * bell((ridge + 0.174) * 42.0);

  // Blend incoming/outgoing pastel page tints across the curved glass lens
  float mixSide = direction > 0.0 ? smoothstep(-0.18, 0.18, x) : smoothstep(-0.18, 0.18, -x);
  vec3 tint = mix(fromColor, toColor, mixSide);
  vec3 glassColor = tint + amount * (gleam * (1.0 - tint * 0.52) + 0.12 * band * (1.0 - tint));

  // Subtle horizontal RGB prism fringe on the crest edge
  glassColor.r += 0.05 * bell((ridge + 0.055) * 46.0) * amount;
  glassColor.b += 0.07 * bell((ridge - 0.055) * 46.0) * amount;

  float envelope = smoothstep(0.0, 0.12, progress) * smoothstep(1.0, 0.88, progress);
  float coreMask = smoothstep(0.38, 0.02, abs(x));
  float alpha = clamp((coreMask * 0.96 + gleam * 0.42 + lens * 0.12) * envelope, 0.0, 0.98);

  fragColor = vec4(glassColor * alpha, alpha);
}`;

function makeProgram(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  gl.useProgram(program);
  return program;
}

function hexToRgb(hex) {
  const clean = (hex || '#f8fafc').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0.95, 0.97, 0.99];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

/**
 * Reusable full-screen vertical liquid-glass page deck.
 * Supports mouse wheel, touch swipe, keyboard Arrow/Page keys, side rail dots,
 * and programmatic `controlRef.current.goTo(index)`.
 */
const WHEEL_THRESHOLD = 320;
const EDGE_PAUSE_MS = 450;
const POST_TRANSITION_LOCK_MS = 420;

export default function LiquidVerticalDeck({
  pages = [],
  activeIndex = 0,
  onIndexChange,
  controlRef,
  duration = 920,
  showRail = true,
  showCounter = true,
  disabled = false,
}) {
  const pageRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef({
    animating: false,
    lockUntil: 0,
    edgeReachedAt: 0,
    edgeSide: null, // 'top' | 'bottom' | null
    frame: 0,
    wheelAccum: 0,
    wheelResetTimer: null,
    touchStartY: null,
    touchStartX: null,
    activeIndex,
  });
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [lastDir, setLastDir] = useState(1);
  const [edgeHint, setEdgeHint] = useState(null); // { dir: 1 | -1, progress: 0..1 }

  const count = pages.length;

  useEffect(() => {
    stateRef.current.activeIndex = activeIndex;
  }, [activeIndex]);

  const runTransition = useCallback(
    (targetIndex, customDirection) => {
      if (!count) return;
      const clamped = Math.max(0, Math.min(count - 1, targetIndex));
      const currentIdx = stateRef.current.activeIndex;
      if (clamped === currentIdx || stateRef.current.animating) return;

      const direction = customDirection ?? (clamped > currentIdx ? 1 : -1);
      const fromBg = pages[currentIdx]?.background || '#f8fafc';
      const toBg = pages[clamped]?.background || '#f8fafc';

      const applySwap = () => {
        stateRef.current.activeIndex = clamped;
        stateRef.current.wheelAccum = 0;
        stateRef.current.edgeSide = null;
        stateRef.current.edgeReachedAt = 0;
        setEdgeHint(null);
        setLastDir(direction);
        onIndexChange?.(clamped);
        if (pageRef.current) {
          pageRef.current.scrollTop = 0;
        }
      };

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const canvas = canvasRef.current;
      if (reduced || !canvas) {
        applySwap();
        return;
      }

      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        depth: false,
        premultipliedAlpha: true,
      });
      if (!gl) {
        applySwap();
        return;
      }

      const program = makeProgram(gl);
      if (!program) {
        applySwap();
        return;
      }

      stateRef.current.animating = true;
      setOverlayVisible(true);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      const uFrom = gl.getUniformLocation(program, 'fromColor');
      const uTo = gl.getUniformLocation(program, 'toColor');
      const uProgress = gl.getUniformLocation(program, 'progress');
      const uDirection = gl.getUniformLocation(program, 'direction');
      const uVelocity = gl.getUniformLocation(program, 'velocity');

      gl.uniform3fv(uFrom, hexToRgb(fromBg));
      gl.uniform3fv(uTo, hexToRgb(toBg));
      gl.uniform1f(uDirection, direction);

      const start = performance.now();
      let swapped = false;

      const step = (now) => {
        const raw = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        const speed = Math.sin(raw * Math.PI) * 2.1 * direction;

        if (!swapped && raw >= 0.45) {
          swapped = true;
          applySwap();
        }

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uProgress, eased);
        gl.uniform1f(uVelocity, speed);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (raw < 1) {
          stateRef.current.frame = requestAnimationFrame(step);
        } else {
          stateRef.current.frame = 0;
          stateRef.current.animating = false;
          stateRef.current.lockUntil = performance.now() + POST_TRANSITION_LOCK_MS;
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.deleteProgram(program);
          setOverlayVisible(false);
        }
      };

      stateRef.current.frame = requestAnimationFrame(step);
    },
    [count, duration, onIndexChange, pages]
  );

  // Expose imperative API
  useEffect(() => {
    const api = {
      goTo: (idx, dir) => runTransition(idx, dir),
      next: () => runTransition(stateRef.current.activeIndex + 1, 1),
      prev: () => runTransition(stateRef.current.activeIndex - 1, -1),
    };
    if (controlRef) controlRef.current = api;
    return () => {
      if (controlRef) controlRef.current = null;
    };
  }, [controlRef, runTransition]);

  // Cleanup animation frame on unmount
  useEffect(() => {
    const st = stateRef.current;
    return () => {
      if (st.frame) cancelAnimationFrame(st.frame);
      if (st.wheelResetTimer) clearTimeout(st.wheelResetTimer);
    };
  }, []);

  // Vertical Wheel + Touch + Keyboard listeners
  useEffect(() => {
    if (disabled || !count) return;

    const isModalOpen = () => Boolean(document.querySelector('[role="dialog"]'));
    const isTypingTarget = (target) => {
      if (!target) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    };

    const atTop = (el) => el.scrollTop <= 4;
    const atBottom = (el) => el.scrollTop + el.clientHeight >= el.scrollHeight - 4;

    const resetWheel = () => {
      stateRef.current.wheelAccum = 0;
      setEdgeHint(null);
    };

    const handleWheel = (e) => {
      if (isModalOpen() || stateRef.current.animating) return;
      if (performance.now() < stateRef.current.lockUntil) return;
      const el = pageRef.current;
      if (!el) return;

      const isHorizontalWheel = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = isHorizontalWheel ? e.deltaX : e.deltaY;
      if (delta === 0) return;

      const now = performance.now();
      const goingNext = delta > 0 && (isHorizontalWheel || atBottom(el)) && stateRef.current.activeIndex < count - 1;
      const goingPrev = delta < 0 && (isHorizontalWheel || atTop(el)) && stateRef.current.activeIndex > 0;

      if (!goingNext && !goingPrev) {
        stateRef.current.edgeSide = null;
        stateRef.current.edgeReachedAt = 0;
        resetWheel();
        return;
      }

      // Require a deliberate pause at the page edge so fast momentum scrolling lets users read bottom content
      const side = goingNext ? 'bottom' : 'top';
      if (!isHorizontalWheel && stateRef.current.edgeSide !== side) {
        stateRef.current.edgeSide = side;
        stateRef.current.edgeReachedAt = now;
        stateRef.current.wheelAccum = 0;
        return;
      }
      if (!isHorizontalWheel && now - stateRef.current.edgeReachedAt < EDGE_PAUSE_MS) {
        return;
      }

      e.preventDefault();

      // Reset accumulation if direction flips
      if ((goingNext && stateRef.current.wheelAccum < 0) || (goingPrev && stateRef.current.wheelAccum > 0)) {
        stateRef.current.wheelAccum = 0;
      }

      // Clamp single huge wheel ticks so users always get comfortable reading resistance
      const clampedStep = Math.sign(delta) * Math.min(Math.abs(delta), 110);
      stateRef.current.wheelAccum += clampedStep;
      const progress = Math.min(1, Math.abs(stateRef.current.wheelAccum) / WHEEL_THRESHOLD);
      setEdgeHint({ dir: goingNext ? 1 : -1, progress });

      clearTimeout(stateRef.current.wheelResetTimer);
      stateRef.current.wheelResetTimer = setTimeout(resetWheel, 600);

      if (Math.abs(stateRef.current.wheelAccum) >= WHEEL_THRESHOLD) {
        resetWheel();
        stateRef.current.edgeSide = null;
        stateRef.current.edgeReachedAt = 0;
        runTransition(stateRef.current.activeIndex + (goingNext ? 1 : -1), goingNext ? 1 : -1);
      }
    };

    const handleTouchStart = (e) => {
      if (isModalOpen() || stateRef.current.animating) return;
      if (e.touches.length !== 1) return;
      stateRef.current.touchStartY = e.touches[0].clientY;
      stateRef.current.touchStartX = e.touches[0].clientX;
    };

    const handleTouchEnd = (e) => {
      if (isModalOpen() || stateRef.current.animating) return;
      if (stateRef.current.touchStartY === null) return;
      const endY = e.changedTouches[0]?.clientY ?? stateRef.current.touchStartY;
      const endX = e.changedTouches[0]?.clientX ?? stateRef.current.touchStartX;
      const dy = stateRef.current.touchStartY - endY;
      const dx = stateRef.current.touchStartX - endX;
      stateRef.current.touchStartY = null;
      stateRef.current.touchStartX = null;

      const el = pageRef.current;
      if (!el) return;

      if (Math.abs(dy) >= Math.abs(dx)) {
        if (Math.abs(dy) < 55) return;
        if (dy > 0 && atBottom(el) && stateRef.current.activeIndex < count - 1) {
          runTransition(stateRef.current.activeIndex + 1, 1);
        } else if (dy < 0 && atTop(el) && stateRef.current.activeIndex > 0) {
          runTransition(stateRef.current.activeIndex - 1, -1);
        }
      } else {
        if (Math.abs(dx) < 55) return;
        if (dx > 0 && stateRef.current.activeIndex < count - 1) {
          runTransition(stateRef.current.activeIndex + 1, 1);
        } else if (dx < 0 && stateRef.current.activeIndex > 0) {
          runTransition(stateRef.current.activeIndex - 1, -1);
        }
      }
    };

    const handleKeyDown = (e) => {
      if (isModalOpen() || isTypingTarget(e.target) || stateRef.current.animating) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const el = pageRef.current;
      if (!el) return;

      if (e.key === 'PageDown' || e.key === 'ArrowRight' || (e.key === 'ArrowDown' && atBottom(el))) {
        if (stateRef.current.activeIndex < count - 1) {
          e.preventDefault();
          runTransition(stateRef.current.activeIndex + 1, 1);
        }
      } else if (e.key === 'PageUp' || e.key === 'ArrowLeft' || (e.key === 'ArrowUp' && atTop(el))) {
        if (stateRef.current.activeIndex > 0) {
          e.preventDefault();
          runTransition(stateRef.current.activeIndex - 1, -1);
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [count, disabled, runTransition]);

  const handleDotClick = useCallback(
    (e) => {
      const idx = Number(e.currentTarget.dataset.index);
      runTransition(idx);
    },
    [runTransition]
  );

  if (!count) return null;
  const current = pages[activeIndex] || pages[0];

  return (
    <div
      className="liquid-deck"
      style={{
        background: current.background || '#f8fafc',
        transition: 'background-color 300ms ease',
      }}
    >
      {/* Subtle radial top highlight mimicking LiquidDrag's sunlit pastel canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 24%, rgba(255, 255, 255, 0.72), transparent 68%)',
        }}
      />

      {/* Active full-screen page */}
      <div
        ref={pageRef}
        key={current.id}
        className={`liquid-deck__page relative z-10 ${
          lastDir > 0 ? 'liquid-deck__page--next' : 'liquid-deck__page--prev'
        }`}
        aria-label={current.label}
      >
        <div className="liquid-deck__inner">{current.content}</div>
      </div>

      {/* Vertical WebGL2 liquid-glass transition canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="liquid-deck__canvas"
        style={{ display: overlayVisible ? 'block' : 'none' }}
      />

      {/* Vertical page navigation rail */}
      {showRail && count > 1 && (
        <nav className="liquid-deck__rail" aria-label="Page progress navigation">
          {pages.map((page, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={page.id}
                type="button"
                data-index={idx}
                onClick={handleDotClick}
                className="liquid-deck__dot-btn"
                aria-label={`Go to ${page.label}`}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className="liquid-deck__dot-label">{page.label}</span>
                <span
                  className={`liquid-deck__dot ${isActive ? 'liquid-deck__dot--active' : ''}`}
                />
              </button>
            );
          })}
        </nav>
      )}

      {/* Scroll resistance progress indicator */}
      {edgeHint && (
        <div
          className={`liquid-deck__edge-indicator ${
            edgeHint.dir > 0
              ? 'liquid-deck__edge-indicator--bottom'
              : 'liquid-deck__edge-indicator--top'
          }`}
          aria-hidden="true"
        >
          <span className="liquid-deck__edge-label">
            {edgeHint.dir > 0
              ? `Keep scrolling → ${pages[activeIndex + 1]?.label || 'Next'}`
              : `← ${pages[activeIndex - 1]?.label || 'Previous'} · Keep scrolling`}
          </span>
          <div className="liquid-deck__edge-track">
            <div
              className="liquid-deck__edge-fill"
              style={{ width: `${Math.round(edgeHint.progress * 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Minimal page counter */}
      {showCounter && count > 1 && (
        <div className="liquid-deck__hint" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} · {current.label}
        </div>
      )}
    </div>
  );
}
