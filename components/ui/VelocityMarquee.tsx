"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

// One endless row of words. Drifts on its own; scrolling speeds it up, flips its direction to
// follow the scroll, and skews it slightly for a sense of motion.
function Row({ words, baseVelocity, outline }: { words: string[]; baseVelocity: number; outline?: boolean }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-2000, 0, 2000], [-1.2, 0, 1.2], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], reduce ? [0, 0] : [3, -3]);
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const content = words.map((w) => (
    <span key={w} className="flex items-center gap-5 pr-5 md:gap-6 md:pr-6">
      <span className={outline ? "text-transparent [-webkit-text-stroke:1px_rgba(242,242,242,0.4)]" : "text-text"}>
        {w}
      </span>
      <span className="text-[0.6em] text-accent">✦</span>
    </span>
  ));

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex font-display text-3xl uppercase md:text-5xl" style={{ x, skewX: skew }}>
        {/* Four copies so the wrap range (-25% → -50%) always has text on screen */}
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="flex">
            {content}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee({ words }: { words: string[] }) {
  const half = Math.ceil(words.length / 2);
  return (
    <div aria-hidden className="relative border-y border-white/10 bg-surface/60 py-4 backdrop-blur-sm max-md:-rotate-2 md:py-5">
      <Row words={words.slice(0, half)} baseVelocity={-0.9} />
      <Row words={words.slice(half)} baseVelocity={0.9} outline />
    </div>
  );
}
