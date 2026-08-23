"use client";

/**
 * Hand-drawn botanicals. No stock photography anywhere on this site — the
 * leaves, the ring of tick marks and the dividers are all SVG paths, so they
 * stay crisp, weigh nothing, and can be tinted with the palette.
 */

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useFinePointer, TracePath } from "./Motion";

/* A single leaf: outline, midrib, and four veins. */
export function LeafGlyph({
  className,
  strokeWidth = 1.4,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round">
        <path d="M50 4C22 28 20 66 50 96c30-30 28-68 0-92Z" />
        <path d="M50 12v78" />
        <path d="M50 34c-8 2-13 7-16 14M50 34c8 2 13 7 16 14" />
        <path d="M50 56c-8 2-14 8-17 16M50 56c8 2 14 8 17 16" />
      </g>
    </svg>
  );
}

/* A leaf that draws itself when scrolled into view. */
export function LeafTrace({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden>
      <g stroke="currentColor">
        <TracePath d="M50 4C22 28 20 66 50 96c30-30 28-68 0-92Z" strokeWidth={1.4} />
        <TracePath d="M50 12v78" strokeWidth={1} delay={0.5} duration={1.4} />
        <TracePath d="M50 34c-8 2-13 7-16 14" strokeWidth={0.9} delay={1} duration={0.8} />
        <TracePath d="M50 34c8 2 13 7 16 14" strokeWidth={0.9} delay={1.1} duration={0.8} />
        <TracePath d="M50 58c-8 2-14 8-17 16" strokeWidth={0.9} delay={1.3} duration={0.8} />
        <TracePath d="M50 58c8 2 14 8 17 16" strokeWidth={0.9} delay={1.4} duration={0.8} />
      </g>
    </svg>
  );
}

/* Concentric ring of tick marks — an almanac dial, drawn not decorated. */
export function MandalaRing({ className }: { className?: string }) {
  const ticks = Array.from({ length: 60 });
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" aria-hidden>
      <circle r="94" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
      <circle r="78" stroke="currentColor" strokeWidth="0.4" opacity="0.2" />
      <g stroke="currentColor" strokeLinecap="round">
        {ticks.map((_, i) => {
          const major = i % 5 === 0;
          return (
            <line
              key={i}
              x1="0"
              y1="-94"
              x2="0"
              y2={major ? -85 : -89}
              strokeWidth={major ? 1.1 : 0.5}
              opacity={major ? 0.55 : 0.28}
              transform={`rotate(${i * 6})`}
            />
          );
        })}
      </g>
    </svg>
  );
}

/**
 * Ambient layer: a few outsized leaves drifting behind the content, each on
 * its own slow loop, all nudged by the pointer. Sits behind everything and
 * never intercepts clicks.
 */
export function AmbientLeaves({ className }: { className?: string }) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const ok = fine && !reduced;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 40, damping: 20, mass: 0.8 });
  const y = useSpring(py, { stiffness: 40, damping: 20, mass: 0.8 });

  useEffect(() => {
    if (!ok) return;
    const onMove = (e: PointerEvent) => {
      px.set((e.clientX / window.innerWidth - 0.5) * 46);
      py.set((e.clientY / window.innerHeight - 0.5) * 34);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [ok, px, py]);

  const leaves = [
    { cls: "left-[-6%] top-[6%] h-64 w-64 text-leaf/25 rotate-[18deg]", delay: "0s" },
    { cls: "right-[-4%] top-[22%] h-80 w-80 text-turmeric/25 -rotate-[24deg]", delay: "-6s" },
    { cls: "left-[14%] bottom-[-8%] h-52 w-52 text-leaf/20 rotate-[52deg]", delay: "-12s" },
    { cls: "right-[22%] bottom-[4%] h-40 w-40 text-turmeric/20 -rotate-[8deg]", delay: "-18s" },
  ];

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}>
      <motion.div className="absolute inset-0" style={ok ? { x, y } : undefined}>
        {leaves.map((leaf, i) => (
          <div
            key={i}
            className={`absolute animate-drift ${leaf.cls}`}
            style={{ animationDelay: leaf.delay }}
          >
            <LeafGlyph className="h-full w-full animate-sway" strokeWidth={1} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* Section divider: hairline, leaf, hairline. */
export function LeafDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-4 ${className ?? ""}`}>
      <span className="h-px flex-1 bg-tulsi/12" />
      <LeafGlyph className="h-4 w-4 shrink-0 text-turmeric" strokeWidth={3} />
      <span className="h-px flex-1 bg-tulsi/12" />
    </div>
  );
}
