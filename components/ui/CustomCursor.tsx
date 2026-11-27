"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";

// Custom cursor: a crisp accent dot that tracks the pointer exactly, plus a ring that trails
// behind on a spring. The ring grows over interactive elements and shows a label for any
// element with data-cursor="Play" (or any text). Desktop / fine pointers only.
export function CustomCursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const spring = reduce ? { stiffness: 2000, damping: 100 } : { stiffness: 380, damping: 32, mass: 0.6 };
  const ringX = useSpring(x, spring);
  const ringY = useSpring(y, spring);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = e.target as Element | null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor ?? null);
      setHovering(!!target?.closest("a, button, [role='tab'], [data-cursor]"));
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const isPlay = label === "Play";
  const ringSize = isPlay ? 40 : label ? 88 : hovering ? 56 : 34;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[200]" style={{ opacity: visible ? 1 : 0 }}>
      {/* Trailing ring */}
      <motion.div
        className={`absolute left-0 top-0 grid place-items-center rounded-full border ${isPlay ? "shadow-[0_0_12px_var(--accent-deep)]" : ""}`}
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: pressed ? 0.85 : 1,
          borderColor: hovering ? "var(--accent)" : "rgba(238,246,244,0.45)",
          backgroundColor: isPlay ? "var(--bg)" : label ? "var(--accent)" : hovering ? "rgba(29,162,126,0.15)" : "rgba(0,0,0,0)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <AnimatePresence>
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className={isPlay ? "flex flex-col items-center gap-0.5 font-mono text-[8px] font-semibold uppercase leading-none tracking-wider text-text" : "font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-bg"}
            >
              {isPlay && <Play size={11} className="fill-accent text-accent" />}
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Exact dot */}
      <motion.div
        className="absolute left-0 top-0 size-1.5 rounded-full bg-accent"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
