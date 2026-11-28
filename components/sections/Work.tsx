"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { ArrowUpRight, Award, Download, Gamepad2, Play } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";

// Matches Tailwind's lg breakpoint, where the sticky stacking layout kicks in.
function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return desktop;
}
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { Magnetic } from "@/components/ui/Magnetic";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Thumb } from "@/components/ui/Thumb";
import { TiltCard } from "@/components/ui/TiltCard";
import { type Project, projects } from "@/data/work";
import { youtubeUrl } from "@/data/profile";
import { fadeUp, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;

export function Work() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Progress across the whole stack — earlier cards shrink back as later ones slide over them.
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  return (
    <section id="work" className="relative isolate scroll-mt-16 py-24 md:py-32">
      <GlowBlobs
        blobs={[
          { x: "-10%", y: "10%", size: 520 },
          { x: "70%", y: "40%", size: 460, delay: 3 },
          { x: "20%", y: "75%", size: 420, color: "color-mix(in srgb, var(--accent-deep) 70%, transparent)", delay: 6 },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="04">Selected work</SectionLabel>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.12)}
          className="mt-8 font-display text-[clamp(2.75rem,8vw,7.5rem)] uppercase leading-[0.9]"
        >
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">Products with</motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">
              a <span className="font-serif normal-case italic text-accent">purpose.</span>
            </motion.span>
          </span>
        </motion.h2>
      </div>

      <div ref={containerRef} className="relative mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.name}
            project={p}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const desktop = useIsDesktop();
  const compactLinks = project.links.length > 2;
  const reduce = useHydratedReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const article = articleRef.current;
    if (!wrapper || !article) return;

    // Tall cards stick only after the bottom of the card has entered the viewport.
    const measure = () => wrapper.style.setProperty("--project-card-height", `${article.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(article);
    return () => observer.disconnect();
  }, []);

  const targetScale = 1 - (total - 1 - index) * (desktop ? 0.05 : 0.025);
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const dim = useTransform(progress, [index / total, 1], [0, (total - 1 - index) * (desktop ? 0.25 : 0.08)]);

  return (
    <div
      ref={wrapperRef}
      style={{ "--project-stack-top": `${64 + index * 8}px` } as CSSProperties}
      className="sticky top-[min(var(--project-stack-top),calc(100svh-var(--project-card-height,0px)-0.75rem))] pb-6 motion-reduce:static lg:top-24 lg:flex lg:min-h-[calc(100svh-6rem)] lg:items-start lg:pb-10"
    >
      <motion.article
        ref={articleRef}
        style={{ scale: reduce ? 1 : scale, top: desktop && !reduce ? index * 28 : 0 }}
        className="glass-solid relative w-full origin-top overflow-hidden rounded-3xl p-5 md:p-8"
      >
        {/* Darkens cards that are being stacked over */}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-black" style={{ opacity: reduce ? 0 : dim }} />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Visual */}
          <TiltCard className="min-w-0 lg:col-span-7">
            <div className="glass-strong overflow-hidden rounded-2xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="size-2.5 shrink-0 rounded-full bg-accent" />
                <span className="size-2.5 shrink-0 rounded-full bg-white/20" />
                <span className="size-2.5 shrink-0 rounded-full bg-white/20" />
                <span className="ml-1 min-w-0 truncate rounded-full bg-white/5 px-3 py-1 font-mono text-[10px] text-muted sm:ml-3">
                  {project.visual.kind === "presentation"
                    ? "PowerPoint presentation"
                    : project.links[0]?.href.replace(/^https?:\/\//, "") ?? "Game preview"}
                </span>
              </div>
              <div className="relative aspect-video overflow-hidden lg:[transform:translateZ(40px)]">
                {project.visual.kind === "video" ? (
                  <a
                    href={youtubeUrl(project.visual.youtubeId)}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Play"
                    aria-label={`Watch ${project.name} video`}
                    className="group block h-full w-full"
                  >
                    {project.visual.cover ? (
                      <Image
                        src={project.visual.cover}
                        alt={`${project.name} preview`}
                        fill
                        sizes="(max-width: 1024px) 90vw, 55vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <Thumb
                        id={project.visual.youtubeId}
                        hd
                        alt={`${project.name} preview`}
                        sizes="(max-width: 1024px) 90vw, 55vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span className="glass absolute bottom-4 left-4 grid size-14 place-items-center rounded-full transition group-hover:scale-110 group-hover:bg-accent">
                      <Play size={20} className="translate-x-0.5" fill="currentColor" />
                    </span>
                  </a>
                ) : project.visual.kind === "presentation" ? (
                  <a
                    href={project.visual.href}
                    download
                    aria-label={`Download ${project.name} PowerPoint presentation`}
                    className="group block h-full w-full bg-bg focus-visible:outline-offset-[-3px]"
                  >
                    <Image
                      src={project.visual.cover}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 90vw, 55vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
                    />
                    <span className="glass-strong absolute bottom-3 left-3 flex items-center gap-2 rounded-full px-3 py-2 text-xs text-text">
                      <Download aria-hidden size={14} className="text-accent" />
                      PowerPoint
                    </span>
                  </a>
                ) : project.visual.cover ? (
                  <Image src={project.visual.cover} alt={`${project.name} game preview`} fill sizes="(max-width: 1024px) 90vw, 55vw" className="object-contain" />
                ) : (
                  <div className="grid h-full place-items-center bg-radial from-accent-deep to-bg">
                    <Gamepad2 aria-hidden className="size-14 text-accent/80" strokeWidth={1.2} />
                  </div>
                )}
              </div>
            </div>
          </TiltCard>

          {/* Text */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={inView}
            variants={stagger(0.08)}
            className="lg:col-span-5"
          >
            <motion.div variants={fadeUp} className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
              <span className="h-px w-8 bg-white/20" />
              <span className="glass rounded-full px-3 py-1">{project.status}</span>
            </motion.div>
            <motion.h3 variants={fadeUp} className="mt-5 font-display text-5xl uppercase leading-none md:text-6xl">
              {project.name}
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-2 font-serif text-xl italic text-muted">
              {project.tagline}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-5 leading-relaxed text-text/85">
              {project.summary}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
              {project.role}
            </motion.p>
            <motion.ul variants={fadeUp} className="mt-6 space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-muted">
                  <Award size={16} className="mt-0.5 shrink-0 text-accent" />
                  {h}
                </li>
              ))}
            </motion.ul>
            {project.links.length > 0 && (
              <motion.div variants={fadeUp} className={`mt-8 flex flex-wrap ${compactLinks ? "gap-1.5 sm:gap-2" : "gap-3"}`}>
                {project.links.map((l, li) => (
                  <Magnetic key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`group inline-flex items-center whitespace-nowrap rounded-full transition ${compactLinks ? "gap-1 px-2 py-2 text-xs sm:px-3" : "gap-2 px-5 py-2.5 text-sm"} ${
                        li === 0 ? "bg-accent text-bg hover:shadow-[var(--accent-glow)]" : "glass text-text hover:border-white/30"
                      }`}
                    >
                      {l.label}
                      <ArrowUpRight size={compactLinks ? 12 : 15} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </Magnetic>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}
