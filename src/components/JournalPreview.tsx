import Link from "next/link";
import { formatPostDate, sortedPosts } from "@/lib/blog";
import { ArrowUpRight } from "./icons";
import { Stagger, StaggerItem } from "./Motion";
import { Section, SectionHead } from "./Section";

export function JournalPreview() {
  const latest = sortedPosts.slice(0, 3);

  return (
    <Section id="journal">
      <div className="shell">
        <SectionHead
          eyebrow="Journal"
          title="Notes between consultations"
          lede="Plain writing on daily routine, seasons and what Ayurveda can honestly do — the answers I find myself repeating in clinic."
          link={{ href: "/blog", label: "All writing" }}
        />

        <Stagger as="ul" className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {latest.map((post) => (
            <StaggerItem as="li" key={post.slug}>
              <article className="group relative flex h-full flex-col">
                <div className="flex items-center gap-3 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                  <span className="text-turmeric-deep">{post.tag}</span>
                  <span aria-hidden className="h-1 w-1 rounded-full bg-tulsi/25" />
                  <span>{post.readingTime}</span>
                </div>

                <h3 className="mt-4 text-xl leading-snug transition-colors duration-300 group-hover:text-turmeric-deep">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">{post.dek}</p>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-tulsi/10 pt-4">
                  <time
                    dateTime={post.date}
                    className="font-mono text-2xs uppercase tracking-[0.14em] text-muted"
                  >
                    {formatPostDate(post.date)}
                  </time>
                  <ArrowUpRight className="h-4 w-4 text-turmeric transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>

                <Link href={`/blog/${post.slug}`} className="absolute inset-0">
                  <span className="sr-only">Read {post.title}</span>
                </Link>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
