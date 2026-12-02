"use client";

import { useEffect, useRef } from "react";

/**
 * Animated underwater caustics: the shifting net of sunlight you see on a reef floor.
 * Rendered with a single fragment shader (ogl, ~10 KB) on a low-resolution canvas,
 * blended softly over the hero photo.
 *
 * Cost controls: desktop/tablet with a fine pointer only, skipped for reduced motion,
 * started after the page has loaded and the browser is idle, rendered at reduced
 * resolution, capped at ~30 fps, and paused when off-screen or the tab is hidden.
 */

const vertex = /* glsl */ `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Classic iterative caustic pattern, tinted lagoon-cyan, fading toward the bottom.
const fragment = /* glsl */ `
  precision mediump float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    uv.x *= uResolution.x / uResolution.y;
    float t = uTime * 0.22 + 23.0;

    vec2 p = mod(uv * 6.2831 * 1.15, 6.2831) - 250.0;
    vec2 i = p;
    float c = 1.0;
    const float inten = 0.0055;
    for (int n = 0; n < 4; n++) {
      float tn = t * (1.0 - (3.5 / float(n + 1)));
      i = p + vec2(cos(tn - i.x) + sin(tn + i.y), sin(tn - i.y) + cos(tn + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + tn) / inten), p.y / (cos(i.y + tn) / inten)));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    float light = pow(abs(c), 8.0);

    // Strongest near the surface (top), gone by the bottom where the text sits.
    float depthFade = smoothstep(0.05, 0.95, vUv.y);
    vec3 tint = vec3(0.55, 0.92, 1.0);
    float a = clamp(light * uIntensity * depthFade, 0.0, 0.55);
    gl_FragColor = vec4(tint * a, a);
  }
`;

export function Caustics({ intensity = 0.55, className = "" }: { intensity?: number; className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const ok =
      window.matchMedia("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches &&
      !(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!ok) return;

    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const { Renderer, Program, Mesh, Triangle } = await import("ogl");
      if (disposed) return;

      let renderer: InstanceType<typeof Renderer>;
      try {
        renderer = new Renderer({ alpha: true, premultipliedAlpha: true, dpr: 1, antialias: false });
      } catch {
        return; // No WebGL: the photo alone is fine.
      }
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      const canvas = gl.canvas as HTMLCanvasElement;
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.6s ease;mix-blend-mode:screen";
      host.appendChild(canvas);

      const program = new Program(gl, {
        vertex,
        fragment,
        transparent: true,
        uniforms: { uTime: { value: 0 }, uResolution: { value: [1, 1] }, uIntensity: { value: intensity } },
      });
      const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

      // Render at ~half resolution; the pattern is soft, so it upscales cleanly.
      const resize = () => {
        const w = Math.max(1, Math.round(host.clientWidth * 0.5));
        const h = Math.max(1, Math.round(host.clientHeight * 0.5));
        renderer.setSize(w, h);
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        program.uniforms.uResolution.value = [w, h];
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      let raf = 0;
      let last = 0;
      let visible = true;
      const t0 = performance.now();
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (now - last < 33) return; // ~30 fps is plenty for slow water light.
        last = now;
        program.uniforms.uTime.value = (now - t0) / 1000;
        renderer.render({ scene: mesh });
      };
      const play = () => {
        if (!raf && visible && document.visibilityState === "visible") raf = requestAnimationFrame(frame);
      };
      const pause = () => {
        cancelAnimationFrame(raf);
        raf = 0;
      };

      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) play();
        else pause();
      });
      io.observe(host);
      const onVisibility = () => (document.visibilityState === "visible" ? play() : pause());
      document.addEventListener("visibilitychange", onVisibility);

      play();
      requestAnimationFrame(() => (canvas.style.opacity = "1"));

      cleanup = () => {
        pause();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        canvas.remove();
      };
    };

    // Wait for load + idle so the shader never competes with the hero image (LCP).
    let idle: number | undefined;
    const kick = () => {
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(() => void start(), { timeout: 2000 });
      else idle = setTimeout(() => void start(), 800) as unknown as number;
    };
    if (document.readyState === "complete") kick();
    else window.addEventListener("load", kick, { once: true });

    return () => {
      disposed = true;
      window.removeEventListener("load", kick);
      if (idle !== undefined) {
        if ("cancelIdleCallback" in window) window.cancelIdleCallback(idle);
        clearTimeout(idle);
      }
      cleanup();
    };
  }, [intensity]);

  return <div ref={hostRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`} />;
}
