import type { Metadata } from "next";
import Link from "next/link";
import { LeafGlyph } from "@/components/Botanicals";
import { ArrowUpRight, Calendar, Clock, Leaf, Mortar, Pulse, Steam } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { PageCta, PageHero } from "@/components/PageHero";
import { Section, SectionHead } from "@/components/Section";
import { treatments, type IconName } from "@/lib/treatments";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Treatments",
  description:
    "Consultation, digestive and metabolic care, women's health, skin and hair, joints and spine, and supervised Panchakarma — what each involves, how long it takes, and when to see someone else first.",
};

const iconFor: Record<IconName, typeof Pulse> = {
  pulse: Pulse,
  steam: Steam,
  mortar: Mortar,
  leaf: Leaf,
  clock: Clock,
  calendar: Calendar,
};

const goElsewhere = [
  "Chest pain, breathlessness, or a suspected stroke",
  "Bleeding that will not stop, or blood in stool or urine",
  "A fall, a fracture, or sudden weakness in a limb",
  "High fever in an infant, or a fever with a spreading rash",
  "Any pregnancy with pain or bleeding",
  "Unexplained weight loss, or a new lump",
];

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Six areas of care, and what each one asks of you"
        lede="Ayurvedic treatment is a course, not a prescription — so each page below says plainly how long the work takes, what it involves week by week, and where its limits are."
        meta={[
          `${treatments.length} areas of care`,
          "First consultation 45–60 min",
          `Consults in ${site.doctor.languages.join(" · ")}`,
        ]}
      />

      {/* everyone starts in the same place — worth saying before the list */}
      <Section className="!pb-0 !pt-16 sm:!pt-20">
        <div className="shell">
          <Reveal>
            <div className="inset leaf-sm flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <LeafGlyph className="mt-1 h-6 w-6 shrink-0 text-turmeric" strokeWidth={1.6} />
                <p className="max-w-xl text-[0.98rem] leading-relaxed text-ink/80">
                  <strong className="font-semibold text-tulsi">Everything begins with a first
                  consultation.</strong>{" "}
                  Therapies and formulations are only chosen after the pulse, the history and the
                  examination — so if you are not sure which of these pages describes you, book that
                  and let me work it out.
                </p>
              </div>
              <Link href="/treatments/prakriti-consultation" className="btn-primary shrink-0">
                Read what happens
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* the index. rows rather than cards — duration and fit are the useful facts */}
      <Section>
        <div className="shell">
          <Stagger as="ul" className="border-t border-tulsi/12">
            {treatments.map((t) => {
              const Icon = iconFor[t.icon];
              return (
                <StaggerItem as="li" key={t.slug} className="border-b border-tulsi/12">
                  <Link
                    href={`/treatments/${t.slug}`}
                    className="group relative grid gap-5 px-1 py-8 transition-colors duration-500 hover:bg-paper/60 sm:px-4 lg:grid-cols-[3.5rem_1fr_13rem] lg:items-start lg:gap-8"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-turmeric transition-transform duration-700 ease-unfurl group-hover:scale-x-100"
                    />

                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[1rem_0.25rem_1rem_0.25rem] border border-turmeric/35 bg-turmeric/8 text-turmeric-deep transition-colors duration-500 group-hover:border-turmeric group-hover:bg-turmeric/15">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div>
                      <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-2xl font-semibold text-tulsi transition-colors duration-500 group-hover:text-turmeric-deep sm:text-[1.65rem]">
                        {t.name}
                        <span className="sanskrit text-base font-normal text-muted">
                          {t.sanskrit}
                        </span>
                      </h2>
                      <p className="mt-2.5 max-w-xl text-[0.98rem] leading-relaxed text-muted">
                        {t.tagline}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {t.suitedFor.map((s) => (
                          <li key={s} className="chip">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between gap-4 lg:flex-col lg:items-end lg:gap-3 lg:pt-2">
                      <span className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                        <Clock className="h-3.5 w-3.5 text-turmeric" />
                        {t.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.14em] text-tulsi transition-colors duration-300 group-hover:text-turmeric-deep">
                        Read
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>

          <Reveal delay={1}>
            <p className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
              Fees are discussed openly before anything is scheduled, and a therapy course is only
              recommended when it is indicated. If a shorter plan will do the same work, that is the
              one you will be offered.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="paper">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHead
            eyebrow="Before you book"
            title="Some things need a hospital, not a clinic"
            lede="Ayurvedic care is for conditions that have settled in and need unpicking. It is the wrong tool for an emergency, and delay is the real danger in every item on this list."
          />
          <Reveal delay={2}>
            <ul className="longform space-y-0">
              {goElsewhere.map((item) => (
                <li key={item} className="border-b border-tulsi/10 py-3.5 text-[0.98rem]">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              Go to the nearest emergency department first. Once you are stable and out the other
              side, come and we will work on recovery — that part I am glad to help with.
            </p>
          </Reveal>
        </div>
      </Section>

      <PageCta
        title="Not sure where you fit?"
        body="Most people are not, and that is fine. Book the first consultation and bring whatever reports you have — sorting out which of these you need is my job, not yours."
      />
    </>
  );
}
