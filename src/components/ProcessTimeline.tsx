"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Motion";
import { SectionHead } from "./Section";

/** A real sequence, so the numbers carry information rather than decoration. */
const steps = [
  {
    title: "You book",
    body: "Call, WhatsApp or use the form below. Tell me the one thing that bothers you most — that decides how long I keep aside.",
    meta: "Same-day reply",
  },
  {
    title: "First consultation",
    body: "History, pulse at both wrists, tongue, eyes, nails and abdomen. Bring any reports and the medicines you currently take.",
    meta: "45–60 minutes",
  },
  {
    title: "A written plan",
    body: "What I think is happening, what to eat, a daily rhythm, and herbs only where they are needed. The two changes that matter most are marked.",
    meta: "Handed over the same day",
  },
  {
    title: "We review",
    body: "Three to four weeks later we go through what worked and what you could not sustain, then adjust. We adjust rather than restart.",
    meta: "3–4 weeks later",
  },
  {
    title: "You carry it alone",
    body: "Once things are steady you keep the plan yourself, with a seasonal check-in — usually before winter and before the monsoon.",
    meta: "Twice a year",
  },
];

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const progress = useSpring(raw, { stiffness: 80, damping: 22 });

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-24 overflow-hidden bg-tulsi-depth py-section text-sandal/80"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 grain-dark opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 animate-breath rounded-full bg-turmeric/10 blur-3xl"
      />

      <div className="shell relative">
        <SectionHead
          tone="light"
          eyebrow="How it works"
          title="Five steps, and none of them are mysterious"
          lede="Ayurvedic care has a reputation for vagueness. This is the whole arc of it, start to finish, so you know what you are agreeing to."
        />

        <div ref={ref} className="relative mt-16">
          {/* the track the numbers sit on — fills as you scroll */}
          <div
            aria-hidden
            className="absolute left-[1.35rem] top-2 h-[calc(100%-1rem)] w-px bg-sandal/15 lg:left-0 lg:top-[1.35rem] lg:h-px lg:w-full"
          >
            <motion.div
              className="h-full w-full origin-top bg-turmeric lg:hidden"
              style={{ scaleY: progress }}
            />
            <motion.div
              className="hidden h-full w-full origin-left bg-turmeric lg:block"
              style={{ scaleX: progress }}
            />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, i) => (
              <Reveal
                as="li"
                key={step.title}
                delay={Math.min(i, 5) as 0 | 1 | 2 | 3 | 4 | 5}
                className="relative pl-16 lg:pl-0 lg:pt-16"
              >
                <span className="absolute left-0 top-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-turmeric/50 bg-tulsi-deep font-mono text-xs text-turmeric">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold text-sandal">{step.title}</h3>
                <p className="mt-1 font-mono text-2xs uppercase tracking-[0.16em] text-turmeric/80">
                  {step.meta}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-sandal/65">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
