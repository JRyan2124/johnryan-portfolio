"use client";

import { AnimatePresence, motion, useInView, useScroll, useSpring } from "framer-motion";
import { Play } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Thumb } from "@/components/ui/Thumb";
import { type ExperienceItem, leadership, work } from "@/data/content";
import { youtubeUrl } from "@/data/profile";
import { easeOutQuint, maskReveal, stagger } from "@/lib/motion";

const tabs = { Work: work, Leadership: leadership } as const;
type Tab = keyof typeof tabs;
const groups = Object.keys(tabs) as Tab[];
const timelineId = (group: Tab) => `experience-${group.toLowerCase()}`;
const inView = { once: true, margin: "-100px" } as const;

export function Experience() {
  const [{ tab, index: active }, setCurrent] = useState<{ tab: Tab; index: number }>({ tab: "Work", index: 0 });
  const items = tabs[tab];
  const activate = useCallback((group: Tab, index: number) => setCurrent({ tab: group, index }), []);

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
            <motion.span variants={maskReveal} className="block">Work</motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">
              & <span className="font-serif normal-case italic text-accent">leadership.</span>
            </motion.span>
          </span>
        </motion.h2>

        <div className="mt-16 grid gap-4 lg:grid-cols-12 lg:gap-10">
          {/* Sticky counting year */}
          <div className="contents lg:col-span-5 lg:block">
            <div className="contents lg:sticky lg:top-28 lg:block">
              <nav aria-label="Experience type" className="sticky top-[4.25rem] z-30 mx-auto flex w-fit gap-1 rounded-full border border-white/15 bg-bg/85 p-1 shadow-lg shadow-bg/60 backdrop-blur-[32px] backdrop-saturate-150 lg:static lg:mx-0 lg:gap-2 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-filter-none">
                {groups.map((t) => (
                  <a
                    key={t}
                    href={`#${timelineId(t)}`}
                    aria-current={tab === t ? "location" : undefined}
                    className={`relative flex min-h-8 items-center gap-1 whitespace-nowrap rounded-full px-3 font-mono text-[10px] uppercase tracking-wider transition-colors lg:min-h-10 lg:px-5 lg:text-xs ${
                      tab === t ? "bg-accent font-semibold text-bg" : "text-text/80 hover:text-text"
                    }`}
                  >
                    {t} <span className="opacity-70">({tabs[t].length})</span>
                  </a>
                ))}
              </nav>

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
          <div className="space-y-10 lg:col-span-7 lg:space-y-14">
            {groups.map((group) => (
              <ExperienceTimeline key={group} group={group} active={tab === group ? active : -1} onEnter={activate} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceTimeline({ group, active, onEnter }: {
  group: Tab;
  active: number;
  onEnter: (group: Tab, index: number) => void;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <section id={timelineId(group)} className="scroll-mt-32 lg:scroll-mt-28">
      <h3 className="mb-4 flex items-center gap-3 font-display text-2xl uppercase text-text lg:text-3xl">
        {group}
        <span aria-hidden className="h-px flex-1 bg-linear-to-r from-accent/55 to-transparent" />
      </h3>
      <div className="relative">
        <span aria-hidden className="absolute bottom-3 left-[7px] top-7 w-px bg-white/10" />
        <motion.span
          aria-hidden
          className="absolute bottom-3 left-[7px] top-7 w-px origin-top bg-accent"
          style={{ scaleY: lineScale }}
        />
        <ol ref={listRef} className="space-y-3 lg:space-y-6">
          {tabs[group].map((item, index) => (
            <TimelineItem
              key={item.role + item.org}
              item={item}
              group={group}
              index={index}
              active={index === active}
              onEnter={onEnter}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function TimelineItem({ item, group, index, active, onEnter }: {
  item: ExperienceItem;
  group: Tab;
  index: number;
  active: boolean;
  onEnter: (group: Tab, index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const stacked = group === "Leadership";
  // Active = the card crossing the middle band of the screen (not just "entered the viewport").
  const centered = useInView(ref, { margin: "-45% 0px -50% 0px" });
  useEffect(() => {
    if (centered) onEnter(group, index);
  }, [centered, group, index, onEnter]);

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: easeOutQuint }}
      style={stacked ? { "--leadership-offset": `${index * 5}px` } as CSSProperties : undefined}
      className={`pl-6 lg:pl-10 ${stacked ? "sticky top-[calc(7.5rem+var(--leadership-offset))] motion-reduce:relative lg:top-[calc(7rem+var(--leadership-offset))] motion-reduce:top-auto" : "relative"}`}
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
        className={`${stacked ? "glass-solid" : "glass"} group flex flex-col gap-3 overflow-hidden rounded-xl p-3.5 transition-colors sm:flex-row lg:gap-5 lg:rounded-2xl lg:p-5 ${
          active ? "border-accent/50" : ""
        }`}
      >
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{item.period}</p>
          <h3 className="mt-2 font-display text-2xl uppercase leading-tight md:text-3xl">{item.role}</h3>
          {item.org && <p className="mt-1 font-serif text-lg italic text-muted">{item.org}</p>}
          <p className="mt-3 text-sm leading-relaxed text-text/75">{item.detail}</p>
        </div>
        {(item.youtubeId || item.facebook) && (
          <a
            href={item.facebook ? item.facebook.url : youtubeUrl(item.youtubeId!)}
            target="_blank"
            rel="noreferrer"
            data-cursor="Play"
            aria-label={`Watch ${item.org ?? item.role}${item.facebook ? " on Facebook" : ""}`}
            className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl sm:w-44"
          >
            {item.facebook ? (
              <Image
                src={item.facebook.thumbnail}
                alt=""
                fill
                sizes="(max-width: 640px) 90vw, 176px"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
            ) : (
              <Thumb
                id={item.youtubeId!}
                alt=""
                sizes="(max-width: 640px) 90vw, 176px"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
            )}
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
