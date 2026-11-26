"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Award, Clock, MonitorPlay, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { Magnetic } from "@/components/ui/Magnetic";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Thumb } from "@/components/ui/Thumb";
import { profile, type Video, videoCategories, videos, youtubeEmbed } from "@/data/profile";
import { easeOutQuint, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;
const PAGE = 9;

export function Videos() {
  const [filter, setFilter] = useState<(typeof videoCategories)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const [playing, setPlaying] = useState<Video | null>(null);

  const featured = videos.find((v) => v.featured) ?? videos[0];
  const rest = videos.filter((v) => v !== featured && (filter === "All" || v.category === filter));
  const shown = showAll ? rest : rest.slice(0, PAGE);

  return (
    <section id="videos" className="relative isolate scroll-mt-16 py-24 md:py-32">
      <GlowBlobs
        blobs={[
          { x: "60%", y: "-5%", size: 520 },
          { x: "-15%", y: "45%", size: 480, delay: 4 },
          { x: "65%", y: "80%", size: 420, color: "color-mix(in srgb, var(--accent-deep) 80%, transparent)", delay: 8 },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="05">Films & videos</SectionLabel>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={inView}
            variants={stagger(0.12)}
            className="font-display text-[clamp(2.75rem,8vw,7.5rem)] uppercase leading-[0.9]"
          >
            <span className="block overflow-hidden">
              <motion.span variants={maskReveal} className="block">Behind the</motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={maskReveal} className="block">
                <span className="font-serif normal-case italic text-accent">lens.</span>
              </motion.span>
            </span>
          </motion.h2>
          <p className="max-w-sm text-muted">
            {videos.length} productions — films, institutional reports, promos and infomercials. Directed, shot and
            edited.
          </p>
        </div>

        <FeaturedVideo video={featured} onPlay={() => setPlaying(featured)} />

        {/* Filters */}
        <div role="tablist" aria-label="Filter videos" className="mt-16 flex flex-wrap gap-2">
          {videoCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => {
                setFilter(c);
                setShowAll(false);
              }}
              className={`glass relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                filter === c ? "font-semibold text-bg" : "text-muted hover:text-text"
              }`}
            >
              {filter === c && (
                <motion.span
                  layoutId="video-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-accent/80"
                  transition={{ duration: 0.45, ease: easeOutQuint }}
                />
              )}
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((v, i) => (
              <VideoCard key={v.youtubeId} video={v} index={i} onPlay={() => setPlaying(v)} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {rest.length > PAGE && (
            <Magnetic>
              <button
                onClick={() => setShowAll((s) => !s)}
                className="glass rounded-full px-6 py-3 text-sm text-text transition hover:border-white/30"
              >
                {showAll ? "Show less" : `Show all ${rest.length}`}
              </button>
            </Magnetic>
          )}
          <Magnetic>
            <a
              href={profile.youtubeChannel}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition hover:shadow-[var(--accent-glow)]"
            >
              <MonitorPlay size={18} /> Visit my channel
            </a>
          </Magnetic>
        </div>
      </div>

      <AnimatePresence>{playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}</AnimatePresence>
    </section>
  );
}

function FeaturedVideo({ video, onPlay }: { video: Video; onPlay: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, clipPath: "inset(10% 6% 10% 6% round 24px)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0% round 24px)" }}
      viewport={inView}
      transition={{ duration: 1.2, ease: easeOutQuint }}
      className="relative mt-14 overflow-hidden rounded-3xl"
    >
      <button
        onClick={onPlay}
        data-cursor="Play"
        aria-label={`Play ${video.title}`}
        className="group relative block aspect-[4/5] w-full sm:aspect-video lg:aspect-[21/9]"
      >
        <motion.div className="absolute inset-[-10%]" style={{ y: imgY }}>
          <Thumb
            id={video.youtubeId}
            hd
            alt={video.title}
            sizes="100vw"
            className="object-cover transition duration-1000 group-hover:scale-105"
          />
        </motion.div>
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

        {/* Pulsing play button */}
        <span className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
          <span className="absolute size-24 animate-ping rounded-full bg-accent/30" />
          <span className="glass relative grid size-20 place-items-center rounded-full transition duration-300 group-hover:scale-110 group-hover:bg-accent">
            <Play size={26} className="translate-x-0.5" fill="currentColor" />
          </span>
        </span>

        {/* Glass info panel */}
        <span className="glass absolute inset-x-3 bottom-3 flex flex-col gap-2 rounded-2xl p-4 text-left sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md sm:p-5">
          {video.award && (
            <span className="inline-flex items-start gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-accent">
              <Award size={14} className="shrink-0" /> {video.award}
            </span>
          )}
          <span className="font-display text-3xl uppercase leading-none md:text-5xl">{video.title}</span>
          <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">
            <span>{video.category}</span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {video.duration}
            </span>
          </span>
        </span>
      </button>
    </motion.div>
  );
}

function VideoCard({ video, index, onPlay }: { video: Video; index: number; onPlay: () => void }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, ease: easeOutQuint, delay: (index % 3) * 0.06 }}
    >
      <motion.button
        onClick={onPlay}
        data-cursor="Play"
        aria-label={`Play ${video.title}`}
        whileHover="hover"
        className="glass group relative block w-full overflow-hidden rounded-2xl text-left"
      >
        <span className="relative block aspect-video overflow-hidden">
          <motion.span
            layoutId={`thumb-${video.youtubeId}`}
            className="absolute inset-0"
            variants={{ hover: { scale: 1.08 } }}
            transition={{ duration: 0.6, ease: easeOutQuint }}
          >
            <Thumb id={video.youtubeId} alt="" sizes="(max-width: 640px) 90vw, 33vw" className="object-cover" />
          </motion.span>
          <span className="absolute inset-0 bg-gradient-to-t from-accent-deep/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
          <motion.span
            className="glass absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            initial={{ opacity: 0, scale: 0.6 }}
            variants={{ hover: { opacity: 1, scale: 1 } }}
            transition={{ duration: 0.35, ease: easeOutQuint }}
          >
            <Play size={18} className="translate-x-0.5" fill="currentColor" />
          </motion.span>
          <span className="glass absolute right-3 top-3 rounded-full px-2.5 py-1 font-mono text-[10px]">
            {video.duration}
          </span>
        </span>
        <span className="flex items-center justify-between gap-3 p-4">
          <span className="min-w-0">
            <span className="block truncate font-medium transition-colors group-hover:text-accent">{video.title}</span>
            <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {video.category}
            </span>
          </span>
          <motion.span
            className="text-muted"
            variants={{ hover: { x: 4, color: "var(--accent)" } }}
            transition={{ duration: 0.3 }}
          >
            →
          </motion.span>
        </span>
      </motion.button>
    </motion.li>
  );
}

function VideoModal({ video, onClose }: { video: Video; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-[150] grid place-items-center bg-black/60 p-4 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        layoutId={`thumb-${video.youtubeId}`}
        className="glass-strong relative w-full max-w-5xl overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        transition={{ duration: 0.6, ease: easeOutQuint }}
      >
        <div className="relative aspect-video bg-black">
          <iframe
            src={youtubeEmbed(video.youtubeId)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <div className="flex items-center justify-between gap-4 p-4 md:p-5">
          <div className="min-w-0">
            <p className="truncate font-display text-2xl uppercase md:text-3xl">{video.title}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {video.category} · {video.duration}
            </p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close video"
            className="glass grid size-11 shrink-0 place-items-center rounded-full transition hover:bg-accent"
          >
            <X size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
