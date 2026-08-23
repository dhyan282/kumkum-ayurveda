"use client";

import Link from "next/link";
import { site, telHref } from "@/site.config";
import { AmbientLeaves } from "./Botanicals";
import { Magnetic, WordRise, Marquee, Reveal } from "./Motion";
import { TridoshaDial } from "./TridoshaDial";
import { Clock, Phone } from "./icons";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-32 sm:pt-40 lg:pb-24 lg:pt-44">
      <AmbientLeaves />

      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">
                {site.doctor.credential} · {site.doctor.role} · {site.contact.city}
              </p>
            </Reveal>

            <h1 className="mt-6 font-display text-display">
              <WordRise text="Your body has a pattern." delay={0.15} highlight={["pattern"]} />
              <br />
              <span className="text-tulsi/70">
                <WordRise text="Care should follow it." delay={0.55} />
              </span>
            </h1>

            <Reveal delay={3} className="mt-7 max-w-xl">
              <p className="text-lede text-ink/80">
                I&apos;m {site.doctor.name} — an Ayurvedic physician. I read the pulse, map how your
                particular constitution behaves, and write a plan around the food, sleep and work you
                already have. Classical Ayurveda, explained in plain language.
              </p>
            </Reveal>

            <Reveal delay={4} className="mt-9">
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic strength={0.2}>
                  <Link href="/#appointment" className="btn-gold">
                    Book a consultation
                  </Link>
                </Magnetic>
                <Link href="/#dosha" className="btn-ghost">
                  Find your dosha
                </Link>
              </div>
            </Reveal>

            <Reveal delay={5} className="mt-10">
              <dl className="flex flex-wrap gap-x-8 gap-y-3 border-t border-tulsi/10 pt-6 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-turmeric" />
                  <dt className="sr-only">First consultation</dt>
                  <dd>First visit runs 45–60 min</dd>
                </div>
                <div>
                  <dt className="sr-only">Languages</dt>
                  <dd>Consults in {site.doctor.languages.join(" · ")}</dd>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-turmeric" />
                  <dt className="sr-only">Phone</dt>
                  <dd>
                    <a href={telHref} className="hover:text-tulsi">
                      {site.contact.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* the signature: hover a circle and the dial explains itself */}
          <div className="relative">
            <TridoshaDial className="relative z-10" />
          </div>
        </div>
      </div>

      {/* dispensary shelf — the herbs actually used in practice */}
      <div className="relative mt-16 border-y border-tulsi/10 bg-paper/60 py-4 lg:mt-24">
        <Marquee>
          {site.herbs.map((herb) => (
            <span key={herb.en} className="flex shrink-0 items-baseline gap-2.5">
              <span className="sanskrit text-lg text-tulsi">{herb.sa}</span>
              <span className="font-display text-sm font-medium text-tulsi/80">{herb.en}</span>
              <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                {herb.note}
              </span>
              <span aria-hidden className="ml-6 h-1 w-1 rounded-full bg-turmeric/60" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
