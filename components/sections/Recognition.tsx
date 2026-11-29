"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, GraduationCap, ImageIcon, Medal, Mic, Rocket, Trophy, X } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";
import { CertificateFolder } from "@/components/ui/CertificateFolder";
import { CountUp } from "@/components/ui/CountUp";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { type AwardKind, awards, certifications } from "@/data/content";
import { about } from "@/data/about";
import { easeOutQuint, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;
const samplePhotos = [about.photo.src, "/about-camera.webp"];
type Award = (typeof awards)[number];

// One 16:9 frame for every gallery photo. Photos of other shapes sit on a blurred copy of themselves.
const GALLERY_RATIO = 16 / 9;
const GALLERY_SIZES = "(max-width: 768px) 95vw, 768px";

type Slide = { kind: "photo"; src: string } | { kind: "video"; id: string };

const postButton =
  "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-accent px-3 py-1 text-[11px] font-medium text-bg transition hover:shadow-[var(--accent-glow)]";
const icons: Record<AwardKind, typeof Trophy> = {
  champion: Trophy,
  award: Medal,
  speaker: Mic,
  academic: GraduationCap,
  event: Rocket,
};

export function Recognition() {
  const [openAward, setOpenAward] = useState<Award | null>(null);
  const [scrollingUp, setScrollingUp] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (position) => {
    const previous = scrollY.getPrevious();
    if (previous !== undefined && position !== previous && position >= 0) {
      setScrollingUp(position < previous);
    }
  });
  const stats = [
    { value: awards.filter((a) => a.kind === "champion").length, label: "Championships" },
    { value: awards.length, label: "Awards & honors" },
    { value: awards.filter((a) => a.kind === "speaker").length, label: "Speaking invites" },
    { value: certifications.length, label: "Certifications" },
  ];

  return (
    <section id="recognition" className="relative isolate scroll-mt-16 pb-8 pt-24 md:py-32">
      <GlowBlobs blobs={[{ x: "55%", y: "5%", size: 520 }, { x: "-10%", y: "55%", size: 460, delay: 4 }, { x: "60%", y: "80%", size: 420, delay: 8 }]} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="07">Recognition</SectionLabel>
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.12)}
          className="mt-8 font-display text-[clamp(2.75rem,8vw,7.5rem)] uppercase leading-[0.9]"
        >
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">Awards</motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">
              & <span className="font-serif normal-case italic text-accent">milestones.</span>
            </motion.span>
          </span>
        </motion.h2>

        {/* Count-up stats */}
        <dl className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: 0.7, ease: easeOutQuint, delay: i * 0.08 }}
              className="glass rounded-2xl p-5"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-5xl md:text-7xl">
                <CountUp to={s.value} pad={2} />
              </dd>
              <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:text-xs">{s.label}</dd>
            </motion.div>
          ))}
        </dl>

        {/* Bento of awards */}
        <ul
          aria-label="Awards and milestones"
          className="relative isolate mt-10 flex flex-col gap-2 pb-12 md:grid md:grid-flow-dense md:grid-cols-2 md:gap-3 md:pb-0 lg:grid-cols-4"
        >
          {awards.map((a, i) => {
            const Icon = icons[a.kind];
            const champ = a.kind === "champion";
            const wide = a.title === "Dean’s Lister";
            const key = a.title + a.event;
            const cover = a.photos?.[0];
            return (
              <motion.li
                key={key}
                initial={{ opacity: 0, y: 40, rotate: i % 2 ? 1.5 : -1.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease: easeOutQuint, delay: (i % 4) * 0.06 }}
                style={{ "--award-stack-offset": `${i * 2}px` } as CSSProperties}
                className={`group relative min-w-0 overflow-hidden rounded-2xl p-4 max-md:bg-surface! md:p-5 ${scrollingUp ? "" : "max-md:motion-safe:sticky max-md:motion-safe:top-[calc(4.5rem+var(--award-stack-offset))]"} ${
                  champ
                    ? "glass border-accent/40 [background:linear-gradient(150deg,color-mix(in_srgb,var(--accent)_38%,transparent),color-mix(in_srgb,var(--accent-deep)_60%,transparent))] sm:col-span-2"
                    : "glass"
                } ${wide ? "lg:col-span-full lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-6 lg:py-3" : ""}`}
              >
                {/* Shine sweep on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                />
                <div className={`flex items-start justify-between gap-4 ${wide ? "lg:items-center" : ""}`}>
                  <span
                    className={`grid size-11 place-items-center rounded-xl ${champ ? "bg-accent text-bg" : "bg-white/5 text-accent"}`}
                  >
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted">
                    {a.date}
                    <ImageIcon aria-hidden size={13} className="text-accent" />
                    <span className="text-accent md:hidden">Tap to view</span>
                  </span>
                </div>
                <p className={`mt-6 font-display uppercase leading-none ${champ ? "text-4xl md:text-5xl" : "text-2xl"} ${wide ? "lg:mt-0" : ""}`}>
                  {a.title}
                </p>
                <p className={`mt-2 text-sm leading-snug text-text/70 ${wide ? "lg:mt-0 lg:text-right lg:transition-transform lg:duration-300 lg:group-hover:-translate-x-28 motion-reduce:transition-none" : ""}`}>{a.event}</p>
                <button
                  type="button"
                  aria-label={`Open ${cover ? "photo" : "sample photo"} gallery for ${a.title}, ${a.event}`}
                  aria-haspopup="dialog"
                  onClick={() => setOpenAward(a)}
                  className="absolute inset-0 z-20 rounded-2xl focus-visible:outline-offset-[-3px]"
                />
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-0 z-10 overflow-hidden bg-surface-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none ${wide ? "lg:hidden" : ""}`}
                >
                  <Image
                    src={cover ?? samplePhotos[0]}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 35vw"
                    className="scale-90 object-cover object-[center_32%] transition-transform duration-500 group-hover:scale-100 motion-reduce:scale-100 motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-bg via-accent-deep/65 to-transparent" />
                  {!cover && <span className="absolute right-3 top-3 rounded-full bg-bg/90 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-text">Sample photo</span>}
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-bg via-bg/90 to-transparent px-4 pb-4 pt-5">
                    <p className="font-display text-xl uppercase leading-tight text-text">{a.title}</p>
                    <p className="mt-1 text-xs leading-snug text-text/95">{a.event}</p>
                  </div>
                </div>
                {wide && (
                  <div aria-hidden className="pointer-events-none absolute inset-y-1.5 right-2 hidden w-28 overflow-hidden rounded-lg bg-accent-deep/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none lg:block">
                    <Image src={cover ?? samplePhotos[0]} alt="" fill sizes="112px" className="scale-95 object-cover object-[center_28%] transition-transform duration-500 group-hover:scale-100 motion-reduce:scale-100 motion-reduce:transition-none" />
                    {!cover && <span className="absolute bottom-1 right-1 rounded bg-bg/90 px-1.5 py-0.5 font-mono text-[8px] uppercase text-text">Sample</span>}
                  </div>
                )}
              </motion.li>
            );
          })}
        </ul>
        {openAward && <AwardGallery award={openAward} onClose={() => setOpenAward(null)} />}

        {/* Certificates folder */}
        <div className="mt-10 grid items-center gap-3 md:mt-24 md:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-4xl uppercase leading-none md:text-5xl">
              Certifications <span className="font-serif normal-case italic text-accent">& training</span>
            </h3>
            <ul className="mt-6 space-y-2">
              {certifications.map((c) => (
                <li key={c.name} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2 text-sm">
                  <span>
                    {c.name} <span className="text-muted">· {c.issuer}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-muted">{c.date}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <CertificateFolder certificates={certifications} holder={about.fullName} />
          </div>
        </div>
      </div>
    </section>
  );
}

function AwardGallery({ award, onClose }: { award: Award; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [closing, setClosing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const eventRef = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const [postsOpen, setPostsOpen] = useState(false);
  const photos = award.photos?.length ? award.photos : samplePhotos;
  const isSample = photos === samplePhotos;
  // Photos first, then the award's YouTube video (if any) as the last slide.
  const slides: Slide[] = [
    ...photos.map((src) => ({ kind: "photo" as const, src })),
    ...(award.video ? [{ kind: "video" as const, id: award.video }] : []),
  ];
  const posts = award.posts ?? [];
  const slide = slides[index];
  // Photos the viewer is likely to open next (the next two and the previous one), fetched in the background.
  const upcoming = [...new Set([1, 2, -1].map((step) => slides[(index + step + slides.length) % slides.length]))]
    .filter((s): s is Extract<Slide, { kind: "photo" }> => s.kind === "photo" && s !== slide)
    .map((s) => s.src);
  // 0 until the viewer first navigates: the opening photo gets the scan, later ones the grid wipe.
  const [lastDirection, setLastDirection] = useState(0);
  // The photo being left stays underneath the next one so the switch cross-fades instead of flashing dark.
  const [previousSrc, setPreviousSrc] = useState<string | null>(null);
  const move = (direction: number) => {
    setLastDirection(direction);
    setPreviousSrc(slide.kind === "photo" ? slide.src : null);
    setIndex((current) => (current + direction + slides.length) % slides.length);
  };
  const requestClose = () => {
    if (reduce) dialogRef.current?.close();
    else setClosing(true);
  };

  // Only offer "Read more" when the one-line subheading is actually cut off.
  useLayoutEffect(() => {
    const el = eventRef.current;
    if (!el || expanded) return;
    const check = () => setOverflowing(el.scrollWidth > el.clientWidth + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [expanded]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <motion.dialog
      id="recognition-gallery"
      ref={dialogRef}
      initial={reduce ? false : { opacity: 0, scale: 0.97, y: 12 }}
      animate={closing ? { opacity: 0, scale: 0.97, y: 8 } : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : closing ? 0.3 : 0.48, ease: easeOutQuint }}
      onAnimationComplete={() => {
        if (closing) dialogRef.current?.close();
      }}
      aria-labelledby="award-gallery-title"
      aria-describedby="award-gallery-event"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        requestClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
      onKeyDown={(event) => {
        if (slides.length < 2) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      // One fixed frame for every photo, sized so the photo stays within ~62% of the screen height.
      style={{ width: `min(calc(100% - 1.5rem), 48rem, calc(62dvh * ${GALLERY_RATIO}))` }}
      className={`m-auto max-h-[92dvh] max-w-none overflow-y-auto rounded-2xl border p-0 text-text transition-[background-color,border-color] duration-300 backdrop:transition-[background-color,backdrop-filter] backdrop:duration-300 ${closing ? "border-transparent bg-transparent backdrop:bg-bg/0 backdrop:backdrop-blur-none" : "border-accent/30 bg-surface backdrop:bg-bg/85 backdrop:backdrop-blur-md"}`}
    >
      <div>
        <header className="relative bg-linear-to-r from-accent-deep/75 to-surface px-4 py-3 sm:px-5">
          {/* Close sits in the corner so it doesn't push the subheading down. */}
          <button type="button" aria-label="Close gallery" onClick={requestClose} className="absolute right-3 top-2 grid size-9 place-items-center rounded-full border border-line text-text hover:border-accent sm:right-4">
            <X aria-hidden size={17} />
          </button>
          <h3 id="award-gallery-title" className="pr-14 font-display text-2xl uppercase leading-tight">{award.title}</h3>
          <div className="mt-2 flex items-start justify-between gap-3">
            <div className="min-w-0 text-sm text-muted">
              <p ref={eventRef} id="award-gallery-event" className={expanded ? "" : "truncate"}>{award.event}</p>
              {(overflowing || expanded) && (
                <button type="button" aria-expanded={expanded} onClick={() => setExpanded((open) => !open)} className="text-xs text-accent hover:underline">
                  {expanded ? "Show less" : "Read more"}
                </button>
              )}
            </div>
            {posts.length === 1 && (
              <a href={posts[0].url} target="_blank" rel="noopener noreferrer" className={postButton}>
                View post <ArrowUpRight aria-hidden size={12} />
              </a>
            )}
            {posts.length > 1 && (
              <div className="relative shrink-0">
                <button type="button" aria-expanded={postsOpen} aria-controls="award-posts" onClick={() => setPostsOpen((open) => !open)} className={postButton}>
                  View posts ({posts.length}) <ChevronDown aria-hidden size={12} className={`transition-transform ${postsOpen ? "rotate-180" : ""}`} />
                </button>
                {postsOpen && (
                  <ul id="award-posts" className="absolute right-0 top-full z-30 mt-1.5 w-56 overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-xl">
                    {posts.map((post) => (
                      <li key={post.url}>
                        <a href={post.url} target="_blank" rel="noopener noreferrer" onClick={() => setPostsOpen(false)} className="flex items-center justify-between gap-2 px-3 py-2 text-xs text-text hover:bg-accent/15">
                          {post.label} <ArrowUpRight aria-hidden size={12} className="shrink-0 text-accent" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </header>
        <div
          style={{ aspectRatio: GALLERY_RATIO }}
          className="relative w-full touch-pan-y overflow-hidden bg-bg"
          onTouchStart={(event) => { touchStart.current = event.touches[0]?.clientX ?? null; }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            if (slides.length < 2) return;
            const end = event.changedTouches[0]?.clientX;
            const start = touchStart.current;
            touchStart.current = null;
            if (start !== null && end !== undefined && Math.abs(end - start) > 45) move(end < start ? 1 : -1);
          }}
        >
          {slide.kind === "video" ? (
            <iframe
              key={slide.id}
              src={`https://www.youtube-nocookie.com/embed/${slide.id}?rel=0`}
              title={`${award.title} — video`}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <>
            {previousSrc && (
              <div aria-hidden className="absolute inset-0">
                <Image src={previousSrc} alt="" fill sizes={GALLERY_SIZES} className="scale-110 object-cover opacity-60 blur-2xl" />
                <Image src={previousSrc} alt="" fill sizes={GALLERY_SIZES} className="object-contain" />
              </div>
            )}
            <GalleryPhoto
              key={index}
              src={slide.src}
              alt={isSample ? "Sample photo" : `${award.event}, photo ${index + 1}`}
              direction={lastDirection}
            />
            </>
          )}
          {isSample && <span className="absolute right-3 top-3 rounded-full border border-line bg-bg/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider">Sample photo</span>}
          {/* Same src and sizes as GalleryPhoto, so the browser already has these when Next is pressed. */}
          <div hidden>
            {upcoming.map((src) => (
              <Image key={src} src={src} alt="" fill loading="eager" sizes={GALLERY_SIZES} />
            ))}
          </div>
        </div>
        {slides.length > 1 && (
          <div className="flex items-center justify-between px-4 py-2">
            <button type="button" aria-label="Previous" onClick={() => move(-1)} className="grid size-11 place-items-center rounded-full border border-line text-accent hover:border-accent"><ChevronLeft aria-hidden size={20} /></button>
            <p aria-live="polite" className="font-mono text-xs tabular-nums text-muted">
              {slide.kind === "video" ? "Video · " : ""}{index + 1} / {slides.length}
            </p>
            <button type="button" aria-label="Next" onClick={() => move(1)} className="grid size-11 place-items-center rounded-full border border-line text-accent hover:border-accent"><ChevronRight aria-hidden size={20} /></button>
          </div>
        )}
      </div>
    </motion.dialog>
  );
}

// Grid wipe used when moving between photos (the opening photo uses the scan line instead).
const GRID_COLS = 8;
const GRID_ROWS = 5;
const gridCells = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, i) => ({ col: i % GRID_COLS, row: Math.floor(i / GRID_COLS) }));
const gridLines = {
  backgroundImage:
    "linear-gradient(to right, color-mix(in srgb, var(--accent) 55%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--accent) 55%, transparent) 1px, transparent 1px)",
  backgroundSize: `${100 / GRID_COLS}% ${100 / GRID_ROWS}%`,
};

function GalleryPhoto({ src, alt, direction }: { src: string; alt: string; direction: number }) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const reduce = useReducedMotion();
  const ready = status === "ready";
  const scan = direction === 0;
  const scanDuration = 0.82;
  const scanDelay = 0.12;
  const cellDelay = (col: number, row: number) => ((direction < 0 ? GRID_COLS - 1 - col : col) + row) * 0.035;

  return (
    <>
      {status === "error" && (
        <p className="absolute inset-0 grid place-items-center text-sm text-muted">Photo unavailable</p>
      )}
      <motion.div
        initial={false}
        animate={
          scan
            ? { opacity: ready || !reduce ? 1 : 0, clipPath: ready || reduce ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }
            : { opacity: ready ? 1 : 0, scale: ready || reduce ? 1 : 1.03 }
        }
        transition={
          scan
            ? { delay: reduce ? 0 : scanDelay, duration: reduce ? 0 : scanDuration, ease: easeOutQuint }
            : { duration: reduce ? 0 : 0.6, ease: "easeInOut" }
        }
        className="absolute inset-0"
      >
        <Image
          src={src}
          alt=""
          aria-hidden
          fill
          sizes={GALLERY_SIZES}
          className="scale-110 object-cover opacity-60 blur-2xl"
        />
        <Image
          src={src}
          alt={alt}
          fill
          loading="eager"
          sizes={GALLERY_SIZES}
          className="object-contain"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      </motion.div>
      {!scan && !reduce && status !== "error" && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {/* The previous photo stays underneath (see AwardGallery), so the new one cross-fades over it
              while a faint accent wave runs across the cells — no dark frame in between. */}
          <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`, gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)` }}>
            {gridCells.map(({ col, row }) => (
              <motion.span
                key={`${col}-${row}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: ready ? [0, 0.28, 0] : 0 }}
                transition={{ delay: ready ? cellDelay(col, row) : 0, duration: 0.45, ease: "easeOut" }}
                className="bg-accent"
              />
            ))}
          </div>
          {/* Accent grid lines flash over the wipe. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? [0.9, 0.9, 0] : 0.6 }}
            transition={ready ? { duration: 0.9, times: [0, 0.55, 1] } : { duration: 0.2 }}
            className="absolute inset-0"
            style={gridLines}
          />
        </div>
      )}
      {scan && ready && !reduce && (
        <motion.span
          aria-hidden
          initial={{ top: "0%", opacity: 0 }}
          animate={{ top: "100%", opacity: [0, 1, 1, 0] }}
          transition={{
            top: { delay: scanDelay, duration: scanDuration, ease: easeOutQuint },
            opacity: { delay: scanDelay, duration: scanDuration, times: [0, 0.08, 0.85, 1] },
          }}
          className="pointer-events-none absolute inset-x-3 h-px bg-accent shadow-[0_0_8px_2px_var(--accent)]"
        >
          <span className="absolute inset-x-0 bottom-0 h-9 bg-linear-to-t from-accent/25 to-transparent" />
        </motion.span>
      )}
    </>
  );
}
