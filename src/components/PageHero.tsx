import Link from "next/link";
import type { ReactNode } from "react";
import { AmbientLeaves } from "./Botanicals";
import { Reveal, WordRise } from "./Motion";

/** Header for every page other than home. */
export function PageHero({
  eyebrow,
  title,
  lede,
  meta,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  /** small mono facts under the lede */
  meta?: string[];
  breadcrumb?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden border-b border-tulsi/10 pb-16 pt-32 sm:pt-40">
      <AmbientLeaves className="opacity-70" />

      <div className="shell relative">
        {breadcrumb && (
          <Reveal>
            <Link
              href={breadcrumb.href}
              className="font-mono text-2xs uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-tulsi"
            >
              ← {breadcrumb.label}
            </Link>
          </Reveal>
        )}

        <Reveal delay={1}>
          <p className={`eyebrow ${breadcrumb ? "mt-6" : ""}`}>{eyebrow}</p>
        </Reveal>

        <h1 className="mt-5 max-w-4xl font-display text-title">
          <WordRise text={title} delay={0.1} />
        </h1>

        {lede && (
          <Reveal delay={3}>
            <p className="mt-6 max-w-2xl text-lede text-ink/75">{lede}</p>
          </Reveal>
        )}

        {meta && meta.length > 0 && (
          <Reveal delay={4}>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-tulsi/10 pt-5 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
              {meta.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Small closing call-to-action used at the foot of interior pages. */
export function PageCta({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <section className="py-section">
      <div className="shell">
        <div className="relative overflow-hidden bg-tulsi-depth px-8 py-14 text-center leaf sm:px-14">
          <div aria-hidden className="pointer-events-none absolute inset-0 grain-dark opacity-50" />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 animate-breath rounded-full bg-turmeric/12 blur-3xl"
          />
          <div className="relative mx-auto max-w-xl">
            <h2 className="text-title text-sandal">{title}</h2>
            <p className="mt-4 text-sandal/70">{body}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {children ?? (
                <Link href="/#appointment" className="btn-gold">
                  Book a consultation
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
