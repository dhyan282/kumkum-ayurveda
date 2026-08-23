import { NextResponse } from "next/server";
import { COOKIE, checkPassword, cookieOptions, makeToken } from "@/lib/auth";

/** POST { password } → sets the admin cookie for 12 hours. */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* Attempt throttle. Brute-forcing a single shared password is the one real
   risk here, so failed attempts are counted per address. */
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;
const attempts = new Map<string, number[]>();

function tooManyAttempts(key: string) {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  attempts.set(key, recent);
  return recent.length >= MAX_ATTEMPTS;
}

function recordAttempt(key: string) {
  const recent = attempts.get(key) ?? [];
  recent.push(Date.now());
  attempts.set(key, recent);
}

function clientKey(req: Request) {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}

export async function POST(req: Request) {
  const key = clientKey(req);

  if (tooManyAttempts(key)) {
    return NextResponse.json(
      { ok: false, error: "Too many attempts. Try again in fifteen minutes." },
      { status: 429 },
    );
  }

  let password = "";
  try {
    password = String(((await req.json()) as { password?: string }).password ?? "");
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (!password || !checkPassword(password)) {
    recordAttempt(key);
    // a beat of delay, so wrong guesses are not free
    await new Promise((r) => setTimeout(r, 550));
    return NextResponse.json({ ok: false, error: "That password is not right." }, { status: 401 });
  }

  attempts.delete(key);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, makeToken(), cookieOptions);
  return res;
}
