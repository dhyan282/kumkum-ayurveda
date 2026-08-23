import Link from "next/link";
import { AmbientLeaves, MandalaRing } from "@/components/Botanicals";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal, WordRise } from "@/components/Motion";
import { nav } from "@/site.config";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="relative flex min-h-[78vh] items-center overflow-hidden py-24">
          <AmbientLeaves />
          <MandalaRing
            className="pointer-events-none absolute -right-40 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 animate-turn text-tulsi/8"
          />

          <div className="shell relative">
            <p className="eyebrow">404</p>
            <h1 className="mt-5 max-w-3xl font-display text-title">
              <WordRise text="This page is not in the formulary." highlight={["formulary."]} />
            </h1>
            <Reveal delay={3}>
              <p className="mt-6 max-w-xl text-lede text-ink/75">
                The link may be old, or mistyped. Nothing is wrong with you — here is the way back.
              </p>
            </Reveal>

            <Reveal delay={4}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/" className="btn-primary">
                  Back to the home page
                </Link>
                <Link href="/#appointment" className="btn-ghost">
                  Book a consultation
                </Link>
              </div>
            </Reveal>

            <Reveal delay={5}>
              <ul className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-tulsi/12 pt-6 font-mono text-2xs uppercase tracking-[0.14em]">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted transition-colors duration-200 hover:text-turmeric-deep"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
