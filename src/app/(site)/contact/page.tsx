import type { Metadata } from "next";
import Link from "next/link";
import { ContactBlock } from "@/components/ContactBlock";
import { MessageForm } from "@/components/MessageForm";
import { Reveal } from "@/components/Motion";
import { PageCta, PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Clinic address, consulting hours and phone number for ${site.doctor.name}, ${site.doctor.credential} — in ${site.contact.city}, with online consultations available.`,
};

const beforeYouCome = [
  {
    title: "Bring your reports",
    body: "Blood work, scans, discharge summaries — even old ones. And the medicines you currently take: strips or a photograph on your phone is fine.",
  },
  {
    title: "Allow an hour",
    body: "A first consultation runs 45 to 60 minutes. If you are booked for a therapy session, keep twenty minutes free afterwards — you should not walk straight out into traffic after oil and steam.",
  },
  {
    title: "Come without a heavy meal",
    body: "Avoid a large meal, coffee or paan in the two hours before. All three change the pulse and the tongue, and I would rather read your baseline.",
  },
  {
    title: "Online consultations",
    body: "Suitable for follow-ups, diet and routine planning, and second opinions. A first visit is better in person — the pulse and the physical examination do not translate over video.",
  },
  {
    title: "If you need to cancel",
    body: "A call or a WhatsApp message the day before is enough, and it lets someone on the waiting list have the slot.",
  },
  {
    title: "In an emergency",
    body: "Do not wait for a reply here. Chest pain, breathlessness, heavy bleeding, a fall, sudden weakness or a high fever in a child means the nearest hospital, now.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach me directly"
        lede="There is no front desk. Messages and appointment requests come to me, and I answer them myself — usually the same day."
        meta={[site.contact.phone, site.contact.city, "Online consults available"]}
      />

      <Section className="!pt-16 sm:!pt-20">
        <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <MessageForm />
          </Reveal>

          <div>
            <Reveal delay={1}>
              <p className="eyebrow">Before you come</p>
              <h2 className="mt-4 text-title">Five minutes of preparation, saved weeks later</h2>
            </Reveal>

            <Reveal delay={2}>
              <ul className="mt-9 space-y-0">
                {beforeYouCome.map((item) => (
                  <li key={item.title} className="border-t border-tulsi/12 py-5">
                    <h3 className="text-base font-semibold text-tulsi">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={3}>
              <p className="mt-8 text-sm leading-relaxed text-muted">
                Ready to book instead of asking?{" "}
                <Link href="/#appointment" className="link">
                  Use the appointment form
                </Link>{" "}
                — it takes about a minute and asks for the two or three things I need in advance.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <ContactBlock />

      <PageCta
        title="Book a time"
        body={site.contact.consultNote}
      />
    </>
  );
}
