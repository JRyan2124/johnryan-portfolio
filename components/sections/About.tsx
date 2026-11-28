"use client";

import { motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { ChevronDown } from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { CameraPortrait } from "@/components/ui/CameraPortrait";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { about, education } from "@/data/about";
import { profile } from "@/data/profile";
import { fadeUp, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;
const typingStep = 12;
const secondParagraphDelay = Array.from(about.bio[0]).length * typingStep + 180;
const statsTiming = {
  "--about-mobile-typing-duration": `${Array.from(about.shortBio).length * typingStep}ms`,
  "--about-desktop-typing-duration": `${secondParagraphDelay + Array.from(about.bio[1]).length * typingStep}ms`,
} as CSSProperties;

function TypedBio({ text, active, delay = 0, className }: {
  text: string;
  active: boolean;
  delay?: number;
  className: string;
}) {
  const reduceMotion = useHydratedReducedMotion();
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    if (!active || reduceMotion) return;
    const start = performance.now() + delay;
    let frame: number;

    const type = (now: number) => {
      const length = Math.max(0, Math.min(text.length, Math.floor((now - start) / typingStep)));
      setVisibleLength(length);
      if (length < text.length) frame = requestAnimationFrame(type);
    };

    frame = requestAnimationFrame(type);
    return () => cancelAnimationFrame(frame);
  }, [active, delay, reduceMotion, text]);

  const length = reduceMotion ? text.length : visibleLength;
  const nameStart = text.indexOf(about.fullName);
  const segments = nameStart === -1 ? [{ start: 0, end: text.length }] : [
    { start: 0, end: nameStart },
    { start: nameStart, end: nameStart + about.fullName.length, name: true },
    { start: nameStart + about.fullName.length, end: text.length },
  ];

  return (
    <p className={`max-w-prose text-justify leading-relaxed ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {segments.map(({ start, end, name }) => {
          const split = Math.min(end, Math.max(start, length));
          return (
            <span key={start} className={name ? "font-serif text-[1.22em] italic text-accent" : undefined}>
              {text.slice(start, split)}
              {split < end && <span className="text-transparent">{text.slice(split, end)}</span>}
            </span>
          );
        })}
      </span>
    </p>
  );
}

export function About() {
  const [bioExpanded, setBioExpanded] = useState(false);
  const bioRef = useRef<HTMLDivElement>(null);
  const bioInView = useInView(bioRef, { once: true });
  const stats = [
    { value: profile.productions, label: "Video productions" },
    { value: "2018", label: "Freelancing since" },
    { value: "BSIT", label: "Software Development" },
  ];

  return (
    <section id="about" className="relative isolate scroll-mt-16 py-24 md:pt-24 md:pb-16">
      <GlowBlobs blobs={[{ x: "-5%", y: "45%", size: 460 }, { x: "70%", y: "70%", size: 380, delay: 4 }]} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionLabel index="02">About</SectionLabel>

      {/* Headline: brutal sans + soft serif */}
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={inView}
        variants={stagger(0.12)}
        className="mt-8 font-display text-[clamp(3rem,9vw,8.5rem)] uppercase leading-[0.9]"
      >
        <span className="block overflow-hidden">
          <motion.span variants={maskReveal} className="block">
            {about.headline.before}
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span variants={maskReveal} className="block">
            <span className="font-serif normal-case italic text-accent">{about.headline.highlight}</span>{" "}
            {about.headline.after}
          </motion.span>
        </span>
      </motion.h2>

      <div className="mt-16 grid gap-12 md:mt-12 md:grid-cols-12 md:gap-x-10 md:gap-y-6">
        {/* Camera photo, blended into the background with a viewfinder overlay */}
        <div className="md:col-span-5">
          <CameraPortrait
            src={about.photo.src}
            alt={about.photo.alt}
            aspect={about.photo.aspect}
            caption={about.photo.caption}
          />
        </div>

        {/* Bio and stats */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.1)}
          className="md:col-span-7 md:col-start-6 md:self-center"
        >
          <div ref={bioRef}>
            <TypedBio text={about.shortBio} active={bioInView} className="text-lg text-text md:hidden" />
            <div className="hidden md:block">
              <TypedBio text={about.bio[0]} active={bioInView} className="text-xl text-text" />
              <TypedBio
                text={about.bio[1]}
                active={bioInView}
                delay={secondParagraphDelay}
                className="mt-5 text-muted"
              />
            </div>
          </div>
          <div id="about-full-bio" className="md:hidden">
            {bioExpanded && <TypedBio text={about.bio[1]} active className="mt-4 text-muted" />}
          </div>
          <motion.button
            type="button"
            variants={fadeUp}
            aria-expanded={bioExpanded}
            aria-controls="about-full-bio"
            onClick={() => setBioExpanded((expanded) => !expanded)}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-accent/35 bg-surface/70 px-4 font-mono text-xs text-text md:hidden"
          >
            {bioExpanded ? "Read less" : "Read more"}
            <ChevronDown
              aria-hidden
              size={14}
              className={`text-accent transition-transform motion-reduce:transition-none ${bioExpanded ? "rotate-180" : ""}`}
            />
          </motion.button>

          <dl
            className={`about-stats mt-12 grid grid-cols-3 border-y border-line ${bioInView ? "about-stats-ready" : ""}`}
            style={statsTiming}
          >
            {stats.map((s, i) => (
              <div key={s.label} className={`py-6 ${i > 0 ? "border-l border-line pl-4 md:pl-6" : ""}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl md:text-6xl">{s.value}</dd>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted md:text-xs">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.08)}
          className="md:col-span-full"
        >
          <motion.h3 variants={fadeUp} className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Education
          </motion.h3>
          <ul className="mt-4 md:grid md:grid-cols-3 md:gap-3">
            {education.map((e) => (
              <motion.li
                key={e.detail}
                variants={fadeUp}
                className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-line py-5 transition-colors hover:border-accent/60 md:flex md:flex-col md:items-start md:gap-2 md:rounded-xl md:border md:border-line md:bg-surface/55 md:p-5"
              >
                <p className="font-medium transition-colors group-hover:text-accent">{e.school}</p>
                <p className="font-mono text-xs text-muted md:order-first md:mb-1 md:text-accent">{e.years}</p>
                <p className="text-sm text-muted">{e.detail}</p>
                {e.honor && (
                  <p className="font-serif text-sm italic text-text/80">{e.honor}</p>
                )}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
