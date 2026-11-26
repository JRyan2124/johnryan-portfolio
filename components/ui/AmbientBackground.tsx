// Fixed, page-wide background: a slowly morphing mesh gradient in the teal/emerald palette, with
// a few soft, out-of-focus bokeh lights drifting over it. CSS animation only; just a handful of
// blurred elements, so it stays cheap. Deterministic positions so server and client render the same.

// Small seeded PRNG (mulberry32) — stable bokeh layout across renders.
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const COLORS = ["29,162,126", "28,133,133", "140,230,200", "7,64,71"]; // emerald, teal, mint, deep teal

const bokeh = (() => {
  const r = rng(2026);
  return Array.from({ length: 9 }, () => {
    const size = 40 + r() * 140; // fewer, bigger, out-of-focus lights
    return {
      left: r() * 100,
      top: r() * 100,
      size,
      color: COLORS[Math.floor(r() * 3)],
      alpha: 0.12 + r() * 0.22,
      blur: 8 + r() * 14,
      drift: 18 + r() * 26, // seconds per float cycle
      twinkle: 3 + r() * 5,
      delay: -r() * 30,
      dx: (r() - 0.5) * 80,
      dy: -(30 + r() * 90),
    };
  });
})();

const mesh = [
  { color: "29,162,126", x: "12%", y: "18%", size: "55vmax", dur: 34, alpha: 0.22 },
  { color: "28,133,133", x: "82%", y: "26%", size: "60vmax", dur: 41, alpha: 0.26 },
  { color: "7,64,71", x: "40%", y: "78%", size: "70vmax", dur: 47, alpha: 0.55 },
  { color: "21,41,46", x: "90%", y: "88%", size: "50vmax", dur: 38, alpha: 0.7 },
  { color: "29,162,126", x: "60%", y: "55%", size: "35vmax", dur: 29, alpha: 0.12 },
];

export function AmbientBackground() {
  return (
    <div aria-hidden className="ambient pointer-events-none fixed inset-0 z-[-1] overflow-hidden">
      {/* Mesh: large soft color fields that wander and breathe */}
      {mesh.map((m, i) => (
        <span
          key={`m${i}`}
          className="ambient-mesh absolute rounded-full"
          style={{
            left: m.x,
            top: m.y,
            width: m.size,
            height: m.size,
            background: `radial-gradient(circle, rgba(${m.color},${m.alpha}) 0%, rgba(${m.color},0) 65%)`,
            animationDuration: `${m.dur}s`,
            animationDelay: `${-i * 7}s`,
          }}
        />
      ))}

      {/* Faint grid that gives the mesh some structure */}
      <span className="ambient-grid absolute inset-0" />

      {/* Bokeh */}
      {bokeh.map((b, i) => (
        <span
          key={`b${i}`}
          className="ambient-bokeh absolute rounded-full"
          style={
            {
              left: `${b.left}%`,
              top: `${b.top}%`,
              width: b.size,
              height: b.size,
              background: `radial-gradient(circle, rgba(${b.color},${b.alpha}) 0%, rgba(${b.color},${b.alpha * 0.6}) 45%, rgba(${b.color},0) 72%)`,
              filter: `blur(${b.blur.toFixed(1)}px)`,
              animationDuration: `${b.drift}s, ${b.twinkle}s`,
              animationDelay: `${b.delay}s, ${b.delay / 3}s`,
              "--dx": `${b.dx}px`,
              "--dy": `${b.dy}px`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Vignette keeps edges dark and text readable */}
      <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(3,8,9,0.75)_100%)]" />
    </div>
  );
}
