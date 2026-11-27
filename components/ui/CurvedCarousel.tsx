"use client";

import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { type Video, youtubeThumb, youtubeUrl } from "@/data/profile";

type Props = { items: Video[]; slots?: number };

// Concave 3D ring of video thumbnails, viewed from inside, slowly drifting.
// Pure CSS 3D transforms — no WebGL.
export function CurvedCarousel({ items, slots = 16 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [radius, setRadius] = useState(700);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const angle = useMotionValue(0);
  const ringTransform = useTransform(angle, (a) => `translateZ(${radius * 0.35}px) rotateY(${a}deg)`);

  // Scrolling speeds the drift up a little.
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setRadius(Math.max(320, Math.min(w * 0.62, 1000)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || paused) return;
    const boost = Math.min(Math.abs(scrollVelocity.get()) / 400, 4);
    angle.set(angle.get() - delta * 0.006 * (1 + boost));
  });

  const step = 360 / slots;
  const cardW = radius * 0.36;
  const cardH = cardW * 0.5625;

  return (
    <div
      ref={wrapRef}
      className="relative h-full w-full"
      style={{ perspective: `${radius * 1.5}px` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="absolute left-1/2 top-1/2"
        style={{ transformStyle: "preserve-3d", transform: ringTransform }}
      >
        {Array.from({ length: slots }, (_, i) => {
          const video = items[i % items.length];
          return (
            <a
              key={i}
              href={youtubeUrl(video.youtubeId)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Watch ${video.title} on YouTube`}
              data-cursor="Play"
              tabIndex={i < items.length ? 0 : -1}
              className="group absolute isolate overflow-hidden rounded-md border border-accent/30 bg-surface transition-colors hover:border-accent/70 focus-visible:border-accent/70"
              style={{
                animationDelay: `${-(i * 0.43)}s`,
                width: cardW,
                height: cardH,
                marginLeft: -cardW / 2,
                marginTop: -cardH / 2,
                transform: `rotateY(${i * step}deg) translateZ(${-radius}px)`,
                backfaceVisibility: "hidden",
              }}
            >
              <Image
                src={youtubeThumb(video.youtubeId)}
                alt=""
                fill
                loading="eager"
                sizes="(max-width: 768px) 40vw, 25vw"
                className="object-cover grayscale brightness-75 transition-[filter] duration-500 group-hover:filter-none group-focus-visible:filter-none motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-linear-to-br from-accent via-accent-deep to-accent mix-blend-color transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
              />
              <span
                aria-hidden
                className="carousel-mesh pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-bg/95 to-transparent p-2 font-mono text-[10px] uppercase tracking-[0.15em] text-text opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                {video.title}
              </span>
            </a>
          );
        })}
      </motion.div>
    </div>
  );
}
