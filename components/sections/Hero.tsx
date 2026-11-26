"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CurvedCarousel } from "@/components/ui/CurvedCarousel";
import { useIntro } from "@/components/ui/Intro";
import { RollingText } from "@/components/ui/RollingText";
import { ScratchReveal } from "@/components/ui/ScratchReveal";
import { profile, roles, videos } from "@/data/profile";
import { easeOutQuint, fadeUp, maskReveal, stagger } from "@/lib/motion";

// A word of the hero name. On hover it turns into a neon wireframe: the solid fill fades out,
// a faint emerald outline appears, and bright "current" segments race along the letter strokes.
// The SVG <text> inherits the same font and size from CSS; its baseline is measured from a 0-height
// marker so the outline sits exactly on the HTML letters.
function NeonWireWord({ word }: { word: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  const [baseline, setBaseline] = useState<number | null>(null);

  useEffect(() => {
    const measure = () => {
      if (ref.current && markerRef.current) setBaseline(markerRef.current.offsetTop);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <span
      ref={ref}
      className="relative inline-block"
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
    >
      <span className={`transition-opacity duration-500 ${on ? "opacity-15" : "opacity-100"}`}>{word}</span>
      {/* Baseline marker */}
      <span ref={markerRef} aria-hidden className="inline-block h-0 w-0 align-baseline" />
      {baseline !== null && (
        <svg
          aria-hidden
          className={`neon-wire pointer-events-none absolute inset-0 h-full w-full overflow-visible transition-opacity duration-300 ${on ? "opacity-100" : "opacity-0"}`}
        >
          {/* Faint full outline */}
          <text x="0" y={baseline} className="neon-wire-base">{word}</text>
          {/* Racing current — two offset passes so the lines feel busy */}
          <text x="0" y={baseline} className={`neon-wire-run ${on ? "is-on" : ""}`}>{word}</text>
          <text x="0" y={baseline} className={`neon-wire-run neon-wire-run-2 ${on ? "is-on" : ""}`}>{word}</text>
        </svg>
      )}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { ready } = useIntro();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Depth parallax: name drifts faster than the portrait.
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "60%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const ringOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Cursor spotlight: a soft red light that follows the mouse around the hero,
  // and a slight tilt of the portrait toward the cursor.
  const mx = useMotionValue(50);
  const my = useMotionValue(55);
  const smx = useSpring(mx, { stiffness: 120, damping: 25 });
  const smy = useSpring(my, { stiffness: 120, damping: 25 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smx}% ${smy}%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)`;
  const tiltX = useTransform(smx, [0, 100], reduce ? [0, 0] : [-14, 14]);
  const tiltRotate = useTransform(smx, [0, 100], reduce ? [0, 0] : [-1.5, 1.5]);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100);
    my.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const [first, last] = profile.name.toUpperCase().split(" ");

  return (
    <section
      ref={ref}
      id="top"
      onPointerMove={onPointerMove}
      className="relative h-[100svh] min-h-[640px] overflow-hidden"
    >
      {/* Cursor spotlight */}
      {!reduce && (
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[5]" style={{ background: spotlight }} />
      )}
      {/* Backdrop: crimson light behind the portrait */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 50% 62%, color-mix(in srgb, var(--accent-deep) 85%, transparent), transparent 70%)",
        }}
      />

      {/* Curved video ring */}
      <motion.div
        className="absolute inset-x-0 top-[9%] z-10 h-[15%] md:top-[6%] md:h-[30%]"
        style={{ opacity: ringOpacity }}
      >
        <motion.div
          className="h-full w-full"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
          transition={{ duration: 1.6, ease: easeOutQuint, delay: 0.3 }}
        >
          <CurvedCarousel items={videos} />
        </motion.div>
      </motion.div>

      {/* Name — desktop: behind the portrait, the body splits JOHN and RYAN.
          Phones: a big stacked block at the bottom, in front of the chest
          (JOHN solid fading down, RYAN. as an emerald neon outline, offset right). */}
      <motion.h1
        style={{ y: nameY }}
        className="pointer-events-none absolute inset-x-0 bottom-[29%] z-[36] flex select-none flex-col items-start px-5 font-display uppercase leading-[0.8] md:bottom-[16%] md:z-20 md:flex-row md:items-center md:justify-center md:gap-[21vw] md:px-0 md:leading-[0.82]"
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        variants={stagger(0.12, 0.2)}
        aria-label={profile.name}
      >
        {[first, last].map((word, i) => (
          <span
            key={word}
            className={`pointer-events-auto overflow-hidden pb-[0.04em] ${i === 1 ? "self-end max-md:-mt-[0.06em]" : ""} md:self-auto`}
          >
            <motion.span
              variants={maskReveal}
              className={`relative block text-[min(24vw,6.5rem)] md:text-[clamp(6rem,17vw,20rem)] ${
                i === 0
                  ? // Phones: solid name fading downward
                    "max-md:bg-gradient-to-b max-md:from-text max-md:to-text/70 max-md:bg-clip-text max-md:text-transparent max-md:[-webkit-text-stroke:1.5px_rgba(6,16,18,0.85)] max-md:[filter:drop-shadow(0_3px_10px_rgba(0,0,0,0.85))]"
                  : // Phones: emerald neon outline
                    "max-md:text-transparent max-md:[-webkit-text-stroke:1.5px_var(--accent)] max-md:[filter:drop-shadow(0_0_10px_rgba(29,162,126,0.55))]"
              }`}
            >
              <NeonWireWord word={word} />
              {word === last && <span className="text-accent">.</span>}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      {/* Portrait */}
      <motion.div
        style={{ x: "-50%", y: portraitY, aspectRatio: profile.portraitAspect }}
        className="pointer-events-none absolute bottom-[18%] left-1/2 z-30 w-[min(118vw,32rem,58svh)] md:bottom-0 md:h-[88%] md:w-auto"
      >
        <motion.div
          className="absolute inset-0"
          style={{ x: tiltX, rotate: tiltRotate }}
          initial={{ opacity: 0, y: 60 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 1.2, ease: easeOutQuint, delay: 0.5 }}
        >
        <Image
          src={profile.portrait}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          sizes="(max-width: 768px) 80vw, 50vw"
          className="object-contain object-bottom [filter:drop-shadow(0_0_28px_color-mix(in_srgb,var(--accent)_30%,transparent))]"
        />
        {/* Small lens follows the cursor and shows the robot underneath; fades back right away */}
        <ScratchReveal src={profile.portraitRobot} />
        </motion.div>
      </motion.div>

      {/* Bottom fade so the UI stays readable over the portrait */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[35] h-[38%] bg-gradient-to-t from-bg via-bg/80 to-transparent md:h-[30%]" />

      {/* Scroll cue (desktop): a little mouse with a dot rolling down */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 z-40 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="glass relative flex h-9 w-6 justify-center rounded-full pt-1.5">
          <motion.span
            className="size-1.5 rounded-full bg-accent"
            animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted">Scroll</span>
      </motion.a>

      {/* UI layer */}
      <motion.div
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        variants={stagger(0.1, 1)}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-40 mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-8 sm:px-6 md:flex-row md:items-end md:justify-between md:pb-12 lg:px-8 [&>*]:pointer-events-auto"
      >
        <motion.div variants={fadeUp} className="max-w-sm">
          <p className="font-serif text-3xl leading-tight md:text-4xl">
            <span className="block italic text-muted sm:inline">I am a </span>
            <RollingText words={roles} className="text-text" />
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="flex flex-col gap-4 md:items-end md:text-right">
          <p className="max-w-xs text-sm text-muted md:text-base">{profile.tagline}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition hover:shadow-[var(--accent-glow)]"
            >
              Explore my work
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-text transition hover:border-text"
            >
              Contact
              <ArrowDownRight size={16} />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
