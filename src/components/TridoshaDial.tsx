"use client";

/**
 * THE SIGNATURE ELEMENT — the tridosha dial.
 *
 * Three circles for Vata, Pitta and Kapha, overlapping the way the doshas do
 * in a real constitution: where they cross, the colour deepens (multiply
 * blend). It turns slowly on the page's shared 4-7-8 breathing cadence, and
 * bringing one dosha forward tells you in one line what that dosha governs.
 * It is also the doorway to the self-assessment further down the page.
 */

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { doshaOrder, doshas, type DoshaKey } from "@/lib/dosha";
import { MandalaRing } from "./Botanicals";

const positions: Record<DoshaKey, { cx: number; cy: number }> = {
  vata: { cx: 0, cy: -27 },
  pitta: { cx: 25, cy: 17 },
  kapha: { cx: -25, cy: 17 },
};

const labelPlacement: Record<DoshaKey, string> = {
  vata: "left-1/2 top-[3%] -translate-x-1/2",
  pitta: "right-[2%] bottom-[16%]",
  kapha: "left-[2%] bottom-[16%]",
};

export function TridoshaDial({
  className,
  interactive = true,
}: {
  className?: string;
  interactive?: boolean;
}) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<DoshaKey | null>(null);
  const [touched, setTouched] = useState(false);

  // Until someone interacts, walk through the three doshas so the dial
  // demonstrates what it does. Stops for good on first interaction.
  useEffect(() => {
    if (!interactive || touched || reduced) return;
    let i = 0;
    const id = setInterval(() => {
      setActive(doshaOrder[i % 3]);
      i += 1;
    }, 3200);
    return () => clearInterval(id);
  }, [interactive, touched, reduced]);

  const choose = (key: DoshaKey | null) => {
    if (!interactive) return;
    setTouched(true);
    setActive(key);
  };

  const current = active ? doshas[active] : null;

  return (
    <div className={className}>
      <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
        {/* warm lamp behind the dial, breathing on the shared cadence */}
        <div
          aria-hidden
          className="absolute inset-[12%] animate-breath rounded-full bg-turmeric/20 blur-3xl"
        />

        {/* almanac ring, one full turn every 90s */}
        <MandalaRing className="absolute inset-0 h-full w-full animate-turn text-tulsi" />

        <svg viewBox="-100 -100 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
          <motion.g
            animate={reduced ? undefined : { scale: [1, 1.03, 1.03, 1] }}
            transition={{ duration: 19, times: [0, 0.21, 0.58, 1], repeat: Infinity, ease: "easeInOut" }}
            style={{ mixBlendMode: "multiply" }}
          >
            {doshaOrder.map((key) => {
              const d = doshas[key];
              const on = active === key;
              return (
                <motion.circle
                  key={key}
                  cx={positions[key].cx}
                  cy={positions[key].cy}
                  r={44}
                  fill={d.hex}
                  stroke={d.hex}
                  animate={{
                    fillOpacity: on ? 0.3 : 0.13,
                    strokeOpacity: on ? 0.95 : 0.45,
                    strokeWidth: on ? 1.8 : 1,
                    scale: on ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ transformOrigin: `${positions[key].cx}px ${positions[key].cy}px` }}
                  onPointerEnter={() => choose(key)}
                  className={interactive ? "cursor-pointer" : undefined}
                />
              );
            })}
          </motion.g>
          {/* the still point where all three meet */}
          <circle cx="0" cy="2" r="2.4" fill="#D19A21" />
        </svg>

        {/* labels sit outside the SVG so the turning ring never drags them */}
        {doshaOrder.map((key) => {
          const d = doshas[key];
          const on = active === key;
          return (
            <span
              key={key}
              className={`absolute font-mono text-2xs uppercase tracking-[0.2em] transition-all duration-500 ${
                labelPlacement[key]
              } ${on ? "text-tulsi" : "text-muted/70"}`}
            >
              <span className={`mr-1.5 inline-block h-1.5 w-1.5 rounded-full ${d.bg} transition-opacity duration-500 ${on ? "opacity-100" : "opacity-45"}`} />
              {d.name}
            </span>
          );
        })}
      </div>

      {interactive && (
        <div className="mx-auto mt-7 max-w-md text-center">
          {/* real buttons: keyboard and touch reach the dial through these */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {doshaOrder.map((key) => {
              const d = doshas[key];
              const on = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  onFocus={() => choose(key)}
                  onClick={() => choose(on ? null : key)}
                  onPointerEnter={() => choose(key)}
                  aria-pressed={on}
                  className={`chip transition-all duration-300 ${
                    on ? "border-tulsi/40 bg-paper text-tulsi shadow-press" : "hover:border-tulsi/30"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${d.bg}`} />
                  {d.name}
                  <span className="sanskrit ml-1 text-[0.8rem] normal-case tracking-normal">
                    {d.sanskrit}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 min-h-[4.5rem]" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={current?.key ?? "idle"}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="text-sm leading-relaxed text-muted"
              >
                {current ? (
                  <>
                    <span className="font-mono text-2xs uppercase tracking-[0.18em] text-leaf">
                      {current.elements}
                    </span>
                    <br />
                    <span className="text-ink/85">{current.gloss}</span>
                  </>
                ) : (
                  <>
                    <span className="font-mono text-2xs uppercase tracking-[0.18em] text-leaf">
                      Tridosha
                    </span>
                    <br />
                    <span className="text-ink/85">
                      Health is these three holding steady in your particular proportion. Hover a
                      circle to see what each one runs.
                    </span>
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
