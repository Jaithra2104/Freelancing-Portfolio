import { useEffect, useRef, useState } from 'react';

const vertex = `#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = vec2(p.x, 1.0 - p.y);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 fragColor;
uniform vec3 tintColor;
uniform float progress;
uniform float direction;

float bell(float x) { return exp(-x * x); }

void main() {
  float p = direction > 0.0 ? progress : (1.0 - progress);
  float amount = smoothstep(0.0, 0.16, min(progress, 1.0 - progress));
  float y = uv.y - 0.5;
  float bow = bell(y * 3.1);
  float curl = cos(uv.y * 6.28 - 0.45) * 0.02;
  float edge = 1.25 - 1.5 * p + amount * (curl - 0.09 * bow * direction);
  float d = uv.x - edge;
  float w = 1.0 + 0.08 * sin(uv.y * 5.4 - progress * 4.0) - 0.15 * bow;
  float x = d / w;

  float band = bell(x * 5.4);
  float lens = bell(x * 13.0);
  float ridge = x + 0.02 * cos(uv.y * 6.28) + 0.008 * sin(uv.y * 14.0);

  // Subtle chromatic dispersion across the liquid glass crest
  float gleam = 0.28 * bell(ridge * 52.0) + 0.14 * bell(ridge * 24.0);
  float rTint = tintColor.r + 0.12 * bell((ridge + 0.06) * 40.0);
  float gTint = tintColor.g + 0.08 * bell(ridge * 38.0);
  float bTint = tintColor.b + 0.16 * bell((ridge - 0.06) * 40.0);

  vec3 glassColor = mix(vec3(rTint, gTint, bTint), vec3(1.0), gleam * 0.85);
  float cover = smoothstep(0.32, 0.0, abs(x)) * 0.94 + 0.08 * lens;
  float alpha = clamp(cover * amount + gleam * amount * 0.35, 0.0, 0.96);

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
  const clean = (hex || '#dce7f5').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

/**
 * Full-viewport WebGL2 liquid-glass wipe overlay inspired by LiquidDrag.
 * Pass `triggerRef` to call `triggerRef.current.run(onMidpoint, { color, direction })`.
 */
export default function LiquidPageTransition({ triggerRef }) {
  const canvasRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const state = { frame: 0, running: false };

    function run(onMidpoint, opts = {}) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const canvas = canvasRef.current;
      if (reduced || !canvas) {
        onMidpoint?.();
        return;
      }

      const gl = canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        depth: false,
        premultipliedAlpha: true,
      });
      if (!gl) {
        onMidpoint?.();
        return;
      }

      const program = makeProgram(gl);
      if (!program) {
        onMidpoint?.();
        return;
      }

      if (state.frame) cancelAnimationFrame(state.frame);
      state.running = true;
      setActive(true);

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      const uTint = gl.getUniformLocation(program, 'tintColor');
      const uProgress = gl.getUniformLocation(program, 'progress');
      const uDirection = gl.getUniformLocation(program, 'direction');
      const rgb = hexToRgb(opts.color || '#dbeafe');
      const duration = opts.duration ?? 680;
      const direction = opts.direction ?? 1;
      const start = performance.now();
      let swapped = false;

      gl.uniform3fv(uTint, rgb);
      gl.uniform1f(uDirection, direction);

      const step = (now) => {
        const raw = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;

        if (!swapped && raw >= 0.46) {
          swapped = true;
          onMidpoint?.();
        }

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uProgress, eased);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        if (raw < 1) {
          state.frame = requestAnimationFrame(step);
        } else {
          state.frame = 0;
          state.running = false;
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.deleteProgram(program);
          setActive(false);
        }
      };

      state.frame = requestAnimationFrame(step);
    }

    if (triggerRef) triggerRef.current = { run };
    return () => {
      if (state.frame) cancelAnimationFrame(state.frame);
      if (triggerRef) triggerRef.current = null;
    };
  }, [triggerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[180]"
      style={{ display: active ? 'block' : 'none' }}
    />
  );
}
