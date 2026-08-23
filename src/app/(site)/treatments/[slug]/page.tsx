import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/Accordion";
import { LeafDivider } from "@/components/Botanicals";
import { ArrowUpRight, Calendar, Check, Clock, Leaf, Mortar, Pulse, Steam } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { PageCta, PageHero } from "@/components/PageHero";
import { Section, SectionHead } from "@/components/Section";
import {
  getTreatment,
  relatedTreatments,
  treatments,
  type IconName,
} from "@/lib/treatments";
import { site, telHref } from "@/site.config";

const iconFor: Record<IconName, typeof Pulse> = {
  pulse: Pulse,
  steam: Steam,
  mortar: Mortar,
  leaf: Leaf,
  clock: Clock,
  calendar: Calendar,
};

export function generateStaticParams() {
  return treatments.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getTreatment(params.slug);
  if (!t) return { title: "Treatment not found" };
  return {
    title: t.name,
    description: `${t.tagline} — what a course involves, how long it takes, and its limits. ${site.doctor.name}, ${site.doctor.credential}, ${site.contact.city}.`,
  };
}

export default function TreatmentPage({ params }: { params: { slug: string } }) {
  const treatment = getTreatment(params.slug);
  if (!treatment) notFound();

  const Icon = iconFor[treatment.icon];
  const related = relatedTreatments(treatment.slug);

  return (
    <>
      <PageHero
        breadcrumb={{ href: "/treatments", label: "All treatments" }}
        eyebrow={treatment.duration}
        title={treatment.name}
        lede={treatment.tagline}
      />

      <Section className="!pt-16 sm:!pt-20">
        <div className="shell grid gap-14 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <Reveal>
              <div className="flex items-center gap-4">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.15rem_0.3rem_1.15rem_0.3rem] border border-turmeric/40 bg-turmeric/10 text-turmeric-deep">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="sanskrit text-2xl text-tulsi">{treatment.sanskrit}</p>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="longform mt-8">
                {treatment.overview.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <LeafDivider className="mt-12" />

            {/* the honest limit. deliberately not buried at the bottom */}
            <Reveal delay={1}>
              <div className="mt-12 border-l-2 border-pitta bg-shell/60 p-7 sm:p-8">
                <p className="font-mono text-2xs uppercase tracking-[0.16em] text-pitta">
                  Where this stops
                </p>
                <p className="mt-4 text-[0.98rem] leading-[1.75] text-ink/85">
                  {treatment.boundary}
                </p>
              </div>
            </Reveal>
          </div>

          {/* practical facts, kept in view while you read */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={2}>
              <div className="card leaf">
                <p className="eyebrow">What a course includes</p>
                <ul className="mt-6 space-y-3.5">
                  {treatment.includes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" />
                      {item}
                    </li>
                  ))}
                </ul>

                <dl className="mt-7 space-y-3 border-t border-tulsi/10 pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                      Typical duration
                    </dt>
                    <dd className="text-sm font-medium text-tulsi">{treatment.duration}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                      Where
                    </dt>
                    <dd className="text-sm font-medium text-tulsi">{site.contact.city}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col gap-2.5">
                  <Link href="/#appointment" className="btn-primary justify-center">
                    Book a consultation
                  </Link>
                  <a href={telHref} className="btn-ghost justify-center">
                    Call {site.contact.phone}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-6">
                <p className="eyebrow">Usually for</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {treatment.suitedFor.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </aside>
        </div>
      </Section>

      {/* stages are a genuine sequence, so they are numbered */}
      <Section tone="paper">
        <div className="shell">
          <SectionHead
            eyebrow="The sequence"
            title="How the course actually runs"
            lede="These stages go in order, and the order is the treatment. Skipping ahead is the usual reason a course disappoints."
          />

          <Stagger as="ol" className="relative mt-14 grid gap-px sm:grid-cols-2 lg:grid-cols-4">
            {treatment.stages.map((stage, i) => (
              <StaggerItem as="li" key={stage.title}>
                <div className="group relative h-full border border-tulsi/10 bg-sandal/60 p-7 transition-colors duration-500 hover:bg-paper">
                  <span
                    aria-hidden
                    className="absolute right-6 top-6 font-display text-5xl font-semibold text-tulsi/8 transition-colors duration-500 group-hover:text-turmeric/25"
                  >
                    {i + 1}
                  </span>
                  <span aria-hidden className="block h-0.5 w-8 brass" />
                  <h3 className="mt-6 text-lg">{stage.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{stage.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="shell">
          <SectionHead
            eyebrow="Questions"
            title="The ones people actually ask"
            lede="If yours is not here, ask it when you book — a question answered before treatment saves weeks afterwards."
          />
          <Reveal delay={2}>
            <Accordion items={treatment.faqs} className="mt-12" />
          </Reveal>
        </div>
      </Section>

      <Section tone="paper">
        <div className="shell">
          <SectionHead
            eyebrow="Also relevant"
            title="Other areas of care"
            link={{ href: "/treatments", label: "All treatments" }}
          />
          <Stagger as="ul" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => {
              const RIcon = iconFor[r.icon];
              return (
                <StaggerItem as="li" key={r.slug}>
                  <Link
                    href={`/treatments/${r.slug}`}
                    className="card leaf group flex h-full flex-col hover:-translate-y-1 hover:border-turmeric/40"
                  >
                    <RIcon className="h-5 w-5 text-turmeric" />
                    <h3 className="mt-5 text-lg transition-colors duration-300 group-hover:text-turmeric-deep">
                      {r.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{r.tagline}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-2xs uppercase tracking-[0.14em] text-tulsi">
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <PageCta
        title={`Talk it through before you commit`}
        body="Bring your reports and your current medicines. If this is not the right treatment for you, I would rather say so at the first visit than three weeks in."
      />
    </>
  );
}
