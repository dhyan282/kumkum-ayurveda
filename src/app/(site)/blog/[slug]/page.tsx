import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeafDivider } from "@/components/Botanicals";
import { ArrowRight, Clock, Quote } from "@/components/icons";
import { Reveal } from "@/components/Motion";
import { PageCta } from "@/components/PageHero";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Section } from "@/components/Section";
import { formatPostDate, getPost, posts, sortedPosts, type Block } from "@/lib/blog";
import { site } from "@/site.config";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.dek,
    openGraph: {
      title: post.title,
      description: post.dek,
      type: "article",
      publishedTime: post.date,
    },
  };
}

/** The small block format from lib/blog.ts, rendered. */
function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h3":
      return <h3>{block.text}</h3>;

    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item.slice(0, 28)}>{item}</li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <figure className="my-10 border-y border-tulsi/12 py-8">
          <Quote className="h-6 w-6 text-turmeric" />
          <blockquote className="mt-4 font-display text-[1.35rem] font-medium leading-[1.5] text-tulsi sm:text-2xl">
            {block.text}
          </blockquote>
          {block.attribution && (
            <figcaption className="mt-4 font-mono text-2xs uppercase tracking-[0.16em] text-muted">
              {block.attribution}
            </figcaption>
          )}
        </figure>
      );

    case "verse":
      return (
        <figure className="my-10 inset leaf-sm px-7 py-8">
          <p className="sanskrit text-xl leading-relaxed text-tulsi sm:text-2xl">{block.sa}</p>
          <figcaption className="mt-4 text-[0.98rem] leading-relaxed text-ink/80">
            {block.en}
            {block.source && (
              <span className="mt-2 block font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                {block.source}
              </span>
            )}
          </figcaption>
        </figure>
      );

    default:
      return <p>{block.text}</p>;
  }
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const index = sortedPosts.findIndex((p) => p.slug === post.slug);
  const newer = index > 0 ? sortedPosts[index - 1] : undefined;
  const older = index < sortedPosts.length - 1 ? sortedPosts[index + 1] : undefined;

  return (
    <>
      <ReadingProgress />

      <article>
        <header className="border-b border-tulsi/10 pb-14 pt-32 sm:pt-40">
          <div className="shell max-w-prose">
            <Reveal>
              <Link
                href="/blog"
                className="font-mono text-2xs uppercase tracking-[0.16em] text-muted transition-colors duration-200 hover:text-tulsi"
              >
                ← Journal
              </Link>
            </Reveal>

            <Reveal delay={1}>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                <span className="chip-gold">{post.tag}</span>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime} read
                </span>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.1rem)] font-semibold leading-[1.1] text-tulsi">
                {post.title}
              </h1>
            </Reveal>

            <Reveal delay={3}>
              <p className="mt-6 text-lede text-ink/75">{post.dek}</p>
            </Reveal>
          </div>
        </header>

        <div className="shell max-w-prose py-16 sm:py-20">
          <div className="longform">
            {post.body.map((block, i) => (
              <BlockView key={`${block.type}-${i}`} block={block} />
            ))}
          </div>

          <LeafDivider className="mt-14" />

          {/* author note — the person behind the article, not a byline widget */}
          <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center">
            <span
              aria-hidden
              className="grid h-16 w-16 shrink-0 place-items-center rounded-[1.3rem_0.35rem_1.3rem_0.35rem] border border-turmeric/40 bg-turmeric/10 font-display text-xl font-semibold text-turmeric-deep"
            >
              KD
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-tulsi">{site.doctor.name}</p>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted">
                {site.doctor.credentialLong} · {site.doctor.focus}. Consulting in{" "}
                {site.contact.city}.{" "}
                <Link href="/about" className="link">
                  More about how I practise
                </Link>
                .
              </p>
            </div>
          </div>

          <p className="mt-10 text-sm leading-relaxed text-muted">
            Written as general education. It is not a prescription, and it cannot account for your
            constitution, your reports or the medicines you already take.
          </p>
        </div>

        {/* chronological neighbours, labelled by direction rather than "prev/next" */}
        {(newer || older) && (
          <Section tone="paper" className="!py-14">
            <nav className="shell grid gap-4 sm:grid-cols-2" aria-label="More articles">
              {older ? (
                <Link
                  href={`/blog/${older.slug}`}
                  className="group card leaf-sm hover:-translate-y-0.5 hover:border-turmeric/40"
                >
                  <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                    ← Earlier
                  </span>
                  <span className="mt-3 block font-display text-lg font-semibold text-tulsi transition-colors duration-300 group-hover:text-turmeric-deep">
                    {older.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {newer && (
                <Link
                  href={`/blog/${newer.slug}`}
                  className="group card leaf-sm text-right hover:-translate-y-0.5 hover:border-turmeric/40 sm:col-start-2"
                >
                  <span className="font-mono text-2xs uppercase tracking-[0.16em] text-muted">
                    Later →
                  </span>
                  <span className="mt-3 block font-display text-lg font-semibold text-tulsi transition-colors duration-300 group-hover:text-turmeric-deep">
                    {newer.title}
                  </span>
                </Link>
              )}
            </nav>
          </Section>
        )}
      </article>

      <PageCta
        title="Bring the question to the clinic"
        body="Reading about your own body only goes so far. A consultation is where this turns into something specific to you."
      >
        <Link href="/#appointment" className="btn-gold">
          Book a consultation
        </Link>
        <Link href="/blog" className="btn-ghost-light inline-flex items-center gap-2">
          Read another
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageCta>
    </>
  );
}
