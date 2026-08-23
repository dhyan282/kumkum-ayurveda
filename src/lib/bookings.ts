import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Booking store.
 *
 * Records are kept in a JSON file so the site runs with no database. That is
 * the right trade-off on a single server or a VPS. On a serverless host
 * (Vercel, Netlify) the filesystem is not durable — swap the read/write pair
 * below for a real database or a hosted table and nothing else has to change.
 */

export type BookingStatus = "new" | "confirmed" | "completed" | "cancelled";
export type BookingSource = "appointment" | "contact";
export type ConsultMode = "clinic" | "online";

export type Booking = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  /** what they want help with */
  concern: string;
  preferredDate: string;
  preferredTime: string;
  mode: ConsultMode;
  message: string;
  firstVisit: boolean;
  status: BookingStatus;
  source: BookingSource;
};

export type NewBooking = Omit<Booking, "id" | "createdAt" | "status">;

const DATA_DIR = process.env.DATA_DIR ?? path.join(process.cwd(), ".data");
const FILE = path.join(DATA_DIR, "bookings.json");

async function readAll(): Promise<Booking[]> {
  try {
    const raw = await readFile(FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Booking[]) : [];
  } catch {
    // no file yet, or unreadable — start from empty rather than throwing
    return [];
  }
}

async function writeAll(rows: Booking[]) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(FILE, JSON.stringify(rows, null, 2), "utf8");
}

/** Newest first. */
export async function getBookings(): Promise<Booking[]> {
  const rows = await readAll();
  return rows.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function addBooking(input: NewBooking): Promise<Booking> {
  const rows = await readAll();
  const booking: Booking = {
    ...input,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };
  rows.push(booking);
  await writeAll(rows);
  return booking;
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
): Promise<Booking | null> {
  const rows = await readAll();
  const row = rows.find((r) => r.id === id);
  if (!row) return null;
  row.status = status;
  await writeAll(rows);
  return row;
}

export async function deleteBooking(id: string): Promise<boolean> {
  const rows = await readAll();
  const next = rows.filter((r) => r.id !== id);
  if (next.length === rows.length) return false;
  await writeAll(next);
  return true;
}

/* ── validation, shared by the API route ──────────────────────────────── */

export type FieldErrors = Partial<Record<keyof NewBooking, string>>;

const PHONE = /^[+\d][\d\s-]{7,17}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBooking(input: Partial<NewBooking>): {
  errors: FieldErrors;
  value: NewBooking;
} {
  const errors: FieldErrors = {};
  const name = (input.name ?? "").trim();
  const phone = (input.phone ?? "").trim();
  const email = (input.email ?? "").trim();
  const concern = (input.concern ?? "").trim();
  const message = (input.message ?? "").trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  if (name.length > 80) errors.name = "That name is too long.";
  if (!PHONE.test(phone)) errors.phone = "Enter a phone number we can reach you on.";
  if (email && !EMAIL.test(email)) errors.email = "That email address looks incomplete.";
  if (message.length > 2000) errors.message = "Please keep this under 2000 characters.";

  const source: BookingSource = input.source === "contact" ? "contact" : "appointment";
  if (source === "appointment" && !concern) {
    errors.concern = "Tell us what you would like help with.";
  }
  if (source === "contact" && message.length < 4) {
    errors.message = "Please add a short message.";
  }

  return {
    errors,
    value: {
      name,
      phone,
      email,
      concern,
      message,
      preferredDate: (input.preferredDate ?? "").trim(),
      preferredTime: (input.preferredTime ?? "").trim(),
      mode: input.mode === "online" ? "online" : "clinic",
      firstVisit: Boolean(input.firstVisit),
      source,
    },
  };
}

/** Stable colour-free key for grouping in the dashboard. */
export function bookingKey(b: Booking) {
  return createHash("sha1").update(b.id).digest("hex").slice(0, 8);
}
