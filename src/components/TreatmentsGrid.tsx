import Link from "next/link";
import { treatments, type IconName } from "@/lib/treatments";
import { Calendar, Clock, Leaf, Mortar, Pulse, Steam, ArrowUpRight } from "./icons";
import { Spotlight, Stagger, StaggerItem, Tilt } from "./Motion";
import { Section, SectionHead } from "./Section";

const iconFor: Record<IconName, typeof Pulse> = {
  pulse: Pulse,
  steam: Steam,
  mortar: Mortar,
  leaf: Leaf,
  clock: Clock,
  calendar: Calendar,
};

export function TreatmentsGrid() {
  return (
    <Section id="treatments" tone="paper">
      <div className="shell">
        <SectionHead
          eyebrow="What I treat"
          title="Six kinds of care, one method"
          lede="Every plan starts from the same place — pulse, constitution, history — and then goes where your complaint needs it to go."
          link={{ href: "/treatments", label: "All treatments" }}
        />

        <Stagger as="ul" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t) => {
            const Icon = iconFor[t.icon];
            return (
              <StaggerItem as="li" key={t.slug}>
                <Tilt max={5} className="h-full">
                  <Spotlight className="h-full">
                    <article className="card leaf group flex h-full flex-col hover:-translate-y-1 hover:border-tulsi/20">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-[1rem_0.25rem_1rem_0.25rem] border border-turmeric/40 bg-turmeric/10 text-turmeric-deep">
                        <Icon className="h-5 w-5" />
                      </span>

                      <h3 className="mt-6 flex flex-wrap items-baseline gap-x-2.5 text-xl">
                        {t.name}
                        <span className="sanskrit text-sm font-normal text-muted">{t.sanskrit}</span>
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted">{t.tagline}</p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {t.suitedFor.slice(0, 3).map((s) => (
                          <span key={s} className="chip">
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-3 pt-7">
                        <span className="inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                          <Clock className="h-3.5 w-3.5 text-turmeric" />
                          {t.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.14em] text-tulsi transition-colors duration-300 group-hover:text-turmeric-deep">
                          Read
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      <Link
                        href={`/treatments/${t.slug}`}
                        className="absolute inset-0 rounded-[inherit]"
                      >
                        <span className="sr-only">Read about {t.name}</span>
                      </Link>
                    </article>
                  </Spotlight>
                </Tilt>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
