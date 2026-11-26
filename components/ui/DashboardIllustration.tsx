"use client";

import { motion } from "framer-motion";
import { easeOutQuint } from "@/lib/motion";

// Hand-drawn style SVG of a records dashboard (used for SKIMS, which has no video).
// Bars grow, the line chart draws itself and rows slide in when it scrolls into view.
export function DashboardIllustration() {
  const bars = [46, 72, 58, 90, 64, 80, 52];
  const rows = [0, 1, 2, 3];
  const draw = { hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 1.6, ease: easeOutQuint } } };

  return (
    <motion.svg
      viewBox="0 0 480 300"
      className="h-full w-full"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      role="img"
      aria-label="Illustration of the SKIMS dashboard: youth records, registration stats and charts"
    >
      <rect width="480" height="300" fill="var(--surface)" />
      {/* Sidebar */}
      <rect x="0" y="0" width="92" height="300" fill="var(--surface-2)" />
      <circle cx="26" cy="28" r="10" fill="var(--accent)" />
      <rect x="42" y="23" width="36" height="9" rx="4" fill="var(--line)" />
      {[70, 98, 126, 154, 182].map((y, i) => (
        <motion.rect
          key={y}
          x="16"
          y={y}
          width={i === 0 ? 62 : 50}
          height="12"
          rx="6"
          fill={i === 0 ? "color-mix(in srgb, var(--accent) 35%, transparent)" : "var(--line)"}
          variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0, transition: { delay: 0.1 * i } } }}
        />
      ))}

      {/* Stat tiles */}
      {[0, 1, 2].map((i) => (
        <motion.g key={i} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.1 } } }}>
          <rect x={108 + i * 122} y="18" width="110" height="58" rx="10" fill="var(--surface-2)" stroke="var(--line)" />
          <rect x={120 + i * 122} y="32" width="40" height="7" rx="3" fill="var(--muted)" opacity="0.5" />
          <rect x={120 + i * 122} y="48" width={i === 1 ? 70 : 56} height="16" rx="4" fill={i === 0 ? "var(--accent)" : "var(--text)"} opacity={i === 0 ? 1 : 0.85} />
        </motion.g>
      ))}

      {/* Bar chart */}
      <rect x="108" y="90" width="196" height="110" rx="10" fill="var(--surface-2)" stroke="var(--line)" />
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={124 + i * 25}
          width="14"
          rx="3"
          fill={i === 3 ? "var(--accent)" : "var(--muted)"}
          opacity={i === 3 ? 1 : 0.45}
          variants={{
            hidden: { height: 0, y: 188 },
            show: { height: h, y: 188 - h, transition: { duration: 0.9, ease: easeOutQuint, delay: 0.4 + i * 0.06 } },
          }}
        />
      ))}

      {/* Line chart */}
      <rect x="316" y="90" width="152" height="110" rx="10" fill="var(--surface-2)" stroke="var(--line)" />
      <motion.path
        d="M328 180 L352 160 L374 168 L398 128 L420 140 L444 108 L456 114"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={draw}
      />

      {/* Records table */}
      <rect x="108" y="212" width="360" height="76" rx="10" fill="var(--surface-2)" stroke="var(--line)" />
      {rows.map((r) => (
        <motion.g key={r} variants={{ hidden: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0, transition: { delay: 0.8 + r * 0.08 } } }}>
          <circle cx="126" cy={226 + r * 16} r="5" fill={r === 0 ? "var(--accent)" : "var(--line)"} />
          <rect x="138" y={222 + r * 16} width={90 + (r % 2) * 30} height="7" rx="3" fill="var(--muted)" opacity="0.5" />
          <rect x="300" y={222 + r * 16} width="50" height="7" rx="3" fill="var(--line)" />
          <rect x="410" y={221 + r * 16} width="42" height="9" rx="4" fill={r === 1 ? "color-mix(in srgb, var(--accent) 40%, transparent)" : "var(--line)"} />
        </motion.g>
      ))}
    </motion.svg>
  );
}
