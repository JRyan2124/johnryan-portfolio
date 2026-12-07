"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { ChevronLeft, ChevronRight, Code2, Film, LayoutTemplate, Network, Palette, PenTool, Rocket, ScanSearch, SlidersHorizontal, Wrench, Workflow } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { capabilities, process as processSteps, skillFilters, tools } from "@/data/about";
import { easeOutQuint, maskReveal, stagger } from "@/lib/motion";

const icons = { code: Code2, analysis: Network, layout: LayoutTemplate, film: Film, palette: Palette, workflow: Workflow };
const inView = { once: true, margin: "-100px" } as const;
const processIcons = [ScanSearch, SlidersHorizontal, PenTool, Code2, Rocket];
const mobileCards = [
  ...capabilities.map(({ label, title, tools, icon }) => ({ label, title, items: tools, Icon: icons[icon] })),
  { label: "Toolset", title: "Tools", items: tools, Icon: Wrench },
];

function MobileSkillCarousel() {
  const [active, setActive] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const track = useRef<HTMLUListElement>(null);
  const direction = useRef(1);
  const reduce = useHydratedReducedMotion();
  const visible = useInView(track, { amount: 0.5 });

  useEffect(() => {
    if (!visible || interacted || reduce) return;
    const timer = window.setTimeout(() => {
      const list = track.current;
      if (!list || document.hidden) return;
      if (active === 0) direction.current = 1;
      if (active === mobileCards.length - 1) direction.current = -1;
      const card = list.children[active + direction.current] as HTMLElement;
      list.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    }, 4600);
    return () => window.clearTimeout(timer);
  }, [active, interacted, reduce, visible]);

  const move = (index: number) => {
    const list = track.current;
    const card = list?.children[index] as HTMLElement | undefined;
    if (!list || !card) return;
    list.scrollTo({ left: card.offsetLeft, behavior: reduce ? "instant" : "smooth" });
  };

  return (
    <div
      className="mt-5 md:hidden"
      onPointerDown={() => setInteracted(true)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setInteracted(true);
      }}
      onWheel={() => setInteracted(true)}
      onFocusCapture={() => setInteracted(true)}
    >
      <div className="relative isolate pb-2">
        <div aria-hidden className="pointer-events-none absolute inset-x-4 bottom-0 top-2 -z-10 rounded-xl border border-accent/25 bg-surface" />
        <div aria-hidden className="pointer-events-none absolute inset-x-2 bottom-1 top-1 -z-10 rounded-xl border border-accent/35 bg-surface-2" />
      <ul
        id="mobile-skills-track"
        ref={track}
        aria-label="Skills and tools"
        className="relative flex snap-x snap-mandatory items-stretch gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none]"
        onScroll={({ currentTarget }) => {
          const secondCard = currentTarget.children[1] as HTMLElement | undefined;
          if (secondCard?.offsetLeft) setActive(Math.round(currentTarget.scrollLeft / secondCard.offsetLeft));
        }}
      >
        {mobileCards.map(({ label, title, items, Icon }) => (
          <li key={title} className="glass-solid flex min-w-0 basis-full shrink-0 snap-start flex-col justify-center rounded-xl p-3.5">
            <div className="flex items-start gap-2.5">
              <Icon aria-hidden size={17} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <h3 className="font-display text-xl uppercase leading-tight">{title}</h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">{label}</p>
              </div>
            </div>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li key={item} className="rounded-full border border-line px-2 py-0.5 text-xs text-muted">{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <button type="button" aria-label="Previous skill card" aria-controls="mobile-skills-track" disabled={active === 0} onClick={() => move(active - 1)} className="grid size-11 place-items-center rounded-full border border-line text-accent disabled:opacity-30">
          <ChevronLeft aria-hidden size={18} />
        </button>
        <span className="font-mono text-xs tabular-nums text-muted">{active + 1} / {mobileCards.length}</span>
        <button type="button" aria-label="Next skill card" aria-controls="mobile-skills-track" disabled={active === mobileCards.length - 1} onClick={() => move(active + 1)} className="grid size-11 place-items-center rounded-full border border-line text-accent disabled:opacity-30">
          <ChevronRight aria-hidden size={18} />
        </button>
      </div>
    </div>
  );
}

export function Skills() {
  const [filter, setFilter] = useState<(typeof skillFilters)[number]>("All");
  const reduce = useHydratedReducedMotion();
  const shown = capabilities.filter((c) => filter === "All" || c.category === filter);

  return (
    <section id="skills" className="relative isolate scroll-mt-16 overflow-hidden py-16 md:py-32">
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
          <div role="tablist" aria-label="Filter skills" className="hidden gap-2 md:flex md:shrink-0">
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
        <MobileSkillCarousel />
        <motion.ul layout className="mt-12 hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3">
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
      <div className="mt-8 border-y border-line py-3 md:mt-20 md:py-6" aria-label={`Tools: ${tools.join(", ")}`}>
        <div className="flex overflow-hidden">
          {[0, 1].map((copy) => (
            <motion.ul
              key={copy}
              aria-hidden
              className="flex shrink-0 items-center gap-5 pr-5 md:gap-10 md:pr-10"
              animate={reduce ? undefined : { x: ["0%", "-100%"] }}
              transition={{ duration: 28, ease: "linear", repeat: Infinity }}
            >
              {tools.map((t) => (
                <li key={t} className="flex items-center gap-5 whitespace-nowrap md:gap-10">
                  <span
                    className="font-display text-3xl uppercase text-transparent md:text-7xl"
                    style={{ WebkitTextStroke: "1px var(--muted)" }}
                  >
                    {t}
                  </span>
                  <span className="text-lg text-accent md:text-2xl">✦</span>
                </li>
              ))}
            </motion.ul>
          ))}
        </div>
      </div>

      {/* Creative process */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <h3 className="text-center font-mono text-xs uppercase tracking-[0.25em] text-muted sm:text-left">My creative process</h3>
        <motion.ol
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}
          className="relative mx-auto mt-5 grid w-fit grid-cols-1 gap-6 sm:mt-8 sm:w-full sm:grid-cols-5 sm:gap-4"
        >
          {processSteps.map((step, i) => {
            const Icon = processIcons[i];
            const start = i * 1.45;
            return (
              <li key={step} className="relative flex items-center gap-4 sm:block">
                {i < processSteps.length - 1 && (
                  <motion.span
                    aria-hidden
                    className="absolute left-4.5 top-1/2 h-[calc(100%+1.5rem)] w-px origin-top bg-accent/75 shadow-[0_0_9px_var(--accent)] sm:left-6 sm:top-6 sm:h-px sm:w-[calc(100%+1rem)] sm:origin-left"
                    variants={{
                      hidden: { clipPath: "inset(0 100% 100% 0)" },
                      show: { clipPath: "inset(0 0% 0% 0)", transition: { delay: start + 1.08, duration: 0.37, ease: easeOutQuint } },
                    }}
                  />
                )}
                <motion.span
                  aria-hidden
                  className="relative z-10 grid size-9 shrink-0 place-items-center rounded-lg border border-accent/55 bg-bg text-accent shadow-[0_0_16px_var(--accent-deep)] sm:size-12 sm:rounded-xl"
                  variants={{
                    hidden: { opacity: 0, scale: 0.6, rotate: -18 },
                    show: { opacity: 1, scale: 1, rotate: 0, transition: { delay: start, duration: 0.42, ease: easeOutQuint } },
                  }}
                >
                  <motion.span
                    className="absolute inset-1 rounded-lg border border-dashed border-accent/35"
                    variants={{
                      hidden: { opacity: 0, scale: 0.65 },
                      show: { opacity: [0, 0.85, 0.4], scale: [0.65, 1.12, 1], transition: { delay: start, duration: 0.55 } },
                    }}
                  />
                  <motion.span
                    className="[&_svg>*]:[stroke-dasharray:80] [&_svg>*]:[stroke-dashoffset:var(--process-stroke-offset,0)]"
                    variants={{
                      hidden: { "--process-stroke-offset": 80 },
                      show: { "--process-stroke-offset": 0, transition: { delay: start + 0.08, duration: 0.43, ease: "easeOut" } },
                    }}
                  >
                    <Icon className="size-4 sm:size-[22px]" strokeWidth={1.6} />
                  </motion.span>
                </motion.span>
                <div className="flex min-w-0 items-center gap-2.5 sm:mt-4 sm:block">
                  <motion.p
                    aria-hidden
                    className="font-mono text-xs text-accent"
                    variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { delay: start + 0.25 } } }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </motion.p>
                  <p className="font-display text-3xl uppercase md:text-4xl">
                    <span className="sr-only">{step}</span>
                    <span aria-hidden className="whitespace-nowrap">
                      {Array.from(step, (letter, index) => (
                        <motion.span
                          key={index}
                          className="inline-block [-webkit-text-stroke:0.65px_var(--process-letter-stroke,transparent)]"
                          variants={{
                            hidden: { clipPath: "inset(100% -0.04em 0)", color: "transparent", "--process-letter-stroke": "var(--accent)" },
                            show: {
                              clipPath: "inset(0% -0.04em 0)",
                              color: "var(--text)",
                              "--process-letter-stroke": "transparent",
                              transition: { delay: start + 0.53 + index * 0.045, duration: 0.26, ease: easeOutQuint },
                            },
                          }}
                        >
                          {letter}
                        </motion.span>
                      ))}
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
