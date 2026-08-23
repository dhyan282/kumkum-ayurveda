import { mailHref, mapEmbed, mapLink, site, telHref, waHref } from "@/site.config";
import { Chat, Clock, Mail, MapPin, Phone } from "./icons";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import { Section, SectionHead } from "./Section";

export function ContactBlock() {
  return (
    <Section id="contact" tone="paper">
      <div className="shell">
        <SectionHead
          eyebrow="Find the clinic"
          title="Where to come, and when"
          lede="Street parking is easiest before 10 am. If you are coming for a therapy session, allow an extra twenty minutes afterwards — you should not rush straight out after oil and steam."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Stagger className="space-y-4">
            <StaggerItem>
              <a
                href={mapLink}
                target="_blank"
                rel="noreferrer noopener"
                className="card leaf-sm flex gap-4 hover:-translate-y-0.5 hover:border-turmeric/40"
              >
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-turmeric" />
                <span>
                  <span className="block font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                    Clinic
                  </span>
                  <span className="mt-1.5 block text-[0.98rem] leading-relaxed text-ink/85">
                    {site.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </span>
              </a>
            </StaggerItem>

            <StaggerItem>
              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={telHref}
                  className="card leaf-sm flex gap-4 hover:-translate-y-0.5 hover:border-turmeric/40"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-turmeric" />
                  <span>
                    <span className="block font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                      Call
                    </span>
                    <span className="mt-1.5 block text-[0.98rem] text-ink/85">
                      {site.contact.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="card leaf-sm flex gap-4 hover:-translate-y-0.5 hover:border-turmeric/40"
                >
                  <Chat className="mt-0.5 h-5 w-5 shrink-0 text-turmeric" />
                  <span>
                    <span className="block font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                      WhatsApp
                    </span>
                    <span className="mt-1.5 block text-[0.98rem] text-ink/85">
                      {site.contact.whatsapp}
                    </span>
                  </span>
                </a>
              </div>
            </StaggerItem>

            <StaggerItem>
              <a
                href={mailHref}
                className="card leaf-sm flex gap-4 hover:-translate-y-0.5 hover:border-turmeric/40"
              >
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-turmeric" />
                <span>
                  <span className="block font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                    Email
                  </span>
                  <span className="mt-1.5 block break-all text-[0.98rem] text-ink/85">
                    {site.contact.email}
                  </span>
                </span>
              </a>
            </StaggerItem>

            <StaggerItem>
              <div className="card leaf-sm flex gap-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-turmeric" />
                <div className="w-full">
                  <span className="block font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                    Consulting hours
                  </span>
                  <dl className="mt-3 space-y-2.5">
                    {site.contact.hours.map((h) => (
                      <div key={h.days} className="flex flex-col gap-0.5 border-t border-tulsi/8 pt-2.5 first:border-0 first:pt-0 sm:flex-row sm:justify-between sm:gap-6">
                        <dt className="text-sm font-medium text-tulsi">{h.days}</dt>
                        <dd className="text-sm text-muted sm:text-right">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </StaggerItem>
          </Stagger>

          <Reveal delay={1}>
            <div className="overflow-hidden border border-tulsi/12 leaf-flip">
              <iframe
                src={mapEmbed}
                title={`Map to ${site.brand.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[24rem] w-full lg:h-full lg:min-h-[30rem]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
