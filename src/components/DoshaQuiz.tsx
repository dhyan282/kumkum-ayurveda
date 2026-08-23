"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  doshaOrder,
  doshas,
  quiz,
  quizDisclaimer,
  scoreQuiz,
  type DoshaKey,
} from "@/lib/dosha";
import { ArrowRight, Check, Leaf } from "./icons";
import { Reveal } from "./Motion";
import { SectionHead } from "./Section";
import { LeafGlyph } from "./Botanicals";

type Stage = "intro" | "asking" | "result";

export function DoshaQuiz() {
  const [stage, setStage] = useState<Stage>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, DoshaKey>>({});

  const result = useMemo(() => scoreQuiz(answers), [answers]);
  const question = quiz[index];

  const answer = (dosha: DoshaKey) => {
    const next = { ...answers, [question.id]: dosha };
    setAnswers(next);
    if (index + 1 < quiz.length) {
      setIndex(index + 1);
    } else {
      setStage("result");
      // the appointment form picks this up and prefills the message
      try {
        const s = scoreQuiz(next);
        sessionStorage.setItem(
          "kd_dosha",
          `My self-assessment came out ${doshas[s.primary].name}-dominant (Vata ${s.percent.vata}% · Pitta ${s.percent.pitta}% · Kapha ${s.percent.kapha}%).`,
        );
      } catch {
        // sessionStorage can be blocked; the quiz still works without it
      }
    }
  };

  const restart = () => {
    setAnswers({});
    setIndex(0);
    setStage("intro");
  };

  return (
    <section id="dosha" className="relative scroll-mt-24 overflow-hidden py-section">
      <LeafGlyph
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rotate-[28deg] text-leaf/10"
        strokeWidth={0.8}
      />

      <div className="shell relative">
        <SectionHead
          align="center"
          eyebrow="Self-assessment"
          title="Which dosha runs loudest in you?"
          lede="Eight questions about your body, sleep, appetite and temper. It takes about a minute, and it gives us both a useful place to start."
        />

        <div className="mx-auto mt-12 max-w-2xl">
          <div className="card leaf overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              {/* ── intro ─────────────────────────────────────────────── */}
              {stage === "intro" && (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                  className="text-center"
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.25rem_0.3rem_1.25rem_0.3rem] border border-turmeric/40 bg-turmeric/10 text-turmeric-deep">
                    <Leaf className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 text-2xl">Answer as you usually are</h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                    Not how you have been this week — how you have been most of your life. If two
                    answers fit, pick the one that fits more often.
                  </p>
                  <button type="button" onClick={() => setStage("asking")} className="btn-gold mt-8">
                    Start the eight questions
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-6 font-mono text-2xs uppercase tracking-[0.14em] text-muted/70">
                    Nothing is stored or sent anywhere
                  </p>
                </motion.div>
              )}

              {/* ── questions ─────────────────────────────────────────── */}
              {stage === "asking" && question && (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow">{question.category}</p>
                    <p
                      className="font-mono text-2xs uppercase tracking-[0.16em] text-muted"
                      aria-live="polite"
                    >
                      {String(index + 1).padStart(2, "0")} / {String(quiz.length).padStart(2, "0")}
                    </p>
                  </div>

                  <div aria-hidden className="mt-4 h-0.5 w-full overflow-hidden bg-tulsi/10">
                    <motion.div
                      className="h-full brass"
                      initial={false}
                      animate={{ width: `${((index + 1) / quiz.length) * 100}%` }}
                      transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                  </div>

                  <h3 className="mt-7 text-xl sm:text-2xl">{question.prompt}</h3>

                  <ul className="mt-6 space-y-2.5">
                    {question.options.map((opt) => (
                      <li key={opt.label}>
                        <button
                          type="button"
                          onClick={() => answer(opt.dosha)}
                          className="group flex w-full items-start gap-3.5 rounded-2xl border border-tulsi/12 bg-sandal/60 px-4 py-3.5 text-left text-[0.95rem] leading-snug transition-all duration-300 hover:-translate-y-0.5 hover:border-turmeric/50 hover:bg-paper hover:shadow-lift"
                        >
                          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full border border-tulsi/25 transition-colors duration-300 group-hover:border-turmeric group-hover:bg-turmeric" />
                          {opt.label}
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => (index === 0 ? setStage("intro") : setIndex(index - 1))}
                      className="font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-tulsi"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={restart}
                      className="font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-tulsi"
                    >
                      Start again
                    </button>
                  </div>
                </motion.div>
              )}

              {/* ── result ────────────────────────────────────────────── */}
              {stage === "result" && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <p className="eyebrow">Your reading</p>
                  <h3 className="mt-4 text-2xl sm:text-3xl">
                    {result.dual ? (
                      <>
                        {doshas[result.primary].name}–{doshas[result.secondary].name}
                        <span className="text-tulsi/60"> in roughly equal measure</span>
                      </>
                    ) : (
                      <>
                        {doshas[result.primary].name} leads
                        <span className="text-tulsi/60"> in you</span>
                      </>
                    )}
                  </h3>

                  {/* the hero dial again, now sized by your own answers */}
                  <div className="mt-8 grid items-center gap-8 sm:grid-cols-[minmax(0,15rem)_1fr]">
                    <svg viewBox="-100 -100 200 200" className="w-full" aria-hidden>
                      <g style={{ mixBlendMode: "multiply" }}>
                        {doshaOrder.map((key, i) => {
                          const d = doshas[key];
                          const pct = result.percent[key];
                          const r = 20 + (pct / 100) * 52;
                          const pos = [
                            { cx: 0, cy: -22 },
                            { cx: 22, cy: 15 },
                            { cx: -22, cy: 15 },
                          ][i];
                          return (
                            <motion.circle
                              key={key}
                              cx={pos.cx}
                              cy={pos.cy}
                              fill={d.hex}
                              fillOpacity={0.26}
                              stroke={d.hex}
                              strokeWidth={1.4}
                              initial={{ r: 0 }}
                              animate={{ r }}
                              transition={{ duration: 1, delay: 0.15 + i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
                            />
                          );
                        })}
                      </g>
                    </svg>

                    <ul className="space-y-3">
                      {doshaOrder.map((key) => {
                        const d = doshas[key];
                        const pct = result.percent[key];
                        return (
                          <li key={key}>
                            <div className="flex items-baseline justify-between gap-3 font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                              <span className={key === result.primary ? "text-tulsi" : ""}>
                                {d.name} · {d.elements}
                              </span>
                              <span>{pct}%</span>
                            </div>
                            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-tulsi/10">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ backgroundColor: d.hex }}
                                initial={{ width: 0 }}
                                animate={{ width: `${pct}%` }}
                                transition={{ duration: 1, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
                              />
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="mt-9 grid gap-6 sm:grid-cols-2">
                    <div className="inset leaf-sm p-5">
                      <p className="font-mono text-2xs uppercase tracking-[0.16em] text-leaf">
                        When {doshas[result.primary].name} is steady
                      </p>
                      <ul className="mt-3 space-y-2">
                        {doshas[result.primary].traits.map((t) => (
                          <li key={t} className="flex gap-2.5 text-sm text-ink/80">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="inset leaf-sm p-5">
                      <p className="font-mono text-2xs uppercase tracking-[0.16em] text-leaf">
                        What settles it
                      </p>
                      <ul className="mt-3 space-y-2">
                        {doshas[result.primary].steadyWith.map((t) => (
                          <li key={t} className="flex gap-2.5 text-sm text-ink/80">
                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-[0.4rem_0_0.4rem_0] bg-turmeric" />
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="mt-7 border-l-2 border-turmeric/60 pl-4 text-sm italic leading-relaxed text-muted">
                    {quizDisclaimer}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link href="/#appointment" className="btn-primary">
                      Bring this to a consultation
                    </Link>
                    <button type="button" onClick={restart} className="btn-ghost">
                      Take it again
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Reveal delay={2}>
            <p className="mt-6 text-center text-xs leading-relaxed text-muted">
              Prakriti is fixed at birth; vikriti is how far you have drifted from it today. A
              questionnaire can only guess at the first and cannot see the second.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
