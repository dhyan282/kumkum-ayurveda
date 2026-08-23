import type { Metadata } from "next";
import { ImageFrame } from "@/components/ImageFrame";
import { LeafDivider, LeafTrace } from "@/components/Botanicals";
import { PageCta, PageHero } from "@/components/PageHero";
import { Parallax, Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { Section, SectionHead } from "@/components/Section";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "About",
  description: `${site.doctor.name}, ${site.doctor.credential} — training, method, and an honest account of what Ayurvedic care can and cannot do.`,
};

const notThis = [
  {
    title: "I do not promise cures",
    body: "Some conditions are managed rather than cured, in every system of medicine. You will hear that from me at the first visit, not the fourth.",
  },
  {
    title: "I do not ask you to stop your medicines",
    body: "Stopping a prescribed drug on your own is dangerous. Bring what you take; most Ayurvedic formulations run alongside it safely once I know.",
  },
  {
    title: "I do not treat emergencies",
    body: "Chest pain, breathlessness, heavy bleeding, a fall, sudden weakness, a high fever in a child — hospital first. Always.",
  },
  {
    title: "I do not sell packages",
    body: "Therapy courses are recommended when they are indicated. If a shorter, cheaper plan will do the same work, that is what you will be offered.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Why I chose the older medicine, and how I practise it"
        lede={`${site.doctor.credentialLong} from ${site.doctor.college}, ${site.doctor.graduationYear} — and a conviction that most chronic complaints are built out of daily habits, so that is where treatment has to start.`}
        meta={[
          `${site.doctor.credential} · ${site.doctor.graduationYear}`,
          `Consults in ${site.doctor.languages.join(" · ")}`,
          site.doctor.registration,
        ]}
      />

      <Section>
        <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative">
            <Parallax distance={28}>
              <ImageFrame
                src={site.doctor.photo}
                alt={`Portrait of ${site.doctor.name}`}
                shape="arch"
                ratio="4 / 5"
                priority
                className="mx-auto max-w-sm"
                caption={`${site.doctor.name} · ${site.doctor.credential}`}
              />
            </Parallax>
            <LeafTrace className="pointer-events-none absolute -right-4 bottom-16 h-32 w-32 -rotate-12 text-turmeric/30" />
          </div>

          <div>
            <SectionHead
              eyebrow="In my own words"
              title="It started with my grandmother's kitchen, and ended in a dissection hall"
            />

            <div className="mt-8 space-y-5 text-[1.05rem] leading-[1.75] text-ink/85">
              <p>
                Like a lot of Indian children, I grew up with two medicine cabinets. One had strips of
                tablets in it. The other was the kitchen shelf — ajwain for a heavy stomach, haldi in
                warm milk for a cough, a spoon of ghee for what nobody could name. The second cabinet
                worked often enough that I wanted to know why.
              </p>
              <p>
                {site.doctor.credential} turned out to be the harder answer. Five and a half years of
                anatomy, physiology, pathology and pharmacology, sat alongside Charaka, Sushruta and
                Ashtanga Hridaya read in Sanskrit. I learned to dissect and I learned to read a pulse.
                Neither cancelled out the other, and I stopped expecting them to.
              </p>
              <p>
                The internship year was the part that shaped how I work now. Outpatient medicine,
                Panchakarma theatre, obstetrics, surgery, and village health camps where people came
                with complaints they had carried for a decade because no one had ever asked them the
                full question. I saw the same pattern repeatedly: the diagnosis was rarely the
                mystery. The habit that kept feeding it was.
              </p>
              <p>
                So my consultations are long and my prescriptions are short. Diet, sleep, timing and
                routine do most of the work. Herbs support. Therapies are for when the body needs
                something applied from outside. And when a case belongs with a surgeon, an
                obstetrician or a physician, I say so — treating that as a failure is how patients get
                hurt.
              </p>
            </div>

            <LeafDivider className="mt-10" />

            <blockquote className="mt-8 border-l-2 border-turmeric pl-6">
              <p className="sanskrit text-xl leading-relaxed text-tulsi">
                न वैद्यः प्रभुरायुषः
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                &ldquo;The physician is not the master of your lifespan.&rdquo; A line from the
                classics that I think about often. What I can offer is skill, attention and honesty.
                The rest is yours, and it is mostly built out of ordinary days.
              </p>
            </blockquote>
          </div>
        </div>
      </Section>

      {/* training — a real chronology, so the dates lead */}
      <Section tone="paper">
        <div className="shell">
          <SectionHead
            eyebrow="Training"
            title="Where the qualifications come from"
            lede="Ayurveda in India is a five-and-a-half-year medical degree with a compulsory internship. It is worth knowing what that actually contains."
          />

          <Stagger as="ol" className="mt-14 space-y-0">
            {site.journey.map((item, i) => (
              <StaggerItem as="li" key={item.period}>
                <div className="grid gap-4 border-t border-tulsi/12 py-8 sm:grid-cols-[10rem_1fr] sm:gap-10">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-2xs text-turmeric">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                      {item.period}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl">{item.title}</h3>
                    <p className="mt-2 max-w-2xl text-[0.98rem] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section>
        <div className="shell">
          <SectionHead
            eyebrow="How I work"
            title="Three commitments"
            lede="These are the ones I would want stated plainly if I were the patient."
          />

          <Stagger as="ul" className="mt-14 grid gap-6 md:grid-cols-3">
            {site.principles.map((p, i) => (
              <StaggerItem as="li" key={p.title}>
                <div className={`card h-full ${i % 2 === 0 ? "leaf" : "leaf-flip"}`}>
                  <span aria-hidden className="block h-0.5 w-10 brass" />
                  <h3 className="mt-6 text-xl">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      <Section tone="paper">
        <div className="shell">
          <SectionHead
            eyebrow="Limits"
            title="What I do not do"
            lede="A short list, because knowing where a practitioner stops is as useful as knowing what they offer."
          />

          <Stagger as="ul" className="mt-14 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {notThis.map((item) => (
              <StaggerItem as="li" key={item.title} className="flex gap-4">
                <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-[0.5rem_0_0.5rem_0] bg-pitta" />
                <span>
                  <span className="block font-display text-lg font-semibold text-tulsi">
                    {item.title}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted">{item.body}</span>
                </span>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={2}>
            <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted">
              None of this is modesty. Ayurveda is strong where it is strong — chronic digestive and
              metabolic complaints, skin, joints, cycles, sleep, recovery and prevention — and being
              clear about the edges is what makes the middle trustworthy.
            </p>
          </Reveal>
        </div>
      </Section>

      <PageCta
        title="Come with your history, not just your symptom"
        body="The first consultation runs 45 to 60 minutes. Bring your reports, your current medicines, and the question you have been meaning to ask someone for years."
      />
    </>
  );
}
