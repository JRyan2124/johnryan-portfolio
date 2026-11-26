"use client";

import { AnimatePresence, motion, useInView, useScroll, useSpring } from "framer-motion";
import { Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Thumb } from "@/components/ui/Thumb";
import { type ExperienceItem, leadership, work } from "@/data/content";
import { youtubeUrl } from "@/data/profile";
import { easeOutQuint, maskReveal, stagger } from "@/lib/motion";

const tabs = { Work: work, Leadership: leadership } as const;
type Tab = keyof typeof tabs;
const inView = { once: true, margin: "-100px" } as const;

export function Experience() {
  const [tab, setTab] = useState<Tab>("Work");
  const items = tabs[tab];
  const [active, setActive] = useState(0);
  const activate = useCallback((i: number) => setActive(i), []);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  const current = items[Math.min(active, items.length - 1)];

  return (
    <section id="experience" className="relative isolate scroll-mt-16 py-24 md:py-32">
      <GlowBlobs blobs={[{ x: "-10%", y: "20%", size: 480 }, { x: "65%", y: "65%", size: 440, delay: 5 }]} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="06">Experience</SectionLabel>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.12)}
          className="mt-8 font-display text-[clamp(2.75rem,8vw,7.5rem)] uppercase leading-[0.9]"
        >
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">A creative practice</motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">
              in <span className="font-serif normal-case italic text-accent">motion.</span>
            </motion.span>
          </span>
        </motion.h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Sticky counting year */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div role="tablist" aria-label="Experience type" className="flex gap-2">
                {(Object.keys(tabs) as Tab[]).map((t) => (
                  <button
                    key={t}
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => {
                      setTab(t);
                      setActive(0);
                    }}
                    className={`glass relative rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                      tab === t ? "font-semibold text-bg" : "text-muted hover:text-text"
                    }`}
                  >
                    {tab === t && (
                      <motion.span
                        layoutId="exp-tab"
                        className="absolute inset-0 -z-10 rounded-full bg-accent/80"
                        transition={{ duration: 0.45, ease: easeOutQuint }}
                      />
                    )}
                    {t} <span className="opacity-70">({tabs[t].length})</span>
                  </button>
                ))}
              </div>

              <div className="glass mt-6 hidden overflow-hidden rounded-3xl p-8 lg:block">
                <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Since</p>
                <CountUp
                  to={current.year}
                  from={2018}
                  duration={0.9}
                  startOnView={false}
                  className="block font-display text-[9rem] leading-none text-transparent [-webkit-text-stroke:1.5px_var(--text)]"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.role + current.org}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4, ease: easeOutQuint }}
                    className="mt-4"
                  >
                    <p className="font-display text-3xl uppercase leading-tight">{current.role}</p>
                    {current.org && <p className="mt-1 font-serif text-lg italic text-muted">{current.org}</p>}
                  </motion.div>
                </AnimatePresence>
                {/* Progress through the list */}
                <div className="mt-8 flex gap-1.5">
                  {items.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-accent" : "bg-white/10"}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <ol ref={listRef} className="relative lg:col-span-7">
            <span aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10" />
            <motion.span
              aria-hidden
              className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-accent"
              style={{ scaleY: lineScale }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {items.map((item, i) => (
                  <TimelineItem
                    key={item.role + item.org}
                    item={item}
                    active={i === active}
                    onEnter={() => activate(i)}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, active, onEnter }: { item: ExperienceItem; active: boolean; onEnter: () => void }) {
  const ref = useRef<HTMLLIElement>(null);
  // Active = the card crossing the middle band of the screen (not just "entered the viewport").
  const centered = useInView(ref, { margin: "-45% 0px -50% 0px" });
  useEffect(() => {
    if (centered) onEnter();
  }, [centered, onEnter]);

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: easeOutQuint }}
      className="relative pl-10"
    >
      {/* Dot */}
      <span
        className={`absolute left-0 top-7 size-[15px] rounded-full border-2 transition-all duration-500 ${
          active ? "scale-125 border-accent bg-accent shadow-[var(--accent-glow)]" : "border-white/30 bg-bg"
        }`}
      />
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className={`glass group flex flex-col gap-5 overflow-hidden rounded-2xl p-5 transition-colors sm:flex-row ${
          active ? "border-accent/50" : ""
        }`}
      >
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{item.period}</p>
          <h3 className="mt-2 font-display text-2xl uppercase leading-tight md:text-3xl">{item.role}</h3>
          {item.org && <p className="mt-1 font-serif text-lg italic text-muted">{item.org}</p>}
          <p className="mt-3 text-sm leading-relaxed text-text/75">{item.detail}</p>
        </div>
        {item.youtubeId && (
          <a
            href={youtubeUrl(item.youtubeId)}
            target="_blank"
            rel="noreferrer"
            data-cursor="Play"
            aria-label={`Watch ${item.org ?? item.role}`}
            className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl sm:w-44"
          >
            <Thumb
              id={item.youtubeId}
              alt=""
              sizes="(max-width: 640px) 90vw, 176px"
              className="object-cover transition duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/30 opacity-0 transition group-hover:opacity-100">
              <span className="grid size-10 place-items-center rounded-full bg-accent">
                <Play size={14} className="translate-x-px" fill="currentColor" />
              </span>
            </span>
          </a>
        )}
      </motion.div>
    </motion.li>
  );
}
