import Link from "next/link";
import { site } from "@/site.config";
import { ImageFrame } from "./ImageFrame";
import { Parallax, Reveal } from "./Motion";
import { Section, SectionHead } from "./Section";
import { LeafTrace } from "./Botanicals";
import { ArrowRight } from "./icons";

export function AboutPreview() {
  return (
    <Section id="about">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <Parallax distance={34}>
            <ImageFrame
              src={site.images.consult}
              alt={`${site.doctor.name} in consultation`}
              shape="leaf"
              ratio="4 / 5"
              className="relative z-10 mx-auto max-w-md"
            />
          </Parallax>

          {/* drawn, not photographed */}
          <LeafTrace className="pointer-events-none absolute -left-6 top-6 -z-0 h-40 w-40 rotate-[18deg] text-leaf/25" />

          <Reveal delay={2} className="relative z-20 mx-auto -mt-12 max-w-xs lg:ml-0">
            <div className="card leaf-sm bg-paper/95 p-5">
              <p className="font-mono text-2xs uppercase tracking-[0.16em] text-leaf">
                Reads the pulse at
              </p>
              <p className="mt-1.5 font-display text-lg font-semibold text-tulsi">
                Both wrists, three fingers
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Vata at the index, pitta at the middle, kapha at the ring finger.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHead
            eyebrow={`About ${site.doctor.firstName}`}
            title={
              <>
                Trained in the classical texts.
                <br />
                <span className="text-tulsi/60">Practising in the present tense.</span>
              </>
            }
          />

          <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-ink/80">
            <p>
              Five and a half years of {site.doctor.credential} — anatomy, physiology, pathology and
              pharmacology on one side, Charaka, Sushruta and Ashtanga Hridaya on the other — then a
              rotating internship across outpatient medicine, Panchakarma, gynaecology and community
              health camps.
            </p>
            <p>
              What stayed with me from all of it is unglamorous: most people do not need a rare herb.
              They need someone to sit with their history for an hour, work out which of their habits
              is quietly doing the damage, and give them a plan short enough to keep.
            </p>
          </div>

          <ul className="mt-9 space-y-5">
            {site.principles.map((p, i) => (
              <Reveal as="li" delay={(i + 1) as 1 | 2 | 3} key={p.title} className="flex gap-4">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-[0.5rem_0_0.5rem_0] bg-turmeric" />
                <span>
                  <span className="block font-display text-base font-semibold text-tulsi">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{p.body}</span>
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={4} className="mt-9">
            <Link href="/about" className="group inline-flex items-center gap-2 font-semibold text-tulsi">
              Read the full story
              <ArrowRight className="h-4 w-4 text-turmeric transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
