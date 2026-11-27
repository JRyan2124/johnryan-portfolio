"use client";

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { easeOutQuint } from "@/lib/motion";

// `ready` flips to true when the intro curtain lifts, so the hero's entrance plays after it.
const IntroContext = createContext({ ready: true });
export const useIntro = () => useContext(IntroContext);

const SEEN_KEY = "jr-intro-seen";

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  // pending: server render / before we know (plain black cover, no flash of the page)
  // play: run the preloader; off: gone (instantly when skipped, with the curtain when played)
  const [mode, setMode] = useState<"pending" | "play" | "off">("pending");
  const initialized = useRef(false);
  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setMode("off");
    setReady(true);
  }, []);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    // Skip the intro for reduced motion, and after it has played once this session.
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setMode("off");
      setReady(true);
    } else {
      // If a mobile browser reloads before the curtain finishes, skip it on the next load.
      if (window.matchMedia("(width < 48rem)").matches) {
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
      }
      setMode("play");
    }
  }, []);

  useEffect(() => {
    if (mode !== "play" || !window.matchMedia("(width < 48rem)").matches) return;
    const timeout = window.setTimeout(finish, 2400);
    return () => window.clearTimeout(timeout);
  }, [finish, mode]);

  return (
    <IntroContext.Provider value={{ ready }}>
      {children}
      {mode === "pending" && <div aria-hidden className="fixed inset-0 z-[300] bg-bg" />}
      <AnimatePresence>{mode === "play" && <Preloader onDone={finish} />}</AnimatePresence>
    </IntroContext.Provider>
  );
}

function Preloader({ onDone }: { onDone: () => void }) {
  const progress = useMotionValue(0);
  const count = useTransform(progress, (v) => String(Math.round(v)).padStart(3, "0"));
  const bar = useTransform(progress, [0, 100], ["0%", "100%"]);

  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    const prev = document.body.style.overflow;
    let doneTimeout: number | undefined;
    document.body.style.overflow = "hidden";
    const controls = animate(progress, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        doneTimeout = window.setTimeout(() => doneRef.current(), 250);
      },
    });
    return () => {
      controls.stop();
      window.clearTimeout(doneTimeout);
      document.body.style.overflow = prev;
    };
  }, [progress]);

  const letters = profile.name.toUpperCase().split("");

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex flex-col justify-between bg-bg p-6 md:p-10"
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
        <span>
          JR<span className="text-accent">.</span> Portfolio
        </span>
        <span>{profile.location}</span>
      </div>

      <div className="text-center">
        <p className="flex justify-center overflow-hidden font-display text-[clamp(3rem,12vw,10rem)] uppercase leading-none">
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.8, ease: easeOutQuint, delay: 0.1 + i * 0.04 }}
              className={ch === " " ? "w-[0.25em]" : ""}
            >
              {ch}
            </motion.span>
          ))}
        </p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-3 font-serif text-xl italic text-muted"
        >
          {profile.tagline}
        </motion.p>
      </div>

      <div>
        <div className="flex items-end justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Loading experience</span>
          <motion.span className="font-display text-6xl leading-none md:text-8xl">{count}</motion.span>
        </div>
        <div className="mt-4 h-px w-full bg-white/10">
          <motion.div className="h-full bg-accent shadow-[var(--accent-glow)]" style={{ width: bar }} />
        </div>
      </div>
    </motion.div>
  );
}
