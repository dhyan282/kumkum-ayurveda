import { site } from "@/site.config";
import { Quote } from "./icons";
import { Stagger, StaggerItem, Tilt } from "./Motion";
import { Section, SectionHead } from "./Section";

export function Testimonials() {
  return (
    <Section id="testimonials" tone="paper">
      <div className="shell">
        <SectionHead
          eyebrow="In their words"
          title="What patients say afterwards"
          lede="Shared with permission, first names only."
        />

        <Stagger as="ul" className="mt-14 grid gap-6 md:grid-cols-2">
          {site.testimonials.map((t, i) => (
            <StaggerItem as="li" key={t.name}>
              <Tilt max={4}>
                <figure
                  className={`card h-full ${i % 2 === 0 ? "leaf" : "leaf-flip"} hover:shadow-glow`}
                >
                  <Quote className="h-7 w-7 text-turmeric/70" />
                  <blockquote className="mt-5 text-[1.02rem] leading-relaxed text-ink/85">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-baseline justify-between gap-4 border-t border-tulsi/10 pt-4">
                    <span className="font-display text-base font-semibold text-tulsi">{t.name}</span>
                    <span className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                      {t.context}
                    </span>
                  </figcaption>
                </figure>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
