"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { nav, site, telHref } from "@/site.config";
import { Close, Menu, Phone } from "./icons";
import { Magnetic } from "./Motion";

/** The tridosha mark, small enough to read at 32px. */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} fill="none" aria-hidden>
      <g style={{ mixBlendMode: "multiply" }}>
        <circle cx="0" cy="-13" r="21" fill="#6E7FA3" fillOpacity="0.35" stroke="#6E7FA3" strokeWidth="1.4" />
        <circle cx="12" cy="8" r="21" fill="#C2632B" fillOpacity="0.32" stroke="#C2632B" strokeWidth="1.4" />
        <circle cx="-12" cy="8" r="21" fill="#4F7A5B" fillOpacity="0.32" stroke="#4F7A5B" strokeWidth="1.4" />
      </g>
      <circle cx="0" cy="1" r="2.6" fill="#D19A21" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // close the sheet on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-unfurl ${
          scrolled
            ? "border-b border-tulsi/10 bg-sandal/85 py-2.5 backdrop-blur-md"
            : "border-b border-transparent py-4"
        }`}
      >
        <div className="shell flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label={`${site.doctor.name} — home`}
          >
            <Mark className="h-9 w-9 shrink-0 transition-transform duration-700 ease-unfurl group-hover:rotate-[120deg]" />
            <span className="leading-none">
              <span className="block font-display text-[1.05rem] font-semibold tracking-tight text-tulsi">
                {site.doctor.name}
              </span>
              <span className="mt-0.5 block font-mono text-2xs uppercase tracking-[0.2em] text-muted">
                {site.doctor.credential} · {site.doctor.role}
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active =
                item.href.startsWith("/#")
                  ? false
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                    active ? "text-tulsi" : "text-muted hover:text-tulsi"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-turmeric"
                      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className="hidden items-center gap-2 rounded-full border border-tulsi/15 px-4 py-2 font-mono text-2xs uppercase tracking-[0.14em] text-tulsi transition-colors duration-200 hover:border-tulsi/40 sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {site.contact.phone}
            </a>
            <Magnetic className="hidden sm:block" strength={0.18}>
              <Link href="/#appointment" className="btn-primary">
                Book a consultation
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-tulsi/15 text-tulsi lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-tulsi-deep/40" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-sandal px-6 pb-8 pt-5 shadow-lift"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow eyebrow-center">Menu</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-tulsi/15 text-tulsi"
                  aria-label="Close menu"
                >
                  <Close className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-8 flex flex-col">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className="flex items-baseline gap-3 border-b border-tulsi/10 py-4 font-display text-2xl text-tulsi"
                    >
                      <span className="font-mono text-2xs text-turmeric">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto space-y-3 pt-8">
                <Link href="/#appointment" className="btn-primary w-full">
                  Book a consultation
                </Link>
                <a href={telHref} className="btn-ghost w-full">
                  <Phone className="h-4 w-4" />
                  {site.contact.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
