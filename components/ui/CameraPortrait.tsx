"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { useEffect, useRef, useState } from "react";
import { easeOutQuint } from "@/lib/motion";

type Props = { src: string; alt: string; aspect: string; caption: string };

// The About photo, blended into the page instead of sitting on a card:
// breathing emerald glow behind, bottom fading into the background, a light sweep clipped to the
// subject, a camera-viewfinder overlay (corners, REC, running timecode), tilt toward the cursor
// and a little scroll parallax.
export function CameraPortrait({ src, alt, aspect, caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useHydratedReducedMotion();

  // Scroll parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["6%", "-6%"]);

  // Cursor tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 120, damping: 20 });
  const sy = useSpring(py, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(sx, [0, 1], reduce ? [0, 0] : [-7, 7]);
  const rotateX = useTransform(sy, [0, 1], reduce ? [0, 0] : [5, -5]);

  const fade = "linear-gradient(to bottom, black 87%, transparent 100%)";
  const subjectMask = `url(${src})`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, ease: easeOutQuint }}
      className="relative mx-auto w-full max-w-md md:max-w-none"
      style={{ perspective: 1200 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {/* Breathing glow behind the subject */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[45%] -z-10 aspect-square w-[95%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 35%, transparent) 0%, color-mix(in srgb, var(--accent-deep) 45%, transparent) 40%, transparent 70%)" }}
        animate={reduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y, rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
        <div className="relative isolate" style={{ aspectRatio: aspect, maskImage: fade }}>
          <div aria-hidden className="camera-portrait-grid pointer-events-none absolute inset-0" />
          <div aria-hidden className="camera-portrait-orbit pointer-events-none absolute inset-x-[2%] top-[42%] h-[33%] -rotate-[25deg] rounded-[50%]" />
          <div className="absolute inset-y-0 inset-x-[3%]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 768px) 90vw, 40vw"
              className="object-contain saturate-[1.05]"
            />
            {/* Light sweep, clipped to the subject's own shape */}
            {!reduce && (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  maskImage: subjectMask,
                  WebkitMaskImage: subjectMask,
                  maskSize: "contain",
                  WebkitMaskSize: "contain",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskPosition: "center",
                }}
              >
                <motion.span
                  className="absolute inset-y-[-20%] w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-overlay"
                  initial={{ left: "-40%" }}
                  animate={{ left: ["-40%", "130%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 4.5, ease: "easeInOut" }}
                />
              </div>
            )}
          </div>
          <div aria-hidden className="camera-portrait-mist pointer-events-none absolute inset-x-0 bottom-[4%] h-[34%]" />
          <div aria-hidden className="pointer-events-none absolute inset-x-[9%] top-[52%] h-[26%] -rotate-[25deg]">
            <span className="camera-orbit-trail absolute inset-0 rounded-[50%]" />
            <span className="camera-orbit-spark absolute left-0 top-0 size-1.5 rounded-full" />
            <span className="camera-orbit-spark absolute left-0 top-0 size-1 rounded-full" />
          </div>
        </div>

        {/* Viewfinder overlay */}
        <Viewfinder caption={caption} />
      </motion.div>
    </motion.div>
  );
}

function Viewfinder({ caption }: { caption: string }) {
  const reduce = useHydratedReducedMotion();
  const [frames, setFrames] = useState(0);

  // Running timecode at 24 fps (HH:MM:SS:FF)
  useEffect(() => {
    if (reduce) return;
    const start = performance.now();
    const id = setInterval(() => setFrames(Math.floor(((performance.now() - start) / 1000) * 24)), 1000 / 24);
    return () => clearInterval(id);
  }, [reduce]);
  const ff = frames % 24;
  const total = Math.floor(frames / 24);
  const tc = [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60, ff].map((n) => String(n).padStart(2, "0")).join(":");

  const corner = "absolute size-7 border-accent/80";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-[4%] font-mono text-[10px] uppercase tracking-[0.2em] text-text/80">
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-[10%] left-0 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-[10%] right-0 border-b-2 border-r-2`} />

      <span className="glass absolute left-3 top-3 flex items-center gap-1.5 rounded-full px-2.5 py-1">
        <motion.span
          className="size-2 rounded-full bg-[#ff3b30]"
          animate={reduce ? undefined : { opacity: [1, 0.15, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        />
        Rec
      </span>
      <span className="glass absolute right-3 top-3 rounded-full px-2.5 py-1 tabular-nums">{tc}</span>
      <span className="absolute bottom-[12%] left-3">4K · 24 FPS</span>
      <span className="absolute bottom-[12%] right-3 text-accent">{caption}</span>

      {/* Center focus mark */}
      <span className="absolute left-1/2 top-[38%] size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25">
        <span className="absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </span>
    </div>
  );
}
