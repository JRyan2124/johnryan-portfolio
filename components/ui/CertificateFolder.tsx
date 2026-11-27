"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { easeOutQuint } from "@/lib/motion";

export type Certificate = { name: string; issuer: string; date: string; image?: string };

type Props = { certificates: Certificate[]; holder: string };

// A folder of certificates. Hover (or tap / focus) and the front flap swings open while the
// certificates fan out above it like a hand of playing cards. Hover a card to lift it.
export function CertificateFolder({ certificates, holder }: Props) {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const n = certificates.length;
  const mid = (n - 1) / 2;
  const spread = n > 1 ? Math.min(13, 70 / (n - 1)) : 0; // degrees between cards

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative h-[310px] w-full max-w-[15.5rem] select-none md:h-[460px] md:w-[min(92vw,560px)] md:max-w-[560px]"
        style={{ perspective: 1400 }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => {
          setOpen(false);
          setLifted(null);
        }}
      >
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          onFocus={() => setOpen(true)}
          aria-expanded={open}
          aria-label={`${open ? "Close" : "Open"} certificates folder (${n} certificates)`}
          className="absolute inset-0 z-0 rounded-3xl"
        />

        {/* Back of the folder with its tab */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[74%] md:h-[62%]">
          <svg viewBox="0 0 560 290" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="folder-back" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#1c8585" />
                <stop offset="1" stopColor="#074047" />
              </linearGradient>
            </defs>
            <path
              d="M24 28 h150 q14 0 22 12 l14 18 h326 q24 0 24 24 v184 q0 24 -24 24 H24 q-24 0 -24 -24 V52 q0 -24 24 -24z"
              fill="url(#folder-back)"
              stroke="rgba(255,255,255,0.12)"
            />
          </svg>
        </div>

        {/* Certificates — fan out like cards */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[16%] flex justify-center">
          {certificates.map((c, i) => {
            const offset = i - mid;
            const isLifted = lifted === i;
            const openState = {
              rotate: offset * spread,
              x: offset * 34,
              y: -150 + Math.abs(offset) * Math.abs(offset) * 6 - (isLifted ? 40 : 0),
              scale: isLifted ? 1.08 : 1,
            };
            const closedState = { rotate: offset * 1.2, x: offset * 2, y: 0, scale: 0.94 };
            return (
              <motion.div
                key={c.name}
                className="pointer-events-auto absolute bottom-0 w-[42%] max-w-[220px] origin-bottom"
                style={{ zIndex: isLifted ? 50 : 10 + i }}
                initial={false}
                animate={open ? openState : closedState}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 170,
                        damping: 18,
                        delay: open ? Math.abs(offset) * 0.04 : (n - Math.abs(offset)) * 0.02,
                      }
                }
                onMouseEnter={() => open && setLifted(i)}
                onMouseLeave={() => setLifted(null)}
              >
                <CertificateCard cert={c} holder={holder} />
              </motion.div>
            );
          })}
        </div>

        {/* Front flap of the folder — swings forward when open */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[60] h-[62%] origin-bottom md:h-[46%]"
          initial={false}
          animate={open ? { rotateX: reduce ? 0 : -38, y: reduce ? 0 : 6 } : { rotateX: 0, y: 0 }}
          transition={{ type: "spring", stiffness: 140, damping: 16 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="glass-strong relative h-full w-full overflow-hidden rounded-2xl border-white/15 [background:linear-gradient(160deg,color-mix(in_srgb,var(--accent)_70%,transparent),color-mix(in_srgb,var(--accent-deep)_92%,transparent))]">
            <span className="absolute inset-x-0 top-0 h-px bg-white/30" />
            <div className="flex h-full flex-col justify-between p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-text/80">Folder / 07</span>
                <span className="glass rounded-full px-2.5 py-1 font-mono text-[10px] text-text">{n} files</span>
              </div>
              <div>
                <p className="font-display text-3xl uppercase leading-none md:text-5xl">Certifications</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={open ? "open" : "closed"}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25 }}
                    className="mt-2 font-serif text-base italic text-text/80"
                  >
                    {open ? "Hover a card to take a closer look" : "Hover or tap to open"}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Name of the lifted certificate */}
      <div className="text-center md:h-12" aria-live="polite">
        <AnimatePresence mode="wait">
          {lifted !== null && (
            <motion.p
              key={lifted}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: easeOutQuint }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted"
            >
              <span className="text-text">{certificates[lifted].name}</span> · {certificates[lifted].issuer} ·{" "}
              {certificates[lifted].date}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Example certificate artwork. Replace by giving a certificate an `image` (e.g. "/certificates/cisco.jpg").
function CertificateCard({ cert, holder }: { cert: Certificate; holder: string }) {
  if (cert.image) {
    return (
      <div className="relative aspect-[1.414/1] w-full overflow-hidden rounded-lg shadow-2xl ring-1 ring-black/20">
        <Image src={cert.image} alt={`${cert.name} certificate`} fill sizes="220px" className="object-cover" />
      </div>
    );
  }
  return (
    <div className="relative aspect-[1.414/1] w-full overflow-hidden rounded-lg bg-[#f4efe6] p-[6%] text-[#1a1a1a] shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)] ring-1 ring-black/10">
      <div className="flex h-full flex-col items-center justify-between rounded border border-[#b9a98a]/70 px-2 py-1.5 text-center">
        <p className="font-mono text-[6px] uppercase tracking-[0.25em] text-[#8a7a5c] sm:text-[7px]">
          Certificate of completion
        </p>
        <div>
          <p className="font-serif text-[11px] italic leading-none sm:text-[13px]">{holder}</p>
          <p className="mx-auto mt-1 line-clamp-2 max-w-[90%] font-display text-[9px] uppercase leading-tight sm:text-[11px]">
            {cert.name}
          </p>
        </div>
        <div className="flex w-full items-end justify-between">
          <span className="text-left font-mono text-[5px] uppercase leading-tight text-[#6b6b6b] sm:text-[6px]">
            {cert.issuer}
            <br />
            {cert.date}
          </span>
          {/* Seal */}
          <span className="grid size-5 place-items-center rounded-full bg-[var(--accent)] text-[6px] font-bold text-white ring-2 ring-[var(--accent)]/30 sm:size-6">
            ★
          </span>
        </div>
      </div>
      <span className="absolute right-[-18px] top-[6px] rotate-45 bg-[#1a1a1a] px-5 py-px font-mono text-[5px] uppercase tracking-widest text-white">
        Sample
      </span>
    </div>
  );
}
