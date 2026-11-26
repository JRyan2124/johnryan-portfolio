"use client";

import { motion } from "framer-motion";
import { GraduationCap, Medal, Mic, Rocket, Trophy } from "lucide-react";
import { CertificateFolder } from "@/components/ui/CertificateFolder";
import { CountUp } from "@/components/ui/CountUp";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { type AwardKind, awards, certifications } from "@/data/content";
import { about } from "@/data/about";
import { easeOutQuint, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;
const icons: Record<AwardKind, typeof Trophy> = {
  champion: Trophy,
  award: Medal,
  speaker: Mic,
  academic: GraduationCap,
  event: Rocket,
};

export function Recognition() {
  const stats = [
    { value: awards.filter((a) => a.kind === "champion").length, label: "Championships" },
    { value: awards.length, label: "Awards & honors" },
    { value: awards.filter((a) => a.kind === "speaker").length, label: "Speaking invites" },
    { value: certifications.length, label: "Certifications" },
  ];

  return (
    <section id="recognition" className="relative isolate scroll-mt-16 py-24 md:py-32">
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
            <motion.span variants={maskReveal} className="block">Work, leadership</motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span variants={maskReveal} className="block">
              & <span className="font-serif normal-case italic text-accent">recognition.</span>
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
        <ul className="mt-10 grid grid-flow-dense grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a, i) => {
            const Icon = icons[a.kind];
            const champ = a.kind === "champion";
            return (
              <motion.li
                key={a.title + a.event}
                initial={{ opacity: 0, y: 40, rotate: i % 2 ? 1.5 : -1.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease: easeOutQuint, delay: (i % 4) * 0.06 }}
                whileHover={{ y: -6 }}
                className={`group relative overflow-hidden rounded-2xl p-5 ${
                  champ
                    ? "glass border-accent/40 [background:linear-gradient(150deg,color-mix(in_srgb,var(--accent)_38%,transparent),color-mix(in_srgb,var(--accent-deep)_60%,transparent))] sm:col-span-2"
                    : "glass"
                }`}
              >
                {/* Shine sweep on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`grid size-11 place-items-center rounded-xl ${champ ? "bg-accent text-bg" : "bg-white/5 text-accent"}`}
                  >
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">{a.date}</span>
                </div>
                <p className={`mt-6 font-display uppercase leading-none ${champ ? "text-4xl md:text-5xl" : "text-2xl"}`}>
                  {a.title}
                </p>
                <p className="mt-2 text-sm leading-snug text-text/70">{a.event}</p>
              </motion.li>
            );
          })}
        </ul>

        {/* Certificates folder */}
        <div className="mt-24 grid items-center gap-10 lg:grid-cols-12">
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
