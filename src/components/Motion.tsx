"use client";

/**
 * Motion toolkit.
 *
 * One idea holds all of it together: the page breathes on a 4-7-8 count
 * (see --breath in globals.css). Ambient layers share that cadence so the
 * site feels like one slow inhale rather than a pile of separate effects.
 * Everything here checks prefers-reduced-motion, and pointer-driven effects
 * only run on devices with a fine pointer.
 */

import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ── shared hooks ──────────────────────────────────────────────────────── */

export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFine(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFine(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return fine;
}

/** True when motion is welcome: fine pointer not required. */
function useMotionOk() {
  return !useReducedMotion();
}

/* ── Reveal: the default scroll entrance ───────────────────────────────── */

type RevealProps = {
  children: ReactNode;
  /** 1–5, roughly 90ms apart */
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
  className?: string;
  /** slide direction of the entrance */
  from?: "up" | "left" | "right" | "none";
  as?: "div" | "section" | "li" | "article" | "header" | "figure" | "span";
};

export function Reveal({
  children,
  delay = 0,
  className,
  from = "up",
  as = "div",
}: RevealProps) {
  const ok = useMotionOk();
  const Tag = motion[as] as typeof motion.div;
  const offset =
    from === "left" ? { x: -28 } : from === "right" ? { x: 28 } : from === "up" ? { y: 22 } : {};

  return (
    <Tag
      className={className}
      initial={ok ? { opacity: 0, ...offset } : false}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -12% 0px" }}
      transition={{ duration: 0.85, delay: delay * 0.09, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}

/* ── Stagger: parent/child list entrances ─────────────────────────────── */

const parentVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.05 } },
};

const childVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.2, 0.8, 0.2, 1] } },
};

export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "section";
}) {
  const ok = useMotionOk();
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      variants={parentVariants}
      initial={ok ? "hidden" : false}
      whileInView="show"
      viewport={{ once: true, margin: "-8% 0px -10% 0px" }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article" | "figure";
}) {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag className={className} variants={childVariants}>
      {children}
    </Tag>
  );
}

/* ── WordRise: the page-load headline ─────────────────────────────────── */

export function WordRise({
  text,
  className,
  delay = 0,
  highlight,
}: {
  text: string;
  className?: string;
  delay?: number;
  /** words rendered in turmeric — match the exact word, case-sensitive */
  highlight?: string[];
}) {
  const ok = useMotionOk();
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
          <motion.span
            className={
              highlight?.includes(word.replace(/[.,]/g, ""))
                ? "inline-block text-turmeric"
                : "inline-block"
            }
            initial={ok ? { y: "108%", opacity: 0 } : false}
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: 1,
              delay: delay + i * 0.075,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ── Parallax: scroll-linked drift ───────────────────────────────────── */

export function Parallax({
  children,
  distance = 60,
  className,
}: {
  children: ReactNode;
  /** positive drifts up as you scroll down */
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = useMotionOk();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const y = useSpring(raw, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={ok ? { y } : undefined}>{children}</motion.div>
    </div>
  );
}

/* ── Counter: numbers that count up once, in view ─────────────────────── */

export function Counter({
  value,
  suffix = "",
  className,
  duration = 1600,
}: {
  value: string | number;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const target = typeof value === "number" ? value : parseFloat(value);
  const decimals = String(value).includes(".") ? 1 : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!inView || Number.isNaN(target)) return;
    if (reduced) {
      setShown(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // ease-out-quart: fast, then settles
      setShown(target * (1 - Math.pow(1 - t, 4)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {Number.isNaN(target) ? value : shown.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ── Magnetic: buttons that lean toward the cursor ────────────────────── */

export function Magnetic({
  children,
  className,
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();
  const ok = useMotionOk() && fine;
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 240, damping: 18, mass: 0.3 });
  const y = useSpring(my, { stiffness: 240, damping: 18, mass: 0.3 });

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={ok ? { x, y } : undefined}
      onPointerMove={(e) => {
        if (!ok || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - (r.left + r.width / 2)) * strength);
        my.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/* ── Tilt: cards that turn a few degrees under the cursor ─────────────── */

export function Tilt({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const ok = useMotionOk() && fine;
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 20 });

  return (
    <motion.div
      ref={ref}
      className={className}
      style={ok ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      onPointerMove={(e) => {
        if (!ok || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── Spotlight: warm glow follows the cursor inside a card ────────────── */

export function Spotlight({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();

  return (
    <div
      ref={ref}
      className={`spotlight ${className ?? ""}`}
      onPointerMove={(e) => {
        if (!fine || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <span aria-hidden className="spotlight-layer" />
      {children}
    </div>
  );
}

/* ── Marquee: the slow herb ticker ────────────────────────────────────── */

export function Marquee({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mask-fade-x overflow-hidden ${className ?? ""}`}>
      <div className="flex w-max animate-ticker items-center gap-10 will-change-transform hover:[animation-play-state:paused]">
        {children}
        {children}
      </div>
    </div>
  );
}

/* ── PointerGlow: a warm lamp that trails the cursor ──────────────────── */

export function PointerGlow() {
  const fine = useFinePointer();
  const ok = useMotionOk() && fine;
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const x = useSpring(mx, { stiffness: 55, damping: 22, mass: 0.7 });
  const y = useSpring(my, { stiffness: 55, damping: 22, mass: 0.7 });
  const background = useMotionTemplate`radial-gradient(22rem 22rem at ${x}px ${y}px, rgba(209,154,33,.20), rgba(209,154,33,.06) 45%, transparent 70%)`;

  useEffect(() => {
    if (!ok) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [ok, mx, my]);

  if (!ok) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 hidden lg:block"
      style={{ background } as MotionStyle}
    />
  );
}

/* ── TracePath: draws a botanical line as it scrolls into view ────────── */

export function TracePath({
  d,
  className,
  duration = 2.2,
  delay = 0,
  strokeWidth = 1,
}: {
  d: string;
  className?: string;
  duration?: number;
  delay?: number;
  strokeWidth?: number;
}) {
  const ok = useMotionOk();
  return (
    <motion.path
      d={d}
      fill="none"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
      initial={ok ? { pathLength: 0, opacity: 0 } : false}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{
        pathLength: { duration, delay, ease: [0.2, 0.8, 0.2, 1] },
        opacity: { duration: 0.4, delay },
      }}
    />
  );
}
