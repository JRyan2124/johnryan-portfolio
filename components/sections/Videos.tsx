"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useHydratedReducedMotion } from "@/lib/useHydratedReducedMotion";
import { ArrowUpRight, Award, Clock, MonitorPlay, Play, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { Magnetic } from "@/components/ui/Magnetic";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Thumb } from "@/components/ui/Thumb";
import { cicsHymn, facebookEmbed, facebookVideos, profile, type MobileVideoCategory, type PortfolioVideo, type Video, type VideoCategory, videoCategories, videoList, videos, youtubeEmbed, youtubeUrl } from "@/data/profile";
import { easeOutQuint, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;
const PAGE = 9;
const isAccreditationFollowUp = (video: Video) => video.title.startsWith("CICS Accreditation —") && video.youtubeId !== "1wbASitdvnE";
const portfolioVideos = [
  ...videoList.filter((video) => !isAccreditationFollowUp(video)),
  // The CICS Hymn sits right after the CICS Study Center promo.
  ...facebookVideos.flatMap((video) => (video.title.startsWith("CICS Study Center — Promotional") ? [video, cicsHymn] : [video])),
  ...videoList.filter(isAccreditationFollowUp),
];
const videoKey = (video: PortfolioVideo) => "facebookUrl" in video ? video.facebookUrl : video.youtubeId;

function VideoThumbnail({ video, sizes }: { video: PortfolioVideo; sizes: string }) {
  return "facebookUrl" in video
    ? <Image src={video.thumbnail} alt="" fill sizes={sizes} className="object-cover" />
    : video.thumbnail
      ? <Image src={video.thumbnail} alt="" fill sizes={sizes} className="object-cover" />
      : <Thumb id={video.youtubeId} alt="" sizes={sizes} className="object-cover" />;
}

export function Videos() {
  const [filter, setFilter] = useState<(typeof videoCategories)[number]>("All");
  const [showAll, setShowAll] = useState(false);
  const [playing, setPlaying] = useState<PortfolioVideo | null>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const collapseFrame = useRef<number | null>(null);
  const reduce = useHydratedReducedMotion();

  const cancelCollapse = useCallback(() => {
    if (collapseFrame.current !== null) cancelAnimationFrame(collapseFrame.current);
    collapseFrame.current = null;
  }, []);

  useEffect(() => cancelCollapse, [cancelCollapse]);

  const toggleVideos = () => {
    if (!showAll) {
      setShowAll(true);
      return;
    }
    if (collapseFrame.current !== null) return;

    const grid = gridRef.current;
    const lastKeptCard = grid?.children[PAGE - 1];
    if (!grid || !lastKeptCard) {
      setShowAll(false);
      return;
    }

    // Move to the retained cards before removing the rows below them.
    const start = window.scrollY;
    const gridStart = start + grid.getBoundingClientRect().top - 72;
    const target = Math.max(0, gridStart, start + lastKeptCard.getBoundingClientRect().bottom - window.innerHeight + 132);
    if (reduce || target >= start) {
      if (target < start) window.scrollTo({ top: target, behavior: "instant" });
      setShowAll(false);
      return;
    }

    const startedAt = performance.now();
    const scroll = (now: number) => {
      const progress = Math.min((now - startedAt) / 440, 1);
      const eased = 1 - (1 - progress) ** 3;
      window.scrollTo({ top: start + (target - start) * eased, behavior: "instant" });
      if (progress < 1) {
        collapseFrame.current = requestAnimationFrame(scroll);
      } else {
        collapseFrame.current = null;
        setShowAll(false);
      }
    };
    collapseFrame.current = requestAnimationFrame(scroll);
  };

  const featured = videos.find((v) => v.featured) ?? videos[0];
  const rest = portfolioVideos.filter((v) => v !== featured && (filter === "All" || v.category === filter));
  const shown = showAll ? rest : rest.slice(0, PAGE);
  const openVideo = (video: PortfolioVideo) => setPlaying(video);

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
            {profile.productions} productions — films, institutional reports, promos and infomercials. Directed, shot and
            edited. Here are {portfolioVideos.length} of them.
          </p>
        </div>

        <FeaturedVideo video={featured} onPlay={() => setPlaying(featured)} />

        {/* Phones: videos tucked into category folders instead of a long grid */}
        <VideoFolders featured={featured} onPlay={openVideo} />

        {/* Tablet/desktop: filters + grid */}
        <div className="hidden md:block">
        {/* Filters */}
        <div role="tablist" aria-label="Filter videos" className="mt-16 flex flex-wrap gap-2">
          {videoCategories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={filter === c}
              onClick={() => {
                cancelCollapse();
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
        <motion.ul id="video-grid" ref={gridRef} layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((v, i) => (
              <VideoCard key={videoKey(v)} video={v} index={i} reducedMotion={Boolean(reduce)} onPlay={() => openVideo(v)} />
            ))}
          </AnimatePresence>
        </motion.ul>

        </div>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          {rest.length > PAGE && (
            <div className="hidden md:block">
            <Magnetic>
              <button
                type="button"
                aria-expanded={showAll}
                aria-controls="video-grid"
                onClick={toggleVideos}
                className="glass rounded-full px-6 py-3 text-sm text-text transition hover:border-white/30"
              >
                {showAll ? "Show less" : `Show all ${rest.length}`}
              </button>
            </Magnetic>
            </div>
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
  const reduce = useHydratedReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-4%", "4%"]);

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
        className="group relative block w-full text-left"
      >
        {/* Always a 16:9 rectangle, like the video itself */}
        <span className="relative block aspect-video overflow-hidden">
          <motion.span className="absolute inset-[-6%] block" style={{ y: imgY }}>
            <Thumb
              id={video.youtubeId}
              hd
              alt={video.title}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover transition duration-1000 group-hover:scale-105"
            />
          </motion.span>
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10 md:from-black/85" />

          {/* Pulsing play button */}
          <span className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
            <span className="absolute size-16 animate-ping rounded-full bg-accent/30 md:size-24" />
            <span className="glass relative grid size-14 place-items-center rounded-full transition duration-300 group-hover:scale-110 group-hover:bg-accent md:size-20">
              <Play size={22} className="translate-x-0.5" fill="currentColor" />
            </span>
          </span>
        </span>

        {/* Info: below the video on phones, floating glass panel over it on larger screens */}
        <span className="glass flex flex-col gap-2 rounded-b-3xl border-t-0 p-4 md:absolute md:bottom-6 md:left-6 md:max-w-md md:rounded-2xl md:border-t md:p-5">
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

function VideoCard({ video, index, reducedMotion, onPlay }: { video: PortfolioVideo; index: number; reducedMotion: boolean; onPlay: () => void }) {
  const external = "facebookUrl" in video;
  const extraCard = index >= PAGE;
  const delay = extraCard ? (index - PAGE) * 0.19 : (index % 3) * 0.06;
  return (
    <motion.li
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : extraCard ? 0.75 : 0.5, ease: easeOutQuint, delay: reducedMotion ? 0 : delay } }}
      exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.94, transition: { duration: reducedMotion ? 0 : 0.2 } }}
    >
      <motion.button
        onClick={onPlay}
        data-cursor="Play"
        aria-label={external && video.openExternally ? `Watch ${video.title} on Facebook` : `Play ${video.title}`}
        whileHover="hover"
        className="glass group relative block w-full overflow-hidden rounded-2xl text-left"
      >
        <span className="relative block aspect-video overflow-hidden">
          <motion.span
            layoutId={`thumb-${videoKey(video)}`}
            className="absolute inset-0"
            variants={{ hover: { scale: 1.08 } }}
            transition={{ duration: 0.6, ease: easeOutQuint }}
          >
            <VideoThumbnail video={video} sizes="(max-width: 640px) 90vw, 33vw" />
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
            {external ? video.openExternally ? "Watch on Facebook" : "Facebook" : video.duration}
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

function VideoModal({ video, onClose }: { video: PortfolioVideo; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const facebook = "facebookUrl" in video;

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
        layoutId={`thumb-${videoKey(video)}`}
        className="glass-strong relative w-full max-w-5xl overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
        transition={{ duration: 0.6, ease: easeOutQuint }}
      >
        <div className="relative aspect-video bg-black">
          {facebook && video.openExternally ? (
            // Facebook blocks embedding for these posts, so link straight to the post instead.
            <a
              href={video.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute inset-0 block"
            >
              <Image src={video.thumbnail} alt="" fill sizes="(max-width: 1024px) 95vw, 64rem" className="object-cover opacity-60 transition duration-500 group-hover:opacity-75" />
              <span className="absolute inset-0 grid place-items-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-bg transition group-hover:shadow-[var(--accent-glow)]">
                  <Play size={16} fill="currentColor" /> Watch on Facebook <ArrowUpRight aria-hidden size={15} />
                </span>
              </span>
            </a>
          ) : (
          <iframe
            src={facebook ? facebookEmbed(video.facebookUrl) : youtubeEmbed(video.youtubeId)}
            title={video.title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
          )}
        </div>
        <div className="flex items-center justify-between gap-4 p-4 md:p-5">
          <div className="min-w-0">
            <p className="truncate font-display text-2xl uppercase md:text-3xl">{video.title}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
              {video.category} · {facebook ? "Facebook" : video.duration}
            </p>
            {!facebook && <a href={youtubeUrl(video.youtubeId)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs text-accent hover:underline">
              Watch on YouTube <ArrowUpRight aria-hidden size={13} />
            </a>}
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

// Phones only: one folder per category with thumbnails peeking out. Tap a folder and it opens a
// sheet with that category's videos; tap a video to play it.
function VideoFolders({ featured, onPlay }: { featured: Video; onPlay: (v: PortfolioVideo) => void }) {
  const [open, setOpen] = useState<MobileVideoCategory | null>(null);
  const categories: MobileVideoCategory[] = [
    ...videoCategories.filter((category): category is VideoCategory => category !== "All"),
    "Reports",
  ];
  const groups = categories
    .map((category) => ({
      category,
      items: portfolioVideos.filter((video) => {
        const folder = "youtubeId" in video ? video.mobileCategory ?? video.category : video.category;
        return folder === category && video !== featured;
      }),
    }))
    .filter((g) => g.items.length > 0);
  const current = groups.find((g) => g.category === open);

  return (
    <div className="md:hidden">
      <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Browse by folder</p>
      <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-6">
        {groups.map((g, i) => (
          <motion.li
            key={g.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: easeOutQuint, delay: (i % 2) * 0.08 }}
          >
            <button
              onClick={() => setOpen(g.category)}
              aria-label={`Open ${g.category} folder (${g.items.length} ${g.items.length === 1 ? "video" : "videos"})`}
              className="group relative block aspect-[4/3.4] w-full text-left"
            >
              {/* Folder back with tab */}
              <span className="absolute inset-x-0 bottom-0 top-[14%] rounded-xl rounded-tl-none bg-[linear-gradient(160deg,var(--accent-2),var(--accent-deep))] opacity-80" />
              <span className="absolute left-0 top-[6%] h-[12%] w-[42%] rounded-t-lg bg-[var(--accent-2)] opacity-80" />
              {/* Thumbnails peeking out */}
              {g.items.slice(0, 3).map((v, k) => (
                <span
                  key={videoKey(v)}
                  className="absolute left-[10%] right-[10%] top-[18%] aspect-video overflow-hidden rounded-md shadow-lg ring-1 ring-black/30 transition-transform duration-500 group-active:-translate-y-3"
                  style={{ transform: `translateY(${-k * 9}px) rotate(${(k - 1) * 4}deg)`, zIndex: 3 - k }}
                >
                  <VideoThumbnail video={v} sizes="45vw" />
                </span>
              ))}
              {/* Front flap */}
              <span className="glass-strong absolute inset-x-0 bottom-0 z-10 flex h-[52%] flex-col justify-end rounded-xl p-3 [background:linear-gradient(160deg,color-mix(in_srgb,var(--accent)_55%,transparent),color-mix(in_srgb,var(--accent-deep)_92%,transparent))]">
                <span className="font-display text-xl uppercase leading-none">{g.category}</span>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-text/75">
                  {g.items.length} {g.items.length === 1 ? "video" : "videos"}
                </span>
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-end bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${current.category} videos`}
              className="glass-strong max-h-[80svh] w-full overflow-y-auto rounded-t-3xl p-5 pb-8"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease: easeOutQuint }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/20" />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display text-3xl uppercase leading-none">{current.category}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    {current.items.length} {current.items.length === 1 ? "video" : "videos"}
                  </p>
                </div>
                <button
                  onClick={() => setOpen(null)}
                  aria-label="Close folder"
                  className="glass grid size-10 place-items-center rounded-full"
                >
                  <X size={16} />
                </button>
              </div>
              <ul className="mt-5 space-y-3">
                {current.items.map((v, i) => (
                  <motion.li
                    key={videoKey(v)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.4, ease: easeOutQuint }}
                  >
                    <button
                      onClick={() => {
                        setOpen(null);
                        onPlay(v);
                      }}
                      className="glass flex w-full items-center gap-3 rounded-xl p-2 text-left"
                    >
                      <span className="relative aspect-video w-28 shrink-0 overflow-hidden rounded-lg">
                        <VideoThumbnail video={v} sizes="112px" />
                        <span className="absolute inset-0 grid place-items-center bg-black/25">
                          <Play size={14} fill="currentColor" />
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="line-clamp-2 text-sm font-medium">{v.title}</span>
                        <span className="mt-1 flex items-center gap-1 font-mono text-[10px] text-muted">
                          {"facebookUrl" in v ? v.openExternally ? "Watch on Facebook" : "Facebook" : <><Clock size={11} /> {v.duration}</>}
                        </span>
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
