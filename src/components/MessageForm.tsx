"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { site, telHref } from "@/site.config";
import { Check, Phone, Spinner } from "./icons";

type Errors = Record<string, string>;

/**
 * Short message form for the contact page. Posts to the same endpoint as the
 * appointment form with source: "contact", so everything lands in one place.
 */
export function MessageForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setErrors({});
    setFailed(false);

    const form = new FormData(e.currentTarget);
    const payload = {
      source: "contact",
      name: String(form.get("name") ?? ""),
      phone: String(form.get("phone") ?? ""),
      email: String(form.get("email") ?? ""),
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
    <div className="card leaf">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="py-6 text-center"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-leaf/12 text-leaf">
              <Check className="h-7 w-7" />
            </span>
            <h3 className="mt-5 text-2xl">Message received</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
              I read these myself and reply the same day where I can. If it is time-sensitive,
              please call instead.
            </p>
            <a href={telHref} className="btn-ghost mt-6">
              <Phone className="h-4 w-4" />
              {site.contact.phone}
            </a>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate initial={false} className="space-y-5">
            <div>
              <p className="eyebrow">Send a message</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                For a question rather than a booking — whether a treatment suits you, what to bring,
                or whether you should see someone else first.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="c-name">
                  Your name
                </label>
                <input
                  id="c-name"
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
                <label className="label" htmlFor="c-phone">
                  Phone
                </label>
                <input
                  id="c-phone"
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

            <div>
              <label className="label" htmlFor="c-email">
                Email <span className="normal-case tracking-normal">(optional)</span>
              </label>
              <input
                id="c-email"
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
              <label className="label" htmlFor="c-message">
                Your question
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={5}
                required
                className={`field resize-y ${errors.message ? "field-error" : ""}`}
                placeholder="A few lines is plenty."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="error-text">{errors.message}</p>}
              <p className="help">
                Please do not attach reports or scans — bring those to the consultation.
              </p>
            </div>

            {failed && (
              <p className="rounded-xl border border-pitta/40 bg-pitta/8 px-4 py-3 text-sm text-pitta">
                That did not go through. Please try again, or call {site.contact.phone}.
              </p>
            )}

            <button type="submit" disabled={sending} className="btn-primary">
              {sending ? (
                <>
                  <Spinner className="h-4 w-4" />
                  Sending
                </>
              ) : (
                "Send message"
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
