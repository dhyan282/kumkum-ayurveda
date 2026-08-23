"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Booking, BookingSource, BookingStatus } from "@/lib/bookings";
import { Calendar, Chat, Check, Clock, Close, Mail, Phone, Spinner } from "./icons";

type StatusFilter = "all" | BookingStatus;
type SourceFilter = "all" | BookingSource;

const statusOrder: BookingStatus[] = ["new", "confirmed", "completed", "cancelled"];

const statusStyle: Record<BookingStatus, string> = {
  new: "border-turmeric/50 bg-turmeric/12 text-turmeric-deep",
  confirmed: "border-leaf/40 bg-leaf/10 text-leaf",
  completed: "border-tulsi/20 bg-tulsi/8 text-tulsi",
  cancelled: "border-pitta/40 bg-pitta/8 text-pitta",
};

/* Fixed timezone so the server-rendered pass and the browser agree. */
const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

function received(iso: string) {
  try {
    return dateFmt.format(new Date(iso));
  } catch {
    return iso;
  }
}

function preferred(b: Booking) {
  if (!b.preferredDate && !b.preferredTime) return "No preference given";
  const day = b.preferredDate
    ? new Intl.DateTimeFormat("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: "Asia/Kolkata",
      }).format(new Date(`${b.preferredDate}T00:00:00`))
    : "";
  return [day, b.preferredTime].filter(Boolean).join(" · ");
}

function toCsv(rows: Booking[]) {
  const head = [
    "Received",
    "Name",
    "Phone",
    "Email",
    "Concern",
    "Mode",
    "Preferred date",
    "Preferred time",
    "First visit",
    "Status",
    "Source",
    "Message",
  ];
  const cell = (v: string | boolean) => `"${String(v).replace(/"/g, '""')}"`;
  const body = rows.map((b) =>
    [
      received(b.createdAt),
      b.name,
      b.phone,
      b.email,
      b.concern,
      b.mode,
      b.preferredDate,
      b.preferredTime,
      b.firstVisit ? "yes" : "no",
      b.status,
      b.source,
      b.message.replace(/\s+/g, " "),
    ]
      .map(cell)
      .join(","),
  );
  return [head.map(cell).join(","), ...body].join("\r\n");
}

export function AdminDashboard({ bookings }: { bookings: Booking[] }) {
  const router = useRouter();
  const [rows, setRows] = useState(bookings);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [source, setSource] = useState<SourceFilter>("all");
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => setRows(bookings), [bookings]);

  const counts = useMemo(() => {
    const base: Record<BookingStatus, number> = {
      new: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0,
    };
    for (const b of rows) base[b.status] += 1;
    return base;
  }, [rows]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((b) => {
      if (status !== "all" && b.status !== status) return false;
      if (source !== "all" && b.source !== source) return false;
      if (!q) return true;
      return [b.name, b.phone, b.email, b.concern, b.message].join(" ").toLowerCase().includes(q);
    });
  }, [rows, status, source, query]);

  async function setRowStatus(id: string, next: BookingStatus) {
    const before = rows;
    setPending(id);
    setNotice("");
    setRows((current) => current.map((r) => (r.id === id ? { ...r, status: next } : r)));
    try {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: next }),
      });
      if (!res.ok) throw new Error("failed");
    } catch {
      setRows(before);
      setNotice("Could not save that change. Please try again.");
    } finally {
      setPending(null);
    }
  }

  async function remove(id: string, name: string) {
    if (!window.confirm(`Delete the request from ${name}? This cannot be undone.`)) return;
    const before = rows;
    setPending(id);
    setNotice("");
    setRows((current) => current.filter((r) => r.id !== id));
    try {
      const res = await fetch("/api/bookings", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error("failed");
    } catch {
      setRows(before);
      setNotice("Could not delete that. Please try again.");
    } finally {
      setPending(null);
    }
  }

  async function logout() {
    setBusy(true);
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  }

  function downloadCsv() {
    const blob = new Blob([toCsv(visible)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bookings-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <header className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <p className="eyebrow">Private</p>
          <h1 className="mt-3 text-title">Bookings</h1>
          <p className="mt-2 text-sm text-muted">
            {rows.length} {rows.length === 1 ? "request" : "requests"} in total ·{" "}
            {counts.new} new
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => router.refresh()} className="btn-ghost">
            Refresh
          </button>
          <button
            type="button"
            onClick={downloadCsv}
            disabled={visible.length === 0}
            className="btn-ghost"
          >
            Download CSV
          </button>
          <button type="button" onClick={logout} disabled={busy} className="btn-primary">
            {busy ? <Spinner className="h-4 w-4" /> : "Sign out"}
          </button>
        </div>
      </header>

      {/* status counts double as filters */}
      <div className="mt-9 grid gap-2 sm:grid-cols-5">
        <button
          type="button"
          onClick={() => setStatus("all")}
          className={`inset rounded-xl px-4 py-3 text-left transition-colors duration-200 ${
            status === "all" ? "border-turmeric bg-turmeric/8" : "hover:border-tulsi/25"
          }`}
        >
          <span className="block font-display text-2xl font-semibold text-tulsi">{rows.length}</span>
          <span className="mt-0.5 block font-mono text-2xs uppercase tracking-[0.14em] text-muted">
            All
          </span>
        </button>

        {statusOrder.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStatus(s)}
            className={`inset rounded-xl px-4 py-3 text-left transition-colors duration-200 ${
              status === s ? "border-turmeric bg-turmeric/8" : "hover:border-tulsi/25"
            }`}
          >
            <span className="block font-display text-2xl font-semibold text-tulsi">
              {counts[s]}
            </span>
            <span className="mt-0.5 block font-mono text-2xs uppercase tracking-[0.14em] text-muted">
              {s}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, phone, concern or message"
          className="field max-w-sm flex-1"
          aria-label="Search bookings"
        />
        <div className="flex gap-2">
          {(["all", "appointment", "contact"] as SourceFilter[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSource(s)}
              className={`chip capitalize transition-colors duration-200 ${
                source === s ? "border-turmeric bg-turmeric/12 text-turmeric-deep" : ""
              }`}
            >
              {s === "all" ? "Both kinds" : s === "appointment" ? "Appointments" : "Messages"}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <p className="mt-5 rounded-xl border border-pitta/40 bg-pitta/8 px-4 py-3 text-sm text-pitta">
          {notice}
        </p>
      )}

      {/* the list */}
      <div className="mt-8 space-y-4">
        <AnimatePresence initial={false}>
          {visible.map((b) => (
            <motion.article
              key={b.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="overflow-hidden rounded-2xl border border-tulsi/12 bg-paper p-6 shadow-lift"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-display text-xl font-semibold text-tulsi">{b.name}</h2>
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-2xs uppercase tracking-[0.14em] ${statusStyle[b.status]}`}
                    >
                      {b.status}
                    </span>
                    {b.firstVisit && (
                      <span className="chip-gold">
                        <Check className="h-3 w-3" />
                        First visit
                      </span>
                    )}
                    <span className="chip capitalize">
                      {b.source === "contact" ? "Message" : b.mode}
                    </span>
                  </div>

                  <p className="mt-2 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                    Received {received(b.createdAt)} · ref {b.id.slice(0, 8)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a href={`tel:${b.phone.replace(/[^\d+]/g, "")}`} className="btn-ghost">
                    <Phone className="h-4 w-4" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${b.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn-ghost"
                  >
                    <Chat className="h-4 w-4" />
                    WhatsApp
                  </a>
                  {b.email && (
                    <a href={`mailto:${b.email}`} className="btn-ghost">
                      <Mail className="h-4 w-4" />
                      Email
                    </a>
                  )}
                </div>
              </div>

              <dl className="mt-5 grid gap-4 border-t border-tulsi/10 pt-5 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                    Phone
                  </dt>
                  <dd className="mt-1 text-sm text-ink/85">{b.phone}</dd>
                </div>
                <div>
                  <dt className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                    Email
                  </dt>
                  <dd className="mt-1 break-all text-sm text-ink/85">{b.email || "—"}</dd>
                </div>
                <div>
                  <dt className="font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                    Wants help with
                  </dt>
                  <dd className="mt-1 text-sm text-ink/85">{b.concern || "—"}</dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                    <Calendar className="h-3.5 w-3.5" />
                    Preferred
                  </dt>
                  <dd className="mt-1 text-sm text-ink/85">{preferred(b)}</dd>
                </div>
              </dl>

              {b.message && (
                <div className="mt-5 rounded-xl border border-tulsi/10 bg-shell/70 px-5 py-4">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-ink/85">
                    {b.message}
                  </p>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-tulsi/10 pt-5">
                <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.14em] text-muted">
                  <Clock className="h-3.5 w-3.5" />
                  Move to
                </span>
                {statusOrder
                  .filter((s) => s !== b.status)
                  .map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRowStatus(b.id, s)}
                      disabled={pending === b.id}
                      className="chip capitalize transition-colors duration-200 hover:border-turmeric hover:text-turmeric-deep disabled:opacity-50"
                    >
                      {s}
                    </button>
                  ))}

                <button
                  type="button"
                  onClick={() => remove(b.id, b.name)}
                  disabled={pending === b.id}
                  className="ml-auto inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:text-pitta disabled:opacity-50"
                >
                  <Close className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {visible.length === 0 && (
          <div className="inset rounded-2xl px-6 py-16 text-center">
            <p className="font-display text-xl text-tulsi">
              {rows.length === 0 ? "No requests yet" : "Nothing matches that filter"}
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {rows.length === 0
                ? "Appointment requests and messages from the site will appear here as soon as they arrive."
                : "Try clearing the search, or switching back to All."}
            </p>
          </div>
        )}
      </div>

      <p className="mt-10 text-xs leading-relaxed text-muted">
        This page holds patient contact details. Keep the password private, sign out on shared
        computers, and remember that requests are stored in{" "}
        <code className="font-mono">.data/bookings.json</code> on the server —{" "}
        <Link href="/" className="link">
          back to the site
        </Link>
        .
      </p>
    </div>
  );
}
