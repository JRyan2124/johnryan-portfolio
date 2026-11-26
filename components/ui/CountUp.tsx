"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = { to: number; from?: number; duration?: number; className?: string; pad?: number; startOnView?: boolean };

// Number that counts toward `to`. Re-animates whenever `to` changes (used by the timeline year).
export function CountUp({ to, from = 0, duration = 1.4, className, pad = 0, startOnView = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const value = useMotionValue(from);
  const text = useTransform(value, (v) => String(Math.round(v)).padStart(pad, "0"));

  useEffect(() => {
    if (startOnView && !inView) return;
    if (reduce) {
      value.set(to);
      return;
    }
    const controls = animate(value, to, { duration, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [to, inView, reduce, duration, startOnView, value]);

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
