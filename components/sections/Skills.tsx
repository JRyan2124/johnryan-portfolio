"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Code2, Film, LayoutTemplate, Network, Palette, Workflow } from "lucide-react";
import { useState } from "react";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { capabilities, process, skillFilters, tools } from "@/data/about";
import { easeOutQuint, fadeUp, maskReveal, stagger } from "@/lib/motion";

const icons = { code: Code2, analysis: Network, layout: LayoutTemplate, film: Film, palette: Palette, workflow: Workflow };
const inView = { once: true, margin: "-100px" } as const;

export function Skills() {
  const [filter, setFilter] = useState<(typeof skillFilters)[number]>("All");
  const reduce = useReducedMotion();
  const shown = capabilities.filter((c) => filter === "All" || c.category === filter);

  return (
    <section id="skills" className="relative isolate scroll-mt-16 overflow-hidden py-24 md:py-32">
      <GlowBlobs blobs={[{ x: "55%", y: "15%", size: 480 }, { x: "-10%", y: "50%", size: 420, delay: 5 }]} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="03">What I do</SectionLabel>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={inView}
            variants={stagger(0.12)}
            className="font-display text-[clamp(2.75rem,7vw,6.5rem)] uppercase leading-[0.9]"
          >
            <span className="block overflow-hidden">
              <motion.span variants={maskReveal} className="block">Creative tools.</motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={maskReveal} className="block">
                <span className="font-serif normal-case italic text-muted">Thoughtful</span> systems.
              </motion.span>
            </span>
          </motion.h2>

          {/* Filter chips */}
          <div role="tablist" aria-label="Filter skills" className="flex flex-wrap gap-2 md:shrink-0 md:flex-nowrap">
            {skillFilters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`glass relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                  filter === f ? "font-semibold text-bg" : "text-muted hover:text-text"
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="skill-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-accent/80"
                    transition={{ duration: 0.4, ease: easeOutQuint }}
                  />
                )}
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Capability cards */}
        <motion.ul layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((c, i) => {
              const Icon = icons[c.icon];
              return (
                <motion.li
                  key={c.title}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: easeOutQuint, delay: i * 0.05 }}
                  className="glass group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-accent/70"
                >
                  {/* Red light that wakes up on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/25"
                  />
                  <div className="flex items-center justify-between">
                    <Icon className="text-accent" size={26} strokeWidth={1.6} />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{c.label}</span>
                  </div>
                  <h3 className="mt-10 font-display text-3xl uppercase">{c.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.tools.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Tools marquee */}
      <div className="mt-20 border-y border-line py-6" aria-label={`Tools: ${tools.join(", ")}`}>
        <div className="flex overflow-hidden">
          {[0, 1].map((copy) => (
            <motion.ul
              key={copy}
              aria-hidden
              className="flex shrink-0 items-center gap-10 pr-10"
              animate={reduce ? undefined : { x: ["0%", "-100%"] }}
              transition={{ duration: 28, ease: "linear", repeat: Infinity }}
            >
              {tools.map((t) => (
                <li key={t} className="flex items-center gap-10 whitespace-nowrap">
                  <span
                    className="font-display text-5xl uppercase text-transparent md:text-7xl"
                    style={{ WebkitTextStroke: "1px var(--muted)" }}
                  >
                    {t}
                  </span>
                  <span className="text-2xl text-accent">✦</span>
                </li>
              ))}
            </motion.ul>
          ))}
        </div>
      </div>

      {/* Creative process */}
      <div className="mx-auto mt-20 max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">My creative process</h3>
        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.12)}
          className="relative mt-8 grid grid-cols-1 gap-6 sm:grid-cols-5 sm:gap-4"
        >
          {/* Line that draws across as the steps appear */}
          <motion.span
            aria-hidden
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.4, ease: easeOutQuint } } }}
            className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-line sm:block"
          />
          {process.map((step, i) => (
            <motion.li key={step} variants={fadeUp} className="relative flex items-center gap-4 sm:block">
              <span className="relative z-10 block size-[15px] shrink-0 rounded-full border-2 border-accent bg-bg" />
              <div className="sm:mt-6">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <p className="font-display text-3xl uppercase md:text-4xl">{step}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
