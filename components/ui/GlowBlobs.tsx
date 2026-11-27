"use client";

import { motion, useReducedMotion } from "framer-motion";

type Blob = { x: string; y: string; size: number; color?: string; delay?: number };

// Slowly drifting blurred light behind glass panels — gives the frosted glass something to blur.
export function GlowBlobs({ blobs }: { blobs: Blob[] }) {
  const reduce = useReducedMotion();
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 hidden overflow-hidden md:block"
      // Fade the top and bottom so the light never shows a hard edge at section boundaries.
      style={{
        maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
      }}
    >
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[110px]"
          style={{
            left: b.x,
            top: b.y,
            width: b.size,
            height: b.size,
            background: b.color ?? "color-mix(in srgb, var(--accent) 35%, transparent)",
          }}
          animate={reduce ? undefined : { x: [0, 60, -40, 0], y: [0, -50, 30, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 18 + i * 4, repeat: Infinity, ease: "easeInOut", delay: b.delay ?? 0 }}
        />
      ))}
    </div>
  );
}
