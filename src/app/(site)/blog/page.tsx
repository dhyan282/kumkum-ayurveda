import type { Metadata } from "next";
import Link from "next/link";
import { LeafGlyph } from "@/components/Botanicals";
import { ArrowUpRight, Clock } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/Motion";
import { PageCta, PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { formatPostDate, sortedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Notes on daily routine, seasonal eating, what a pulse reading can and cannot tell you, and how to judge a Panchakarma centre — written in plain language, without cure claims.",
};

export default function BlogPage() {
  const lead = sortedPosts.at(0);
  const rest = sortedPosts.slice(1);

  /**
   * src/lib/blog.ts invites the owner to replace these posts freely, so an empty
   * array has to be a state this page can render rather than a crash.
   */
  if (!lead) {
    return (
      <>
        <PageHero
          eyebrow="Journal"
          title="Notes written between consultations"
          lede="Nothing has been published here yet. New writing will appear on this page as it is finished."
          meta={["Coming soon"]}
        />
        <PageCta
          title="Rather just ask?"
          body="If you have a question you were hoping to find answered here, bring it to a consultation — it is a better use of your time than waiting for me to write it down."
        />
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Journal"
        title="Notes written between consultations"
        lede="The explanations I find myself repeating in the clinic, set down properly — what the classical texts actually say, what I have seen hold up in practice, and where the honest uncertainty is."
        meta={[
          `${sortedPosts.length} articles`,
          "No cure claims",
          "Written by Dr. Kumkum Darji",
        ]}
      />

      {/* the newest piece gets the room */}
      <Section className="!pb-0 !pt-16 sm:!pt-20">
        <div className="shell">
          <Reveal>
            <Link
              href={`/blog/${lead.slug}`}
              className="group relative block overflow-hidden border border-tulsi/12 bg-paper p-8 leaf transition-all duration-700 ease-unfurl hover:border-turmeric/40 hover:shadow-lift sm:p-12"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 text-turmeric/8 transition-transform duration-1000 ease-unfurl group-hover:rotate-12 group-hover:scale-105"
              >
                <LeafGlyph className="h-full w-full" strokeWidth={0.8} />
              </span>

              <div className="relative max-w-3xl">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                  <span className="text-turmeric-deep">Latest</span>
                  <span>{formatPostDate(lead.date)}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {lead.readingTime}
                  </span>
                  <span className="chip">{lead.tag}</span>
                </div>

                <h2 className="mt-6 font-display text-[clamp(1.9rem,4vw,2.9rem)] font-semibold leading-[1.12] text-tulsi transition-colors duration-500 group-hover:text-turmeric-deep">
                  {lead.title}
                </h2>

                <p className="mt-5 max-w-2xl text-lede text-ink/75">{lead.dek}</p>

                <span className="mt-8 inline-flex items-center gap-2 font-mono text-2xs uppercase tracking-[0.16em] text-tulsi">
                  Read the article
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </Section>

      {/* the rest as an archive index — dates lead, because a journal is chronological */}
      <Section>
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Earlier</p>
          </Reveal>

          <Stagger as="ul" className="mt-8 border-t border-tulsi/12">
            {rest.map((post) => (
              <StaggerItem as="li" key={post.slug} className="border-b border-tulsi/12">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group relative grid gap-3 px-1 py-8 transition-colors duration-500 hover:bg-paper/60 sm:px-4 lg:grid-cols-[11rem_1fr_9rem] lg:items-baseline lg:gap-8"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-[-1px] h-px origin-left scale-x-0 bg-turmeric transition-transform duration-700 ease-unfurl group-hover:scale-x-100"
                  />

                  <time
                    dateTime={post.date}
                    className="font-mono text-2xs uppercase tracking-[0.16em] text-muted"
                  >
                    {formatPostDate(post.date)}
                  </time>

                  <div>
                    <h2 className="font-display text-xl font-semibold text-tulsi transition-colors duration-500 group-hover:text-turmeric-deep sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-[0.98rem] leading-relaxed text-muted">
                      {post.dek}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-x-4 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                      <span className="chip">{post.tag}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-turmeric" />
                        {post.readingTime}
                      </span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.14em] text-tulsi lg:justify-self-end">
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={1}>
            <p className="mt-10 max-w-2xl text-sm leading-relaxed text-muted">
              These articles are general education, not a prescription. Doses, formulations and
              therapy decisions depend on your constitution, your current state and what else you
              are taking — which is what a consultation is for.
            </p>
          </Reveal>
        </div>
      </Section>

      <PageCta
        title="A question you would like written up?"
        body="If something here raised a question, send it across. The pieces in this journal come almost entirely from questions patients asked first."
      />
    </>
  );
}
