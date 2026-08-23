import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import {
  addBooking,
  deleteBooking,
  getBookings,
  updateBookingStatus,
  validateBooking,
  type BookingStatus,
} from "@/lib/bookings";

/**
 * Bookings endpoint.
 *   POST   — public. Creates an appointment request or a contact message.
 *   GET    — admin. Lists everything, newest first.
 *   PATCH  — admin. Moves a request between statuses.
 *   DELETE — admin. Removes a request for good.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUSES: BookingStatus[] = ["new", "confirmed", "completed", "cancelled"];

/* A small in-memory throttle. Enough to stop a bored bot hammering the form;
   it resets on redeploy, which is fine for a practice of this size. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 6;
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 500) {
    // keep the map from growing unbounded on a long-lived server
    for (const [k, v] of hits) if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

function clientKey(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}

export async function POST(req: Request) {
  if (rateLimited(clientKey(req))) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please call the clinic instead." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const { errors, value } = validateBooking(
    (body ?? {}) as Parameters<typeof validateBooking>[0],
  );

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  try {
    const booking = await addBooking(value);
    return NextResponse.json({ ok: true, id: booking.id }, { status: 201 });
  } catch (err) {
    console.error("[bookings] could not save", err);
    return NextResponse.json(
      { ok: false, error: "Could not save that. Please call the clinic." },
      { status: 500 },
    );
  }
}

export async function GET() {
  if (!isAdmin()) {
    return NextResponse.json({ ok: false, error: "Not authorised." }, { status: 401 });
  }
  return NextResponse.json({ ok: true, bookings: await getBookings() });
}

export async function PATCH(req: Request) {
  if (!isAdmin()) {
    return NextResponse.json({ ok: false, error: "Not authorised." }, { status: 401 });
  }

  let body: { id?: string; status?: string };
  try {
    body = (await req.json()) as { id?: string; status?: string };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const status = STATUSES.find((s) => s === body.status);
  if (!body.id || !status) {
    return NextResponse.json({ ok: false, error: "Unknown id or status." }, { status: 400 });
  }

  const updated = await updateBookingStatus(body.id, status);
  if (!updated) {
    return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, booking: updated });
}

export async function DELETE(req: Request) {
  if (!isAdmin()) {
    return NextResponse.json({ ok: false, error: "Not authorised." }, { status: 401 });
  }

  let id: string | undefined;
  try {
    id = ((await req.json()) as { id?: string }).id;
  } catch {
    id = new URL(req.url).searchParams.get("id") ?? undefined;
  }

  if (!id) {
    return NextResponse.json({ ok: false, error: "Which one?" }, { status: 400 });
  }

  const removed = await deleteBooking(id);
  if (!removed) {
    return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
