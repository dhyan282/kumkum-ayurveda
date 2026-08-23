"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Hairline at the top of an article that fills as you read it. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 right-0 top-0 z-[55] h-[2px] origin-left bg-turmeric"
      style={{ scaleX }}
    />
  );
}
