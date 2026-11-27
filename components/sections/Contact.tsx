"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, ArrowUpRight, BriefcaseBusiness, Check, Code2, Copy, Mail, MapPin, MonitorPlay, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { Magnetic } from "@/components/ui/Magnetic";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TiltCard } from "@/components/ui/TiltCard";
import { contact } from "@/data/content";
import { profile } from "@/data/profile";
import { easeOutQuint, fadeUp, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;

function useLocalTime(timeZone: string) {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-PH", { timeZone, hour: "numeric", minute: "2-digit", second: "2-digit" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useLocalTime(contact.timezone);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const socials = [
    { label: "Email", href: `mailto:${contact.email}`, icon: Mail },
    { label: "GitHub", href: contact.github, icon: Code2 },
    { label: "YouTube", href: profile.youtubeChannel, icon: MonitorPlay },
    { label: "Facebook", href: contact.facebook, icon: UsersRound },
    { label: "LinkedIn", href: contact.linkedin, icon: BriefcaseBusiness },
  ];

  return (
    <section id="contact" className="relative isolate scroll-mt-16 overflow-hidden pb-10 pt-10 md:pt-32 lg:pt-20">
      <GlowBlobs
        blobs={[
          { x: "50%", y: "20%", size: 640 },
          { x: "-15%", y: "50%", size: 480, delay: 3 },
          { x: "75%", y: "60%", size: 420, color: "color-mix(in srgb, var(--accent-deep) 90%, transparent)", delay: 6 },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionLabel index="08">Start a conversation</SectionLabel>

        <div className="mt-8 grid items-center gap-12 lg:mt-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={inView}
              variants={stagger(0.12)}
              className="font-display text-[clamp(3rem,9vw,8.5rem)] uppercase leading-[0.88] lg:text-[clamp(3.5rem,5.5vw,6rem)] lg:leading-none"
            >
              {contact.headline.map((line, i) => (
                <span key={line} className="block overflow-hidden lg:whitespace-nowrap lg:pb-[0.07em]">
                  <motion.span variants={maskReveal} className="block">
                    {i === contact.headline.length - 1 ? (
                      <span className="font-serif normal-case italic text-accent">{line}</span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </motion.h2>

            <motion.div initial="hidden" whileInView="show" viewport={inView} variants={stagger(0.1, 0.3)}>
              <motion.p variants={fadeUp} className="mt-8 max-w-lg text-lg text-text/80 lg:mt-5">
                {contact.body}
              </motion.p>

              {/* Email: big magnetic pill + copy */}
              <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-2 md:mt-10 md:gap-3 lg:mt-6">
                <Magnetic strength={0.25}>
                  <a
                    href={`mailto:${contact.email}`}
                    className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent py-1.5 pl-3.5 pr-2 text-xs font-medium text-bg transition hover:shadow-[var(--accent-glow)] md:gap-3 md:py-4 md:pl-7 md:pr-4 md:text-lg lg:py-1.5"
                  >
                    <span className="break-all">{contact.email}</span>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-black/25 transition-transform group-hover:rotate-45 md:size-9">
                      <ArrowUpRight className="size-3.5 md:size-[18px]" />
                    </span>
                  </a>
                </Magnetic>
                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="glass relative grid size-11 place-items-center rounded-full transition hover:border-white/30 md:size-14 lg:size-12"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "ok" : "copy"}
                      initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.4, opacity: 0, rotate: 30 }}
                      transition={{ duration: 0.25 }}
                    >
                      {copied ? <Check className="size-4 text-accent md:size-[18px]" /> : <Copy className="size-4 md:size-[18px]" />}
                    </motion.span>
                  </AnimatePresence>
                  <AnimatePresence>
                    {copied && (
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: -6 }}
                        exit={{ opacity: 0 }}
                        className="glass-strong absolute -top-10 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em]"
                      >
                        Copied!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>

              {/* Socials + local time */}
              <motion.div variants={fadeUp} className="mt-4 grid grid-cols-3 gap-2 md:mt-8 md:flex md:flex-wrap md:gap-3 lg:mt-5 lg:flex-nowrap lg:gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <Magnetic key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="glass group inline-flex min-h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1.5 text-xs transition hover:border-accent/60 md:w-auto md:gap-2 md:px-5 md:py-3 md:text-sm lg:gap-1.5 lg:px-2.5 lg:py-2 lg:text-xs xl:px-3"
                    >
                      <Icon className="size-3.5 shrink-0 text-accent md:size-4" />
                      {label}
                      <ArrowUpRight className="hidden size-3.5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text md:block lg:hidden xl:block" />
                    </a>
                  </Magnetic>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 60, rotate: 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={inView}
            transition={{ duration: 1.1, ease: easeOutQuint }}
            className="mx-auto w-full max-w-sm lg:relative lg:-left-5 lg:col-span-5 xl:-left-8"
          >
            <TiltCard max={8}>
              <div className="glass overflow-hidden rounded-3xl">
                <div
                  className="relative isolate aspect-[4/5] overflow-hidden"
                  style={{ background: "radial-gradient(ellipse at 50% 68%, var(--accent-deep), transparent 72%)" }}
                >
                  <div aria-hidden className="contact-portrait-mesh pointer-events-none absolute inset-0" />
                  <Image
                    src="/portrait-formal-9f495fda.webp"
                    alt={`${profile.name} in a suit, adjusting his sunglasses`}
                    fill
                    sizes="(max-width: 1024px) 80vw, 400px"
                    className="object-contain object-bottom [filter:drop-shadow(0_8px_16px_rgb(0_0_0_/0.7))]"
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-accent-deep/55 via-transparent to-transparent" />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-white/10 p-5">
                  <span className="flex items-center gap-2 text-sm">
                    <MapPin size={15} className="text-accent" /> {profile.location}
                  </span>
                  <span className="flex items-center gap-2 font-mono text-xs text-muted">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex size-2 rounded-full bg-accent" />
                    </span>
                    {time ?? "—"} PHT
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      <Footer />
    </section>
  );
}

function Footer() {
  const letters = profile.name.toUpperCase().split("");
  return (
    <footer className="mx-auto mt-28 max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Giant outlined name — letters fill red and jump on hover */}
      <p aria-hidden className="flex select-none justify-between font-display text-[clamp(2.5rem,12vw,5rem)] uppercase leading-none md:text-[clamp(3.5rem,17vw,16rem)]">
        {letters.map((ch, i) =>
          ch === " " ? (
            <span key={i} className="w-[0.25em]" />
          ) : (
            <motion.span
              key={i}
              className="text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_rgba(242,242,242,0.35)] hover:text-accent hover:[-webkit-text-stroke:1px_var(--accent)]"
              whileHover={{ y: -18 }}
              transition={{ type: "spring", stiffness: 400, damping: 12 }}
            >
              {ch}
            </motion.span>
          ),
        )}
      </p>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name} · {profile.tagline}</span>
        <Magnetic>
          <a href="#top" className="glass group inline-flex items-center gap-2 rounded-full px-4 py-2 text-text">
            Back to top
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-1" />
          </a>
        </Magnetic>
      </div>
    </footer>
  );
}
