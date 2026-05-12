"use client";

import { useEffect, useRef } from "react";

export function DitherField({ enabled = true }: { enabled?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const t0 = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || !enabled;

    function resize() {
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);

    const cell = 7;
    const colors = ["#ff3e7f", "#24e6d0", "#ffc94a", "#ff7a2a"];

    function frame(now: number) {
      if (!c || !ctx) return;
      const t = reduce ? 0 : (now - t0) / 1000;
      const w = c.clientWidth;
      const h = c.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const offX = Math.sin(t * 0.08) * 18;
      const offY = Math.cos(t * 0.06) * 10;
      for (let y = -cell; y < h + cell; y += cell) {
        for (let x = -cell; x < w + cell; x += cell) {
          const n =
            Math.sin((x + offX) * 0.013 + t * 0.4) * Math.cos((y + offY) * 0.017 - t * 0.3) * 0.5 +
            0.5;
          if (n < 0.46) continue;
          const r = 0.7 + (n - 0.46) * 1.5;
          const ci = (Math.floor(n * 4) + Math.floor(t * 0.5)) % colors.length;
          ctx.fillStyle = colors[ci];
          ctx.globalAlpha = 0.14 + n * 0.3;
          ctx.beginPath();
          ctx.arc(x + offX * 0.4, y + offY * 0.4, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (!reduce) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [enabled]);
  return <canvas className="dither-canvas" ref={canvasRef} aria-hidden="true" />;
}
