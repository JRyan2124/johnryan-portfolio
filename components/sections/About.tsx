"use client";

import { motion } from "framer-motion";
import { CameraPortrait } from "@/components/ui/CameraPortrait";
import { GlowBlobs } from "@/components/ui/GlowBlobs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { about, education } from "@/data/about";
import { videos } from "@/data/profile";
import { fadeUp, maskReveal, stagger } from "@/lib/motion";

const inView = { once: true, margin: "-100px" } as const;

export function About() {
  const stats = [
    { value: String(videos.length).padStart(2, "0"), label: "Video productions" },
    { value: "2018", label: "Freelancing since" },
    { value: "BSIT", label: "Software Development" },
  ];

  return (
    <section id="about" className="relative isolate scroll-mt-16 py-24 md:py-32">
      <GlowBlobs blobs={[{ x: "-5%", y: "45%", size: 460 }, { x: "70%", y: "70%", size: 380, delay: 4 }]} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionLabel index="02">About</SectionLabel>

      {/* Headline: brutal sans + soft serif */}
      <motion.h2
        initial="hidden"
        whileInView="show"
        viewport={inView}
        variants={stagger(0.12)}
        className="mt-8 font-display text-[clamp(3rem,9vw,8.5rem)] uppercase leading-[0.9]"
      >
        <span className="block overflow-hidden">
          <motion.span variants={maskReveal} className="block">
            {about.headline.before}
          </motion.span>
        </span>
        <span className="block overflow-hidden">
          <motion.span variants={maskReveal} className="block">
            <span className="font-serif normal-case italic text-accent">{about.headline.highlight}</span>{" "}
            {about.headline.after}
          </motion.span>
        </span>
      </motion.h2>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
        {/* Camera photo, blended into the background with a viewfinder overlay */}
        <div className="md:col-span-5">
          <CameraPortrait
            src={about.photo.src}
            alt={about.photo.alt}
            aspect={about.photo.aspect}
            caption={about.photo.caption}
          />
        </div>

        {/* Bio + stats + education */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={stagger(0.1)}
          className="md:col-span-7 md:col-start-6 md:self-center"
        >
          {about.bio.map((p, i) => (
            <motion.p
              key={i}
              variants={fadeUp}
              className={`max-w-prose leading-relaxed ${i === 0 ? "text-lg text-text md:text-xl" : "mt-5 text-muted"}`}
            >
              {p}
            </motion.p>
          ))}

          <motion.dl variants={fadeUp} className="mt-12 grid grid-cols-3 border-y border-line">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-6 ${i > 0 ? "border-l border-line pl-4 md:pl-6" : ""}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl md:text-6xl">{s.value}</dd>
                <dd className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted md:text-xs">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          <motion.h3 variants={fadeUp} className="mt-12 font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Education
          </motion.h3>
          <ul className="mt-4">
            {education.map((e) => (
              <motion.li
                key={e.detail}
                variants={fadeUp}
                className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-b border-line py-5 transition-colors hover:border-accent/60"
              >
                <p className="font-medium transition-colors group-hover:text-accent">{e.school}</p>
                <p className="font-mono text-xs text-muted">{e.years}</p>
                <p className="text-sm text-muted">{e.detail}</p>
                {e.honor && (
                  <p className="font-serif text-sm italic text-text/80">{e.honor}</p>
                )}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
