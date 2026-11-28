"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { useEffect, useState } from "react";
import { easeOutQuint } from "@/lib/motion";

type Props = { words: string[]; interval?: number; className?: string };

// Slot-machine style vertical roll through a list of words.
export function RollingText({ words, interval = 2200, className }: Props) {
  const [index, setIndex] = useState(0);
  const reduce = useHydratedReducedMotion();

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={`relative inline-flex overflow-hidden whitespace-nowrap align-bottom ${className ?? ""}`}>
      {/* Invisible sizer keeps the line height stable */}
      <span className="invisible">{words[index]}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          className="absolute inset-0 whitespace-nowrap"
          initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
          animate={reduce ? { opacity: 1 } : { y: "0%", opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: easeOutQuint }}
          aria-live="polite"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
