"use client";

import { type RefObject, useEffect, useRef } from "react";

type Props = {
  src: string;
  pointerRegion: RefObject<HTMLElement | null>;
  className?: string;
  onHoverChange?: (hovering: boolean) => void;
};

// Echo lens: a small circle follows the cursor and shows the robot layer underneath, trailed by
// a "tail" of fading echo circles at the cursor's recent positions. Fades back to the photo
// shortly after the cursor stops or leaves.
const ECHO_MS = 650; // how long an echo lingers
const SAMPLE_MS = 45; // spacing between echoes (bigger = more separated "echo" circles)

export function ScratchReveal({ src, pointerRegion, className, onHoverChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverCb = useRef(onHoverChange);
  hoverCb.current = onHoverChange;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const region = pointerRegion.current;
    if (!canvas || !ctx || !region) return;

    const img = new Image();
    img.src = src;
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d")!;

    let w = 0, h = 0;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width * dpr));
      h = Math.max(1, Math.round(r.height * dpr));
      canvas.width = mask.width = w;
      canvas.height = mask.height = h;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let pointer: { x: number; y: number } | null = null;
    const echoes: { x: number; y: number; t: number }[] = [];
    let lastSample = 0;
    let running = false; // still drawing (cursor present or echoes fading)
    let hovering = false;

    const circle = (x: number, y: number, radius: number, alpha: number) => {
      const g = mctx.createRadialGradient(x, y, radius * 0.45, x, y, radius);
      g.addColorStop(0, `rgba(255,255,255,${alpha})`);
      g.addColorStop(1, "rgba(255,255,255,0)");
      mctx.fillStyle = g;
      mctx.beginPath();
      mctx.arc(x, y, radius, 0, Math.PI * 2);
      mctx.fill();
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX >= r.right || e.clientY < r.top || e.clientY >= r.bottom) {
        onLeave();
        return;
      }
      pointer = { x: ((e.clientX - r.left) / r.width) * w, y: ((e.clientY - r.top) / r.height) * h };
      const now = performance.now();
      if (now - lastSample > SAMPLE_MS) {
        echoes.push({ ...pointer, t: now });
        lastSample = now;
      }
      running = true;
      if (!hovering) {
        hovering = true;
        hoverCb.current?.(true);
      }
    };
    const onLeave = () => {
      pointer = null;
      if (hovering) {
        hovering = false;
        hoverCb.current?.(false);
      }
    };
    region.addEventListener("pointermove", onMove);
    region.addEventListener("pointerdown", onMove);
    region.addEventListener("pointerleave", onLeave);
    region.addEventListener("pointercancel", onLeave);

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!running) return;
      const now = performance.now();
      while (echoes.length && now - echoes[0].t > ECHO_MS) echoes.shift();

      const base = w * 0.075;
      mctx.clearRect(0, 0, w, h);
      // Tail: older echoes are smaller and fainter.
      for (const e of echoes) {
        const life = 1 - (now - e.t) / ECHO_MS; // 1 → 0
        circle(e.x, e.y, base * (0.45 + 0.5 * life), 0.85 * life * life);
      }
      // Head: the lens at the cursor.
      if (pointer) circle(pointer.x, pointer.y, base, 1);

      ctx.clearRect(0, 0, w, h);
      if (img.complete && img.naturalWidth) {
        ctx.drawImage(img, 0, 0, w, h);
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(mask, 0, 0);
        ctx.globalCompositeOperation = "source-over";
      }

      if (!pointer && echoes.length === 0) {
        ctx.clearRect(0, 0, w, h);
        running = false;
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      region.removeEventListener("pointermove", onMove);
      region.removeEventListener("pointerdown", onMove);
      region.removeEventListener("pointerleave", onLeave);
      region.removeEventListener("pointercancel", onLeave);
    };
  }, [src, pointerRegion]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden
        className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ""}`}
      />
      {/* Preload so the first hover isn't empty */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" aria-hidden className="hidden" />
    </>
  );
}
