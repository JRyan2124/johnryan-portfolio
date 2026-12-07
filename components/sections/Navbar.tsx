"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useIntro } from "@/components/ui/Intro";
import { navLinks, profile } from "@/data/profile";
import { easeOutQuint } from "@/lib/motion";

// Which section is in the middle of the screen right now (for the nav indicator).
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids]);
  return active;
}

// Also watch sections without a nav link (hero, contact) so the pill clears there.
const sectionIds = ["top", ...navLinks.map((l) => l.href.slice(1)), "contact"];

export function Navbar() {
  const { ready } = useIntro();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const active = useActiveSection(sectionIds);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        open ? "border-b border-line bg-bg" : scrolled ? "border-b border-line bg-bg/70 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      {/* Scroll progress */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent shadow-[var(--accent-glow)]"
        style={{ scaleX: progress }}
      />

      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -30, opacity: 0 }}
        transition={{ duration: 0.8, ease: easeOutQuint, delay: 0.6 }}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a href="#top" className="font-display text-2xl tracking-wide">
          JR<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block rounded-full px-3.5 py-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                    isActive ? "text-text" : "text-muted hover:text-text"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="glass absolute inset-0 -z-10 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={profile.cv}
            download="John_Ryan_CV.pdf"
            aria-label="Download CV (PDF)"
            className="group hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition hover:border-accent hover:text-text sm:inline-flex"
          >
            <Download size={14} className="text-accent transition-transform group-hover:translate-y-0.5" />
            CV
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-accent px-5 py-2 text-sm font-medium text-bg transition hover:shadow-[var(--accent-glow)] sm:inline-block"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="grid size-10 place-items-center rounded-full border border-line md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", opacity: 0 }}
            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
            exit={reduce ? undefined : { clipPath: "inset(0 0 100% 0)", opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.48, ease: easeOutQuint }}
            className="absolute inset-x-0 top-full -z-10 flex h-[calc(100dvh-4rem)] flex-col justify-center gap-2 overflow-y-auto bg-bg px-6 py-4 md:hidden"
          >
            {[...navLinks, { label: "Contact", href: "#contact" }].map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={reduce ? false : { opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduce ? 0 : 0.12 + i * 0.045, duration: reduce ? 0 : 0.4, ease: easeOutQuint }}
                className="font-display text-[clamp(1.75rem,5.5svh,3rem)] uppercase transition-colors hover:text-accent"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href={profile.cv}
              download="John_Ryan_CV.pdf"
              onClick={() => setOpen(false)}
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.12 + (navLinks.length + 1) * 0.045, duration: reduce ? 0 : 0.4, ease: easeOutQuint }}
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-medium text-bg"
            >
              <Download className="size-3.5" />
              Download CV
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
