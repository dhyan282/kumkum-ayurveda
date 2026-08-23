"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { site, telHref, waHref } from "@/site.config";
import { treatments } from "@/lib/treatments";
import { Calendar, Chat, Check, Phone, Spinner } from "./icons";
import { LeafTrace } from "./Botanicals";
import { Reveal } from "./Motion";
import { SectionHead } from "./Section";

type Errors = Record<string, string>;

const times = [
  "Morning · 9:00 am – 1:00 pm",
  "Evening · 4:00 – 7:30 pm",
  "Saturday morning",
  "I am flexible",
];

export function Appointment() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [today, setToday] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    // if they took the dosha self-assessment, carry the result across
    try {
      const carried = sessionStorage.getItem("kd_dosha");
      if (carried) setMessage(carried);
    } catch {
      /* storage blocked — nothing to carry */
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setErrors({});
    setFailed(false);

    const form = new FormData(e.currentTarget);
    const payload = {
      source: "appointment",
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
      concern: String(form.get("concern") ?? ""),
      mode: String(form.get("mode") ?? "clinic"),
      preferredDate: String(form.get("preferredDate") ?? ""),
      preferredTime: String(form.get("preferredTime") ?? ""),
      firstVisit: form.get("firstVisit") === "on",
      message: String(form.get("message") ?? ""),
    };

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSent(true);
        try {
          sessionStorage.removeItem("kd_dosha");
        } catch {
          /* ignore */
        }
        return;
      }

      if (res.status === 422) {
        const data = (await res.json()) as { errors?: Errors };
        setErrors(data.errors ?? {});
        return;
      }

      setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="appointment" className="relative scroll-mt-24 py-section">
      <div className="shell">
        <SectionHead
          align="center"
          eyebrow="Appointments"
          title="Book a consultation"
          lede={site.contact.consultNote}
        />

        <div className="mt-12 grid overflow-hidden border border-tulsi/12 bg-paper shadow-lift lg:grid-cols-[0.85fr_1.15fr]">
          {/* left: what actually happens next */}
          <div className="relative overflow-hidden bg-tulsi-depth p-8 text-sandal/75 sm:p-10">
            <div aria-hidden className="pointer-events-none absolute inset-0 grain-dark opacity-50" />
            <LeafTrace className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rotate-[16deg] text-sandal/10" />

            <div className="relative">
              <p className="font-mono text-2xs uppercase tracking-[0.2em] text-turmeric">
                After you send this
              </p>
              <ol className="mt-6 space-y-6">
                {[
                  {
                    t: "I read it myself",
                    b: "No front desk, no call centre. It reaches me directly.",
                  },
                  {
                    t: "You get a reply the same day",
                    b: "A confirmed time, or two alternatives if the slot has gone.",
                  },
                  {
                    t: "Come with your reports",
                    b: "Any blood work, scans and the medicines you currently take — strips or photographs are fine.",
                  },
                ].map((step, i) => (
                  <li key={step.t} className="flex gap-4">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-turmeric/50 font-mono text-2xs text-turmeric">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-base font-semibold text-sandal">
                        {step.t}
                      </span>
                      <span className="mt-1 block text-sm leading-relaxed text-sandal/60">
                        {step.b}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-10 space-y-3 border-t border-sandal/12 pt-8">
                <p className="text-sm text-sandal/60">Would rather just talk?</p>
                <a href={telHref} className="btn-ghost-light w-full">
                  <Phone className="h-4 w-4" />
                  {site.contact.phone}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-ghost-light w-full"
                >
                  <Chat className="h-4 w-4" />
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* right: the form */}
          <div className="p-8 sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  className="flex h-full flex-col items-center justify-center py-8 text-center"
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-leaf/12 text-leaf">
                    <Check className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 text-2xl">That has reached me</h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
                    I will confirm your time today. If it is urgent, or you have not heard from me by
                    this evening, please call — the phone always beats the form.
                  </p>
                  <a href={telHref} className="btn-ghost mt-7">
                    <Phone className="h-4 w-4" />
                    {site.contact.phone}
                  </a>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={false}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="name">
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        required
                        className={`field ${errors.name ? "field-error" : ""}`}
                        placeholder="Full name"
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <p className="error-text">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="label" htmlFor="phone">
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        className={`field ${errors.phone ? "field-error" : ""}`}
                        placeholder="+91"
                        aria-invalid={Boolean(errors.phone)}
                      />
                      {errors.phone && <p className="error-text">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="email">
                        Email <span className="normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        className={`field ${errors.email ? "field-error" : ""}`}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <p className="error-text">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="label" htmlFor="concern">
                        What would you like help with?
                      </label>
                      <select
                        id="concern"
                        name="concern"
                        required
                        defaultValue=""
                        className={`field ${errors.concern ? "field-error" : ""}`}
                        aria-invalid={Boolean(errors.concern)}
                      >
                        <option value="" disabled>
                          Choose one
                        </option>
                        {treatments.map((t) => (
                          <option key={t.slug} value={t.name}>
                            {t.name}
                          </option>
                        ))}
                        <option value="Something else">Something else</option>
                      </select>
                      {errors.concern && <p className="error-text">{errors.concern}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="label" htmlFor="preferredDate">
                        Preferred date
                      </label>
                      <div className="relative">
                        <input
                          id="preferredDate"
                          name="preferredDate"
                          type="date"
                          min={today || undefined}
                          className="field pr-11"
                        />
                        <Calendar className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                      </div>
                    </div>
                    <div>
                      <label className="label" htmlFor="preferredTime">
                        Preferred time
                      </label>
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        defaultValue={times[3]}
                        className="field"
                      >
                        {times.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <fieldset>
                    <legend className="label">Consultation</legend>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { value: "clinic", label: "At the clinic" },
                        { value: "online", label: "Online" },
                      ].map((opt, i) => (
                        <label
                          key={opt.value}
                          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-tulsi/15 bg-sandal/60 px-4 py-2.5 text-sm transition-colors duration-200 hover:border-turmeric/50 has-[:checked]:border-turmeric has-[:checked]:bg-turmeric/10"
                        >
                          <input
                            type="radio"
                            name="mode"
                            value={opt.value}
                            defaultChecked={i === 0}
                            className="h-3.5 w-3.5 accent-turmeric"
                          />
                          {opt.label}
                        </label>
                      ))}
                      <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-tulsi/15 bg-sandal/60 px-4 py-2.5 text-sm transition-colors duration-200 hover:border-turmeric/50 has-[:checked]:border-turmeric has-[:checked]:bg-turmeric/10">
                        <input
                          type="checkbox"
                          name="firstVisit"
                          className="h-3.5 w-3.5 accent-turmeric"
                        />
                        This is my first visit
                      </label>
                    </div>
                  </fieldset>

                  <div>
                    <label className="label" htmlFor="message">
                      Anything I should know beforehand?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={`field resize-y ${errors.message ? "field-error" : ""}`}
                      placeholder="How long it has been going on, what you have already tried, any diagnosis you have."
                    />
                    {errors.message && <p className="error-text">{errors.message}</p>}
                    <p className="help">
                      Please do not send scans or reports here — bring them to the consultation.
                    </p>
                  </div>

                  {failed && (
                    <p className="rounded-xl border border-pitta/40 bg-pitta/8 px-4 py-3 text-sm text-pitta">
                      That did not go through. Please try again, or call {site.contact.phone}.
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button type="submit" disabled={sending} className="btn-gold">
                      {sending ? (
                        <>
                          <Spinner className="h-4 w-4" />
                          Sending
                        </>
                      ) : (
                        "Request this appointment"
                      )}
                    </button>
                    <p className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                      No payment now
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <Reveal delay={2}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-muted">
            For a medical emergency — chest pain, breathlessness, heavy bleeding, a fall, sudden
            weakness or a high fever in a child — do not use this form. Go to the nearest hospital.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
