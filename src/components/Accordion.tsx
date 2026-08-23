"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

/**
 * Questions and answers. One panel open at a time; the first is open on load
 * so the section never reads as an empty stack of headings.
 */
export function Accordion({
  items,
  className,
}: {
  items: { q: string; a: string }[];
  className?: string;
}) {
  const [open, setOpen] = useState(0);

  return (
    <ul className={`border-t border-tulsi/12 ${className ?? ""}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.q} className="border-b border-tulsi/12">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                id={`faq-button-${i}`}
                className="group flex w-full items-start gap-5 py-6 text-left"
              >
                <span className="mt-1 font-mono text-2xs text-turmeric">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-lg font-semibold text-tulsi transition-colors duration-300 group-hover:text-turmeric-deep sm:text-xl">
                  {item.q}
                </span>
                <span
                  aria-hidden
                  className="relative mt-2 h-3.5 w-3.5 shrink-0 text-turmeric-deep"
                >
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-current" />
                  <motion.span
                    className="absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 bg-current"
                    animate={{ scaleY: isOpen ? 0 : 1 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    height: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] },
                    opacity: { duration: 0.3 },
                  }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 pl-10 pr-6 text-[0.98rem] leading-[1.75] text-ink/80">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
