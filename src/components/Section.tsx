import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "./icons";
import { Reveal } from "./Motion";

/** Standard section shell. `tone` switches the two surfaces the site uses. */
export function Section({
  id,
  children,
  className = "",
  tone = "sandal",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "sandal" | "paper" | "tulsi";
}) {
  const toneClass =
    tone === "tulsi"
      ? "bg-tulsi-depth text-sandal/80"
      : tone === "paper"
        ? "bg-paper/70 border-y border-tulsi/10"
        : "";

  return (
    <section
      id={id}
      className={`relative scroll-mt-24 py-section ${toneClass} ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  link,
  align = "left",
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  link?: { href: string; label: string };
  align?: "left" | "center";
  /** dark = tulsi text on light background; light = sandal text on tulsi */
  tone?: "dark" | "light";
}) {
  const centered = align === "center";
  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        <Reveal>
          <p className={`eyebrow ${centered ? "eyebrow-center" : ""} ${tone === "light" ? "text-turmeric" : ""}`}>
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={1}>
          <h2
            className={`mt-4 text-title ${tone === "light" ? "text-sandal" : ""}`}
          >
            {title}
          </h2>
        </Reveal>
        {lede && (
          <Reveal delay={2}>
            <p
              className={`mt-5 text-lede ${
                tone === "light" ? "text-sandal/70" : "text-ink/75"
              }`}
            >
              {lede}
            </p>
          </Reveal>
        )}
      </div>

      {link && (
        <Reveal delay={2} className={centered ? "mt-2" : "shrink-0"}>
          <Link
            href={link.href}
            className={`group inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.16em] ${
              tone === "light" ? "text-sandal/80 hover:text-turmeric" : "text-tulsi hover:text-turmeric-deep"
            }`}
          >
            {link.label}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      )}
    </div>
  );
}
