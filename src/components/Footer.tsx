import Link from "next/link";
import { mailHref, mapLink, nav, site, telHref, waHref } from "@/site.config";
import { treatments } from "@/lib/treatments";
import { Chat, Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "./icons";
import { LeafGlyph } from "./Botanicals";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-section overflow-hidden bg-tulsi-depth text-sandal/75">
      <div aria-hidden className="pointer-events-none absolute inset-0 grain-dark opacity-40" />
      <LeafGlyph
        className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rotate-[24deg] text-sandal/[0.06]"
        strokeWidth={0.8}
      />

      <div className="shell relative py-16 sm:py-20">
        {/* the aim of the whole system, in one line */}
        <div className="max-w-2xl">
          <p className="sanskrit text-2xl leading-relaxed text-turmeric sm:text-3xl">
            स्वस्थस्य स्वास्थ्यरक्षणम्
          </p>
          <p className="mt-3 text-sm leading-relaxed text-sandal/70">
            To protect the health of the healthy, and to relieve the disease of the diseased. The
            first half is the part modern life keeps forgetting.
            <span className="ml-2 font-mono text-2xs uppercase tracking-[0.16em] text-sandal/45">
              Charaka Samhita
            </span>
          </p>
        </div>

        <div className="mt-14 grid gap-12 border-t border-sandal/12 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-semibold text-sandal">{site.doctor.name}</p>
            <p className="mt-1 font-mono text-2xs uppercase tracking-[0.18em] text-turmeric">
              {site.doctor.credential} · {site.doctor.role}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sandal/65">{site.brand.tagline}</p>
            <p className="mt-4 font-mono text-2xs uppercase tracking-[0.14em] text-sandal/45">
              {site.doctor.registration}
            </p>

            {(site.social.instagram || site.social.facebook || site.social.youtube) && (
              <div className="mt-6 flex items-center gap-2">
                {site.social.instagram && (
                  <a
                    href={site.social.instagram}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sandal/20 text-sandal/80 transition-colors duration-200 hover:border-turmeric hover:text-turmeric"
                    aria-label="Instagram"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
                {site.social.facebook && (
                  <a
                    href={site.social.facebook}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sandal/20 text-sandal/80 transition-colors duration-200 hover:border-turmeric hover:text-turmeric"
                    aria-label="Facebook"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                )}
                {site.social.youtube && (
                  <a
                    href={site.social.youtube}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sandal/20 text-sandal/80 transition-colors duration-200 hover:border-turmeric hover:text-turmeric"
                    aria-label="YouTube"
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-mono text-2xs uppercase tracking-[0.2em] text-sandal/45">Care</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {treatments.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/treatments/${t.slug}`}
                    className="text-sandal/75 transition-colors duration-200 hover:text-turmeric"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-2xs uppercase tracking-[0.2em] text-sandal/45">Site</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sandal/75 transition-colors duration-200 hover:text-turmeric"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#appointment"
                  className="text-sandal/75 transition-colors duration-200 hover:text-turmeric"
                >
                  Book a consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-2xs uppercase tracking-[0.2em] text-sandal/45">Reach</h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a href={telHref} className="flex items-start gap-3 hover:text-turmeric">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" />
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={waHref}
                  className="flex items-start gap-3 hover:text-turmeric"
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  <Chat className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={mailHref} className="flex items-start gap-3 break-all hover:text-turmeric">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={mapLink}
                  className="flex items-start gap-3 hover:text-turmeric"
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" />
                  <span>
                    {site.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" />
                <span>
                  {site.contact.hours.map((h) => (
                    <span key={h.days} className="block">
                      <span className="text-sandal/50">{h.days}</span>
                      <br />
                      {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-sandal/12 pt-8">
          <p className="max-w-3xl text-xs leading-relaxed text-sandal/45">
            Information on this site is general and educational. It is not a diagnosis and does not
            replace an in-person consultation. In an emergency, or for any sudden or severe symptom,
            go to a hospital first. Ayurvedic treatment here runs alongside modern medical care, not
            instead of it — never stop a prescribed medicine without speaking to the doctor who
            prescribed it.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-2xs uppercase tracking-[0.14em] text-sandal/40">
            <p>
              © {year} {site.brand.name}. All rights reserved.
            </p>
            <Link href="/admin" className="transition-colors duration-200 hover:text-turmeric">
              Staff
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
